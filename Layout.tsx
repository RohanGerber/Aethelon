import { Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { Toaster } from "sonner"

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-center" richColors offset={88} mobileOffset={76} />
    </div>
  )
}
