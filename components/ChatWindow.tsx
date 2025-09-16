import React, { useState, useRef, useEffect } from 'react'
import MessageBubble from './MessageBubble'


type Message = { role: 'user' | 'assistant'; content: string }


export default function ChatWindow() {
const [messages, setMessages] = useState<Message[]>([
{ role: 'assistant', content: "Hey, I'm DumbAI — ask me anything and I will be sarcastic about it." }
])
const [input, setInput] = useState('')
const [loading, setLoading] = useState(false)
const ref = useRef<HTMLDivElement | null>(null)


useEffect(() => {
ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' })
}, [messages])


async function send() {
if (!input.trim()) return
const userMsg = { role: 'user' as const, content: input }
setMessages(prev => [...prev, userMsg])
setInput('')
setLoading(true)
try {
const res = await fetch('/api/chat', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message: userMsg.content })
})
const data = await res.json()
const assistant = { role: 'assistant' as const, content: data.reply }
setMessages(prev => [...prev, assistant])
} catch (err) {
setMessages(prev => [...prev, { role: 'assistant', content: 'Oops, DumbAI tripped on a wire.' }])
} finally {
setLoading(false)
}
}


return (
<div className="card">
<div ref={ref} className="chat-window">
{messages.map((m, i) => (
<MessageBubble key={i} role={m.role} text={m.content} />
))}
</div>
<div className="input-row">
<input className="input" placeholder={loading? 'DumbAI thinking...' : 'Type a prompt (try: How to learn Python?)'} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key === 'Enter') send() }} />
<button className="send-btn" onClick={send} disabled={loading}>{loading? '...' : 'Ask'}</button>
</div>
<div className="small">Tip: DumbAI intentionally answers sarcastically and off-topic. Use the site responsibly.</div>
</div>
)
}