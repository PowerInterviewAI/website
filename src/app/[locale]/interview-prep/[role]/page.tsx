import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PageChrome } from '@/components/PageChrome';
import { RolePage } from '@/components/RolePage';
import { InstallPanel } from '@/components/sections';
import { ROLE_SLUGS, rolePath } from '@/config/routes';
import { getRole } from '@/content/roles';
import { buildMetadata } from '@/lib/metadata';

interface RolePageProps {
  params: Promise<{ locale: string; role: string }>;
}

/** One page per role in ROLE_SLUGS; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return ROLE_SLUGS.map((role) => ({ role }));
}

export async function generateMetadata({ params }: RolePageProps): Promise<Metadata> {
  const role = getRole((await params).role);
  if (!role) return {};

  // English only for now (ENGLISH_ONLY_ROUTES): every locale canonicalises to the English URL.
  return buildMetadata({
    title: role.metaTitle,
    description: role.metaDescription,
    path: rolePath(role.slug),
    translated: false,
  });
}

export default async function InterviewPrepRolePage({ params }: RolePageProps) {
  const role = getRole((await params).role);
  if (!role) notFound();

  return (
    <PageChrome>
      <RolePage role={role} />
      <InstallPanel />
    </PageChrome>
  );
}
