import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Clock, CheckCircle, Building, ShoppingCart, Heart, Zap } from "lucide-react"
import Link from "next/link"

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Revenue Optimization",
      client: "TechMart Solutions",
      industry: "E-commerce",
      challenge: "Low conversion rates and inefficient product recommendations",
      solution: "Implemented AI-powered recommendation engine and dynamic pricing optimization",
      results: [
        "45% increase in conversion rates",
        "32% boost in average order value",
        "$2.3M additional annual revenue",
        "78% improvement in customer satisfaction",
      ],
      technologies: ["Machine Learning", "Recommendation Systems", "Predictive Analytics"],
      duration: "4 months",
      image: "/ecommerce-ai-dashboard-analytics.jpg",
      icon: ShoppingCart,
      color: "bg-blue-500",
    },
    {
      id: 2,
      title: "Healthcare Diagnostic Automation",
      client: "MedTech Innovations",
      industry: "Healthcare",
      challenge: "Manual diagnostic processes causing delays and inconsistencies",
      solution: "Developed computer vision AI for automated medical image analysis",
      results: [
        "85% reduction in diagnostic time",
        "94% accuracy in early detection",
        "60% decrease in operational costs",
        "Improved patient outcomes",
      ],
      technologies: ["Computer Vision", "Deep Learning", "Medical AI"],
      duration: "8 months",
      image: "/medical-ai-diagnostic-system.jpg",
      icon: Heart,
      color: "bg-red-500",
    },
    {
      id: 3,
      title: "Financial Risk Assessment Platform",
      client: "SecureBank Corp",
      industry: "Financial Services",
      challenge: "Outdated risk assessment models with high false positive rates",
      solution: "Built advanced ML models for real-time fraud detection and risk scoring",
      results: [
        "67% reduction in false positives",
        "89% improvement in fraud detection",
        "$5.2M saved in prevented losses",
        "Real-time processing capabilities",
      ],
      technologies: ["Machine Learning", "Fraud Detection", "Real-time Analytics"],
      duration: "6 months",
      image: "/financial-ai-risk-dashboard.jpg",
      icon: Building,
      color: "bg-green-500",
    },
    {
      id: 4,
      title: "Manufacturing Quality Control",
      client: "AutoParts Manufacturing",
      industry: "Manufacturing",
      challenge: "Inconsistent quality control and high defect rates",
      solution: "Implemented computer vision system for automated quality inspection",
      results: [
        "92% reduction in defect rates",
        "50% faster inspection process",
        "35% decrease in waste",
        "Improved product consistency",
      ],
      technologies: ["Computer Vision", "Quality Control AI", "IoT Integration"],
      duration: "5 months",
      image: "/manufacturing-ai-quality-control.jpg",
      icon: Zap,
      color: "bg-orange-500",
    },
  ]

  const metrics = [
    {
      value: "200+",
      label: "Projects Completed",
      description: "Successful AI implementations across industries",
    },
    {
      value: "95%",
      label: "Client Satisfaction",
      description: "Average satisfaction rating from our clients",
    },
    {
      value: "$50M+",
      label: "Value Generated",
      description: "Total business value created for our clients",
    },
    {
      value: "40%",
      label: "Average ROI",
      description: "Return on investment within first year",
    },
  ]

  const industries = [
    "E-commerce & Retail",
    "Healthcare & Life Sciences",
    "Financial Services",
    "Manufacturing",
    "Technology",
    "Automotive",
    "Energy & Utilities",
    "Media & Entertainment",
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Success <span className="text-primary">Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
              Discover how we've helped organizations across industries transform their operations with AI-powered
              solutions that deliver measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {metrics.map((metric, index) => (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl font-bold text-primary mb-2">{metric.value}</div>
                <div className="text-lg font-semibold text-foreground mb-1">{metric.label}</div>
                <div className="text-sm text-muted-foreground">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Case Studies</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-world examples of AI transformation across different industries
            </p>
          </div>

          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <Card key={study.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                >
                  <div className={`relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <img
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div
                      className={`absolute top-4 left-4 w-12 h-12 ${study.color} rounded-lg flex items-center justify-center`}
                    >
                      <study.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  <div className={`p-8 ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary">{study.industry}</Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        {study.duration}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-2">{study.title}</h3>
                    <p className="text-muted-foreground mb-4">{study.client}</p>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Challenge</h4>
                        <p className="text-sm text-muted-foreground">{study.challenge}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Solution</h4>
                        <p className="text-sm text-muted-foreground">{study.solution}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Results</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {study.results.map((result, idx) => (
                            <div key={idx} className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                              <span>{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {study.technologies.map((tech, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Industries We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our AI expertise spans across multiple industries and use cases
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <Card
                key={index}
                className="text-center p-6 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-medium text-sm">{industry}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Proven Process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              How we deliver successful AI implementations every time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                  1
                </div>
                <CardTitle className="text-lg">Discovery & Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Deep dive into your business challenges, data landscape, and success metrics
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                  2
                </div>
                <CardTitle className="text-lg">Strategy & Planning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Develop comprehensive AI strategy with clear roadmap and success criteria
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                  3
                </div>
                <CardTitle className="text-lg">Development & Testing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Build, train, and rigorously test AI models with iterative improvements
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                  4
                </div>
                <CardTitle className="text-lg">Deployment & Optimization</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Launch solution with continuous monitoring and performance optimization
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how AI can transform your business and deliver measurable results
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
            >
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
