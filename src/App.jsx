import "./App.css";
import Banner from "./components/Banner";
import Navbar from "./components/Navbar";
import Players from "./components/Players";

function App() {
  return (
    <div className=" max-w-337.5 w-full mx-auto">
      <Navbar></Navbar>
      <Banner></Banner>
      <Players></Players>
    </div>
  );
}

export default App;
