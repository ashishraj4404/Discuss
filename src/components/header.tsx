import Link from "next/link";
import AuthHeader from "./auth-header";
import SearchInput from "./search-input";

const HeaderPage = async () => {
  return (
    <div className="flex items-center justify-between h-15">
      <div>
        <Link href="/">
        <h1 className="font-bold">Discuss</h1>
        </Link>
      </div>
      <div className="w-75 border-md">
        <SearchInput />
      </div>
      <div className="flex gap-2">
        <AuthHeader />
      </div>
    </div>
  );
};

export default HeaderPage;
