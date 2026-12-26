import * as React from "react"
import { Button } from "@/components/ui/button"

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Application render error:", error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false })
  }

  handleReload = () => {
    window.location.reload()
  }

  handleGoHome = () => {
    this.setState({ hasError: false })
    window.location.assign("/")
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-6 py-24 text-center">
          <div className="max-w-md space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400">
              Something went wrong
            </p>
            <h1 className="text-4xl font-serif text-black">
              We hit an unexpected issue
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed">
              Your cart is safely saved. Try again or reload the page to continue shopping.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button
                type="button"
                onClick={this.handleReset}
                className="bg-black text-white hover:bg-gray-900 rounded-none px-6 py-6 text-xs tracking-[0.2em] font-bold"
              >
                TRY AGAIN
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={this.handleReload}
                className="border-black text-black hover:bg-black hover:text-white rounded-none px-6 py-6 text-xs tracking-[0.2em] font-bold"
              >
                RELOAD PAGE
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={this.handleGoHome}
                className="border-gray-300 text-black hover:border-black rounded-none px-6 py-6 text-xs tracking-[0.2em] font-bold"
              >
                HOME
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
