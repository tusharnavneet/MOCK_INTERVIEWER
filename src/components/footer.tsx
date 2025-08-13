import React from "react";

import { Twitter,Linkedin,Github } from "lucide-react"; // Import Lucide icons
//import { Link } from "react-router-dom";
//import { Container } from "@/components/container";
//import { MainRoutes } from "@/lib/helpers";

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  hoverColor: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, icon, hoverColor }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`hover:${hoverColor}`}
    >
      {icon}
    </a>
  );
};

// interface FooterLinkProps {
//   to: string;
//   children: React.ReactNode;
// }

// const FooterLink: React.FC<FooterLinkProps> = ({ to, children }) => {
//   return (
//     <li>
//       <Link
//         to={to}
//         className="hover:underline text-gray-300 hover:text-gray-100"
//       >
//         {children}
//       </Link>
//     </li>
//   );
// };


export const Footer = () => {
  return (
    <div className="w-full bg-black text-gray-300 py-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left mb-4 md:mb-0">
          © 2025 NextGenHire. All Rights Reserved.
        </div>
        <div className="flex space-x-4">
          <SocialLink
            href="https://www.linkedin.com/in/tusharnavneet/"
            icon={<Linkedin className="w-5 h-5" />}
            hoverColor="text-blue-500"
          />
          <SocialLink
            href="https://x.com/navneettushar"
            icon={<Twitter className="w-5 h-5" />}
            hoverColor="text-blue-400"
          />
           <SocialLink
  href="https://github.com/tusharnavneet" // Your GitHub profile link
  icon={<Github className="w-5 h-5" />}
  hoverColor="text-gray-700"
/>

        </div>
      </div>
    </div>
  );
}

export default Footer