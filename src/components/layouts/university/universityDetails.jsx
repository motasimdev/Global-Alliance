import { useParams, Link } from "react-router";
import universitiedData from "../../../data/universities.json";
import Breadcrumb from "../Breadcrumb";
import UniversityDetails_Banner from "./UniversityDetails_Banner";
import UniversityDetails_About from "./UniversityDetails_About";
import UniversityDetails_Accreditation from "./UniversityDetails_Accreditation";
import UniversityDetails_Admission from "./UniversityDetails_Admission";
import UniversityDetails_TuitionFees from "./UniversityDetails_TuitionFees";
import UniversityDetails_Intakes from "./UniversityDetails_Intakes";
import UniversityDetails_Scholarships from "./UniversityDetails_Scholarships";
import UniversityDetails_Courses from "./UniversityDetails_Courses";
import SEO from "../SEO";
import FloatingBackButton from "../../FloatingBackButton";

const UniversityDetails = () => {
  const { slug } = useParams();
  const universities = universitiedData.universities.find(
    (b) => b.slug === slug,
  );

  if (!universities) {
    return (
      <>
        <SEO noindex={true} />
        <p>University not found</p>
      </>
    );
  }

  const breadcrumbItems = [
    { to: "/", label: "Home" },
    { to: "/university", label: "university" },
    { to: "", label: universities.name },
  ];

  const universitySchema = {
    "@type": "CollegeOrUniversity",
    "@id": `https://www.globalalliance.my/university-details/${universities.slug}#university`,
    ...(universities.name && { name: universities.name }),
    ...(universities.website && { url: universities.website }),
    ...(universities.description && { description: universities.description }),
    ...(universities.logo && { logo: universities.logo }),
    ...(universities.image && { image: universities.image }),
    ...((universities.city || universities.country) && {
      address: {
        "@type": "PostalAddress",
        ...(universities.city && { addressLocality: universities.city }),
        ...(universities.country && { addressCountry: universities.country }),
      },
    }),
  };

  const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.globalalliance.my/",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "University",
      "item": "https://www.globalalliance.my/university",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": universities.name,
    },
  ],
};

  return (
    <>
      <SEO
        title={`${universities.name} | Courses, Fees & Admissions | Global Alliance`}
        description={`Explore ${universities.name} in ${universities.city}, ${universities.country}. Discover courses, admission requirements, tuition fees, intakes and scholarships with Global Alliance.`}
        schema={[universitySchema, breadcrumbSchema]}
      />
      <Breadcrumb items={breadcrumbItems} />
      <FloatingBackButton top={80} />
      <UniversityDetails_Banner university={universities} />
      <UniversityDetails_About university={universities} />
      <UniversityDetails_Accreditation university={universities} />
      <UniversityDetails_Admission university={universities} />
      <UniversityDetails_TuitionFees university={universities} />
      <UniversityDetails_Intakes university={universities} />
      <UniversityDetails_Scholarships university={universities} />
      <UniversityDetails_Courses university={universities} />
    </>
  );
};

export default UniversityDetails;
