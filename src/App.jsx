import { useState } from "react";
import "./App.css";
import Banner from "./components/Banner";
import Navbar from "./components/Navbar";
import Players from "./components/Players";

function App() {
  const [totaCoin, setTotalCoin] = useState(50000);
  return (
    <div className=" max-w-337.5 w-full mx-auto">
      <Navbar totaCoin={totaCoin}></Navbar>
      <Banner></Banner>
      <Players setTotalCoin={setTotalCoin} totaCoin={totaCoin}></Players>
    </div>
  );
}

export default App;
