
import'./App.css';
import AppRoutes from "./Routers/AppRoutes";
import { BrowserRouter } from "react-router-dom";




function App(){
  return(
    <BrowserRouter>
    <div className="App">
    <AppRoutes />
    </div>
    </BrowserRouter>
  );
}

export default App;