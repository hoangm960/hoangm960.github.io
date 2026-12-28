import { Portfolio } from "@/components/Portfolio";
import {
    personalInfo,
    projects,
    skillCategories,
    socialLinks,
} from "@/lib/data";

export default function Home() {
    return (
        <Portfolio
            personalInfo={personalInfo}
            projects={projects}
            skillCategories={skillCategories}
            socialLinks={socialLinks}
        />
    );
}
