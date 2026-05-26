use crate::db;
use crate::models::{Empleado, EmpleadoConUsuarios, NuevoEmpleado, UpdateEmpleado, Usuario};
use crate::schema::empleados::dsl::{empleados as empleados_table, id as emp_id, numero_empleado};
use bcrypt::{hash_with_salt, DEFAULT_COST};
use diesel::prelude::*;
use std::fs;

#[tauri::command]
pub fn index_empleados() -> Vec<Empleado> {
    let conn = &mut db::establish_connection();

    let empleados_result = empleados_table
        .select(Empleado::as_select())
        .load::<Empleado>(conn)
        .expect("Error cargando empleados");

    empleados_result
}

#[tauri::command]
pub fn store_empleado(nuevo_empleado: NuevoEmpleado) -> String {
    let conn = &mut db::establish_connection();

    let hashed_password = match hash_with_salt(nuevo_empleado.password_hash, DEFAULT_COST, [0; 16])
    {
        Ok(h) => h.to_string(),
        Err(e) => return format!("Error al hashear la contraseña: {}", e),
    };

    let nuevo_empleado = NuevoEmpleado {
        numero_empleado: nuevo_empleado.numero_empleado,
        nombre: nuevo_empleado.nombre,
        puesto: nuevo_empleado.puesto,
        departamento: nuevo_empleado.departamento,
        password_hash: &hashed_password,
    };

    let response = diesel::insert_into(empleados_table)
        .values(&nuevo_empleado)
        .execute(conn);

    match response {
        Ok(_) => "Empleado registrado exitosamente".to_string(),
        Err(e) => format!("Error al crear el nuevo empleado: {}", e),
    }
}

#[tauri::command]
pub fn store_foto_perfil(image: Vec<u8>) -> String {
  let current_dir = std::env::current_dir().unwrap(); 
  let parent_dir = current_dir.parent().unwrap();

  let path = parent_dir.join(format!("profile_images/foto_perfil_{}.png", uuid::Uuid::nil()));
  match fs::write(&path, image) {
      Ok(_) => format!("Imagen guardada exitosamente en {}", path.display()),
      Err(e) => format!("Error al guardar la imagen: {}", e),
  }
}

#[tauri::command]
pub fn show_empleado(empleado_id: i32) -> EmpleadoConUsuarios {
    let conn = &mut db::establish_connection();

    let empleado = empleados_table
        .filter(numero_empleado.eq(empleado_id))
        .select(Empleado::as_select())
        .get_result::<Empleado>(conn)
        .expect("Error cargando empleado");

    let usuarios = Usuario::belonging_to(&empleado)
        .select(Usuario::as_select())
        .load::<Usuario>(conn)
        .expect("Error cargando los reportes de este empleado");

    let reportes_con_empleado: EmpleadoConUsuarios = EmpleadoConUsuarios { empleado, usuarios };

    reportes_con_empleado
}

#[tauri::command]
pub fn update_empleado(actualizaciones: Empleado) -> String {
    let conn = &mut db::establish_connection();

    let cambios = UpdateEmpleado {
        numero_empleado: Some(actualizaciones.numero_empleado),
        nombre: Some(actualizaciones.nombre),
        puesto: Some(actualizaciones.puesto),
        departamento: Some(actualizaciones.departamento),
        ultima_conexion: actualizaciones.ultima_conexion,
        estado_conexion: actualizaciones.estado_conexion,
    };

    let response = diesel::update(empleados_table.filter(emp_id.eq(actualizaciones.id)))
        .set(&cambios)
        .execute(conn);

    match response {
        Ok(_) => "Empleado actualizado exitosamente".to_string(),
        Err(e) => format!("Error al actualizar empleado: {}", e),
    }
}

#[tauri::command]
pub fn delete_empleado(empleado_id: i32) -> String {
    let conn = &mut db::establish_connection();

    let response = diesel::delete(empleados_table.filter(emp_id.eq(empleado_id))).execute(conn);

    match response {
        Ok(_) => "Empleado eliminado exitosamente".to_string(),
        Err(e) => format!("Error al eliminar empleado: {}", e),
    }
}

#[tauri::command]
pub fn count_empleados() -> i64 {
    let conn = &mut db::establish_connection();

    let total: i64 = empleados_table
        .count()
        .get_result(conn)
        .expect("Error counting usuarios");

    total
}
