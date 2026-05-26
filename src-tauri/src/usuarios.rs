use crate::db;
use crate::models::{NuevoUsuario, UpdateUsuario, Usuario};
use crate::schema::usuarios::dsl::*;
use diesel::prelude::*;
// use chrono::NaiveDateTime;

#[tauri::command]
pub fn index_reportes(offset: i64, limit: i64) -> Vec<Usuario> {
    let conn = &mut db::establish_connection();

    let usuarios_result = usuarios
        .select(Usuario::as_select())
        .order(id.desc())
        .limit(limit)
        .offset(offset * limit)
        .load::<Usuario>(conn)
        .expect("Error loading usuarios");

    usuarios_result
}

#[tauri::command]
pub fn store_reporte(nuevo_usuario: NuevoUsuario) -> String {
    let conn = &mut db::establish_connection();

    let nuevo_usuario = NuevoUsuario {
        usuario: nuevo_usuario.usuario,
        direccion: nuevo_usuario.direccion,
        colonia: nuevo_usuario.colonia,
        telefono: nuevo_usuario.telefono,
        servicio: nuevo_usuario.servicio,
        departamento: nuevo_usuario.departamento,
        observaciones: nuevo_usuario.observaciones.as_deref(),
        fecha_registro: Some(chrono::Local::now().naive_local()),
        atendido: Some(false),
        creado_por: nuevo_usuario.creado_por,
    };

    let response = diesel::insert_into(usuarios)
        .values(&nuevo_usuario)
        .execute(conn);

    match response {
        Ok(_) => "Registro creado exitosamente".to_string(),
        Err(e) => format!("Error al crear el reporte: {}", e),
    }

}

#[tauri::command]
pub fn show_reporte(usuario_id: i32) -> Option<Usuario> {
    let conn = &mut db::establish_connection();

    let usuario_result = usuarios
        .filter(id.eq(usuario_id))
        .first::<Usuario>(conn)
        .optional()
        .expect("Error loading usuario");

    usuario_result
}

#[tauri::command]
pub fn update_reporte(actualizaciones: Usuario) -> String {
    let conn = &mut db::establish_connection();

    let cambios = UpdateUsuario {
        usuario: Some(actualizaciones.usuario),
        direccion: Some(actualizaciones.direccion),
        colonia: Some(actualizaciones.colonia),
        telefono: Some(actualizaciones.telefono),
        servicio: Some(actualizaciones.servicio),
        departamento: Some(actualizaciones.departamento),
        observaciones: Some(actualizaciones.observaciones.unwrap_or_default()),
        fecha_registro: actualizaciones.fecha_registro,
        atendido: Some(actualizaciones.atendido.unwrap_or(false)),
        creado_por: Some(actualizaciones.creado_por),
    };

    let response = diesel::update(usuarios.filter(id.eq(actualizaciones.id)))
        .set(&cambios)
        .execute(conn);

    match response {
        Ok(_) => "Usuario actualizado exitosamente".to_string(),
        Err(e) => format!("Error al actualizar el usuario: {}", e),
    }
}

#[tauri::command]
pub fn count_reportes() -> i64 {
    let conn = &mut db::establish_connection();

    let total: i64 = usuarios
        .count()
        .get_result(conn)
        .expect("Error counting usuarios");

    total
}

#[tauri::command]
pub fn search_reporte_by_id(search_id: i32) -> Vec<Usuario> {
    let conn = &mut db::establish_connection();

    let results = usuarios
        .filter(id.eq(search_id))
        .load::<Usuario>(conn)
        .expect("Error searching usuario by id");

    results
}

#[tauri::command]
pub fn search_reporte(search: String) -> Vec<Usuario> {
    let conn = &mut db::establish_connection();

    let pattern = format!("%{}%", search);

    let results = usuarios
        .filter(usuario.like(pattern.clone()))
        .or_filter(direccion.like(pattern.clone()))
        .or_filter(colonia.like(pattern.clone()))
        .order_by(id.desc())
        .load::<Usuario>(conn)
        .expect("Error searching usuario by name");

    results
}