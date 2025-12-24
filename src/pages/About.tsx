import { Layout } from "@/components/layout/Layout";
import { HeroBanner } from "@/components/layout/HeroBanner";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, Heart, Target, Eye, Users, ArrowRight } from "lucide-react";
import doctorAnupriya from "@/assets/doctor-anupriya.jpg";

const doctors = [
  {
    name: "Dr. Anupriya",
    role: "Founder & Chief Dentist",
    specialty: "General Dentistry",
    isFounder: true,
  },
  {
    name: "Dr. Ananya Iyer",
    role: "Prosthodontist",
    specialty: "Dental Prosthetics",
  },
  {
    name: "Dr. Meera Subramanian",
    role: "Endodontist",
    specialty: "Root Canal Therapy",
  },
  {
    name: "Dr. Arvind Kumar",
    role: "Dental Surgeon",
    specialty: "Oral Surgery",
  },
  {
    name: "Dr. Sneha N",
    role: "Orthodontist",
    specialty: "Braces & Aligners",
  },
  {
    name: "Dr. Srinivas Rohit Ramanujam",
    role: "Implantologist",
    specialty: "Dental Implants",
  },
  {
    name: "Dr. Balu",
    role: "Laser Surgeon",
    specialty: "Laser Dentistry",
  },
  {
    name: "Dr. Vikram Raj Kishore",
    role: "Aligners Partner",
    specialty: "Clear Aligners",
  },
  {
    name: "Dr. Ajay Kumar",
    role: "Oral & Maxillofacial Surgeon",
    specialty: "Complex Oral Surgery",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroBanner>
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            About <span className="text-primary">Sakthi Dental Clinic</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            For over a decade, we've been serving the Hosur community with compassionate, 
            high-quality dental care. Our mission is to make dental visits comfortable 
            and accessible for everyone.
          </p>
        </div>
      </HeroBanner>

      {/* Founder Section */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-card">
                <img 
                  src={doctorAnupriya} 
                  alt="Dr. Anupriya - Founder of Sakthi Dental Clinic" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-6 shadow-card hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">15+ Years</p>
                    <p className="text-sm text-muted-foreground">Experience</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Heart className="w-4 h-4" />
                <span>Meet Our Founder</span>
              </div>
              
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Dr. Anupriya
              </h2>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                Dr. Anupriya founded Sakthi Dental Clinic with a vision to provide 
                world-class dental care in a warm, welcoming environment. With over 
                15 years of experience in general and cosmetic dentistry, she has 
                helped thousands of patients achieve their dream smiles.
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                Her patient-first approach and dedication to continuous learning 
                have made the clinic a trusted name in Hosur. She specializes in 
                treating anxious patients and children, making dental visits a 
                stress-free experience.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Award className="w-4 h-4 text-accent" />
                  <span>BDS, MDS</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4 text-accent" />
                  <span>10,000+ Happy Patients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary/30">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted dental care provider in Tamil Nadu, known for 
                our compassionate approach, advanced treatments, and commitment to 
                patient satisfaction. We envision a community where everyone has 
                access to quality dental care without fear or anxiety.
              </p>
            </div>
            
            <div className="bg-card rounded-2xl p-8 shadow-card">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver personalized, pain-free dental treatments using the latest 
                technology and techniques. We are committed to educating our patients 
                about oral health, making dental care affordable, and creating a warm, 
                family-friendly environment for all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-muted-foreground text-lg">
              Our team of specialists brings together decades of experience across 
              all dental disciplines.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor, index) => (
              <div
                key={doctor.name}
                className={`bg-card rounded-2xl p-6 shadow-card card-hover ${
                  doctor.isFounder ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-primary font-display font-bold text-xl">
                    {doctor.name.split(" ").pop()?.charAt(0)}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary text-sm font-medium mb-2">{doctor.role}</p>
                <p className="text-muted-foreground text-sm">{doctor.specialty}</p>
                {doctor.isFounder && (
                  <div className="mt-4 inline-flex items-center gap-1 text-xs text-accent font-medium">
                    <Award className="w-3 h-3" />
                    <span>Founder</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Join Our Family of Happy Patients
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            Experience the Sakthi difference. Book your consultation today.
          </p>
          <Button 
            size="xl" 
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            asChild
          >
            <Link to="/contact">
              Book Your Appointment
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
