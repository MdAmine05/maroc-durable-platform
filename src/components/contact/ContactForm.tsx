
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const SUBJECTS = [
  "Problème technique",
  "Partenariat",
  "Formation",
  "Autre…"
];

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm<FormValues>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: FormValues) => {
    // In a real app, send to backend here!
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    toast({ title: "Merci", description: "Nous vous répondrons bientôt !" });
    reset();
  };

  return (
    <Card className="shadow-xl p-0">
      <CardContent className="px-6 py-8 md:px-8">
        <h2 className="text-xl md:text-2xl font-semibold text-brand-blue mb-6">Formulaire de contact</h2>
        {!submitted ? (
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1 text-brand-blue">Nom complet</label>
              <Input
                id="name"
                {...register("name", { required: "Merci d'entrer votre nom complet" })}
                placeholder="Votre nom"
                className={errors.name ? "border-red-500" : ""}
                disabled={isSubmitting}
              />
              {errors.name && <div className="text-sm text-red-500">{errors.name.message}</div>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1 text-brand-blue">Adresse email</label>
              <Input
                id="email"
                type="email"
                {...register("email", {
                  required: "Merci d'entrer votre email",
                  pattern: {
                    value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                    message: "Adresse email invalide"
                  }
                })}
                placeholder="ex: contact@fmdd.org"
                className={errors.email ? "border-red-500" : ""}
                disabled={isSubmitting}
              />
              {errors.email && <div className="text-sm text-red-500">{errors.email.message}</div>}
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-1 text-brand-blue">Sujet</label>
              <select
                id="subject"
                {...register("subject", { required: "Merci de sélectionner un sujet" })}
                className={`block w-full rounded-md border px-3 py-2 text-sm ${errors.subject ? "border-red-500" : "border-input"} bg-background focus-visible:ring-2 focus-visible:ring-brand-teal`}
                disabled={isSubmitting}
              >
                <option value="">Sélectionnez un sujet</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.subject && <div className="text-sm text-red-500">{errors.subject.message}</div>}
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1 text-brand-blue">Message</label>
              <Textarea
                id="message"
                {...register("message", {
                  required: "Merci de saisir votre message",
                  minLength: { value: 10, message: "10 caractères minimum" }
                })}
                rows={5}
                placeholder="Votre message"
                className={errors.message ? "border-red-500" : ""}
                disabled={isSubmitting}
              />
              {errors.message && <div className="text-sm text-red-500">{errors.message.message}</div>}
            </div>
            <Button
              type="submit"
              className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white font-bold mt-4"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Envoi en cours…" : "Envoyer"}
            </Button>
          </form>
        ) : (
          <div className="py-8 text-center">
            <div className="text-2xl mb-4">✅</div>
            <h3 className="text-lg font-semibold text-brand-blue mb-2">Merci, nous vous répondrons bientôt !</h3>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setSubmitted(false)}
            >Envoyer un autre message</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ContactForm;
