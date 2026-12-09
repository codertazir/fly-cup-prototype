import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/HomePage";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/ar/")({
  head: () => pageHead("ar", "home"),
  component: () => <HomePage lang="ar" />,
});
