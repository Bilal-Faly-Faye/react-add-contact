import type { Contact, ContactPayload } from './types'

const contactsUrl = '/api/contacts'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response

  try {
    response = await fetch(url, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
    })
  } catch {
    throw new Error(
      'Impossible de joindre l’API. Vérifiez que le serveur CarnetAdresse est démarré.',
    )
  }

  if (!response.ok) {
    const body = await response.text()
    let message = `La requête a échoué (${response.status}).`

    if (body) {
      try {
        const problem = JSON.parse(body) as {
          detail?: string
          title?: string
          errors?: Record<string, string[]>
        }
        const validationMessage = Object.values(problem.errors ?? {})
          .flat()
          .join(' ')
        message = validationMessage || problem.detail || problem.title || message
      } catch {
        message = body
      }
    }

    throw new Error(message)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export const contactsApi = {
  list: () => request<Contact[]>(contactsUrl),
  get: (id: number) => request<Contact>(`${contactsUrl}/${id}`),
  create: (contact: ContactPayload) =>
    request<Contact>(contactsUrl, {
      method: 'POST',
      body: JSON.stringify(contact),
    }),
  update: (id: number, contact: ContactPayload) =>
    request<Contact>(`${contactsUrl}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(contact),
    }),
  remove: (id: number) =>
    request<void>(`${contactsUrl}/${id}`, { method: 'DELETE' }),
}
