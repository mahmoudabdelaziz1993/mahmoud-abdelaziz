"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        router.replace("/en");
    }, [router]);

    return (
        <main className="grid min-h-screen place-items-center px-4 text-center">
            <p>
                Redirecting to the English version…{" "}
                <Link href="/en" className="underline">
                    Click here if you are not redirected
                </Link>
            </p>
        </main>
    );
}
