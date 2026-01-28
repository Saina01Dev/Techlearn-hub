
import Link from "next/link";
// import Footer from "../components/Footer";

export default function login(){
    return(
        <>
        
        <div className="  min-h-screen  flex items-center justify-center  mt-1 overflow-hidden inset-0 translate-x-6 translate-y-4  ">

            <form className="w-80  space-y-4  w-[390] h-[500] border border-gray-550  rounded-xl p-6 bg-gradient-to-r from-blue-500">
                <h2 className="text-2xl font-bold">Create an Account</h2>
{/*                 
                       <p className="font-momo">stat your journey 
                       <br/>now with us</p> */}


                
             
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

                <button className="border w-full p-2 rounded-xl">
                 Create Account
                 </button>

                <button className="border w-full p-2 rounded-xl">
                 Create With Google
                </button>


                <p className="text-center text-sm sm:text-base text-white-600 pb-6 mt-5">Already have an account ? {" "}
                    <Link href="/Login"
                    className="text-blue-400 hover:text-blue-500 font-semibold underline">Login
                    </Link>
                </p>

               
            </form>
           
            
        </div>
        {/* <Footer/> */}
        </>
         
    )
}