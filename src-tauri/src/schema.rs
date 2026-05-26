// @generated automatically by Diesel CLI.

diesel::table! {
    departamentos (id) {
        id -> Integer,
        #[max_length = 100]
        prefijo -> Varchar,
        #[max_length = 255]
        dependencia -> Varchar,
        #[max_length = 255]
        titular -> Varchar,
        created_at -> Nullable<Timestamp>,
    }
}

diesel::table! {
    empleados (id) {
        id -> Integer,
        numero_empleado -> Integer,
        #[max_length = 100]
        nombre -> Varchar,
        #[max_length = 100]
        puesto -> Varchar,
        #[max_length = 100]
        departamento -> Varchar,
        #[max_length = 500]
        password_hash -> Varchar,
        ultima_conexion -> Nullable<Timestamp>,
        estado_conexion -> Nullable<Bool>,
    }
}

diesel::table! {
    usuarios (id) {
        id -> Integer,
        #[max_length = 255]
        usuario -> Varchar,
        #[max_length = 255]
        direccion -> Varchar,
        #[max_length = 255]
        colonia -> Varchar,
        #[max_length = 20]
        telefono -> Varchar,
        #[max_length = 255]
        servicio -> Varchar,
        #[max_length = 255]
        departamento -> Varchar,
        observaciones -> Nullable<Text>,
        fecha_registro -> Nullable<Timestamp>,
        atendido -> Nullable<Bool>,
        creado_por -> Integer,
    }
}

diesel::joinable!(usuarios -> empleados (creado_por));

diesel::allow_tables_to_appear_in_same_query!(departamentos, empleados, usuarios,);
