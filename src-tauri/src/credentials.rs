use crate::db;
use crate::schema::empleados::dsl::*;
use chrono::{Duration, Utc};
use serde::{Deserialize, Serialize};
use bcrypt::{ verify };
use jsonwebtoken::{DecodingKey, EncodingKey, Header, Validation, encode, decode};
use diesel::prelude::*;
use dotenvy::dotenv;
use std::env;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Claims {
  numero_empleado: i32,
  nombre: String,
  puesto: String,
  exp: usize
}

#[derive(Debug, Serialize, Deserialize)]
pub struct LoginResponse {
  token: String,
  error: String
}

#[tauri::command]
pub fn update_estado(empleado_id: i32, estado: bool) -> Result<usize, String> {
  let conn = &mut db::establish_connection();

  let now_naive = Utc::now().naive_utc();
  let result = diesel::update(empleados)
    .filter(numero_empleado.eq(empleado_id))
    .set((
      estado_conexion.eq(estado),
      ultima_conexion.eq(Some(now_naive)),
    ))
    .execute(conn)
    .map_err(|e| e.to_string());

  return result
}

#[tauri::command]
pub fn login(empleado_id: i32, password: String) -> LoginResponse {
  dotenv().ok();
  let conn = &mut db::establish_connection();

  let expiration = Utc::now() + Duration::hours(8);
  let secret = env::var("TOKEN_SECRET").unwrap();

  match empleados
    .filter(numero_empleado.eq(empleado_id))
    .select((nombre, puesto, password_hash))
    .get_result::<(String, String, String)>(conn) 
  {
    Ok((nombre_db, puesto_db, empleado_hash)) => {
      match verify(password.as_str(), &empleado_hash) {
        Ok(true) => {
          match update_estado(empleado_id, true) {
            Ok(_) => (),
            Err(e) => {
              return LoginResponse { 
                token: "".to_string(), 
                error: format!("Error al actualizar conexion: {}", e ), 
              }
            }
          }

          let my_claims = Claims {
            numero_empleado: empleado_id,
            nombre: nombre_db,
            puesto: puesto_db,
            exp: expiration.timestamp() as usize
          };
          match encode(&Header::default(), &my_claims, &EncodingKey::from_secret(secret.as_bytes())) {
            Ok(token) => LoginResponse { token, error: "".to_string() },
            Err(e) => LoginResponse { token: "".to_string(), error: format!("Error generando token: {}", e)}
          }
        }, 
        Ok(false) => LoginResponse { token: "".to_string(), error: "Contraseña incorrecta".to_string()},
        Err(e) => LoginResponse { token: "". to_string(), error: format!("Error verificado contraseña: {}", e)},
      }
    }
    Err(_) => LoginResponse { token: "".to_string(), error:"Error número de empleado no encontrado".to_string() } 
  }

}

#[tauri::command]
pub fn verify_token(token: String) -> Result<Claims, String> {
  dotenv().ok();

  let secret = env::var("TOKEN_SECRET").unwrap();

  decode::<Claims>(
    &token, 
    &DecodingKey::from_secret(secret.as_bytes()), 
    &Validation::default()
  )
  .map(|token_data| token_data.claims)
  .map_err(|e| format!("Token inválido: {}", e))
}
