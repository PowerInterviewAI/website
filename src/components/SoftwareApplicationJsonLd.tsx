import { JsonLd } from '@/components/JsonLd';
import { TOUR_VIDEO } from '@/config/homeMedia';
import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';
import { buildSoftwareApplicationJsonLd, buildVideoJsonLd, buildWebSiteJsonLd } from '@/lib/jsonLd';
import { getPlans } from '@/lib/plans';

/**
 * The home page's schema: the app itself, the WebSite block Google reads on the home page to
 * pick the site name it shows above results, and the hero's narrated tour (named and described
 * in the page's language, narrated in English). Split out of page.tsx to keep that file about
 * layout.
 */
export function SoftwareApplicationJsonLd({ locale }: { locale: Locale }) {
  const { tour } = getMessages(locale).story;
  const video = buildVideoJsonLd({
    ...TOUR_VIDEO,
    name: tour.title,
    description: tour.description,
    inLanguage: 'en',
  });

  return (
    <>
      <JsonLd data={buildWebSiteJsonLd(locale)} />
      <JsonLd data={buildSoftwareApplicationJsonLd(getPlans(), locale)} />
      {video && <JsonLd data={video} />}
    </>
  );
}

export default SoftwareApplicationJsonLd;
