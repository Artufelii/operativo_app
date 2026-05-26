use crate::schema::{empleados, usuarios, departamentos};
use diesel::prelude::*;
use serde::{Deserialize, Serialize};

#[derive(Queryable, Identifiable, Selectable, Serialize, Deserialize, Debug, QueryableByName)]
#[diesel(check_for_backend(diesel::mysql::Mysql))]
#[diesel(table_name = empleados)]
pub struct Empleado {
    pub id: i32,
    pub numero_empleado: i32,
    pub nombre: String,
    pub puesto: String,
    pub departamento: String,
    pub ultima_conexion: Option<chrono::NaiveDateTime>,
    pub estado_conexion: Option<bool>,
}

#[derive(Insertable, Selectable, Serialize, Deserialize)]
#[diesel(table_name = empleados)]
pub struct NuevoEmpleado<'a> {
    pub numero_empleado: i32,
    pub nombre: &'a str,
    pub puesto: &'a str,
    pub departamento: &'a str,
    pub password_hash: &'a str,
    // pub foto_perfil: &'a [u8],
}

#[derive(AsChangeset, Default)]
#[diesel(table_name = empleados)]
pub struct UpdateEmpleado {
    pub numero_empleado: Option<i32>,
    pub nombre: Option<String>,
    pub puesto: Option<String>,
    pub departamento: Option<String>,
    pub ultima_conexion: Option<chrono::NaiveDateTime>,
    pub estado_conexion: Option<bool>,
}

#[derive(Serialize, Deserialize)]
pub struct EmpleadoConUsuarios {
    #[serde(flatten)]
    pub empleado: Empleado,
    pub usuarios: Vec<Usuario>,
}

#[derive(
    Queryable,
    Identifiable,
    Associations,
    Selectable,
    Serialize,
    Deserialize,
    Debug,
    QueryableByName,
)]
#[diesel(belongs_to(Empleado, foreign_key = creado_por))]
#[diesel(table_name = usuarios)]
#[diesel(check_for_backend(diesel::mysql::Mysql))]
pub struct Usuario {
    pub id: i32,
    pub usuario: String,
    pub direccion: String,
    pub colonia: String,
    pub telefono: String,
    pub servicio: String,
    pub departamento: String,
    pub observaciones: Option<String>,
    pub fecha_registro: Option<chrono::NaiveDateTime>,
    pub atendido: Option<bool>,
    pub creado_por: i32,
}

#[derive(Insertable, Selectable, Serialize, Deserialize)]
#[diesel(table_name = usuarios)]
#[diesel(belongs_to(Empleado, foreign_key = creado_por))]
pub struct NuevoUsuario<'a> {
    pub usuario: &'a str,
    pub direccion: &'a str,
    pub colonia: &'a str,
    pub telefono: &'a str,
    pub servicio: &'a str,
    pub departamento: &'a str,
    pub observaciones: Option<&'a str>,
    pub fecha_registro: Option<chrono::NaiveDateTime>,
    pub atendido: Option<bool>,
    pub creado_por: i32,
}

#[derive(AsChangeset, Default)]
#[diesel(table_name = usuarios)] // o #[table_name = "usuarios"]
pub struct UpdateUsuario {
    pub usuario: Option<String>,
    pub direccion: Option<String>,
    pub colonia: Option<String>,
    pub telefono: Option<String>,
    pub servicio: Option<String>,
    pub departamento: Option<String>,
    pub observaciones: Option<String>,
    pub fecha_registro: Option<chrono::NaiveDateTime>,
    pub atendido: Option<bool>,
    pub creado_por: Option<i32>,
}

#[derive(Queryable, Identifiable, Selectable, Serialize, Deserialize, Debug, QueryableByName)]
#[diesel(table_name = departamentos)]
#[diesel(check_for_backend(diesel::mysql::Mysql))]
pub struct Departamento {
    pub id: i32,
    pub prefijo: String,
    pub dependencia: String,
    pub titular: String,
    pub created_at: Option<chrono::NaiveDateTime>,
}

#[derive(Insertable, Selectable, Serialize, Deserialize)]
#[diesel(table_name = departamentos)]
pub struct NuevoDepartamento<'a> {
    pub prefijo: &'a str,
    pub dependencia: &'a str,
    pub titular: &'a str,
    pub created_at: Option<chrono::NaiveDateTime>,
}
