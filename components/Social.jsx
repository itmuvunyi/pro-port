import Link from "next/link"

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const social = [
    {icon: <FaGithub />, path: "https://github.com/itmuvunyi"},
    {icon: <FaLinkedinIn />, path: "https://www.linkedin.com/in/innocent-muvunyi-65261a34b/"},
    {icon: <FaXTwitter />, path: "https://x.com/Td_Innocent"},
]
const Social = ({containerStyles, iconStyles}) => {
  return (
  <div className={containerStyles}>
    {social.map((item, index)=>{
        return (
        <Link 
        key={index} 
        href={item.path} 
        className={iconStyles}>
        {item.icon}
        </Link>
    );
    })}
    
  </div>
  );
}

export default Social;