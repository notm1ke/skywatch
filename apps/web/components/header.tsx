"use client";

import Link from "next/link";

import { Searchbar } from "./search";
import { PixelTower } from "./ui/icons/pixel-tower";
import { usePageControls } from "~/lib/page";
import { ThemeToggle } from "./theme-toggle";
import { GitHubButton } from "./github-button";
import { HeaderEnvBadge } from "./header-env-badge";
import { AnimatedTabs, AnimatedTabItem } from "./ui/animated-tabs";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const NavLinks: AnimatedTabItem[] = [
	{ content: "Airspaces",  tabType: "airspaces",  href: "/",           hint: "1" },
	{ content: "Airports",   tabType: "airports",   href: "/airports",   hint: "2" },
	{ content: "Planes",     tabType: "airplanes",  href: "/planes",     hint: "3" },
	{ content: "Routing",    tabType: "routing",    href: "/routing",    hint: "4" },
	{ content: "TFRs",       tabType: "tfrs",       href: "/tfrs",       hint: "5" },
	{ content: "Waypoints",  tabType: "waypoints",  href: "/waypoints",  hint: "6" },
	{ content: "Statistics", tabType: "statistics", href: "/statistics", hint: "7" },
];

export const Header = () => {
	const router = useRouter();
	const { setActiveTab } = usePageControls();
	const [showHints, setShowHints] = useState(false);
	const headerRef = useRef<HTMLElement>(null);

	// Publish the real header + tab bar height so page-height math (--page-height) isn't a guess.
	useEffect(() => {
		const el = headerRef.current;
		if (!el) return;

		const publish = () => document.documentElement.style.setProperty("--app-chrome-height", `${el.offsetHeight}px`);
		publish();

		const observer = new ResizeObserver(publish);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const isInputFocused = () => {
			const el = document.activeElement;
			return (
				el instanceof HTMLInputElement ||
				el instanceof HTMLTextAreaElement ||
				el instanceof HTMLSelectElement ||
				(el as HTMLElement)?.isContentEditable
			);
		};

		const handleKeyDown = (e: KeyboardEvent) => {
			if (isInputFocused()) return;
			if (e.key === "Alt") setShowHints(true);
			if (e.altKey) {
				const m = e.code.match(/^Digit([1-7])$/);
				if (m) {
					e.preventDefault();
					const item = NavLinks[parseInt(m[1]) - 1];
					setActiveTab(item.tabType);
					router.push(item.href);
				}
			}
		};

		const handleKeyUp = (e: KeyboardEvent) => {
			if (e.key === "Alt") setShowHints(false);
		};

		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("keyup", handleKeyUp);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("keyup", handleKeyUp);
		};
	}, [setActiveTab, router]);

	return (
		<header ref={headerRef} className="border-b dark:border-zinc-800 bg-background">
			<div className="flex h-(--header-height) items-center px-5 justify-between">
				<Link prefetch href="/" onClick={() => setActiveTab("airspaces")}>
					<div className="flex items-center gap-2 cursor-pointer">
						{/* up 1 icon pixel: the box is centred, but the tower's body sits low in it (the plane fills the top) */}
						<PixelTower className="-translate-y-[1.5px]" />
						{/* Geist Pixel at 23.03px: one font pixel is 76/1000 em = 1.75px, between the crisp 1.5px (19.74px) and 2px
						    (26.32px) sizes, so edges can soften a little. Geist Pixel has no weight axis: the text-shadow, half a CSS px
						    (one device pixel at 2x) in the text color, thickens every stroke. The cap-height centre sits within ~0.2px
						    of the line box's centre at any leading, so it lines up with the flex-centred icon. */}
						<span className="font-pixel text-[23.03px] leading-[24px] font-normal [text-shadow:0.5px_0_0_currentColor]">Skywatch</span>
						<HeaderEnvBadge />
					</div>
				</Link>
				<div className="flex flex-items-center sm:gap-2">
					<Searchbar />
					<div className="sm:space-x-0.5">
						<ThemeToggle />
						<GitHubButton />
					</div>
				</div>
			</div>

			<div className="border-t dark:border-zinc-800">
				<AnimatedTabs
					items={NavLinks}
					defaultValue="/"
					showHints={showHints}
					onChange={item => setActiveTab(item.tabType)}
				/>
			</div>
		</header>
	)
};