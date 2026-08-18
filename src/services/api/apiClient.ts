import { env } from '@/config/env'

interface RequestOptions extends RequestInit {
  token?: string
}

export async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const {
    token,
    headers,
    ...requestOptions
  } = options

  const response = await fetch(
    `${env.apiUrl}${endpoint}`,
    {
      ...requestOptions,
      headers: {
        'Content-Type': 'application/json',
        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),
        ...headers,
      },
    },
  )

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status}`,
    )
  }

  return response.json() as Promise<T>
}