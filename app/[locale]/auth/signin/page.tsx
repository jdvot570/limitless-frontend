import { LoginButton } from "@/components/auth/LoginButton"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Welcome to Limitless</CardTitle>
          <CardDescription>
            Sign in to access your health dashboard and personalized insights
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <LoginButton 
            variant="default" 
            size="lg" 
            className="w-full"
          />
          <p className="text-xs text-center text-muted-foreground">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </CardContent>
      </Card>
    </div>
  )
}