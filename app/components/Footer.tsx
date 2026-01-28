import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 mt-12">
      {/* Flex container for 4 columns */}
      <div className="max-w-7xl mx-auto px-6 py-12 flex justify-between">
        
        {/* Column 1: About Us */}
        <div className="flex-1 mr-4  mt-4">
          <h3 className="text-white  text-lg font-semibold mb-4">About Us</h3>
          <p className="text-sm leading-6 space-y-4">
            Empowering learners to build a successful career in technology. <br/>
            We provide clear, practical tutorials and projects on programming languages,<br/>
             web development, and software skills to help students and professionals ,<br/> 
             grow in their tech journey."
          </p>
          <div className="flex gap-7 mt-6 text-xl">
            🌐 🐦 📘 💼
          </div>
        </div>

        {/* Column 2: Contact Us */}
        <div className="flex-1 mr-4 space-y-4 mt-4">
          <h3 className="text-white text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-sm">📞 +91-7325991614</p>
          <p className="text-sm">✉️ sainaparween497@gmail.com</p>
          <p className="text-sm">📍 Bhubhaneswar,odisha</p>
          
        </div>

        {/* Column 3: Our Services */}
        <div className="flex-1 mr-4 mt-4">
          <h3 className="text-white text-lg font-semibold mb-4">Our Services</h3>
          <ul className="space-y-4 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/">About Us</Link></li>
            <li><Link href="/">Services</Link></li>
            <li><Link href="/">Features</Link></li>
          </ul>
        </div>

        {/* Column 4: Quick Links */}
        <div className="flex-1 text-white mt-4 ">
          <h3 className="text-white-400 hover:text-white-500  ">Quick Links</h3>
          <ul className="space-y-4 text-sm text-blue-400 hover:text-blue-500 font-semibold underline">
            <li><Link href="/">Python</Link></li>
            <li><Link href="/">Bootstrap</Link></li>
            <li><Link href="/">Django</Link></li>
            <li><Link href="/">DSA</Link></li>
          </ul>
        </div>

      </div>

      {/* Bottom copyright */}
      <div className="border-t border-gray-600 text-center py-4 text-sm">
        © 2025 All rights reserved | Built by{" "}
        <span className="text-blue-400">Saina Parween</span>
      </div>
    </footer>
  );
}
