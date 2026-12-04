import { Suspense } from 'react'
import { connection } from 'next/server'
import styles from './page.module.css'
const appName = process.env.NEXT_PUBLIC_APP_NAME ?? 'My first deployment'
// Server only: we show whether the secret exists, never its value
const secretStatus = process.env.API_SECRET ? 'configured' : 'missing'
async function RequestTime() {
await connection() // render on every request, not at build time
return <p>Rendered at {new Date().toISOString()}</p>
}
export default function Home() {
  return (
    <main className={styles.main}>
    <h1>{appName}</h1>
    <dl className={styles.facts}>
    <dt>Environment</dt>
    <dd>{process.env.VERCEL_ENV ?? 'local'}</dd>
    <dt>API secret</dt>
    <dd>{secretStatus}</dd>
    </dl>
    <Suspense fallback={<p>Loading...</p>}>
    <footer>Deployed from GitHub by Vercel</footer>
    <RequestTime />
    </Suspense>
    </main>
  )
}