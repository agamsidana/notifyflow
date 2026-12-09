import { Type } from "class-transformer";
import { IsEnum, IsNumber, IsOptional, IsString, Max, Min } from "class-validator";
import { NotifcationStatus } from "../enums/notification.status.enum";

export class PaginationQueryDto{

    @IsOptional()
    @Type(()=>Number)
    @IsNumber()
    @Min(1)
    page:number = 1;

    @IsOptional()
    @Type(()=>Number)
    @IsNumber()
    @Min(1)
    @Max(100)
    limit:number = 10;

    @IsOptional()
    @IsString()
    search?:string;

    @IsOptional()
    @IsEnum(NotifcationStatus)
    status?:NotifcationStatus;

}