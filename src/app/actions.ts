"use server"; 

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

type EmailActionState = {
    error: string | null;
    success: boolean;
};

export const sendEmail = async (prevState: EmailActionState, formData: FormData): Promise<EmailActionState> => {
    const senderEmail = formData.get('senderEmail');
    const message = formData.get('message');

    if (!senderEmail || typeof senderEmail !== 'string') {
        return { error: "Email no válido.", success: false };
    }
    if (!message || typeof message !== 'string') {
        return { error: "Mensaje no válido.", success: false };
    }

    try {
        await resend.emails.send({
        from: 'Contact Form <onboarding@resend.dev>',
        to: 'jeanhc.dev@gmail.com',
        subject: 'Nuevo mensaje desde tu portafolio',
        replyTo: senderEmail,
        text: `Recibiste un mensaje de: ${senderEmail}\n\nMensaje:\n${message}`,
        });

        return { success: true, error: null };
    } catch (error) {
        console.error(error);
        return { error: "Algo salió mal al enviar el email.", success: false };
    }
};