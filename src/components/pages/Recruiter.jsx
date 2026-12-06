import Container from "../Container";
import Heading from "../Heading";
import { Link } from "react-router";
import RecruiterBanner from "../layouts/recruiter/RecruiterBanner";
import Recruiter_WhyPartner from "../layouts/recruiter/Recruiter_WhyPartner";
import Recruiter_OurOffer from "../layouts/recruiter/Recruiter_OurOffer";
import Recruiter_HowItWork from "../layouts/recruiter/Recruiter_HowItWork";
import BecomeAPartnerSection from "../layouts/home/BecomeAPartnerSection";
import SEO from "../layouts/SEO";

const Recruiter = () => {
  return (
    <>
    <SEO
      title="International Education Recruitment Partners | Global Alliance"
      description="Partner with Global Alliance as an international education recruitment agency. Explore university partnerships, student recruitment opportunities and global collaboration with our international education network."
    />
      <RecruiterBanner />
      <Recruiter_WhyPartner/>
      <Recruiter_OurOffer/>
      <Recruiter_HowItWork/>
      <BecomeAPartnerSection/>
    </>
  );
};

export default Recruiter;
