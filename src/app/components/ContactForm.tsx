import { Button } from "./ui/button";
import { Input } from "./ui/form-input";
import { Textarea } from "./ui/form-input";
import {  Send } from "lucide-react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import type { ContactFormData } from "../../schemas/contactSchema";
import contactSchema from "../../schemas/contactSchema";
import axios from "axios";
import {toast} from "sonner";
function ContactForm(){

const { register, handleSubmit, formState: { errors , isSubmitting}, reset } = useForm<ContactFormData>({
  resolver: zodResolver(contactSchema), defaultValues:{
    service:""
  }
});

const onSubmit = async (data: ContactFormData) => {

  const loadingToast = toast.loading("Sending message...");
  try {
 await axios.post("/api/contact", data
    );
    

      // alert("Email sent successfully!");
      toast.success("Email sent successfully.", {
        id: loadingToast
      });
      reset();
 

  } catch (err:any) {
    console.error(err);
    // alert("Error sending email");
    toast.error("Failed to send email. Please try again.", {
      id: loadingToast
    })
    if (err.response) {
      console.log("Error sending email: " + (err.response.data.error || err.response.data.message));
    } else {
      console.log("Error sending email: " + err.message);
    }
  }
};

    return(
        <>
           <form 
           onSubmit={handleSubmit(onSubmit)}
           className="space-y-6 bg-white/95 backdrop-blur-lg rounded-3xl p-10 shadow-2xl border border-white/20">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-teal-900 mb-2">
                Name
              </label>
              <Input
                // id="name"
                {...register("name")}
                placeholder="Your name"
                className="border-2 border-gray-200 focus:border-teal-600 focus:ring-teal-600 rounded-xl h-12"
              />
               {errors.name && (
            <p className="text-sm text-red-600 mt-1">
              {errors.name.message}
            </p>
          )}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-teal-900 mb-2">
                Email
              </label>
              <Input
                // id="email"
                {...register("email")}
                type="email"
                placeholder="your@email.com"
                className="border-2 border-gray-200 focus:border-teal-600 focus:ring-teal-600 rounded-xl h-12"
              /> {errors.email && (
            <p className="text-sm text-red-600 mt-1">
              {errors.email.message}
            </p>
          )}
            </div>
          </div>

          <div>
            <label htmlFor="service" className="block text-sm font-bold text-teal-900 mb-2">
              Service Interested In
            </label>
            <select
            //   id="service"
    
                // value={service}

                {...register("service")}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent h-12 font-medium"
            >
                <option value="" disabled >Select a service</option>
              <option>Search Engine Optimization (SEO)</option>
              <option>Digital Advertising</option>
              <option>Content Marketing</option>
              <option>Email Marketing</option>
              <option>Website Development and Analytics</option>
                 <option >Multiple Services</option>
            </select>
             {errors.service && (
            <p className="text-sm text-red-600 mt-1">
              {errors.service.message}
            </p>
          )}
          </div>

          <div className="pl-2">
            <label htmlFor="message" className="block text-sm font-bold text-teal-900 mb-2">
              Message
            </label>
            <Textarea
            //   id="message"
              placeholder="Tell us about your project..."
              rows={6}
              {...register("message")}
              className="border-2 border-gray-200 focus:border-teal-600 focus:ring-teal-600 rounded-xl"
            />
             {errors.message && (
            <p className="text-sm text-red-600 mt-1">
              {errors.message.message}
            </p>
          )}
          </div>

          <Button 
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-7 text-lg font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 hover:cursor-pointer transition-all ">
           {isSubmitting ? "Sending..." : "Send Message"}
            <Send className="ml-2 h-6 w-6" />
          </Button>
        </form>
        </>
    )
}
export default ContactForm;