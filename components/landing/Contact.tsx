"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import { profile } from "@/lib/profile";

interface ContactFormProps {
  compact?: boolean;
}

export function ContactForm({ compact = false }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        trackEvent("contact_form_submitted", { status: "success" });
        toast.success("Message sent!", {
          description: "I'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", message: "", website: "" });
      } else {
        trackEvent("contact_form_submitted", {
          status: "error",
          code: response.status,
        });
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.log(error);
      trackEvent("contact_form_submitted", { status: "network_error" });
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={cn(
        "mx-auto w-full rounded-none border border-border bg-card p-4 shadow-input md:rounded-2xl",
        compact ? "p-4 md:p-6" : "mt-8 max-w-md p-4 md:p-8"
      )}
    >


      {!compact ? (
        <>
          <h3 className="text-xl font-bold text-foreground">Get in touch</h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Tell me about the role, the team, and the timeline — or just say
            hello.
          </p>
        </>
      ) : null}

      <form className={compact ? "my-4" : "my-8"} onSubmit={handleSubmit}>
        <LabelInputContainer className="mb-3">
          <Label className="font-mono text-xs uppercase tracking-widest" htmlFor={compact ? "name-compact" : "name"}>
            Name
          </Label>
          <Input
            id={compact ? "name-compact" : "name"}
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            type="text"
            autoComplete="name"
            required
          />
        </LabelInputContainer>

        <LabelInputContainer className="mb-3">
          <Label className="font-mono text-xs uppercase tracking-widest" htmlFor={compact ? "email-compact" : "email"}>
            Email Address
          </Label>
          <Input
            id={compact ? "email-compact" : "email"}
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Your Email"
            type="email"
            autoComplete="email"
            required
          />
        </LabelInputContainer>

        <LabelInputContainer className={compact ? "mb-4" : "mb-8"}>
          <Label className="font-mono text-xs uppercase tracking-widest" htmlFor={compact ? "message-compact" : "message"}>
            Message
          </Label>
          <Textarea
            id={compact ? "message-compact" : "message"}
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about the role, team, and timeline..."
            className={cn(
              "resize-none",
              compact ? "min-h-[80px]" : "min-h-[120px]"
            )}
            required
          />
        </LabelInputContainer>

        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <button
          className="group/btn relative flex h-10 w-full items-center justify-center rounded-md bg-primary font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-70"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            "Send message"
          )}
          <BottomGradient />
        </button>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          {profile.responseTime}
        </p>
      </form>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
