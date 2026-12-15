type Step = {
  image: string;
  role: string;
  title: string;
  caption: string;
  operation?: string;
  scenario?: string;
};

export function screen(
  image: string,
  role: string,
  title: string,
  caption: string,
  operation?: string,
  scenario?: string,
): Step {
  return { image, role, title, caption, operation, scenario };
}

export type Workflow = { name: string; steps: Step[] };
