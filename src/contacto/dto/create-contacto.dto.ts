import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';

export class CreateContactoDto {
    @IsString({ message: 'El nombre debe ser texto' })
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    @MaxLength(100, { message: 'El nombre no debe superar los 100 caracteres' })
    nombres: string;

    @IsString({ message: 'El apellido debe ser texto' })
    @IsNotEmpty({ message: 'El apellido es obligatorio' })
    @MaxLength(100, { message: 'El apellido no debe superar los 100 caracteres' })
    apellidos: string;

    @IsString({ message: 'El DNI debe ser texto' })
    @IsNotEmpty({ message: 'El DNI es obligatorio' })
    @Matches(/^\d{8}$/, { message: 'El DNI debe tener 8 dígitos' })
    dni: string;

    @IsString({ message: 'El cargo debe ser texto' })
    @IsNotEmpty({ message: 'El cargo es obligatorio' })
    @MaxLength(100, { message: 'El cargo no debe superar los 100 caracteres' })
    cargo: string;

    @IsString({ message: 'La empresa debe ser texto' })
    @IsNotEmpty({ message: 'La empresa es obligatoria' })
    @MaxLength(150, { message: 'La empresa no debe superar los 150 caracteres' })
    empresa: string;

    @IsEmail({}, { message: 'El correo no es válido' })
    @IsNotEmpty({ message: 'El correo es obligatorio' })
    correo: string;

    @IsString({ message: 'La descripción debe ser texto' })
    @IsNotEmpty({ message: 'La descripción es obligatoria' })
    @MaxLength(1000, { message: 'La descripción no debe superar los 1000 caracteres' })
    descripcion: string;
}