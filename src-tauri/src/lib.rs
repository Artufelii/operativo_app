mod db;
mod credentials;
mod empleados;
mod models;
mod schema;
mod usuarios;
mod departamentos;

use tauri_plugin_fs::FsExt;
use crate::empleados::*;
use crate::usuarios::*;
use crate::credentials::*;
use crate::departamentos::*;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .setup(|app| {
            let scope = app.fs_scope();
            let _ = scope.allow_directory("C:\\Users\\artuf\\OneDrive\\Escritorio", false);
            Ok(())
        })
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            index_reportes,
            store_reporte,
            count_reportes,
            show_reporte,
            update_reporte,
            search_reporte_by_id,
            search_reporte,
            index_empleados,
            store_empleado,
            show_empleado,
            update_empleado,
            count_empleados,
            store_foto_perfil,
            delete_empleado,
            login,
            verify_token,
            update_estado,
            index_departamentos,
            store_departamento
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
