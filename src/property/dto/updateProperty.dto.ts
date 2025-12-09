import { PartialType } from "@nestjs/mapped-types";
import { CreatePropertyDto } from "./createPropertydto";

export class UpdatePropertyDto extends PartialType(CreatePropertyDto) {

}