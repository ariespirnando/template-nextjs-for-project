'use client';

import { useSession } from 'next-auth/react';

export default function ProfileViewPage() {
  const { data: session, status } = useSession();

  if (status === 'loading') return <p>Loading...</p>;

  if (!session) return <p>You must be signed in to view this page.</p>;

  return (
    <div className="flex w-full flex-col p-4">
      <h1>Profile</h1>
      <p>Name: {session.user?.name}</p>
      <p>Email: {session.user?.email}</p>
      <p>Role: {session.user?.role}</p>
      {/* Bisa tambah menu dan permission juga jika ada */}
    </div>
  );
}
