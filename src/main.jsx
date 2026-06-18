import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Productss from "./Compnents/Productss";
import CusNavbar from "./Compnents/Navbar";
import CustomCorousel from "./Compnents/Corousell";
import App from "./App";
import Counter from "./Compnents/Counter";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CusNavbar/>
    <CustomCorousel/>
    <Productss />
    <Counter/>
    </StrictMode>
);







// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import Productss from "./Components/Productss";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
// //     <Productss />
// //   </StrictMode>
// // );


// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import Productss from "./Components/Productss";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <Productss />
//   </StrictMode>
// );