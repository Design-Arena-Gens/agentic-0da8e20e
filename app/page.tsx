import { SceneCard } from "./components/SceneCard";
import { ScrollToTopButton } from "./components/ScrollToTopButton";

const scenes = [
  {
    role: "Child",
    title: "Mommy, Mommy",
    lines: [
      "Mommy, mommy, come and help me, please.",
      "I see a zombie. They're so scary.",
      "I cannot sleep alone in the dark.",
      "I need you here, Mommy. Come to me, please.",
    ],
  },
  {
    role: "Mom",
    title: "A Gentle Song",
    lines: [
      "Baby, baby, I'm here. Don't worry.",
      "Turn on the lights. It's nothing there, you see.",
      "Zombies don't exist. They are not real.",
      "It was just a bad dream. Come back to sleep.",
      "[Music]",
    ],
    emphasis: [4],
  },
  {
    role: "Child",
    title: "Daddy, Daddy",
    lines: [
      "Daddy, daddy, come and help me, please.",
      "I see a ghost there. It's so scary.",
      "I can now sleep alone in the dark.",
      "I need you here, daddy. Come to me, please.",
    ],
  },
  {
    role: "Dad",
    title: "Lights On",
    lines: [
      "Baby, baby, I'm here. Don't worry.",
      "Turn on the lights. Is nothing there.",
      "You see those don't this day are not real.",
      "It was just a bad dream. Come back to sleep.",
      "[Music]",
    ],
    emphasis: [4],
  },
  {
    role: "Parents",
    title: "Together",
    lines: [
      "Baby, baby, I'm here. Don't worry.",
      "Turn on the lights. It's nothing. You see",
      "Monsters or eggs I had.",
      "It was just a bad dream. Come back to sleep.",
      "Look.",
      "Oh.",
      "[Music]",
    ],
    emphasis: [6],
  },
];

const starPositions = Array.from({ length: 32 }, (_, index) => {
  const goldenAngle = 137.508;
  const angle = (index + 1) * goldenAngle;
  const radius = 0.35 + ((index % 8) * 0.035);
  const top = (Math.sin(angle) * 0.5 + 0.5) * 100;
  const left = (Math.cos(angle) * 0.5 + 0.5) * 100;
  return {
    top: `${top.toFixed(2)}%`,
    left: `${left.toFixed(2)}%`,
    delay: `${(index % 7) * 0.45}s`,
  };
});

export default function Page() {
  return (
    <main>
      <div className="story-shell">
        <section className="story-hero">
          <div className="stars" aria-hidden="true">
            {starPositions.map((coords, index) => (
              <span
                className="star"
                key={index}
                style={{
                  top: coords.top,
                  left: coords.left,
                  animationDelay: coords.delay,
                }}
              />
            ))}
          </div>
          <div className="glow" aria-hidden="true" />
          <h1>Bedtime Bravery</h1>
          <p>
            A soft, reassuring dialogue between little dreamers and their parents, with gentle
            reminders that monsters are make-believe and love is always nearby.
          </p>
        </section>
        <section className="scenes" aria-live="polite">
          {scenes.map((scene, index) => (
            <SceneCard key={index} {...scene} />
          ))}
        </section>
        <footer className="action-strip">
          <div>
            <strong>Bedtime tip:</strong> Keep a night light handy and hum along to this lullaby whenever the
            dark feels a little too big.
          </div>
          <ScrollToTopButton />
        </footer>
      </div>
    </main>
  );
}
