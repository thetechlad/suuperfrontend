import { Footer } from "./Footer";
import { FloatingUi } from "./FloatingUi";
import { Header } from "./Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink">
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <FloatingUi />
    </div>
  );
}
