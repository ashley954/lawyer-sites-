import { User, FileText, Award } from "lucide-react";
import { Link } from "react-router-dom";

const meetMeItems = [
    {
        icon: User,
        title: "My Story",
        description: "Learn about my journey",
        link: "/about/my-story",
    },
    {
        icon: Award,
        title: "My Qualifications",
        description: "Experience and credentials",
        link: "/about/qualifications",
    },
    {
        icon: FileText,
        title: "Summary",
        description: "Quick overview",
        link: "/about/summary",
    },
];

export const DropdownMeetMe = () => {
    return (
        <div className="w-[280px] p-4">
            <div className="flex flex-col gap-2">
                {meetMeItems.map((item) => (
                    <Link
                        key={item.title}
                        to={item.link}
                        className="flex items-start gap-3 p-3 rounded-md hover:bg-accent/10 transition-colors"
                    >
                        <item.icon className="h-5 w-5 text-accent mt-0.5" />
                        <div>
                            <h3 className="font-semibold text-sm text-foreground">
                                {item.title}
                            </h3>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};
