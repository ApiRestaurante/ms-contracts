import { ICliente } from '../../clientes/interfaces/cliente.interface';
import { IProfile } from './profile.interface';

export interface IUsuario {
  username: string | undefined;
  email: string | undefined;
  password: string | undefined;
  profile?: IProfile;
  cliente?: ICliente
  nif?: string
}