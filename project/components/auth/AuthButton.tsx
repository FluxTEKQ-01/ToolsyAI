'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { LogOut, User } from 'lucide-react'

export default function AuthButton() {
  const { user, setUser, setLoading } = useAppStore()
  const supabase = createClient()

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ? {
        id: session.user.id,
        email: session.user.email!,
        name: session.user.user_metadata?.name
      } : null)
      setLoading(false)
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ? {
          id: session.user.id,
          email: session.user.email!,
          name: session.user.user_metadata?.name
        } : null)
      }
    )

    return () => subscription.unsubscribe()
  }, [setUser, setLoading, supabase])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  const handleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`
      }
    })
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm">
          <User className="h-4 w-4" />
          {user.name || user.email}
        </div>
        <Button variant="outline" size="sm" onClick={handleSignOut}>
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>
    )
  }

  return (
    <Button onClick={handleSignIn}>
      Sign In with Google
    </Button>
  )
}