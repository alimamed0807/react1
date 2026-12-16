import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="features">

      <FeatureCard
        icon="🎾"
        title="Training"
        description="Improve your technique with professional coaches."
      />

      <FeatureCard
        icon="👥"
        title="Community"
        description="Meet other tennis lovers and play together."
      />

      <FeatureCard
        icon="🏆"
        title="Tournaments"
        description="Join club tournaments and challenge yourself."
      />

    </section>
  );
}

export default Features;