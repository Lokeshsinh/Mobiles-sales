import { useState } from "react"
import Dashboard from "../src/pages/Dashboard"
import AddSales from "./pages/AddSales"
import AddMobile from "./pages/AddMobile"
import AddBrand from "./pages/AddBrand"
import AddInvestors from "./pages/AddInvestors"
import Sidebar from "../src/Components/Sidebar"
import "./App.css"

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [brands, setBrands] =  useState(() =>{
     const stored = localStorage.getItem("brands")
    return stored ? JSON.parse(stored) : []
  })

  const [sales, setSales] = useState(() =>{
    const stored  = localStorage.getItem("sales")
    return stored ? JSON.parse(stored) : []
  });
const [mobiles, setMobiles] = useState(() =>{
   const stored = localStorage.getItem("mobiles")
    return stored ? JSON.parse(stored) : []
});
const [investors, setInvestors] = useState(() =>{
   const stored = localStorage.getItem("investors")
    return stored ? JSON.parse(stored) : []
});

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard 
           sales={sales}
      mobiles={mobiles}
      setMobiles={setMobiles}
      brands={brands}
      investors={investors}/>
      case "add-sales":
        return <AddSales 
        sales={sales}
      setSales={setSales}
      mobiles={mobiles}
      investors={investors}/>
      case "add-mobile":
        return <AddMobile 
            mobiles={mobiles}
      setMobiles={setMobiles}
      brands={brands}/>
      case "add-brand":
        return <AddBrand brands={brands} setBrands={setBrands} />
      case "add-investors":
        return <AddInvestors investors={investors} setInvestors={setInvestors} />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="app">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="app-container">
        <main className="main-content">{renderPage()}</main>
      </div>
    </div>
  )
}

export default App

// import { useState } from "react";
// import Dashboard from "../src/pages/Dashboard";
// import AddSales from "./pages/AddSales";
// import AddMobile from "./pages/AddMobile";
// import AddBrand from "./pages/AddBrand";
// import AddInvestors from "./pages/AddInvestors";
// import Sidebar from "../src/Components/Sidebar";
// import "./App.css";

// function App() {
//   const [currentPage, setCurrentPage] = useState("dashboard");
//   const [brands, setBrands] = useState([]);
//   const [sales, setSales] = useState([]);
//   const [mobiles, setMobiles] = useState([]);

//   const renderPage = () => {
//     switch (currentPage) {
//       case "dashboard":
//         return (
//           <Dashboard
//             sales={sales}
//             mobiles={mobiles}
//             brands={brands}
//           />
//         );
//       case "add-sales":
//         return (
//           <AddSales
//             sales={sales}
//             setSales={setSales}
//             mobiles={mobiles}
//           />
//         );
//       case "add-mobile":
//         return (
//           <AddMobile
//             mobiles={mobiles}
//             setMobiles={setMobiles}
//             brands={brands}
//           />
//         );
//       case "add-brand":
//         return <AddBrand brands={brands} setBrands={setBrands} />;
//       case "add-investors":
//         return <AddInvestors />; // Redux will manage investors internally
//       default:
//         return <Dashboard sales={sales} mobiles={mobiles} brands={brands} />;
//     }
//   };

//   return (
//     <div className="app">
//       <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
//       <div className="app-container">
//         <main className="main-content">{renderPage()}</main>
//       </div>
//     </div>
//   );
// }

// export default App;

