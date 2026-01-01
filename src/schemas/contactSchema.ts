import {z} from "zod";

const contactSchema = z.object({
    name: z.string().nonempty("Name is required"),
    email: z.string().nonempty("Email is required").email("Invalid email address"),
    service: z.string().nonempty("Service is required!!!"),
    message: z.string().nonempty("Message is required"),
})

export default contactSchema;
export type ContactFormData = z.infer<typeof contactSchema>;