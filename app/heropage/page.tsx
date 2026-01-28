
import Image from "next/image";
export default function heropage(){
    return(
        <div className="bg-lines w-[90%] mx-auto ">

       


        <div className="gap-2 font-sans text-xl mt-10 w-[80%] mx-auto  ">
            <h1 className="mb-4 sm:text-3xl md:text-4xl mb-4">Turn any Coding Topic into<br/> a 1-Month Learning <br/> Roadmap..</h1>
        <div className="gap-2 font-serif mt-3 text-gray-500">

        <p className="mb-6 text-sm sm:text-base">Enter a program topic and  get a complete 30-day course <br/>with curated vidoes,daily goals, and a clear <br/>learning path -- generated instantly.</p>
        


        <div className=" flex flex-row md:flex-col items-center justify-between gap-10 ml-120 mb-5 w-80 mt-10 ">
              <Image
        src="/tech-2.jpg"
        alt="Tech"
        width={500}
        height={400}
        
        className="rounded-lg "
        />

        </div>
        </div>
        <div className=" flex gap-6 " >
            <button className="bg-blue-400 cursor-pointer rounded-xl p-4 text-gray-200 font-roboto">Craete My Course →</button>
        
        <button className="bg-blue-400  cursor-pointer rounded-xl p-4 text-gray-200 font-roboto">Explore Courses →</button>
       

        </div>
        
      


        
        </div>
         </div>
       
        
    );
}