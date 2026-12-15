/** Single source for the signed-in user. Replace with your auth session. */
export const currentUser = {
  name: "Nicolaus Zilibanda",
  shortName: "Nicolaus",
  employeeId: "EMP001",
  role: "Community Development Officer",
  roleShort: "Community Officer",
  avatar: "",
};

export const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
