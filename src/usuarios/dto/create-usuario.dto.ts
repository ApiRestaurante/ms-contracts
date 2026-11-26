import { Type } from "class-transformer";
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength, ValidateNested } from "class-validator";
import { CreateProfileDto } from "./create-profile.dto";
import { CreateClienteDto } from "../../clientes/dto/create-cliente.dto";

export class CreateUsuarioDto {

    @IsString()
    nif?: string;

    @IsString()
    @MinLength(2)
    @MaxLength(50)
    username: string | undefined;

    @IsEmail({},{
        message:'El correo electrónico no es válido'
    }) 
    email?: string;

    @IsString()
    @MinLength(5)
    @MaxLength(20)
    password?: string;
     
    @ValidateNested() 
    @Type(() => CreateProfileDto)
    @IsNotEmpty()
    profile?: CreateProfileDto;

    @ValidateNested() 
    @Type(() => CreateClienteDto)
    @IsNotEmpty()
    cliente?: CreateClienteDto;

  
}
