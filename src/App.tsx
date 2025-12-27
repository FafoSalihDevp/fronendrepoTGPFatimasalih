  import { Routes, Route } from "react-router-dom";
  import Login from "./assets/components/register/SignIn";
  import SignUp from "./assets/components/register/SignUp";
  import Dashboard from "./assets/components/layout/Dashboard";
  import Inbox from "./pages/dashboard/Inbox";
  import Today from "./pages/dashboard/Today";
  import Upcoming from "./pages/dashboard/Upcoming";
  import Completed from "./pages/dashboard/Completed";
// import Projects from "./pages/dashboard/Projects";
    





  function App() {


    
    return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="login" element={<Login />} />
        <Route path="/signup/" element={<SignUp />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Inbox />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="today" element={<Today />} />
          <Route path="upcoming" element={<Upcoming />} />
          <Route path="completed" element={<Completed />} />
          {/* <Route path="projects" element={<Projects />} /> */}
        </Route>
      </Routes>
    );
  }

  export default App;
