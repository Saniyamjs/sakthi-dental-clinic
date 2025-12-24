import { Layout } from "@/components/layout/Layout";
import { HeroBanner } from "@/components/layout/HeroBanner";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";

// Treatment images
import alignerImg from "@/assets/treatments/aligner.png";
import dentureImg from "@/assets/treatments/denture.png";
import whiteningImg from "@/assets/treatments/whitening.png";
import fpdImg from "@/assets/treatments/fpd.png";
import flapImg from "@/assets/treatments/flap-surgery.png";
import implantsImg from "@/assets/treatments/implants.png";
import laserImg from "@/assets/treatments/laser.png";
import fillingImg from "@/assets/treatments/filling.jpg";
import veneersImg from "@/assets/treatments/veneers.jpg";
import wisdomImg from "@/assets/treatments/wisdom.png";
import orthodonticImg from "@/assets/treatments/orthodontic.png";
import pediatricImg from "@/assets/treatments/pediatric.png";
import rootCanalImg from "@/assets/treatments/root-canal.png";
import cleaningImg from "@/assets/treatments/cleaning.png";
import extractionImg from "@/assets/treatments/extraction.png";

const treatments = [
  {
    id: "cleaning",
    name: "Teeth Cleaning & Scaling",
    description: "Professional dental cleaning removes plaque, tartar, and stains that regular brushing can't eliminate. Our scaling procedure helps prevent gum disease and keeps your teeth healthy and bright.",
    benefits: ["Prevents gum disease", "Removes stubborn stains", "Freshens breath", "Early detection of issues"],
    image: cleaningImg,
  },
  {
    id: "filling",
    name: "Tooth Filling",
    description: "Restore decayed or damaged teeth with our durable, tooth-colored composite fillings. We use the latest materials that blend seamlessly with your natural teeth for a beautiful, long-lasting result.",
    benefits: ["Natural appearance", "Strong and durable", "Mercury-free options", "Same-day treatment"],
    image: fillingImg,
  },
  {
    id: "extraction",
    name: "Tooth Extraction",
    description: "When a tooth cannot be saved, our gentle extraction procedures ensure minimal discomfort. We use advanced techniques and proper anesthesia for a painless experience.",
    benefits: ["Pain-free procedure", "Quick recovery", "Prevents infection spread", "Proper aftercare guidance"],
    image: extractionImg,
  },
  {
    id: "denture",
    name: "Artificial Complete Denture",
    description: "Custom-made complete dentures that look and feel natural. Our prosthodontists ensure perfect fit and function, helping you eat, speak, and smile with confidence.",
    benefits: ["Natural appearance", "Custom fit", "Comfortable wear", "Improved confidence"],
    image: dentureImg,
  },
  {
    id: "implants",
    name: "Dental Implants",
    description: "The gold standard for replacing missing teeth. Our implants are titanium posts surgically placed in the jawbone, providing a permanent foundation for replacement teeth.",
    benefits: ["Permanent solution", "Preserves bone", "No damage to adjacent teeth", "Natural function"],
    image: implantsImg,
  },
  {
    id: "laser",
    name: "Laser Dentistry",
    description: "Minimally invasive treatments using advanced laser technology. Ideal for gum treatments, cavity preparation, and teeth whitening with less pain and faster healing.",
    benefits: ["Less pain", "Faster healing", "Reduced bleeding", "Precise treatment"],
    image: laserImg,
  },
  {
    id: "rootcanal",
    name: "Root Canal Therapy",
    description: "Save infected teeth with our modern root canal treatments. Using advanced techniques and equipment, we make this procedure comfortable and preserve your natural tooth.",
    benefits: ["Saves natural tooth", "Pain relief", "Prevents extraction", "Long-lasting results"],
    image: rootCanalImg,
  },
  {
    id: "wisdom",
    name: "Wisdom Tooth Extraction",
    description: "Expert removal of impacted or problematic wisdom teeth. Our oral surgeons ensure safe extraction with minimal discomfort and comprehensive aftercare.",
    benefits: ["Prevents crowding", "Reduces infection risk", "Expert surgical care", "Proper recovery guidance"],
    image: wisdomImg,
  },
  {
    id: "fpd",
    name: "Fixed Partial Denture",
    description: "Dental bridges that permanently replace one or more missing teeth. Anchored to adjacent teeth, they restore your smile and chewing ability.",
    benefits: ["Permanent solution", "Restores function", "Prevents teeth shifting", "Natural appearance"],
    image: fpdImg,
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    description: "Professional bleaching treatments that dramatically brighten your smile. Choose from in-office treatments for quick results or take-home kits for gradual whitening.",
    benefits: ["Visible results", "Safe procedure", "Long-lasting", "Boosts confidence"],
    image: whiteningImg,
  },
  {
    id: "veneers",
    name: "Veneers",
    description: "Transform your smile with custom porcelain veneers. These thin shells cover the front of teeth to correct chips, stains, gaps, and minor misalignment.",
    benefits: ["Dramatic transformation", "Stain-resistant", "Durable", "Custom design"],
    image: veneersImg,
  },
  {
    id: "pediatric",
    name: "Pediatric Dentistry",
    description: "Specialized dental care for children in a friendly, fun environment. Our pediatric specialists make dental visits enjoyable while establishing good oral health habits.",
    benefits: ["Child-friendly approach", "Preventive care", "Early intervention", "Positive experience"],
    image: pediatricImg,
  },
  {
    id: "flap",
    name: "Flap Surgery",
    description: "Advanced periodontal surgery to treat severe gum disease. We clean deep pockets around teeth and restore gum health for long-term oral wellness.",
    benefits: ["Treats severe gum disease", "Saves teeth", "Reduces pocket depth", "Prevents tooth loss"],
    image: flapImg,
  },
  {
    id: "braces",
    name: "Orthodontic Braces",
    description: "Traditional and modern braces to straighten teeth and correct bite issues. Our orthodontists create customized treatment plans for children and adults.",
    benefits: ["Straighter teeth", "Improved bite", "Better oral health", "Lasting results"],
    image: orthodonticImg,
  },
  {
    id: "aligners",
    name: "Clear Aligners",
    description: "Invisible orthodontic treatment using custom clear aligners. Straighten your teeth discreetly without metal braces. Removable for eating and cleaning.",
    benefits: ["Nearly invisible", "Removable", "Comfortable", "Predictable results"],
    image: alignerImg,
  },
];

const Treatments = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroBanner>
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Dental Treatments</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Comprehensive dental services using the latest technology and techniques. 
            From preventive care to advanced procedures, we've got you covered.
          </p>
        </div>
      </HeroBanner>

      {/* Treatments List */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid gap-8">
            {treatments.map((treatment, index) => (
              <div
                key={treatment.id}
                id={treatment.id}
                className="bg-card rounded-2xl p-8 shadow-card scroll-mt-24"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {treatment.image ? (
                    <div className="w-full md:w-48 h-32 md:h-32 flex-shrink-0 rounded-xl overflow-hidden">
                      <img 
                        src={treatment.image} 
                        alt={treatment.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full md:w-48 h-32 md:h-32 flex-shrink-0 rounded-xl bg-secondary flex items-center justify-center">
                      <span className="text-4xl text-primary">🦷</span>
                    </div>
                  )}
                  <div className="flex-1">
                    <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                      {treatment.name}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {treatment.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {treatment.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm"
                        >
                          ✓ {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Need a Treatment Consultation?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
            Our experts will assess your needs and recommend the best treatment plan for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="xl" 
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              asChild
            >
              <Link to="/contact">
                Book Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <a href="tel:+919876543210">
                <Phone className="w-5 h-5" />
                Call Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Treatments;
