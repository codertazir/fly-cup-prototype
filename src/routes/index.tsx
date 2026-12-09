import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/HomePage";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => pageHead("en", "home"),
  component: () => <HomePage lang="en" />,
});
