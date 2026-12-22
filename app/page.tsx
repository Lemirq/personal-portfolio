import HiddenContentBlock from "@/components/HiddenContentBlock";
import InteractiveBiography from "@/components/InteractiveBiography";
import SanFranciscoShelf from "@/components/SanFranciscoShelf";
import { profile } from "@/content/profile";
import { pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: profile.name,
  description: profile.tagline,
  path: "/",
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HiddenContentBlock />
      <InteractiveBiography profileImage={profile.image} />
      <SanFranciscoShelf />
    </>
  );
}
