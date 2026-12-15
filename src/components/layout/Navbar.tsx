"use client";

import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../../constants/navLinks";
import Button from "../formComponents/Button";
import { IoCloseOutline, IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { useTheme } from "next-themes";
import { CiMenuFries } from "react-icons/ci";
import { useEffect, useState } from "react";
import { scrollToSectionWithOffset } from "../../helpers/scrollHelper";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();

  const [openMenu, setOpenMenu] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Arriving on the homepage with a hash (e.g. /#services-section):
    // scroll to that section, leaving room for the fixed navbar.
    const hash = window.location.hash.replace("#", "");

    if (hash && pathname === "/") {
      // Wait for the page to render and any animations to complete
      const timeoutId = setTimeout(() => {
        scrollToSectionWithOffset(hash, 100);
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [pathname]);

  return (
    <div className="fixed z-20 bg-white/90 dark:bg-dark/80 backdrop-blur-xs top-0 left-0 right-0 h-20 smLaptop:h-24 flex justify-between items-center general-padding">
      <Link href="/">
        {/* Both logos are rendered and switched with CSS so the server and
            client markup match whatever theme is stored. */}
        <img
          src="/Images/lightLogo.png"
          alt="Active Tech Logo"
          className="w-32 smLaptop:w-40 dark:hidden"
        />
        <img
          src="/Images/darkLogo.png"
          alt="Active Tech Logo"
          className="w-32 smLaptop:w-40 hidden dark:block"
        />
      </Link>

      <div className="hidden md:flex items-center space-x-4 laptop:space-x-6 max-smLaptop:text-xs max-desktop:text-sm desktop:space-x-8">
        {navLinks.map((link, idx) => {
          // External links (like Blog)
          if (link.href) {
            return (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                key={idx}
                className="whitespace-nowrap cursor-pointer"
              >
                {link.label}
              </a>
            );
          }

          // Links with path (like /members)
          const path = link.path ?? "/";
          const selector = link.selector;

          // If it has a selector, it's a homepage section
          if (selector) {
            const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();

              // If we're already on the homepage, scroll directly
              if (pathname === "/") {
                window.history.replaceState(null, "", `#${selector}`);
                scrollToSectionWithOffset(selector, 100);
              } else {
                // Navigate to homepage with hash; the effect above scrolls
                router.push(`/#${selector}`);
              }
            };

            return (
              <a
                href={`/#${selector}`}
                onClick={handleNavClick}
                key={idx}
                className="whitespace-nowrap cursor-pointer"
              >
                {link.label}
              </a>
            );
          }

          // Regular page navigation
          return (
            <Link
              href={path}
              key={idx}
              className="whitespace-nowrap cursor-pointer"
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="flex relative justify-end gap-2 md:gap-4">
        <Button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          variant="outline"
          className="!px-2 max-smLaptop:h-8"
          type="button"
          aria-label="Toggle dark mode"
        >
          <IoMoonOutline className="text-xl hidden dark:block" />
          <IoSunnyOutline className="text-xl dark:hidden" />
        </Button>

        <Button
          onClick={() => setOpenMenu(!openMenu)}
          variant="ghost"
          className="!px-2 max-smLaptop:h-8 md:hidden block"
        >
          <CiMenuFries className="text-2xl" />
        </Button>

        <Button
          onClick={() => router.push("/hire-a-talent")}
          className="hidden md:block max-smLaptop:h-8"
          type="button"
        >
          Hire A Talent
        </Button>
      </div>

      <AnimatePresence>
        {openMenu && (
          <MobileNav
            isMenuOpen={openMenu}
            toggleMenu={() => setOpenMenu(!openMenu)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileNav({
  isMenuOpen,
  toggleMenu,
}: {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 h-[100dvh] dark:bg-dark/50 bg-dark/20 backdrop-blur-xs w-full z-30"
      onClick={toggleMenu}
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="h-fit max-h-[100dvh] overflow-y-auto bg-base p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end dark:text-white text-black-font">
          <motion.div
            onClick={toggleMenu}
            className="cursor-pointer p-[6px] mobile:p-[10px] md:hidden flex h-fit justify-center dark:text-white text-black"
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.3 }}
          >
            <IoCloseOutline className="text-2xl" />
          </motion.div>
        </div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid gap-5 place-content-center font-semibold max-mobile:text-sm text-center"
        >
          {navLinks.map((link, idx) => {
            // External links (like Blog)
            if (link.href) {
              return (
                <motion.a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={toggleMenu}
                  key={idx}
                  className="whitespace-nowrap"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {link.label}
                </motion.a>
              );
            }

            const path = link.path ?? "/";
            const selector = link.selector;

            // If it has a selector, it's a homepage section
            if (selector) {
              const handleMobileNavClick = (
                e: React.MouseEvent<HTMLAnchorElement>
              ) => {
                e.preventDefault();
                toggleMenu();

                // If we're already on the homepage, scroll after menu closes
                if (pathname === "/") {
                  window.history.replaceState(null, "", `#${selector}`);
                  // Delay for menu to close, then scroll
                  setTimeout(() => {
                    scrollToSectionWithOffset(selector, 100);
                  }, 200);
                } else {
                  // Navigate to homepage with hash; Navbar's effect scrolls
                  router.push(`/#${selector}`);
                }
              };

              return (
                <motion.a
                  key={idx}
                  href={`/#${selector}`}
                  onClick={handleMobileNavClick}
                  className="whitespace-nowrap"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {link.label}
                </motion.a>
              );
            }

            // Regular page navigation
            return (
              <motion.div
                key={idx}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Link
                  href={path}
                  onClick={toggleMenu}
                  className="whitespace-nowrap"
                >
                  {link.label}
                </Link>
              </motion.div>
            );
          })}

          <Link
            href="/hire-a-talent"
            onClick={toggleMenu}
            className="mx-auto flex h-10 w-fit items-center rounded-sm bg-primary px-5 text-sm font-semibold text-white"
          >
            Hire A Talent
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
