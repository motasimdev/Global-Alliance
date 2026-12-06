import React from "react";
import { Link } from "react-router";
import error from "/src/assets/error/404 error2.svg";
import Container from "../Container";
import Breadcrumb from "../layouts/Breadcrumb";
import SEO from "../layouts/SEO";

const Error = () => {
  const breadcrumbItems = [
    { to: "/", label: "Home" },
    { to: "", label: "Page Not Found" },
  ];

  return (
    <>
      <SEO
        title="Page Not Found (404) | Global Alliance"
        description="The page you are looking for could not be found. Visit the Global Alliance homepage to explore international study opportunities and education services."
        noindex={true}
      />
      <Breadcrumb items={breadcrumbItems} />
      <section className="pt-10 md:pt-0">
        <Container>
          <div className="md:flex items-center">
            <div className="md:w-[50%]">
              <div className="text-center ">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-secondary">
                  Oops!
                </h1>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary">
                  Page Not Found..
                </h2>
                <Link
                  to="/"
                  className="inline-block mt-8 px-6 py-3 text-sm md:text-base font-semibold text-white bg-primary rounded-xl hover:bg-primary/90 transition-colors duration-200"
                >
                  Go to Homepage
                </Link>
              </div>
            </div>
            <div className="md:w-[50%]">
              <div className="max-w-140">
                <img
                  src={error}
                  alt="404 Page Not Found illustration"
                  className="w-full h-60 lg:h-90"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Error;
