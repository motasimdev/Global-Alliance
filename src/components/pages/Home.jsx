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
        title="Your Gateway to Higher Education | Global Alliance"
        description="Global Alliance is one of the best and most trusted study abroad consultancy agencies in Bangladesh, helping students find the right universities and study abroad opportunities through expert guidance."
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
