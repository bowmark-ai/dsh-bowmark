/**
 * Validate the Bowmark remote MCP endpoint.
 *
 * Bowmark authenticates with an `Authorization: Bearer` header only, so the
 * key never goes into the URL.
 * @param {string} raw
 */
export function bowmarkEndpoint(raw) {
  const url = new URL(raw)
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error('Bowmark MCP url must use http or https')
  }
  if (url.username !== '' || url.password !== '') {
    throw new Error('Bowmark MCP url must not contain user info')
  }
  url.hash = ''
  return url.href
}

/**
 * Build the request headers for the hosted server.
 * @param {string} apiKey
 */
export function bowmarkHeaders(apiKey) {
  if (typeof apiKey !== 'string' || apiKey.trim() === '') {
    throw new Error('Bowmark api key is empty')
  }
  return { Authorization: `Bearer ${apiKey.trim()}` }
}
