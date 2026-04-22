'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SignIn() {
  const router = useRouter();
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    const result = await signIn('google', { redirect: false });
    if (result?.ok) {
      router.push('/');
    }
    setIsSigningIn(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-slate-700/50 rounded-lg p-8 border border-slate-600">
          <h1 className="text-3xl font-bold text-white mb-2">Meeting Prep Agent</h1>
          <p className="text-slate-300 mb-8">
            Sign in with Google to connect your Gmail and Calendar
          </p>

          <button
            onClick={handleSignIn}
            disabled={isSigningIn}
            className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-medium rounded-lg transition-colors"
          >
            {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
          </button>

          <p className="text-slate-400 text-sm mt-6 text-center">
            We need access to your Gmail and Calendar to prepare meeting briefs with relevant context.
          </p>
        </div>
      </div>
    </main>
  );
}
