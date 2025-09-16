import '../styles/globals.css'
import type { AppProps } from 'next/app'


export default function App({ Component, pageProps }: AppProps) {
return (
<div className="container">
<div className="header">
<div className="brand">
<div className="logo">DA</div>
<div>
<div style={{fontWeight:700}}>DumbAI</div>
<div className="small">Sarcastic AI chat — not for serious help</div>
</div>
</div>
<div className="small">Local dev — port 3000</div>
</div>
<Component {...pageProps} />
</div>
)
}