import HiddenContentBlock from "@/components/HiddenContentBlock";
import InteractiveBiography from "@/components/InteractiveBiography";
import SanFranciscoShelf from "@/components/SanFranciscoShelf";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <>
      <HiddenContentBlock />
      <InteractiveBiography profileImage={profile.image} />
      <SanFranciscoShelf />
    </>
  );
}
