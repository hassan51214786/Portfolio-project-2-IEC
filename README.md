<p align="center">
  <img src="./cover.svg" alt="StudyPilot · IEC Portfolio Project 2 · Hassan Ali. Weekly planning and a 25-minute focus timer." width="100%">
</p>

<p align="center">
  <a href="https://hassan51214786.github.io/Portfolio-project-2-IEC/"><strong>Open portfolio ↗</strong></a> &nbsp; · &nbsp;
  <a href="https://studypilot-student-hub.lovable.app/"><strong>Original app</strong></a> &nbsp; · &nbsp;
  <a href="https://hassan51214786.github.io/Portfolio-project-2-IEC/source.html"><strong>Browse source</strong></a> &nbsp; · &nbsp;
  <a href="./StudyPilot-Portfolio.pdf">Presentation</a> &nbsp; · &nbsp;
  <a href="./StudyPilot-Knowledge-Base.txt">Knowledge base</a> &nbsp; · &nbsp;
  <a href="./assistant.md">Assistant setup</a>
</p>

# StudyPilot

**IEC Portfolio Project 2 · Hassan Ali**

I built StudyPilot for students who keep deadlines, weekly plans and study notes in different places. In one workspace, a student can pick an assignment, reserve time for it and start a 25-minute focus session.

[![The original StudyPilot dashboard with the next deadline, task totals and weekly study activity](./dashboard.png)](https://studypilot-student-hub.lovable.app/)

## Try the project

The original app is hosted on [Lovable](https://studypilot-student-hub.lovable.app/). The [portfolio demo](https://hassan51214786.github.io/Portfolio-project-2-IEC/#demo) is an independent implementation with its own data on this device.

| Feature | Try it |
| --- | --- |
| [Assignments](./assignments.png) | Add coursework with a due date and priority, search by course, then mark the task complete. |
| [Weekly planner](./planner.png) | Select a day, plan a session and check the total scheduled minutes. |
| Focus timer | Start, pause and resume a 25-minute block. A completed block adds to today’s focus time. |
| [Study guide](./StudyPilot-Knowledge-Base.txt) | Search for “active recall” to open the relevant source section. |

## How the assistant worked

The original Ask StudyPilot page embedded a Zapier chatbot. Retrieval-augmented generation (RAG) used relevant passages from a ten-section knowledge base to answer study questions. The chatbot had no access to private tasks or grades.

> **Availability** — The embedded Zapier chat displayed “Access is disabled” on 17 December 2026. The portfolio includes local keyword search over the source material, plus the recorded tests below. Local search does not call an AI model.

<details>
<summary><b>View the original chatbot test and configuration</b></summary>

[![StudyPilot Assistant answering an active recall question](./chat-test.png)](./chat-test.png)

[![Zapier instructions and the original focus timer test](./instructions.png)](./instructions.png)

</details>

## Original app source

[Browse all 84 source files](https://hassan51214786.github.io/Portfolio-project-2-IEC/source.html) · [Download the project](./StudyPilot-Source.zip) · [Chatbot embed](https://hassan51214786.github.io/Portfolio-project-2-IEC/source.html#src/routes/help.tsx)

The original app uses React, TypeScript, TanStack Start and Tailwind CSS. The archive preserves the routes, components, tests, configuration and dependency lockfile from Lovable revision `c255132`. It omits editor metadata and planning notes. A replacement book icon matches the app.

Extract the source archive and run the following inside its **StudyPilot** directory with Node.js 24.

```sh
npm install
npm test
npm run build
npm run dev
```

Both test suites passed with eight tests in total, and the production build completed.

## Run the portfolio locally

Download the repository, extract it and open [index.html](./index.html). The demo uses [plain JavaScript](./planner.js), HTML and CSS. It needs no backend, API keys, packages or build step. Browser storage is local to the current site and device. Clearing it removes saved entries.

The static portfolio and the original app run independently.

**More IEC work** &nbsp; · &nbsp; [QuickNotify, project 1](https://github.com/hassan51214786/portfolio-project-1IEC)

<sub>Hassan Ali · IEC · DM Sans is distributed under the [SIL Open Font License](./OFL.txt).</sub>
