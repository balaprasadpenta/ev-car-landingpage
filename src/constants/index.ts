import user1image from "../assets/user-01.jpg";
import user2image from "../assets/user-02.jpg";
import user3image from "../assets/user-03.jpg";
import { FiTool } from "react-icons/fi";
import { BsTools } from "react-icons/bs";
import buildingservices from "../assets/buildingservices.png";
import acservices from "../assets/acservices.png";
import homeservices from "../assets/homechargingservices.png";
import dcservices from "../assets/dcchargingservices.png";

export const NavItems = [
  {
    label: "Home",
    href: "#",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Services",
    href: "#services",
  },
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "Testimonial",
    href: "#testimonial",
  },
];

export const userImages = [
  { src: user1image, alt: "user1 image" },
  { src: user2image, alt: "user2 image" },
  { src: user3image, alt: "user3 image" },
];

export const stats = [
  {
    heading: "7.5M+",
    text: "Charging Station Initiated",
  },
  {
    heading: "12k+",
    text: "Charging Station In Network",
  },
  {
    heading: "80%+",
    text: "Eco Friendly Charging Stations",
  },
  {
    heading: "123+",
    text: "Charging Stations In This Region",
  },
];

export const services = [
  {
    symbol: FiTool,
    heading1: "Warranty ",
    heading2: "Extensions",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, veritatis?",
  },
  {
    symbol: BsTools,
    heading1: "Spare Parts",
    heading2: "Management",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, veritatis?",
  },
];

export const services2 = [
  {
    src: buildingservices,
    alt: "uildingservices",
    heading: "Building Services",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, veritatis?",
  },
  {
    src: acservices,
    alt: "acservices",
    heading: "AC Charging Services",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, veritatis?",
  },
  {
    src: homeservices,
    alt: "homeservices",
    heading: "Home Charging",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, veritatis?",
  },
  {
    src: dcservices,
    alt: "dcservices",
    heading: "DC Charging Services",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, veritatis?",
  },
];

export const features = [
  {
    header: "Technology",
    heading: "Smart Technology",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam, repellendus.",
  },
  {
    header: "Connectivity",
    heading: "Smart Connectivity",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam, repellendus.",
  },
];

export const testimonials = [
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam, repellendus.",
    src: user1image,
    alt: "user1 image",
    name: "John Mark",
    designation: "Marketer",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam, repellendus.",
    src: user2image,
    alt: "user2 image",
    name: "Alpex Markus",
    designation: "SEO specialist",
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam, repellendus.",
    src: user3image,
    alt: "user3 image",
    name: "Nishi salunke",
    designation: "HR Manager",
  },
];
