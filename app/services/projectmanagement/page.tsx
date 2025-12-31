'use client';
import { IBanner } from '@/app/interfaces/banner';
import Banner from '../../components/Banner';

export default function ProjectManagement(){

  const bannerData:IBanner={
    imageShow: false,
    formShow: false,
    title:'Procurement Management Software',
    description:"'Streamline your purchasing process with WOM Solutions' Procurement Management Software.'",
    buttons:[{ label: "Live Demo", link: "#" }],

  }

  return (
    <>
    
   

<Banner
  {...bannerData}

/>


  </>
  )
}
