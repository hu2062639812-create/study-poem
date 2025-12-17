import React from 'react';
import { Facebook, Mail } from 'lucide-react'; // Lucide doesn't have Google logo, using Mail as placeholder or just text

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  return (
    <div className="fixed inset-0 z-50 bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl text-center">
        <div className="absolute top-4 left-4 cursor-pointer text-stone-400 text-2xl">×</div>
        <div className="absolute top-4 right-4">
             <button className="px-6 py-2 rounded-2xl border-2 border-stone-200 font-bold text-stone-400 uppercase tracking-widest text-sm hover:bg-stone-50">Register</button>
        </div>

        <h1 className="font-serif font-bold text-4xl mb-12 mt-12 text-stone-800 italic">log on</h1>

        <div className="space-y-4 mb-8">
            <input 
                type="text" 
                placeholder="Email or username" 
                className="w-full bg-stone-100 border-2 border-stone-200 rounded-2xl px-4 py-3 placeholder-stone-400 focus:outline-none focus:border-brand-blue focus:bg-white transition-colors"
            />
            <div className="relative">
                <input 
                    type="password" 
                    placeholder="Password" 
                    className="w-full bg-stone-100 border-2 border-stone-200 rounded-2xl px-4 py-3 placeholder-stone-400 focus:outline-none focus:border-brand-blue focus:bg-white transition-colors"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 text-xs font-bold uppercase hover:text-stone-600">Forgot password?</button>
            </div>
        </div>

        <button 
            onClick={onLogin}
            className="w-full bg-brand-blue text-white font-extrabold uppercase tracking-widest py-3 rounded-2xl shadow-[0_4px_0_0_#1899d6] active:shadow-none active:translate-y-[4px] transition-all mb-8"
        >
            log on
        </button>

        <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-stone-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-stone-400 font-bold uppercase">or</span>
            </div>
        </div>

        <div className="flex gap-4 justify-center">
            <button className="flex-1 flex items-center justify-center gap-2 border-2 border-stone-200 py-3 rounded-2xl font-bold text-stone-600 hover:bg-stone-50 transition-colors">
                <Facebook className="text-blue-600" size={20} fill="currentColor" /> Facebook
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 border-2 border-stone-200 py-3 rounded-2xl font-bold text-stone-600 hover:bg-stone-50 transition-colors">
                <span className="font-serif font-bold text-lg"><span className="text-blue-500">G</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-500">g</span><span className="text-green-500">l</span><span className="text-red-500">e</span></span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;