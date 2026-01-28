
import Link from "next/link";
export default function RegisterPage(){
    return(
        
        <div className="flex min-h-screen item-center  mt-1 justify-center  p-25">

            <form className="w-80 space-y-4 mb-30 border-2 p-6 w-96 border-gray-400 rounded-xl bg-gradient-to-r from-blue-500">

                <h2 className="text-2xl font-bold">SignUp</h2>

                <p>Create an account and verify your details to start investing with realize.Have an Account already?
                 <Link href="/Login"
                 className="text-white-400 hover:text-blue-500 font-semibold underline">Login
                    </Link>
                    </p>
               

                 <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 rounded-xl"
                />

                 <input
                type="password"
                placeholder="Password"
                className="w-full border p-2 rounded-xl"
                />

                <button className="w-full bg-black text-white p-2 rounded-xl">Sign Up

                </button>
                <button className="w-full bg-black text-white p-2 rounded-xl">Continue With Google</button>
            </form>
        </div>
    );
}