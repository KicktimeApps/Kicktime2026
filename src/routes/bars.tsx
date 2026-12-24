import { createFileRoute, redirect } from "@tanstack/react-router";

/** Die Public-Viewing-Seite gibt es seit dem Ende der WM nicht mehr – alte Links landen auf der Startseite. */
export const Route = createFileRoute("/bars")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
