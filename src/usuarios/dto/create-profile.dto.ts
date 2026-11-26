import { IsDateString, IsPhoneNumber, IsString, IsUrl } from "class-validator";

export class CreateProfileDto {

    @IsUrl()
    website?: string;
    
    // @IsPhoneNumber()
    @IsString()
    telefono?: string;

    // @IsDateString()
    @IsString()
    birthDate?: string;

    @IsString()
    avatarUrl?: string;

    @IsString()
    bio?: string;

}
