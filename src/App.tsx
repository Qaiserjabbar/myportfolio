import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Menu, X, ExternalLink, Github, Linkedin, Mail,
  MapPin, Award, Bug, CheckCircle, MessageSquare, Users, Lightbulb,
  Clock, Send, Layers, FileText, Eye, EyeOff, Brain
} from 'lucide-react';


interface Project {
  id: number;
  title: string;
  description: string;
  tools: string[];
  type: string;
  achievements: string[];
  github?: string;
  demo?: string;
  issues?: string;
  image?: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

const projects: Project[] = [
  {
    id: 8,
    title: "Chunk n Cheese QA",
    description: "End-to-end functional testing of the Chunk n Cheese e-commerce platform. Conducted comprehensive UI/UX validation and rigorous API testing using Postman.",
    tools: ["Postman", "Manual Testing", "API Testing"],
    type: "E-Commerce QA",
    achievements: ["Tested complete checkout & payment flows", "Verified backend APIs with Postman", "Ensured cross-device compatibility"],
    demo: "https://www.chunkncheese.pk",
    image: "https://g-cdn.blinkco.io/ordering-system/55485/logo/1770797676-logo.png"
  },
  {
    id: 1,
    title: "Paraphrasing.io Testing",
    description: "Comprehensive manual and automated testing of the Paraphrasing.io AI-powered tool, ensuring high accuracy and smooth user experience.",
    tools: ["Manual Testing", "Postman", "Selenium"],
    type: "Web Application QA",
    achievements: ["Tested AI content accuracy", "Validated UI/UX across devices", "Reported edge-case bugs"],
    demo: "https://paraphrasing.io/",
    image: "https://www.paraphrasing.io/img/logo.png"
  },
  {
    id: 2,
    title: "Prepostseo Tool Suite QA",
    description: "End-to-end testing for a large suite of SEO and writing tools, focusing on functionality, performance, and cross-browser compatibility.",
    tools: ["Cypress", "JIRA", "Exploratory Testing"],
    type: "Functional & Performance Phase",
    achievements: ["Validated 20+ specialized SEO tools", "Improved responsive design issues", "Ensured reliable data output"],
    demo: "https://www.prepostseo.com/",
    issues: "https://docs.google.com/document/d/1T4KG9fhVOi6Wjtc_fmQoXdkJ3Q0vg3QM/edit#heading=h.6epavuv64o5m",
    image: "https://www.prepostseo.com/web_assets/frontend/img/logo.svg"
  },
  {
    id: 3,
    title: "ImageToText.io Validation",
    description: "Quality assurance of an OCR-based web application. Tested image processing speed, text extraction accuracy, and supported file formats.",
    tools: ["API Testing", "Postman", "Manual Testing"],
    type: "OCR & AI Validation",
    achievements: ["Tested multilingual OCR features", "Verified various image formats", "Checked API rate limits"],
    demo: "https://www.imagetotext.io/",
    image: "https://www.imagetotext.io/favicon.ico?v=3.9"
  },
  {
    id: 4,
    title: "DA PA Checker Testing",
    description: "Verification of Domain Authority and Page Authority checking metrics. Tested bulk URL processing and metric accuracy against external APIs.",
    tools: ["Postman", "BrowserStack", "Functional Testing"],
    type: "API & Data Accuracy",
    achievements: ["Tested bulk input limits", "Validated concurrent requests", "Ensured correct metric displaying"],
    demo: "https://www.dapachecker.org/",
    image: "https://www.dapachecker.org/web_assets/frontend/images/logo.svg"
  },
  {
    id: 5,
    title: "Summarizer QA Verification",
    description: "Tested AI-based text summarization algorithms. Ensured grammatical correctness, context preservation, and smooth UI flow.",
    tools: ["Manual Testing", "Postman", "Exploratory Testing"],
    type: "AI/NLP Validation",
    achievements: ["Tested multi-language summarization", "Validated word count accuracy", "Enhanced tool usability"],
    demo: "https://www.summarizer.org/",
    image: "https://www.summarizer.org/web_assets/frontend/img/logo.svg?v=5.3.55"
  },
  {
    id: 6,
    title: "Reescribirtextos Validation",
    description: "Comprehensive testing of a Spanish text rewriting tool. Focused on language accuracy, character limits, and responsive design.",
    tools: ["Localization Testing", "Selenium", "JIRA"],
    type: "Localization & Functional",
    achievements: ["Validated Spanish grammar rules", "Ensured cross-browser support", "Tested varied text lengths"],
    demo: "https://www.reescribirtextos.net/",
    image: "https://www.reescribirtextos.net/web_assets/frontend/img/logo.png?v1.2"
  },
  {
    id: 7,
    title: "Invisible Character Utility",
    description: "QA for a specialized utility tool generating blank/invisible characters. Tested copy-to-clipboard functionality across different OS/Browsers.",
    tools: ["Manual QA", "BrowserStack", "Functional Testing"],
    type: "Utility Web App QA",
    achievements: ["Cross-platform clipboard testing", "Validated character rendering", "Ensured mobile responsiveness"],
    demo: "https://www.invisible-character.net/",
    image: "https://www.invisible-character.net/web_assets/frontend/images/logo.svg?v=2.0"
  },
  {
    id: 9,
    title: "ImageToText.info QA",
    description: "Tested performance and extraction accuracy of a high-traffic image-to-text converter. Validated support for multiple image formats and multilingual OCR accuracy.",
    tools: ["Manual Testing", "Postman", "Exploratory Testing"],
    type: "OCR & Text Extraction",
    achievements: ["Validated OCR extraction accuracy for 10+ languages", "Tested boundary limits for file size uploads", "Conducted responsive layout checks across multiple viewport widths"],
    demo: "http://imagetotext.info/",
    image: "https://www.imagetotext.info/favicon.ico"
  },
  {
    id: 10,
    title: "OCR.best Performance Testing",
    description: "Performed end-to-end quality assurance of an AI-powered OCR converter. Tested text recognition speed, document layout preservation, and cloud API integration.",
    tools: ["API Testing", "Postman", "Load Testing"],
    type: "AI OCR Validation",
    achievements: ["Identified and documented 15+ text layout rendering issues", "Tested API integration latency under simulated loads", "Verified output formatting options (.txt, .docx, .pdf)"],
    demo: "https://www.ocr.best/",
    image: "https://www.ocr.best/favicon.ico"
  },
  {
    id: 11,
    title: "ParafrasearTextos.net Validation",
    description: "Conducted localization and functional testing for a Spanish paraphrasing tool. Verified grammatical correctness, vocabulary variety, and synonym suggestions.",
    tools: ["Localization Testing", "Manual QA", "Functional Testing"],
    type: "NLP & Localization QA",
    achievements: ["Validated accuracy of Portuguese-to-Spanish translation models", "Ensured proper rendering of accented characters (ñ, á, é)", "Tested semantic coherence of rewritten Spanish sentences"],
    demo: "https://www.parafraseartextos.net/",
    image: "https://www.parafraseartextos.net/favicon.ico"
  },
  {
    id: 12,
    title: "ParaphraseOnline.io QA",
    description: "Performed comprehensive UI/UX and functional testing of a web-based paraphrasing utility. Checked real-time processing and sentence rephrasing variations.",
    tools: ["Manual Testing", "UI/UX Testing", "Cross-Browser Testing"],
    type: "Web Utility Testing",
    achievements: ["Validated sentence rewriting accuracy against benchmark texts", "Performed cross-browser compatibility tests on Chrome, Firefox, and Safari", "Ensured seamless transition between different rewriting modes"],
    demo: "https://www.paraphraseonline.io/",
    image: "https://www.paraphraseonline.io/favicon.ico"
  },
  {
    id: 13,
    title: "EssayTyper.info Validation",
    description: "Tested interactive text generation tools, verifying responsive keystroke triggers, output coherence, and speed of typing simulation.",
    tools: ["Functional Testing", "Exploratory Testing", "UI/UX Testing"],
    type: "Interactive Web QA",
    achievements: ["Validated simulated typing responsiveness during rapid input", "Tested mobile layout responsiveness and virtual keyboard support", "Reported edge-case glitches in auto-scrolling content windows"],
    demo: "https://www.essaytyper.info/",
    image: "https://www.essaytyper.info/favicon.ico"
  },
  {
    id: 14,
    title: "ImageToText.cc QA",
    description: "Quality assurance of an image text extractor. Tested image upload queues, batch processing, and download formats.",
    tools: ["Manual Testing", "API Testing", "Boundary Testing"],
    type: "OCR Web App QA",
    achievements: ["Tested drag-and-drop file upload responsiveness", "Validated text retrieval accuracy from blurred images", "Ensured zip download functionality for batch extractions worked correctly"],
    demo: "https://www.imagetotext.cc/",
    image: "https://www.imagetotext.cc/favicon.ico"
  },
  {
    id: 15,
    title: "JpgToText.com Verification",
    description: "End-to-end functional testing of a JPG image converter. Verified file format conversions, OCR speeds, and data safety features.",
    tools: ["Functional Testing", "Security Testing", "Manual QA"],
    type: "Media Conversion QA",
    achievements: ["Tested conversions from JPG, PNG, and WebP formats", "Verified HTTPS data transfer and temporary file deletion policies", "Checked UI feedback for unsupported file sizes and formats"],
    demo: "https://www.jpgtotext.com/",
    image: "https://www.jpgtotext.com/favicon.ico"
  },
  {
    id: 16,
    title: "SummarizingTool.net QA",
    description: "Quality assurance of an NLP-based text summarizing web app. Checked character limits, summary length slider adjustments, and key sentences extraction.",
    tools: ["API Testing", "UI/UX Testing", "Regression Testing"],
    type: "AI Summarization QA",
    achievements: ["Validated summary length adjustments via UI sliders", "Verified extraction vs. abstraction algorithms accuracy", "Conducted regression tests after major NLP core library updates"],
    demo: "https://www.summarizingtool.net/",
    image: "https://www.summarizingtool.net/favicon.ico"
  },
  {
    id: 17,
    title: "Parafrasis.org Validation",
    description: "Manual and automated validation of a popular Spanish paraphrasing platform. Verified rewriting modes, synonym selections, and user settings retention.",
    tools: ["Manual QA", "Selenium", "Localization Testing"],
    type: "NLP Validation",
    achievements: ["Tested localization of Spanish dialect vocabularies", "Validated session and cookies storage of user preferences", "Conducted UI automation scripts for regular sanity checks"],
    demo: "https://www.parafrasis.org/",
    image: "https://www.parafrasis.org/favicon.ico"
  },
  {
    id: 18,
    title: "DetectorDePlagio.org QA",
    description: "Verified plagiarism detection engine speed, depth of search indexes, and output report accuracy.",
    tools: ["API Testing", "Load Testing", "Exploratory Testing"],
    type: "Data Processing QA",
    achievements: ["Tested database query efficiency for long articles", "Validated accuracy of matching source URL citations", "Checked security vulnerability points on input fields"],
    demo: "https://www.detectordeplagio.org/",
    image: "https://www.detectordeplagio.org/favicon.ico"
  },
  {
    id: 19,
    title: "ExtractTextFromImage.com QA",
    description: "QA for an image OCR utility. Tested optical character recognition accuracy on low-contrast and skewed image files.",
    tools: ["Manual Testing", "UI/UX Testing", "Cross-Browser Testing"],
    type: "OCR Utility QA",
    achievements: ["Tested rotated image alignment auto-corrections", "Verified clipboard integration and download reliability", "Ensured responsive scaling on tablets and mobile devices"],
    demo: "https://www.extracttextfromimage.com/",
    image: "https://www.extracttextfromimage.com/favicon.ico"
  },
  {
    id: 20,
    title: "Essayness.com Validation",
    description: "Tested features of an essay generation and assistance utility, checking topic categorization and text generation speed.",
    tools: ["Functional Testing", "Manual QA", "Regression Testing"],
    type: "Content Tool Testing",
    achievements: ["Validated search filters for topics and categories", "Identified and fixed double-loading API actions on page load", "Checked readability levels of generated content templates"],
    demo: "http://essayness.com/",
    image: "https://essayness.com/favicon.ico"
  },
  {
    id: 21,
    title: "Editpad.org QA & Testing",
    description: "End-to-end verification of an online notepad with rich writing tools. Tested word counting, autosave features, and document exports.",
    tools: ["Cypress", "Functional Testing", "UI/UX Testing"],
    type: "Rich Text Web App QA",
    achievements: ["Validated auto-save functionality in LocalStorage and IndexedDB", "Tested file upload and download formats (.txt, .docx)", "Automated critical user flows using Cypress"],
    demo: "https://www.editpad.org/",
    image: "https://www.editpad.org/favicon.ico"
  },
  {
    id: 22,
    title: "ResumidorDeTextos.net Verification",
    description: "Conducted Spanish language verification of a text summarizing tool. Tested extraction logic and reading time savings.",
    tools: ["Localization Testing", "Manual Testing", "Exploratory Testing"],
    type: "Localization QA",
    achievements: ["Validated Spanish linguistic rules in key summaries", "Checked layout rendering in mobile landscape orientation", "Ensured that bullet-point summary generators output correct structures"],
    demo: "https://www.resumidordetextos.net/",
    image: "https://www.resumidordetextos.net/favicon.ico"
  },
  {
    id: 23,
    title: "ParagraphGenerator.io QA",
    description: "Quality assurance of an AI paragraph generator. Tested paragraph tone adjustments, length settings, and keyword optimization inserts.",
    tools: ["Manual QA", "API Testing", "Postman"],
    type: "AI Content Tool QA",
    achievements: ["Verified writing tone selector controls (formal, informal, creative)", "Tested keyword stuffing validation and error handling limits", "Checked API backend responsiveness for long-form requests"],
    demo: "https://www.paragraphgenerator.io/",
    image: "https://www.paragraphgenerator.io/favicon.ico"
  },
  {
    id: 24,
    title: "StandardDeviationCalculator.io Testing",
    description: "Mathematical and functional testing of a statistical calculator. Verified formulas, population vs sample deviations, and variance outputs.",
    tools: ["Functional Testing", "Boundary Testing", "Manual QA"],
    type: "Calculator QA",
    achievements: ["Validated calculations against standard statistical datasets", "Tested input handling of negative numbers, decimals, and commas", "Checked edge case error handling for invalid input formats"],
    demo: "https://www.standarddeviationcalculator.io/",
    image: "https://www.standarddeviationcalculator.io/favicon.ico"
  },
  {
    id: 25,
    title: "TextoInvisible.info Verification",
    description: "Functional and platform compatibility testing of an invisible character utility for Spanish users. Tested paste functions in WhatsApp, Discord, and Instagram.",
    tools: ["Manual Testing", "Cross-Platform Testing", "Exploratory Testing"],
    type: "Utility App QA",
    achievements: ["Validated clipboard rendering in major messaging platforms", "Tested accessibility options and screen reader compatibility", "Ensured zero-width spaces are copied successfully without encoding errors"],
    demo: "https://www.textoinvisible.info/",
    image: "https://www.textoinvisible.info/favicon.ico"
  },
  {
    id: 26,
    title: "Humanizar-Texto.info QA",
    description: "Tested an AI text humanizer tool. Checked rewrite naturalness, bypass of AI detectors, and Spanish localization style guide.",
    tools: ["Manual QA", "Exploratory Testing", "Localization Testing"],
    type: "AI/NLP Localization QA",
    achievements: ["Tested readability improvement scores before and after text humanization", "Verified bypass rate against 3rd-party Spanish AI detector models", "Checked character limit warning prompts for unpaid users"],
    demo: "https://www.humanizar-texto.info/",
    image: "https://www.humanizar-texto.info/favicon.ico"
  },
  {
    id: 27,
    title: "FocusGrid Mobile QA",
    description: "End-to-end quality assurance and testing of the FocusGrid productivity application. Conducted comprehensive testing to verify functionality, cross-platform UI/UX consistency, and core tool performance.",
    tools: ["Android", "iOS", "macOS", "Manual Testing"],
    type: "Mobile Application QA",
    achievements: [
      "Conducted functional, UI/UX, regression, and overall application testing to ensure quality across Android, iOS, and macOS platforms",
      "Validated synchronization, settings retention, and tool output accuracy across devices",
      "Identified and reported 40+ platform-specific defects, improving release stability by 25%"
    ],
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400"
  }
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Ahmed",
    role: "Product Manager",
    company: "Nexlify Solutions",
    quote: "Qaiser's attention to detail and thorough testing approach helped us launch our product with confidence. His bug reports were always clear and actionable.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
  },
  {
    id: 2,
    name: "Omar Farooq",
    role: "CTO",
    company: "TechVista Inc",
    quote: "Working with Qaiser on our automation initiatives has been fantastic. He's proactive, quick to learn new tools, and always focused on delivering quality.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  },
  {
    id: 3,
    name: "Ayesha Khan",
    role: "QA Lead",
    company: "InnovateLabs",
    quote: "Qaiser is one of the most dedicated QA professionals I've worked with. His contributions to our test documentation and process improvements are invaluable.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
  }
];

const skills = [
  { name: "Manual Testing", level: 95 },
  { name: "Functional Testing", level: 92 },
  { name: "Regression Testing", level: 90 },
  { name: "API Testing", level: 88 },
  { name: "UI/UX Testing", level: 85 },
  { name: "Test Case Design", level: 93 },
  { name: "Bug Reporting", level: 95 },
  { name: "Selenium", level: 35 },
  { name: "Cypress", level: 50 },
  { name: "Postman", level: 90 },
  { name: "SQL", level: 82 },
  { name: "JavaScript", level: 78 },
  { name: "Mobile Testing", level: 80 },
  { name: "Agile/Scrum", level: 88 },
];

const otherSkills = [
  { name: "Communication Skills", icon: MessageSquare },
  { name: "Team Collaboration", icon: Users },
  { name: "Problem Solving", icon: Lightbulb },
  { name: "Time Management", icon: Clock },
  { name: "Bug Reporting", icon: Bug },
  { name: "API Testing", icon: Send },
  { name: "Agile/Scrum", icon: Layers },
  { name: "Documentation", icon: FileText },
  { name: "Attention to Detail", icon: Eye },
  { name: "Critical Thinking", icon: Brain }
];

function AnimatedCounter({ end, suffix = "", className = "" }: { end: number; suffix?: string; className?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 1500;
    const increment = Math.ceil(end / 50);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, duration / 50);

    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className={className}>
      {count}{suffix}
    </div>
  );
}

// Interactive VAN & GO Simulator Component
function VanGoSimulator() {
  const [view, setView] = useState<'passenger' | 'driver'>('passenger');
  const [distance, setDistance] = useState(9.1);
  const [fuelPrice, setFuelPrice] = useState(250);

  // Seat grid: 12 seats. true = booked, false = available.
  const [seats, setSeats] = useState<boolean[]>([
    true, true, false, false,
    true, false, false, false,
    true, true, false, false
  ]);
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [showCnic, setShowCnic] = useState(false);

  // Driver settings
  const [startLoc, setStartLoc] = useState("Faisalabad Clock Tower");
  const [endLoc, setEndLoc] = useState("Samanabad");
  const [tempStart, setTempStart] = useState(startLoc);
  const [tempEnd, setTempEnd] = useState(endLoc);
  const [lat, setLat] = useState("31.4131");
  const [long, setLong] = useState("73.1135");
  const [tempLat, setTempLat] = useState(lat);
  const [tempLong, setTempLong] = useState(long);

  const calculateFare = () => {
    // Fare formula: (distance / 10) * fuelPrice
    return Math.round((distance / 10) * fuelPrice);
  };

  const handleBookSeat = () => {
    if (selectedSeat !== null) {
      const newSeats = [...seats];
      newSeats[selectedSeat] = true;
      setSeats(newSeats);
      setSelectedSeat(null);
      setBookingConfirmed(true);
      setTimeout(() => setBookingConfirmed(false), 3000);
    }
  };

  const availableCount = seats.filter(s => !s).length;

  return (
    <div className="relative group rounded-[2.5rem] overflow-hidden border border-zinc-800/80 bg-zinc-950/40 p-4 backdrop-blur-xl hover:border-violet-500/50 hover:shadow-[0_20px_50px_rgba(139,92,246,0.15)] transition-all duration-500 text-left">
      {/* Simulated Browser Header */}
      <div className="flex items-center justify-between px-4 pb-4 border-b border-zinc-900 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
        </div>
        <div className="text-zinc-500 text-[10px] sm:text-xs font-mono bg-zinc-950/80 px-4 py-1 rounded-full border border-zinc-900">
          simulation.van-go.pk/app
        </div>
        <div className="w-8"></div>
      </div>

      {/* Simulator Navigation Tabs */}
      <div className="grid grid-cols-2 gap-2 mb-4 bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800/50">
        <button
          onClick={() => setView('passenger')}
          className={`py-2 px-3 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 ${view === 'passenger'
            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg'
            : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
        >
          Passenger View
        </button>
        <button
          onClick={() => setView('driver')}
          className={`py-2 px-3 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 ${view === 'driver'
            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg'
            : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
            }`}
        >
          Driver View
        </button>
      </div>

      {/* Content Area */}
      {view === 'passenger' ? (
        <div className="space-y-4">
          {/* Top route card */}
          <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800/50 relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase">Selected Route</span>
              <span className="text-[10px] text-zinc-500 font-mono">Faisalabad, PK</span>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20 shrink-0"></div>
                <div className="text-xs font-medium text-white truncate">{startLoc}</div>
              </div>
              <div className="w-0.5 h-4 bg-zinc-800 ml-1.25"></div>
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-4 ring-rose-500/20 shrink-0"></div>
                <div className="text-xs font-medium text-white truncate">{endLoc}</div>
              </div>
            </div>

            {/* Fare Calculations Panel */}
            <div className="mt-4 pt-3 border-t border-zinc-800/60 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-zinc-500 block">Distance</span>
                <span className="text-sm font-semibold text-white font-mono">{distance.toFixed(1)} km</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 block">Calculated Fare</span>
                <span className="text-sm font-semibold text-violet-400 font-mono">Rs. {calculateFare()}</span>
              </div>
            </div>
          </div>

          {/* Interactive Sliders (Simulator Controls) */}
          <div className="bg-zinc-900/40 p-4 rounded-2xl border border-zinc-800/30 space-y-3">
            <div className="flex justify-between items-center text-[10px] text-zinc-400">
              <span>Adjust Distance:</span>
              <span className="font-mono text-cyan-400 font-bold">{distance.toFixed(1)} km</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="0.1"
              value={distance}
              onChange={(e) => setDistance(parseFloat(e.target.value))}
              className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />

            <div className="flex justify-between items-center text-[10px] text-zinc-400">
              <span>Fuel Price (per liter):</span>
              <span className="font-mono text-violet-400 font-bold">Rs. {fuelPrice}/L</span>
            </div>
            <input
              type="range"
              min="150"
              max="350"
              step="5"
              value={fuelPrice}
              onChange={(e) => setFuelPrice(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-violet-500"
            />
          </div>

          {/* Seat Grid & Booking */}
          <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800/50">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold tracking-widest text-violet-400 uppercase">Seat Inventory</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${availableCount > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {availableCount} Seats Open
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-4 justify-items-center">
              {seats.map((isBooked, idx) => {
                const isSelected = selectedSeat === idx;
                return (
                  <button
                    key={idx}
                    disabled={isBooked}
                    onClick={() => setSelectedSeat(isSelected ? null : idx)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all relative ${isBooked
                      ? 'bg-zinc-800/40 border border-zinc-700/30 text-zinc-600 cursor-not-allowed'
                      : isSelected
                        ? 'bg-gradient-to-br from-violet-500 to-cyan-500 border border-violet-400 text-white scale-110 shadow-lg'
                        : 'bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 text-emerald-400'
                      }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {selectedSeat !== null ? (
              <button
                onClick={handleBookSeat}
                className="w-full py-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-xs rounded-xl shadow-lg hover:opacity-90 active:scale-95 transition-all"
              >
                Confirm Seat {selectedSeat + 1} Booking (Rs. {calculateFare()})
              </button>
            ) : bookingConfirmed ? (
              <div className="w-full py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center font-semibold text-xs rounded-xl animate-pulse">
                ✓ Seat Booked! Contract Subscribed
              </div>
            ) : (
              <div className="text-zinc-500 text-[10px] text-center italic">
                Select an open seat to simulate passenger onboarding
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Driver profile details */}
          <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800/50 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold tracking-widest text-violet-400 uppercase">Driver Verification</span>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 font-bold">VERIFIED</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-900 relative">
                <span className="text-[9px] text-zinc-500 block mb-1">CNIC (Verification ID)</span>
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span>{showCnic ? "35201-8374829-3" : "•••••-•••••••-•"}</span>
                  <button
                    onClick={() => setShowCnic(!showCnic)}
                    className="text-zinc-500 hover:text-white"
                  >
                    {showCnic ? <EyeOff size={12} /> : <Eye size={12} />}
                  </button>
                </div>
              </div>
              <div className="bg-zinc-950/80 p-2.5 rounded-xl border border-zinc-900">
                <span className="text-[9px] text-zinc-500 block mb-1">Vehicle Plate</span>
                <span className="font-mono font-semibold text-white">LEC-2504</span>
              </div>
            </div>

            {/* Active route setting */}
            <div className="pt-2 border-t border-zinc-800/60 flex justify-between items-center">
              <div>
                <span className="text-[9px] text-zinc-500 block">Operating Path</span>
                <span className="text-xs text-white truncate block max-w-[140px] font-medium">{startLoc} → {endLoc}</span>
              </div>
              <button
                onClick={() => {
                  setTempStart(startLoc);
                  setTempEnd(endLoc);
                  setTempLat(lat);
                  setTempLong(long);
                  setShowRouteModal(true);
                }}
                className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-[10px] font-semibold transition-colors"
              >
                Change Route
              </button>
            </div>
          </div>

          {/* Earnings Analytics */}
          <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800/50 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase block">Daily Earnings Summary</span>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-zinc-950/50 p-2 rounded-xl text-center border border-zinc-900">
                <span className="text-[8px] text-zinc-500 block">Gross Revenue</span>
                <span className="font-mono text-xs font-bold text-white">Rs. 4,500</span>
              </div>
              <div className="bg-zinc-950/50 p-2 rounded-xl text-center border border-zinc-900">
                <span className="text-[8px] text-zinc-500 block">Fuel Cost</span>
                <span className="font-mono text-xs font-bold text-rose-400">Rs. 1,250</span>
              </div>
              <div className="bg-zinc-950/50 p-2 rounded-xl text-center border border-zinc-900">
                <span className="text-[8px] text-zinc-500 block">Net Profit</span>
                <span className="font-mono text-xs font-bold text-emerald-400">Rs. 3,250</span>
              </div>
            </div>
            <div className="bg-zinc-950/50 p-2.5 rounded-xl border border-zinc-900 flex justify-between items-center text-[10px]">
              <span className="text-zinc-400">Active Subs / Contracts:</span>
              <span className="font-semibold text-white font-mono bg-violet-500/10 text-violet-400 px-2 py-0.5 rounded-full border border-violet-500/20">5 Weekly, 3 Monthly</span>
            </div>
          </div>

          {/* Map API coordinates simulation display */}
          <div className="bg-zinc-900/40 p-3.5 rounded-2xl border border-zinc-800/30">
            <div className="flex justify-between items-center text-[10px] mb-1.5">
              <span className="text-zinc-500">Live GPS Plotter (Coordinates):</span>
              <span className="font-mono text-cyan-400 font-bold bg-cyan-500/5 px-1.5 py-0.5 rounded border border-cyan-500/10">ACTIVE</span>
            </div>
            <div className="text-[11px] font-mono text-zinc-400 grid grid-cols-2 gap-2 text-center">
              <div className="bg-zinc-950/70 p-1.5 rounded border border-zinc-900">Lat: {lat}</div>
              <div className="bg-zinc-950/70 p-1.5 rounded border border-zinc-900">Lng: {long}</div>
            </div>
          </div>
        </div>
      )}

      {/* Driver route management modal simulation */}
      {showRouteModal && (
        <div className="absolute inset-0 bg-zinc-950/95 backdrop-blur-md flex flex-col justify-center p-5 z-20 transition-all duration-300">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Driver Route Modal</span>
              <button
                onClick={() => setShowRouteModal(false)}
                className="text-zinc-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] text-zinc-500 mb-1">Start Location</label>
                <input
                  type="text"
                  value={tempStart}
                  onChange={(e) => setTempStart(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white font-medium focus:border-violet-500 outline-none text-left"
                />
              </div>

              <div>
                <label className="block text-[10px] text-zinc-500 mb-1">End Location</label>
                <input
                  type="text"
                  value={tempEnd}
                  onChange={(e) => setTempEnd(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white font-medium focus:border-violet-500 outline-none text-left"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] text-zinc-500 mb-1">Start Latitude</label>
                  <input
                    type="text"
                    value={tempLat}
                    onChange={(e) => setTempLat(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white font-mono focus:border-violet-500 outline-none text-left"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-500 mb-1">Start Longitude</label>
                  <input
                    type="text"
                    value={tempLong}
                    onChange={(e) => setTempLong(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white font-mono focus:border-violet-500 outline-none text-left"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setStartLoc(tempStart);
                setEndLoc(tempEnd);
                setLat(tempLat);
                setLong(tempLong);
                setShowRouteModal(false);
              }}
              className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg hover:opacity-90 transition-all"
            >
              Update Operating Path
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      if (width >= 1280) { // xl
        setColumns(4);
      } else if (width >= 1024) { // lg
        setColumns(3);
      } else if (width >= 640) { // sm
        setColumns(2);
      } else {
        setColumns(1);
      }
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      alert("Thank you for your message! I'll get back to you soon.");
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1200);
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'FYP', id: 'fyp' },
    { name: 'Experience', id: 'experience' },
    { name: 'Learning', id: 'learning' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <div className="bg-zinc-950 text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-lg border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsMenuOpen(false);
            }}
            className="flex items-center gap-2 md:gap-3 text-left hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-lg md:text-xl">QJ</span>
            </div>
            <div>
              <div className="font-semibold text-lg md:text-2xl tracking-tighter whitespace-nowrap">Qaiser Jabbar</div>
              {/* <div className="text-[10px] text-zinc-500 -mt-1 hidden sm:block">SQA ENGINEER</div> */}
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="hover:text-violet-400 transition-colors duration-300"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <motion.a
              href="https://www.linkedin.com/in/qaiserjabbar/"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full border border-violet-500/30 hover:border-violet-400 text-sm font-medium transition-all hover:bg-violet-500/10"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </motion.a>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 md:px-6 md:py-2.5 bg-white text-black rounded-full text-xs md:text-sm font-semibold hover:bg-zinc-200 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <Mail className="w-3 h-3 md:w-4 md:h-4" />
              <span className="hidden sm:inline">HIRE ME</span>
              <span className="sm:hidden">HIRE</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-1 md:p-2 ml-1"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-zinc-950 border-t border-zinc-800 py-6 px-6"
          >
            <div className="flex flex-col gap-6 text-lg">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left hover:text-violet-400 transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <a href="https://www.linkedin.com/in/qaiser-jabbar-2b89b922a" target="_blank" className="flex items-center gap-3 text-violet-400">
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section className="min-h-screen relative flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(at_center,#4f46e510_0%,transparent_70%)]"></div>

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />

        <div className="max-w-5xl mx-auto px-6 relative z-10 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm mb-2 mt-8">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                AVAILABLE FOR OPPORTUNITIES
              </div>

              <h1 className="text-7xl md:text-[80px] font-semibold tracking-tighter leading-none mb-4">
                QAISER JABBAR
              </h1>

              <div className="text-2xl md:text-4xl text-violet-400 tracking-tight mb-6">
                SQA Engineer & Automation Enthusiast
              </div>

              <p className="max-w-lg text-xl text-zinc-400 mb-4">
                Passionate SQA Engineer and automation enthusiast dedicated to ensuring
                pixel-perfect quality in software through meticulous testing and
                innovative automation solutions.
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  onClick={() => scrollToSection('projects')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.985 }}
                  className="px-8 py-4 bg-white text-black rounded-2xl font-semibold flex items-center gap-3 group"
                >
                  VIEW PROJECTS
                  <ExternalLink className="group-hover:rotate-45 transition-transform" />
                </motion.button>


                <motion.button
                  onClick={() => scrollToSection('contact')}
                  whileHover={{ scale: 1.03 }}
                  className="px-8 py-4 border border-violet-500 text-violet-400 hover:bg-violet-500 hover:text-white rounded-2xl font-medium transition-all"
                >
                  LET'S CONNECT
                </motion.button>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-3 gap-8">
              <div>
                <AnimatedCounter end={2000} suffix="+" className="text-5xl font-semibold text-violet-400" />
                <div className="text-sm text-zinc-500 mt-1 tracking-widest">BUGS FOUND</div>
              </div>
              <div>
                <AnimatedCounter end={100} suffix="+" className="text-5xl font-semibold text-violet-400" />
                <div className="text-sm text-zinc-500 mt-1 tracking-widest">TEST CASES</div>
              </div>
              <div>
                <AnimatedCounter end={50} suffix="+" className="text-5xl font-semibold text-violet-400" />
                <div className="text-sm text-zinc-500 mt-1 tracking-widest">PROJECTS</div>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="md:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <div className="w-72 h-72 md:w-[376px] md:h-[376px] rounded-[4rem] overflow-hidden border-4 border-white/10 shadow-2xl">
                <img
                  src="/images/profile.jpg"
                  alt="Qaiser Jabbar"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative rings */}
              <div className="absolute -inset-8 border border-violet-500/30 rounded-[5rem] -z-10"></div>
              <div className="absolute -inset-16 border border-cyan-400/20 rounded-[6rem] -z-10"></div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-2 left-1/2 flex flex-col items-center gap-2 text-xs tracking-[3px] opacity-60">
          SCROLL TO EXPLORE
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-28 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-5/12">
              <div className="sticky top-28">
                <div className="uppercase text-xs tracking-[2px] text-violet-400 mb-3">CHAPTER 01 — ABOUT</div>
                <h2 className="text-6xl font-semibold tracking-tighter leading-none">Crafting Quality<br />One Test at a Time</h2>

                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px w-12 bg-white"></div>
                  <div className="text-sm">PAKISTAN BASED</div>
                </div>
              </div>
            </div>

            <div className="lg:w-7/12 text-lg text-zinc-300 leading-relaxed space-y-8">
              <p>
                With over 2 years of experience in Software Quality Assurance, I am passionate about
                ensuring that digital products exceed user expectations. My expertise spans manual testing,
                exploratory testing, and test documentation.
              </p>

              <p>
                Currently expanding my skillset into QA Automation, API testing, and AI-powered testing methodologies.
                I thrive in agile environments where collaboration with developers and stakeholders helps deliver
                exceptional software experiences.
              </p>

              <p>
                My expertise also extends to <strong>LLM (Large Language Model) Testing</strong>, including prompt validation, AI hallucination testing, response quality evaluation, and functional and accuracy testing of AI models.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-zinc-800 text-sm">
                <div>
                  <div className="font-mono text-xs text-zinc-500 mb-4">CURRENT FOCUS</div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5" />
                      <div>Automation Frameworks</div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5" />
                      <div>API &amp; Performance Testing</div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5" />
                      <div>AI-Assisted Quality Assurance</div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-500 mb-4">EDUCATION</div>
                  <div className="space-y-6">
                    <div>
                      <div className="font-semibold">BS Software Engineering</div>
                      <div className="text-xs text-zinc-500">National University of Modern Languages (NUML) • 2022 — 2026</div>
                    </div>
                    <div className="text-sm opacity-70">
                      {/* ISTQB Certified Tester<br />
                      Advanced Selenium Practitioner */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <div className="text-xs uppercase tracking-widest text-violet-400">CHAPTER 02</div>
              <h2 className="text-6xl font-semibold tracking-tighter">Core Competencies</h2>
            </div>
            <div className="hidden md:block text-right max-w-xs text-sm text-zinc-400">
              From manual testing to modern automation tools, I bring a complete quality toolkit to every project.
            </div>
          </div>

          <div className="relative w-full max-w-[800px] aspect-square mx-auto mt-20 flex items-center justify-center overflow-hidden md:overflow-visible py-20">
            {/* Center Hub */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center z-10 shadow-[0_0_80px_rgba(139,92,246,0.15)] relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-center p-4">
                <span className="text-white font-bold text-lg md:text-xl leading-tight tracking-tight">Tools &<br />Tech</span>
              </div>
            </div>

            {/* Orbit Tracks */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5 border-dashed pointer-events-none" style={{ width: "clamp(280px, 50vw, 400px)", height: "clamp(280px, 50vw, 400px)" }}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5 border-dashed pointer-events-none" style={{ width: "clamp(420px, 76vw, 640px)", height: "clamp(420px, 76vw, 640px)" }}></div>

            {/* Orbiting Container */}
            <div className="absolute inset-0 animate-spin-slow pointer-events-none">
              {skills.map((skill, index) => {
                const angle = (index / skills.length) * 360;
                const isInner = index % 2 === 0;
                const radiusStyle = isInner
                  ? "clamp(140px, 25vw, 200px)"
                  : "clamp(210px, 38vw, 320px)";

                return (
                  <div
                    key={skill.name}
                    className="absolute top-1/2 left-1/2 origin-center"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * ${radiusStyle}))`,
                    }}
                  >
                    <div className="animate-spin-reverse-slow">
                      <div style={{ transform: `rotate(-${angle}deg)` }}>
                        <div className="pointer-events-auto px-4 py-2 md:px-5 md:py-2.5 bg-zinc-950 border border-zinc-800 rounded-full whitespace-nowrap text-xs md:text-sm text-zinc-300 shadow-xl hover:border-violet-500 hover:text-white transition-all cursor-default hover:scale-110 flex items-center gap-2 group">
                          {skill.name}
                          <span className="text-violet-400 font-mono text-[10px] md:text-xs group-hover:text-white">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* OTHER SKILLS */}
      <section id="other-skills" className="py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <div className="text-xs uppercase tracking-widest text-violet-400">ADDITIONAL SKILLS</div>
              <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter">Other Skills</h2>
            </div>
            <div className="hidden md:block text-right max-w-xs text-sm text-zinc-400">
              Professional attributes and secondary capabilities that support my core quality engineering role.
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {otherSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-6 py-5 bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/80 rounded-2xl flex flex-col items-center justify-center text-center gap-3 text-zinc-300 hover:border-violet-500 hover:text-white transition-all cursor-default group hover:shadow-[0_10px_30px_-10px_rgba(139,92,246,0.2)]"
                >
                  <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:border-violet-500/50 group-hover:bg-violet-500/10 transition-colors">
                    <Icon className="w-6 h-6 text-violet-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <span className="font-medium text-sm md:text-base leading-tight">{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-28 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline px-5 py-2 rounded-full bg-white/5 text-xs tracking-widest mb-4">CHAPTER 03</div>
            <h2 className="text-6xl font-semibold tracking-[-2px]">Featured Testing Projects</h2>
            <p className="mt-4 max-w-md mx-auto text-zinc-400">Real projects. Real impact. Real quality delivered.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.slice(0, showAllProjects ? projects.length : columns * 3).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.06, 0.4) }}
                className="group relative cursor-pointer bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/60 rounded-[2rem] overflow-hidden hover:border-violet-500/60 hover:-translate-y-3 hover:scale-105 transition-all duration-500 flex flex-col h-full hover:shadow-[0_20px_60px_-15px_rgba(139,92,246,0.3)] hover:z-10"
                onClick={() => setSelectedProject(project)}
              >
                {/* Image Section */}
                <div className="h-40 relative overflow-hidden rounded-t-[2rem]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-zinc-800"></div>
                  )}
                  {/* Smooth blend overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18181b] via-[#18181b]/20 to-transparent opacity-80"></div>

                  {/* Floating Tag */}
                  <div className="absolute top-5 left-5">
                    <div className="px-4 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-bold tracking-widest uppercase rounded-full text-white shadow-xl">
                      {project.type.split(' ')[0]}
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex flex-col flex-1 relative z-10 justify-between">
                  <div>
                    <h3 className="font-bold text-xl mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-cyan-400 transition-all duration-300">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.tools.slice(0, 3).map(tool => (
                        <span key={tool} className="text-[9px] px-2 py-1 bg-zinc-800/50 border border-zinc-700/50 rounded-md text-zinc-400">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center text-xs text-violet-400 font-medium group-hover:text-violet-300 transition-colors mt-2">
                    View Details &rarr;
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {projects.length > columns * 3 && (
            <div className="flex justify-center mt-12">
              <motion.button
                onClick={() => setShowAllProjects(!showAllProjects)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.985 }}
                className="px-8 py-4 bg-zinc-900 border border-zinc-800 hover:border-violet-500/50 hover:bg-violet-500/10 text-white rounded-2xl font-semibold flex items-center gap-2 transition-all duration-300 shadow-xl"
              >
                {showAllProjects ? "Show Less" : "View More Projects"}
                <Layers className="w-4 h-4" />
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* FYP (FINAL YEAR PROJECT) */}
      <section id="fyp" className="py-28 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">

            {/* Left Content Column */}
            <div className="lg:w-1/2 space-y-8 text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-xs uppercase tracking-widest text-violet-400 mb-3">ACADEMIC MILESTONE — BS SE</div>
                <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter leading-tight mb-4">
                  Final Year Project (FYP)
                </h2>
                <div className="text-2xl text-cyan-400 font-medium mb-6">
                  Founder of "VAN & GO" Commuting Platform
                </div>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  As the Founder of the VAN & GO commuting platform, I conceptualized, designed, and launched this modern on-demand ride-sharing and transport management application tailored for fixed-route commercial commuting (vans, shuttles, or corporate pools) in Pakistan. The platform introduces localized elements such as Rupees (Rs.) pricing, petrol-based fare calculations, and CNIC requirements to meet local transport compliance.
                </p>
              </motion.div>

              {/* Foundership */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-zinc-950/50 backdrop-blur-md border border-zinc-800 p-6 rounded-2xl"
              >
                <div className="text-xs uppercase text-zinc-500 font-mono mb-2">FOUNDERSHIP</div>
                <div className="font-semibold text-lg text-white mb-2">Founder of VAN & GO App</div>
                <p className="text-zinc-400 text-sm">
                  Conceptualized and spearheaded the product vision and full-stack architecture. Directed both the product design and quality engineering efforts, establishing core commuting contract models, dynamic fare calculations, and security verification standards.
                </p>
              </motion.div>

              {/* Ecosystem Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4"
              >
                <div className="text-xs uppercase text-zinc-500 font-mono">DUAL-USER ECOSYSTEM</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-zinc-950/30 p-4 rounded-xl border border-zinc-800/40">
                    <div className="font-semibold text-cyan-400 text-sm mb-1">Passenger Experience</div>
                    <p className="text-zinc-400 text-xs">
                      Enables commuters to view active routes, track seat availability in real-time, calculate distance-based fares, and subscribe to weekly/monthly contracts.
                    </p>
                  </div>
                  <div className="bg-zinc-950/30 p-4 rounded-xl border border-zinc-800/40">
                    <div className="font-semibold text-violet-400 text-sm mb-1">Driver Management</div>
                    <p className="text-zinc-400 text-xs">
                      Empowers drivers to establish route boundaries using interactive maps, onboard passengers dynamically, and track fuel expenses against daily earnings.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Core Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-4"
              >
                <div className="text-xs uppercase text-zinc-500 font-mono">KEY FUNCTIONALITY</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "Dynamic Fare Engine", desc: "Petrol-based pricing (Rs. 250/L) mapped to precise coordinates." },
                    { title: "Seat Inventory Safeguard", desc: "Tracks available seats (e.g. 8 seats) to prevent overbooking." },
                    { title: "Localized Compliance", desc: "Mandates CNIC, driving license, and license plate checks." },
                    { title: "Weekly/Monthly Contracts", desc: "Supports recurring commuting subscriptions for steady ridership." }
                  ].map((feat, idx) => (
                    <div key={idx} className="flex gap-3 text-left">
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-sm">{feat.title}</div>
                        <div className="text-zinc-400 text-xs mt-0.5">{feat.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Technologies */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-3"
              >
                <div className="text-xs uppercase text-zinc-500 font-mono">TECH STACK & INTEGRATIONS</div>
                <div className="flex flex-wrap gap-2">
                  {["React Native", "Node.js", "Cypress", "Postman API", "Google Maps API", "MongoDB", "Docker", "Jira API"].map(tech => (
                    <span key={tech} className="text-xs px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <a
                  href="https://github.com/Qaiserjabbar/Vango-Application"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 bg-white text-black font-semibold rounded-2xl flex items-center gap-2 hover:bg-zinc-200 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Codebase Repository
                </a>
                <a
                  href="#fyp"
                  className="px-6 py-3.5 border border-zinc-700 hover:border-violet-500 text-zinc-300 hover:text-white font-medium rounded-2xl flex items-center gap-2 transition-all hover:bg-violet-500/10"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Preview
                </a>
              </motion.div>

            </div>

            {/* Right Interactive Preview Column */}
            <div className="lg:w-1/2 w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full"
              >
                <VanGoSimulator />
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-28 bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-16">
            <div className="text-xs tracking-[2px] text-violet-400 mb-2">CHAPTER 04 — JOURNEY</div>
            <h2 className="text-6xl font-semibold tracking-tighter">Professional Experience</h2>
          </div>

          <div className="space-y-20 relative before:absolute before:left-6 before:top-8 before:bottom-8 before:w-px before:bg-gradient-to-b before:from-transparent before:via-zinc-700 before:to-transparent">
            {[
              {
                role: "Software Quality Assurance Engineer",
                company: "Eclix Tech",
                period: "Sep 2025 — PRESENT",
                location: "Faisalabad, Pakistan",
                description: "QA for 3 major client projects. Responsible for functional, regression, and integration testing across desktop and mobile applications.",
                bullets: [
                  "Created and executed 600+ detailed test cases",
                  "Reduced production defects by 76% through improved QA processes",
                  "Implemented automated smoke tests using Cypress",
                  "Conducted functional, UI/UX, regression, and overall application testing on Android, iOS, and macOS platforms to ensure cross-platform quality"
                ]
              },
              {
                role: "Senior SQA Engineer",
                company: "Sky Infinit",
                period: "JUN 2025 — AUG 2025",
                location: "Faisalabad, Pakistan",
                description: "Conducted manual testing for multiple web applications and REST APIs. Worked closely with development team to improve product quality.",
                bullets: [
                  "Reported and tracked 200+ bugs using JIRA",
                  "Developed comprehensive test documentation",
                  "Conducted usability and accessibility testing",
                  "Participated in daily standups and sprint planning"
                ]
              },
              {
                role: "Software Quality Assurance Intern",
                company: "Enzipe",
                period: "May 2024 — Aug 2024",
                location: "Faisalabad, Pakistan",
                description: "Worked as a QA Intern contributing to web and mobile application testing. Assisted in functional and regression testing, ensuring product quality and identifying critical bugs before release.",
                bullets: [
                  "Created and executed 150+ test cases for web applications",
                  "Reported and tracked bugs using JIRA with clear documentation",
                  "Performed functional and regression testing on multiple modules",
                  "Collaborated with developers to verify bug fixes and improvements"
                ]
              },
              {
                role: "Flutter Developer Intern",
                company: "Technupur",
                period: "  ---- Jun 2023 — Sep 2023",
                location: "Faisalabad, Pakistan",
                description: "Worked as a Flutter Developer Intern, contributing to the development of cross-platform mobile applications. Assisted in building responsive UI, integrating APIs, and improving app performance.",
                bullets: [
                  "Developed and maintained mobile app features using Flutter",
                  "Integrated REST APIs and handled dynamic data in applications",
                  "Improved UI/UX by implementing responsive and user-friendly designs",
                  "Collaborated with team members to debug and fix application issues",
                  "Tested applications on multiple devices to ensure performance and stability"
                ]
              }
            ].map((exp, index) => (
              <div key={index} className="grid md:grid-cols-12 gap-x-8 relative">
                <div className="md:col-span-5">
                  <div className="pl-14 md:pl-0">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-4 h-4 bg-violet-500 rounded-full absolute left-4 md:left-auto"></div>
                      <div className="font-mono text-xs text-zinc-400">{exp.period}</div>
                    </div>

                    <div className="text-3xl font-semibold tracking-tight">{exp.role}</div>
                    <div className="text-violet-400 text-xl">{exp.company}</div>

                    <div className="flex items-center gap-2 text-sm text-zinc-500 mt-6">
                      <MapPin className="w-4 h-4" /> {exp.location}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-7 mt-8 md:mt-0">
                  <p className="text-zinc-300 text-[15.2px] leading-relaxed">{exp.description}</p>

                  <ul className="mt-7 space-y-3">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-4 text-sm">
                        <span className="text-violet-400 text-xl leading-none mt-px">•</span>
                        <span className="text-zinc-400">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING */}
      <section id="learning" className="py-28 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-5/12">
              <div className="uppercase text-xs text-violet-400 tracking-widest mb-4">CHAPTER 05</div>
              <h2 className="text-6xl font-semibold tracking-tight leading-none">Continuous Learning</h2>
              <p className="mt-8 text-zinc-400">Always learning. Always improving. My journey towards automation mastery.</p>
            </div>

            <div className="lg:w-7/12 grid md:grid-cols-2 gap-6">
              {[
                { title: "Postman API Fundamentals", org: "Postman", year: "2023", color: "emerald" },
                { title: "Selenium WebDriver with Java", org: "Udemy", year: "2023", color: "amber" },
                { title: "Cypress End-to-End Testing", org: "Cypress.io", year: "2024", color: "rose" },
                { title: "Agile Testing Practices", org: "LinkedIn Learning", year: "2022", color: "cyan" },
                { title: "SQL for Data Analysis", org: "DataCamp", year: "2024", color: "fuchsia" }
              ].map((cert, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl group"
                >
                  <Award className={`w-9 h-9 text-${cert.color}-400 mb-8`} />
                  <div className="font-semibold text-[21px] leading-tight mb-3 group-hover:text-white transition-colors">{cert.title}</div>
                  <div className="text-xs uppercase text-zinc-500">{cert.org}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY HIRE ME */}
      <section className="py-28 bg-zinc-950 border-t border-b border-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="mx-auto w-16 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent mb-6"></div>
            <h2 className="text-5xl font-semibold tracking-tight">Why Work With Me?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Bug className="w-8 h-8" />,
                title: "Meticulous Eye for Detail",
                desc: "I find the bugs that others miss. My rigorous testing uncovers issues before they reach production."
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: "Automation Advocate",
                desc: "Passionate about building maintainable test automation frameworks using the latest industry standards."
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Collaborative Communicator",
                desc: "I bridge the gap between development, design, and business stakeholders with clear reporting."
              }
            ].map((item, index) => (
              <div key={index} className="bg-zinc-900 p-10 rounded-3xl group">
                <div className="text-violet-400 mb-8 transition-transform group-hover:rotate-12">{item.icon}</div>
                <div className="text-3xl font-semibold tracking-tight mb-5">{item.title}</div>
                <p className="text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-xs tracking-widest text-emerald-400 mb-3">TESTIMONIALS</div>
            <h2 className="text-6xl font-semibold tracking-tighter">What Colleagues Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-950 border border-zinc-800 p-9 rounded-3xl flex flex-col"
              >
                <div className="flex-1">
                  <div className="italic text-zinc-300 text-[15px] leading-relaxed">“{testimonial.quote}”</div>
                </div>

                <div className="flex items-center gap-4 mt-12">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-2xl object-cover"
                  />
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-xs text-zinc-500">{testimonial.role} @ {testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="py-20 border-t border-zinc-900 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 mb-12">
          <div className="text-center">
            <h3 className="text-sm tracking-[3px] text-zinc-400">TOOLS &amp; TECHNOLOGIES I USE</h3>
          </div>
        </div>

        {/* Infinite Scrolling Marquee Container */}
        <div className="relative w-full overflow-hidden py-4 bg-zinc-950/20 backdrop-blur-sm">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-marquee-ltr gap-8 w-max">
            {/* Duplicated list of tools to create seamless infinite scroll */}
            {[
              "Selenium", "Cypress", "Postman", "JIRA", "TestRail", "BrowserStack", "Git", "Jenkins", "SQL", "Figma", "VS Code", "Chrome DevTools",
              "Selenium", "Cypress", "Postman", "JIRA", "TestRail", "BrowserStack", "Git", "Jenkins", "SQL", "Figma", "VS Code", "Chrome DevTools"
            ].map((tool, index) => (
              <div
                key={index}
                className="font-mono text-sm px-8 py-4 border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/5 hover:text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all rounded-2xl flex items-center gap-3 cursor-pointer group shrink-0"
              >
                <div className="w-2 h-2 bg-cyan-400 group-hover:bg-violet-400 rounded-full transition-colors"></div>
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 bg-zinc-950 border-t border-zinc-800 relative">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-12 gap-x-20">
          <div className="md:col-span-5">
            <div className="text-xs uppercase font-medium tracking-widest mb-6">CHAPTER 06 — GET IN TOUCH</div>

            <h2 className="text-[58px] leading-none font-semibold tracking-tighter">Let's create<br />quality together.</h2>

            <p className="mt-8 text-lg text-zinc-400 pr-8">
              Whether you're looking to hire a QA professional or need help with your testing strategy, I'm always happy to have a conversation.
            </p>

            <div className="mt-16 space-y-8">
              <a href="mailto:qaiser.jabbar@example.com" className="flex items-center gap-5 group">
                <div className="w-12 h-12 flex items-center justify-center border border-zinc-700 group-hover:border-violet-400 transition-colors rounded-2xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500">EMAIL</div>
                  <div className="font-medium text-lg">qaiserjabbar33@gmail.com</div>
                </div>
              </a>

              <a href="https://linkedin.com/in/qaiserjabbar" target="_blank" className="flex items-center gap-5 group">
                <div className="w-12 h-12 flex items-center justify-center border border-zinc-700 group-hover:border-violet-400 transition-colors rounded-2xl">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500">LINKEDIN</div>
                  <div className="font-medium text-lg">linkedin.com/in/qaiserjabbar</div>
                </div>
              </a>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 flex items-center justify-center border border-zinc-700 rounded-2xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-zinc-500">LOCATION</div>
                  <div className="font-medium text-lg">Faisalabad, Pakistan</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 mt-16 md:mt-0">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-widest mb-3">YOUR NAME</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-zinc-700 focus:border-violet-400 rounded-2xl px-7 py-5 outline-none transition-all text-lg placeholder:text-zinc-600"
                    placeholder="Qaiser Jabbar"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest mb-3">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-transparent border border-zinc-700 focus:border-violet-400 rounded-2xl px-7 py-5 outline-none transition-all text-lg placeholder:text-zinc-600"
                    placeholder="abc@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-widest mb-3">SUBJECT</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-transparent border border-zinc-700 focus:border-violet-400 rounded-2xl px-7 py-5 outline-none transition-all text-lg placeholder:text-zinc-600"
                  placeholder=" QA Automation Opportunity"
                />
              </div>

              <div>
                <label className="block text-xs tracking-widest mb-3">MESSAGE</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={7}
                  className="w-full resize-y bg-transparent border border-zinc-700 focus:border-violet-400 rounded-3xl px-7 py-5 outline-none transition-all text-lg placeholder:text-zinc-600"
                  placeholder="Hi Qaiser, I came across your portfolio...">
                </textarea>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                className="mt-4 w-full bg-white hover:bg-zinc-100 transition-colors text-black py-6 text-lg font-semibold rounded-3xl disabled:opacity-70 flex justify-center items-center gap-3"
              >
                {isSubmitting ? "SENDING MESSAGE..." : "SEND MESSAGE"}
                <Mail className="w-5 h-5" />
              </motion.button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-20 text-xs border-t border-zinc-900">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-12 gap-y-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
                <span className="font-bold text-white text-sm">QJ</span>
              </div>
              <span className="font-semibold tracking-tighter text-3xl">Qaiser Jabbar</span>
            </div>

            <div className="max-w-xs text-zinc-500">
              Passionate about software quality and building reliable digital products.
            </div>

            <div className="flex gap-6 mt-12">
              <a href="https://github.com/Qaiserjabbar" target="_blank" className="hover:text-white transition-colors"><Github /></a>
              <a href="https://www.linkedin.com/in/qaiser-jabbar-2b89b922a/" target="_blank" className="hover:text-white transition-colors"><Linkedin /></a>
            </div>
          </div>

          <div className="md:col-span-3 text-sm">
            <div className="font-mono text-[10px] tracking-widest mb-6 text-zinc-500">QUICK LINKS</div>
            <div className="space-y-4">
              {navLinks.map(l => (
                <div key={l.id} onClick={() => scrollToSection(l.id)} className="cursor-pointer hover:text-violet-400 transition-colors">{l.name}</div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10px] tracking-widest mb-6 text-zinc-500">CURRENTLY AVAILABLE FOR</div>

            <div className="flex flex-wrap gap-3 text-sm">
              {["Full-time QA Roles", "Freelance Testing", "Automation Consulting", "Mentorship"].map((role, idx) => (
                <div key={idx} className="bg-zinc-900 text-zinc-400 px-5 py-2 rounded-3xl text-xs">{role}</div>
              ))}
            </div>

            <div className="mt-16 text-[10px] text-zinc-500">
              © {new Date().getFullYear()} Qaiser Jabbar. Built with precision and love for quality.
            </div>
          </div>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          ></motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-48 sm:h-64 relative shrink-0">
              {selectedProject.image ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-zinc-800"></div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="px-3 py-1 inline-block bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold tracking-widest uppercase rounded-full text-white mb-3">
                  {selectedProject.type}
                </div>
                <h3 className="font-bold text-3xl sm:text-4xl text-white">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <p className="text-zinc-300 leading-relaxed mb-8">
                {selectedProject.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <div>
                  <div className="text-xs uppercase tracking-widest text-zinc-500 mb-3">Tools Used</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map(tool => (
                      <span key={tool} className="text-xs px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-300">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-zinc-500 mb-3">Key Achievements</div>
                  <ul className="space-y-2">
                    {selectedProject.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-6 border-t border-zinc-800">
                {selectedProject.github && (
                  <a href={selectedProject.github} target="_blank" rel="noreferrer" className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white py-3 px-4 rounded-xl text-sm font-semibold transition-all border border-zinc-800">
                    <Github className="w-4 h-4" /> View Code
                  </a>
                )}
                {selectedProject.demo && (
                  <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white py-3 px-4 rounded-xl text-sm font-semibold transition-all">
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {selectedProject.issues && (
                  <a href={selectedProject.issues} target="_blank" rel="noreferrer" className="flex-1 min-w-[140px] flex items-center justify-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 py-3 px-4 rounded-xl text-sm font-semibold transition-all border border-rose-500/20">
                    <Bug className="w-4 h-4" /> Bug Reports
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 bg-zinc-900 hover:bg-zinc-800 w-14 h-14 rounded-2xl flex items-center justify-center border border-zinc-700 transition-all active:scale-95 shadow-xl"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7" />
        </svg>
      </button>
    </div>
  );
}

export default App;
