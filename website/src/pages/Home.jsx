import Hero from "../components/Hero";
import Credentials from "../components/Credentials";
import FeaturedShowcase from "../components/FeaturedShowcase";
import Manifesto from "../components/Manifesto";
import InsuranceCompliance from "../components/InsuranceCompliance";
import Partners from "../components/Partners";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Credentials />
      <FeaturedShowcase />
      <InsuranceCompliance />
      <Partners />
    </>
  );
}

