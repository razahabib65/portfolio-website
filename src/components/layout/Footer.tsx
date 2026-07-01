import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-2xl font-bold text-primary mb-2">RH<span className="text-foreground">.</span></p>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Raza Habib. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm mt-1">Built by Raza Habib</p>
        </div>
        
        <SocialLinks />
      </div>
    </footer>
  );
}