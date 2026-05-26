import {useNavigate} from "react-router"
import {MainLayout} from "../layouts"
import { Group, Apartment, SettingsApplications } from "@mui/icons-material"

export const Settings = () => {
  const navigate = useNavigate()

  return (
    <MainLayout>
      <ul className="menu">
        <li onClick={() => navigate('/admin/empleados')}>
          <Group />Empleados
        </li>
        <li onClick={() => navigate('/admin/departamentos')}>
          <Apartment />Departamentos
        </li>
        <li onClick={() => navigate('/admin/settings')}>
          <SettingsApplications />Configuraciones
        </li>
      </ul>
    </MainLayout>
  )
}
