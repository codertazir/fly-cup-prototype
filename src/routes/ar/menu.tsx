import { createFileRoute } from "@tanstack/react-router";

import { MenuPage } from "@/components/site/MenuPage";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/ar/menu")({
  head: () => pageHead("ar", "menu"),
  component: () => <MenuPage lang="ar" />,
});
