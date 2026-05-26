import { Usuario } from "../models"
import "../css/Reporte.css"

function Reporte(reporte: Usuario) {
  const { id, usuario, direccion, colonia, telefono, servicio, observaciones, fecha_registro, departamento } = reporte

  return (
  <div className="print_container">
      <div className="title">
        <h1>REPORTE DE ATENCION CIUDADANA</h1>
      </div>
      <div className="section">
        <p className="text">Fecha de Reporte: {fecha_registro ? new Date(fecha_registro.toString()).toLocaleString() : "Fecha no disponible"}</p>
        <p className="text">
          No. de Reporte: { id < 10000 ? `${departamento}0000${id}` :
            id < 1000 ? `${departamento}000${id}` :
            id < 100 ? `${departamento}00${id}` :
            id < 10 ? `${departamento}0${id}` :
            `${departamento}${id}`
          }
        </p>
      </div>
      <div className="section">
        <p className="text">Usuario: {usuario}</p>
        <p className="text">Telefono: {telefono}</p>
        <p className="text2">Domicilio: {direccion}, {colonia}</p>
      </div>
      <div className="section">
        <p className="text">
          Departamento: {departamento === 'AP' 
            ? 'Agua Potable' 
            : departamento === 'PIPA'
            ? 'Pipas'
            : departamento === 'CONS'
            ? 'Construcción'
            : 'Alcantarillado'
          }
        </p>
        <p className="text">Servicio: {servicio}</p>
        <p className="textarea">Observaciones: {observaciones}</p>
      </div>
      <div className="section">
          <span className="textcenter">Supervisor</span>
          <span className="textcenter">Responsable de Área</span>
          <span className="textcenter">Ejecutor</span>
        <div>
          <span className="textsection"></span>
          <span className="textsection"></span>
          <span className="textsection"></span>
        </div>
      </div>
      <div className="section">
        <div>
          <p className="textcenter" style={{width: '715px'}}>Trabajo Realizado</p>
        </div>
        <div>
          <p className="textarea"></p>
        </div>
      </div>
      <div className="section">
        <div>
          <p className="largeText" style={{width: '170px'}}>Servicio Realizado</p>
          <p className="textcenter" style={{width: '170px'}}>Cantidad</p>
          <p className="textcenter" style={{width: '170px'}}>U. de Medida</p>
          <p className="textcenter" style={{width: '170px'}}>No. de Unidad</p>
        </div>
        <div>
          <p className="largeBox" style={{width: '170px'}}></p>
          <p className="box" style={{width: '170px'}}></p>
          <p className="box" style={{width: '170px'}}></p>
          <p className="box" style={{width: '170px'}}></p>
        </div>
      </div>
      <div className="section">
        <div>
          <p className="textcenter" style={{width: "715px"}}>Comentarios del Ciudadano</p>
        </div>
        <div className="span">
          <p className="textarea"></p>
        </div>
      </div>
      <div className="section">
        <div>
          <p className="textcenter" style={{width: "715px"}}>Como califica el servicio</p>
        </div>
        <div>
          <p className="text" style={{width: '170px'}}>Malo</p>
          <p className="text" style={{width: '170px'}}>Regular</p>
          <p className="text" style={{width: '170px'}}>Bueno</p>
          <p className="text" style={{width: '170px'}}>Excelente</p>
        </div>
      </div>
      <div className="section" style={{marginBottom: '63px'}}>
        <div>
          <p className="textcenter" style={{width: '352px'}}>Realizo</p>
          <p className="textcenter" style={{width: '352px'}}>Conformidad</p>
        </div>
        <div>
          <p className="textsection" style={{width: '352px'}}></p>
          <p className="textsection" style={{width: '352px'}}></p>
        </div>
        <div>
          <p className="textcenter" style={{width: '352px'}}>Jefe de Cuadrilla</p>
          <p className="textcenter" style={{width: '352px'}}>Firma del Ciudadano</p>
        </div>
      </div>
    </div>
  )
}

export { Reporte } 