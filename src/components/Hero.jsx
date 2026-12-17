import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { personalInfo, socialLinks } from '../data/portfolioData.jsx';
import { FaDownload } from 'react-icons/fa';
import { Link as ScrollLink } from 'react-scroll';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-primary-bg relative overflow-hidden pt-28 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16">
        {/* Text column */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-accent-1 font-mono text-lg sm:text-xl mb-3">
              Hello, my name is
            </h3>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold text-text-primary mb-4">
              {personalInfo.name}.
            </h1>
            <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold text-text-secondary mb-6 min-h-[2.5em]">
              <TypeAnimation
                sequence={[
                  'I build secure APIs.',
                  2000,
                  'I am a Backend Engineer.',
                  2000,
                  'I build full-stack web apps.',
                  2000,
                  'I build AI-powered features.',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="font-mono"
              />
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto lg:mx-0 mb-8 text-base sm:text-lg">
              {personalInfo.bio}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 sm:gap-6 mb-10"
          >
            <ScrollLink
              to="projects"
              smooth={true}
              duration={500}
              offset={-70}
              className="px-8 py-3 font-mono text-lg bg-accent-1 text-primary-bg rounded-md hover:bg-opacity-80 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-accent-1/30"
            >
              View My Work
            </ScrollLink>
            <a
              href={personalInfo.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              download="Abdullah Al Towsif_Resume.pdf"
              className="px-8 py-3 font-mono text-lg border-2 border-accent-1 text-accent-1 rounded-md hover:bg-accent-1 hover:text-primary-bg transition-all duration-300 flex items-center shadow-lg hover:shadow-accent-1/30"
            >
              <FaDownload className="mr-2" /> Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center lg:justify-start space-x-6"
          >
            {Object.entries(socialLinks).map(([key, link]) => (
              <a
                key={key}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent-1 transition-colors"
                aria-label={key}
              >
                {React.cloneElement(link.icon, { size: 28 })}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Photo column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="shrink-0"
        >
          <img
            src={personalInfo.photo}
            alt={personalInfo.name}
            width="384"
            height="384"
            className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full object-cover border-4 border-accent-1/60 shadow-2xl shadow-accent-1/20"
          />
        </motion.div>
      </div>

      <ScrollLink
        to="about"
        smooth={true}
        duration={800}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 cursor-pointer animate-bounce"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-accent-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </ScrollLink>
    </section>
  );
};

export default Hero;
