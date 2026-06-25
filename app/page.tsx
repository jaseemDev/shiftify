import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex flex-1 w-full max-w-3xl flex-row items-center justify-center py-32 px-16 bg-zinc-50 gap-8">
        <Image
          className=""
          src="/logoo.png"
          alt="Shiftify logo"
          width={48}
          height={48}
          priority
        />
        <div>
          <p className="font-bold text-2xl">Welcome to shiftify</p>
          <p >Please <a href="/login" className="text-blue-500">login</a> to continue...</p>
        </div>
      </main>
    </div>
  );
}
