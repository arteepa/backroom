import { redirect } from "next/navigation";
import { createRenterProfile } from "@/app/actions";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { FormField, Input } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getProfiles, getSessionContext } from "@/lib/data";

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; error?: string }>;
}) {
  const [{ profile }, profiles, params] = await Promise.all([getSessionContext(), getProfiles(), searchParams]);

  if (!profile) {
    redirect("/login?next=/admin/users");
  }

  if (profile.role !== "admin") {
    redirect("/");
  }

  return (
    <SiteShell hideAdminButton>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-semibold text-accent">Admin</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Usuarios</h1>
            <p className="mt-3 text-text-muted">Sólo el admin puede crear perfiles para renters en el MVP.</p>
          </div>

          {params.created ? (
            <Alert title="Usuario creado" tone="success">
              El usuario ya puede pedir un magic link con ese correo.
            </Alert>
          ) : null}

          {params.error ? (
            <Alert title="No pudimos crear el usuario" tone="danger">
              {params.error}
            </Alert>
          ) : null}

          <Card>
            <CardHeader>
              <CardTitle>Crear renter</CardTitle>
              <CardDescription>Guarda email, nombre y WhatsApp/contacto para que el formulario de reserva sea mínimo.</CardDescription>
            </CardHeader>
            <form action={createRenterProfile} className="space-y-4">
              <FormField label="Email">
                <Input name="email" placeholder="persona@correo.com" required type="email" />
              </FormField>
              <FormField label="Nombre">
                <Input name="name" placeholder="Nombre de la persona" required />
              </FormField>
              <FormField label="WhatsApp / contacto">
                <Input name="whatsappContact" placeholder="+52..." />
              </FormField>
              <SubmitButton className="w-full" pendingLabel="Creando...">
                Crear usuario
              </SubmitButton>
            </form>
          </Card>
        </section>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Perfiles creados</CardTitle>
                <CardDescription>Admins y renters con acceso al magic link.</CardDescription>
              </div>
              <ButtonLink href="/admin" size="sm" variant="secondary">
                Volver
              </ButtonLink>
            </div>
          </CardHeader>
          {profiles.length > 0 ? (
            <div className="space-y-3">
              {profiles.map((userProfile) => (
                <article className="rounded-xl border border-border bg-surface-muted p-4" key={userProfile.id}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-text">{userProfile.name}</h2>
                      <p className="text-sm text-text-muted">{userProfile.email}</p>
                      {userProfile.whatsappContact ? (
                        <p className="text-sm text-text-muted">{userProfile.whatsappContact}</p>
                      ) : null}
                    </div>
                    <Badge variant={userProfile.role === "admin" ? "booked" : "available"}>{userProfile.role}</Badge>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState description="Crea el primer renter para probar solicitudes reales." title="No hay perfiles todavía" />
          )}
        </Card>
      </div>
    </SiteShell>
  );
}
