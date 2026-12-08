import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import AuthenticationButtons from "./AuthButtons";
import { ProfileDropdown } from "./profile-dropdown";


const AuthSection = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const user = session?.user;
  const name = session?.user?.name;

  return (
    <div>
      {user ? <ProfileDropdown user={user} /> : <AuthenticationButtons />}
    </div>
  );
};

export default AuthSection;