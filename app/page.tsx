
import CTA from "@/components/home/CTA";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Partners from "@/components/home/Partners";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import Trainers from "@/components/home/Trainers";
import Testimonials from "@/components/home/Testimonials";


export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Partners />
      <FeaturedCourses />
      <Trainers />
      <Testimonials />
      <CTA />
    </>
  );
}