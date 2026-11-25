export default function Home() {
  return (
    <section className="home-hero">
      <h1 className="home-title">
        Welcome to <span className="home-title-accent">ABC Monitoring!</span>
      </h1>
      <p className="home-line home-line-bold">
        We are the greatest and latest on Earth!
      </p>
      <p className="home-line">
        We use the most cutting edge technologies to monitor your devices.
      </p>
      <p className="home-line">
        We are ranked best in Customer Satisfaction.
      </p>
      <div className="home-badges">
        <span className="home-badge home-badge-blue">24/7 Monitoring</span>
        <span className="home-badge home-badge-teal">Real-time Alarms</span>
        <span className="home-badge home-badge-amber">AI Powered Insights</span>
      </div>
    </section>
  );
}
