import Navbar from "./components/Navbar";
import FilterBar from "./components/FilterBar";
import SecondaryMenu from "./components/SecondaryMenu";
import FirstCardGrid from "./components/FirstCard/FirstCardGrid";
import AdvertisementSection from "./components/Advertisement/AdvertisementSection";
import PostCardGrid from "./components/PostCards/PostCardGrid";
import Footer from "./components/Footer";

const App = ()=> {
  return(
    <main>
      <Navbar />
      <SecondaryMenu />
      <FilterBar />
      <FirstCardGrid />
      <AdvertisementSection />
      <PostCardGrid />
      <Footer />
    </main>
  );
};

export default App;