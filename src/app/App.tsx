import { useEffect } from "react";
import { RouterProvider } from "react-router";
import song from "../assests/audio/song.mp3";
import { router } from "./routes";

function App() {
  useEffect(() => {
    const audio = new Audio(song);
    audio.loop = true;
    audio.preload = "auto";

    const playAudio = () => {
      void audio.play().catch(() => {
        // Autoplay may be blocked; retry on first user interaction.
      });
    };

    const startOnInteraction = () => {
      playAudio();
      window.removeEventListener("click", startOnInteraction);
      window.removeEventListener("touchstart", startOnInteraction);
      window.removeEventListener("keydown", startOnInteraction);
    };

    playAudio();
    window.addEventListener("click", startOnInteraction);
    window.addEventListener("touchstart", startOnInteraction);
    window.addEventListener("keydown", startOnInteraction);

    return () => {
      audio.pause();
      audio.currentTime = 0;
      window.removeEventListener("click", startOnInteraction);
      window.removeEventListener("touchstart", startOnInteraction);
      window.removeEventListener("keydown", startOnInteraction);
    };
  }, []);

  return <RouterProvider router={router} />;
}

export default App;
