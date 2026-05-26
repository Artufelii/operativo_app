import { Header } from "../components"
import "../css/MainLayout.css"

function MainLayout({children}: {children: React.ReactNode}) {
  return (
    <>
      <Header />
      <main className="container">
        { children }
      </main>
    </>
  )
}

export { MainLayout } 