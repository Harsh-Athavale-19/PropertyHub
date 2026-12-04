import SectionHeading from "@/components/frontend/common/sections/SectionHeading";
import Features from "@/components/frontend/home/why-choose/Features";
import Mission from "@/components/frontend/static-pages/about/Mission";
import Image from "next/image";

const AboutPage = () => {
  return (
    <>
      {/* Breadcrumb Sections */}
      <section
        className="breadcumb-section2 p-0"
        style={{
          backgroundImage:
            'url("/assets/images/innerpages/backgrounds/header-bg-001.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="breadcumb-style1">
                <h2 className="title text-white">About Us</h2>
                <div className="breadcumb-list text-white fs-5">
                  <a href="#" className="text-white">
                    Home
                  </a>
                  <a href="#" className="text-white">
                    About
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Breadcrumb Sections */}
      {/* Our About Area */}
      <section className="our-about pb90">
        <div className="container">
          <div className="row" data-aos="fade-up" data-aos-delay="300">
            <div className="col-lg-6">
              {/* <h2>
                We&apos;re on a Mission to Change{" "}
                <br className="d-none d-lg-block" /> View of Real Estate Field.
              </h2> */}
              <SectionHeading
                heading={"About"}
                title={"About "}
                highlight={"PropertyHub"}
                subtitle={""}
              />
              <p className="text mb25">
                PropertyHub is dedicated to transforming the way people
                discover, buy, sell and invest in real estate across Navi
                Mumbai. With extensive industry knowledge and a deep
                understanding of the local property market, we offer
                comprehensive residential and commercial real estate solutions
                designed to meet the diverse needs of individuals, businesses
                and investors.
              </p>
              <p className="text mb55">
                Our approach is built on trust, transparency and a commitment to
                excellence. From identifying the right property to evaluating
                investment opportunities, we provide expert insights,
                personalized assistance and dependable guidance at every stage.
                At PropertyHub, we don't just deal in properties; we help create
                opportunities, secure investments and turn real estate
                aspirations into reality.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="position-relative mb30-md">
                <Image
                  width={600}
                  height={400}
                  priority
                  className="img-fluid w-100"
                  style={{
                    height: "auto",
                    objectFit: "cover",
                  }}
                  src={"/assets/images/home/meeting.png"}
                  alt="why choose"
                />
              </div>
            </div>
            <div className="row mt-4 pt-2">
              <Mission />
            </div>
          </div>
        </div>
      </section>
      {/* End Our About Area */}

      {/* ============= */}
      {/* <!-- Philosophy --> */}
      <section className="overx-hide">
        <div className="container">
          <div
            className="row align-items-md-center"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            <div className="col-md-6 col-lg-6">
              <div className="position-relative mb30-md">
                <Image
                  width={591}
                  height={685}
                  priority
                  className="w-100 h-100 cover"
                  src={"/assets/images/home/family-home-tour.png"}
                  alt="why chosse"
                />
                {/* <Link href="/">
                        <div className="iconbox-style5 d-flex align-items-center">
                          <span className="icon flaticon-home flex-shrink-0" />
                          <div className="iconbox-content flex-shrink-1 ms-2">
                            <p className="text mb-0">Total Units</p>
                            <h4 className="title mb-0">5000+</h4>
                          </div>
                        </div>
                      </Link> */}
              </div>
            </div>
            {/* End .col-6 */}

            <div
              className="col-md-6 col-lg-5 offset-lg-1"
              data-aos="fade-right"
              data-aos-delay="300"
            >
              <div className="main-title2">
                {/* <h2 className="title">Why Choose Us</h2>
                      <p className="paragraph fz15">
                        As the complexity of buildings to increase, the{" "}
                        <br className="d-none d-lg-block" />
                        field of architecture.
                      </p> */}

                <SectionHeading
                  heading={"Why PropertyHub"}
                  title={"Our "}
                  highlight={"Philosophy"}
                  subtitle={""}
                />
                <p>
                  With over 25 years of experience in Navi Mumbai, we believe
                  real estate decisions should be guided by knowledge,
                  transparency and a clear understanding of our clients’ goals.
                </p>
              </div>
              {/* End main-title2 */}

              <div className="why-chose-list">
                <Features />
              </div>
              {/* End .why-chose-list */}
            </div>
            {/* End .col-6 */}
          </div>
        </div>
      </section>
      {/*  <!-- End Philosophy --> */}

      {/* Our Logo */}
      <section className="our-about pb90">
        <div className="container">
          <div className="row" data-aos="fade-up" data-aos-delay="300">
            <div className="col-lg-6">
              <SectionHeading
                heading={"Logo"}
                title={"Our "}
                highlight={"Logo"}
                subtitle={""}
              />
              <p className="text mb25">
                Our logo brings together the two things PropertyHub stands for:
                the skyline of a growing city and the home within it. The
                layered towers in navy and gold represent trust, stability and
                the premium developments we help our clients discover, while the
                roof and window at the centre symbolise the personal dream of
                owning a home. The flowing gold line beneath reflects a smooth,
                guided journey from first enquiry to the day you receive your
                keys.
              </p>
            </div>
            <div className="col-lg-6 d-flex align-items-center justify-content-center">
              <div className="position-relative mb30-md w-100 text-center">
                <Image
                  width={400}
                  height={100}
                  priority
                  className="img-fluid mw-100"
                  style={{
                    width: "100%",
                    maxWidth: "400px",
                    height: "auto",
                    objectFit: "contain",
                  }}
                  src={"/assets/images/logo/propertyhub-logo.png"}
                  alt="why choose"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Our Logo */}
    </>
  );
};

export default AboutPage;
