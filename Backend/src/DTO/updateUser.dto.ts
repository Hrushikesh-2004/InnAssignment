import { IsString, IsNumberString, IsEmail, IsEnum, Length, IsOptional, Matches } from "class-validator";
import { DocumentType, Gender, Language, Organization, Services, Vehicle } from "../interfaces/helper.interface";
import { Transform } from "class-transformer";

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    fullName?: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsNumberString()
    @Length(10, 15)
    phone?: string;

    @IsOptional()
    @IsEnum(Gender, { message: 'Gender should be either Male, Female or Others' })
    gender?: Gender;

    @IsOptional()
    @IsEnum(Language, { each: true, message: 'Languages must be from given list' })
    languages?: Language[];

    @IsOptional()
    @IsEnum(Vehicle, { message: "Vehicle should be from the list" })
    vechileType?: Vehicle;

    @IsOptional()
    @IsString()
    @Matches(/^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/, {
        message: "Vehicle number must be in format AA12BB1234"
    })
    @Transform(({ value }) => (value === '' ? undefined : value))
    vechileNumber?: string;

    @IsOptional()
    @IsEnum(Organization, { message: 'Organization is not valid' })
    orgName?: Organization;

    @IsOptional()
    @IsEnum(Services, { message: 'Services should be from the specified services' })
    serviceType?: Services;

    @IsOptional()
    @IsEnum(DocumentType, { message: 'Selected Document should be only of specified type' })
    kycDocType?: DocumentType;

    [key: string]: any;

}
