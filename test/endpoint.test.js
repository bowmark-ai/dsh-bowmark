import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bowmarkEndpoint, bowmarkHeaders } from '../src/endpoint.js'

const BASE = 'https://api.bowmark.ai/mcp'

test('keeps the url as given and puts no key in it', () => {
  const url = new URL(bowmarkEndpoint(BASE))
  assert.equal(url.origin + url.pathname, BASE)
  assert.equal([...url.searchParams.keys()].length, 0)
})

test('drops a fragment', () => {
  assert.equal(new URL(bowmarkEndpoint(`${BASE}#x`)).hash, '')
})

test('sends the trimmed key as a bearer token', () => {
  assert.deepEqual(bowmarkHeaders('  test-key  '), { Authorization: 'Bearer test-key' })
})

test('rejects empty keys, userinfo, and non-http urls', () => {
  assert.throws(() => bowmarkHeaders('   '), /empty/)
  assert.throws(() => bowmarkEndpoint('https://user:pw@api.bowmark.ai/mcp'), /user info/)
  assert.throws(() => bowmarkEndpoint('ftp://api.bowmark.ai/mcp'), /http or https/)
  assert.throws(() => bowmarkEndpoint('/mcp'), TypeError)
})
