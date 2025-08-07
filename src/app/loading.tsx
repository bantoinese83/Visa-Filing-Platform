export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <div className="w-8 h-8 bg-primary rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-primary rounded-full animate-pulse"></div>
          </div>
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Loading VisaFiling
        </h2>
        <p className="text-muted-foreground">
          Please wait while we prepare your dashboard...
        </p>
      </div>
    </div>
  )
} 