import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FaLinkedinIn, FaTwitter, FaBehance } from "react-icons/fa";
import Profile from './assets/Profile.jpg';
import CaseStudies1 from './assets/CaseStudies1.jpg';
import CaseStudies2 from './assets/CaseStudies2.jpg';
import CaseStudies3 from './assets/CaseStudies3.jpg';
import Clientphoto1 from './assets/Clientphoto1.jpg';
import Clientphoto2 from './assets/Clientphoto2.jpg';
import Clientphoto3 from './assets/Clientphoto3.jpg';
import Clientphoto4 from './assets/Clientphoto4.jpg';
import Recentwork1 from './assets/Recentwork1.jpg';
import Recentwork2 from './assets/Recentwork2.jpg';
import Swal from 'sweetalert2';


export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [formData, setFormData] = useState({ email: '', mobile: '', message: '' });

  const casestudycards = [
    { 
      image: CaseStudies1, 
      title: "Work name here", 
      category: "Finance", 
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-700",
      buttonBg: "bg-yellow-600",
      buttonHover: "hover:bg-yellow-700"
    },
    { 
      image: CaseStudies2, 
      title: "Work name here", 
      category: "Design", 
      bgColor: "bg-blue-100",
      textColor: "text-blue-700",
      buttonBg: "bg-blue-600",
      buttonHover: "hover:bg-blue-700"
    },
    { 
      image: CaseStudies3, 
      title: "Work name here", 
      category: "Technology", 
      bgColor: "bg-teal-100",
      textColor: "text-teal-700",
      buttonBg: "bg-teal-600",
      buttonHover: "hover:bg-teal-700"
    }
  ];

  const Client = [
    { image: Clientphoto1 },{ image: Clientphoto2 }, { image: Clientphoto3 }, { image: Clientphoto4 }
  ];

  const RecentWork = [
    { image: Recentwork1 },{ image: Recentwork2 }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleSubmit = () => {
    if (formData.email && formData.mobile && formData.message) {
      Swal.fire({
        title: "Message Sent!",
        text: "Thank you for contacting us. We will get back to you soon.",
        icon: "success",
        confirmButtonColor: "#84cc16"
      }).then(() => {
        setFormData({ email: '', mobile: '', message: '' });
      });
    } else {
      Swal.fire({
        title: "Error!",
        text: "Please fill in all fields",
        icon: "error",
        confirmButtonColor: "#84cc16"
      });
    }
  };
  
  const handlePrevCard = () => {
  setActiveCard(prev => (prev === null ? 0 : prev === 0 ? RecentWork.length - 1 : prev - 1));
  };

const handleNextCard = () => {
  setActiveCard(prev => (prev === null ? 0 : prev === RecentWork.length - 1 ? 0 : prev + 1));
  };


  return (
    <div className="bg-white">
      {/* Header */}
      <header className="bg-[#1B1B1B] fixed top-0 left-0 right-0 w-full md:w-[1110px] md:left-1/2 md:-translate-x-1/2 rounded-b-[8px] z-50">
       <nav className="px-[20px] md:px-[85px] py-4">
          <div className="flex justify-between items-center w-full">
            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-[70px] font-['IBM_Plex_Mono']">
              <li onClick={() => scrollToSection('home')} className="text-[#9C9C9C] text-[14px] cursor-pointer tracking-[1%] hover:text-white transition-all">Home</li>
              <li onClick={() => scrollToSection('case-studies')} className="text-[#9C9C9C] text-[14px] cursor-pointer tracking-[1%] hover:text-white transition-all">Case Studies</li>
              <li onClick={() => scrollToSection('testimonials')} className="text-[#9C9C9C] text-[14px] cursor-pointer tracking-[1%] hover:text-white transition-all">Testimonials</li>
              <li onClick={() => scrollToSection('recent-work')} className="text-[#9C9C9C] text-[14px] cursor-pointer tracking-[1%] hover:text-white transition-all">Recent work</li>
              <li onClick={() => scrollToSection('contact')} className="text-[#9C9C9C] text-[14px] cursor-pointer tracking-[1%] hover:text-white transition-all">Get In Touch</li>
            </ul>

            {/* Desktop Social Icons */}
            <div className="hidden md:flex items-center gap-[25px]">
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="opacity-30 hover:opacity-100 transition">
                <FaLinkedinIn size={18} className='text-gray-200' />
              </a>
              <a href="https://www.behance.net" target="_blank" rel="noopener noreferrer" className="opacity-30 hover:opacity-100 transition">
                <FaBehance size={21} className='text-gray-200' />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="opacity-30 hover:opacity-100 transition">
                <FaTwitter size={17} className='text-gray-200' />
              </a>
            </div>

        {/* Menu Button in Mobile */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
    </div>

    {/* Mobile Navigation */}
        {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <ul className="flex flex-col gap-4">
                <li><a onClick={() => scrollToSection('home')} className="text-gray-200 hover:text-white cursor-pointer text-sm block opacity-30">Home</a></li>
                <li><a onClick={() => scrollToSection('case-studies')} className="text-gray-200 hover:text-white cursor-pointer text-sm block opacity-30">Case Studies</a></li>
                <li><a onClick={() => scrollToSection('testimonials')} className="text-gray-200 hover:text-white cursor-pointer text-sm block opacity-30">Testimonials</a></li>
                <li><a onClick={() => scrollToSection('recent-work')} className="text-gray-200 hover:text-white cursor-pointer text-sm block opacity-30">Recent Work</a></li>
                <li><a onClick={() => scrollToSection('contact')} className="text-gray-200 hover:text-white cursor-pointer text-sm block opacity-30">Get In Touch</a></li>
              </ul>
              <div className="flex gap-5 mt-4">
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white opacity-30"><FaLinkedinIn size={18} /></a>
                <a href="https://www.behance.net" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white opacity-30"><FaBehance size={21} /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white opacity-30"><FaTwitter size={17} /></a>
              </div>
            </div>
          )}
      </nav>
    </header>


    {/* Hero Section */}
      <section id="home" className="bg-black text-white min-h-screen flex items-center pt-20 px-4 sm:px-6 pb-16 overflow-x-hidden">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-8 lg:gap-12">
            <div className="flex-1 text-center md:text-left w-full mt-20 ">
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-6 leading-tight ml-0 md:ml-40 font-['Raleway'] font-extrabold">
                Your Name Here
              </h1>
              <p className="text-[14px] sm:text-base md:text-lg text-[#9C9C9C] mb-8 max-w-xl mx-auto md:mx-0 md:ml-40 font-['IBM_Plex_Mono'] font-normal transition-all">
                Intro text: Lorem ipsum dolor sit amet, consectetur<br/> adipiscing elit, sed do eiusmod tempor incididunt ut <br/>labore et dolore magna aliqua.
              </p>

              <button className="bg-lime-600 hover:bg-lime-700 text-white font-semibold py-3 sm:py-4 px-8 sm:px-10 rounded-lg text-sm sm:text-base transition-colors inline-flex items-center gap-5 md:ml-40 font-['IBM_Plex_Mono']"
              onClick={() => scrollToSection('case-studies')}>
                Let's get started
                <svg 
                      width="6" 
                      height="10" 
                      viewBox="0 0 6 10" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg">
                      <path d="M5.63335 4.37364L1.51379 0.259206C1.16776 -0.086402 0.605566 -0.086402 0.259528 0.259206C-0.0865095 0.604814 -0.0865095 1.16631 0.259528 1.51191L3.75196 5L0.259528 8.4881C-0.0865095 8.8337 -0.0865095 9.3952 0.259528 9.7408C0.432545 9.91361 0.65957 10 0.886652 10C1.11373 10 1.34078 9.9136 1.51378 9.7408L5.63333 5.62637C5.97937 5.28076 5.97937 4.71927 5.63333 4.37366L5.63335 4.37364Z" 
                      fill="white"/>
                </svg>

              </button>
              
              {/* Client Logos */}
              <div className="mt-16 sm:mt-20 md:mt-30">
                <p className="text text-white-500 md:ml-40 font-['IBM_Plex_Mono'] hover:text-gray-300 cursor-pointer">
                  Worked with
                </p>

                {/* Company logo */}
                <div className="flex flex-row items-center gap-4 sm:gap-4 overflow-x-auto md:ml-40 mt-16 md:mt-5 pb-2">

                    {/* clickup */}
                    <div className="w-50 sm:w-40 md:w-44 lg:w-48 h-15 sm:h-15 border border-[#1B1B1B] rounded-xl px-4 sm:px-5 py-3 sm:py-4 bg-black flex items-center justify-center gap-2 flex-shrink-0">
                    <svg width="83" height="20" viewBox="0 0 83 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g opacity="0.3" clipPath="url(#clip0_1_3778)">
                          <path fillRule="evenodd" clipRule="evenodd" d="M0.23062 14.7542L3.16472 12.5065C4.72303 14.5407 6.37782 15.478 8.2217 15.4779C10.0554 15.4778 11.6646 14.551 13.1528 12.5327L16.1276 14.7262C13.9819 17.6362 11.3122 19.1738 8.22195 19.174C5.14198 19.1742 2.44732 17.6478 0.23062 14.7542Z" fill="white"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M8.21168 4.9856L2.98949 9.4861L0.576614 6.68629L8.22173 0.0976924L15.8083 6.6904L13.3839 9.48027L8.21168 4.9856Z" fill="white"/>
                          <path d="M36.158 3.895L33.2012 3.8952L33.202 16.2155L36.1589 16.2153L36.158 3.895Z" fill="white"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M27.2257 16.2702C25.4826 16.2703 24.03 15.7055 22.8517 14.5758C21.6735 13.43 21.0923 11.9613 21.0922 10.1698C21.0921 8.3622 21.6892 6.87732 22.8673 5.71521C24.0615 4.53693 25.514 3.95582 27.241 3.9557C29.3713 3.95556 31.2598 4.87538 32.3573 6.31174L30.4368 8.32931C29.5168 7.34485 28.5162 6.8446 27.4348 6.84468C26.5149 6.84474 25.7564 7.15143 25.1269 7.78092C24.5137 8.41041 24.2071 9.20127 24.2072 10.1535C24.2072 11.0734 24.5139 11.8481 25.1273 12.4775C25.7568 13.0908 26.5153 13.3974 27.4192 13.3973C28.5973 13.3972 29.6302 12.8807 30.4855 11.8639L32.4871 13.7843C31.9384 14.5106 31.1958 15.1078 30.2759 15.576C29.3562 16.0441 28.3393 16.2701 27.2257 16.2702Z" fill="white"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M40.592 4.88028C40.592 5.76486 39.8753 6.48198 38.9906 6.48204C38.106 6.4821 37.3888 5.76507 37.3888 4.88049C37.3887 3.99594 38.1058 3.27882 38.9904 3.27876C39.875 3.2787 40.5919 3.99573 40.592 4.88028ZM40.4689 7.22113L37.5121 7.22133L37.5127 16.2151L40.4695 16.2149L40.4689 7.22113Z" fill="white"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M46.1847 16.285C44.7806 16.2851 43.6507 15.8495 42.7632 14.978C41.8915 14.1065 41.4555 12.9929 41.4554 11.621C41.4553 10.2492 41.8912 9.13551 42.7786 8.26394C43.6664 7.39235 44.8122 6.9565 46.2325 6.95641C48.0887 6.95628 49.7186 7.85997 50.4773 9.55458L48.2017 10.7491C47.7498 9.99054 47.1205 9.60322 46.2973 9.60327C45.7002 9.60331 45.2158 9.79703 44.8286 10.1844C44.4573 10.5718 44.2638 11.056 44.2638 11.6209C44.2639 12.799 45.1193 13.6705 46.2654 13.6704C47.0883 13.6704 47.8468 13.2184 48.1697 12.5244L50.4454 13.88C49.6707 15.3649 48.0731 16.2849 46.1847 16.285Z" fill="white"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M54.1443 3.89378L51.1875 3.89398L51.1883 16.2142L54.1451 16.214L54.1449 13.0776L54.4913 12.7545L57.1944 16.2138L60.6341 16.2136L56.481 10.8988L60.4257 7.2198L56.8126 7.22004L54.1447 9.70845L54.1443 3.89378Z" fill="white"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M61.1685 11.558L61.168 3.89331L64.2483 3.8931L64.2488 11.3861C64.2489 12.7257 65.0295 13.3713 66.1585 13.3712C67.2709 13.3711 68.068 12.6932 68.0679 11.3859L68.0674 3.89285L71.1474 3.89264L71.1479 11.5573C71.1481 15.0757 68.6781 16.3993 66.1587 16.3995C63.6555 16.3997 61.1687 15.0764 61.1685 11.558Z" fill="white"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M77.8004 16.4589C80.1819 16.4587 82.1124 14.3625 82.1123 11.7769C82.1121 9.19123 80.1812 7.0953 77.7998 7.09546C76.8291 7.09553 75.9334 7.44385 75.2126 8.03158L75.2125 7.21885L72.3789 7.21904L72.3798 19.9089L75.2134 19.9087L75.2131 15.5231C75.934 16.1107 76.8297 16.4589 77.8004 16.4589ZM75.2128 11.7821L75.2128 11.7725C75.2154 10.618 76.1243 9.68282 77.2455 9.68274C78.3684 9.68267 79.2786 10.6203 79.2786 11.777C79.2787 12.9338 78.3686 13.8715 77.2457 13.8716C76.1246 13.8717 75.2155 12.9366 75.2128 11.7821Z" fill="white"/>
                        </g>
                          <defs>
                            <clipPath id="clip0_1_3778">
                              <rect width="82.3188" height="20" fill="white" transform="translate(0 0.0055542)"/>
                            </clipPath>
                          </defs>
                    </svg>
                    </div>

                    {/* DropBox */}
                    <div className="w-50 sm:w-40 md:w-44 lg:w-48 h-15 sm:h-15 border border-[#1B1B1B] rounded-xl px-4 sm:px-5 py-3 sm:py-4 bg-black flex items-center justify-center gap-2 flex-shrink-0">
                    <svg width="160" height="60" viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="0.5" y="0.5" width="159" height="59" rx="5.5" stroke="#1B1B1B"/>
                          <g opacity="0.3" clipPath="url(#clip0_1_3788)">
                          <path d="M59.6152 23.6764L64.1922 23.6761C68.1118 23.6758 70.5901 26.2044 70.5904 30.1492C70.5906 34.094 68.1253 36.6229 64.1931 36.6232L59.6161 36.6235L59.6152 23.6764ZM64.0918 34.2589C66.5573 34.2587 67.9101 32.6781 67.9099 30.162C67.9098 27.6333 66.5568 26.0529 64.0913 26.0531L62.2959 26.0532L62.2964 34.259L64.0918 34.2589Z" fill="white"/>
                          <path d="M77.5315 29.7821C77.1775 29.5672 76.7097 29.4661 76.2166 29.4661C75.3315 29.4661 74.6109 29.934 74.4213 30.7938L74.4217 36.6352L71.8171 36.6353L71.8164 27.2032L74.4337 27.203L74.4337 28.126C74.8383 27.4558 75.6095 26.988 76.5451 26.9879C76.9877 26.9879 77.3923 27.0764 77.5314 27.1522L77.5315 29.7821Z" fill="white"/>
                          <rect x="9.5" y="2.5" width="159" height="59" rx="5.5" stroke="#1B1B1B"/>
                          <path d="M82.7552 36.8496C80.0115 36.8497 78.1275 34.8269 78.1273 31.9315C78.1271 29.0234 80.0109 26.9877 82.7545 26.9875C85.4982 26.9873 87.3696 29.0102 87.3698 31.9309C87.37 34.8263 85.4989 36.8494 82.7552 36.8496ZM82.7547 29.2128C81.4397 29.2129 80.7318 30.3508 80.7319 31.9313C80.732 33.4865 81.4528 34.637 82.7551 34.6369C84.0574 34.6368 84.778 33.4988 84.7779 31.931C84.7778 30.3506 84.057 29.2127 82.7547 29.2128Z" fill="white"/>
                          <path d="M91.1123 40.1237L88.495 40.1238L88.4942 27.202L91.1114 27.2018L91.1114 27.9857C91.5287 27.48 92.4643 26.9994 93.4757 26.9994C96.2194 26.9992 97.7748 29.2749 97.7749 31.9427C97.7751 34.5979 96.2201 36.8612 93.4764 36.8614C92.4649 36.8615 91.5293 36.3811 91.112 35.8754L91.1123 40.1237ZM91.1118 33.4731C91.428 34.1305 92.1234 34.573 92.882 34.573C94.2981 34.5729 95.1451 33.4349 95.145 31.9303C95.1449 30.413 94.2977 29.2752 92.8817 29.2753C92.0977 29.2753 91.4277 29.7432 91.1116 30.3754L91.1118 33.4731Z" fill="white"/>
                          <path d="M101.542 36.6333L98.8994 36.6335L98.8984 22.9151L101.541 22.9149L101.541 27.985C101.959 27.4793 102.894 26.9987 103.906 26.9987C106.649 26.9985 108.192 29.2363 108.192 31.9421C108.192 34.6478 106.65 36.8606 103.906 36.8607C102.895 36.8608 101.959 36.3804 101.542 35.8747L101.542 36.6333ZM101.542 33.4724C101.833 34.1298 102.528 34.5723 103.312 34.5723C104.728 34.5722 105.575 33.4342 105.575 31.9296C105.575 30.4124 104.728 29.2745 103.312 29.2746C102.553 29.2746 101.832 29.7425 101.541 30.3747L101.542 33.4724Z" fill="white"/>
                          <path d="M113.757 36.8727C111.013 36.8729 109.129 34.8501 109.129 31.9547C109.129 29.0466 111.013 27.0109 113.756 27.0107C116.5 27.0105 118.372 29.0334 118.372 31.954C118.372 34.8494 116.488 36.8726 113.757 36.8727ZM113.757 29.236C112.442 29.2361 111.734 30.374 111.734 31.9545C111.734 33.5097 112.455 34.6602 113.757 34.6601C115.059 34.66 115.78 33.522 115.78 31.9542C115.78 30.3738 115.059 29.2359 113.757 29.236Z" fill="white"/>
                          <path d="M124.25 31.764L127.689 36.6442L124.794 36.6444L122.771 33.6859L120.723 36.6447L117.979 36.6449L121.38 31.8274L118.181 27.2127L121.076 27.2125L122.897 29.8928L124.743 27.2123L127.487 27.2121L124.25 31.764Z" fill="white"/>
                          <path d="M39.9399 19.2398L33.1253 23.6276L37.8416 27.433L44.6942 23.1969L39.9399 19.2398Z" fill="white"/>
                          <path d="M33.1272 31.1506L39.9424 35.626L44.6962 31.6682L37.843 27.433L33.1272 31.1506Z" fill="white"/>
                          <path d="M44.6956 31.6682L49.4499 35.6253L56.2392 31.1996L51.5355 27.4321L44.6956 31.6682Z" fill="white"/>
                          <path d="M56.2393 23.664L49.4493 19.2391L44.6956 23.1969L51.5361 27.4321L56.2393 23.664Z" fill="white"/>
                          <path d="M44.7075 32.5153L39.9411 36.4731L37.8928 35.1456L37.8929 36.6376L44.7081 40.721L51.5101 36.6367L51.51 35.1447L49.4745 36.4724L44.7075 32.5153Z" fill="white"/>
                          </g>
                              <defs>
                              <clipPath id="clip0_1_3788">
                              <rect width="94.8276" height="22" fill="white" transform="translate(33 19)"/>
                              </clipPath>
                              </defs>
                    </svg>
                  </div>
                  
                  {/* paychex */}
                  <div className="w-50 sm:w-40 md:w-44 lg:w-48 h-15 sm:h-15 border border-[#1B1B1B] rounded-xl px-4 sm:px-5 py-3 sm:py-4 bg-black flex items-center justify-center gap-2 flex-shrink-0">
                       <svg width="88" height="14" viewBox="0 0 88 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g opacity="0.3">
                              <path d="M6.1296 3.83635L7.52264 3.83625C8.39329 3.83619 9.29877 4.01026 9.29884 5.02022C9.2989 5.89087 8.74173 6.51777 7.10491 6.51788L5.57256 6.51798L6.1296 3.83635ZM0.000890672 13.6925L4.0407 13.6922L4.87626 9.68719L7.62751 9.68701C11.1101 9.68677 13.3736 7.38811 13.3735 4.70651C13.3733 1.78113 11.806 0.423021 9.36819 0.423184L2.78608 0.423626L0.000890672 13.6925Z" fill="white"/>
                              <path d="M18.353 4.98476L18.8408 8.95488L16.2985 8.95505L18.353 4.98476ZM9.61222 13.6918L13.7913 13.6916L14.8012 11.8109L19.1196 11.8106L19.3287 13.6912L23.3337 13.6909L21.3129 0.422356L17.273 0.422627L9.61222 13.6918Z" fill="white"/>
                              <path d="M25.0399 8.81515L22.1836 0.422287L26.2931 0.422011L27.5471 5.36721L30.7856 0.42171L35.5916 0.421387L29.1145 8.78005L28.1049 13.6906L24.0303 13.6909L25.0399 8.81515Z" fill="white"/>
                              <path d="M45.3446 8.63963C45.1009 9.99786 44.0564 14.0029 38.519 14.0033C34.6534 14.0035 32.8074 11.4962 32.8072 7.94396C32.8069 3.66036 35.4882 0.0731081 40.0156 0.0728042C42.9758 0.0726055 45.6227 1.36099 45.6926 5.33114L41.8269 5.3314C41.8617 4.07767 41.2696 3.38119 40.0158 3.38127C37.7522 3.38142 36.9165 5.99343 36.9166 7.87403C36.9167 8.98846 37.1954 10.6601 39.076 10.66C40.3646 10.6599 41.0959 9.78918 41.3396 8.60508L45.3446 8.63963Z" fill="white"/>
                              <path d="M47.7122 0.420577L51.8217 0.420301L50.8468 5.01739L54.5732 5.01714L55.548 0.420051L59.6575 0.419775L56.8723 13.6887L52.7977 13.6889L53.8769 8.43014L50.1505 8.43039L49.0365 13.6892L44.9618 13.6895L47.7122 0.420577Z" fill="white"/>
                              <path d="M60.7353 0.41972L71.7055 0.418983L71.0092 3.83197L64.1136 3.83244L63.7655 5.46928L70.1735 5.46885L69.512 8.63806L63.104 8.63849L62.7559 10.2753L69.7907 10.2749L69.0944 13.6879L57.9501 13.6886L60.7353 0.41972Z" fill="white"/>
                              <path d="M74.5285 6.6526L71.4634 0.418957L75.9212 0.418658L77.2099 3.86634L79.8565 0.418394L84.6973 0.418069L79.1604 6.65229L82.3997 13.6869L77.8026 13.6872L76.3397 9.99577L73.2404 13.6875L68.2255 13.6879L74.5285 6.6526Z" fill="white"/>
                              <path d="M85.2191 1.01011C85.2191 0.522546 85.5673 0.139437 86.0549 0.139404C86.5076 0.139374 86.8907 0.522434 86.8908 1.01C86.8908 1.49756 86.5426 1.88067 86.055 1.8807C85.6023 1.88073 85.2192 1.49767 85.2191 1.01011ZM85.045 1.01012C85.045 1.60216 85.4978 2.02004 86.055 2.02001C86.6122 2.01997 87.0649 1.60203 87.0649 1.00999C87.0649 0.45277 86.6121 6.28217e-05 86.0549 0.000100225C85.4977 0.000137629 85.045 0.452906 85.045 1.01012ZM85.6719 1.60212L85.846 1.60211L85.846 1.11455L86.0201 1.11453L86.3336 1.6369L86.5425 1.63689L86.1943 1.11452C86.3684 1.11451 86.5077 1.01002 86.5077 0.801067C86.5076 0.557285 86.3683 0.452817 86.0897 0.452835L85.6718 0.452864L85.6719 1.60212ZM85.846 0.592156L86.0897 0.592139C86.229 0.59213 86.3335 0.626949 86.3335 0.766253C86.3335 0.940383 86.1942 0.975218 86.0201 0.97523L85.846 0.975241L85.846 0.592156Z" fill="white"/>
                            </g>
                       </svg>
                  </div>
                  
                  {/* elastic */}
                  <div className="w-50 sm:w-40 md:w-44 lg:w-48 h-15 sm:h-15 border border-[#1B1B1B] rounded-xl px-4 sm:px-5 py-3 sm:py-4 bg-black flex items-center justify-center gap-2 flex-shrink-0">
                   <svg width="160" height="60" viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.5" y="0.5" width="159" height="59" rx="5.5" stroke="#1B1B1B"/>
                        <g opacity="0.3" clipPath="url(#clip0_1_3818)">
                        <path d="M67.0091 30.6153C67.0117 29.4788 66.6629 28.3693 66.0102 27.4388C65.3577 26.5083 64.4333 25.8023 63.3639 25.4176C63.4612 24.9216 63.5102 24.4173 63.5103 23.9118C63.5112 22.2386 62.9813 20.6083 61.9972 19.2551C61.013 17.902 59.6252 16.8958 58.033 16.3812C56.4411 15.8666 54.7267 15.8702 53.1368 16.3913C51.5468 16.9124 50.163 17.9242 49.1844 19.2814C48.4623 18.7219 47.5776 18.4129 46.6642 18.4014C45.7507 18.3898 44.8584 18.6763 44.1224 19.2173C43.3864 19.7584 42.8468 20.5246 42.5852 21.3998C42.3237 22.2751 42.3546 23.2117 42.6731 24.0678C41.6012 24.4586 40.6747 25.1683 40.0182 26.1014C39.3617 27.0345 39.0067 28.1463 39.0009 29.2872C38.998 30.4276 39.3487 31.5409 40.0047 32.4737C40.6608 33.4066 41.5898 34.1132 42.664 34.4962C42.569 34.9921 42.5205 35.4956 42.5193 36.0004C42.5178 37.6716 43.0471 39.3001 44.0309 40.6512C45.0146 42.0022 46.4021 43.0058 47.9931 43.5175C49.5841 44.0291 51.2964 44.0223 52.8833 43.4978C54.4701 42.9736 55.8494 41.9588 56.8223 40.5999C57.5424 41.1608 58.4256 41.4715 59.3382 41.4852C60.2508 41.4988 61.1429 41.2143 61.8791 40.6751C62.6156 40.1357 63.156 39.3711 63.4183 38.497C63.6808 37.6228 63.6512 36.6871 63.3337 35.8313C64.4061 35.4412 65.3333 34.7317 65.9901 33.7985C66.6471 32.8654 67.002 31.7532 67.0075 30.612" fill="white"/>
                        <path d="M50.0117 28.0148L56.141 30.8128L62.3266 25.3947C62.4156 24.9477 62.4599 24.4928 62.4584 24.037C62.458 22.5613 61.9853 21.1245 61.1094 19.9368C60.2337 18.7491 59.0008 17.8728 57.591 17.4363C56.1814 16.9997 54.6691 17.0258 53.2753 17.5107C51.8815 17.9955 50.6795 18.9137 49.8451 20.1309L48.815 25.4607L50.0117 28.0148Z" fill="black"/>
                        <path d="M43.6687 34.5057C43.5784 34.9597 43.5331 35.4216 43.5337 35.8845C43.5338 37.3664 44.0089 38.8092 44.8893 40.0011C45.7697 41.1932 47.009 42.0715 48.4253 42.5073C49.8415 42.9432 51.3603 42.9136 52.7585 42.4229C54.1568 41.9323 55.3609 41.0063 56.1941 39.7809L57.2145 34.4625L55.8517 31.8579L49.6997 29.0551L43.6687 34.5057Z" fill="black"/>
                        <path d="M43.6305 23.8999L47.8306 24.891L48.75 20.1147C48.1787 19.6816 47.4825 19.4451 46.7656 19.4408C46.0487 19.4365 45.3497 19.6645 44.7732 20.0907C44.1968 20.517 43.7739 21.1184 43.5679 21.8051C43.3619 22.4918 43.3838 23.2268 43.6305 23.8999Z" fill="black"/>
                        <path d="M43.2666 24.8994C42.345 25.2105 41.5434 25.8009 40.973 26.5887C40.4027 27.3765 40.092 28.3225 40.0843 29.295C40.0837 30.2349 40.3692 31.1528 40.9028 31.9265C41.4365 32.7003 42.193 33.2933 43.0718 33.6267L48.9645 28.2998L47.8817 25.9882L43.2666 24.8994Z" fill="black"/>
                        <path d="M57.2718 39.7808C57.8423 40.2117 58.5367 40.4467 59.2515 40.4504C59.9664 40.4541 60.6633 40.2267 61.238 39.8017C61.813 39.3768 62.2349 38.7772 62.4411 38.0927C62.6472 37.4083 62.6263 36.6754 62.3815 36.0037L58.1847 35.0273L57.2718 39.7808Z" fill="black"/>
                        <path d="M58.1248 33.9219L62.7448 35.0009C63.6669 34.6907 64.4691 34.1006 65.0396 33.3125C65.6101 32.5245 65.9203 31.5782 65.9271 30.6054C65.9262 29.6674 65.6401 28.7519 65.1069 27.9803C64.5736 27.2087 63.8184 26.6175 62.9412 26.2851L56.8988 31.5762L58.1248 33.9219Z" fill="black"/>
                        <path d="M78.1617 35.5973L78.7217 35.5403L78.7609 36.6798C77.5147 36.8681 76.2573 36.9716 74.9972 36.9894C73.6081 36.9895 72.6236 36.5875 72.0441 35.7833C71.4645 34.9792 71.1751 33.7278 71.1761 32.0294C71.1759 28.6466 72.5204 26.9546 75.2097 26.9533C76.5121 26.9533 77.4835 27.3168 78.1238 28.0438C78.7642 28.7709 79.0855 29.9105 79.0877 31.4624L79.0113 32.5629L72.6429 32.5633C72.643 33.6312 72.8363 34.4223 73.2226 34.9367C73.6091 35.4511 74.2808 35.7083 75.238 35.7082C76.1975 35.7114 77.172 35.6744 78.1617 35.5973ZM77.6405 31.4104C77.6404 30.2264 77.451 29.3902 77.0722 28.9018C76.6933 28.4135 76.0759 28.1688 75.2196 28.1678C74.3633 28.1678 73.7198 28.4251 73.2889 28.9395C72.8582 29.454 72.6362 30.2777 72.6233 31.4107L77.6405 31.4104Z" fill="white"/>
                        <path d="M81.1063 36.9125L81.1055 24.2148L82.5527 24.2147L82.5535 36.9124L81.1063 36.9125Z" fill="white"/>
                        <path d="M91.6683 30.0583L91.6686 34.9257C91.6686 35.4141 92.87 35.388 92.87 35.388L92.7968 36.6675C91.7794 36.6676 90.9378 36.7523 90.4331 36.2623C89.3403 36.7478 88.1565 36.9949 86.9608 36.987C86.0741 36.987 85.3985 36.7359 84.934 36.2334C84.4695 35.7309 84.2377 35.0088 84.2388 34.0667C84.2387 33.1269 84.4768 32.435 84.9533 31.9911C85.4297 31.5472 86.1758 31.2758 87.1916 31.177L90.2211 30.8886L90.2211 30.0584C90.221 29.4072 90.0798 28.9373 89.7977 28.6486C89.643 28.5035 89.4607 28.3912 89.2614 28.3185C89.0622 28.2458 88.8504 28.2141 88.6386 28.2255L84.8358 28.2257L84.8357 26.9511L88.5425 26.9508C89.6364 26.9507 90.4309 27.2019 90.9258 27.7044C91.4207 28.2068 91.6682 28.9915 91.6683 30.0583ZM85.7218 33.995C85.7219 35.1789 86.2103 35.771 87.187 35.7709C88.0682 35.7699 88.9429 35.6196 89.7737 35.3263L90.2165 35.1716L90.2163 31.9875L87.3658 32.2579C86.7863 32.31 86.368 32.4772 86.1108 32.7594C85.8536 33.0415 85.7239 33.4534 85.7218 33.995Z" fill="white"/>
                        <path d="M97.3188 28.2444C95.9155 28.2445 95.2139 28.7329 95.214 29.7097C95.214 30.1612 95.3768 30.4797 95.7024 30.6652C96.028 30.8508 96.7612 31.0439 97.9018 31.2446C99.0478 31.4453 99.8585 31.7253 100.334 32.0845C100.809 32.4437 101.048 33.1186 101.049 34.1095C101.049 35.1014 100.73 35.8286 100.093 36.291C99.4563 36.7534 98.5268 36.9851 97.3047 36.9863C96.507 36.9863 93.8438 36.6902 93.8438 36.6902L93.9218 35.4367C95.4521 35.5832 96.5574 35.6922 97.3046 35.6921C98.0518 35.6921 98.62 35.5732 99.0123 35.3355C99.4046 35.0978 99.5999 34.6989 99.5999 34.1389C99.5998 33.5789 99.437 33.1996 99.0984 32.9994C98.7598 32.7992 98.0305 32.6104 96.8991 32.4298C95.7677 32.2492 94.9618 31.9855 94.4864 31.6388C94.0111 31.2921 93.7717 30.6475 93.7717 29.7082C93.7716 28.7689 94.0971 28.0802 94.7662 27.6244C95.4352 27.1685 96.2557 26.9487 97.2454 26.9486C98.0301 26.9486 100.754 27.1486 100.754 27.1486L100.754 28.4102C99.3162 28.3469 98.1409 28.2444 97.3188 28.2444Z" fill="white"/>
                        <path d="M108.025 28.3967L104.956 28.3969L104.957 33.0104C104.957 34.1162 105.037 34.8429 105.198 35.1902C105.36 35.5385 105.741 35.7111 106.345 35.711L108.063 35.5953L108.16 36.7918C107.51 36.9122 106.852 36.9833 106.191 37.0052C105.188 37.0053 104.493 36.7606 104.107 36.2712C103.721 35.7817 103.528 34.8489 103.529 33.4728L103.529 28.397L102.164 28.3971L102.164 27.1436L103.535 27.1435L103.535 24.1905L104.962 24.1904L104.963 27.1434L108.025 27.1432L108.025 28.3967Z" fill="white"/>
                        <path d="M110.035 25.9108L110.035 24.2308L111.482 24.2307L111.482 25.9107L110.035 25.9108ZM110.036 36.9105L110.035 27.1431L111.483 27.143L111.483 36.9104L110.036 36.9105Z" fill="white"/>
                        <path d="M117.751 26.9489C118.474 26.9797 119.194 27.0574 119.907 27.1815L120.369 27.2385L120.312 28.4155C119.556 28.3197 118.795 28.2621 118.033 28.2431C116.939 28.2431 116.196 28.5036 115.805 29.0246C115.413 29.5456 115.216 30.5104 115.215 31.9191C115.216 33.33 115.399 34.3109 115.766 34.8623C116.133 35.4136 116.898 35.6903 118.061 35.6924L120.34 35.5196L120.399 36.7162C119.512 36.8665 118.616 36.9569 117.716 36.9866C116.212 36.9867 115.173 36.6004 114.6 35.8277C114.027 35.055 113.741 33.7527 113.741 31.9208C113.74 30.0878 114.049 28.8012 114.667 28.061C115.284 27.3208 116.312 26.9501 117.751 26.9489Z" fill="white"/>
                        </g>
                            <defs>
                            <clipPath id="clip0_1_3818">
                            <rect width="81.3953" height="28" fill="white" transform="translate(39 16)"/>
                            </clipPath>
                            </defs>
                    </svg>
                  </div>
                   
                   {/* Stripe */}
                    <div className="w-50 sm:w-40 md:w-44 lg:w-48 h-15 sm:h-15 border border-[#1B1B1B] rounded-xl px-4 sm:px-5 py-3 sm:py-4 bg-black flex items-center justify-center gap-2 flex-shrink-0">
                    <svg width="160" height="60" viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.5" y="0.5" width="159" height="59" rx="5.5" stroke="#1B1B1B"/>
                        <g opacity="0.3">
                        <path fillRule="evenodd" clipRule="evenodd" d="M110.082 29.9132C110.082 25.6408 108.012 22.2698 104.057 22.2701C100.085 22.2703 97.6819 25.6417 97.6822 29.8807C97.6825 34.904 100.52 37.4405 104.592 37.4403C106.578 37.4401 108.08 36.9894 109.215 36.3552L109.214 33.0174C108.08 33.5849 106.778 33.9354 105.126 33.9356C103.507 33.9357 102.072 33.3683 101.888 31.3991L110.049 31.3985C110.049 31.1816 110.082 30.3137 110.082 29.9132ZM101.838 28.3283C101.837 26.4425 102.989 25.658 104.04 25.6579C105.058 25.6579 106.143 26.4422 106.143 28.328L101.838 28.3283Z" fill="white"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M91.2396 22.2709C89.6041 22.271 88.5528 23.0388 87.9687 23.5728L87.7517 22.5381L84.0801 22.5384L84.0814 41.9977L88.2536 41.1129L88.2699 36.3899C88.8708 36.8238 89.7553 37.4412 91.224 37.4411C94.2113 37.4409 96.9314 35.0375 96.931 29.7471C96.914 24.9073 94.1602 22.2707 91.2396 22.2709ZM90.2391 33.7696C89.2544 33.7697 88.6703 33.4193 88.2697 32.9854L88.2526 26.7938C88.6865 26.3098 89.2873 25.976 90.2385 25.9759C91.7572 25.9758 92.8087 27.678 92.8089 29.8642C92.809 32.1005 91.7744 33.7695 90.2391 33.7696Z" fill="white"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M78.3382 21.2872L82.527 20.3857L82.5268 16.9978L78.3379 17.8826L78.3382 21.2872Z" fill="white"/>
                        <path d="M82.5268 22.5553L78.3379 22.5555L78.3389 37.1583L82.5278 37.1581L82.5268 22.5553Z" fill="white"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M73.8485 23.7908L73.5814 22.5558L69.9766 22.5561L69.9776 37.1589L74.1498 37.1586L74.1491 27.262C75.1337 25.9769 76.8026 26.2105 77.32 26.394L77.3197 22.5556C76.7856 22.3553 74.833 21.9883 73.8485 23.7908Z" fill="white"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M65.5048 18.9348L61.4328 19.8029L61.417 33.1708C61.4171 35.6407 63.2697 37.4597 65.7397 37.4595C67.1082 37.4594 68.1095 37.209 68.6602 36.9086L68.66 33.5207C68.126 33.7377 65.4892 34.5056 65.489 32.0356L65.4886 26.1111L68.6595 26.1109L68.6592 22.5561L65.4884 22.5563L65.5048 18.9348Z" fill="white"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M54.2226 26.7961C54.2226 26.1452 54.7566 25.8949 55.6411 25.8948C56.9095 25.8947 58.5116 26.2785 59.78 26.9626L59.7798 23.0407C58.3945 22.4901 57.026 22.2732 55.6409 22.2733C52.253 22.2735 50.0001 24.0427 50.0003 26.9966C50.0006 31.6028 56.3424 30.868 56.3425 32.854C56.3426 33.6217 55.675 33.8721 54.7404 33.8722C53.3553 33.8723 51.5862 33.305 50.1843 32.5374L50.1845 36.5093C51.7366 37.1768 53.3054 37.4604 54.7407 37.4603C58.212 37.46 60.5984 35.7409 60.5982 32.7536C60.5811 27.7803 54.2227 28.6653 54.2226 26.7961Z" fill="white"/>
                        </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>  
        <div className="flex-shrink-0 relative lg:left-[-100px] xl:left-[-400px] md:top-0 lg:top-[-48px] flex justify-center md:justify-start"> 
           <img 
           src={Profile} 
           alt="Profile"
           className="w-50 h-50 md:w-56 md:h-56 lg:w-[310px] lg:h-[310px] rounded-full object-cover" /> 
        </div>
      </div>
    </div>
  </section>


  {/* Case Studies */}
  <section id="case-studies" className="py-20 px-6 bg-white">
     <div className="max-w-[900px] mx-auto">
        {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Raleway']">Case Studies</h2>
            <p className="text-[#9C9C9C] max-w-2xl mx-auto text-sm md:text-base font-['IBM_Plex_Mono'] font-normal text-[14px] leading-relaxed opacity-100">
              Solving user &amp; business problems since last 15+ years. <br />
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do <br />
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

        {/* Cards */}
        <div className="space-y-24">
          {casestudycards.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row ${
                idx % 2 === 1 ? "md:flex-row-reverse" : ""
              } items-center justify-between gap-10`}
            >
              {/* Text Block */}
              <div className="flex-1 max-w-[445px]">
                <span
                  className={`inline-block ${item.bgColor} ${item.textColor} text-xs font-semibold px-3 py-1 rounded-full mb-4 font-['IBM_Plex_Mono']`}
                >
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold mb-4 font-['Raleway']">{item.title}</h3>

                <p className="text-[#9C9C9C] mb-6 text-sm md:text-base leading-[26px] font-['IBM_Plex_Mono'] max-w-[445px]">
                  Lorem ipsum dolor sit amet,consectetur <br />
                  adipiscing, sed do eiusmod tempor incididunt <br />
                  ut labore et dolore aliqua. sed do eiusmod<br />
                  tempor incididunt labore dolore magna.
                </p>
              <button
                className={`${item.buttonBg} ${item.buttonHover} 
                text-white font-semibold text-sm font-['IBM_Plex_Mono'] 
                flex items-center justify-center gap-[10px] 
                py-[10px] px-[24px] rounded-[4px] transition-colors shadow-md`}
                onClick={() => Swal.fire({
                title: item.title,
                text: "Detailed description of the project...",
                icon: "info",
                confirmButtonColor: "#84cc16"
                })}
              >
              View case study
              <svg
                width="6"
                height="10"
                viewBox="0 0 6 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.63335 4.37364L1.51379 0.259206C1.16776 -0.086402 0.605566 -0.086402 0.259528 0.259206C-0.0865095 0.604814 -0.0865095 1.16631 0.259528 1.51191L3.75196 5L0.259528 8.4881C-0.0865095 8.8337 -0.0865095 9.3952 0.259528 9.7408C0.432545 9.91361 0.65957 10 0.886652 10C1.11373 10 1.34078 9.9136 1.51378 9.7408L5.63333 5.62637C5.97937 5.28076 5.97937 4.71927 5.63333 4.37366L5.63335 4.37364Z"
                  fill="white"
                />
              </svg>
            </button>
              </div>

              {/* Image Block */}
              <div className="flex-1 max-w-[445px] h-[300px]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* Testimonials Section */}
    <section id="testimonials" className="py-20 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Raleway']">Testimonials</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base font-['IBM_Plex_Mono']">
             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do<br />
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Client.map((item, idx) => (
          <div key={idx} className="p-8 rounded-lg relative" style={{
            background: 'linear-gradient(to right, rgba(72, 72, 72, 0.3), transparent)',
            border: '1px solid',
            borderImageSource: 'linear-gradient(to right, #484848, rgba(27, 27, 27, 0))',
            borderImageSlice: 1
          }}>
          {/* Quotation Marks - on each div top */}
          <svg 
            width="19" 
            height="21" 
            viewBox="0 0 19 21" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            className="absolute -top-2 left-6"
           >
            <path d="M5.99961 -1.90735e-06L4.29961 10.6H6.69961V20.9H-0.000390321V10.6L2.49961 -1.90735e-06H5.99961ZM18.0996 -1.90735e-06L16.3996 10.6H18.7996V20.9H12.0996V10.6L14.5996 -1.90735e-06H18.0996Z" fill="white"/>
          </svg>

          <p className="text-gray-300 mb-6 text-sm leading-relaxed font-['IBM_Plex_Mono'] mt-4">
            Lorem ipsum dolor sit amet, consectetur<br />
            adipiscing elit, sed do eiusmod tempor<br />
            incididunt ut labore et dolore magna aliqua.
          </p>
          
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-['Raleway'] font-bold text-[18px] leading-[100%] tracking-normal align-bottom">Client name</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>


  {/* Recent Work Section */}
    <section id="recent-work" className="py-20 px-6 bg-white relative">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-['Raleway']">Recent Work</h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-sm leading-relaxed font-['IBM_Plex_Mono']">
            Solving user & business problems since last 15+ years.<br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do<br />
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

      {/* Work Grid */}
      <div className="relative flex flex-col items-center">
        {/* Work Cards Container */}
        <div className="flex flex-col md:flex-row gap-8 max-w-5xl justify-center">
          {RecentWork.slice(0, 2).map((item, idx) => (
            <div
              key={idx}
              className={`flex-1 transition-all duration-300 ${
                activeCard === idx
                  ? "scale-105 shadow-2xl"
                  : "hover:scale-105"
              }`}
            >
            {/* Image */}
              <div className="mb-6">
                <img
                  src={item.image}
                  alt="Recent work"
                  className="w-full h-72 object-cover rounded-lg shadow-lg"
                />
              </div>
            {/* Title */}
            <h3 className="text-2xl font-bold mb-3 font-['Raleway']">Work name here</h3>
            {/* Description */}
            {idx === 0 ? (
              <p className="text-gray-400 mb-6 text-sm leading-relaxed font-['IBM_Plex_Mono']">
                Labore et dolore magna aliqua. sed do eiusmod<br />
                tempor incididunt ut labore et dolore magna.
              </p>
            ) : (
              <p className="text-gray-400 mb-6 text-sm leading-relaxed font-['IBM_Plex_Mono']">
                Rempor incididunt ut labore et dolore magna<br />
                aliqua. sed do eiusmod tempor incididunt u
              </p>
            )}

            {/* Button */}
            <button
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded text-sm transition-colors shadow-md inline-flex items-center gap-2 font-['IBM_Plex_Mono']"
              onClick={() =>
                Swal.fire({
                  title: "Recent Work",
                  text: "More info about this project here.",
                  icon: "info",
                  confirmButtonColor: "#16a34a",
                })
              }
            >
              Know more
              <svg
                width="6"
                height="10"
                viewBox="0 0 6 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.63335 4.37364L1.51379 0.259206C1.16776 -0.086402 0.605566 -0.086402 0.259528 0.259206C-0.0865095 0.604814 -0.0865095 1.16631 0.259528 1.51191L3.75196 5L0.259528 8.4881C-0.0865095 8.8337 -0.0865095 9.3952 0.259528 9.7408C0.432545 9.91361 0.65957 10 0.886652 10C1.11373 10 1.34078 9.9136 1.51378 9.7408L5.63333 5.62637C5.97937 5.28076 5.97937 4.71927 5.63333 4.37366L5.63335 4.37364Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
      {/* Arrow button */}
      <div className="flex items-center justify-center gap-4 mt-8 md:mt-0 w-full">
        {/* Left Arrow */}
        <button
          onClick={handlePrevCard}
          className="w-10 h-10 flex items-center justify-center border-2 border-gray-300 rounded-full hover:bg-gray-100 transition-colors text-gray-600 text-xl md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 md:w-10 md:h-10"
        >
          &lt;
        </button>

        {/* Right Arrow */}
        <button
          onClick={handleNextCard}
          className="w-10 h-10 flex items-center justify-center border-2 border-green-600 text-green-600 rounded-full hover:bg-green-600 hover:text-white transition-colors text-xl md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:w-10 md:h-10"
        >
          &gt;
        </button>
       </div>
     </div>

    {/* Vertical Dashed Line in Center */}
    <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-blue-300 -z-10"></div>
  </div>
</section>



{/* Contact Section */}
<section id="contact" className="py-20 px-6 bg-black text-white">
  <div className="max-w-6xl mx-auto">
    {/* Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Raleway']">Get In Touch</h2>
      <p className="text-gray-400 text-[14px] md:text-base font-['IBM_Plex_Mono']">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do<br className="hidden md:block" />
        eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
    </div>
    <div className="max-w-md mx-auto space-y-5">
      {/* Email Field */}
      <div>
        <label className="block text-white text-sm font-semibold mb-2">Email</label>
        <input 
          type="email" 
          placeholder="Please enter your email" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full px-4 py-3 bg-white border-none rounded text-gray-700 placeholder-gray-400 focus:outline-none text-sm font-['IBM_Plex_Mono']"
        />
      </div>

      {/* Mobile Field */}
      <div>
        <label className="block text-white text-sm font-semibold mb-2">Mobile</label>
        <input 
          type="tel" 
          placeholder="Enter mobile" 
          value={formData.mobile}
          onChange={(e) => setFormData({...formData, mobile: e.target.value})}
          className="w-full px-4 py-3 bg-white border-none rounded text-gray-700 placeholder-gray-400 focus:outline-none text-sm font-['IBM_Plex_Mono']"
        />
      </div>
      {/* Message Field */}
      <div>
        <label className="block text-white text-sm font-semibold mb-2">Message</label>
        <textarea 
          placeholder="Enter your message" 
          rows="6"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full px-4 py-3 bg-white border-none rounded text-gray-700 placeholder-gray-400 focus:outline-none text-sm resize-none font-['IBM_Plex_Mono']"
        ></textarea>
      </div>
      {/* Submit Button */}
      <button 
        onClick={handleSubmit}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded text-sm transition-colors flex items-center justify-center gap-2"
      >
        Submit 
        <svg 
            width="6" 
            height="10" 
            viewBox="0 0 6 10" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg">
            <path d="M5.63335 4.37364L1.51379 0.259206C1.16776 -0.086402 0.605566 -0.086402 0.259528 0.259206C-0.0865095 0.604814 -0.0865095 1.16631 0.259528 1.51191L3.75196 5L0.259528 8.4881C-0.0865095 8.8337 -0.0865095 9.3952 0.259528 9.7408C0.432545 9.91361 0.65957 10 0.886652 10C1.11373 10 1.34078 9.9136 1.51378 9.7408L5.63333 5.62637C5.97937 5.28076 5.97937 4.71927 5.63333 4.37366L5.63335 4.37364Z" 
            fill="white"/>
        </svg>
      </button>
    </div>
  </div>
</section>
{/* Footer */}
<footer className="bg-[#1B1B1B] text-center py-6 px-6">
  <p className="bg-[#1B1B1B] text-xs font-['IBM_Plex_Mono'] text-gray-200 flex items-center justify-center">Made with ❤️</p>
</footer>
    </div>
  );
}