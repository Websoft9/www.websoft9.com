type D1QueryResult = {
  results?: Record<string, unknown>[]
  success?: boolean
  meta?: Record<string, unknown>
}

type D1PreparedStatementLike = {
  bind: (...values: unknown[]) => D1PreparedStatementLike
  all: <T = Record<string, unknown>>() => Promise<{ results: T[]; success: boolean; meta: Record<string, unknown> }>
  run: () => Promise<{ results: Record<string, unknown>[]; success: boolean; meta: Record<string, unknown> }>
  first: <T = Record<string, unknown>>(colName?: string) => Promise<T | null | unknown>
  raw: <T = unknown[]>() => Promise<T[]>
}

function getConfig() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const apiToken = process.env.CLOUDFLARE_API_TOKEN
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID

  if (!accountId || !apiToken || !databaseId) {
    throw new Error(
      'Remote D1 migration requires CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN and CLOUDFLARE_D1_DATABASE_ID',
    )
  }

  return { accountId, apiToken, databaseId }
}

function normalizeResult(item: D1QueryResult | undefined) {
  const rawMeta = item?.meta ?? {}
  const meta = {
    ...rawMeta,
    last_row_id: rawMeta.last_row_id ?? rawMeta.lastRowId ?? 0,
    rows_written: rawMeta.rows_written ?? rawMeta.changes ?? 0,
    rows_read: rawMeta.rows_read ?? 0,
    duration: rawMeta.duration ?? 0,
  }

  return {
    results: item?.results ?? [],
    success: item?.success !== false,
    meta,
  }
}

async function executeSql(sql: string, params: unknown[] = []) {
  const { accountId, apiToken, databaseId } = getConfig()
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sql, params }),
    },
  )

  const body = (await (response.json() as Promise<unknown>).catch((): null => null)) as
    | { success?: boolean; result?: D1QueryResult | D1QueryResult[]; errors?: unknown[] }
    | null

  if (!response.ok || !body?.success) {
    const details = body?.errors ? JSON.stringify(body.errors) : `HTTP ${response.status}`
    throw new Error(`Cloudflare D1 HTTP query failed: ${details}`)
  }

  const result = Array.isArray(body.result) ? body.result[0] : body.result
  return normalizeResult(result)
}

function createStatement(sql: string, params: unknown[] = []): D1PreparedStatementLike {
  return {
    bind: (...values: unknown[]): D1PreparedStatementLike => createStatement(sql, values),
    all: async <T = Record<string, unknown>>() =>
      (await executeSql(sql, params)) as { results: T[]; success: boolean; meta: Record<string, unknown> },
    run: async () => await executeSql(sql, params),
    first: async <T = Record<string, unknown>>(colName?: string) => {
      const { results } = await executeSql(sql, params)
      const row = results[0] as Record<string, unknown> | undefined
      if (!row) return null
      return colName ? row[colName] : (row as T)
    },
    raw: async <T = unknown[]>() => {
      const { results } = await executeSql(sql, params)
      return results.map((row) => Object.values(row)) as T[]
    },
  }
}

export function createRemoteD1Binding(): D1Database {
  const binding = {
    prepare: (sql: string) => createStatement(sql),
    batch: async (statements: D1PreparedStatementLike[]) => {
      const results = []
      for (const statement of statements) {
        results.push(await statement.run())
      }
      return results
    },
    exec: async (sql: string) => {
      const result = await executeSql(sql)
      return {
        count: Number(result.meta.rows_written ?? 0),
        duration: Number(result.meta.duration ?? 0),
        results: result.results,
      }
    },
  }

  return binding as unknown as D1Database
}
