import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent } from "../components/common/ui/card";
import { Button } from "../components/common/ui/button";
import { Badge } from "../components/common/ui/badge";
import {
  Users,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertTriangle,
  MapPin,
  FileText,
  BarChart3,
  Smartphone,
  Globe,
  Star,
} from "lucide-react";

const HomePage = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [canInstall, setCanInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  // Setup PWA install prompt handling
  useEffect(() => {
    // Detect if already running as an installed app
    const installed = window.matchMedia && window.matchMedia("(display-mode: standalone)").matches;
    // iOS Safari standalone flag
    const iosStandalone = typeof window.navigator.standalone === "boolean" && window.navigator.standalone;
    setIsInstalled(installed || iosStandalone);

    const handleBeforeInstallPrompt = (e) => {
      // Chrome fires this when the app meets install criteria
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setCanInstall(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const onInstallClick = async () => {
    // If the browser provided the install prompt, show it
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        await deferredPrompt.userChoice;
      } finally {
        // Regardless of outcome, prompt can only be used once
        setDeferredPrompt(null);
        setCanInstall(false);
      }
      return;
    }

    // Fallback guidance for browsers that don't expose the prompt
    if (!isInstalled) {
      alert(
        "Install the app from your browser menu:\n\n• Chrome/Edge: Menu > Install app\n• iOS Safari: Share > Add to Home Screen\n• Firefox: Install from the address bar or Site settings"
      );
    }
  };

  const features = [
    {
      icon: FileText,
      title: "Submit Reports",
      description: "Easily report civic issues with photos, location, and detailed descriptions.",
      color: "text-primary",
    },
    {
      icon: BarChart3,
      title: "Track Progress",
      description: "Monitor the status of your reports and see real-time updates from authorities.",
      color: "text-accent",
    },
    {
      icon: Users,
      title: "Community Insights",
      description: "Connect with neighbors and see trending issues in your area.",
      color: "text-primary",
    },
  ];

  const stats = [
    { number: "12,847", label: "Reports Submitted", icon: FileText },
    { number: "9,234", label: "Issues Resolved", icon: CheckCircle },
    { number: "45", label: "Cities Connected", icon: Globe },
    { number: "4.8", label: "User Rating", icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <TrendingUp className="h-4 w-4" />
                Trusted by 45+ cities nationwide
              </motion.div>

              <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Empower Your <span className="text-primary">Community</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                Report issues, connect with local leaders, and be the change your community needs. Join thousands making
                a difference.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/report-issue">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg group"
                  >
                    Start Reporting
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-secondary hover:bg-primary/90 px-8 py-4 text-lg "
                  onClick={onInstallClick}
                  disabled={isInstalled}
                  aria-disabled={isInstalled}
                  title={isInstalled ? "App is already installed" : canInstall ? "Install app" : "Install instructions"}
                >
                  <Smartphone className="mr-2 h-5 w-5" />
                  {isInstalled ? "Installed" : "Download App"}
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="text-center lg:text-left"
                  >
                    <div className="flex items-center justify-center lg:justify-start mb-2">
                      <stat.icon className="h-5 w-5 text-primary mr-2" />
                      <span className="text-2xl font-bold text-foreground">{stat.number}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 shadow-2xl rounded-lg">
                <Card className="bg-card border-border rounded-lg">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6 mt-4">
                      <h3 className="text-lg font-semibold text-card-foreground">Recent Activity</h3>
                      <Badge className="bg-accent text-accent-foreground border-accent/20">Live</Badge>
                    </div>

                    <div className="space-y-4">
                      {[
                        {
                          title: "Pothole Repair Completed",
                          location: "Main St & 5th Ave",
                          status: "resolved",
                          time: "2 min ago",
                        },
                        {
                          title: "Street Light Reported",
                          location: "Oak Avenue",
                          status: "pending",
                          time: "15 min ago",
                        },
                        {
                          title: "Park Cleanup Scheduled",
                          location: "Central Park",
                          status: "in-progress",
                          time: "1 hour ago",
                        },
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                          className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div
                            className={`p-2 rounded-full ${item.status === "resolved"
                              ? "bg-accent/10"
                              : item.status === "in-progress"
                                ? "bg-primary/10"
                                : "bg-muted"
                              }`}
                          >
                            {item.status === "resolved" ? (
                              <CheckCircle className="h-4 w-4 text-accent" />
                            ) : item.status === "in-progress" ? (
                              <Clock className="h-4 w-4 text-primary" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-card-foreground truncate">{item.title}</p>
                            <div className="flex items-center text-xs text-muted-foreground mt-1">
                              <MapPin className="h-3 w-3 mr-1" />
                              {item.location}
                              <span className="mx-2">•</span>
                              {item.time}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Background decoration */}
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
              <div
                className="absolute -bottom-8 -left-8 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float"
                style={{ animationDelay: "2s" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Everything You Need to Make a Difference</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful tools designed to streamline civic engagement and create lasting community impact.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredFeature(index)}
                onHoverEnd={() => setHoveredFeature(null)}
                className="group"
              >
                <Card className="h-full border-border hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 mt-4 pt-4">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      animate={{
                        scale: hoveredFeature === index ? 1.1 : 1,
                        rotate: hoveredFeature === index ? 5 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6 ${feature.color}`}
                    >
                      <feature.icon className="h-8 w-8" />
                    </motion.div>

                    <h3 className="text-xl font-semibold text-card-foreground mb-4 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Transform Your Community?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of citizens making a difference. Start reporting issues and tracking progress today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg group">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="bg-secondary hover:bg-primary/90 px-8 py-4 text-lg border-secondary"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;