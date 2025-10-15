// app/page.tsx

import ChatComponent from '@/components/ChatComponent'; // Adjust path if needed

export default function Home() {
  return (
    <main className="min-h-screen p-4 bg-zinc-100 dark:bg-zinc-950">
      <h1 className="text-3xl font-extrabold text-center mb-6 pt-4 text-gray-800 dark:text-gray-100">
        Guestboarding AI Chat
      </h1>
      <ChatComponent />
    </main>
  );
}