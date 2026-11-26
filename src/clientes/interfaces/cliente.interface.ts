export interface ICliente {
  nif: string | undefined;
  nombre: string | undefined;
  apellido: string | undefined;
  edad: number | undefined;
  direccion?: string;
  localidad?: string;
  provincia?: string;
}    