"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { ModeToggle } from "./mode-toggle";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { trackEvent } from "@/lib/analytics";
import { profile } from "@/lib/profile";

export function Appbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const navItems = isHomePage
    ? [
      { name: "Projects", link: "/projects" },
      // { name: "About", link: "/about" },
      { name: "Experience", link: "#experience" },
      { name: "Blogs", link: "/blogs" },
    ]
    : [
      { name: "Projects", link: "/projects" },
      // { name: "About", link: "/about" },
      { name: "Blogs", link: "/blogs" },
    ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.scrollY - 80, // Adjust for header height
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="sticky top-0 z-50  w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody className="hidden lg:visible">
          <NavbarLogo />
          <NavItems
            items={navItems.map((item) => ({
              ...item,
              onClick:
                isHomePage && item.link.startsWith("#")
                  ? (e: React.MouseEvent<HTMLAnchorElement>) =>
                    handleScroll(e, item.link)
                  : undefined,
            }))}
          />
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              onClick={(e) => {
                trackEvent("hire_cta_clicked", { source: "desktop_nav" });
                if (isHomePage) handleScroll(e, "#contact");
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Hire me
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ModeToggle />
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <Link
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={(e) => {
                  if (isHomePage && item.link.startsWith("#")) {
                    handleScroll(e, item.link);
                    setIsMobileMenuOpen(false);
                  } else {
                    setIsMobileMenuOpen(false);
                  }
                }}
                prefetch={true}
                 className="relative text-muted-foreground hover:text-foreground"
              >
                <span className="block">{item.name}</span>
              </Link>
            ))}
            <div className="flex w-full flex-col gap-3 pt-2">
              <Link
                href="/#contact"
                onClick={(e) => {
                  trackEvent("hire_cta_clicked", { source: "mobile_nav" });
                  if (isHomePage) handleScroll(e, "#contact");
                  setIsMobileMenuOpen(false);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Hire me
                <ArrowRight className="h-4 w-4" />
              </Link>
              <TrackedAnchor
                href={profile.resumePath}
                download={profile.resumeFileName}
                event="resume_downloaded"
                eventProperties={{ source: "mobile_nav" }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-accent-text"
              >
                <Download className="h-4 w-4" />
                Download resume
              </TrackedAnchor>
              <div className="flex justify-center pt-1">
                <ModeToggle />
              </div>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
