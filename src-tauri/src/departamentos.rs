use crate::db;
use crate::models::{ Departamento, NuevoDepartamento };
use crate::schema::departamentos::dsl::*;
use diesel::prelude::*;

#[tauri::command]
pub fn index_departamentos() -> Vec<Departamento> {
    let conn = &mut db::establish_connection();

    let departamentos_result = departamentos
        .select(Departamento::as_select())
        .load::<Departamento>(conn)
        .expect("Error loading departamentos");

    departamentos_result
}

#[tauri::command]
pub fn store_departamento(nuevo_departamento: NuevoDepartamento) -> String {
    let conn = &mut db::establish_connection();

    let nuevo_departamento = NuevoDepartamento {
        prefijo: nuevo_departamento.prefijo,
        dependencia: nuevo_departamento.dependencia,
        titular: nuevo_departamento.titular,
        created_at: Some(chrono::Local::now().naive_local()),
    };

    let response = diesel::insert_into(departamentos)
        .values(&nuevo_departamento)
        .execute(conn);

    match response {
        Ok(_) => "Departamento creado exitosamente".to_string(),
        Err(e) => format!("Error al crear el departamento: {}", e),
    }
}
