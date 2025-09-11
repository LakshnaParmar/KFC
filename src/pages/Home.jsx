import Popup from "../components/Popup"
// import Navbar from "../components/Navbar"
// import Slid from "./components/Slid"
// import MenuSlider from "./components/MenuSlider"
import TopDeals from "../components/TopDeals"
import Show from "../components/Show"
import Footer from "../components/Footer"
import BestSellers from "../components/BestSellers"
// import Login from "./pages/Login"

const Home = () => {

  return (
    <div>
      {/*<Slid />
   <MenuSlider /> */}
      {/* <Navbar /> */}
      <Popup />
      <BestSellers />
      <TopDeals />
      <Show />
      <Footer />
      {/* <Login /> */}
    </div>
  )
}

export default Home
