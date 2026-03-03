import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { EventDetail } from "./pages/EventDetail";
import { HostEvent } from "./pages/HostEvent";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "event/:id", Component: EventDetail },
      { path: "host", Component: HostEvent },
      { path: "*", Component: NotFound },
    ],
  },
]);