
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8">
      <header className="w-full max-w-4xl flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
            한
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            타자 <span className="text-indigo-600">마스터</span>
          </h1>
        </div>
      </header>
      <main className="w-full max-w-4xl bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-10 flex flex-col items-center">
        {children}
      </main>
      <footer className="mt-8 text-slate-400 text-sm">
        &copy; 2024 Hangeul Typing Master. AI Powered Content.
      </footer>
    </div>
  );
};
