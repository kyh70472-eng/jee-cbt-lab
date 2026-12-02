export type View =
  | { type: "home" }
  | { type: "search" }
  | { type: "library" }
  | { type: "album"; id: string }
  | { type: "artist"; id: string }
  | { type: "playlist"; id: string }
  | { type: "liked" }
  | { type: "queue" };

export const viewKey = (v: View) => (v.type === "album" || v.type === "artist" || v.type === "playlist" ? `${v.type}:${v.id}` : v.type);

export const isTab = (v: View) => v.type === "home" || v.type === "search" || v.type === "library";
