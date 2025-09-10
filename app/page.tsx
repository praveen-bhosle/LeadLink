import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center h-screen w-screen p-8 pb-20 gap-16 sm:p-20">
      <Link href={'/campaign'} >   Campaigns </Link>
      <Link href = { '/lead'} >    Lead </Link> 
      <Link href = {'/login'} >    Login </Link>
      <Link href = {'/signup'} >   Signup </Link>
    </div>
  );
}
