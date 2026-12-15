import { projects } from "../../project-data";
import { CaseStudy } from "../case-study";
import Walkthrough from "../walkthrough";
import { flows } from "./flows";

export const metadata = {
  title: projects.pos.title + " — Manas Manthan Rout",
  description: projects.pos.summary,
};

export default function KojinPage() {
  return (
    <CaseStudy id="pos">
      <Walkthrough project="kojin" flows={flows} />
    </CaseStudy>
  );
}
