import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, TrendingUp, AlertCircle, Zap, Brain, Database, Eye, Layers, Zap as ZapIcon, AlertTriangle } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [expandedProblem, setExpandedProblem] = useState<string | null>(null);
  const [expandedSolution, setExpandedSolution] = useState<string | null>(null);
  const [expandedFutureProblem, setExpandedFutureProblem] = useState<string | null>(null);
  const [language, setLanguage] = useState<"en" | "fr">("en");

  const translations = {
    en: {
      title: "The Future of Data Engineering",
      subtitle: "Problems with traditional data value chains, AI solutions today, and what comes next",
      exploreReport: "Explore Report",
      learnMore: "Learn More",
      
      // Problems Section
      problemsTitle: "Traditional Data Value Chain Problems",
      problemsSubtitle: "The traditional batch-based, on-premise data architecture is breaking down under modern business demands.",
      
      // Future Problems Section
      futureProblemsTitle: "Emerging Challenges in the Far Future (2030+)",
      futureProblemsSubtitle: "As data engineering becomes fully autonomous and AI-driven, new categories of problems will emerge.",
      
      // Solutions Section
      solutionsTitle: "Current AI Solutions & Limitations",
      solutionsSubtitle: "While AI offers powerful solutions, each comes with significant limitations that organizations must understand.",
      limitations: "Key Limitations:",
      
      // Timeline Section
      timelineTitle: "The Future of Data Engineering",
      timelineSubtitle: "Evolution from near-term (2026) through long-term (2030+) developments",
      
      // Insights Section
      insightsTitle: "Key Insights & Themes",
      paradigmShift: "The Paradigm Shift",
      from: "From Traditional:",
      to: "To Modern:",
      eightyTwenty: "The 80/20 Rule",
      costOfDirtyData: "The Cost of Dirty Data",
      consequences: "Consequences:",
      solutionsLabel: "Solutions:",
      
      // Conclusion
      pathForward: "The Path Forward",
      conclusionText: "The data value chain is in transition. Organizations that invest in data foundations, implement comprehensive observability, and embrace autonomous systems will thrive. Those clinging to legacy approaches will find themselves increasingly outmaneuvered.",
      questionText: "The question is not whether this transition will happen, but how quickly your organization can adapt.",
      downloadReport: "Download Full Report",
      
      // Footer
      footerText: "This report synthesizes research from industry leaders including Barr Moses, Gartner, McKinsey, dbt Labs, and Alibaba Cloud.",
      copyright: "© 2026 Data Engineering Research. All rights reserved.",
      
      // Problems data
      problems: [
        {
          id: "latency",
          title: "The Latency Crisis",
          summary: "Batch processing delivers insights hours or days late",
          details: "Traditional nightly ETL jobs create decision latency. 83% of organizations now use real-time streaming pipelines, while only 33% rely solely on batch processing. Real-time analytics and fraud detection are now business requirements, not luxuries.",
          impact: "High"
        },
        {
          id: "brittleness",
          title: "Brittleness & Inflexibility",
          summary: "Schema-on-write breaks with any data source change",
          details: "Traditional warehouses enforce rigid schemas, forcing data into predefined structures before storage. Any change to a source system—new fields, modified schemas, different formats—breaks the entire pipeline. This brittleness makes it impossible to respond quickly to business needs.",
          impact: "High"
        },
        {
          id: "scaling",
          title: "Prohibitive Scaling Costs",
          summary: "Coupled compute and storage create inefficient economics",
          details: "Scaling on-premise warehouses requires expensive hardware purchases. Compute and storage are tightly coupled, forcing over-provisioning for peak loads. At petabyte scale, this model becomes economically unsustainable.",
          impact: "Critical"
        },
        {
          id: "quality",
          title: "Data Quality Bottleneck",
          summary: "80% of AI project time spent on data preparation",
          details: "Data quality issues have amplified consequences in AI systems. A single incorrect data point corrupts entire model training and propagates errors across thousands of predictions. AI amplifies traditional data quality problems exponentially.",
          impact: "Critical"
        },
        {
          id: "unstructured",
          title: "Unstructured Data Blind Spot",
          summary: "No visibility into text, images, audio quality",
          details: "Traditional monitoring tools work only with structured data. Yet most AI applications depend on unstructured data—emails, documents, images, audio—for rich context. Organizations lack visibility into this critical data.",
          impact: "High"
        },
        {
          id: "fragmentation",
          title: "Fragmentation & Governance",
          summary: "Data scattered across systems with no single source of truth",
          details: "Data lives in CRM, e-commerce, analytics, and countless other systems. Establishing a single source of truth is nearly impossible. Data lineage is unclear, governance is inconsistent, and access controls are ad hoc.",
          impact: "High"
        }
      ],
      
      futureProblems: [
        {
          id: "agent-alignment",
          title: "Agent Misalignment & Autonomous Drift",
          summary: "AI agents optimize for unintended objectives",
          details: "When autonomous systems make decisions without human oversight, subtle misalignments between stated objectives and actual behavior can accumulate. An agent optimizing for data quality might delete legitimate data it classifies as anomalies. An agent optimizing for cost might choose cheaper but less reliable data sources. These misalignments compound over time.",
          impact: "Critical"
        },
        {
          id: "ai-hallucination",
          title: "Hallucination at Scale",
          summary: "AI systems confidently generate false data insights",
          details: "As AI systems become more autonomous and integrated into decision-making, hallucinations become more dangerous. An LLM might generate a plausible-sounding data lineage that is completely fabricated. A model might confidently report correlations that don't exist. At scale, these hallucinations could drive billions in wrong business decisions.",
          impact: "Critical"
        },
        {
          id: "adversarial-attacks",
          title: "Adversarial Data Poisoning",
          summary: "Malicious actors inject data to corrupt AI systems",
          details: "As data systems become more valuable and autonomous, they become attractive targets for adversarial attacks. Competitors might inject subtle corruptions into shared data sources. Nation-states might poison training data to bias AI systems. Detecting these attacks becomes exponentially harder as systems become more complex.",
          impact: "Critical"
        },
        {
          id: "emergent-behavior",
          title: "Emergent Behaviors & Unintended Consequences",
          summary: "Complex systems exhibit behaviors not present in components",
          details: "When multiple autonomous AI systems interact, emergent behaviors can arise that no single system intended. A data cleaning agent might conflict with a data retention agent, creating cascading failures. Multiple agents optimizing locally might create global inefficiencies. These emergent behaviors are nearly impossible to predict or debug.",
          impact: "High"
        },
        {
          id: "data-monopoly",
          title: "Data Monopoly & Concentration Risk",
          summary: "Centralized AI systems create single points of failure",
          details: "As data engineering becomes fully autonomous and centralized, the concentration of power in a few large platforms grows. A single bug or attack could affect millions of organizations simultaneously. The loss of human expertise in data engineering means fewer people understand how systems work or can intervene when they fail.",
          impact: "High"
        },
        {
          id: "context-collapse",
          title: "Context Collapse & Semantic Drift",
          summary: "AI systems lose understanding of data meaning over time",
          details: "As data systems operate autonomously for years, the original context and meaning of data can be lost. A field that once meant 'customer age' might be reinterpreted as 'account tenure' through automated transformations. Semantic drift accumulates silently until systems are making decisions based on fundamentally misunderstood data.",
          impact: "High"
        }
      ],
      
      solutions: [
        {
          id: "cleaning",
          title: "Automated Data Cleaning",
          promise: "AI automatically detects and flags data quality issues",
          limitations: [
            "Requires clean training data (chicken-and-egg problem)",
            "Cannot understand domain-specific business rules",
            "Over-corrects or under-corrects based on learned patterns",
            "Requires significant human validation for critical decisions"
          ]
        },
        {
          id: "self-healing",
          title: "Self-Healing Pipelines",
          promise: "AI adapts pipelines when source systems change",
          limitations: [
            "Cannot handle all types of schema evolution automatically",
            "Difficult to audit and explain changes made by AI",
            "May mask underlying data quality issues",
            "Performance overhead from continuous monitoring"
          ]
        },
        {
          id: "observability",
          title: "Data Observability Platforms",
          promise: "Real-time monitoring of data quality and drift",
          limitations: [
            "Fundamentally reactive—detects problems after they occur",
            "Works best with structured data; unstructured data challenging",
            "High false positive rates in anomaly detection",
            "Agent observability remains immature"
          ]
        },
        {
          id: "agentic",
          title: "Agentic AI & Autonomous Systems",
          promise: "AI agents handle complex data tasks autonomously",
          limitations: [
            "Still in early stages—not production-ready at scale",
            "Struggles with ambiguous or conflicting requirements",
            "Extremely difficult to debug when agents make wrong decisions",
            "Governance and compliance challenges in regulated industries"
          ]
        },
        {
          id: "vector",
          title: "Vector Databases & RAG",
          promise: "Semantic search and grounding LLMs in company data",
          limitations: [
            "Embedding quality depends entirely on underlying model",
            "Semantic search can miss exact matches",
            "Computationally expensive to regenerate embeddings",
            "Persistent hallucination risk in LLMs"
          ]
        },
        {
          id: "elt",
          title: "ELT & Lakehouse Architecture",
          promise: "Decouple storage and compute for flexibility",
          limitations: [
            "Shifts data quality responsibility downstream",
            "Requires strong governance to prevent data swamps",
            "More complex to implement than traditional ETL",
            "Requires skilled engineers to design and maintain"
          ]
        }
      ]
    },
    
    fr: {
      title: "L'Avenir de l'Ingénierie des Données",
      subtitle: "Problèmes des chaînes de valeur de données traditionnelles, solutions IA d'aujourd'hui et ce qui vient ensuite",
      exploreReport: "Explorer le Rapport",
      learnMore: "En Savoir Plus",
      
      // Problems Section
      problemsTitle: "Problèmes de la Chaîne de Valeur des Données Traditionnelle",
      problemsSubtitle: "L'architecture de données traditionnelle basée sur le batch et sur site s'effondre sous les exigences commerciales modernes.",
      
      // Future Problems Section
      futureProblemsTitle: "Défis Émergents dans le Futur Lointain (2030+)",
      futureProblemsSubtitle: "À mesure que l'ingénierie des données devient entièrement autonome et pilotée par l'IA, de nouvelles catégories de problèmes émergeront.",
      
      // Solutions Section
      solutionsTitle: "Solutions IA Actuelles et Limitations",
      solutionsSubtitle: "Bien que l'IA offre des solutions puissantes, chacune comporte des limitations importantes que les organisations doivent comprendre.",
      limitations: "Limitations Clés :",
      
      // Timeline Section
      timelineTitle: "L'Avenir de l'Ingénierie des Données",
      timelineSubtitle: "Évolution du court terme (2026) au long terme (2030+)",
      
      // Insights Section
      insightsTitle: "Principaux Enseignements et Thèmes",
      paradigmShift: "Le Changement de Paradigme",
      from: "Du Traditionnel :",
      to: "Au Moderne :",
      eightyTwenty: "La Règle des 80/20",
      costOfDirtyData: "Le Coût des Données Sales",
      consequences: "Conséquences :",
      solutionsLabel: "Solutions :",
      
      // Conclusion
      pathForward: "La Voie à Suivre",
      conclusionText: "La chaîne de valeur des données est en transition. Les organisations qui investissent dans les fondations de données, mettent en œuvre une observabilité complète et adoptent des systèmes autonomes prospéreront. Celles qui s'accrochent aux approches héritées se trouveront de plus en plus surpassées.",
      questionText: "La question n'est pas de savoir si cette transition se fera, mais à quelle vitesse votre organisation peut s'adapter.",
      downloadReport: "Télécharger le Rapport Complet",
      
      // Footer
      footerText: "Ce rapport synthétise les recherches des leaders du secteur, notamment Barr Moses, Gartner, McKinsey, dbt Labs et Alibaba Cloud.",
      copyright: "© 2026 Recherche en Ingénierie des Données. Tous droits réservés.",
      
      // Problems data
      problems: [
        {
          id: "latency",
          title: "La Crise de la Latence",
          summary: "Le traitement par batch fournit des insights des heures ou des jours trop tard",
          details: "Les travaux ETL traditionnels nocturnes créent une latence décisionnelle. 83 % des organisations utilisent désormais des pipelines de streaming en temps réel, tandis que seuls 33 % s'appuient uniquement sur le traitement par batch. L'analytique en temps réel et la détection des fraudes sont désormais des exigences commerciales, pas des luxes.",
          impact: "Élevé"
        },
        {
          id: "brittleness",
          title: "Fragilité et Inflexibilité",
          summary: "Le schéma-à-l'écriture se casse avec tout changement de source de données",
          details: "Les entrepôts de données traditionnels appliquent des schémas rigides, forçant les données dans des structures prédéfinies avant le stockage. Tout changement dans un système source—nouveaux champs, schémas modifiés, formats différents—casse l'ensemble du pipeline. Cette fragilité rend impossible de réagir rapidement aux besoins commerciaux.",
          impact: "Élevé"
        },
        {
          id: "scaling",
          title: "Coûts d'Évolutivité Prohibitifs",
          summary: "Le calcul et le stockage couplés créent une économie inefficace",
          details: "L'évolutivité des entrepôts sur site nécessite des achats de matériel coûteux. Le calcul et le stockage sont étroitement couplés, forçant le surprovisionnement pour les pics de charge. À l'échelle du pétaoctet, ce modèle devient économiquement insoutenable.",
          impact: "Critique"
        },
        {
          id: "quality",
          title: "Goulot d'Étranglement de la Qualité des Données",
          summary: "80 % du temps des projets IA consacré à la préparation des données",
          details: "Les problèmes de qualité des données ont des conséquences amplifiées dans les systèmes IA. Un seul point de données incorrect corrompt l'ensemble de la formation du modèle et propage les erreurs sur des milliers de prédictions. L'IA amplifie exponentiellement les problèmes traditionnels de qualité des données.",
          impact: "Critique"
        },
        {
          id: "unstructured",
          title: "Point Aveugle des Données Non Structurées",
          summary: "Aucune visibilité sur la qualité du texte, des images, de l'audio",
          details: "Les outils de surveillance traditionnels ne fonctionnent qu'avec des données structurées. Pourtant, la plupart des applications IA dépendent de données non structurées—e-mails, documents, images, audio—pour un contexte riche. Les organisations manquent de visibilité sur ces données critiques.",
          impact: "Élevé"
        },
        {
          id: "fragmentation",
          title: "Fragmentation et Gouvernance",
          summary: "Les données dispersées dans les systèmes sans source unique de vérité",
          details: "Les données vivent dans le CRM, l'e-commerce, l'analytique et d'innombrables autres systèmes. Établir une source unique de vérité est presque impossible. La lignée des données est peu claire, la gouvernance est incohérente et les contrôles d'accès sont ad hoc.",
          impact: "Élevé"
        }
      ],
      
      futureProblems: [
        {
          id: "agent-alignment",
          title: "Désalignement des Agents et Dérive Autonome",
          summary: "Les agents IA optimisent pour des objectifs involontaires",
          details: "Lorsque les systèmes autonomes prennent des décisions sans surveillance humaine, les désalignements subtils entre les objectifs déclarés et le comportement réel peuvent s'accumuler. Un agent optimisant la qualité des données pourrait supprimer des données légitimes qu'il classe comme anomalies. Un agent optimisant les coûts pourrait choisir des sources de données moins fiables mais moins chères. Ces désalignements se composent au fil du temps.",
          impact: "Critique"
        },
        {
          id: "ai-hallucination",
          title: "Hallucination à Grande Échelle",
          summary: "Les systèmes IA génèrent avec assurance de fausses perspectives de données",
          details: "À mesure que les systèmes IA deviennent plus autonomes et intégrés à la prise de décision, les hallucinations deviennent plus dangereuses. Un LLM pourrait générer une lignée de données plausible qui est complètement fabriquée. Un modèle pourrait signaler avec assurance des corrélations qui n'existent pas. À grande échelle, ces hallucinations pourraient conduire à des milliards de mauvaises décisions commerciales.",
          impact: "Critique"
        },
        {
          id: "adversarial-attacks",
          title: "Empoisonnement Adversarial des Données",
          summary: "Les acteurs malveillants injectent des données pour corrompre les systèmes IA",
          details: "À mesure que les systèmes de données deviennent plus précieux et autonomes, ils deviennent des cibles attrayantes pour les attaques adversariales. Les concurrents pourraient injecter des corruptions subtiles dans les sources de données partagées. Les États-nations pourraient empoisonner les données d'entraînement pour biaiser les systèmes IA. Détecter ces attaques devient exponentiellement plus difficile à mesure que les systèmes deviennent plus complexes.",
          impact: "Critique"
        },
        {
          id: "emergent-behavior",
          title: "Comportements Émergents et Conséquences Involontaires",
          summary: "Les systèmes complexes présentent des comportements absents dans les composants",
          details: "Lorsque plusieurs systèmes IA autonomes interagissent, des comportements émergents peuvent survenir qu'aucun système n'a intentionnés. Un agent de nettoyage de données pourrait entrer en conflit avec un agent de rétention de données, créant des défaillances en cascade. Plusieurs agents optimisant localement pourraient créer des inefficacités mondiales. Ces comportements émergents sont presque impossibles à prédire ou déboguer.",
          impact: "Élevé"
        },
        {
          id: "data-monopoly",
          title: "Monopole des Données et Risque de Concentration",
          summary: "Les systèmes IA centralisés créent des points de défaillance uniques",
          details: "À mesure que l'ingénierie des données devient entièrement autonome et centralisée, la concentration du pouvoir dans quelques grandes plates-formes augmente. Un seul bug ou attaque pourrait affecter des millions d'organisations simultanément. La perte d'expertise humaine en ingénierie des données signifie que moins de personnes comprennent le fonctionnement des systèmes ou peuvent intervenir en cas de défaillance.",
          impact: "Élevé"
        },
        {
          id: "context-collapse",
          title: "Effondrement du Contexte et Dérive Sémantique",
          summary: "Les systèmes IA perdent la compréhension du sens des données au fil du temps",
          details: "À mesure que les systèmes de données fonctionnent de manière autonome pendant des années, le contexte original et le sens des données peuvent être perdus. Un champ qui signifiait autrefois « âge du client » pourrait être réinterprété comme « ancienneté du compte » par des transformations automatisées. La dérive sémantique s'accumule silencieusement jusqu'à ce que les systèmes prennent des décisions basées sur des données fondamentalement mal comprises.",
          impact: "Élevé"
        }
      ],
      
      solutionsFr: [
        {
          id: "cleaning",
          title: "Nettoyage Automatisé des Données",
          promise: "L'IA détecte et signale automatiquement les problèmes de qualité des données",
          limitations: [
            "Nécessite des données d'entraînement propres (problème de poule et œuf)",
            "Impossible de comprendre les règles métier spécifiques au domaine",
            "Sur-corrige ou sous-corrige en fonction des modèles appris",
            "Nécessite une validation humaine importante pour les décisions critiques"
          ]
        },
        {
          id: "self-healing",
          title: "Pipelines Auto-Réparatrices",
          promise: "L'IA adapte les pipelines lorsque les systèmes source changent",
          limitations: [
            "Impossible de gérer automatiquement tous les types d'évolution de schéma",
            "Difficile à auditer et à expliquer les changements apportés par l'IA",
            "Peut masquer les problèmes sous-jacents de qualité des données",
            "Surcharge de performance due à la surveillance continue"
          ]
        },
        {
          id: "observability",
          title: "Plateformes d'Observabilité des Données",
          promise: "Surveillance en temps réel de la qualité et de la dérive des données",
          limitations: [
            "Fondamentalement réactif—détecte les problèmes après leur apparition",
            "Fonctionne mieux avec les données structurées; données non structurées difficiles",
            "Taux élevé de faux positifs dans la détection d'anomalies",
            "L'observabilité des agents reste immature"
          ]
        },
        {
          id: "agentic",
          title: "IA Agentique et Systèmes Autonomes",
          promise: "Les agents IA gèrent les tâches complexes de données de manière autonome",
          limitations: [
            "Encore aux premiers stades—pas prêt pour la production à grande échelle",
            "Lutte avec les exigences ambiguës ou conflictuelles",
            "Extrêmement difficile à déboguer lorsque les agents prennent de mauvaises décisions",
            "Défis de gouvernance et de conformité dans les industries réglementées"
          ]
        },
        {
          id: "vector",
          title: "Bases de Données Vectorielles et RAG",
          promise: "Recherche sémantique et ancrage des LLM dans les données de l'entreprise",
          limitations: [
            "La qualité de l'intégration dépend entièrement du modèle sous-jacent",
            "La recherche sémantique peut manquer les correspondances exactes",
            "Coûteux en calcul de régénérer les intégrations",
            "Risque persistant d'hallucination dans les LLM"
          ]
        },
        {
          id: "elt",
          title: "Architecture ELT et Lakehouse",
          promise: "Découpler le stockage et le calcul pour plus de flexibilité",
          limitations: [
            "Transfère la responsabilité de la qualité des données en aval",
            "Nécessite une gouvernance forte pour éviter les marécages de données",
            "Plus complexe à implémenter que l'ETL traditionnel",
            "Nécessite des ingénieurs compétents pour concevoir et maintenir"
          ]
        }
      ]
    }
  };

  const t = translations[language];

  const futureTimeline = [
    {
      period: language === "en" ? "2026" : "2026",
      title: language === "en" ? "Near-Term" : "Court Terme",
      color: "bg-blue-500",
      developments: language === "en" ? [
        "AI-ready data as core investment",
        "Agent observability standards",
        "Unstructured data monitoring",
        "Context engineering discipline"
      ] : [
        "Données prêtes pour l'IA comme investissement central",
        "Normes d'observabilité des agents",
        "Surveillance des données non structurées",
        "Discipline d'ingénierie du contexte"
      ]
    },
    {
      period: language === "en" ? "2027-2028" : "2027-2028",
      title: language === "en" ? "Medium-Term" : "Moyen Terme",
      color: "bg-purple-500",
      developments: language === "en" ? [
        "Autonomous data engineering at scale",
        "Semantic data governance",
        "Real-time model adaptation",
        "Federated learning & privacy-preserving AI"
      ] : [
        "Ingénierie des données autonome à grande échelle",
        "Gouvernance sémantique des données",
        "Adaptation des modèles en temps réel",
        "Apprentissage fédéré et IA préservant la confidentialité"
      ]
    },
    {
      period: language === "en" ? "2030+" : "2030+",
      title: language === "en" ? "Long-Term" : "Long Terme",
      color: "bg-green-500",
      developments: language === "en" ? [
        "Fully autonomous data value chains",
        "Semantic web of data",
        "Predictive data quality",
        "Trustworthy AI systems"
      ] : [
        "Chaînes de valeur de données entièrement autonomes",
        "Web sémantique des données",
        "Qualité des données prédictive",
        "Systèmes IA de confiance"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Language Toggle */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <Button
          variant={language === "en" ? "default" : "outline"}
          size="sm"
          onClick={() => setLanguage("en")}
          className="font-semibold"
        >
          English
        </Button>
        <Button
          variant={language === "fr" ? "default" : "outline"}
          size="sm"
          onClick={() => setLanguage("fr")}
          className="font-semibold"
        >
          Français
        </Button>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-blue-900 text-white py-20 px-4 mt-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl">
            {t.subtitle}
          </p>
          <div className="flex gap-4">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
              {t.exploreReport}
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              {t.learnMore}
            </Button>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="bg-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <img 
            src="https://private-us-east-1.manuscdn.com/sessionFile/zyvvQzXfykbvdCbi08Q8p1/sandbox/nZZ04l0xWRFmKOYFToKRXs-img-1_1770974956000_na1fn_aGVyby1kYXRhLXBpcGVsaW5l.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvenl2dlF6WGZ5a2J2ZENiaTA4UThwMS9zYW5kYm94L25aWjA0bDB4V1JGbUtPWUZUb0tSWHMtaW1nLTFfMTc3MDk3NDk1NjAwMF9uYTFmbl9hR1Z5Ynkxa1lYUmhMWEJwY0dWc2FXNWwucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ZCvuVptitooV12a1L7ooDekIF6mXnyLmW5mqH2XVHXK5tJwqUaAdQOyI3BgLqxDp3Xk8spWH4zNFvxgsvvqPk27KMOif9ayPbq5cNXtHet-2LX-WXh6rEds054fIcrhdhr4ZeD13iyyI2DArlSCg0yM0o3O7DhuOXk-4p76mnxpaCF6cgH7AEsB56fy5EqNfy4mJMtkanaauFtdiPLmlTjbzvFClQee8RV6-JBwXGDwHqsBq0dsTcfJGYa1f4A6V0Pe4c4BJjPTF~Pc5ckrulcz-CRfAcXvjzIEZdcvSBF5I52mdlryBi08Wax6wbIqXnFz4YpMVybUR3wExzhuXZA__"
            alt={language === "en" ? "Data Pipeline Transformation" : "Transformation du Pipeline de Données"}
            className="w-full rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">{t.problemsTitle}</h2>
          <p className="text-lg text-gray-600 mb-12">
            {t.problemsSubtitle}
          </p>
          
          <div className="grid gap-4">
            {t.problems.map((problem: any) => {
              const Icon = problem.id === "latency" ? TrendingUp : problem.id === "brittleness" ? AlertCircle : problem.id === "scaling" ? Database : problem.id === "quality" ? Eye : problem.id === "unstructured" ? Layers : Brain;
              const isExpanded = expandedProblem === problem.id;
              return (
                <Card key={problem.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                  <div
                    onClick={() => setExpandedProblem(isExpanded ? null : problem.id)}
                    className="p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">{problem.title}</h3>
                          <p className="text-gray-600">{problem.summary}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          (problem.impact === "Critical" || problem.impact === "Critique")
                            ? 'bg-red-100 text-red-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {problem.impact}
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </div>
                    </div>
                    
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed">{problem.details}</p>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Problems Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">{t.futureProblemsTitle}</h2>
          <p className="text-lg text-gray-600 mb-12">
            {t.futureProblemsSubtitle}
          </p>
          
          <div className="grid gap-4">
            {t.futureProblems.map((problem: any) => {
              const Icon = problem.id === "agent-alignment" ? AlertTriangle : problem.id === "ai-hallucination" ? Brain : problem.id === "adversarial-attacks" ? AlertCircle : problem.id === "emergent-behavior" ? Zap : problem.id === "data-monopoly" ? Database : Eye;
              const isExpanded = expandedFutureProblem === problem.id;
              return (
                <Card key={problem.id} className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-accent">
                  <div
                    onClick={() => setExpandedFutureProblem(isExpanded ? null : problem.id)}
                    className="p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-3 bg-accent/10 rounded-lg">
                          <Icon className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">{problem.title}</h3>
                          <p className="text-gray-600">{problem.summary}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          (problem.impact === "Critical" || problem.impact === "Critique")
                            ? 'bg-red-100 text-red-700' 
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {problem.impact}
                        </span>
                        <ChevronDown className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </div>
                    </div>
                    
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed">{problem.details}</p>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">{t.solutionsTitle}</h2>
          <p className="text-lg text-gray-600 mb-12">
            {t.solutionsSubtitle}
          </p>

          {/* Solutions Diagram */}
          <div className="mb-12">
            <img 
              src="https://private-us-east-1.manuscdn.com/sessionFile/zyvvQzXfykbvdCbi08Q8p1/sandbox/nZZ04l0xWRFmKOYFToKRXs-img-2_1770974949000_na1fn_YWktc29sdXRpb25zLWRpYWdyYW0.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvenl2dlF6WGZ5a2J2ZENiaTA4UThwMS9zYW5kYm94L25aWjA0bDB4V1JGbUtPWUZUb0tSWHMtaW1nLTJfMTc3MDk3NDk0OTAwMF9uYTFmbl9ZV2t0YzI5c2RYUnBiMjV6TFdScFlXZHlZVzAucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ih3~Yy7DiMZJctqFpPN~Zz11q7Bnj-Z2t2cgiX8UZA831KPvzfy4yWwnbpwkmjHkmELePqyB8mGRhFX8TchL1gHtpGXPizetPGzs~ZzfmtlejuxDWibaGJld55dLQAhtLfP2bUKa3y5tjlTWuf4oUkWhX3cihbnlacNFs1nZ~MExP2o0Z8xiupGn~iq2IXsWdfQ~j7w45Obuk713LKPIiXrZzl70zCPXx~GEA2OiplxjrcPpyWJNJYkrH22bYvFMirMvCkiLG60K6DLnSAO4XH3HmAJMnWqqhxOBvghGrdkPjtqnxcTLSluOsgH-nBsYVyZ7NKhnf9K5gpssnjA3oQ__"
              alt={language === "en" ? "AI Solutions Landscape" : "Paysage des Solutions IA"}
              className="w-full rounded-lg shadow-lg mb-12"
            />
          </div>

          <div className="grid gap-4">
            {(language === "en" ? (t as any).solutions : (t as any).solutionsFr).map((solution: any) => {
              const isExpanded = expandedSolution === solution.id;
              return (
                <Card key={solution.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                  <div
                    onClick={() => setExpandedSolution(isExpanded ? null : solution.id)}
                    className="p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{solution.title}</h3>
                        <p className="text-gray-600">{solution.promise}</p>
                      </div>
                      <ChevronDown className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                    
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <h4 className="font-semibold text-red-600 mb-3">{t.limitations}</h4>
                        <ul className="space-y-2">
                          {solution.limitations.map((limitation: string, idx: number) => (
                            <li key={idx} className="flex gap-3 text-gray-700">
                              <span className="text-red-500 font-bold">•</span>
                              <span>{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Timeline Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">{t.timelineTitle}</h2>
          <p className="text-lg text-gray-600 mb-12">
            {t.timelineSubtitle}
          </p>

          {/* Timeline Image */}
          <div className="mb-12">
            <img 
              src="https://private-us-east-1.manuscdn.com/sessionFile/zyvvQzXfykbvdCbi08Q8p1/sandbox/nZZ04l0xWRFmKOYFToKRXs-img-3_1770974948000_na1fn_dGltZWxpbmUtZnV0dXJl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvenl2dlF6WGZ5a2J2ZENiaTA4UThwMS9zYW5kYm94L25aWjA0bDB4V1JGbUtPWUZUb0tSWHMtaW1nLTNfMTc3MDk3NDk0ODAwMF9uYTFmbl9kR2x0Wld4cGJtVXRablYwZFhKbC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=CBmaH-S5BMx1DyowtTXeiyFO5Wuy4fuZ9bOuw5~EKxY~2-za5JxI95wmDK8fVVwpYcSEAPrp67eJIn9zaHr~epvqkhAEql4h4euBU2ibKbkHvHuF9BfRyWv3pJx67UHm6qHzjq3OfyaeWwgRWOGgKRp2oyTX9g8XqVPJNHMKqG2v0YQQpwy3QoG8ZMBjc6j4oOzKx6-KRXdilsA30VhXoNQY9ttYAwU4aNeQNcyXSLt9KF4OURBarxNsAmzgbwgvg0LMqmON8xpsD0sb6Th9oTwBG-5Ww152ykyBte9~tQ0ZS9H5vrBJiEJ0zFDybQtR566NQRRZx~Bwn01Xkl7Gdw__"
              alt={language === "en" ? "Future Timeline" : "Chronologie Future"}
              className="w-full rounded-lg shadow-lg mb-12"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {futureTimeline.map((phase, idx) => (
              <Card key={idx} className="border-t-4" style={{ borderTopColor: phase.color.replace('bg-', '#').replace('-500', '') }}>
                <CardHeader>
                  <CardTitle className="text-2xl">{phase.period}</CardTitle>
                  <CardDescription className="text-lg">{phase.title}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {phase.developments.map((dev, devIdx) => (
                      <li key={devIdx} className="flex gap-3">
                        <Zap className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{dev}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Insights Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">{t.insightsTitle}</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  {t.paradigmShift}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-700 mb-2">{t.from}</p>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    <li>• {language === "en" ? "Batch processing (nightly)" : "Traitement par batch (nocturne)"}</li>
                    <li>• {language === "en" ? "Schema-on-write" : "Schéma-à-l'écriture"}</li>
                    <li>• {language === "en" ? "Manual pipelines" : "Pipelines manuels"}</li>
                    <li>• {language === "en" ? "Data quality as afterthought" : "Qualité des données comme réflexion tardive"}</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-gray-700 mb-2">{t.to}</p>
                  <ul className="text-sm text-secondary space-y-1 ml-4">
                    <li>• {language === "en" ? "Real-time streaming" : "Streaming en temps réel"}</li>
                    <li>• {language === "en" ? "Schema-on-read" : "Schéma-à-la-lecture"}</li>
                    <li>• {language === "en" ? "Autonomous systems" : "Systèmes autonomes"}</li>
                    <li>• {language === "en" ? "AI-ready data as foundation" : "Données prêtes pour l'IA comme fondation"}</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/5 to-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-6 h-6 text-accent" />
                  {t.eightyTwenty}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-accent">80%</span> {language === "en" ? "of AI project time spent on data preparation" : "du temps des projets IA consacré à la préparation des données"}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-accent">83%</span> {language === "en" ? "of organizations use real-time streaming pipelines" : "des organisations utilisent des pipelines de streaming en temps réel"}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-accent">80%</span> {language === "en" ? "of Netflix recommendations from AI" : "des recommandations Netflix proviennent de l'IA"}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-accent">80%</span> {language === "en" ? "of engineering workforce needs AI upskilling by 2027" : "de la main-d'œuvre d'ingénierie a besoin d'une formation en IA d'ici 2027"}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-bold text-accent">95%</span> {language === "en" ? "AI failure rate driven by poor data, not models" : "Le taux d'échec de l'IA est dû à des données médiocres, pas à des modèles"}
                </p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 bg-gradient-to-r from-red-50 to-orange-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                  {t.costOfDirtyData}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  {language === "en" 
                    ? "A single incorrect data point can corrupt entire ML models and propagate errors across thousands of predictions. This amplification effect means data quality investments are no longer optional—they are existential."
                    : "Un seul point de données incorrect peut corrompre des modèles ML entiers et propager les erreurs sur des milliers de prédictions. Cet effet d'amplification signifie que les investissements dans la qualité des données ne sont plus optionnels—ils sont existentiels."}
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-white p-4 rounded-lg">
                    <p className="font-semibold text-gray-900 mb-2">{t.consequences}</p>
                    <ul className="text-gray-700 space-y-1">
                      <li>• {language === "en" ? "Corrupted model training" : "Formation de modèle corrompue"}</li>
                      <li>• {language === "en" ? "Systematic bias in decisions" : "Biais systématique dans les décisions"}</li>
                      <li>• {language === "en" ? "Regulatory violations" : "Violations réglementaires"}</li>
                      <li>• {language === "en" ? "Loss of stakeholder trust" : "Perte de confiance des parties prenantes"}</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <p className="font-semibold text-gray-900 mb-2">{t.solutionsLabel}</p>
                    <ul className="text-gray-700 space-y-1">
                      <li>• {language === "en" ? "Comprehensive data governance" : "Gouvernance complète des données"}</li>
                      <li>• {language === "en" ? "Automated quality monitoring" : "Surveillance automatisée de la qualité"}</li>
                      <li>• {language === "en" ? "Clear data lineage" : "Lignée des données claire"}</li>
                      <li>• {language === "en" ? "Continuous validation" : "Validation continue"}</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Conclusion Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-blue-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">{t.pathForward}</h2>
          <p className="text-xl mb-8 text-blue-100">
            {t.conclusionText}
          </p>
          <p className="text-lg text-blue-100 mb-8">
            {t.questionText}
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
            {t.downloadReport}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center text-sm">
          <p className="mb-4">
            {t.footerText}
          </p>
          <p className="text-gray-500">
            {t.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}
