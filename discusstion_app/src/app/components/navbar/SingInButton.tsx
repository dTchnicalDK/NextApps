"use client";

import { login, logOut } from "@/app/lib/actions/authActions";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "lucide-react";

const SingInButton = () => {
  return (
    <div className="flex gap-3">
      <Button onClick={() => login()} className="cursor-pointer">
        <GithubIcon />
        SignIn
      </Button>
      <Button
        onClick={() => login()}
        variant="outline"
        className="cursor-pointer"
      >
        <GithubIcon />
        SignUp
      </Button>
    </div>
  );
};

export default SingInButton;
