export function Header() {
  return (
    <header className="bg-black text-white py-3 px-4 flex items-center justify-between">
      <span className="text-sm font-semibold tracking-wider">TONY ROBBINS</span>
      <p className="hidden md:block text-xs text-white/90">
        * Don't miss your ONE CHANCE this year to work with Tony for Free
      </p>
      <button className="bg-[#E9F733] text-black font-bold text-sm px-6 py-2 rounded-full hover:bg-[#d4e22e] transition-colors">
        SAVE MY SEAT
      </button>
    </header>
  );
}
