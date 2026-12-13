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
        title="Global Alliance | International Education Consultancy & Student Recruitment agency in Bangladesh"
        description="Global Alliance is a trusted student recruitment agency in Bangladesh, connecting international universities with local education company while helping students find the right study abroad opportunities through expert student consultancy services."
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
