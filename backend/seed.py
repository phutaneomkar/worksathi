from database import engine, SessionLocal, Base
from models import Category, Testimonial, PricingInsight

def seed_data():
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    # Check if we already have data
    if db.query(Category).first() is not None:
        print("Database already seeded.")
        db.close()
        return

    print("Seeding database...")

    # Categories
    categories = [
        Category(title="AI Services", icon_name="Cpu", count="4.8/5", description="294 skills"),
        Category(title="Development & IT", icon_name="Code2", count="4.85/5", description="1,853 skills"),
        Category(title="Design & Creative", icon_name="Palette", count="4.91/5", description="968 skills"),
        Category(title="Sales & Marketing", icon_name="Megaphone", count="4.77/5", description="392 skills"),
        Category(title="Writing & Translation", icon_name="FileText", count="4.92/5", description="505 skills"),
        Category(title="Admin & Support", icon_name="Briefcase", count="4.77/5", description="508 skills"),
        Category(title="Finance & Accounting", icon_name="Coins", count="4.79/5", description="214 skills"),
        Category(title="Legal", icon_name="Scale", count="4.85/5", description="133 skills"),
        Category(title="HR & Training", icon_name="Users", count="4.77/5", description="120 skills"),
        Category(title="Engineering & Architecture", icon_name="Wrench", count="4.85/5", description="650 skills"),
    ]
    db.add_all(categories)

    # Testimonials (6 from Upwork mockup layout)
    testimonials = [
        Testimonial(
            quote="\"Upwork allowed us to find freelancers with specific expertise that would be hard to find locally. We hired a developer who built our entire backend in a fraction of the time.\"",
            author="Alexandra S.",
            role="CTO",
            company_name="TechCorp",
            image_url="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120",
            rating=5.0
        ),
        Testimonial(
            quote="\"The quality of talent on Upwork is outstanding. We've built an entire remote team of designers and writers who have helped us scale our content marketing by 3x.\"",
            author="David M.",
            role="VP of Marketing",
            company_name="SaaSify",
            image_url="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120",
            rating=5.0
        ),
        Testimonial(
            quote="\"We were skeptical at first, but the platform makes it so easy to review portfolios, message candidates, and manage payments. It's been a game changer for our operations.\"",
            author="Maria K.",
            role="Founder",
            company_name="Bloom Studio",
            image_url="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120",
            rating=5.0
        ),
        Testimonial(
            quote="\"I can find top-tier experts for short-term projects without the overhead of full-time hiring. The cost estimate calculator was spot on and saved us thousands.\"",
            author="John D.",
            role="Product Manager",
            company_name="DevFlow",
            image_url="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120",
            rating=5.0
        ),
        Testimonial(
            quote="\"The billing is transparent, the interface is smooth, and we get high-quality proposals within hours of posting a job. We highly recommend Upwork for any size project.\"",
            author="Sarah L.",
            role="Operations Director",
            company_name="GrowthCo",
            image_url="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120",
            rating=5.0
        ),
        Testimonial(
            quote="\"We've hired for design, translation, and development. Every freelancer has been professional, responsive, and delivered exactly what we needed.\"",
            author="Michael T.",
            role="CEO",
            company_name="global.io",
            image_url="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120&h=120",
            rating=5.0
        ),
    ]
    db.add_all(testimonials)

    # Pricing Insights (Calculators)
    insights = [
        PricingInsight(
            skill_name="Full Stack Developer",
            hourly_low=35, hourly_mid=65, hourly_high=120,
            fixed_low=500, fixed_mid=2500, fixed_high=10000,
            description="Builds both the front-end and back-end of applications. Highly demanded for end-to-end development of custom platforms."
        ),
        PricingInsight(
            skill_name="UI/UX Designer",
            hourly_low=30, hourly_mid=55, hourly_high=95,
            fixed_low=400, fixed_mid=1800, fixed_high=7000,
            description="Creates user flows, mockups, and visual prototypes. Focuses on user-centric layouts and aesthetic visual branding."
        ),
        PricingInsight(
            skill_name="Content Writer",
            hourly_low=20, hourly_mid=40, hourly_high=80,
            fixed_low=100, fixed_mid=500, fixed_high=2000,
            description="Writes SEO-optimized blog posts, copy, and documentation. Essential for scaling organic audience traffic."
        ),
        PricingInsight(
            skill_name="AI Prompt Engineer",
            hourly_low=40, hourly_mid=80, hourly_high=150,
            fixed_low=600, fixed_mid=3000, fixed_high=12000,
            description="Designs and optimizes prompts for LLMs to generate high-quality text, code, or images. Leverages AI to boost operational output."
        ),
        PricingInsight(
            skill_name="Mobile App Developer",
            hourly_low=40, hourly_mid=75, hourly_high=130,
            fixed_low=800, fixed_mid=4000, fixed_high=15000,
            description="Creates native or cross-platform iOS and Android mobile apps. Specializes in responsive mobile UI and push notifications."
        ),
        PricingInsight(
            skill_name="Logo Designer",
            hourly_low=25, hourly_mid=50, hourly_high=90,
            fixed_low=150, fixed_mid=600, fixed_high=3000,
            description="Develops unique brand marks and logos. Delivers vector source files and brand guidelines for corporate identity."
        ),
        PricingInsight(
            skill_name="Video Editor",
            hourly_low=25, hourly_mid=45, hourly_high=85,
            fixed_low=200, fixed_mid=1000, fixed_high=5000,
            description="Edits marketing, social, and documentary videos. Colors, grades, syncs audio, and overlays engaging motion graphics."
        ),
        PricingInsight(
            skill_name="SEO Specialist",
            hourly_low=25, hourly_mid=50, hourly_high=90,
            fixed_low=300, fixed_mid=1200, fixed_high=4500,
            description="Optimizes web sites for search engines. Implements backlink audits, on-page optimization, and structural crawl improvements."
        ),
    ]
    db.add_all(insights)
    
    db.commit()
    db.close()
    print("Database seeding completed.")

if __name__ == "__main__":
    seed_data()
