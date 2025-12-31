import { StaticImageData } from "next/image";
import { ReactNode } from "react";

export interface IBanner{
    title? :string,
  description?: ReactNode|string,
  image?: StaticImageData|string,
   buttons?: {
    label: string;
    link: string;
    type?: "primary" | "secondary";
  }[];
  imageShow:boolean,
  formShow : boolean
}

export  type Particle = {
  left: string;
  top: string;
  delay: string;
  duration: string;
};
