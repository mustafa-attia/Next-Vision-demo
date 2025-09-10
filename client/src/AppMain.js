import { useEffect, useCallback, useState } from "react";
import { FaRocket, FaCogs, FaProjectDiagram } from "react-icons/fa";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import emailjs from "emailjs-com";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, useLocation } from "react-router-dom";
import "aos/dist/aos.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import AOS from "aos";
import "./index.css"


function AppMain() {
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";

  const links = [
    { name: "HOME", path: "/" },
    { name: "ABOUT US", path: "#about" },
    { name: "SERVICES", path: "#services" },
    { name: "PROJECTS", path: "#projects" },
    { name: "CONTACT", path: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    if (isHome) {
      window.addEventListener("scroll", handleScroll);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  
const services = [
  { 
    icon: "FaRocket", 
    title: "Fast Performance", 
    description: "We build responsive and optimized websites that ensure speed and smooth user experience." 
  },
  { 
    icon: "FaCogs", 
    title: "Custom Solutions", 
    description: "We create tailored digital solutions designed to fit your business needs and future growth." 
  },
  { 
    icon: "FaProjectDiagram", 
    title: "Project Planning", 
    description: "We provide clear project planning with structured steps to move from idea to execution." 
  }
];



    const projects = [
      {
        title: "E-commerce UI",
        description:
          "A modern e-commerce UI to browse and view products with a clean design, without payment integration.",
        image: "/images/Project_3.png",
        demo: "https://sasacart.netlify.app/"
      },
      {
        title: "Weather App",
        description:
          "A simple and responsive Weather App that allows users to search for any city and get real-time weather updates, including temperature, humidity, and conditions.",
        image: "/images/Project_1.png",
        demo: "https://sasa-weather-app.netlify.app"
      },
      {
        title: "PTS",
        description:
          "A modern architecture website showcasing innovative designs, creative building concepts, and professional services for construction and interior solutions.",
        image: "/images/Project_2.png",
        demo: "https://1-pts-0.netlify.app"
      },
      {
        title: "The Wild Oasis",
        description:
          "A luxury cabins website in the Italian Dolomites, combining modern comfort with nature for a unique travel experience.",
        image: "/images/Project_4.png",
        demo: "https://the-wild-oasis-demo-eta.vercel.app/"
      },
      {
        title: "Admin Panel",
        description:
          "An admin panel for The Wild Oasis that allows managing cabins, bookings, and guests. The dashboard is secured, accessible only with a registered email and password.",
        image: "/images/Project_5.png",
        demo: "https://moaaz-the-wils-oasis.netlify.app/account"
      }
    ];

    const [showScroll, setShowScroll] = useState(false);

useEffect(() => {
  const checkScrollTop = () => {
    if (!showScroll && window.scrollY > 300) {
      setShowScroll(true);
    } else if (showScroll && window.scrollY <= 300) {
      setShowScroll(false);
    }
  };

  window.addEventListener("scroll", checkScrollTop);
  return () => window.removeEventListener("scroll", checkScrollTop);
}, [showScroll]);

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};


  useEffect(() => {
    AOS.init({ duration: 1200, easing: "ease-in-out", once: true });
  }, []);

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_ywro205",    
        "template_ubhivxu",   
        {
          form_name: contactForm.name,
          form_email: contactForm.email,
          form_phone: contactForm.phone,
          message: contactForm.message,
        },
        "Kv93fLIGKkHa6cQk3"     
      )
      .then(
        () => {
          alert("تم إرسال الرسالة بنجاح ✅");
          setContactForm({ name: "", email: "", message: "" });
        },
        (error) => {
          alert("حصل خطأ ❌ حاول تاني");
          console.error(error.text);
        }
      );
  };

  return (
    <div className="bg-dark text-light" style={{ position: "relative", overflow: "hidden" }}>
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "#000" },
          fpsLimit: 60,
          interactivity: {
            events: { onClick: { enable: true, mode: "push" }, onHover: { enable: true, mode: "repulse" } },
            modes: { push: { quantity: 4 }, repulse: { distance: 100, duration: 0.4 } }
          },
          particles: {
            color: { value: "#848484ff" },
            links: { color: "#848484ff", distance: 150, enable: true, opacity: 0.3, width: 1 },
            move: { enable: true, speed: 2, outModes: { default: "bounce" } },
            number: { value: 60, density: { enable: true, area: 800 } },
            opacity: { value: 0.5 },
            size: { value: { min: 1, max: 5 } }
          }
        }}
        style={{  position: "fixed", zIndex: -1, top: 0, left: 0, pointerEvents: "none", width: "100%", height: "100%" }}
      />


      <div className={`side-menu ${menuOpen ? "open" : ""}`}>
        <span className="close" onClick={() => setMenuOpen(false)}>
          ×
        </span>
        <ul>
          {links.map((link, i) => (
            <li
              key={i}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => {
              if (link.path.startsWith("#")) {
                const sectionId = link.path.substring(1);
                const section = document.getElementById(sectionId);
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              } else {
                navigate(link.path);
              }
              setMenuOpen(false);
            }}

              style={{
                color:
                  hoveredIndex === i
                    ? "#fff"
                    : hoveredIndex !== null
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(255,255,255,0.6)",
                opacity: 0,
                transform: "translateX(-50px)",
                animation: menuOpen
                  ? `slideIn 0.5s ease forwards ${i * 0.2 + 0.3}s`
                  : "none",
              }}
            >
              {link.name}
            </li>
          ))}
        </ul>
      </div>

      <style>{`
    

        

        .logo img {
          height: 50px;
          width: auto;
          transition: filter 0.3s ease;
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          justify-content: center;
          cursor: pointer;
          z-index: 1100;
        }

        .hamburger span {
          display: block;
          height: 3px;
          margin: 4px 0;
          background: #fff;
          border-radius: 2px;
          transition: all 0.3s ease;
          width: 25px;
        }

        .hamburger span:nth-child(2){
          width: 35px;
        }

        .hamburger:hover {
          animation: shake 0.4s ease-in-out;
        }

        @keyframes shake {
          0% { transform: translateX(0); }
          25% { transform: translateX(-3px); }
          50% { transform: translateX(3px); }
          75% { transform: translateX(-2px); }
          100% { transform: translateX(0); }
        }

        .side-menu {
          position: fixed;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: #111;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          align-items: flex-start;
          transition: left 0.5s ease;
          z-index: 2000;
          padding: 20px 40px;
        }

        .side-menu.open {
          left: 0;
        }

        .side-menu .close {
          font-size: 3rem;
          color: #fff;
          cursor: pointer;
          align-self: flex-end;
          margin-bottom: 40px;
        }

        .side-menu ul {
          list-style: none;
          padding: 0;
          width: 100%;
        }

        .side-menu ul li {
          margin: 15px 100px;
          font-size: 3rem;
          font-weight: bold;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        @keyframes slideIn {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (max-width: 768px) {
          .side-menu {
            width: 250px;
            left: -250px;
          }
          .side-menu.open {
            left: 0;
          }
          .side-menu ul li {
            font-size: 1.5rem;
            margin: 10px 0;
          }
        }
      `}</style>
      <a href="https://wa.me/201017048275" target="_blank" className="whatsapp-float">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
      </a>

      <button
          id="scrollTopBtn"
            className={`scroll-top ${showScroll ? "show" : ""}`}
            onClick={scrollTop}
          >
            ↑
          </button>


      <nav
        className={`navbar py-3  d-flex justify-content-around `}
   
        
      >
        <div className="logo navbar-brand fw-bold" style={{ cursor: "pointer" , fontSize: "30px" }} onClick={() => navigate("/")}>
          Next Vision
        </div>
        <div className="hamburger" onClick={() => setMenuOpen(true)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <section 
        id="hero" 
        className="d-flex align-items-center justify-content-center text-center" 
        style={{ height: "100vh", position: "relative", zIndex: 1 }}
      >
        <div data-aos="fade-up">
          <h1 className="display-3 text-light fw-bold">Welcome to <span style={{color: "#34a85a"}}>Next Vision 🚀</span> </h1>
          <p className=" mb-4 fw-bold" style={{fontSize : "20px" , color: "#848484ff"}}>
            We offer you the best <span className="typing-text"></span>
          </p>
          <a href="#contact" className="btn btn-lg shadow Get" >Get in Touch</a>
        </div>

        <style>{`
          .btn.Get , .btn.Get:hover{
            background: #34a85a;
            color: #fff;
            font-weight: bold;
            padding: 10px 35px;
          }
          .btn {
            background: #34a85a;
            color: #fff;
            font-weight: bold;
          }

          .btn:hover {
            background: #39bb65ff;
            color: #fff;
          
          }
          .typing-text::after {
            content: "";
            animation: changeText 12s infinite;
            font-weight: bold;
            color: #34a85a ;
          }

          @keyframes changeText {
            0%, 20%   { content: "Modern Websites"; }
            25%, 45%  { content: "Digital Solutions"; }
            50%, 70%  { content: "Technical Support"; }
            75%, 100% { content: "Price"; }
          }
        `}</style>
      </section>

      <section id="about" className="py-5 bg-dark text-light" style={{ position: "relative", zIndex: 1 }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <h2 className="fw-bold mb-4" style={{ color: "#34a85a"}}>About Us</h2>
              <p className="lead">
                At <span className="fw-bold" style={{ color: "#34a85a"}}>Next Vision</span>, we blend creativity with technology to deliver 
                stunning websites, applications, and digital experiences.  
              </p>
              <p>
                Our team specializes in modern web design, custom solutions, and scalable digital products.  
                We are passionate about turning ideas into reality with precision and innovation.  
              </p>
              <ul className="list-unstyled mt-4">
                <li className="mb-3 d-flex align-items-center">
                  <FaRocket className="me-2" size={22} style={{ color: "#34a85a"}}/> Fast & Modern Solutions
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <FaCogs className=" me-2" size={22} style={{ color: "#34a85a"}}/> Tailored to Your Needs
                </li>
                <li className="d-flex align-items-center">
                  <FaProjectDiagram className=" me-2" size={22} style={{ color: "#34a85a"}}/> From Planning to Execution
                </li>
              </ul>
            </div>
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <img src="/images/about-us.jpg" alt="About Next Vision"
                className="img-fluid rounded shadow border border-primary"
                style={{ maxHeight: "400px", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-5 bg-black">
        <div className="container text-center">
          <h2 className="fw-bold mb-5 " style={{ color: "#34a85a"}} data-aos="fade-down">Our Services</h2>
          <div className="row g-4">
            {services.map((s, i) => (
              <div className="col-md-4" key={i} data-aos="zoom-in-up" data-aos-delay={i * 200}>
                <div className="p-4 bg-dark rounded shadow border border-success h-100 service-card">
                  {s.icon === "FaRocket" && <FaRocket size={32} style={{ color: "#34a85a"}} className=" mb-3" />}
                  {s.icon === "FaCogs" && <FaCogs size={32} style={{ color: "#34a85a"}} className=" mb-3" />}
                  {s.icon === "FaProjectDiagram" && <FaProjectDiagram  style={{ color: "#34a85a"}}size={32} className=" mb-3" />}
                  <h4>{s.title}</h4>
                  <p>{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-5 bg-dark" style={{ position: "relative", zIndex: 1 }}>
        <div className="container">
          <h2 className="fw-bold text-center mb-5" style={{ color: "#34a85a"}} data-aos="fade-down">Our Projects</h2>
          <div className="row g-4">
            {projects.map((p, i) => (
              <div className="col-md-4" key={i} data-aos="zoom-in" data-aos-delay={i * 200}>
                <div className="card bg-dark text-light shadow border border-success h-100 project-card">
                  <img src={p.image} className="card-img-top p-3 rounded" alt={p.title} />
                  <div className="card-body">
                    <h5 className="card-title">{p.title}</h5>
                    <p className="card-text">{p.description}</p>
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn w-100 fw-bold ">Demo</a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-5 bg-black" >
        <div className="container">
          <h2 className="fw-bold mb-4 text-center text-success" data-aos="fade-down">Contact Us</h2>
          <form onSubmit={handleContactSubmit} className="row g-3 justify-content-center" data-aos="fade-up">
            <div className="col-md-4">
              <input type="text" className="form-control border-success "  placeholder="Name"
                value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} required />
            </div>
            <div className="col-md-4">
              <input type="email" className="form-control border-success" placeholder="Email"
                value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} required />
            </div>
            <div className="col-md-8">
              <input type="number" className="form-control border-success" placeholder="Phone number"
                value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} required />
            </div>
            <div className="col-8">
              <textarea className="form-control border-success " placeholder="Message"
                value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} rows={5} required />
            </div>
            <div className="col-8 text-center">
              <button type="submit" className="btn btn-success px-5 py-2">Send Message</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default AppMain;
