import BookingSection from "../../components/BookingSection/BookingSection";
import Copoun from "../../components/Copoun/Copoun";
import Hero from "../../components/Hero/Hero";
import Review from "../../components/Review/Review";



const Home = () => {
  return (
    <div className="my-10">
      <Hero></Hero>
      <div className="-mt-10">
        <Review></Review>
      </div>
      <Copoun></Copoun>
     <div className="">
      <BookingSection></BookingSection>
     </div>
    </div>
  );
};

export default Home;
