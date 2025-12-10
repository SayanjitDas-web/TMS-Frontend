import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [password, setPassword] = useState("");
  const [messgae, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    if (password.length == 0) {
      setMessage("please provide password to login");
      toast.warning(messgae);
      return;
    }
    console.log(password)
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/auth/login`,
        { password },
        { withCredentials: true }
      );
      if (res.data?.success) {
        setMessage("Login successful");
        toast.success(messgae);
        navigate("/dashboard");
        console.log(res)
      } else {
        setMessage(res.data?.message);
        toast.success(res.data?.message);
      }
    } catch (err) {
      // setMessage("failed to login")
      toast.error(err);
      console.log(err);
    }
  };
  return (
    <div className="flex flex-wrap justify-center items-center h-full">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-4xl">TMS Login</CardTitle>
          <CardDescription>
            Login as admin or Connect a document
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <FieldDescription>enter the admin password</FieldDescription>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button onClick={handleLogin}>Login</Button>
              </Field>
              <FieldLegend>Or Connect to a document session</FieldLegend>
              <Field>
                <FieldLabel htmlFor="sessionId">Session ID</FieldLabel>
                <FieldDescription>
                  enter the session Id to connet to a document session
                </FieldDescription>
                <Input
                  id="sessionId"
                  type="text"
                  placeholder="enter session ID....."
                />
                <Button>Connect</Button>
              </Field>
            </FieldGroup>
          </FieldSet>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
