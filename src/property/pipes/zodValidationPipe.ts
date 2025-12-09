import { ArgumentMetadata, BadRequestException, PipeTransform } from "@nestjs/common";
import { throwError } from "rxjs";
import { ZodSchema } from "zod";



export class ZodValidationPipe implements PipeTransform{
    constructor(private schema: ZodSchema){}
    transform(value: any, metadata: ArgumentMetadata) {
       
            const validatedValue = this.schema.safeParse(value)
            if(validatedValue.success) return validatedValue.data
    
            throw new BadRequestException(validatedValue.error.format());
        
    }
}