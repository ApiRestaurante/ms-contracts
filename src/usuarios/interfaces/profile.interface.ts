import { ICliente } from '../../clientes/interfaces/cliente.interface';

export interface IProfile {
  telefono?: string | undefined;
  website?: string | undefined;
  birthDate?: string | undefined;
  avatarUrl?: string | undefined;
  bio?: string | undefined;
}