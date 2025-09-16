import dynamic from 'next/dynamic'
const ChatWindow = dynamic(() => import('../components/ChatWindow'), { ssr: false })


export default function Home() {
return (
<main>
<ChatWindow />
</main>
)
}