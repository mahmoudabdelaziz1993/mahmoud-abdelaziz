import { HugeiconsIcon } from "@hugeicons/react";
import { ButtonGroup } from "../ui/button-group";
import { Button } from "../ui/button";
import { NavBarContent } from "@/data/navbarContent";
import Link from "next/link";
import Logo from "../Logo";
import LogoHover from "../LogoHover";
import { MotionConfig } from "motion/react";
import LogoLoader from "../LogoLoader";


export const Header = ({ lang }: { lang: "ar" | "en" }) => {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-sm">
            <div className="container flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:py-3 lg:mx-auto">
                {/* Logo lockup */}
                <div className="min-w-0 flex-1">
                    <Link
                        href={`/${lang}`}
                        aria-label={NavBarContent.Logo.title[lang]}
                        className="group inline-flex max-w-full items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <span className="grid size-9 shrink-0 place-items-center rounded-md  text-foreground  sm:size-10">
                            <MotionConfig reducedMotion="user">
                                <LogoHover className=" cursor-pointer]" />
                            </MotionConfig>
                            {/* <LogoLoader/> */}
                        </span>
                        <span className="grid min-w-0">
                            <span className="truncate text-sm font-semibold leading-tight tracking-tight rtl:tracking-normal">
                                {NavBarContent.Logo.title[lang]}
                            </span>
                            <span className="truncate text-xs font-normal leading-tight tracking-wide text-muted-foreground rtl:tracking-normal">
                                {NavBarContent.Logo.subTitle[lang]}
                            </span>
                        </span>
                    </Link>
                </div>

                <ButtonGroup aria-label="Social links" dir="ltr">
                    {NavBarContent.SocialLinks.map(({ icon, label, url }, index) => (
                        <Button key={index + label[lang]}
                            variant={"outline"}
                            size={"icon"}
                            asChild
                        >
                            <Link aria-label={label[lang]} target='_blank' href={url} rel="noopener noreferrer">
                                <HugeiconsIcon icon={icon} />
                            </Link>
                        </Button>

                    ))}
                </ButtonGroup>

            </div>
        </header>
    );
};
