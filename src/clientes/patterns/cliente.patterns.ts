export const MS_CLIENTES = {
  NAME: 'MS_CLIENTES',
  HOST: 'localhost',
  PORT: 3002,
  BD: {

  },
  PATTERNS: { 
    Cliente: {
      CREAR: { cmd: 'crear_cliente' },
      LISTAR: { cmd: 'listar_clientes' },
      OBTENER: { cmd: 'obtener_cliente' },
      ACTUALIZAR: { cmd: 'actualizar_cliente' },
      ELIMINAR: { cmd: 'eliminar_cliente' },
    },
  }
} as const;