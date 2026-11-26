import { Type } from "class-transformer";
import { IsEmail, IsNotEmpty, IsNumber, IsString, MaxLength, MinLength, ValidateNested } from "class-validator";

export class CreateClienteDto {

    @IsString()
    nif: string | undefined;


    @IsString()
    @MinLength(2)
    @MaxLength(50)
    nombre: string | undefined;

    @IsString()
    @MinLength(2)
    @MaxLength(50)
    apellido: string | undefined;

    @IsNumber()
    edad: number | undefined;

    @IsString()
    direccion?: string;

    @IsString()
    localidad?: string;
    
    @IsString()
    provincia?: string;
}
