import { PageHero } from "./PageHero";
import { PlaceholderTag } from "./Placeholder";

/**
 * Placeholder legal page. Legal copy must be supplied by Tusked Fit (and
 * reviewed by a qualified professional); nothing is drafted here.
 */
export function LegalPage({ title }: { title: string }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={[title]} />
      <section className="bg-ink py-24 sm:py-32">
        <div className="shell">
          <div className="max-w-2xl border border-dashed border-lime/40 p-8 sm:p-12">
            <PlaceholderTag label="Content required" />
            <p className="type-lead mt-6 text-bone/80">
              The {title.toLowerCase()} will be published here once Tusked Fit supplies the approved text.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mute">
              No legal copy has been drafted for this preview. Add the final, reviewed document before launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
