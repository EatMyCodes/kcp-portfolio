import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollProgress from './hooks/useScrollProgress';
import './App.css';

function App() {
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);

  useScrollProgress();

  useEffect(() => {
    const loadCvData = async () => {
      try {
        const data = {
          personal: {
            name: "Kevin Charles Permalino",
            title: "DevOps Engineer & Full-Stack Developer",
            emails: ["kcp.contact.jp@gmail.com", "kcpermalino@gmail.com"],
            description: "Passionate software engineer with expertise in cloud technologies, DevOps practices, and full-stack development",
            aboutText: [
              "I'm a passionate DevOps Engineer and Full-Stack Developer with over 7 years of experience in software development and cloud technologies. Currently working at Rakuten Japan, I specialize in creating scalable solutions using modern technologies and best practices.",
              "My expertise spans across multiple programming languages, cloud platforms, and DevOps tools, allowing me to deliver end-to-end solutions that drive business value and improve system reliability."
            ],
            stats: [
              { label: "Years Experience", value: "7+" },
              { label: "Certifications", value: "6+" },
              { label: "Companies", value: "3" }
            ]
          },
          experience: [
            {
              company: "Rakuten (Japan)",
              position: "Application Engineer, DevOps Engineer",
              period: "January 2023 – Present",
              promotion: "DevOps Engineer (Dec 2024)",
              tasks: [
                "Created and maintained RESTful Web Services using Kotlin, Scala, Java and Python",
                "Deploy applications using Docker, Kubernetes, and Ansible",
                "Maintained data pipelines running on Flink and Spark",
                "Worked with ingestion of geolocation data",
                "Developed several CICD pipelines for applications using Jenkins and Github Workflows",
                "Integrated applications with GCP services using GKE and Cloud Run",
                "Setup several components to be used in the project such as Airflow, Opensearch",
                "Used Terraform and Kubernetes for DevOps related tasks",
                "Setup observability tools to monitor system health with Grafana and Prometheus",
                "Leveraged AI tools including Gemini, GitHub Copilot, and Claude to accelerate development, code generation, documentation, and problem-solving workflows"
              ]
            },
            {
              company: "IBM",
              position: "Team Lead, Fullstack Java Developer",
              period: "July 2020 – Nov 2022",
              promotion: "Team Lead (June 2022)",
              tasks: [
                "Delivered end-to-end software solutions covering development, testing, deployment, and Agile collaboration using JIRA",
                "Developed RESTful APIs with Java, Spring Boot, Gradle, and built front-end interfaces with ReactJS",
                "Maintained comprehensive unit and automated testing suites using Jest, Mocha, WebDriverIO, JUnit, JMeter, and Postman",
                "Managed code repositories and CI/CD pipelines with GitLab; deployed applications via Docker, Openshift, and WebSphere while addressing vulnerabilities",
                "Created synthetic browser tests with Datadog to monitor and meet SLO/SLA/SLI metrics",
                "Led team members to ensure sprint metrics and Agile health met client expectations"
              ],
              achievements: [
                "AWS Cloud Practitioner Certified (April 2021)",
                "Azure AZ-900 Cloud Fundamentals (April 2021)",
                "IBM Cloud Advocate V1 Certified (March 2022)",
                "AWS Developer Associate Certified (Aug 2022)",
                "Java SE8 Oracle Associate Certified (Nov 2022)",
                "IBM Solutions Delivery Financial Sector 2022 Q3 MVP"
              ]
            },
            {
              company: "Accenture",
              position: "Software Engineer, Associate Software Engineer",
              period: "Aug 2017 – July 2020",
              promotion: "Software Engineer (Dec 2018)",
              tasks: [
                "Developed RESTful Web Services and full-stack features using Java, Spring Boot, and microservices architecture; implemented system communication with IoT devices following coding standards",
                "Migrated system functionalities to AWS leveraging S3, ECS, CloudFormation, Fargate, SQS, and DynamoDB",
                "Built automated solutions on Azure, reducing report generation time significantly, and managed CI/CD pipelines with Azure DevOps in an Agile environment",
                "Maintained continuous collaboration and communication with onshore clients and teams; conducted peer code reviews and shared front-end/UI knowledge to ensure high code quality",
                "Created data warehouse queries to identify IoT device anomalies and addressed rapid client-requested changes to meet business needs"
              ],
              achievements: [
                "Accenture Gantimpala Award: Agila, Lakad, Buklod (2)",
                "Accenture Agile Certified"
              ]
            }
          ],
          skills: [
            {
              category: "Programming Languages",
              icon: "fas fa-code",
              items: ["Java", "Kotlin", "Scala", "Python", "JavaScript", "Go", "PHP", "SQL", ".NET"]
            },
            {
              category: "Frameworks & Libraries",
              icon: "fas fa-layer-group",
              items: ["Spring Boot", "Ktor", "ReactJS", "AngularJS", "NodeJS"]
            },
            {
              category: "Cloud Platforms",
              icon: "fas fa-cloud",
              items: ["GCP", "AWS", "Azure", "GKE", "Cloud Run", "Lambda", "S3", "DynamoDB"]
            },
            {
              category: "DevOps & Tools",
              icon: "fas fa-tools",
              items: ["Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins", "GitLab", "Grafana", "Prometheus", "DataDog"]
            },
            {
              category: "Testing Tools",
              icon: "fas fa-vial",
              items: ["JUnit", "Jest", "Mocha", "JMeter", "Postman", "WebDriverIO", "BrunoAPI"]
            },
            {
              category: "Data & Analytics",
              icon: "fas fa-database",
              items: ["Flink", "Spark", "Airflow", "OpenSearch", "Data Pipelines"]
            },
            {
              category: "AI & Development Tools",
              icon: "fas fa-robot",
              items: ["GitHub Copilot", "Google Gemini", "ChatGPT", "Claude", "AI-Assisted Development", "Code Generation", "Documentation AI"]
            }
          ],
          education: {
            degree: "Bachelor of Science in Information Technology",
            institution: "University of Santo Tomas",
            period: "2013 - 2017",
            achievements: [
              { icon: "fas fa-trophy", text: "Dean's List honors for both semesters of 4th year" },
              { icon: "fas fa-award", text: "1st place in Web/Mobile division - UST IT Colloquium" },
              { icon: "fas fa-mobile-alt", text: "Developed University Carpool Mobile application" }
            ]
          }
        };
        
        setCvData(data);
      } catch (error) {
        console.error('Error loading CV data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCvData();
  }, []);

  useEffect(() => {
    // Add loaded class after component mounts
    document.body.classList.add('loaded');
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading portfolio...</p>
      </div>
    );
  }

  if (!cvData) {
    return (
      <div className="error">
        <h2>Error loading portfolio data</h2>
        <p>Please try refreshing the page.</p>
      </div>
    );
  }

  return (
    <div className="App loaded">
      <Navbar cvData={cvData} />
      <Hero cvData={cvData} />
      <About cvData={cvData} />
      <Experience cvData={cvData} />
      <Skills cvData={cvData} />
      <Education cvData={cvData} />
      <Contact cvData={cvData} />
      <Footer cvData={cvData} />
    </div>
  );
}

export default App;