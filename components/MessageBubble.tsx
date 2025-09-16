import React from 'react'


type Props = {
text: string
role: 'user' | 'assistant'
}


export default function MessageBubble({ text, role }: Props) {
const classes = role === 'user' ? 'user-bubble' : 'bot-bubble'
return (
<div className={classes}>
<div dangerouslySetInnerHTML={{ __html: text }} />
</div>
)
}