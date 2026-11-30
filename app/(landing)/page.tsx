"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LogoLoader from "@/components/LogoLoader";

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/en");
    }, [router]);

    return (
        <main className="grid min-h-dvh place-items-center px-4 text-center">
            <div className="flex flex-col items-center text-center">
                <LogoLoader className="w-72 h-72 text-foreground " />
                <p className="mt-6 text-balance text-xs leading-relaxed sm:text-sm">
                    Redirecting to the English version…{" "}
                    <Link href="/en" className="underline">
                        Click here if you are not redirected
                    </Link>
                </p>
            </div>
        </main>
    );
}
