import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateNotificationDto{

    @IsEmail()
    to!:string;

    @IsString()
    @IsNotEmpty()
    subject!:string;

    @IsString()
    @IsNotEmpty()
    body!:string

}