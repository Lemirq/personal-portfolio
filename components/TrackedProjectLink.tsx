'use client';

import Link from 'next/link';
import posthog from 'posthog-js';
import { BsArrowUpRight } from 'react-icons/bs';

interface TrackedProjectLinkProps {
  url: string;
  projectTitle: string;
  className?: string;
}

export function TrackedProjectLink({ url, projectTitle, className }: TrackedProjectLinkProps) {
  const handleClick = () => {
    posthog.capture('project_link_clicked', {
      project_title: projectTitle,
      url: url,
    });
  };

  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
    >
      Visit site <BsArrowUpRight aria-hidden="true" />
    </Link>
  );
}
