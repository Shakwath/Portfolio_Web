import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);

    try {
      const res = await fetch(
        "https://formspree.io/f/mkgplekj",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (res.ok) {
        toast.success("Message sent successfully 🚀");
        form.reset();
      } else {
        toast.error("Failed to send message ❌");
      }

    } catch (error) {
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };


  const inputClasses =
    "w-full px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 outline-none text-ink placeholder:text-ink-muted focus:border-primary/50 focus:bg-white/[0.07] transition";


  const contactInfo = [
    {
      icon: <Mail size={20}/>,
      text: "shakawathhossain0@gmail.com",
    },
    {
      icon: <Phone size={20}/>,
      text: "+8801609-503460",
    },
    {
      icon: <MapPin size={20}/>,
      text: "Chittagong, Bangladesh",
    },
  ];


  const socials = [
    {
      icon: <FaGithub size={20}/>,
      link: "https://github.com/Shakwath",
    },
    {
      icon: <FaLinkedin size={20}/>,
      link: "https://www.linkedin.com/in/mohammad-shakawath/",
    },
    {
      icon: <FaFacebook size={20}/>,
      link: "https://www.facebook.com/shakwathhossain.mohammad/",
    },
    {
      icon: <FaInstagram size={20}/>,
      link: "https://www.instagram.com/shakawath__/",
    },
  ];


  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 overflow-hidden text-ink"
    >

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-base-bg/55" />

        <div className="absolute top-10 left-10 w-[320px] h-[320px] rounded-full bg-primary/10 blur-[140px]" />

        <div className="absolute bottom-10 right-10 w-[320px] h-[320px] rounded-full bg-secondary/10 blur-[140px]" />

        <div className="absolute inset-0 bg-grid" />
      </div>



      <div className="max-w-7xl mx-auto px-6">


        {/* TITLE */}
        <motion.div
          initial={{
            opacity:0,
            y:-30
          }}
          whileInView={{
            opacity:1,
            y:0
          }}
          transition={{
            duration:.7
          }}
          viewport={{
            once:true
          }}
          className="text-center mb-16"
        >

          <p className="eyebrow text-secondary text-sm mb-3">
            LET'S CONNECT
          </p>


          <h2 className="font-display text-4xl md:text-6xl font-bold">
            Get In
            <span className="text-gradient">
              {" "}Touch
            </span>
          </h2>


          <div className="w-24 h-1 mx-auto mt-6 rounded-full bg-gradient-to-r from-primary to-secondary"/>

        </motion.div>




        <div className="grid lg:grid-cols-2 gap-10">



          {/* LEFT SIDE */}

          <motion.div

            initial={{
              opacity:0,
              x:-50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:.7
            }}

            viewport={{
              once:true
            }}

            className="glass-card rounded-3xl p-8 space-y-8"

          >


            <div>

              <h3 className="text-2xl font-bold text-primary font-display mb-3">
                Contact Information
              </h3>


              <p className="text-ink-muted">
                Feel free to contact me anytime. I'll reply as soon as possible.
              </p>

            </div>




            <div className="space-y-5">

              {
                contactInfo.map((item,index)=>(
                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >

                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-primary">
                      {item.icon}
                    </div>


                    <p className="text-ink-muted text-sm">
                      {item.text}
                    </p>


                  </div>
                ))
              }

            </div>




            {/* SOCIAL */}

            <div className="flex gap-4 pt-2">

              {
                socials.map((item,index)=>(

                  <a

                    key={index}

                    href={item.link}

                    target="_blank"

                    rel="noreferrer"

                    className="
                    w-12 h-12 
                    rounded-2xl 
                    glass 
                    flex 
                    items-center 
                    justify-center
                    text-ink
                    hover:text-primary
                    hover:border-primary/40
                    transition
                    "

                  >

                    {item.icon}

                  </a>

                ))
              }

            </div>



          </motion.div>





          {/* FORM */}


          <motion.form

            onSubmit={handleSubmit}

            initial={{
              opacity:0,
              x:50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:.7
            }}

            viewport={{
              once:true
            }}

            className="glass-card rounded-3xl p-8 space-y-5"

          >


            <input
              name="name"
              placeholder="Your Name"
              className={inputClasses}
              required
            />


            <input
              name="email"
              type="email"
              placeholder="Your Email"
              className={inputClasses}
              required
            />


            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              className={inputClasses}
              required
            />


            <motion.button

              whileHover={{
                scale: loading ? 1 : 1.03
              }}

              whileTap={{
                scale: loading ? 1 : .97
              }}

              disabled={loading}

              className={`w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition
              
              ${
                loading
                ?
                "bg-white/10 text-ink-muted"
                :
                "bg-gradient-to-r from-primary to-secondary text-base-bg"
              }

              `}

            >

              {
                loading
                ?
                "Sending..."
                :
                <>
                  <Send size={18}/>
                  Send Message
                </>
              }


            </motion.button>


          </motion.form>


        </div>


      </div>

    </section>
  );
}