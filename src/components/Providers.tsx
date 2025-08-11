"use client";

import { IntlProvider, AbstractIntlMessages } from "next-intl";

interface ProvidersProps {
  locale: string;
  messages: AbstractIntlMessages;
  children: React.ReactNode;
}

export default function Providers({ locale, messages, children }: ProvidersProps) {
  return (
    <IntlProvider locale={locale} messages={messages}>
      
      <main className="container mx-auto p-4">
        {children}
      </main>
      
    </IntlProvider>
  );
}