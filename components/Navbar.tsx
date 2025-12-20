"use client";

import Link from "next/link";
import Image from "next/image";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import NavItems from "@/components/Navitems";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link href="/">
        <div className="flex items-center gap-2.5 cursor-pointer">
          <Image
            src="/images/logo.svg"
            alt="logo"
            width={46}
            height={44}
          />
        </div>
      </Link>

      <div className="flex items-center gap-8">
        <NavItems />

        <div className="flex items-center gap-3">
          <a href="https://learnai.aftabmadni.me" target="_blank" rel="noopener noreferrer">
            <Button size="lg">LearnAI</Button>
          </a>
          <a href="https://edunovaai.aftabmadni.me" target="_blank" rel="noopener noreferrer">
            <Button variant="secondary" size="lg">EduNovaAI</Button>
          </a>
          <a href="https://learnaiquiz.aftabmadni.me" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg">LearnAI Quiz</Button>
          </a>
        </div>

        <SignedOut>
          <SignInButton>
            <button className="btn-signin">Sign In</button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  );
};

export default Navbar;
