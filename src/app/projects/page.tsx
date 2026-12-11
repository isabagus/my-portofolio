import type { Metadata } from 'next';
import { ProjectsDirectory } from '@/components/projects/projects-directory';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected client, competition prototype, and academic software engineering projects.',
};

export default function ProjectsPage() {
  return <ProjectsDirectory />;
}
