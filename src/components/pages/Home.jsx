import Banner from "../layouts/home/Banner";
import OurPartnersU from "../layouts/home/OurPartnersU";
import BecomeAPartnerSection from "../layouts/home/BecomeAPartnerSection";
import KeyFeatures from "../layouts/home/KeyFeatures";
import StepsOfPartership from "../layouts/home/StepsOfPartership";
import IntroducingOurselves from "../layouts/home/IntroducingOurselves";
import WhyUs from "../layouts/home/WhyUs";
import SEO from "../layouts/SEO";

const Home = () => {
  return (
    <>
     <SEO
        title="Global Alliance | International Education & Recruitment"
        description="Explore global study opportunities with Global Alliance. We connect students, universities and trusted international education recruitment partners."
      />
      <Banner />
      <KeyFeatures/>
      <StepsOfPartership/>
      <IntroducingOurselves/>
      <WhyUs/>
      <OurPartnersU />
      <BecomeAPartnerSection/>
    </>
  );
};

export default Home;
