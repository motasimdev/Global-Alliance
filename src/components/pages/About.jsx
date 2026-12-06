import AboutHeader from "../layouts/aboutUs/AboutHeader";
import AboutMission from "../layouts/aboutUs/AboutMission";
import AboutWeAreOne from "../layouts/aboutUs/AboutWeAreOne";
import SEO from "../layouts/SEO";

const About = () => {
  return (
    <>
      <SEO
        title="About Us | Global Alliance – International Education"
        description="Learn about Global Alliance, our mission and vision, and how we connect students, universities and international education recruitment partners worldwide."
      />
      <AboutHeader />
      <AboutWeAreOne />
      <AboutMission />
    </>
  );
};

export default About;
