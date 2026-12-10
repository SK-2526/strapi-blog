export const STRAPI_URL = import.meta.env.VITE_STRAPI_URL

export async function fetchAPI<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> {

  if (!STRAPI_URL) {
    throw new Error('VITE_STRAPI_URL is not configured')
  }

  const response = await fetch(
    `${STRAPI_URL}/api${endpoint}`,
    { signal }
  ) 

  // if (!response.ok) {
  //   throw new Error(`API request failed: ${response.status}`)
  // }
  if (!response.ok) {
  const errorData = await response.json()
  console.error('Strapi API Error:', errorData)

  throw new Error(
    errorData.error?.message || `API request failed: ${response.status}`
  )
  }

  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error(`Expected JSON from ${response.url}`)
  }

  const result = await response.json()

  return result.data as T
}

export function mediaURL(url: string): string {
  return /^https?:\/\//i.test(url)
    ? url
    : `${STRAPI_URL}${url}`
}
