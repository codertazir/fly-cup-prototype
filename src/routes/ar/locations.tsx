import { createFileRoute } from "@tanstack/react-router";

import { LocationsPage } from "@/components/site/LocationsPage";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/ar/locations")({
  head: () => pageHead("ar", "locations"),
  component: () => <LocationsPage lang="ar" />,
});
