"use client";

import Link from "next/link";
import Image from "next/image";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import NavItems from "@/components/Navitems";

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
<<<<<<< HEAD
                {/* Modern UI Buttons for external links with hover effect */}
                <a href="https://learnai.aftabmadni.me" target="_blank" rel="noopener noreferrer">
                    <Button
                        variant="default"
                        size="lg"
                        className="shadow-md transition-transform duration-200 hover:scale-105 hover:-translate-y-1 hover:shadow-xl"
                    >
                        LearnAI
                    </Button>
                </a>
                <a href="https://edunovaai.aftabmadni.me" target="_blank" rel="noopener noreferrer">
                    <Button
                        variant="secondary"
                        size="lg"
                        className="shadow-md transition-transform duration-200 hover:scale-105 hover:-translate-y-1 hover:shadow-xl"
                    >
                        EdunovaAI
                    </Button>
                </a>
                <a href="https://learnaiquiz.aftabmadni.me" target="_blank" rel="noopener noreferrer">
                    <Button
                        variant="outline"
                        size="lg"
                        className="shadow-md transition-transform duration-200 hover:scale-105 hover:-translate-y-1 hover:shadow-xl"
                    >
                        LearnAI Quiz
                    </Button>
                </a>
=======
                <div className="flex items-center gap-3">
                  <a href="https://learnai.aftabmadni.me" target="_blank" rel="noopener noreferrer" className="modern-navbar-btn">LearnAI</a>
                  <a href="https://edunovaai.aftabmadni.me" target="_blank" rel="noopener noreferrer" className="modern-navbar-btn">EduNovaAI</a>
                  <a href="https://learnaiquiz.aftabmadni.me" target="_blank" rel="noopener noreferrer" className="modern-navbar-btn">LearnAI Quiz</a>
                </div>
>>>>>>> 37beaa9 (added links to other components and main learn ai)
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
    )
}
import { Button } from "@/components/ui/button";

export default Navbar;
