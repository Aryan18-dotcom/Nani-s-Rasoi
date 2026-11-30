import Hero from "@/components/Hero";
import OccasionsMarquee from "@/components/OccasionsMarquee";
import Sweets from "@/components/Sweets";
import BulkOrders from "@/components/BulkOrders";
import Tiffin from "@/components/Tiffin";
import Delivery from "@/components/Delivery";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import InquiryForm from "@/components/InquiryForm";

export default function Home() {
  return (
    <>
      <Hero />
      <OccasionsMarquee />
      <Sweets />
      <BulkOrders />
      <Tiffin />
      <Delivery />
      <About />
      <Testimonials />
      <Location />
      <InquiryForm />
    </>
  );
}
