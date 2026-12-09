import { createFileRoute } from "@tanstack/react-router";

import { LocationsPage } from "@/components/site/LocationsPage";
import { pageHead } from "@/lib/site-content";

export const Route = createFileRoute("/locations")({
  head: () => pageHead("en", "locations"),
  component: () => <LocationsPage lang="en" />,
});
