import { Todo } from "@/lib/types";

export const MOCK_TODOS: Todo[] = [
  {
    id: "1",
    title: "Debug vLLM Concurrency Issues",
    description:
      "Investigate why the LiteLLM proxy is dropping requests during peak GPU usage.",
    createdAt: "2026-02-07T09:00:00Z",
    isCompleted: false,
  },
  {
    id: "2",
    title: "Laundry Tracker: Implement SSE",
    description:
      "Set up Server-Sent Events in the Go backend to push real-time machine status updates to the Next.js frontend.",
    createdAt: "2026-02-06T14:30:00Z",
    isCompleted: true,
  },
  {
    id: "3",
    title: "Review Complex Analysis Notes",
    description:
      "Prepare for the upcoming quiz on Residue Theorem and contour integration.",
    createdAt: "2026-02-07T10:15:00Z",
    isCompleted: false,
  },
  {
    id: "",
    title: "Refactor Tailscale Routing",
    description:
      "Ensure the NGINX reverse proxy is correctly routing traffic to Docker containers over the Tailscale mesh.",
    createdAt: "2026-02-05T22:00:00Z",
    isCompleted: true,
  },
  {
    id: "5",
    title: "CSES Problem Set: Tree Algorithms",
    description:
      "Solve 'Tree Matching' and 'Tree Diameter' using dynamic programming on trees.",
    createdAt: "2026-02-07T13:45:00Z",
    isCompleted: false,
  },
  {
    id: "6",
    title: "Update Resume LaTeX",
    description:
      "Add the latest AI Game Hackathon project and refine the formatting for the development role application.",
    createdAt: "2026-02-07T11:00:00Z",
    isCompleted: false,
  },
];
