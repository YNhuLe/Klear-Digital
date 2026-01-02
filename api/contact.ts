import { VercelRequest, VercelResponse } from "@vercel/node"; 
import {Resend} from "resend";


const resend = new Resend(process.env.RESEND_API_KEY);

async function handler(req: VercelRequest, res: VercelResponse) {

if ( req.method !== "POST"){
    return res.status(405).json({ message: "Method Not Allowed" });
}

const {name, email, service, message} = req.body;
console.log("Contact form submitted:", req.body);


if( !name || !email || !service || !message){
    return res.status(400).json({ message: "All fields are required." });
}

try{
    await resend.emails.send({
        from: "nic@kleardigital.co",
        to:"nic@kleardigital.co",
       replyTo:email,
        subject: `New Contact Form Submission: ${service}`,
        html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>Name:</strong> ${name}</p>   
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Service Interested In:</strong> ${service}</p>
        <p><strong>Message:</strong> ${message}</p>
        `
    })
    return res.status(200).json({ message: "Email sent successfully." });
}catch(error: any){
    console.error("Error sending email:", error);
    return res.status(500).json({ error: error.message });
}
   
}

export default handler;