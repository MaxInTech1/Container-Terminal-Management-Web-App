import Link from "next/link";
export default function notFound(){
    return ( 
        <div className="flex flex-col items-center justify-center h-full px-2.5 py-2.5 gap-8 text-center font-bold text-2xl">
            <h1>Page Has Not Been Built Yet Bitch!!</h1>
            <Link href="/Home" className="bg-blue-900 text-white rounded-3xl px-4 py-2">Return Home Neggaa</Link>
        </div>
    );
}