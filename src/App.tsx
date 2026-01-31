
import NavBar from "./Components/Layout/NavBar";
import Facilities from "./Components/Layout/Facilities";
import ContentPage from "./Pages/Main/ContentPage";
import Footer from "./Components/Layout/Footer";


function App() {
  
  return (
      <div className="App text-color-primary-I" style={{direction:'rtl', textAlign:'right'}} >
        
         <NavBar></NavBar>
          <ContentPage></ContentPage>
        <Footer></Footer>
        <Facilities></Facilities>
    </div>
  );
}

export default App;
