import { createFileRoute } from "@tanstack/react-router";

import { MenuPage } from "@/components/site/MenuPage";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/menu")({
  head: () => pageHead("en", "menu"),
  component: () => <MenuPage lang="en" />,
});
