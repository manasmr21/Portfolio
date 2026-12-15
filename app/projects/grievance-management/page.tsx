import { projects } from "../../project-data";
import { CaseStudy } from "../case-study";
import Walkthrough from "../walkthrough";
import { flows } from "./flows";

export const metadata = {
  title: projects.grievance.title + " — Manas Manthan Rout",
  description: projects.grievance.summary,
};

export default function GrievancePage() {
  return (
    <CaseStudy id="grievance">
      <Walkthrough project="grievance" flows={flows} />
    </CaseStudy>
  );
}
