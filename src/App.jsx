import React, { useEffect, useState, useCallback } from "react";
import SEO from "./components/SEO";

import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  Phone,
  Menu,
  X,
  CarFront,
  Users,
  Plane,
  TrainFront,
  MapPinned,
  Clock3,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  ArrowUp,
  Award,
} from "lucide-react";

// ==========================================
// BUSINESS DETAILS
// ==========================================

const PHONE = "+918179767441";
const WHATSAPP = "https://wa.me/918179767441";
const DISPLAY_PHONE = "8179767441";
const BUSINESS_NAME = "City Car Drivers";

const ADDRESS =
  "#607, I-Type, Site-5, HUDA Colony, Borabanda, Hyderabad, Telangana, India.";

const REGISTRATION = "0377691";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Pricing", "/pricing"],
  ["Contact", "/contact"],
];

// ==========================================
// SERVICES
// ==========================================

const services = [
  {
    icon: CarFront,
    title: "Temporary Drivers",
    description:
      "Flexible driver services for short-term and occasional travel.",
  },
  {
    icon: Users,
    title: "Permanent Drivers",
    description:
      "Driver service options for customers seeking longer-term arrangements.",
  },
  {
    icon: Clock3,
    title: "4-Hour & 8-Hour Services",
    description: "Short-duration and extended driver service options.",
  },
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Driver support for airport pickup and drop requirements.",
  },
  {
    icon: TrainFront,
    title: "Railway Station",
    description: "Driver services for railway station pickup and drop.",
  },
  {
    icon: MapPinned,
    title: "Outstation Services",
    description: "Driver services for journeys outside Hyderabad.",
  },
  {
    icon: ShieldCheck,
    title: "Emergency Service",
    description: "Contact us to discuss emergency driver requirements.",
  },
  {
    icon: Clock3,
    title: "24/7 Availability",
    description: "24-hour availability is advertised. Call to confirm.",
  },
];

// ==========================================
// HEADER
// ==========================================

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="container nav">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <b>CC</b>
          <span>
            <strong>CITY CAR</strong>
            <small>DRIVERS</small>
          </span>
        </Link>

        <button
          className="hamb"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "open" : ""}>
          {navItems.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </NavLink>
          ))}

          <Link
            className="navcall"
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={16} />
            Call Now
          </Link>
        </nav>
      </div>
    </header>
  );
}

// ==========================================
// CAR IMAGE
// ==========================================

function Car() {
  return (
    <div className="carstage">
      <div className="car-image-wrap">
        <img
          src="/city-car.jpg"
          alt="City Car Drivers Agency car driver services in Hyderabad"
          width="600"
          height="400"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <span className="carlabel">DRIVE WITH CONFIDENCE</span>
    </div>
  );
}

// ==========================================
// CINEMATIC OPENING INTRO
// ==========================================

function CinematicIntro({ onComplete }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="cinematic-intro"
      initial={{ opacity: 1 }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: 1.04,
              filter: "blur(8px)",
            }
      }
      transition={{
        duration: reduceMotion ? 0.3 : 1.1,
        ease: "easeInOut",
      }}
    >
      <div className="intro-graphics">
        <motion.div
          className="intro-ring intro-ring-one"
          animate={reduceMotion ? {} : { rotate: 360 }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="intro-ring intro-ring-two"
          animate={reduceMotion ? {} : { rotate: -360 }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="intro-orb intro-orb-one"
          animate={
            reduceMotion
              ? {}
              : {
                  y: [0, -25, 0],
                  opacity: [0.4, 0.9, 0.4],
                }
          }
          transition={{ duration: 4, repeat: Infinity }}
        />

        <motion.div
          className="intro-orb intro-orb-two"
          animate={
            reduceMotion
              ? {}
              : {
                  y: [0, 25, 0],
                  opacity: [0.3, 0.8, 0.3],
                }
          }
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      <div className="intro-content">
        <motion.div
          className="intro-logo"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          CC
        </motion.div>

        <motion.p
          className="intro-label"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          PROFESSIONAL DRIVER SERVICES
        </motion.p>

        <motion.h1
          className="intro-title"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          CITY CAR
          <span>DRIVERS</span>
        </motion.h1>

        <motion.div
          className="intro-line"
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        />

        <motion.p
          className="intro-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Your Journey, Our Responsibility
        </motion.p>

        <motion.div
          className="intro-details"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9 }}
        >
          <span>EST. 2006</span>
          <span className="intro-dot">•</span>
          <span>REG. NO. 0377691</span>
        </motion.div>

        <motion.p
          className="intro-location"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          HYDERABAD, TELANGANA
        </motion.p>
      </div>

      <motion.div
        className="intro-loading-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 3, ease: "linear" }}
      />
    </motion.div>
  );
}

// ==========================================
// PAGE TRANSITION
// ==========================================

function Page({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.main>
  );
}

// ==========================================
// REVEAL ANIMATION
// ==========================================

function Reveal({ children, delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// SERVICE CARD
// ==========================================

function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <Reveal delay={index * 0.05}>
      <article className="card">
        <div className="ico">
          <Icon />
        </div>

        <h3>{service.title}</h3>
        <p>{service.description}</p>

        <Link to="/contact" className="textlink">
          Contact us
          <ArrowUpRight size={15} />
        </Link>
      </article>
    </Reveal>
  );
}

// ==========================================
// HOME PAGE
// ==========================================

// function Home() {
//   return (
//     <>
//       <SEO
//         title="Car Driver Agency in Hyderabad | City Car Drivers"
//         description="Looking for car drivers in Hyderabad? City Car Drivers Agency offers temporary, permanent, airport transfer and outstation driver services. Established in 2006."
//         path="/"
//         businessSchema={true}
//       />

//       <section className="hero">
//         <div className="container herogrid">
//           <div className="herotxt">
//             <span className="eyebrow gold">
//               ESTABLISHED IN 2006 · REG. NO. {REGISTRATION}
//             </span>

//             <h1>
//               Car Driver Services
//               <br />
//               <em>in Hyderabad.</em>
//               <br />
//               For Every Journey.
//             </h1>

//             <p>
//               Reliable temporary and permanent driver services in Hyderabad.
//               Professional service and convenient driver support since 2006.
//             </p>

//             <div className="actions">
//               <Link className="btn goldbtn" to="/contact">
//                 <Phone size={17} />
//                 Call Now
//               </Link>

//               <Link className="btn outline" to="/services">
//                 Explore Services
//                 <ArrowRight size={16} />
//               </Link>
//             </div>

//             <div className="trust">
//               <span>
//                 <Award />
//                 Established 2006
//               </span>

//               <span>
//                 <Clock3 />
//                 24/7 availability advertised
//               </span>
//             </div>
//           </div>

//           <Car />
//         </div>

//         <div className="herobottom">
//           <span>HYDERABAD · TELANGANA</span>
//           <span>THE NAME YOU CAN TRUST SINCE 2006</span>
//         </div>
//       </section>

//       <div className="strip">
//         <div className="container stripgrid">
//           <div>
//             <b>2006</b>
//             <span>Established</span>
//           </div>

//           <div>
//             <b>24×7</b>
//             <span>Availability advertised</span>
//           </div>

//           <div>
//             <b>{REGISTRATION}</b>
//             <span>Registration number</span>
//           </div>
//         </div>
//       </div>

//       <section className="section container">
//         <div className="heading">
//           <span className="eyebrow">WHAT WE OFFER</span>
//           <h2>Driver services for every journey</h2>
//           <p>
//             From everyday travel to airport transfers, explore the driver
//             services offered by City Car Drivers.
//           </p>
//         </div>

//         <div className="cards">
//           {services.slice(0, 6).map((service, index) => (
//             <ServiceCard key={service.title} service={service} index={index} />
//           ))}
//         </div>

//         <div className="center">
//           <Link className="btn darkbtn" to="/services">
//             View All Services
//             <ArrowRight size={16} />
//           </Link>
//         </div>
//       </section>

//       <section className="feature">
//         <div className="container featuregrid">
//           <Reveal>
//             <span className="eyebrow gold">WHY CITY CAR DRIVERS</span>

//             <h2>A trusted name for driver services in Hyderabad.</h2>

//             <p>
//               Since 2006, we have advertised temporary and permanent driver
//               services for different travel needs.
//             </p>

//             <Link className="textlink lightlink" to="/about">
//               Know more about us
//               <ArrowRight size={16} />
//             </Link>
//           </Reveal>

//           <div className="featurelist">
//             {[
//               [
//                 "Experienced drivers",
//                 "Our supplied brochure advertises experienced drivers.",
//               ],
//               [
//                 "Flexible service options",
//                 "Temporary and permanent driver services.",
//               ],
//               [
//                 "Multiple travel needs",
//                 "City, airport, railway station and outstation services.",
//               ],
//             ].map(([title, description], index) => (
//               <Reveal delay={index * 0.1} key={title}>
//                 <div>
//                   <ShieldCheck />
//                   <span>
//                     <b>{title}</b>
//                     <small>{description}</small>
//                   </span>
//                 </div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="container cta">
//         <div>
//           <span className="eyebrow">NEED A DRIVER?</span>
//           <h2>Let's make your next journey easier.</h2>
//           <p>
//             Contact City Car Drivers to discuss your driver requirement and
//             confirm availability.
//           </p>
//         </div>

//         <Link className="btn goldbtn" to="/contact">
//           <Phone size={17} />
//           Call Now
//         </Link>
//       </section>
//     </>
//   );
// }

function Home() {
  return (
    <>
      <SEO
        title="Car Driver Agency in Hyderabad | City Car Drivers"
        description="Looking for car drivers in Hyderabad? City Car Drivers Agency offers temporary, permanent, airport transfer and outstation driver services. Established in 2006."
        path="/"
        businessSchema={true}
      />

      <section className="hero">
        <div className="container herogrid">
          <div className="herotxt">
            <span className="eyebrow gold">
              ESTABLISHED IN 2006 · REG. NO. {REGISTRATION}
            </span>

            {/* Main SEO Heading */}
            <h1>
              Car Driver Agency
              <br />
              <em>in Hyderabad.</em>
              <br />
              For Every Journey.
            </h1>

            <p>
              Reliable temporary and permanent driver services in Hyderabad.
              Professional service and convenient driver support since 2006.
            </p>

            <div className="actions">
              <Link className="btn goldbtn" to="/contact">
                <Phone size={17} />
                Call Now
              </Link>

              <Link className="btn outline" to="/services">
                Explore Services
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="trust">
              <span>
                <Award />
                Established 2006
              </span>

              <span>
                <Clock3 />
                24/7 availability advertised
              </span>
            </div>
          </div>

          <Car />
        </div>

        <div className="herobottom">
          <span>HYDERABAD · TELANGANA</span>
          <span>THE NAME YOU CAN TRUST SINCE 2006</span>
        </div>
      </section>

      <div className="strip">
        <div className="container stripgrid">
          <div>
            <b>2006</b>
            <span>Established</span>
          </div>

          <div>
            <b>24×7</b>
            <span>Availability advertised</span>
          </div>

          <div>
            <b>{REGISTRATION}</b>
            <span>Registration number</span>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="section container">
        <div className="heading">
          <span className="eyebrow">WHAT WE OFFER</span>

          <h2>Professional Driver Services in Hyderabad</h2>

          <p>
            From everyday travel to airport transfers, explore the driver
            services offered by City Car Drivers Agency.
          </p>
        </div>

        <div className="cards">
          {services.slice(0, 6).map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>

        <div className="center">
          <Link className="btn darkbtn" to="/services">
            View All Services
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="feature">
        <div className="container featuregrid">
          <Reveal>
            <span className="eyebrow gold">
              WHY CITY CAR DRIVERS
            </span>

            <h2>
              A Trusted Name for Driver Services in Hyderabad
            </h2>

            <p>
              Since 2006, we have advertised temporary and permanent driver
              services for different travel needs.
            </p>

            <Link className="textlink lightlink" to="/about">
              Know more about us
              <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="featurelist">
            {[
              [
                "Experienced drivers",
                "Our supplied brochure advertises experienced drivers.",
              ],
              [
                "Flexible service options",
                "Temporary and permanent driver services.",
              ],
              [
                "Multiple travel needs",
                "City, airport, railway station and outstation services.",
              ],
            ].map(([title, description], index) => (
              <Reveal delay={index * 0.1} key={title}>
                <div>
                  <ShieldCheck />

                  <span>
                    <b>{title}</b>
                    <small>{description}</small>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="container cta">
        <div>
          <span className="eyebrow">NEED A DRIVER?</span>

          <h2>Contact City Car Drivers Agency</h2>

          <p>
            Let's make your next journey easier. Contact us to discuss
            your driver requirement and confirm availability.
          </p>
        </div>

        <Link className="btn goldbtn" to="/contact">
          <Phone size={17} />
          Call Now
        </Link>
      </section>
    </>
  );
}



// ==========================================
// INNER PAGE HERO
// ==========================================

function PageHero({ tag, title, description }) {
  return (
    <section className="pagehero">
      <div className="container">
        <span className="eyebrow gold">{tag}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

// ==========================================
// ABOUT PAGE
// ==========================================

function About() {
  const vehicleSegments = [
    {
      title: "Sedans",
      description:
        "Comfortable vehicles for corporate travel, airport transfers and city journeys.",
      image:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=85",
      alt: "Sedan car for comfortable travel",
    },
    {
      title: "SUVs",
      description:
        "Spacious vehicles suitable for families, small groups and longer journeys.",
      image:
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&q=85",
      alt: "SUV vehicle for family travel",
    },
    {
      title: "Tempo Travellers",
      description:
        "Convenient group transportation for family trips, school outings and corporate travel.",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&q=85",
      alt: "Passenger travel vehicle",
    },
    {
      title: "Buses",
      description:
        "Travel solutions for larger groups, events, tours and organised journeys.",
      image:
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900&q=85",
      alt: "Passenger bus for group transportation",
    },
  ];

  const faqs = [
    {
      question: "How much do driver services cost?",
      answer:
        "Driver service charges vary depending on location, driver experience, vehicle type, duration and the purpose of the journey. Please contact us for current pricing.",
    },
    {
      question: "What types of drivers are available?",
      answer:
        "You can enquire about temporary and permanent drivers depending on your requirements.",
    },
    {
      question: "Can I hire a driver for a commercial vehicle?",
      answer:
        "You can contact us to discuss driver requirements for different commercial vehicle categories and confirm availability.",
    },
    {
      question: "Are the drivers experienced?",
      answer:
        "We aim to provide experienced drivers. Please contact us to confirm driver experience, verification procedures and suitability for your vehicle.",
    },
    {
      question: "Can I hire a driver over the phone?",
      answer:
        "Yes. Contact City Car Drivers by phone to discuss your requirements, availability and booking details.",
    },
  ];

  return (
    <>
      <SEO
        title="About City Car Drivers | Hyderabad"
        description="Learn about City Car Drivers, established in 2006, and explore our driver services and transportation options in Hyderabad."
        path="/about"
      />

      <PageHero
        tag="ABOUT OUR COMPANY"
        title={
          <>
            About <em>City Car Drivers</em>
          </>
        }
        description="Your journey matters to us. Discover our services, vehicle segments and commitment to comfortable travel."
      />

      <section className="section container about-overview">
        <Reveal>
          <div className="about-overview-content">
            <span className="eyebrow">WHO WE ARE</span>

            <h2>Your Transportation Partner in Hyderabad</h2>

            <p>
              City Car Drivers in Hyderabad provides transportation and driver
              service solutions for different customer requirements. We focus on
              customer service, convenient travel options and helping customers
              find suitable transportation for their journeys.
            </p>

            <p>
              Whether you need a vehicle for a family vacation, airport
              transfer, business trip, group outing or special occasion, our
              team can help you discuss suitable travel arrangements.
            </p>

            <div className="about-highlights">
              <div>
                <strong>2006</strong>
                <span>Established</span>
              </div>

              <div>
                <strong>4.8/5</strong>
                <span>Customer Rating*</span>
              </div>

              <div>
                <strong>198</strong>
                <span>Customer Reviews*</span>
              </div>
            </div>

            <small className="about-rating-note">
              *Rating and review count supplied for this website. Please verify
              the current figures before publishing.
            </small>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="about-overview-image">
            <img
              src="/city-car.jpg"
              alt="City Car Drivers vehicle"
              loading="lazy"
            />

            <div className="about-image-caption">
              <span>YOUR JOURNEY</span>
              <strong>OUR DRIVERS</strong>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="soft vehicle-segments-section">
        <div className="section container">
          <div className="heading">
            <span className="eyebrow">OUR VEHICLE SEGMENTS</span>
            <h2>Find the Right Vehicle for Your Journey</h2>
            <p>
              Explore different vehicle categories for individual travel, family
              journeys, business requirements and group transportation.
            </p>
          </div>

          <div className="vehicle-segments-grid">
            {vehicleSegments.map((vehicle, index) => (
              <Reveal delay={index * 0.08} key={vehicle.title}>
                <article className="vehicle-segment-card">
                  <div className="vehicle-segment-image">
                    <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />

                    <span className="vehicle-segment-number">0{index + 1}</span>
                  </div>

                  <div className="vehicle-segment-content">
                    <h3>{vehicle.title}</h3>
                    <p>{vehicle.description}</p>

                    <Link to="/contact" className="textlink">
                      Enquire Now
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section container seating-section">
        <div className="seating-content">
          <span className="eyebrow">TRAVEL COMFORT</span>

          <h2>Space and Comfort for Every Group</h2>

          <p>
            Whether you are travelling alone, with family, friends or
            colleagues, we can help you enquire about suitable vehicle
            categories and seating requirements.
          </p>

          <p>
            Vehicle availability and seating capacity depend on the selected
            vehicle. Contact us to discuss the number of passengers and luggage
            requirements.
          </p>

          <Link to="/contact" className="btn darkbtn">
            Discuss Your Requirements
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="seating-visual">
          <div>
            <Users size={35} />
            <strong>Individual Travel</strong>
            <span>Personal travel requirements</span>
          </div>

          <div>
            <Users size={35} />
            <strong>Family Travel</strong>
            <span>Comfortable family journeys</span>
          </div>

          <div>
            <Users size={35} />
            <strong>Group Travel</strong>
            <span>Group and corporate journeys</span>
          </div>
        </div>
      </section>

      <section className="feature about-commitment">
        <div className="container featuregrid">
          <Reveal>
            <span className="eyebrow gold">OUR COMMITMENT</span>

            <h2>More Than Transportation. A Better Travel Experience.</h2>

            <p>
              Our aim is to make your journey convenient and comfortable. We
              understand that reliable transportation is important for family
              holidays, business trips, airport transfers and special events.
            </p>

            <Link className="btn goldbtn" to="/contact">
              Contact Our Team
              <ArrowRight size={16} />
            </Link>
          </Reveal>

          <div className="featurelist">
            {[
              [
                "Customer Service",
                "Support in discussing your travel requirements.",
              ],
              [
                "Vehicle Options",
                "Different vehicle categories for different journeys.",
              ],
              [
                "Travel Convenience",
                "Options for individual, family and group travel.",
              ],
              [
                "Professional Support",
                "Contact us to discuss driver and vehicle availability.",
              ],
            ].map(([title, description], index) => (
              <Reveal delay={index * 0.1} key={title}>
                <div>
                  <ShieldCheck />
                  <span>
                    <b>{title}</b>
                    <small>{description}</small>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section container about-faq-section">
        <div className="heading">
          <span className="eyebrow">HAVE QUESTIONS?</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to common questions about our driver services and
            transportation options.
          </p>
        </div>

        <div className="about-faq-list">
          {faqs.map((faq, index) => (
            <details className="about-faq" key={index}>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{faq.question}</strong>
                <span className="faq-plus">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container cta">
        <div>
          <span className="eyebrow">PLAN YOUR NEXT JOURNEY</span>
          <h2>Let us help you find the right travel option.</h2>
          <p>
            Contact City Car Drivers for enquiries, vehicle options and driver
            service details.
          </p>
        </div>

        <Link className="btn goldbtn" to="/contact">
          Contact Us
          <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}

// ==========================================
// SERVICES PAGE
// ==========================================

// function Services() {
//   return (
//     <>
//       <SEO
//         title="Driver Services in Hyderabad | City Car Drivers"
//         description="Explore temporary, permanent, airport, railway station and outstation driver services in Hyderabad. Contact City Car Drivers for availability."
//         path="/services"
//       />

//       <PageHero
//         tag="WHAT WE DO"
//         title={
//           <>
//             Our Driver <em>Services</em>
//           </>
//         }
//         description="Driver support for everyday travel and different journey requirements in Hyderabad."
//       />

//       <section className="section container">
//         <div className="heading">
//           <span className="eyebrow">SERVICE OPTIONS</span>
//           <h2>Find the service that suits your journey</h2>
//           <p>
//             Call us to confirm current availability, timings, terms and charges.
//           </p>
//         </div>

//         <div className="detailgrid">
//           {services.map((service, index) => (
//             <ServiceCard key={service.title} service={service} index={index} />
//           ))}
//         </div>
//       </section>

//       <section className="container cta">
//         <div>
//           <span className="eyebrow">TALK TO OUR TEAM</span>
//           <h2>Need help choosing a driver service?</h2>
//           <p>Contact us and discuss your travel requirements.</p>
//         </div>

//         <a className="btn goldbtn" href={`tel:${PHONE}`}>
//           Call {DISPLAY_PHONE}
//         </a>
//       </section>
//     </>
//   );
// }

function Services() {
  return (
    <>
      <SEO
        title="Driver Services in Hyderabad | City Car Drivers"
        description="Explore temporary, permanent, airport, railway station and outstation driver services in Hyderabad. Contact City Car Drivers for availability."
        path="/services"
      />

      <PageHero
        tag="WHAT WE DO"
        title={
          <>
            Our Driver <em>Services</em>
          </>
        }
        description="Driver support for everyday travel and different journey requirements in Hyderabad."
      />

      <section className="section container">
        <div className="heading">
          <span className="eyebrow">SERVICE OPTIONS</span>
          <h2>Find the service that suits your journey</h2>
          <p>
            Call us to confirm current availability, timings, terms and charges.
          </p>
        </div>

        <div className="detailgrid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>
      </section>

      <section className="container cta">
        <div>
          <span className="eyebrow">TALK TO OUR TEAM</span>
          <h2>Need help choosing a driver service?</h2>
          <p>Contact us and discuss your travel requirements.</p>
        </div>

        <a className="btn goldbtn" href={`tel:${PHONE}`}>
          Call {DISPLAY_PHONE}
        </a>
      </section>
    </>
  );
}


// ==========================================
// PRICING PAGE
// ==========================================

// function Pricing() {
//   const packages = [
//     {
//       title: "4 Hours Driver Service",
//       price: "₹700",
//       duration: "4 Hours",
//       extra: "100",
//       description: "Driver service for a 4-hour requirement.",
//     },
//     {
//       title: "8 Hours Driver Service",
//       price: "₹1,050",
//       duration: "8 Hours",
//       extra: null,
//       description: "Driver service for an 8-hour requirement.",
//     },
//   ];

//   const additionalCharges = [
//     {
//       title: "City Pickup & Drop",
//       description:
//         "Pickup from one place and drop at another place within the city.",
//       price: "₹150 Extra",
//     },
//     {
//       title: "Cancellation Charges",
//       description: "Cancellation of duty within one hour.",
//       price: "₹250",
//     },
//     {
//       title: "Midnight Airport & Railway Station Duty",
//       description: "Pickup and drop service at midnight.",
//       price: "₹850",
//       extra: "Extra per hour: ₹100",
//     },
//     {
//       title: "Outstation Duty",
//       description:
//         "12-hour outstation driver service. Food charges are additional.",
//       price: "₹1,850",
//       extra: "Extra per hour: ₹120",
//     },
//     {
//       title: "Outstation Night Stay",
//       description:
//         "No night-stay charges for outstation duty. If the driver continues working at night, the applicable charge is:",
//       price: "₹100 / Hour",
//     },
//     {
//       title: "Driver Breakfast",
//       description: "Breakfast charges apply for duties before 8:00 AM.",
//       price: "₹70",
//     },
//     {
//       title: "Driver Dinner",
//       description: "Dinner charges apply after 9:30 PM.",
//       price: "₹100",
//     },
//   ];

//   const serviceFeatures = [
//     "Quality Service – Trusted Drivers",
//     "Our Motto: Gives Better Service",
//     "24×7 Services",
//   ];

//   const terms = [
//     "If any customer contacts the driver directly and anything happens, the business is not responsible.",
//     "The business is not responsible for any items missing from the vehicle.",
//     "Please do not call the driver directly. If you require a driver for another day, please inform us.",
//   ];

//   return (
//     <>
//       <SEO
//         title="Driver Service Charges in Hyderabad | City Car Drivers"
//         description="Check 4-hour, 8-hour, airport, railway station and outstation driver service charges from City Car Drivers in Hyderabad."
//         path="/pricing"
//       />

//       <PageHero
//         tag="OUR SERVICE CHARGES"
//         title={
//           <>
//             Service <em>Pricing</em>
//           </>
//         }
//         description="Clear and transparent driver service charges. Please review our packages and additional charges."
//       />

//       <section className="section container">
//         <div className="heading">
//           <span className="eyebrow">OUR PACKAGES</span>
//           <h2>Choose Your Driver Service</h2>
//           <p>
//             Affordable driver service packages for your travel requirements.
//           </p>
//         </div>

//         <div className="prices new-prices">
//           {packages.map((item, index) => (
//             <article
//               className={`price new-price-card ${index === 1 ? "featured" : ""}`}
//               key={item.title}
//             >
//               <div className="ico">
//                 <Clock3 />
//               </div>

//               <h3>{item.title}</h3>
//               <p>{item.description}</p>

//               <div className="new-price-amount">
//                 <strong>{item.price}</strong>
//                 <span>{item.duration}</span>
//               </div>

//               {item.extra && (
//                 <div className="extra-hour">
//                   Extra per hour: <strong>₹{item.extra}</strong>
//                 </div>
//               )}

//               <a className="btn darkbtn" href={`tel:${PHONE}`}>
//                 <Phone size={16} />
//                 Book This Service
//               </a>
//             </article>
//           ))}
//         </div>
//       </section>

//       <section className="pricing-features-section">
//         <div className="container pricing-features">
//           {serviceFeatures.map((feature, index) => (
//             <div className="pricing-feature" key={index}>
//               <ShieldCheck />
//               <h3>{feature}</h3>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="soft">
//         <div className="section container">
//           <div className="heading">
//             <span className="eyebrow">ADDITIONAL CHARGES</span>
//             <h2>Other Service Charges</h2>
//             <p>
//               Additional charges applicable depending on your travel
//               requirements.
//             </p>
//           </div>

//           <div className="additional-charges-grid">
//             {additionalCharges.map((item, index) => (
//               <article className="additional-charge-card" key={index}>
//                 <div className="charge-card-top">
//                   <div className="charge-number">
//                     {String(index + 1).padStart(2, "0")}
//                   </div>

//                   <strong className="charge-amount">{item.price}</strong>
//                 </div>

//                 <h3>{item.title}</h3>
//                 <p>{item.description}</p>

//                 {item.extra && <div className="charge-extra">{item.extra}</div>}
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="section container">
//         <div className="heading">
//           <span className="eyebrow">CUSTOMER INFORMATION</span>
//           <h2>Important Terms & Conditions</h2>
//           <p>
//             Please read the following conditions before arranging your duty.
//           </p>
//         </div>

//         <div className="pricing-terms">
//           {terms.map((term, index) => (
//             <div className="pricing-term" key={index}>
//               <span className="term-number">
//                 {String(index + 1).padStart(2, "0")}
//               </span>
//               <p>{term}</p>
//             </div>
//           ))}
//         </div>

//         <div className="pricing-contact">
//           <div>
//             <span className="eyebrow gold">NEED A DRIVER?</span>
//             <h2>Contact City Car Drivers</h2>
//             <p>
//               For bookings, availability and service information, please contact
//               us.
//             </p>
//           </div>

//           <a className="btn goldbtn" href={`tel:${PHONE}`}>
//             <Phone size={17} />
//             {DISPLAY_PHONE}
//           </a>
//         </div>
//       </section>
//     </>
//   );
// }


function Pricing() {
  const packages = [
    {
      title: "4 Hours Driver Service",
      price: "₹700",
      duration: "4 Hours",
      extra: "100",
      description: "Driver service for a 4-hour requirement.",
    },
    {
      title: "8 Hours Driver Service",
      price: "₹1,050",
      duration: "8 Hours",
      extra: null,
      description: "Driver service for an 8-hour requirement.",
    },
  ];

  const additionalCharges = [
    {
      title: "City Pickup & Drop",
      description:
        "Pickup from one place and drop at another place within the city.",
      price: "₹150 Extra",
    },
    {
      title: "Cancellation Charges",
      description: "Cancellation of duty within one hour.",
      price: "₹250",
    },
    {
      title: "Midnight Airport & Railway Station Duty",
      description: "Pickup and drop service at midnight.",
      price: "₹850",
      extra: "Extra per hour: ₹100",
    },
    {
      title: "Outstation Duty",
      description:
        "12-hour outstation driver service. Food charges are additional.",
      price: "₹1,850",
      extra: "Extra per hour: ₹120",
    },
    {
      title: "Outstation Night Stay",
      description:
        "No night-stay charges for outstation duty. If the driver continues working at night, the applicable charge is:",
      price: "₹100 / Hour",
    },
    {
      title: "Driver Breakfast",
      description: "Breakfast charges apply for duties before 8:00 AM.",
      price: "₹70",
    },
    {
      title: "Driver Dinner",
      description: "Dinner charges apply after 9:30 PM.",
      price: "₹100",
    },
  ];

  const serviceFeatures = [
    "Quality Service – Trusted Drivers",
    "Our Motto: Gives Better Service",
    "24×7 Services",
  ];

  const terms = [
    "If any customer contacts the driver directly and anything happens, the business is not responsible.",
    "The business is not responsible for any items missing from the vehicle.",
    "Please do not call the driver directly. If you require a driver for another day, please inform us.",
  ];

  return (
    <>
      <SEO
        title="Driver Service Charges in Hyderabad | City Car Drivers"
        description="Check 4-hour, 8-hour, airport, railway station and outstation driver service charges from City Car Drivers in Hyderabad."
        path="/pricing"
      />

      <PageHero
        tag="OUR SERVICE CHARGES"
        title={
          <>
            Service <em>Pricing</em>
          </>
        }
        description="Clear and transparent driver service charges. Please review our packages and additional charges."
      />

      <section className="section container">
        <div className="heading">
          <span className="eyebrow">OUR PACKAGES</span>
          <h2>Choose Your Driver Service</h2>
          <p>
            Affordable driver service packages for your travel requirements.
          </p>
        </div>

        <div className="prices new-prices">
          {packages.map((item, index) => (
            <article
              className={`price new-price-card ${index === 1 ? "featured" : ""}`}
              key={item.title}
            >
              <div className="ico">
                <Clock3 />
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="new-price-amount">
                <strong>{item.price}</strong>
                <span>{item.duration}</span>
              </div>

              {item.extra && (
                <div className="extra-hour">
                  Extra per hour: <strong>₹{item.extra}</strong>
                </div>
              )}

              <a className="btn darkbtn" href={`tel:${PHONE}`}>
                <Phone size={16} />
                Book This Service
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="pricing-features-section">
        <div className="container pricing-features">
          {serviceFeatures.map((feature, index) => (
            <div className="pricing-feature" key={index}>
              <ShieldCheck />
              <h3>{feature}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="soft">
        <div className="section container">
          <div className="heading">
            <span className="eyebrow">ADDITIONAL CHARGES</span>
            <h2>Other Service Charges</h2>
            <p>
              Additional charges applicable depending on your travel
              requirements.
            </p>
          </div>

          <div className="additional-charges-grid">
            {additionalCharges.map((item, index) => (
              <article className="additional-charge-card" key={index}>
                <div className="charge-card-top">
                  <div className="charge-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <strong className="charge-amount">{item.price}</strong>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                {item.extra && (
                  <div className="charge-extra">{item.extra}</div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="heading">
          <span className="eyebrow">CUSTOMER INFORMATION</span>
          <h2>Important Terms & Conditions</h2>
          <p>
            Please read the following conditions before arranging your duty.
          </p>
        </div>

        <div className="pricing-terms">
          {terms.map((term, index) => (
            <div className="pricing-term" key={index}>
              <span className="term-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>{term}</p>
            </div>
          ))}
        </div>

        <div className="pricing-contact">
          <div>
            <span className="eyebrow gold">NEED A DRIVER?</span>
            <h2>Contact City Car Drivers</h2>
            <p>
              For bookings, availability and service information, please contact
              us.
            </p>
          </div>

          <a className="btn goldbtn" href={`tel:${PHONE}`}>
            <Phone size={17} />
            {DISPLAY_PHONE}
          </a>
        </div>
      </section>
    </>
  );
}


// ==========================================
// CONTACT PAGE
// ==========================================

// function Contact() {
//   const mapUrl =
//     "https://www.google.com/maps/search/?api=1&query=" +
//     encodeURIComponent(ADDRESS);

//   return (
//     <>
//       <SEO
//         title="Contact City Car Drivers | Hyderabad"
//         description="Contact City Car Drivers in HUDA Colony, Borabanda, Hyderabad for driver services. Call or WhatsApp for service details."
//         path="/contact"
//       />

//       <PageHero
//         tag="GET IN TOUCH"
//         title={
//           <>
//             Contact <em>Us</em>
//           </>
//         }
//         description="Speak with City Car Drivers about your driver service requirements."
//       />

//       <section className="section container contactgrid">
//         <div className="contactcards">
//           <article>
//             <div className="ico">
//               <Phone />
//             </div>

//             <h3>Call Us</h3>
//             <p>For service availability, rates and details.</p>

//             <a href={`tel:${PHONE}`}>{DISPLAY_PHONE}</a>
//           </article>

//           <article>
//             <div className="ico">
//               <MessageCircle />
//             </div>

//             <h3>WhatsApp</h3>
//             <p>Contact us through WhatsApp.</p>

//             <a href={WHATSAPP} target="_blank" rel="noreferrer">
//               Message on WhatsApp ↗
//             </a>
//           </article>

//           <article>
//             <div className="ico">
//               <MapPin />
//             </div>

//             <h3>Office Address</h3>
//             <p>{ADDRESS}</p>

//             <a href={mapUrl} target="_blank" rel="noreferrer">
//               Get directions ↗
//             </a>
//           </article>

//           <article>
//             <div className="ico">
//               <Clock3 />
//             </div>

//             <h3>Availability</h3>
//             <p>
//               24×7 service availability is advertised. Please call to confirm.
//             </p>
//           </article>
//         </div>

//         <div className="mapbox">
//           <MapPin size={40} />
//           <h2>Find Our Office</h2>
//           <p>HUDA Colony, Borabanda, Hyderabad</p>

//           <a
//             className="btn goldbtn"
//             href={mapUrl}
//             target="_blank"
//             rel="noreferrer"
//           >
//             Open Google Maps ↗
//           </a>
//         </div>
//       </section>

//       <div className="container businessnote">
//         <b>City Car Drivers</b>
//         {" · "}
//         Registration No. {REGISTRATION}
//         {" · "}
//         Established in 2006
//       </div>
//     </>
//   );
// }


function Contact() {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(ADDRESS);

  return (
    <>
      <SEO
        title="Contact City Car Drivers | Hyderabad"
        description="Contact City Car Drivers in HUDA Colony, Borabanda, Hyderabad for driver services. Call or WhatsApp for service details."
        path="/contact"
      />

      <PageHero
        tag="GET IN TOUCH"
        title={
          <>
            Contact <em>Us</em>
          </>
        }
        description="Speak with City Car Drivers about your driver service requirements."
      />

      <section className="section container contactgrid">
        <div className="contactcards">
          <article>
            <div className="ico">
              <Phone />
            </div>

            <h3>Call Us</h3>
            <p>For service availability, rates and details.</p>

            <a href={`tel:${PHONE}`}>{DISPLAY_PHONE}</a>
          </article>

          <article>
            <div className="ico">
              <MessageCircle />
            </div>

            <h3>WhatsApp</h3>
            <p>Contact us through WhatsApp.</p>

            <a href={WHATSAPP} target="_blank" rel="noreferrer">
              Message on WhatsApp ↗
            </a>
          </article>

          <article>
            <div className="ico">
              <MapPin />
            </div>

            <h3>Office Address</h3>
            <p>{ADDRESS}</p>

            <a href={mapUrl} target="_blank" rel="noreferrer">
              Get directions ↗
            </a>
          </article>

          <article>
            <div className="ico">
              <Clock3 />
            </div>

            <h3>Availability</h3>
            <p>
              24×7 service availability is advertised. Please call to confirm.
            </p>
          </article>
        </div>

        <div className="mapbox">
          <MapPin size={40} />
          <h2>Find Our Office</h2>
          <p>HUDA Colony, Borabanda, Hyderabad</p>

          <a
            className="btn goldbtn"
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open Google Maps ↗
          </a>
        </div>
      </section>

      <div className="container businessnote">
        <b>City Car Drivers</b>
        {" · "}
        Registration No. {REGISTRATION}
        {" · "}
        Established in 2006
      </div>
    </>
  );
}


// ==========================================
// FOOTER
// ==========================================

function Footer() {
  return (
    <footer>
      <div className="container footgrid">
        <div>
          <div className="brand footbrand">
            <b>CC</b>
            <span>
              <strong>CITY CAR</strong>
              <small>DRIVERS</small>
            </span>
          </div>

          <p>
            The Name You Can Trust Since 2006. Temporary and permanent driver
            services in Hyderabad.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          {navItems.slice(1).map(([name, path]) => (
            <Link key={path} to={path}>
              {name}
            </Link>
          ))}
        </div>

        <div>
          <h3>Contact</h3>

          <p>
            <Phone />
            <a href={`tel:${PHONE}`}>{DISPLAY_PHONE}</a>
          </p>

          <p>
            <MapPin />
            {ADDRESS}
          </p>

          <p>
            <Clock3 />
            24×7 availability advertised
          </p>
        </div>
      </div>

      <div className="footbottom">
        <div className="container">
          © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          <span>Reg. No. {REGISTRATION}</span>
        </div>
      </div>
    </footer>
  );
}

// ==========================================
// FLOATING BUTTONS
// ==========================================

function Floating() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <a
        className="wa"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with City Car Drivers on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16 .5A15.4 15.4 0 0 0 2.7 23.7L.5 31.5l8-2.1A15.5 15.5 0 1 0 16 .5Zm0 28.2a12.7 12.7 0 0 1-6.5-1.8l-.5-.3-4.7 1.2 1.3-4.6-.3-.5A12.7 12.7 0 1 1 16 28.7Zm7-9.5c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.2.4-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.2-.4.4-.6.1-.2.1-.4 0-.6-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.9 5.2.8.3 1.4.6 1.9.7.8.3 1.6.2 2.2.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5Z" />
        </svg>
      </a>

      {showTop && (
        <button
          className="top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Back to top"
        >
          <ArrowUp />
        </button>
      )}
    </>
  );
}

// ==========================================
// MAIN APP
// ==========================================

export default function App() {
  const location = useLocation();

  const [showIntro, setShowIntro] = useState(true);

  const finishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      <div className="main-website">
        <Header />

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <Page>
                  <Home />
                </Page>
              }
            />

            <Route
              path="/about"
              element={
                <Page>
                  <About />
                </Page>
              }
            />

            <Route
              path="/services"
              element={
                <Page>
                  <Services />
                </Page>
              }
            />

            <Route
              path="/pricing"
              element={
                <Page>
                  <Pricing />
                </Page>
              }
            />

            <Route
              path="/contact"
              element={
                <Page>
                  <Contact />
                </Page>
              }
            />

            <Route
              path="*"
              element={
                <Page>
                  <Home />
                </Page>
              }
            />
          </Routes>
        </AnimatePresence>

        <Footer />
        <Floating />
      </div>

      <AnimatePresence>
        {showIntro && <CinematicIntro onComplete={finishIntro} />}
      </AnimatePresence>
    </>
  );
}
