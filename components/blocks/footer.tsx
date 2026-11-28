import LanguageSwitcher from "../language-switcher";
import { ButtonGroup } from "../ui/button-group";
import { DarkModeSwitch } from "../layout/dark-light-switch";

export const Footer = ({ lang }: { lang: "ar" | "en" }) => {
    const year = new Date().getFullYear();
    const arabicYear = new Intl.NumberFormat("ar-EG", { useGrouping: false }).format(year);

    return (
        <footer className="fixed bottom-0 right-0 left-0 z-50 bg-background/80 border-t-2 backdrop-blur-sm ">
            <div className="container flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:mx-auto">
                {/* Logo section text  */}
                <div className="flex-1">
                    <h2 className="text-balance text-xs leading-relaxed sm:text-sm">
                        {lang === "en" && `© ${year} Mahmoud Abdelaziz. All rights reserved`}
                        {lang === "ar" && `© ${arabicYear} محمود عبد العزيز. جميع الحقوق محفوظة.`}
                    </h2>
                </div>


                <ButtonGroup aria-label="Social links & Controls"  >

                    <ButtonGroup aria-label="Theme switcher" className="flex">
                        <DarkModeSwitch />
                    </ButtonGroup>
                    <ButtonGroup aria-label="Language switcher" className="flex">
                        <LanguageSwitcher />
                    </ButtonGroup>
                </ButtonGroup>
            </div>
        </footer>
    );
};