export const MS_USUARIOS = {
  NAME: 'MS_USUARIOS',
  HOST: 'localhost',
  PORT: 3003,
  BD:{
    type: 'postgres',
    host: '212.90.120.146',
    port: 5437,
    username: 'admin',
    password: 'pswadmin',
    database: 'usuariosDB',
    autoLoadEntities: true,
    synchronize: true,
  },
  PATTERNS: {
    Usuario: {
      CREAR: { cmd: 'crear_usuario' },
      LISTAR: { cmd: 'listar_usuarios' },
      OBTENER: { cmd: 'obtener_usuario' },
      ACTUALIZAR: { cmd: 'actualizar_usuario' },
      ELIMINAR: { cmd: 'eliminar_usuario' }
    },
    Profile: {
      CREAR: { cmd: 'crear_profile' },
      LISTAR: { cmd: 'listar_profiles' },
      OBTENER: { cmd: 'obtener_profile' },
      ACTUALIZAR: { cmd: 'actualizar_profile' },
      ELIMINAR: { cmd: 'eliminar_profile' }
    }, 
    Seed: {
      LOAD: { cmd: 'cargar_data_ms-usuarios' },
    }
  },
} as const;