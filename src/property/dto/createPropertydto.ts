import { IsInt, IsString, Length } from "class-validator";

export class CreatePropertyDto {
    @IsString({always: true})
    name: string;
    @IsString()
    @Length(2, 300, {groups: ['create']})
    @Length(1, 300, {groups: ['update']})
    description: string;
    @IsInt({ groups: ['create', 'update'] })
    price: number;

}