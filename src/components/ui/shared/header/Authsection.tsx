import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import AuthenticationButtons from "./AuthButtons";
import { ProfileDropdown } from "./profile-dropdown";

const AuthSection = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const user = session?.user;

  return (
    <div>
      {user ? (
        <ProfileDropdown name={user.name} avatarUrl={user.image ?? undefined} />
      ) : (
        <AuthenticationButtons />
      )}
    </div>
  );
};

export default AuthSection;
