export interface Project {
  name: string;
  description: string;
  tech: string;
  url?: string;
}

export const projects: Project[] = [
  {
    name: "YATA",
    description:
      "Financial-awareness mobile app — swipe through your transactions Tinder-style, link banks with Plaid, and get nudged when a spending app opens. Includes a custom Android plugin for real-time foreground-app detection.",
    tech: "Ionic React · Capacitor · Java · Plaid",
  },
  {
    name: "OpusWeb",
    description:
      "ERP for a real translation-services company — client management, HR, project tracking, and automated invoicing on a microservices backend. Capstone project, shipped to BG Communications.",
    tech: "Spring Boot · MS SQL Server · Docker",
  },
  {
    name: "Butler",
    description:
      "Condo management for tenants and admins — reservations, finances, and real-time notifications with role-based, multi-tenant access control.",
    tech: "MongoDB · Express · React · Node.js",
  },
];
