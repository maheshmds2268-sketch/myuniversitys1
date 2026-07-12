import Link from "next/link";
import { GraduationCap, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { navigation } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80">
      {/* CTA Band */}
      <div className="border-b border-white/10">
        <div className="container-wide py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <h2 className="text-display-md !text-background mb-3">
                Ready to build your next decade?
              </h2>
              <p className="text-body-lg !text-background/60 max-w-lg">
                Join 10,000+ professionals who transformed their careers through our programs.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-accent text-white font-medium text-[0.9375rem] rounded-full hover:bg-accent-hover transition-all hover:translate-y-[-1px] hover:shadow-lg"
              >
                Get Free Counseling
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 text-white font-medium text-[0.9375rem] rounded-full hover:bg-white/20 transition-all border border-white/10"
              >
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center">
                <GraduationCap className="w-4.5 h-4.5 text-foreground" strokeWidth={2} />
              </div>
              <span className="text-[1.1rem] font-semibold tracking-[-0.02em] text-background">
                Myuniversitys
              </span>
            </Link>
            <p className="text-sm text-background/50 mb-6 max-w-xs leading-relaxed">
              India&apos;s most premium admissions marketplace. 120+ programs, 25+ universities, 14 countries.
            </p>
            <div className="space-y-3 text-sm text-background/50">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0" />
                <span>hello@myuniversitys.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Chennai, Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-caption !text-background/40 mb-4">Programs</h3>
            <ul className="space-y-2.5">
              {navigation.footerNav.programs.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Universities */}
          <div>
            <h3 className="text-caption !text-background/40 mb-4">Universities</h3>
            <ul className="space-y-2.5">
              {navigation.footerNav.universities.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h3 className="text-caption !text-background/40 mb-4">Study Abroad</h3>
            <ul className="space-y-2.5">
              {navigation.footerNav.countries.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-caption !text-background/40 mb-4">Company</h3>
            <ul className="space-y-2.5">
              {navigation.footerNav.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">
            © {new Date().getFullYear()} Myuniversitys. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-background/40 hover:text-background/70 transition-colors">Privacy</Link>
            <Link href="#" className="text-xs text-background/40 hover:text-background/70 transition-colors">Terms</Link>
            <Link href="#" className="text-xs text-background/40 hover:text-background/70 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
