import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Users, 
  Heart, 
  Zap, 
  Star, 
  Clock, 
  Quote,
  ArrowRight,
  Phone,
  Sparkles
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { HeroBanner } from "@/components/layout/HeroBanner";
import { useState, useEffect } from "react";
import banner1 from "@/assets/banner-1.jpg";
import banner2 from "@/assets/banner-2.jpg";
import banner3 from "@/assets/banner-3.jpg";
import iconCityCenter from "@/assets/icon-city-center.png";
import iconDoctors from "@/assets/icon-doctors.png";
import iconParking from "@/assets/icon-parking.png";
import iconPickup from "@/assets/icon-pickup.png";
import iconWheelchair from "@/assets/icon-wheelchair.png";

// Treatment images
import extractionImg from "@/assets/treatments/extraction.png";
import dentureImg from "@/assets/treatments/denture.png";
import fillingImg from "@/assets/treatments/filling.jpg";
import cleaningImg from "@/assets/treatments/cleaning.png";
import whiteningImg from "@/assets/treatments/whitening.png";
import orthodonticImg from "@/assets/treatments/orthodontic.png";

const heroImages = [banner1, banner2, banner3];

const whyChooseUs = [
  {
    icon: Shield,
    title: "All-in-One Care",
    description: "Comprehensive dental services under one roof for your entire family.",
  },
  {
    icon: Users,
    title: "Experienced Doctors",
    description: "Team of highly qualified specialists with decades of combined experience.",
  },
  {
    icon: Heart,
    title: "Patient-Centric Approach",
    description: "Personalized care tailored to your comfort and unique dental needs.",
  },
  {
    icon: Zap,
    title: "Technology-Driven Services",
    description: "Advanced equipment and modern techniques for precise treatments.",
  },
];

const treatments = [
  {
    name: "Tooth Extraction",
    description: "Safe and painless removal of damaged or problematic teeth.",
    image: extractionImg,
  },
  {
    name: "Artificial Complete Denture",
    description: "Custom-fitted dentures for a natural, confident smile.",
    image: dentureImg,
  },
  {
    name: "Tooth Filling",
    description: "Restore decayed teeth with durable, tooth-colored fillings.",
    image: fillingImg,
  },
  {
    name: "Teeth Cleaning / Scaling",
    description: "Professional cleaning to remove plaque and tartar buildup.",
    image: cleaningImg,
  },
  {
    name: "Teeth Whitening",
    description: "Brighten your smile with safe bleaching treatments.",
    image: whiteningImg,
  },
  {
    name: "Orthodontic Treatment",
    description: "Braces and aligners for perfectly aligned teeth.",
    image: orthodonticImg,
  },
];

const testimonials = [
  {
    name: "Manisha M",
    text: "The doctors are extremely kind and attentive. They made me feel comfortable throughout my treatment. Highly recommended for anyone anxious about dental visits!",
    rating: 5,
  },
  {
    name: "Mr. Arun Kumar",
    text: "I got my teeth cleaned and whitened here. The results exceeded my expectations! The clinic is very modern and hygienic.",
    rating: 5,
  },
  {
    name: "Mrs. Revathi S.",
    text: "Their attention to detail is outstanding. Dr. Anupriya explained every step of my root canal procedure. No pain at all!",
    rating: 5,
  },
];

const facilities = [
  { icon: iconCityCenter, text: "Convenient central location" },
  { icon: iconParking, text: "Hassle-free parking" },
  { icon: iconDoctors, text: "Doctors available daily (9 AM – 9 PM)" },
  { icon: iconPickup, text: "Pickup & drop-off support" },
  { icon: iconWheelchair, text: "Wheelchair accessible" },
];

const Index = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      {/* SEO Meta */}
      <title>Sakthi Dental Clinic - Specialized Dental Care in Hosur</title>
      <meta name="description" content="Experience compassionate, expert-led dental services for women, children, and families at Sakthi Dental Clinic, Hosur. Book your appointment today." />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((img, index) => (
            <img 
              key={index}
              src={img} 
              alt="Sakthi Dental Clinic" 
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentImage ? "opacity-30" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
        </div>
        
        <div className="section-container relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Trusted by 10,000+ patients</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up">
              Specialized Dental Care for{" "}
              <span className="text-primary">Women, Children</span> & Families
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 animate-fade-in-delay-1">
              Experience compassionate, expert-led dental services tailored to your needs—all in a modern and welcoming environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delay-2">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Fix an Appointment
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <a href="tel:+919876543210">
                  <Phone className="w-5 h-5" />
                  Emergency Support
                </a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute bottom-10 right-10 hidden lg:block animate-float">
          <div className="bg-card rounded-2xl shadow-card p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Open Daily</p>
                <p className="font-semibold text-foreground">9 AM - 9 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Why Choose Us */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose Sakthi Dental Clinic?
            </h2>
            <p className="text-muted-foreground text-lg">
              We combine expertise, compassion, and modern technology to deliver exceptional dental care.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={item.title}
                className="group bg-card rounded-2xl p-8 shadow-card card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="section-padding bg-secondary/30">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore Our Services
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive dental treatments designed for your complete oral health.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map((treatment, index) => (
              <div
                key={treatment.name}
                className="bg-card rounded-2xl p-6 shadow-card card-hover flex gap-4"
              >
                <div className="w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden">
                  <img 
                    src={treatment.image} 
                    alt={treatment.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {treatment.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {treatment.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="accent" size="lg" asChild>
              <Link to="/treatments">
                View Full List of Treatments
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Patients Say
            </h2>
            <p className="text-muted-foreground text-lg">
              Real stories from real patients who trust us with their smiles.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="bg-card rounded-2xl p-8 shadow-card relative"
              >
                <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <span className="font-medium text-foreground">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-secondary/30">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Clinic Facilities
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything designed for your comfort and convenience.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {facilities.map((facility, index) => (
              <div
                key={facility.text}
                className="flex items-center gap-3 bg-card rounded-full px-6 py-3 shadow-card"
              >
                <img src={facility.icon} alt="" className="w-8 h-8" />
                <span className="text-foreground font-medium">{facility.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            Book your appointment today and experience the difference of compassionate, personalized dental care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="xl" 
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link to="/contact">
                Book Appointment Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <a href="tel:+919862890897">
                <Phone className="w-5 h-5" />
                Call Us Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
