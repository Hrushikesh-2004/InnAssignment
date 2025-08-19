import { IsString, IsNumberString ,IsEmail, IsEnum, Length, IsOptional, Matches} from "class-validator";
import { DocumentType, Gender, Language, Organization, Services, Vehicle } from "../interfaces/helper.interface";
import { Transform } from "class-transformer";

export class CreateUserDto{
    @IsString()
    fullName!: string;

    @IsEmail()
    email!: string

    @IsNumberString()
    @Length(10, 15)
    phone!: string

    @IsEnum(Gender, {message: 'Gender should be eiter Male, Female or Others'})
    gender!: Gender

    @IsEnum(Language, { each: true, message: 'Languages must be from given list'})    
    languages!: Language[]

    @IsOptional()
    @IsEnum(Vehicle, { message: "Vechile should be from the list"})
    vehicleType!: Vehicle;

    @IsOptional()
    @IsString()
    @Matches(/^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/, {
      message: "Vehicle number must be in format AA12BB1234"
    })
    @Transform(({ value }) => (value === '' ? undefined : value))
    vehicleNumber!: string;

    @IsEnum(Organization, {message: 'Organization is not valid'})
    orgName!: Organization;

    @IsEnum(Services, { message: 'services should be from the specified services'})
    serviceType!: Services

    @IsOptional()
    @IsEnum(DocumentType, {message: 'Selected Document should be only of specified type'})
    kycDocType!: DocumentType

    [key: string]: any;

}
