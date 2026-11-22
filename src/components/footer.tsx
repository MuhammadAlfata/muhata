export function Footer() {
  return (
    <footer className="bg-[#F8F9FA] border-t border-slate-200 py-8 text-center text-slate-500">
      <div className="container mx-auto px-4">
        <p className="text-xs sm:text-sm">
          &copy; {new Date().getFullYear()} Muhammad Alfata™. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
