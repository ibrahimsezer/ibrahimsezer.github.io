import { useNavigate } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaMedium, FaDev } from 'react-icons/fa';
import { SiDotnet, SiTensorflow, SiPytorch, SiFlutter, } from 'react-icons/si';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { TypingAnimation } from '../components/magicui/typing-animation.tsx';
import { ParticlesDemo } from '../components/basic-components/particles.tsx';
import { AnimatedShinyText } from "../components/magicui/animated-shiny-text.tsx";
import StarButton from '../components/basic-components/StarButton.jsx';
import NavigationButton from '../components/basic-components/NavigationButton.jsx';
import AboutPhotoCollage from '../components/basic-components/AboutPhotoCollage.jsx';
import PingPongGame from '../components/basic-components/PingPongGame.jsx';
import PublicationCard from '../components/basic-components/PublicationCard.jsx';
//import {MarqueeDemo} from './components/basic-components/marquee-components.tsx'
//import MediumButton from './components/basic-components/medium-button.jsx';

function Home() {
  const navigate = useNavigate();
  const goToBlog = () => {
    navigate('/blog');
  }
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Hero Section */}
      <header className="h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="images/colorful_bg.jpg"
            alt="Background"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 to-gray-900/90" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-48 h-48 md:w-96 md:h-96 mx-auto mb-8 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-lg shadow-purple-500/20 relative"
          >
            <img src="images/image_profile.jpeg" alt="Profile" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            İbrahim SEZER
          </h1>
          {/* TypingAnimation*/}
          <TypingAnimation
            className="text-xl md:text-2xl text-gray-300 mb-8"
            duration={50}
            delay={500}
            startOnView={true}
          >
            Computer Engineer & AI Enthusiast
          </TypingAnimation>
          <div className="flex gap-4 justify-center">
            <SocialLink href="https://github.com/ibrahimsezer" icon={<FaGithub />} />
            <SocialLink href="https://www.linkedin.com/in/ibrahim-sezer" icon={<FaLinkedin />} />
            <SocialLink href="mailto:ibrahimsezer.ceng@gmail.com" icon={<FaEnvelope />} />
            <SocialLink href="https://medium.com/@ibrahimsezer" icon={<FaMedium />} />
            <SocialLink href="https://dev.to/ibrahimsezer" icon={<FaDev />} />

          </div>

          <div className="flex gap-4 justify-center">
            <div style={{ padding: "30px" }}>
              <button onClick={goToBlog}>
                <AnimatedShinyText>Go to Blog</AnimatedShinyText>
              </button>
            </div>
          </div>

          <StarButton></StarButton>
        </motion.div>
      </header>

      {/* About Section */}
      <Section id="about" title="About Me">
        <div className="max-w-3xl mx-auto text-gray-300">
          <p className="mb-4">
            I am a computer engineer with a passion for developing innovative ideas and products using generative artificial intelligence.
            I am currently working on TÜBİTAK projects involving deep learning and machine learning, and also developing mobile applications with Flutter. </p>
          <p className="mb-12">
            As a Creator, I produce visual content using artificial intelligence, exploring the intersection of technology and creativity.
          </p>

          <AboutPhotoCollage />

          <div className="mt-12">
            <h3 className="text-2xl font-semibold mb-6 text-white">Work History ✒️</h3>
            <div className="space-y-8">
              <WorkHistoryItem
                company="Ministry of National Defense (MSB) Ankara"
                position="Reserve Engineer Officer"
                duration="1 Year"
                description=" Served as a technical officer for the Turkish Armed Forces' internal secure instant messaging application. Provided technical guidance on operational workflows, diagnosed system and application errors, and led troubleshooting and issue resolution processes."
              />
              <WorkHistoryItem
                company="TUBITAK"
                position="Project Research Assistant"
                duration="1 Year"
                description=" Within the scope of the TÜBİTAK project, where I predicted earthquakes using GNSS (Global Satellite Station
                          Coordinate Data) data, I carried out research and development with MATLAB using machine learning and deep learning
                          applications. In this process, I developed various algorithms and methods to create earthquake prediction models by
                          processing large data sets. Additionally, I gained in-depth knowledge and experience in data analysis and model
                          optimization."
              />
              <WorkHistoryItem
                company="LOG Find Solutions for Technology"
                position="Flutter Developer | Intern"
                duration="1 Year"
                description="Developed user-friendly mobile applications using Flutter framework, implementing state management and working with Agile methodologies."
              />
              <WorkHistoryItem
                company="Morphosium Yazılım Ve Donanım Hizmetleri"
                position=".Net Developer | Intern"
                duration="3 Months"
                description="Worked on monolithic and microarchitectural structures with .Net Core, gaining experience in modern software architectures."
              />
              <WorkHistoryItem
                company="IEEE Amasya Student Branch"
                position="Social Media Committee Leader"
                duration="1 Year"
                description="Led social media initiatives and community engagement for the IEEE student branch."
              />
            </div>
          </div>
          <div className="mt-16">
            <div className="space-y-8">

              <h3 className="text-2xl font-semibold mb-6 text-white">Education 📖</h3>
              <WorkHistoryItem
                company="Bursa Technical University"
                position="Computer Engineering Master's Degree with Thesis"
                duration="2025 - Present"
                description="I am working on genetic algorithms and optimization problem solutions.">
              </WorkHistoryItem>
              <WorkHistoryItem
                company="Amasya University"
                position="Computer Engineering Bachelor's Degree"
                duration="2020 - 2024"
                description="Graduated with a GPA of 3.22, ranked 3rd in the faculty. Thesis focused on developing earthquake prediction algorithms using Time-Resolved GNSS data.">
              </WorkHistoryItem>
            </div>
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" title="Skills">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          <ToolCard
            icon={<SiFlutter className="w-12 h-12" />}
            title="Flutter"
            description="Mobile app development with Flutter framework and Dart"
            color="cyan"
            skills={["State Management", "UI/UX Design", "Firebase", "WebRTC"]}
          />
          <ToolCard
            icon={<SiDotnet className="w-12 h-12" />}
            title="C# & .NET"
            description="Backend development with .NET Core and C#"
            color="purple"
            skills={["ASP.NET Core", "Entity Framework", "SQL Server", "REST APIs"]}
          />
          <ToolCard
            icon={<SiTensorflow className="w-12 h-12" />}
            title="Deep Learning"
            description="Neural networks and deep learning applications"
            color="orange"
            skills={["LSTM", "Neural Networks", "AR-MA", "Wawelet", "MATLAB"]}
          />
          <ToolCard
            icon={<SiPytorch className="w-12 h-12" />}
            title="AI & ML"
            description="Machine learning and artificial intelligence solutions"
            color="red"
            skills={["PyTorch", "Regression", "Classification", "Data Analysis"]}
          />
        </div>
        <PingPongGame />
      </Section>

      {/* Projects Section */}
      <Section id="projects" title="Featured Projects">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <ProjectCard
            title="Root Word (Kök Bulmaca)"
            description="A Turkish crossword puzzle that starts with a single root word and branches out endlessly—a race against time to find words."
            tags={[
              "Flutter",
              "Dart",
              "SQLite",
              "Gemini Neon",
              "Web",
              "Desktop",
              "Mobile (Playstore Closed Beta)"
            ]}
            link="https://ibrahimsezer.github.io/kok-bulmaca-web/index.html"
            image="https://raw.githubusercontent.com/ibrahimsezer/kok-bulmaca-web/refs/heads/main/showcase/icon_512x512.png"
            className="h-48"
          />
          <ProjectCard
            title="Secure File Transfer"
            description="A zero-knowledge, end-to-end encrypted (AES-256-GCM) file transfer platform with atomic single-use 12-character vault keys, optional 2FA passphrases, secure disk wiping, an animated basketball hoop dropzone, and multi-language support."
            tags={[
              "React",
              "Node.js",
              "Express",
              "Tailwind CSS",
              "Web Crypto API",
              "AES-256-GCM",
              "Zero-Knowledge",
            ]}
            link="https://file-tranfer-web-interface.onrender.com/"
            image="images/projects/filetransfer.webp"
            className="h-48"
          />
          <ProjectCard
            title="Chess Warmup"
            description="A chess coordinates memorization app with blinding and timed modes to improve your chess skills."
            tags={["React", "Tailwindcss", "Node.js", "Chess", "Generative AI"]}
            link="https://chesswarmup.netlify.app/"
            image="images/projects/chesswarmup.webp"
            className="h-48"
          />
          <ProjectCard
            title="CS2 Leaderboard"
            description="A leaderboard for Counter-Strike 2, showcasing player statistics and achievements."
            tags={["Python", "Github Pages", "Github Actions", "Steam Web API"]}
            link="https://ibrahimsezer.github.io/cs2-leaderboard/"
            image="images/projects/cs2leaderboard.webp"
            className="h-48"
          />
          <ProjectCard
            title="Triumphus"
            description="Ad-free, privacy-first offline music player for Android featuring a Glassmorphism UI, 5-band equalizer, synced LRC lyrics, Scoped Storage ID3 tag editor, and M3U playlist support."
            tags={[
              "Flutter",
              "Dart",
              "Kotlin",
              "SQLite",
              "Android MediaStore",
              "Audio Service",
              "Glassmorphism UI",
            ]}
            link="https://github.com/ibrahimsezer/triumphus-release/releases/download/v1.0.0/triumphus.apk"
            image="https://github.com/ibrahimsezer/triumphus-release/blob/main/logo.png?raw=true"
            className="h-48"
          />
          <ProjectCard
            title="Ezan Vakti"
            description="A professional website for a prayer time application, showcasing features and contact information."
            tags={["React", "Next.js", "Tailwindcss", "Generative AI"]}
            link="https://ezannamaz.netlify.app"
            image="images/projects/ezannamaz.webp"
            className="h-48"
          />
          <ProjectCard
            title="Sezar Bot"
            description="Multipurpose Discord bot with Music, Chat and Tools."
            tags={["Python", "Wispbyte Server", "Docker", "Token/API", "SQLite"]}
            link="https://discord.com/oauth2/authorize?client_id=1369772830937317437"
            image="images/projects/discordbot.webp"
            className="h-48"
          />
          <ProjectCard
            title="Seezme"
            description="A feature-rich voice and chat messaging application developed in Flutter with real-time communication capabilities."
            tags={["Flutter", "Provider", "Firebase", "Webrtc Module", "UI/UX Design"]}
            link="https://github.com/ibrahimsezer/Seezme"
            image="images/projects/seezme.webp"
            className="h-48"
          />
        </div>
      </Section>

      {/* Publications Section */}
      <Section id="publications" title="Publications">
        <div className="max-w-5xl mx-auto space-y-6">
          <PublicationCard
            venue="Journal of Computers and Computational Science (JOCACS)"
            venueLink="https://www.jocacs.com/ojs/index.php/ccs/article/view/2/1"
            title="EARTHQUAKE PREDICTION WITH MACHINE LEARNING ALGORITHMS USING TIME-DEPENDENT GLOBAL NAVIGATION SATELLITE SYSTEMS DATA"
            paragraphs={[
              "Development of machine learning and deep learning models for earthquake prediction using time-series data from GNSS stations.",
              "As a result of big data processing and feature engineering in the MATLAB environment, accuracy rates of 90%–99+% were achieved in classification models, and an RMSE of 0.04405 and an MAE of 0.037644 were achieved in the LSTM model.",
            ]}
            metrics={[
              { label: "Classification Accuracy", value: "90% – 99+%" },
              { label: "LSTM RMSE", value: "0.04405" },
              { label: "LSTM MAE", value: "0.037644" },
            ]}
            tags={[
              "Machine Learning",
              "Deep Learning",
              "LSTM",
              "GNSS Time-Series",
              "MATLAB",
              "Feature Engineering",
            ]}
            link="https://www.jocacs.com/ojs/index.php/ccs/article/view/2/1"
          />
        </div>
      </Section>
      {/* Medium Articles Section */}

      {/* <Section id="medium-articles" title="My Latest Medium Articles">
          <MarqueeDemo></MarqueeDemo>
        <div className="my-5 mt-8 flex justify-center">
          <MediumButton href="https://medium.com/@ibrahimsezer" />
        </div>
  
        </Section> */}
      {/* Contact Section */}

      <Section id="contact" title="">

      </Section>
      <ParticlesDemo />
      {/* Navigation */}
      <div className="fixed bottom-8 
                left-[10px] right-[10px] 
                md:left-1/2 md:-translate-x-1/2 md:right-auto 
                z-50">
        <NavigationButton />
      </div>
    </div>
  );
}

export default Home;



// Helper Components
const SocialLink = ({ href, icon }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-2xl text-gray-400 hover:text-white transition-colors"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    {icon}
  </motion.a>
);

const Section = ({ id, title, children }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id={id} className="py-20 px-4">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
};


const ProjectCard = ({ title, description, tags, link, image, className }) => (
  <motion.a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.02 }}
    className="block bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors overflow-hidden"
  >
    <div className="aspect-square relative">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span key={index} className="px-3 py-1 bg-gray-700 rounded-full text-sm">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.a>
);

const NavItem = ({ to, label }) => (
  <li>
    <Link
      to={to}
      smooth={true}
      duration={500}
      className="text-gray-400 hover:text-white cursor-pointer transition-colors"
    >
      {label}
    </Link>
  </li>
);

const WorkHistoryItem = ({ company, position, duration, description }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="relative pl-8 border-l-2 border-purple-500/30"
  >
    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-purple-500/30 border-2 border-purple-500"></div>
    <h4 className="text-xl font-semibold text-white">{company}</h4>
    <div className="flex flex-wrap items-center gap-2 mt-1 mb-2">
      <span className="text-purple-400">{position}</span>
      <span className="text-gray-500">•</span>
      <span className="text-gray-400">{duration}</span>
    </div>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const ToolCard = ({ icon, title, description, color, skills }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="relative group"
  >
    <div className="bg-gray-800 rounded-xl p-6 relative z-10 h-full">
      <div className="flex flex-col items-center text-center">
        <div className={`text-${color}-400 mb-4 transition-colors duration-300 group-hover:text-${color}-300`}>
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
        <p className="text-gray-400 text-sm mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {skills.map((skill, index) => (
            <span
              key={index}
              className={`text-xs px-2 py-1 rounded-full bg-gray-700/50 text-gray-300`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
    <motion.div
      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"
      style={{
        background: `radial-gradient(circle, ${color}30 0%, transparent 70%)`,
        transform: 'scale(1.1)',
      }}
    />
  </motion.div>
);