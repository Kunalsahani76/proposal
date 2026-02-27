import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Story } from "./pages/Story";
import { Gallery } from "./pages/Gallery";
import { Memories } from "./pages/Memories";
import { Proposal } from "./pages/Proposal";
import { Success } from "./pages/Success";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "story", Component: Story },
      { path: "gallery", Component: Gallery },
      { path: "memories", Component: Memories },
      { path: "proposal", Component: Proposal },
      { path: "success", Component: Success },
    ],
  },
]);
