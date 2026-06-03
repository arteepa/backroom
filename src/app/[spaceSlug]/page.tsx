import { notFound } from "next/navigation";
import { RequestSpaceCard, RequestSpaceStickyFooter } from "@/components/request-space-panel";
import { SpacePhotoGallery } from "@/components/space-photo-gallery";
import { SiteShell } from "@/components/site-shell";
import { CalendarDayIcon, GuideIcon, LocationIcon } from "@/components/ui/icons";
import {
  ContentSection,
  ListRow,
  SectionList,
  SectionListItem,
} from "@/components/ui/section-list";
import { getActiveSpace, getGuideSections, getSessionContext } from "@/lib/data";
import { getSpaceSlug } from "@/lib/routes";
import { paraleloPhotos } from "@/lib/space-photos";
import { getTodayDateInput } from "@/lib/utils";

const approximateLocationMap =
  "https://www.openstreetmap.org/export/embed.html?bbox=-109.9630%2C27.4913%2C-109.9270%2C27.5153&layer=mapnik";

export default async function SpacePage({
  params,
}: {
  params: Promise<{ spaceSlug: string }>;
}) {
  const [space, { profile }, { spaceSlug }] = await Promise.all([
    getActiveSpace(),
    getSessionContext(),
    params,
  ]);

  if (spaceSlug !== getSpaceSlug(space)) {
    notFound();
  }

  const publicGuide = await getGuideSections(space.id);
  const requestDate = getTodayDateInput(space.timezone);

  return (
    <SiteShell>
      <div className="space-y-5 pb-28 lg:space-y-8 lg:pb-0">
        <SpacePhotoGallery photos={paraleloPhotos} />

        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <section className="lg:space-y-6">
            <div className="max-w-3xl pb-5 lg:pb-0">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-xs font-semibold leading-4 text-accent">
                  Tiny Office
                </span>
                <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-xs font-semibold leading-4 text-accent">
                  Estudio de Podcast
                </span>
              </div>
              <h1 className="mt-3 text-4xl font-bold leading-10 tracking-tight text-text sm:text-5xl sm:leading-[3.35rem]">
                {space.name}
              </h1>
              <p className="mt-5 text-md text-text-muted">{space.description}</p>
            </div>

            <SectionList className="lg:grid lg:grid-cols-2 lg:gap-4">
              <SectionListItem>
                <ListRow
                  description="Este espacio no se puede rentar por horas."
                  media={<CalendarDayIcon />}
                  title="Renta por día completo"
                />
              </SectionListItem>
              <SectionListItem>
                <ListRow
                  description={space.includedAmenities}
                  media={<GuideIcon />}
                  title="Qué incluye"
                />
              </SectionListItem>
            </SectionList>
          </section>

          <aside className="lg:space-y-6">
            <RequestSpaceCard
              className="hidden lg:block"
              pricing={space.pricing}
              profile={profile}
              requestDate={requestDate}
            />

            {publicGuide.length > 0 ? (
              <ContentSection
                description="Resumen visible antes de aprobar una reserva."
                title="Guía pública"
              >
                <SectionList className="lg:space-y-4 lg:divide-y-0">
                  {publicGuide.map((section) => (
                    <SectionListItem
                      className="lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none"
                      key={section.id}
                    >
                      <div className="lg:hidden">
                        <ListRow
                          description={section.content}
                          media={<GuideIcon />}
                          title={section.title}
                        />
                      </div>
                      <section className="hidden lg:block">
                        <h3 className="font-semibold text-text">{section.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-text-muted">{section.content}</p>
                      </section>
                    </SectionListItem>
                  ))}
                </SectionList>
              </ContentSection>
            ) : null}
          </aside>
        </div>
        <SectionList className="mt-5 border-t border-border pt-5 lg:mt-8 lg:divide-y-0 lg:border-t-0 lg:pt-0">
          <SectionListItem>
            <ListRow
              description={
                <>
                  <p>
                    {space.publicLocation}. La dirección exacta se muestra después de aprobar la
                    reserva.
                  </p>
                  <div className="relative mt-4 h-48 overflow-hidden rounded-xl border border-border bg-surface-muted sm:h-64">
                    <iframe
                      aria-label={`Mapa aproximado de ${space.publicLocation}`}
                      className="h-full w-full"
                      loading="lazy"
                      src={approximateLocationMap}
                      title={`Mapa aproximado de ${space.publicLocation}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/70 bg-primary/10"
                    />
                  </div>
                </>
              }
              media={<LocationIcon />}
              title="Ubicación aproximada"
            />
          </SectionListItem>
        </SectionList>
        <RequestSpaceStickyFooter
          className="lg:hidden"
          pricing={space.pricing}
          profile={profile}
          requestDate={requestDate}
        />
      </div>
    </SiteShell>
  );
}
