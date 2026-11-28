import InfoCard from "../../components/InfoCard";
import HeroArt from "../../components/HeroArt";

export default function Care() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">The basics</p>
          <h2>Keep it <span className="hl">alive.</span></h2>
          <p>Simple habits that keep most houseplants healthy.</p>
        </div>
        <HeroArt />
      </section>

      <section className="stack">
        <InfoCard
          title="Watering"
          description="Check the soil with your finger. If the top inch is dry, water. Overwatering is the most common cause of plant death."
        />
        <InfoCard
          title="Light"
          description="Most houseplants like bright, indirect light. Direct afternoon sun can burn leaves. Rotate pots so they grow evenly."
        />
        <InfoCard
          title="Soil and Pots"
          description="Use a pot with drainage holes and well-draining potting mix. Soil that stays soggy rots the roots."
        />
        <InfoCard
          title="Fertilizer"
          description="Feed lightly during the growing season, about once a month, with diluted fertilizer. Skip it when growth slows."
        />
        <InfoCard
          title="Repotting"
          description="Repot when roots grow out of the drainage holes, usually every 1 to 2 years. Choose a pot one size larger."
        />
        <InfoCard
          title="Pests and Problems"
          description="Yellow leaves often mean too much water. Check leaf undersides for pests and wipe leaves with a damp cloth."
        />
      </section>
    </>
  );
}