import Logo from "../assets/Sapasac_logo.png";
import ArchiveIcon  from '@mui/icons-material/Archive';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import LogoutIcon from '@mui/icons-material/Logout';
import { Settings } from "@mui/icons-material";
import "../css/Header.css";
import { useNavigate } from "react-router";
import CredentialsController from "../controllers/credentials_controller";
import { AuthContext } from "../App";
import { useContext } from "react";

function Header() {
  const navigate = useNavigate()
  const { updateEstado } = new CredentialsController()
  const { empleado, setToken } = useContext(AuthContext)

  const logout = () => {
    updateEstado(empleado.numero_empleado, false)
    setToken(null)
    navigate('/login')
  }

  return (
    <header>
      <div className="logo">
        <img src={Logo} alt="Sapasac_Logo" />
      </div>
      <ul className="menu">
        <li onClick={() => navigate('/reportes/archivo/1')}>
          <Inventory2Icon /> Reportes Archivados
        </li>
        <li onClick={() => navigate('/reportes')}> 
          <ArchiveIcon /> Reportes de hoy
        </li>
        <li onClick={() => navigate('/reportes/nuevo')}>
          <NoteAddIcon /> Nuevo Reporte
        </li>
        {empleado.puesto == "admin" ? 
          <li onClick={() => navigate('/admin')}>
            <Settings />Configuración
          </li>
          : null
        }
        <li onClick={logout}>
          <LogoutIcon />Cerrar Sesión
        </li>
      </ul>
    </header>
  )
}

export { Header }; 
