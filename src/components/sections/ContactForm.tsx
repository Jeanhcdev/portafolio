"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useTranslations } from "@/hooks/useTranslations";
import { sendEmail } from '@/app/actions';

const initialState = {
    error: null,
    success: false,
};

function SubmitButton() {
    const { pending } = useFormStatus();
    const t = useTranslations(); 
    return (
        <button 
            type="submit" 
            disabled={pending}
            className=" border border-primary hover:bg-primary text-primary hover:text-primary-foreground font-bold py-2 px-4 rounded transition-colors duration-300 w-full disabled:bg-border"
            >
            {pending ? t.ContactForm.sending : t.ContactForm.send}
        </button>
    );
}

export function ContactForm() {
  
    const [state, formAction] = useFormState(sendEmail, initialState);
    const t = useTranslations(); 

    return (
        <form action={formAction} className="space-y-4 max-w-xl mx-auto">
            <input
                type="email"
                name="senderEmail"
                required
                placeholder={t.ContactForm.email}
                className="w-full p-2 rounded bg-border border border-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
            />
            <textarea
                name="message"
                required
                rows={5}
                placeholder={t.ContactForm.message}
                className="w-full p-2 rounded bg-border border border-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
            />
            <SubmitButton />
            {state.error && <p className="text-red-500">{state.error}</p>}
            {state.success && <p className="text-green-500">{t.ContactForm.messageSent}</p>}
        </form>
    );
}