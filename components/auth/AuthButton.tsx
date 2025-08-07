"use client"

import { useSession } from "next-auth/react"
import { LoginButton } from "./LoginButton"
import { UserProfile } from "./UserProfile"

interface AuthButtonProps {
  variant?: "default" | "outline"
  size?: "sm" | "lg" | "default"
  className?: string
}

export function AuthButton({ variant = "default", size = "sm", className = "" }: AuthButtonProps) {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return (
      <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
    )
  }

  if (session?.user) {
    return <UserProfile />
  }

  return (
    <LoginButton 
      variant={variant} 
      size={size} 
      className={className}
    />
  )
}