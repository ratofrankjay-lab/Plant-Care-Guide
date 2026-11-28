import InfoCard from "../components/InfoCard";
import HeroArt from "../components/HeroArt";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Beginner houseplants</p>
          <h2>Grow something <span className="hl">green.</span></h2>
          <p>Six easy plants for beginners, with simple notes on light and care.</p>
        </div>
        <HeroArt />
      </section>

      <section className="grid">
        <InfoCard
          title="Snake Plant"
          tag="Easy · Low light"
          description="Very hard to kill. Let the soil dry out fully between waterings and avoid soggy pots."
        />
        <InfoCard
          title="Pothos"
          tag="Easy · Indirect light"
          description="A fast-growing vine that tolerates low light. Water when the top inch of soil feels dry."
        />
        <InfoCard
          title="Aloe Vera"
          tag="Easy · Bright light"
          description="Stores water in its leaves, so water deeply but rarely. Needs a pot with good drainage."
        />
        <InfoCard
          title="Peace Lily"
          tag="Medium · Low to medium light"
          description="Leaves droop when thirsty, which makes it easy to know when to water. Prefers humid spots."
        />
        <InfoCard
          title="Spider Plant"
          tag="Easy · Indirect light"
          description="Produces baby plantlets you can replant. Keep the soil lightly moist but not wet."
        />
        <InfoCard
          title="Monstera"
          tag="Medium · Bright indirect light"
          description="Large split leaves make it a popular indoor plant. Water when the top few inches of soil are dry."
        />
      </section>
    </>
  );
}