
import ContactForm from "./ContactForm";


export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-teal-900 via-emerald-800 to-teal-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(16,185,129,0.2),transparent_50%)]"></div>
      <div className="container mx-auto max-w-3xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-5 py-2 bg-emerald-400/20 backdrop-blur-sm border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-semibold">
            LET'S TALK
          </div>
          <h2 className="mb-4 text-5xl font-bold text-white">Get In Touch</h2>
          <p className="text-teal-100 text-lg">
            Ready to grow your business? Let's talk.
          </p>
        </div>

     <ContactForm />
      </div>
    </section>
  );
}