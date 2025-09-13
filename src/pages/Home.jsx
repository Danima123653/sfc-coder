import Banner from "../components/Banner";
import Events from "../components/Events";
import SiteMap from "../components/SiteMap";
import SummaryCards from "../components/summaryCards";

const Home = () => {
  return (
    <div>
      <Banner />
      <Events />
      <SummaryCards/>
      <SiteMap/>
    </div>
  );
};

export default Home;
