import { motion } from "framer-motion";
import { Card, CardContent } from "../components/common/ui/card";

export default function About() {
  const coreValues = [
    { name: "Transparency" },
    { name: "Innovation" },
    { name: "User Focus" },
    { name: "Accountability" },
    { name: "Community" },
    { name: "Inclusivity" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground px-6 sm:px-12 py-16 space-y-16">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl sm:text-6xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent"
      >
        About CivicSetu
      </motion.h1>

      {/* Intro */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-lg sm:text-xl text-center max-w-3xl mx-auto leading-relaxed text-muted-foreground"
      >
        CivicSetu tackles real-world civic issues under {" "}
        <span className="font-semibold text-accent">SIH Problem Statement #31</span>.
        Our platform empowers citizens and authorities to collaborate seamlessly, ensuring
        faster resolution, transparency, and accountability.
      </motion.p>

      {/* Problem + Solution */}
      <div className="grid md:grid-cols-2 gap-12">
        {/* Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="rounded-2xl shadow-sm hover:shadow-lg border-border bg-card transition-shadow duration-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-primary mb-4">The Challenge</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Potholes, broken streetlights, and garbage often go unreported.</li>
                <li>No clear channel for citizens to escalate problems.</li>
                <li>Slow responses reduce trust in civic authorities.</li>
                <li>Lack of feedback on reported issues.</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Solution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className="rounded-2xl shadow-sm hover:shadow-lg border-border bg-card transition-shadow duration-200">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-accent mb-4">Our Solution</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Report with photos, description & GPS location.</li>
                <li>Real-time status tracking & notifications.</li>
                <li>Dashboards for authorities to prioritize actions.</li>
                <li>Analytics to identify recurring issues and plan better.</li>
                <li>Multilingual & offline support for accessibility.</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Core Values */}
      <div className="text-center space-y-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-card-foreground">
          Our Core Values
          <span className="block mt-2 h-1 w-24 mx-auto rounded-full bg-gradient-to-r from-primary to-accent" />
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {coreValues.map((val, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="rounded-2xl p-0 border-border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4">
                  <h3 className={`text-xl font-semibold ${i % 2 === 0 ? "text-primary" : "text-accent"}`}>{val.name}</h3>
                  <p className="text-muted-foreground text-sm mt-2">
                    {val.name === "Transparency"
                      ? "Open visibility into issues & actions."
                      : val.name === "Innovation"
                        ? "Tech-driven solutions for civic challenges."
                        : val.name === "User Focus"
                          ? "Simple and accessible for all citizens."
                          : val.name === "Accountability"
                            ? "Ensuring timely responses & actions."
                            : val.name === "Community"
                              ? "Strengthening citizen participation."
                              : "Inclusive design for every language & device."}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Closing Statement */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg sm:text-xl text-center max-w-3xl mx-auto leading-relaxed text-muted-foreground"
      >
        Together, we are building a {" "}
        <span className="text-primary font-semibold">smarter</span>, {" "}
        <span className="text-accent font-semibold">cleaner</span>, and more
        accountable ecosystem where citizens and authorities collaborate seamlessly.
      </motion.p>
    </div>
  );
}
