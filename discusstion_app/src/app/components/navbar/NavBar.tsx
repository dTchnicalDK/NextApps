import { Input } from "@/components/ui/input";
import SingInButton from "./SingInButton";
import SignOutButton from "./SignOutButton";
import { auth } from "@/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const NavBar = async () => {
  const session = await auth();

  return (
    <div className="flex w-full justify-between items-center my-5">
      <div>
        <h1 className="text-3xl font-bold text-orange-400">Lets_Talk</h1>
      </div>
      <div>
        <Input type="search" placeholder="search topic..." />
      </div>
      <div className="flex gap-5">
        {session?.user ? (
          <>
            <Avatar>
              <AvatarImage
                src={`${
                  session.user?.image || "https://github.com/shadcn.png"
                }`}
                alt="@shadcn"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <SignOutButton />
          </>
        ) : (
          <SingInButton />
        )}
      </div>
    </div>
  );
};

export default NavBar;
