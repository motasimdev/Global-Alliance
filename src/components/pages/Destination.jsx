import React from "react";
import Destination_Banner from "../layouts/destination/Destination_Banner";
import Destination_CardGrid from "../layouts/destination/Destination_CardGrid";
import destinations from "../../data/destinations.json";
import SEO from "../layouts/SEO";

const Destination = () => {
  return (
    <>
      <SEO
        title="Study Abroad Destinations | Explore Countries | Global Alliance"
        description="Explore international study destinations with Global Alliance. Compare countries, discover universities, tuition fees, scholarships, work opportunities and admission options for studying abroad."
      />
      <Destination_Banner />
      <Destination_CardGrid destinations={destinations} />
    </>
  );
};

export default Destination;
