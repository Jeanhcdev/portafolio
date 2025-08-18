"use client";
import { useTranslations } from "@/hooks/useTranslations";
import { ContactForm } from "./ContactForm";

const Contact = () => {
    const t = useTranslations(); 

    return (
        <section id="contacto"  className="max-w-2xl mx-auto bg-card pt-6 pb-8 px-8 rounded-lg shadow-lg shadow-foreground/30 hover:shadow-foreground/50 transition-all duration-300">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-4">
                    <span className="text-primary">{t.Contact.title}</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12">
                    {t.Contact.description}
                </p>
                <ContactForm />
            </div>
        </section>
    );
};
export default Contact;