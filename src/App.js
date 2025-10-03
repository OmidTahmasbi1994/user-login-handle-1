import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/header";
import { Home } from "./routes/home";
import { Login } from "./routes/login";
import { Profile } from "./routes/profile";
import { ShopBox } from "./routes/shop";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, useState } from "react";

export const User = createContext();

function App() {
  const client = new QueryClient();
  const [user , setUser] = useState(null)

  return (
    <div className="container">
      <QueryClientProvider client={client}>
        <User.Provider value={{user , setUser}}>
          <Router>
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/user" element={user!==null? <Profile/> : <Login/>} />
              <Route path="/shop" element={<ShopBox />} />
              <Route path="*" element={<h1>Error: Not Found.</h1>} />
            </Routes>
          </Router>
        </User.Provider>
      </QueryClientProvider>
    </div>
  );
}
export default App;
