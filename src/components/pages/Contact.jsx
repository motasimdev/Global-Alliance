import React from "react";
import ContactFormAddress from "../layouts/contact/ContactFormAddress";
import BecomeAPartnerSection from "../layouts/home/BecomeAPartnerSection";
import SEO from "../layouts/SEO";


const Contact = () => {
  return (
    <>
     <SEO
        title="Contact Us | Global Alliance – Get in Touch"
        description="Get in touch with Global Alliance for international education, university admissions and recruitment partnership enquiries. Our team is ready to help you explore global opportunities."
      />
      <ContactFormAddress/>
      <BecomeAPartnerSection/>
    </>
  );
};

export default Contact;
