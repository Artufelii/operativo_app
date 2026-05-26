import { invoke } from "@tauri-apps/api/core"
import { getCurrentWindow, LogicalSize } from "@tauri-apps/api/window"
import { ChangeEvent, FormEvent, useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { AuthContext } from "../App"
import "../css/Login.css"

interface Credencials {
  empleado_id: number,
  password: string
}

interface LoginResponse {
  token: string,
  error: string
}

export function Login() {
  // const [loginError, setLoginError] = useState("")
  const [loading, setLoading] = useState(false)
  const [credencials, setCredencials] = useState<Credencials>({
    empleado_id: 0,
    password: ""
  })
  const { setToken } = useContext(AuthContext)

  const navigate = useNavigate()

  const handleChange = (e: ChangeEvent<HTMLInputElement> ) => {
    setCredencials({
      ...credencials,
      [e.target.name] : e.target.value
    })
  }

  const login = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const response: LoginResponse = await invoke("login", { empleadoId: Number(credencials.empleado_id), password: credencials.password })
    // if (response.error !== "") return setLoginError(response.error)
    if (response.error !== "") {
      setLoading(false)
      alert(response.error)
    } 

    // setLoginError("")
    setToken(response.token)
    setLoading(false)
    return navigate('/')
  }

  const closeWindow = (e: KeyboardEvent) => {
      if(e.key === "Escape") {
        getCurrentWindow().close()
      }
    }

  useEffect(() => {
    getCurrentWindow().setSize(new LogicalSize(550,340))
    getCurrentWindow().center()
    getCurrentWindow().setDecorations(false)
    document.addEventListener('keydown', closeWindow)

    return () => {
      getCurrentWindow().setSize(new LogicalSize(550,340))
      getCurrentWindow().center()
      getCurrentWindow().setDecorations(false)
      document.removeEventListener('keydown', closeWindow)
    }
  }, [])

  return (
    <div className="login-container">
      <div className="close-login">Presiona ESC para cerrar</div>
      <form className="login" onSubmit={login}>
        <h1>Sistema de Reportes</h1>
        <input type="number" name="empleado_id" placeholder="N° de empleado" onChange={handleChange}/>
        <input type="password" name="password" placeholder="Contraseña" onChange={handleChange} />
        <button type="submit"
          disabled={loading ? true : false}
        > 
          {loading ? "Validando..." : "Iniciar Sesión"} 
        </button>
      </form>
      {/* <div>{loginError}</div> */}
    </div>
  )
}
