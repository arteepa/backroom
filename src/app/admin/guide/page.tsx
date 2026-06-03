import { redirect } from "next/navigation";
import { addGuideSection, updateGuideSection } from "@/app/actions";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField, Input, Select, Textarea } from "@/components/ui/form-field";
import { SiteShell } from "@/components/site-shell";
import { getActiveSpace, getGuideSections, getSessionContext } from "@/lib/data";

export default async function AdminGuidePage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; error?: string }>;
}) {
  const [{ profile }, space, params] = await Promise.all([getSessionContext(), getActiveSpace(), searchParams]);

  if (!profile) {
    redirect("/login?next=/admin/guide");
  }

  if (profile.role !== "admin") {
    redirect("/");
  }

  const sections = await getGuideSections(space.id, true);

  return (
    <SiteShell hideAdminButton>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-accent">Admin</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-text">Guía del espacio</h1>
            <p className="mt-3 max-w-2xl text-text-muted">
              Mantén separados el resumen público y los detalles visibles sólo después de aprobación.
            </p>
          </div>
          <ButtonLink href="/admin" variant="secondary">
            Volver
          </ButtonLink>
        </div>

        {params.created ? (
          <Alert title="Sección creada" tone="success">
            La guía ya incluye la nueva sección.
          </Alert>
        ) : null}

        {params.error ? (
          <Alert title="No pudimos guardar" tone="danger">
            {params.error}
          </Alert>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-4">
            {sections.map((section) => (
              <Card key={section.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <CardTitle>{section.title}</CardTitle>
                    <Badge variant={section.visibility === "public_summary" ? "available" : "booked"}>
                      {section.visibility === "public_summary" ? "Resumen público" : "Sólo aprobado"}
                    </Badge>
                  </div>
                </CardHeader>
                <form action={updateGuideSection} className="space-y-4">
                  <input name="sectionId" type="hidden" value={section.id} />
                  <FormField label="Título">
                    <Input defaultValue={section.title} name="title" required />
                  </FormField>
                  <FormField label="Contenido">
                    <Textarea defaultValue={section.content} name="body" required />
                  </FormField>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Orden">
                      <Input defaultValue={section.order} name="sortOrder" required type="number" />
                    </FormField>
                    <FormField label="Visibilidad">
                      <Select defaultValue={section.visibility} name="visibility">
                        <option value="public_summary">Resumen público</option>
                        <option value="approved_booking_only">Sólo aprobado</option>
                      </Select>
                    </FormField>
                  </div>
                  <SubmitButton pendingLabel="Guardando..." variant="secondary">
                    Guardar sección
                  </SubmitButton>
                </form>
              </Card>
            ))}
          </section>

          <Card>
            <CardHeader>
              <CardTitle>Agregar sección</CardTitle>
              <CardDescription>Usa contenido corto y práctico para reducir explicaciones repetidas.</CardDescription>
            </CardHeader>
            <form action={addGuideSection} className="space-y-4">
              <FormField label="Título">
                <Input name="title" required />
              </FormField>
              <FormField label="Contenido">
                <Textarea name="body" required />
              </FormField>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Orden">
                  <Input defaultValue={sections.length + 1} name="sortOrder" required type="number" />
                </FormField>
                <FormField label="Visibilidad">
                  <Select defaultValue="approved_booking_only" name="visibility">
                    <option value="public_summary">Resumen público</option>
                    <option value="approved_booking_only">Sólo aprobado</option>
                  </Select>
                </FormField>
              </div>
              <SubmitButton className="w-full" pendingLabel="Creando...">
                Crear sección
              </SubmitButton>
            </form>
          </Card>
        </div>
      </div>
    </SiteShell>
  );
}
