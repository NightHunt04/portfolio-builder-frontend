import { ThemeProvider } from "@/components/theme/theme-provider"
import Header from "./components/header/Header"
import { Route, Routes } from "react-router-dom"
import Landing from "./components/landing/Landing"
import { ClerkProvider } from '@clerk/clerk-react'
import { dark } from '@clerk/themes'
import Home from "./components/home/Home"
import Create from "./components/outlets/Create"
import Details from "./components/outlets/Details"
import Deployed from "./components/outlets/Deployed"
import { Toaster } from "@/components/ui/sonner"
import AdminDeployedAll from "./components/outlets/AdminDeployedAll"
import AllUsersAdmin from "./components/outlets/AllUsersAdmin"
import CreateTemplateAdmin from "./components/outlets/CreateTemplateAdmin"
import Dashboard from "./components/outlets/Dashboard"

function App() {

  return (
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY} appearance={{ baseTheme: dark }}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <div className="w-full min-h-screen transition-colors duration-300 flex font-inter flex-col items-center justify-start">
          <Header />
          <Routes>
            <Route path="/" element={<Landing />} />
              <Route path="/:id" element={<Home />}>
                <Route path="create" element={<Create />} />
                <Route path="deployed" element={<Deployed />} />
                <Route path="analytics" element={<Create />} />
                <Route path="blogs" element={<Create />} />
                <Route path="docs" element={<Create />} />
                <Route path="details" element={<Details />} /> 
                <Route path="admin/all-deployed" element={<AdminDeployedAll />} />
                <Route path="admin/all-users" element={<AllUsersAdmin />} />
                <Route path="admin/templates" element={<CreateTemplateAdmin />} />
                <Route path="admin/dashboard" element={<Dashboard />} />
              </Route>
          </Routes>
          <Toaster />
        </div>
      </ThemeProvider>
    </ClerkProvider>
  ) 
}

export default App
