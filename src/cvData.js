import {
	SiJavascript,
	SiTypescript,
	SiReact,
	SiTailwindcss,
	SiRedux,
	SiHtml5,
	SiCss3,
	SiGit,
	SiGithub,
	SiFigma,
} from "react-icons/si";
import { FaCubes, FaRocket, FaCheckCircle, FaRegLightbulb, FaTachometerAlt } from "react-icons/fa";
import rocketLogo from "./assets/Rocket-logo.png";

export const cvData = {
	personalInfo: {
		fullName: "Fernando Herrero Núñez",
		title: "Full Stack Developer",
		location: "Madrid, Spain",
		email: "herrerofernando.94@gmail.com",
		// phone: "",
		linkedin: "https://www.linkedin.com/in/fernando-herrero-nunez/",
		github: "https://github.com/Fernando-Herrero",
	},
	summary: `Full Stack Developer with experience in web development using modern technologies like React, and JavaScript.
With almost 4 years living abroad, I have developed strong self-improvement skills and resilience. Passionate about continuous growth and teamwork to achieve common goals.
Specialties: React, HTML, CSS, JavaScript, TypeScript, Hexagonal Architecture, Web Fundamentals, and Artificial Intelligence.
Sports enthusiast, especially fitness and football.`,

	experience: [
		{
			id: "exp2",
			position: "Frontend Developer",
			company: "Minsait (Indra)",
			period: "Apr 2026 - Present",
			location: "Madrid, Spain",
			responsibilities: [
				"Full stack development in a Turborepo monorepo with Next.js and NestJS.",
				"Multi-tenant interfaces with React, TypeScript and Tailwind CSS: reusable components, Storybook and accessibility.",
				"Backend with NestJS, oRPC, Zod and MongoDB, with end-to-end typed contracts.",
				"Real-time integration between frontend and backend, with TanStack Query, TanStack Form and Radix UI.",
				"Coordination with design, systems and backend teams to agree on contracts and priorities.",
				"Development and deployment of the websites on election day, remotely or from the operations centre.",
				"Agile teamwork, with CI/CD and releases published with Changesets.",
			],
		},
		{
			id: "exp1",
			image: rocketLogo,
			position: "Frontend Developer",
			company: "Rocket418",
			period: "Dec 2022 - Jan 2026",
			location: "Madrid, Spain",
			responsibilities: [
				"Frontend development of www.uniformeazul.com using React, TypeScript, HTML, CSS, and JavaScript with a focus on clean, maintainable code.",
				"Implemented best practices for scalability, performance, and accessibility, continuously refactoring code to align with modern standards.",
				"Collaborated within a Scrum team, contributing to planning, code reviews, and continuous integration workflows via GitHub and CI/CD pipelines.",
				"Took initiative in guiding teammates, resolving technical blockers, and ensuring consistent architectural decisions across the frontend codebase.",
				"Adopted component-driven development with reusable UI patterns to improve development speed and consistency.",
			],
		},
	],

	education: [
		{
			id: "edu3",
			degree: "Additional backend training: Node.js, Express, PostgreSQL and MongoDB",
			location: "Madrid, Spain",
			period: "2026",
		},
		{
			id: "edu2",
			degree: "Master's degree in web and mobile programming + AI",
			institution: "Eleven Code School",
			location: "Madrid, Spain",
			period: "2021 - 2022",
		},
		{
			id: "edu1",
			degree: "Bachelor's Degree in Human Nutrition and Dietetics",
			institution: "Autonomous University of Madrid",
			location: "Madrid, Spain",
			period: "2014 – 2018",
		},
	],

	technicalSkills: [
		{ id: "skill1", name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
		{ id: "skill2", name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
		{ id: "skill3", name: "React", icon: SiReact, color: "#61DAFB" },
		{ id: "skill4", name: "Tailwind CSS", icon: SiTailwindcss, color: "#38B2AC" },
		// { id: "skill4", name: "React Native", icon: SiReact, color: "#61DAFB" },
		// { id: "skill5", name: "Node.js", icon: SiNodedotjs, color: "#339933" },
		// { id: "skill6", name: "Express.js", icon: SiExpress, color: "#000000" },
		{ id: "skill7", name: "Redux", icon: SiRedux, color: "#764ABC" },
		{ id: "skill8", name: "HTML5", icon: SiHtml5, color: "#E34F26" },
		{ id: "skill9", name: "CSS3", icon: SiCss3, color: "#1572B6" },
		{ id: "skill6", name: "Git", icon: SiGit, color: "#F05032" },
		{ id: "skill10", name: "GitHub", icon: SiGithub, color: "#181717" },
		{ id: "skill11", name: "Figma", icon: SiFigma, color: "#F24E1E" },
		{ id: "skill12", name: "Hexagonal Architecture", icon: FaCubes, color: "#6B7280" },
		// { id: "skill12b", name: "Testing", icon: SiTestinglibrary, color: "#E33332" },
		{ id: "skill13", name: "CI/CD", icon: FaRocket, color: "#EF4444" },
		{ id: "skill14", name: "Agile & Scrum Methodologies", icon: FaCheckCircle, color: "#10B981" },
		{ id: "skill15", name: "Clean Code and good Practices", icon: FaRegLightbulb, color: "#FBBF24" },
		{ id: "skill16", name: "Web Performance", icon: FaTachometerAlt, color: "#2563EB" },
	],

	languages: [
		{ id: "lang1", name: "Spanish", level: "Native", flag: "🇪🇸" },
		{ id: "lang2", name: "English", level: "Intermediate / Advanced", flag: "🇬🇧" },
	],
};
