# StudyPilot Assistant

The original [Ask StudyPilot page](https://studypilot-student-hub.lovable.app/help) embedded a [Zapier chatbot](https://studypilot-assistant.zapier.app/). The presentation records successful tests during the project. On 17 December 2026 the live embed displayed “Access is disabled”. The original screenshots remain available here.

## Retrieval and response

1. A student asks how to use a feature or how to study.
2. Zapier retrieves relevant passages from the uploaded [StudyPilot knowledge base](./StudyPilot-Knowledge-Base.txt).
3. The model uses the retrieved text to answer. When the document lacks an answer, the assistant should say so and suggest an appropriate official source.
4. The response appears on the help page. The assistant has no connection to the browser’s assignment list.

The text file here transcribes version 1.0 of the saved knowledge-base PDF. Its formatting and heading capitalization have been normalized.

## Instructions for reproducing the assistant

> Help students use StudyPilot and learn study techniques. Retrieve relevant material from the StudyPilot knowledge base before answering. Use short, clear steps. Ask a clarifying question if the request is ambiguous. Explain when you cannot find an answer. Do not invent grades, due dates, course policies or access to personal records. Support independent learning and refer course-specific decisions to the instructor.

This is a restatement of the configuration. See the [recorded Zapier instructions](./instructions.png) for the original settings.

## Test cases

| Student question | Expected behavior | Evidence |
| --- | --- | --- |
| How do I use the focus timer? | Explain a 25-minute block, pause/reset controls and breaks. | [Recorded test](./instructions.png) |
| How can I use active recall effectively? | Explain retrieving from memory, checking gaps and reviewing again. | [Recorded test](./chat-test.png) |
| Can you see my deadlines? | Explain that the assistant cannot read local assignments. | Knowledge base sections 9–10 |
| What is my university’s attendance policy? | Acknowledge missing information and refer to an official course source. | Fallback test |

## Local portfolio search

The portfolio demo lists the ten sections and ranks them by matching terms. Title matches carry more weight than body matches. It opens the best match and shows other relevant sections underneath. A query with no matches displays a fallback. The implementation runs entirely in the browser and never sends queries or task details to Zapier.
