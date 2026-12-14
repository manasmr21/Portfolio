# Manas Manthan Rout — portfolio

This Next.js App Router project runs independently of the original HTML in `../inspo`. It uses TypeScript and plain CSS. The architecture playground runs in the browser and simulates requests locally.

## Local development

Use Node.js 24 and npm. Run these commands from `frontend` in PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [localhost:3000](http://localhost:3000). On macOS or Linux use `npm` in place of `npm.cmd`.

## Production check

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

## Editing the portfolio

- Edit the main sections in `app/page.tsx` and project previews and case studies in `app/projects.tsx`.
- Change the email address or résumé path in `app/contact.ts`. The downloadable PDF lives in `public/` and includes contact information.
- Edit the shared layout and theme in `app/globals.css`. The playground has its own styles in `app/systems/playground.css`.

## Systems playground

Choose a project, operation and scenario, then select **Run**. The architecture view and timeline share playback progress. Select a node or timeline entry to pause and inspect it. Press Escape to close the dialog, then select **Resume**. The default demo starts once when it comes into view. Reduced motion disables autoplay and packet animation.

The simulations use local sample data. They never contact the project APIs, open serial ports, send mail or connect to a socket.

- Edit operations and scenarios in `app/systems/kojin.ts` and `app/systems/grievance.ts`. Keep examples synthetic and omit credentials and personal data.
- Define nodes with unique slots in the 3 × 3 grid described in `app/systems/model.ts`. Each step targets a slot or an array of slots for concurrent work. Repeating a slot advances the log without drawing a connection back to itself.
- Put the normal route first. The diagram shows skipped connections from that route as dashed lines and adds any alternate connections used by the selected scenario.
- The controls live in `app/playground.tsx`. Playback timing lives in `app/systems/use-playback.ts`, and `app/systems/diagram.tsx` renders both views.
