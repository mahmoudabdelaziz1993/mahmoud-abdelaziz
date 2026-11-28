import { withBasePath } from "@/lib/site";
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card"
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

/**
 * A component to display a list of certifications.
 *
 * @param {string} [className] - The CSS class name for the component.
 * @param {string} [headline] - The headline to display above the list of certifications.
 * @param {object[]} certifications - An array of certification objects.
 * @param {string} certifications.title - The title of the certification.
 * @param {string} certifications.link - The link to the certification.
 * @param {string} certifications.image - The URL of the image of the certification.
 * @param {string} certifications.date - The date of the certification.
 * @param {string} certifications.institution - The institution that issued the certification.
 * @returns {React.ReactElement} - The rendered component.
 */
export default function Certifications({

    certifications,
}: {

    certifications: {
        title: string;
        link: string;
        image: string;
        date: string;
        institution: string;
    }[]

}) {




    return (
        <ul>
            {certifications.map((certification, index) => (
                <li
                    key={index}
                    className="flex flex-col justify-between border-b-2 py-10 md:flex-row"
                >
                    <div className="max-w-lg lg:w-1/3">
                        <Badge variant={'outline'}> {certification.date}</Badge>
                    </div>
                    <div className="lg:w-1/3">
                        <HoverCard>
                            <HoverCardTrigger asChild>
                                <Link href={certification.link} target="_blank" rel="noopener noreferrer" className="mb-4 inline-block text-balance text-xl font-semibold tracking-tight underline-offset-4 hover:underline sm:text-2xl rtl:tracking-normal">
                                    {certification.title}
                                </Link>
                            </HoverCardTrigger>
                            <HoverCardContent>
                                <Image
                                    src={withBasePath(certification.image)}
                                    alt={certification.title}
                                    width={500}
                                    height={500}
                                />
                            </HoverCardContent>
                        </HoverCard>

                    </div>
                    <div className="text-pretty text-start text-sm font-semibold lg:w-1/3 lg:text-end">{certification.institution}</div>
                </li>
            ))}
        </ul>

    )
}