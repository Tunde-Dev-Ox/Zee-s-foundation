import Header from './components/header/Header';
import Footer from "./components/footer/Footer";
import BankDetailsCard from "./components/card/BankDetailsCard";
import Hero from "./components/hero/Hero";
import CoreInitiatives from "./components/section/coreInitiatives/CoreInitiatives";
import HomeAboutSection from "./components/section/homeAboutSection/HomeAboutSection";
import HomeChallengeSection from "./components/section/homeChallengeSection/HomeChallengeSection";
import Mission2030 from "./components/section/mission2030/Mission2030";
import MissionSection from "./components/section/missionSection/MissionSection";
import StorySection from "./components/section/storySection/StorySection";
import MapSection from "./components/section/mapSection/MapSection";
import ProblemSection from "./components/section/problemSection/ProblemSection";
import HelpSection from "./components/section/helpSection/HelpSection";
import FounderStorySection from "./components/section/founderStorySection/FounderStorySection";
import GivingSection from "./components/section/givingSection/GivingSection";
import LatestBlogs from "./components/section/latestBlogs/LatestBlogs";
import ContactCTA from "./components/section/contactCTA/ContactCTA";
import TakeAction from "./components/section/takeAction/TakeAction";
import MissionBanner from "./components/section/missionBanner/MissionBanner";

export const revalidate = 60;

export default function Home() {

  return (
    <div className="overflow-x-hidden w-full">
      <Header variant="transparent" />
      <main id="main-content" className="bg-white">
        <Hero />
        {/* <MissionSection /> */}
        <HomeAboutSection />
        <HomeChallengeSection />
        <CoreInitiatives />
        <Mission2030 />
        <FounderStorySection />
        <GivingSection />
        <LatestBlogs />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
