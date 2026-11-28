
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ButtonGroup } from "../ui/button-group";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { heroContent, Lang } from "@/data/heroContent";
import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/site";
const HeroSection = ({ lang, className }: { lang: Lang, className?: string }) => {
    return (
        <section aria-label="hero" id="hero" className={cn("grid min-h-dvh w-full place-items-center py-24 sm:py-28", className)}>
            {/* container */}
            <div className="container mx-auto sm:mx-0 flex flex-col  justify-center items-center gap-0 lg:flex-row  lg:gap-20 ">
                {/* content  */}
                <div className=" flex lg:w-1/2 flex-col items-center text-center  lg:max-w-3xl lg:items-start  lg:ltr:text-left lg:rtl:text-right ">
                    <h1 className="my-3 text-balance text-3xl font-bold leading-[1.15] sm:my-6 sm:text-4xl lg:text-5xl ltr:tracking-tight">
                        {heroContent.headline[lang]}
                    </h1>
                    <p className="mb-4 max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground sm:mb-8 sm:text-base">
                        {heroContent.paragraph[lang]}
                    </p>
                    <div className="">
                        <ButtonGroup>
                            <ButtonGroup dir="ltr">
                                <Button asChild>
                                    <Link
                                        href={heroContent.resumeButton.link}
                                        download={heroContent.resumeButton.DownloadName[lang]}
                                        target="_blank" // Optional: opens in new tab (some browsers require this for download)
                                        rel="noopener noreferrer"
                                        aria-label="Download Mahmoud Abdelaziz's resume as PDF"
                                    >
                                        {heroContent.resumeButton.label[lang]}

                                        <HugeiconsIcon icon={heroContent.resumeButton.icon} />
                                    </Link>
                                </Button>
                            </ButtonGroup>
                            <ButtonGroup>
                                <Button
                                    variant={'secondary'}
                                    aria-label={heroContent.callButton.label[lang]}
                                    asChild
                                >
                                    <Link href={heroContent.callButton.link}>
                                        <HugeiconsIcon icon={heroContent.callButton.icon} />

                                        {heroContent.callButton.label[lang]}
                                    </Link>
                                </Button>
                            </ButtonGroup>
                        </ButtonGroup>
                    </div>
                </div>
                {/* figure */}
                <div className="flex sm:w-sm w-1/2 aspect-3/5  mx-auto lg:mx-0 relative  sm:ring-0 order-first lg:order-last ">
                    <Image
                        src={withBasePath(heroContent.figure.url)}
                        alt={heroContent.figure.alt[lang]}
                        fill
                        preload
                        loading="eager"
                        className="dark:invert-0"
                        fetchPriority="high"
                    />
                </div>
            </div>
        </section>
    );
};
export { HeroSection };
