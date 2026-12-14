import { cn } from "cnfast";

/**
 * A 31x20 pixel control tower with a plane orbiting it: `#` is a lit pixel. The ring passes behind the cab and in front
 * of the legs (a 1px gap is cut where it crosses), and the plane flies off its end, up and to the right.
 * Card 18 of the icon lab (`wireframes/icon-lab`), with one row taken out of the legs so it sits lower in the header.
 */
const GRID = [
	"..............................#",
	".............................#.",
	"...........................##..",
	"..........###...........#####..",
	"...........#..............##...",
	"...........#.............#.#...",
	"....###############....##..#...",
	"....###############....##......",
	".....#...#...#...#.............",
	".....#...#...#...#...#.........",
	"......#..#...#..#...##.........",
	"......##########..####.........",
	".###...#######...####..........",
	"##......##.....####............",
	"#.......#....#####.............",
	"..........######...............",
	"#......#######.................",
	"###########....................",
	"..######.....##................",
	"......###########..............",
];

const W = GRID[0].length;
const H = GRID.length;

/** One path of 1x1 squares, so the whole icon is a single DOM node. */
const PATH = GRID.flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("");

/** The pixel tower in `currentColor`, 1.5px per pixel (46.5x30px). */
export const PixelTower: React.FC<{ className?: string }> = ({ className }) => (
	<svg
		viewBox={`0 0 ${W} ${H}`}
		aria-hidden
		className={cn("h-[30px] w-[46.5px] shrink-0", className)}
		fill="currentColor"
		shapeRendering="crispEdges"
	>
		<path d={PATH} />
	</svg>
);
