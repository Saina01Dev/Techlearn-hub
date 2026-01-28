import Link from "next/link";

export default function Dashboard(){
    return(

        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Choose a Language</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <Link href = "/Language/html" className="border p-4">HTML</Link>

                 <Link href = "/Language/css" className="border p-4">CSS</Link>

                  <Link href = "/Language/javascript" className="border p-4">JAVASCRIPT</Link>

                   <Link href = "/Language/react" className="border p-4">REACT</Link>

                    <Link href = "/Language/nodejs" className="border p-4">NODEJS</Link>
            </div>
        </div>
    );

}