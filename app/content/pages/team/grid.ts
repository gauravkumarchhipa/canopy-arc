import raw from "./grid.json";

export type TeamGridContent = typeof raw;
export type TeamMember = TeamGridContent["members"][number];
export const teamGrid: TeamGridContent = raw;
