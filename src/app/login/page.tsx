// src/app/login/page.tsx
export default function Login() {
  const socials = [
    { name: 'WhatsApp', color: 'bg-[#25D366]', shadow: 'shadow-green-200' },
    { name: 'YouTube', color: 'bg-[#FF0000]', shadow: 'shadow-red-200' },
    { name: 'GitHub', color: 'bg-[#333]', shadow: 'shadow-gray-300' },
    { name: 'Facebook', color: 'bg-[#1877F2]', shadow: 'shadow-blue-200' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="bg-white rounded-[3rem] p-12 max-w-md w-full shadow-2xl text-center">
        <h2 className="text-4xl font-black mb-2">Welcome Back</h2>
        <p className="text-gray-400 mb-10">Select a social network to continue</p>
        
        <div className="grid gap-4">
          {socials.map((social) => (
            <button 
              key={social.name}
              className={`${social.color} ${social.shadow} text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:-translate-y-1 transition-all shadow-lg active:scale-95`}
            >
              Login with {social.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}