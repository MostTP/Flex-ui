export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-10 text-sm text-muted-foreground md:px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="text-base font-bold">
              <span className="text-primary">KSU</span>
              <span className="text-foreground">Market</span>
            </div>
            <p className="mt-1">Buy &amp; Sell on Campus. No Stress.</p>
          </div>
          <div className="text-xs">
            © {new Date().getFullYear()} KSU Market. For Kwara State University
            students.
          </div>
        </div>
      </div>
    </footer>
  );
}
