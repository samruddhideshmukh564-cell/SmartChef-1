import { HeartHandshake, Leaf, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container about-grid">
        <div className="about-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
            alt="Warm restaurant dining table"
            loading="lazy"
          />
        </div>

        <div>
          <span className="section-tag">About Us</span>
          <h2 className="section-title">Food Brings Everyone Together</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            At Food Explorer, we believe every meal should be a delicious
            experience. We bring together a collection of mouth-watering dishes,
            desserts and refreshing beverages to make discovering your next
            favourite meal simple and enjoyable.
          </p>

          <div className="about-pillars">
            <div className="about-pillar">
              <div className="about-pillar-icon">
                <HeartHandshake size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: '3px' }}>
                  Our Mission
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Connecting food lovers with memorable flavours through a warm,
                  effortless ordering experience.
                </p>
              </div>
            </div>

            <div className="about-pillar">
              <div className="about-pillar-icon">
                <Leaf size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: '3px' }}>
                  Quality Ingredients
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Every dish is crafted with handpicked produce, authentic spices,
                  and pure Belgian chocolate.
                </p>
              </div>
            </div>

            <div className="about-pillar">
              <div className="about-pillar-icon">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: '3px' }}>
                  Delicious Experiences
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  From late-night chocolate cravings to family pizza feasts, we
                  deliver joy in every box.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
