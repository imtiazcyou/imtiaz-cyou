import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/PageTitle";
import { settings } from "@/data/store";

export default function Support() {
  const wa = settings.support_whatsapp.replace(/[^0-9]/g, "");
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageTitle title="Support — IMTIAZ" />
      <h1 className="text-3xl font-bold sm:text-4xl">Support</h1>
      <p className="mt-3 text-muted-foreground">
        Questions about an order, a payment, or a custom project? Reach out and include your order number if you have one.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <Mail className="h-6 w-6 text-primary" />
          <p className="mt-3 font-semibold">Email</p>
          {settings.support_email ? (
            <Button asChild variant="link" className="px-0">
              <a href={`mailto:${settings.support_email}`}>{settings.support_email}</a>
            </Button>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">Coming soon</p>
          )}
        </div>
        <div className="glass rounded-2xl p-6">
          <MessageCircle className="h-6 w-6 text-accent" />
          <p className="mt-3 font-semibold">WhatsApp</p>
          {wa ? (
            <Button asChild variant="link" className="px-0">
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
                {settings.support_whatsapp}
              </a>
            </Button>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">Coming soon</p>
          )}
        </div>
      </div>
    </div>
  );
}
