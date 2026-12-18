/**
 * Original 12×12 pixel-art icon set, drawn as ASCII grids and rendered as
 * crisp SVG rects (no image files, scales without blur).
 * Palette keys: k ink · w white · r tomato · y marigold · t teal · g forest · m mint · l lilac · b sky · p paper
 */

const C: Record<string, string> = {
  k: "#1f1e1a", w: "#fffaf0", r: "#e4572e", y: "#f2a93b", t: "#1f6f6e", g: "#21402f",
  m: "#7fb8a4", l: "#b9a6f2", b: "#9cc7e8", p: "#ebe1cc", d: "#b8371f",
};

export const ICONS = {
  home: [
    "....kkkk....", "...kyyyyk...", "..kyyyyyyk..", ".kyyyyyyyyk.", "kkkkkkkkkkkk", ".kwwwwwwwwk.",
    ".kwbbwwrrwk.", ".kwbbwwrrwk.", ".kwwwwwrrwk.", ".kwwwwwrrwk.", ".kkkkkkkkkk.", "............",
  ],
  folder: [
    "............", "kkkkk.......", "kyyyyk......", "kyyyyykkkkkk", "kyyyyyyyyyyk", "kkkkkkkkkkkk",
    "kyyyyyyyyyyk", "kyyyyyyyyyyk", "kyyyyyyyyyyk", "kyyyyyyyyyyk", "kkkkkkkkkkkk", "............",
  ],
  card: [
    "............", "kkkkkkkkkkkk", "kwwwwwwwwwwk", "kwkkkwwwwwwk", "kwkmkwkkkkwk", "kwkkkwwwwwwk",
    "kwwwwwkkkwwk", "kwrrrwwwwwwk", "kwwwwwkkkkwk", "kwwwwwwwwwwk", "kkkkkkkkkkkk", "............",
  ],
  case: [
    "............", "....kkkk....", "....k..k....", "kkkkkkkkkkkk", "krrrrrrrrrrk", "krrrrrrrrrrk",
    "kkkkkyykkkkk", "krrrrkkrrrrk", "krrrrrrrrrrk", "krrrrrrrrrrk", "kkkkkkkkkkkk", "............",
  ],
  flask: [
    "....kkkk....", "....kwwk....", "....kwwk....", "....kwwk....", "...kwwwwk...", "..kwwwwwwk..",
    ".kmmmmmmmmk.", ".kmmwmmmmmk.", "kmmmmmmwmmmk", "kmmmmmmmmmmk", ".kkkkkkkkkk.", "............",
  ],
  doc: [
    "..kkkkkkk...", "..kwwwwwkk..", "..kwwwwwkwk.", "..kwwwwwkkkk", "..kwkkkwwwwk", "..kwwwwwwwwk",
    "..kwkkkkkwwk", "..kwwwwwwwwk", "..kwkkkkwwwk", "..kwwwwwwwwk", "..kkkkkkkkkk", "............",
  ],
  mail: [
    "............", "............", "kkkkkkkkkkkk", "kkwwwwwwwwkk", "kwkwwwwwwkwk", "kwwkwwwwkwwk",
    "kwwwkrrkwwwk", "kwwwwkkwwwwk", "kwwwwwwwwwwk", "kkkkkkkkkkkk", "............", "............",
  ],
  bot: [
    ".....kk.....", ".....rr.....", "..kkkkkkkk..", ".kyyyyyyyyk.", ".kykkykkkyk.", ".kykbykbkyk.",
    ".kyyyyyyyyk.", ".kyykkkkyyk.", ".kyyyyyyyyk.", "..kkkkkkkk..", "...kt..tk...", "...kk..kk...",
  ],
  star: [
    ".....kk.....", ".....yk.....", "....kyyk....", "kkkkkyykkkkk", "kyyyyyyyyyyk", ".kyyyyyyyyk.",
    "..kyyyyyyk..", "..kyyyyyyk..", ".kyyykkyyyk.", ".kyyk..kyyk.", "kkkk....kkkk", "............",
  ],
  radar: [
    "...kkkkkk...", "..kggggggk..", ".kgmmggggmk.", "kgmggmgggggk", "kggggmmggggk", "kgggggkmmggk",
    "kggggggkggrk", "kgggggggggrk", "kgmggggggggk", ".kgggggggmk.", "..kggggggk..", "...kkkkkk...",
  ],
  brush: [
    "........kkk.", ".......kyyk.", "......kyyk..", ".....kyyk...", "....kkkk....", "...krrk.....",
    "..krrrk.....", "..krrk......", ".krrk.......", "krrk........", "kkk.........", "............",
  ],
  leaf: [
    "............", "....kk..kk..", "...kmmkkmmk.", "...kmmmmmmk.", "....kmmmmk..", ".....kmmk...",
    "..kkkkkkkkk.", "..kllllllk..", "..kllllllk..", "...kllllk...", "....kkkk....", "............",
  ],
  graph: [
    "kkk.....kkk.", "kyk.....kyk.", "kkkk...kkkk.", "...kk.kk....", "....kkk.....", "....krk.....",
    "....kkk.....", "...kk.kk....", "kkkk...kkkk.", "ktk.....kbk.", "kkk.....kkk.", "............",
  ],
  pencil: [
    "........kk..", ".......krrk.", "......kyykk.", ".....kyyyk..", "....kyyyk...", "...kyyyk....",
    "..kyyyk.....", ".kwwyk......", ".kwwk.......", "kkkk........", "............", "............",
  ],
  chat: [
    "............", ".kkkkkkkkkk.", "kbbbbbbbbbbk", "kbkkbbkkkbbk", "kbbbbbbbbbbk", "kbkkkkbkkbbk",
    "kbbbbbbbbbbk", ".kkkbbkkkkk.", "...kbk......", "...kk.......", "............", "............",
  ],
  gear: [
    ".....kk.....", "..kk.kk.kk..", "..kkkkkkkk..", "...kttttk...", "kkkttkkttkkk", "kkktk..ktkkk",
    "...tk..kt...", "kkkttkkttkkk", "..kttttttk..", "..kkkkkkkk..", "..kk.kk.kk..", ".....kk.....",
  ],
  hand: [
    "....k.k.....", "...kwkwkk...", "...kwkwkwk..", "...kwkwkwk..", "k..kwwwwwk..", "kk.kwwwwwk..",
    "kwkkwwwwwk..", ".kwwwwwwwk..", "..kwwwwwk...", "...kllllk...", "...kllllk...", "...kkkkkk...",
  ],
  eye: [
    "............", "............", "...kkkkkk...", "..kwwwwwwk..", ".kwwkkkkwwk.", "kwwkttwtkwwk",
    "kwwkttttkwwk", ".kwwkkkkwwk.", "..kwwwwwwk..", "...kkkkkk...", "............", "............",
  ],
  drop: [
    ".....kk.....", "....kbbk....", "....kbbk....", "...kbbbbk...", "..kbbbbbbk..", "..kbwbbbbk..",
    ".kbwbbbbbbk.", ".kbwbbbbbbk.", ".kbbbbbbbbk.", "..kbbbbbbk..", "...kkkkkk...", "............",
  ],
  pin: [
    "...kkkkk....", "..krrrrrk...", ".krrwwwrrk..", ".krwkkkwrk..", ".krwkkkwrk..", ".krrwwwrrk..",
    "..krrrrrk...", "...krrrk....", "...krrrk....", "....krk.....", ".....k......", "............",
  ],
  sprout: [
    "............", "..kkk..kkk..", ".kmmmkkmmmk.", "..kmmmmmmk..", "....kkmk....", "......kk....",
    "......kk....", "..kkkkkkkk..", "..krrrrrrk..", "...krrrrk...", "...kkkkkk...", "............",
  ],
  moon: [
    "....kkkk....", "..kkllllk...", ".kllllkk....", ".kllllk.....", "kllllk......", "kllllk...k..",
    "kllllk..kyk.", "klllllk..k..", ".kllllllkk..", ".kkllllllk..", "...kkkkkk...", "............",
  ],
  heart: [
    "............", ".kkk...kkk..", "krrrk.krrrk.", "krwrrkrrrrk.", "krrrrrrrrrk.", "krrrrrrrrrk.",
    ".krrrrrrrk..", "..krrrrrk...", "...krrrk....", "....krk.....", ".....k......", "............",
  ],
  notebook: [
    "..kkkkkkkkk.", ".kkrrrrrrrrk", "..krrrrrrrrk", ".kkrkkkkkkrk", "..krkwwwwkrk", ".kkrkkkkkkrk",
    "..krrrrrrrrk", ".kkrrrrrrrrk", "..krrrrrrrrk", ".kkrrrrrrrrk", "..kkkkkkkkkk", "............",
  ],
  arrow: [
    "............", "......k.....", "......kk....", "......kyk...", "kkkkkkkyyk..", "kyyyyyyyyyk.",
    "kyyyyyyyyyk.", "kkkkkkkyyk..", "......kyk...", "......kk....", "......k.....", "............",
  ],
} satisfies Record<string, string[]>;

export type IconName = keyof typeof ICONS;

export default function PixelIcon({
  name,
  size = 24,
  className = "",
  title,
}: {
  name: IconName;
  size?: number;
  className?: string;
  title?: string;
}) {
  const grid = ICONS[name];
  const rects: React.ReactNode[] = [];
  grid.forEach((row, y) => {
    // merge horizontal runs of the same colour into one rect
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === ".") { x++; continue; }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={C[ch]} />);
      x += w;
    }
  });
  return (
    <svg
      viewBox="0 0 12 12"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={`inline-block shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {rects}
    </svg>
  );
}
