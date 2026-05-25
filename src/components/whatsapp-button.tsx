import { ButtonLink } from "@/components/ui/button";

export function WhatsAppButton({
  className,
  label = "Contactar por WhatsApp",
  message,
  phone,
}: {
  className?: string;
  label?: string;
  message: string;
  phone: string;
}) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <ButtonLink className={className} href={href} variant="whatsapp">
      {label}
    </ButtonLink>
  );
}
