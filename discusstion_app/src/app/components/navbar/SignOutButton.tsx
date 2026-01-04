"use client";
import { logOut } from "@/app/lib/actions/authActions";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

const SignOutButton = () => {
  return (
    <div>
      <Button onClick={() => logOut()} className="cursor-pointer">
        SignOut
        <LogOut />
      </Button>
    </div>
  );
};

export default SignOutButton;
