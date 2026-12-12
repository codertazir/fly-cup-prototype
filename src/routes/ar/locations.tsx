import { createFileRoute, redirect } from "@tanstack/react-router";

// The branches now live at the bottom of the home page; keep old links working.
export const Route = createFileRoute("/ar/locations")({
  beforeLoad: () => {
    throw redirect({ to: "/ar", hash: "branches", statusCode: 301 });
  },
});
