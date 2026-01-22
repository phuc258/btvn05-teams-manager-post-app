import { createRoot } from "react-dom/client";
import "./styles/main.css";
import MainRoute from "./routes/MainRoute.tsx";

createRoot(document.getElementById("root")!).render(
   <MainRoute/>
);
