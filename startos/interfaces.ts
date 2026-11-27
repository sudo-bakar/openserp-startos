import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { apiPort, apiUsername, mcpHostId, mcpPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // OpenSERP itself has no authentication, so the OS reverse proxy supplies it.
  // The gate covers both proxy legs (the bridge and TLS addresses). Sibling
  // services need no credential: they dial the container's own address on the
  // internal network, a path the proxy never sits on.
  const password = await storeJson.read((s) => s?.apiPassword).const(effects)
  const proxy = password
    ? {
        auth: {
          type: 'basic' as const,
          credentials: [{ username: apiUsername, password }],
          realm: 'OpenSERP',
        },
      }
    : undefined

  const apiHost = sdk.MultiHost.of(effects, 'api')
  const apiOrigin = await apiHost.bindPort(apiPort, {
    protocol: 'http',
    preferredExternalPort: apiPort,
    proxy,
  })
  const api = sdk.createInterface(effects, {
    name: i18n('API'),
    id: 'api',
    description: i18n(
      'Search, extraction, health, statistics, and interactive API documentation.',
    ),
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '/docs',
    query: {},
  })

  const mcpHost = sdk.MultiHost.of(effects, mcpHostId)
  const mcpOrigin = await mcpHost.bindPort(mcpPort, {
    protocol: 'http',
    preferredExternalPort: mcpPort,
    proxy,
  })
  const mcp = sdk.createInterface(effects, {
    name: i18n('MCP'),
    id: 'mcp',
    description: i18n(
      'Streamable HTTP endpoint that exposes search and extraction as agent tools.',
    ),
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '/mcp',
    query: {},
  })

  return [await apiOrigin.export([api]), await mcpOrigin.export([mcp])]
})
