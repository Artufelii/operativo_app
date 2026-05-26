import { createContext, Dispatch, SetStateAction, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { ActualReports, ArchiveReports, Departamentos, Empleados, Home, Login, NewReport, NuevoDepartamento, NuevoEmpleado, PrintReports, Settings, UpdateReport } from "./screens";
import CredentialsController  from "./controllers/credentials_controller";
import { Searcher } from "./components";
import "./App.css";
import { Empleado } from "./models";

interface AuthContextType {
  empleado: Empleado;
  setEmpleado: Dispatch<SetStateAction<Empleado>>;
  token: string | null;
  setToken: Dispatch<SetStateAction<string | null>>;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType)

function App() {
  const [empleado, setEmpleado] = useState({} as Empleado)
  const [token, setToken] = useState<string | null>(null)
  const { updateEstado } = new CredentialsController()

  const unlisten = getCurrentWindow().onCloseRequested(async () => {
    const response = await updateEstado(empleado.numero_empleado, false)
    if (typeof(response) !== "string") {         
      setToken(null)
      setEmpleado({} as Empleado)
      setTimeout(() => {
        getCurrentWindow().destroy()
      }, 5000)
      } else {
        alert(response)
      }
    })

  useEffect(() => {
    if (token) {
      unlisten
    }

    return () => {
      unlisten
    }
  }, [])


  return (
    <BrowserRouter>
      <AuthContext.Provider value={{
        empleado,
        setEmpleado,
        token,
        setToken
      }}>
        <Routes>
          {/* <Route element={<ProtectedRoute token={token} />}> */}
          <Route index element={ <Home /> } />
          <Route path="reportes">
            <Route index element={ <ActualReports /> } />
            <Route path="archivo">
              <Route path=":id" element={ <ArchiveReports /> } />
            </Route>
            <Route path="nuevo" element={ <NewReport /> } />
            <Route path="actualizar">
              <Route path=":id" element={ <UpdateReport /> } />
            </Route>
          </Route>
          <Route path="imprimir">
            <Route path=":offset" element={ <PrintReports /> } />
          </Route>
          <Route path="buscar" element={<Searcher />} />
          <Route path="admin">
            <Route index element={<Settings /> } />
            <Route path="empleados" element={ <Empleados /> } />
            <Route path="nuevo-empleado" element={<NuevoEmpleado />} />
            <Route path="departamentos" element={ <Departamentos /> } />
            <Route path="nuevo-departamento" element={<NuevoDepartamento />} />
          </Route>
          {/* </Route> */}
          <Route path="login" element={<Login />} />
        </Routes>
      </AuthContext.Provider>
    </BrowserRouter>
  );
}

export default App;
