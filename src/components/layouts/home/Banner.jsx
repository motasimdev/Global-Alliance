import { useInView } from "../../../hooks/useInView";
import Container from "../../Container";
import { PiGraduationCapFill } from "react-icons/pi";
import P18 from "../../P18";
import map from "/src/assets/home/map.webp";

import Marquee from "react-fast-marquee";
import CountUp from "react-countup";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa6";
import { GiTiedScroll } from "react-icons/gi";
import { SiOrganicmaps } from "react-icons/si";

const Banner = () => {
  const observerOptions = {
    once: true,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const [ref, isInView] = useInView(observerOptions);
  const [ref2, inView2] = useInView(observerOptions);
  const [ref4, inView4] = useInView(observerOptions);
  const [ref5, inView5] = useInView(observerOptions);
  const [ref6, inView6] = useInView(observerOptions);
  //counter up

  const mobileLogos = Object.entries(
    import.meta.glob(
      "/src/assets/university-logos/mobile/*.{png,jpg,jpeg,svg,webp}",
      {
        eager: true,
        import: "default",
      },
    ),
  ).map(([path, logo]) => ({
    name: path
      .split("/")
      .pop()
      .replace(/\.[^/.]+$/, "")
      .toUpperCase(),
    logo,
  }));

  const desktopLogos = Object.fromEntries(
    Object.entries(
      import.meta.glob(
        "/src/assets/university-logos/desktop/*.{png,jpg,jpeg,svg,webp}",
        {
          eager: true,
          import: "default",
        },
      ),
    ).map(([path, logo]) => [
      path
        .split("/")
        .pop()
        .replace(/\.[^/.]+$/, "")
        .toUpperCase(),
      logo,
    ]),
  );
  return (
    <>
      <link rel="preload" as="image" href={map} fetchPriority="high" />
      <section className="relative bg-linear-to-b from-white to-[#e6e6ec] pt-10 pb-5 md:pb-20 lg:pt-15 lg:pb-30">
        <Container>
          <div className="relative md:flex justify-between items-center md:gap-x-8 lg:gap-x-0">
            <div ref={ref} className="md:w-[50%] ">
              <h1
                className=" lg:pr-23 text-[40px] lg:text-[58px] leading-11 md:leading-13 lg:leading-16 text-secondary font-extrabold"
                style={{
                  animation: isInView
                    ? "reveal 700ms ease-out 0ms both"
                    : "none",
                  opacity: 0,
                  transform: "translateY(3.5rem)",
                }}
              >
                Gateway to <span className="text-primary">Global Student </span>
                Recruitment
              </h1>
              <p
                className="text-[22px] text-secondary lg:pr-26 pt-5 pb-3 lg:text-justify"
                style={{
                  animation: isInView
                    ? "reveal 700ms ease-out 200ms both"
                    : "none",
                  opacity: 0,
                  transform: "translateY(3.5rem)",
                }}
              >
                We simplify everything, from selecting the perfect university to
                obtaining your student visa.
              </p>
              <Link to={"/become-a-partner"}>
                <button
                  style={{
                    animation: isInView
                      ? "reveal 700ms ease-out 300ms both"
                      : "none",
                    opacity: 0,
                    transform: "translateY(3.5rem)",
                  }}
                  className="py-2 lg:py-3 px-4 lg:px-4 mt-4 lg:mt-8 text-[14px] md:text-lg font-medium lg:font-bold rounded-xl bg-secondary text-white border border-white flex items-center gap-x-4 cursor-pointer  hover:bg-primary transition duration-300 shadow-xl shadow-gray-400"
                >
                  Become a Partner{" "}
                  <FaArrowRight className="animate-bounce mt-1 " />{" "}
                </button>
              </Link>
            </div>

            {/* ================== right ===================== */}
            <div className=" md:w-[50%] mt-4 md:mt-0">
              <div className="md:flex justify-end md:gap-x-4 lg:gap-x-7">
                <div className="md:w-[45%] flex flex-col gap-y-3">
                  {/* ==============box one======== */}
                  <div
                    ref={ref2}
                    style={{
                      opacity: 0,
                      animation: inView2
                        ? `reveal 700ms ease-out 0ms both`
                        : "none",
                    }}
                    className="group lg:flex justify-center py-4 md:py-5 md:px-8 bg-secondary rounded-xl"
                  >
                    <div className="size-9 md:size-14 rounded-full bg-white flex items-center justify-center shrink-0 mx-auto">
                      <PiGraduationCapFill className="text-secondary text-2xl md:text-4xl group-hover:-translate-y-1 group-hover:text-primary transition duration-400" />
                    </div>
                    <div className="relative lg:ml-5 text-center lg:text-left mt-3 lg:mt-0">
                      <P18
                        text={"University"}
                        className={"text-white font-semibold"}
                      />
                      <CountUp
                        className="relative account-balance text-xl md:text-2xl text-white font-bold z-10"
                        start={0}
                        end={29}
                        duration={3}
                        useEasing={false}
                        separator=","
                      />{" "}
                      <span className="relative text-xl md:text-2xl text-white font-bold z-10">
                        +
                      </span>
                    </div>
                  </div>
                  {/* ==============box one======== */}

                  {/* ==============box two======== */}
                  <div
                    className="bg-[#b5b5f8] pt-2 md:pt-2.5 px-2 md:px-3 lg:px-4 pb-3 md:pb-5 rounded-xl flex flex-col gap-y-2 shadow-[0px_5px_8px_-2px_rgba(0,0,0,0.3)]"
                    style={{
                      animation: "reveal 700ms ease-out 80ms both",
                    }}
                  >
                    <div className="w-full h-54 md:h-30 lg:h-40">
                      <img
                        src={map}
                        alt="Global map showing study abroad destinations"
                        className="w-full h-full rounded-xl object-cover"
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                      />
                    </div>
                    <div
                      ref={ref4}
                      style={{
                        opacity: 0,
                        animation: inView4
                          ? `reveal 700ms ease-out 80ms both`
                          : "none",
                      }}
                      className="group lg:flex justify-center py-4 md:py-5 md:px-5 lg:px-8 text-center lg:text-left bg-primary rounded-xl shadow-[0px_5px_8px_-2px_rgba(0,0,0,0.3)]"
                    >
                      <div className="size-9 md:size-11 lg:size-14 rounded-full bg-white grid place-items-center shrink-0 mx-auto">
                        <SiOrganicmaps
                          aria-hidden="true"
                          className="text-secondary text-2xl md:text-3xl lg:text-4xl group-hover:-translate-y-1 group-hover:text-primary transition duration-400"
                        />
                      </div>
                      <div className="lg:ml-5 mt-3 lg:mt-0">
                        <P18
                          text={"Study Destination"}
                          className={"text-white font-semibold"}
                        />
                        <CountUp
                          className="account-balance text-xl md:text-2xl text-white font-bold"
                          start={0}
                          end={15}
                          duration={3}
                          useEasing={true}
                          separator=","
                        />{" "}
                      </div>
                    </div>
                  </div>
                  {/* ==============box two======== */}
                </div>

                {/* ===============box three================= */}
                <div className="md:w-[40%] flex flex-col gap-y-4">
                  <div
                    ref={ref5}
                    style={{
                      opacity: 0,
                      animation: inView5
                        ? `reveal 700ms ease-out 0ms both`
                        : "none",
                    }}
                    className="bg-[url(/src/assets/home/oldest-university.webp)] bg-cover bg-center rounded-xl h-76 md:h-42 lg:h-56 flex flex-col justify-end"
                  >
                    <div className="w-full rounded-b-xl px-2 py-3 md:py-0 lg:py-3 bg-[#00000081]">
                      <p className="text-base md:text-xs lg:text-sm text-white">
                        The University of al-Qarawiyyin in Fez, Morocco, founded
                        in 859 CE, The oldest university in the world.
                      </p>
                    </div>
                  </div>
                  {/* ====================== */}
                  <div
                    ref={ref6}
                    style={{
                      opacity: 0,
                      animation: inView6
                        ? `reveal 700ms ease-out 80ms both`
                        : "none",
                    }}
                    className="group lg:flex justify-center py-4 md:py-5 md:px-5 lg:px-8 text-center bg-primary rounded-xl shadow-[0px_5px_8px_-2px_rgba(0,0,0,0.3)]"
                  >
                    <div className="size-9 md:size-11 lg:size-14 rounded-full bg-white grid place-items-center shrink-0 mx-auto">
                      <GiTiedScroll className="text-secondary text-2xl md:text-3xl lg:text-4xl group-hover:-translate-y-1 group-hover:text-primary transition duration-400" />
                    </div>
                    <div className="lg:ml-5 mt-3 lg:mt-0">
                      <P18
                        text={"Student helped"}
                        className={"text-white font-semibold"}
                      />
                      <CountUp
                        className="account-balance text-xl md:text-2xl text-white font-bold"
                        start={0}
                        end={200}
                        duration={3}
                        useEasing={true}
                        separator=","
                      />{" "}
                      <span className="text-xl md:text-2xl text-white font-bold">
                        +
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <style>{`
          @keyframes reveal {
            from {
              opacity: 0;
              transform: translateY(3.5rem);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .animation-none {
              animation: none !important;
              opacity: 1 !important;
              transform: none !important;
            }
          }
        `}</style>
      </section>
      <div className="bg-[#e6e6ece0] py-2 lg:py-6">
        <Marquee speed={80} gradient={false} pauseOnHover={true}>
          {mobileLogos.map((uni) => (
            <div
              key={uni.name}
              className="mx-10 flex shrink-0 items-center justify-center"
            >
              <picture className="flex h-12 shrink-0 items-center lg:h-[72px]">
                <source
                  media="(min-width: 1024px)"
                  srcSet={desktopLogos[uni.name] || uni.logo}
                />

                <img
                  src={uni.logo}
                  alt={uni.name}
                  className="block h-full w-auto max-w-40 object-contain"
                />
              </picture>
            </div>
          ))}
        </Marquee>
      </div>
    </>
  );
};

export default Banner;
