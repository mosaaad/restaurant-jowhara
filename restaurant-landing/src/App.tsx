import { useEffect } from "react";
import Home from "./home";

function App() {
  useEffect(() => {
    document.documentElement.dir = "rtl";
    document.documentElement.lang = "ar";
    document.documentElement.classList.add("dark");
  }, []);

  return <Home />;
}

export default App;
