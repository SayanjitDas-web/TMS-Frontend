import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import axios from "axios";
import { ArrowUpRightIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { toast } from "sonner";

function Dashboard() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogout = async () => {
    try{
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/logout`,{},{
        withCredentials:true
      })
      if(res.data?.success){
        toast.success("logout successful")
        navigate("/")
      }
    }catch(err){
      setMessage("failed to logout")
      console.log(err)
    }
  }

  useEffect(() => {
    async function fetchData() {
      try{
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/auth/check`,
        { withCredentials: true }
      );
      if (!res.data?.success) {
        navigate("/");
      } else {
        setMessage("Welcome back Admin");
      }
    }catch(err){
      navigate("/");
      console.log(err)
    }
  }
    fetchData()

    return fetchData
  }, []);

  return (
    <div className="w-full h-full">
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={20}>
          <div className="flex-col flex-wrap h-full items-center justify-center p-6">
            <div className="flex justify-between items-center mb-16">
              <h1 className="font-semibold">TMS - Dashboard</h1>
              <Button onClick={handleLogout}>Logout</Button>
            </div>
            <div className="mt-4 w-full">
              <Button
                className="w-full flex-wrap flex justify-center items-center"
                variant="outline"
              >
                <Link to="/dashboard/document">Documents</Link>
                <ArrowUpRightIcon />
              </Button>
            </div>
            <div className="mt-4 w-full">
              <Button
                className="w-full flex-wrap flex justify-center items-center"
                variant="outline"
              >
                <Link to="/dashboard/block">Block</Link>
                <ArrowUpRightIcon />
              </Button>
            </div>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={80} className="p-4">
            <Outlet />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

export default Dashboard;
