export const courseHandouts = {
  "OOPs through Java": [
    {
      "title": "M1 — OOP Mental Model and Java Setup",
      "topics": [
        "Introduction to OOP",
        "OOP vs Procedural Programming",
        "Four Pillars — Encapsulation, Inheritance, Polymorphism, Abstraction",
        "Java History and Ecosystem",
        "JVM, JDK, JRE",
        "Java SE, EE, ME",
        "JDK 21, IntelliJ IDEA, VS Code",
        "Maven and Gradle",
        "Compilation, Bytecode and Execution",
        "Hello World and Person Class",
        "IDE Refactoring"
      ],
      "lab": "Rectangle Class with Area and Perimeter"
    },
    {
      "title": "M2 — Classes, Objects and Encapsulation",
      "topics": [
        "Classes and Objects",
        "new Keyword and Heap Allocation",
        "Instance vs Static Fields and Methods",
        "Default and Parameterized Constructors",
        "Constructor Chaining",
        "Access Modifiers",
        "Getters and Setters",
        "this Keyword",
        "Static Members",
        "equals() and hashCode() Contract"
      ],
      "lab": "BankAccount Class with Deposit and Withdrawal"
    },
    {
      "title": "M3 — Inheritance, Polymorphism and Interfaces",
      "topics": [
        "Inheritance and extends",
        "IS-A vs HAS-A",
        "Method Overriding",
        "Runtime Method Dispatch",
        "Object Class — equals(), hashCode(), toString(), clone()",
        "super Keyword",
        "Abstract Classes",
        "Interfaces and Multiple Interface Implementation",
        "Diamond Problem",
        "Default Methods",
        "Composition vs Inheritance",
        "Runtime Polymorphism"
      ],
      "lab": "Shape Interface with Circle, Rectangle and Triangle"
    },
    {
      "title": "M4 — Exception Handling and I/O",
      "topics": [
        "Introduction to Exceptions",
        "Exception Hierarchy",
        "Checked vs Unchecked Exceptions",
        "try, catch, finally",
        "Try-with-Resources",
        "Multi-catch and Rethrow",
        "Custom Exceptions",
        "Checked Exceptions in API Design",
        "File I/O",
        "java.nio.file — Files and Paths",
        "Text and Binary Files"
      ],
      "lab": "CSV-to-JSON Converter"
    },
    {
      "title": "M5 — Collections Framework and Generics",
      "topics": [
        "Introduction to Collections",
        "Collection, List, Set, Queue and Map",
        "ArrayList and LinkedList",
        "HashSet, LinkedHashSet, TreeSet",
        "HashMap, LinkedHashMap, TreeMap",
        "Generics and Type Safety",
        "Iterable and Iterator",
        "Comparable vs Comparator",
        "Collections.sort()",
        "ConcurrentHashMap and CopyOnWriteArrayList"
      ],
      "lab": "Library Management System"
    },
    {
      "title": "M6 — Modern Java: Lambdas, Streams, Records and AI Era",
      "topics": [
        "Lambda Expressions",
        "Method References",
        "Functional Interfaces — Function, Predicate, Consumer, Supplier",
        "Stream API — Filter, Map, Collect",
        "Lazy Evaluation",
        "Optional",
        "Records",
        "Sealed Classes",
        "var Keyword",
        "Virtual Threads",
        "AI Coding Assistants",
        "Java Design and Code Review"
      ],
      "lab": "Notification System with Email, SMS and Push Classes"
    }
  ],
  "Embedded Systems with IoT": [
    {
      "title": "CO1 — STM32 Microcontroller Architecture",
      "topics": [
        "Microcontroller vs Microprocessor",
        "On-chip Memory, Peripherals and Connectivity",
        "ARM Cortex-M Family",
        "Cortex-M7 and STM32H7",
        "STM32H7 Memory Map — Flash, ITCM, DTCM, AXI SRAM, Peripheral Region",
        "Clock Tree — HSE, HSI, PLL, Prescalers",
        "NVIC — Priority Levels, SysTick, Vector Table",
        "Boot Sequence and Startup File",
        "STM32CubeMX and STM32CubeIDE"
      ],
      "lab": "LED Blinking on Nucleo-H743ZI"
    },
    {
      "title": "CO2 — GPIO, ADC, Timers and PWM",
      "topics": [
        "GPIO Modes — Input, Output, Alternate Function",
        "Pull-up and Pull-down",
        "GPIO using HAL",
        "Button Reading and LED Control",
        "Timer Types — Basic, General-purpose, Advanced-control",
        "Timer Modes — Counting, Capture, Compare",
        "PWM — Frequency, Duty Cycle, Polarity",
        "STM32CubeMX PWM Configuration",
        "ADC — SAR Architecture, Channels, Resolution, Sampling Time",
        "Analog Sensor Sampling",
        "GPIO, ADC and PWM Troubleshooting"
      ],
      "lab": "Read a potentiometer or temperature sensor at a fixed rate"
    },
    {
      "title": "CO3 — Interrupts, Timers and Periodic Tasks",
      "topics": [
        "Polling vs Interrupts",
        "NVIC Priority and Pre-emption",
        "Interrupt Service Routines (ISR)",
        "ISR Design Practices",
        "Timer Interrupts and 1 kHz Control Tick",
        "External Interrupts (EXTI)",
        "Button and Limit Switch Callbacks",
        "DMA Fundamentals",
        "Bare-metal Periodic Tasks",
        "Tick-driven State Machines",
        "Introduction to RTOS"
      ],
      "lab": "Periodic control task using a timer interrupt"
    },
    {
      "title": "CO4 — Discrete-Time PID Control",
      "topics": [
        "Continuous PID — P, I, D Terms",
        "Discrete-Time PID",
        "Sampling Rate Selection",
        "Closed-loop Bandwidth",
        "Output Saturation",
        "Anti-windup",
        "Manual PID Tuning",
        "Step Response",
        "PID Implementation on a 1 kHz Timer Tick",
        "Closed-loop Stability",
        "Cascaded Control — Position and Velocity Loops"
      ],
      "lab": "Implement and evaluate a PID control loop"
    },
    {
      "title": "CO5 — Motor Drive Basics",
      "topics": [
        "PWM-based Motor Drive",
        "Duty Cycle and Average Voltage",
        "DC Motor and H-Bridge",
        "Direction and Speed Control",
        "BLDC Motors — Three-phase Windings, Six-step Commutation",
        "Stepper Motors — Full-step and Half-step",
        "Motor Driver ICs",
        "Integrated H-bridges and Three-phase Drivers",
        "Current Sensing — Shunt Resistor and Op-amp",
        "Operating Limits — Current, Temperature, Dead-time"
      ],
      "lab": "Combine PID Control with a Motor Drive"
    },
    {
      "title": "CO6 — CAN Bus Fundamentals",
      "topics": [
        "Introduction to CAN Bus",
        "Automotive and Industrial Applications",
        "Differential Signalling and Noise Immunity",
        "CAN-H and CAN-L",
        "Twisted Pair and 120 Ω Termination",
        "CAN Bit Rates",
        "CAN Frame — Identifier, DLC, Data, CRC, ACK",
        "Message Priority and Bus Arbitration",
        "CAN Transceivers",
        "STM32H7 FDCAN Configuration using HAL",
        "Transmit and Receive",
        "CANopen and J1939 — Overview"
      ],
      "lab": "Periodic Telemetry Exchange between Two STM32 Boards"
    }
  ],
  "Mathematics for DS & Analytics": [
    {
      "title": "Module I — Statistical Foundations and EDA",
      "topics": [
        "Population vs Sample",
        "Parameter vs Statistic",
        "Mean, Median, Mode",
        "Range, IQR, Variance, Standard Deviation",
        "Skewness and Kurtosis",
        "Distribution Shapes",
        "Exploratory Data Analysis (EDA)",
        "Box Plots, Histograms, Kernel Density Estimates"
      ]
    },
    {
      "title": "Module II — Probability Distributions for Data Science",
      "topics": [
        "Discrete Distributions — Bernoulli, Binomial, Geometric, Poisson",
        "Continuous Distributions — Uniform, Normal, Exponential, Gamma, Beta",
        "Probability Density Functions (PDF)",
        "Multivariate Normal Distribution",
        "Covariance Matrix",
        "Central Limit Theorem (CLT)",
        "Sampling Distributions",
        "Sample Mean and Variance",
        "t-Distribution and Standard Error",
        "Maximum Likelihood Estimation (MLE)"
      ]
    },
    {
      "title": "Module III — Hypothesis Testing",
      "topics": [
        "Null and Alternative Hypotheses",
        "One-sided and Two-sided Tests",
        "Test Statistics, p-values, Significance Levels",
        "Type I and Type II Errors",
        "Statistical Power",
        "One-sample, Independent and Paired t-tests",
        "Chi-squared Tests — Goodness of Fit, Independence",
        "One-way and Two-way ANOVA",
        "F-statistic and Post-hoc Tests",
        "NHST, P-hacking and Multiple Comparisons",
        "Effect Sizes and Confidence Intervals"
      ]
    },
    {
      "title": "Module IV — Regression and Correlation",
      "topics": [
        "Pearson, Spearman and Kendall Correlation",
        "Correlation vs Causation",
        "Simple Linear Regression",
        "Ordinary Least Squares (OLS)",
        "Normal Equations",
        "Multiple Regression and Matrix Formulation",
        "Residual Diagnostics",
        "Regression Assumptions",
        "R² and Adjusted R²",
        "Multicollinearity and VIF",
        "Ridge (L2), Lasso (L1), ElasticNet",
        "Bias–Variance Trade-off"
      ]
    },
    {
      "title": "Module V — Multivariate Analysis and Bayesian Stats",
      "topics": [
        "Principal Component Analysis (PCA)",
        "Dimensionality Reduction and Denoising",
        "Factor Analysis vs PCA",
        "MANOVA",
        "Bayesian Inference",
        "Prior, Likelihood, Posterior",
        "Bayes Update Rule",
        "Conjugate Priors — Beta-Binomial, Normal-Normal",
        "MCMC",
        "Metropolis-Hastings Algorithm",
        "PyMC and Stan"
      ]
    },
    {
      "title": "Module VI — Time Series and Modern Forecasting",
      "topics": [
        "Trend, Seasonality, Cyclical and Irregular Components",
        "Additive and Multiplicative Decomposition",
        "Stationarity and ADF Test",
        "Differencing",
        "ACF and PACF Plots",
        "ARIMA (p,d,q)",
        "Box–Jenkins Methodology",
        "Forecasting Evaluation — MAPE, MAE, RMSE",
        "Out-of-sample Evaluation",
        "Time Series Cross-validation",
        "Prophet",
        "N-BEATS",
        "Temporal Fusion Transformer",
        "TimesFM",
        "Classical vs Deep-learning Forecasting"
      ]
    }
  ],
  "Operating Systems": [
    {
      "title": "Unit I — Introduction to Operating Systems",
      "topics": [
        "OS as Extended Machine and Resource Manager",
        "Early Operating Systems",
        "Virtualization",
        "Dual-Mode and Multimode Operation",
        "System Calls",
        "OS Structures — Monolithic, Microkernel, Hybrid, Exokernel, Unikernel",
        "Process and Process Descriptor",
        "Process States and Context",
        "Process Creation and Forking",
        "Copy-on-Write",
        "Kernel and User Threads",
        "Process Termination, Orphans and Zombies",
        "POSIX Thread API"
      ]
    },
    {
      "title": "Unit II — Process Scheduling",
      "topics": [
        "When to Schedule",
        "Scheduler Entry Point",
        "Sleeping and Waking Up",
        "Preemption and Context Switching",
        "Scheduling Metrics",
        "FCFS, SJF, SRTF",
        "Round Robin and Priority Scheduling",
        "Multilevel Feedback Queue (MLFQ)",
        "Linux CFS — Virtual Runtime and Nice Value",
        "Real-Time Scheduling — Rate Monotonic, EDF",
        "Multiprocessor Scheduling",
        "Load Balancing and CPU Affinity"
      ]
    },
    {
      "title": "Unit III — Memory Management",
      "topics": [
        "Memory Hierarchy",
        "Address-Space Abstraction",
        "Paging and Segmentation",
        "Translation Lookaside Buffer (TLB)",
        "Multilevel Page Tables",
        "x86-64 Paging",
        "Page Faults and Demand Paging",
        "Copy-on-Write",
        "Memory-Mapped Files",
        "Page Replacement — FIFO, LRU, Clock",
        "Working-Set Model and Thrashing",
        "Huge Pages",
        "/proc File System"
      ]
    },
    {
      "title": "Unit IV — Storage and File Systems",
      "topics": [
        "File Abstraction",
        "Block Devices",
        "Superblock, Inodes and Data Blocks",
        "Directory Structure",
        "FFS",
        "Linux File Systems — ext2, ext3, ext4",
        "I/O Scheduling — Noop, Deadline, CFQ, BFQ",
        "HDD vs SSD vs NVMe",
        "Network File System (NFS)",
        "Direct I/O, Buffered I/O, Memory-Mapped I/O"
      ]
    },
    {
      "title": "Unit V — Concurrency and Synchronization",
      "topics": [
        "Concurrency and Race Conditions",
        "Mutual Exclusion",
        "Mutexes",
        "Semaphores — Counting and Binary",
        "Dijkstra’s P/V Operations",
        "Producer–Consumer",
        "Readers–Writers",
        "Dining Philosophers",
        "Condition Variables",
        "Wait, Signal and Broadcast",
        "Monitors",
        "Deadlock — Four Necessary Conditions",
        "Deadlock Detection, Avoidance and Prevention",
        "Thread-Safe Bounded Queue",
        "AI-generated Concurrent Code — Conceptual Review"
      ]
    },
    {
      "title": "Unit VI — Modern Operating Systems",
      "topics": [
        "BPF Architecture and Execution Overview",
        "JIT Compilation and Maps",
        "Modern File Systems — NTFS",
        "Journaling",
        "Containers — Cgroups and Namespaces",
        "Unikernels",
        "Lightweight Virtual Machines"
      ]
    }
  ],
  "Front End": [
    {
      "title": "M1 — Version Control and HTML5",
      "topics": [
        "Git and Version Control",
        "Git Installation and Configuration",
        "Git Life Cycle and Workflow",
        "Local and Remote Repositories",
        "Branching and Merging",
        "Merge Conflicts",
        "Git History and .gitignore",
        "HTML5 Structure",
        "Semantic Tags — section, aside, nav, header, footer",
        "Forms and Input Types",
        "Audio, Video and Images",
        "Form Attributes — placeholder, required, autofocus, pattern"
      ]
    },
    {
      "title": "M2 — CSS and JavaScript",
      "topics": [
        "CSS Syntax and Types",
        "CSS Selectors",
        "Box Model",
        "Positioning Techniques",
        "Flexbox and Grid",
        "Responsive Web Design",
        "Media Types and Queries",
        "Transitions and Transformations",
        "Keyframe Animations",
        "JavaScript Syntax and Data Types",
        "Operators, Functions and Control Structures",
        "Objects, Arrays, Sets and Maps",
        "DOM Manipulation",
        "Event Handling",
        "ES6+ Features",
        "Promises and Async/Await",
        "Fetch API"
      ]
    },
    {
      "title": "M3 — React",
      "topics": [
        "Introduction to React",
        "JSX",
        "Functional Components",
        "Props and State",
        "Event Handling",
        "Conditional and List Rendering",
        "Hooks — useState, useEffect",
        "Forms",
        "Component Communication",
        "React Router",
        "Application Structure",
        "Reusable Components and Atomic Design",
        "Redux Toolkit",
        "Material UI",
        "Tailwind CSS",
        "Deployment with Vite"
      ]
    },
    {
      "title": "M4 — Advanced React and Back-End with Node.js / Express",
      "topics": [
        "Context API",
        "Custom Hooks",
        "Lazy Loading",
        "Error Boundaries",
        "Jest",
        "React Testing Library",
        "Introduction to Node.js",
        "npm",
        "HTTP Server Development",
        "Express.js Setup and Routing",
        "RESTful APIs — GET and POST",
        "Middleware"
      ]
    },
    {
      "title": "M5 — Next.js and Full-Stack Development",
      "topics": [
        "Introduction to Next.js",
        "React vs Next.js",
        "File-based and Dynamic Routing",
        "API Routes",
        "Static Site Generation (SSG)",
        "Server-Side Rendering (SSR)",
        "Data Fetching",
        "Image Optimization",
        "SEO",
        "MongoDB and Mongoose",
        "Environment Variables",
        "Tailwind CSS",
        "Vercel Deployment"
      ],
      "lab": "Full-Stack Capstone Project"
    },
    {
      "title": "M6 — Production-Ready React",
      "topics": [
        "Production-ready React Practices",
        "Vite Build Pipeline",
        "Vercel Deployment",
        "Accessibility — WCAG AA",
        "Performance Optimization",
        "Memoization",
        "Code Splitting",
        "AI-augmented Frontend Development"
      ]
    }
  ]
};
