import { z } from "zod";


export const createPropertySchema = z.object({
    name: z.string({message: 'Name is required'}),
    description: z.string({message: 'Description is required'}),
    area: z.number({message: 'Area is required'})
}).required();
export type CreatePropertyZodDto = z.infer<typeof createPropertySchema>;