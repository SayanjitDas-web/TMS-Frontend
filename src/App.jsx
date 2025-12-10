import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Document from "./pages/Document";
import Block from "./pages/Block";

function App() {
  return (
    <>
      <div className="w-screen h-screen lg:px-0 px-5">
        <Routes>
          <Route path="" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="/dashboard/document" element={<Document />} />
            <Route path="/dashboard/block" element={<Block />} />
            
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
