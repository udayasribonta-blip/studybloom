export const evenHandouts = {
  "Deep Learning with Accelerating Computing": [
    {
      "title": "CO1 — Neural Network Foundations",
      "topics": [
        "Perceptron and Decision Boundary",
        "XOR Problem",
        "Multi-layer Perceptrons (MLP)",
        "Universal Approximation Theorem",
        "Backpropagation and Chain Rule",
        "Activation Functions — Sigmoid, Tanh, ReLU, GELU, Swish",
        "Loss Functions — MSE, Cross-Entropy",
        "Optimizers — SGD, Momentum, Adam",
        "Learning Rate Schedules",
        "Dropout, Batch Normalization, Weight Decay",
        "Bias–Variance Trade-off"
      ],
      "lab": "Train an MLP on MNIST using PyTorch"
    },
    {
      "title": "CO2 — Convolutional Neural Networks",
      "topics": [
        "Introduction to CNNs",
        "Translation Invariance and Parameter Sharing",
        "Convolution — Kernels, Stride, Padding",
        "Max Pooling and Average Pooling",
        "Receptive Field",
        "CNN Architectures — LeNet, AlexNet, VGG, ResNet",
        "Transfer Learning",
        "Fine-tuning vs Feature Extraction",
        "Vision Transformers (ViT)",
        "CLIP and Vision Foundation Models"
      ],
      "lab": "Fine-tune ResNet-50 on CIFAR-10"
    },
    {
      "title": "CO3 — Sequence Models and Transformers",
      "topics": [
        "Recurrent Neural Networks (RNN)",
        "Vanishing Gradient Problem",
        "LSTM and GRU",
        "Attention — Query, Key, Value",
        "Scaled Dot-product Attention",
        "Self-attention vs Cross-attention",
        "Multi-head Attention",
        "Transformer Encoder and Decoder",
        "Positional Embeddings",
        "Layer Normalization",
        "Transformer Parallelization",
        "Foundation Models — GPT, BERT, T5",
        "Pre-training and Fine-tuning"
      ],
      "lab": "Build a 3-layer, 8-head Transformer in PyTorch"
    },
    {
      "title": "CO4 — GPU-Accelerated Training",
      "topics": [
        "GPU vs CPU for Deep Learning",
        "GPU Parallelism and SIMT",
        "CUDA — Kernels, Threads, Blocks, Grids",
        "PyTorch GPU Programming",
        "Mixed-precision Training — FP16 and FP32",
        "Gradient Accumulation",
        "Distributed Training",
        "PyTorch Distributed Data Parallel (DDP)",
        "All-reduce",
        "Profiling — torch.profiler, nvtop"
      ],
      "lab": "Compare CPU, GPU and Mixed-precision CNN Training"
    },
    {
      "title": "CO5 — Inference Optimization and Deployment",
      "topics": [
        "Training vs Inference",
        "Throughput and Latency",
        "Quantization — INT8, FP16",
        "Post-training Quantization",
        "Quantization-aware Training",
        "Structured and Unstructured Pruning",
        "Knowledge Distillation",
        "ONNX",
        "TensorRT",
        "NVIDIA Triton",
        "Serving Frameworks — TorchServe, TF Serving, vLLM"
      ],
      "lab": "Convert ResNet-50 to ONNX and deploy using Triton"
    },
    {
      "title": "CO6 — Modern Model Development Lifecycle",
      "topics": [
        "Experiment Tracking — W&B, MLflow, Neptune",
        "Hyperparameter Optimization",
        "Bayesian Optimization",
        "Optuna and W&B Sweeps",
        "Hugging Face Hub",
        "Training from Scratch vs Fine-tuning vs API",
        "API-based vs Self-hosted Models",
        "Model Choices — GPT-4, Claude, Gemini, Llama, Qwen, Mistral",
        "Cost, Latency and Customization",
        "Indian AI Compute Landscape — Yotta, AI4Bharat, IndiaAI Mission",
        "AI-augmented ML Development"
      ],
      "lab": "Train an Indian Dataset Image Classifier, track experiments, quantize and deploy a Streamlit/Gradio demo"
    }
  ],
  "Database Management Systems": [
    {
      "title": "M1 — Data Models and the Relational Foundation",
      "topics": [
        "Need for Databases and RDBMS",
        "Database History and Models",
        "Relational Model — Relations, Tuples, Schema, Instance",
        "Keys — Super, Candidate, Primary, Foreign",
        "Relational Algebra — Selection, Projection, Join, Union, Intersection, Difference",
        "DBMS Architecture",
        "ACID Properties",
        "OLTP vs OLAP"
      ],
      "lab": "PostgreSQL Schema Creation, Data Insertion and SELECT"
    },
    {
      "title": "M2 — SQL: Reading, Writing and Joining",
      "topics": [
        "DDL — CREATE, ALTER, DROP",
        "Constraints — NOT NULL, UNIQUE, CHECK, FOREIGN KEY",
        "DML — SELECT, INSERT, UPDATE, DELETE",
        "WHERE, ORDER BY, LIMIT",
        "Joins — INNER, LEFT, RIGHT, FULL, CROSS, SELF",
        "Aggregate Functions — COUNT, SUM, AVG, MIN, MAX",
        "GROUP BY, HAVING",
        "Subqueries and Correlated Subqueries",
        "CTEs and Recursive CTEs",
        "Window Functions — ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, PARTITION BY"
      ],
      "lab": "30 SQL Queries on Northwind / Sakila / Pagila"
    },
    {
      "title": "M3 — Schema Design and Normalisation",
      "topics": [
        "ER Modelling — Entities, Attributes, Relationships",
        "Relationship Types — 1:1, 1:N, M:N",
        "Weak Entities and ISA Hierarchies",
        "ER-to-Relational Mapping",
        "Junction Tables",
        "Functional Dependencies, Closures, Minimal Cover",
        "Normal Forms — 1NF, 2NF, 3NF, BCNF",
        "4NF and 5NF",
        "Denormalisation",
        "Schema Design Pitfalls"
      ],
      "lab": "Normalise a Library Database to BCNF"
    },
    {
      "title": "M4 — Storage, Indexing and Query Processing",
      "topics": [
        "Table Storage — Pages, Tuples, Heap",
        "B+-Tree Indexes",
        "Hash Indexes",
        "Composite Indexes",
        "Index-only Scans",
        "EXPLAIN and EXPLAIN ANALYZE",
        "Query Optimisation and Cost Estimation",
        "ANALYZE and Database Statistics",
        "Join Algorithms — Nested Loop, Hash Join, Merge Join",
        "Query Performance Problems and N+1 Queries"
      ],
      "lab": "Optimise a Query on a 1M-row Table"
    },
    {
      "title": "M5 — Transactions and Concurrency",
      "topics": [
        "Transactions — BEGIN, COMMIT, ROLLBACK",
        "ACID Properties",
        "Concurrency Anomalies — Dirty Read, Non-repeatable Read, Phantom Read, Lost Update, Write Skew",
        "Isolation Levels",
        "Shared and Exclusive Locks",
        "Two-phase Locking (2PL)",
        "Multiversion Concurrency Control (MVCC)",
        "Deadlock Detection and Resolution"
      ],
      "lab": "Compare READ COMMITTED and REPEATABLE READ using Two PostgreSQL Sessions"
    },
    {
      "title": "M6 — The Modern Database Landscape",
      "topics": [
        "NoSQL Databases",
        "Document Databases — MongoDB",
        "Key-Value Stores — Redis",
        "Wide-Column Stores — Cassandra, HBase",
        "Graph Databases — Neo4j, Cypher",
        "Vector Databases — pgvector, Pinecone, Weaviate, Qdrant",
        "Embeddings and Nearest-Neighbour Search",
        "RAG and Vector Storage",
        "Natural Language to SQL"
      ],
      "lab": "Vector Search with PostgreSQL and LLM-generated SQL Evaluation"
    }
  ],
  "Design and Analysis of Algorithms": [
    {
      "title": "M1 — Algorithm Analysis: Complexity and Correctness",
      "topics": [
        "Introduction to Algorithm Analysis",
        "Big-O, Big-Omega, Big-Theta, Little-o, Little-omega",
        "Best, Worst and Average Case",
        "Amortized Analysis",
        "Recurrence Relations",
        "Substitution Method",
        "Recursion Tree Method",
        "Master Theorem",
        "Space Complexity",
        "Loop Invariants and Mathematical Induction",
        "Empirical Analysis and Benchmarking"
      ]
    },
    {
      "title": "M2 — Divide and Conquer",
      "topics": [
        "Divide and Conquer Strategy",
        "Recurrence — T(n) = aT(n/b) + f(n)",
        "Merge Sort",
        "Quick Sort",
        "Pivot Selection",
        "Binary Search",
        "Lower Bound and Upper Bound",
        "Search on Answer",
        "Strassen’s Matrix Multiplication",
        "Fast Exponentiation",
        "Closest Pair of Points"
      ]
    },
    {
      "title": "M3 — Greedy Algorithms",
      "topics": [
        "Greedy Strategy",
        "Greedy Choice and Optimal Substructure",
        "Exchange Argument",
        "Cut Property",
        "Activity Selection",
        "Fractional Knapsack",
        "Fractional vs 0/1 Knapsack",
        "Huffman Coding",
        "Minimum Spanning Trees",
        "Kruskal’s Algorithm",
        "Prim’s Algorithm",
        "Dijkstra’s Algorithm"
      ]
    },
    {
      "title": "M4 — Dynamic Programming",
      "topics": [
        "Introduction to Dynamic Programming",
        "Overlapping Subproblems",
        "Optimal Substructure",
        "Memoization vs Tabulation",
        "Fibonacci and Climbing Stairs",
        "Longest Increasing Subsequence (LIS)",
        "Longest Common Subsequence (LCS)",
        "Edit Distance",
        "0/1 Knapsack",
        "Matrix Chain Multiplication",
        "Optimal Binary Search Tree",
        "DP on Trees and DAGs"
      ]
    },
    {
      "title": "M5 — Graph Algorithms",
      "topics": [
        "Adjacency List and Adjacency Matrix",
        "BFS and DFS",
        "Topological Sorting",
        "Kahn’s Algorithm",
        "Bellman–Ford Algorithm",
        "Negative Cycle Detection",
        "Floyd–Warshall Algorithm",
        "Johnson’s Algorithm",
        "Connected Components",
        "Strongly Connected Components",
        "Kosaraju and Tarjan Algorithms",
        "Articulation Points and Bridges",
        "Graph Databases and Graph Neural Networks"
      ]
    },
    {
      "title": "M6 — NP-Completeness and Advanced Topics",
      "topics": [
        "P, NP, NP-hard, NP-complete",
        "P vs NP",
        "Polynomial-time Reductions",
        "SAT and 3-SAT",
        "Vertex Cover and Clique",
        "Independent Set",
        "Hamiltonian Cycle",
        "Travelling Salesperson Problem (TSP)",
        "Subset Sum",
        "Graph Coloring",
        "Approximation Algorithms",
        "Randomized Algorithms and Heuristics",
        "Parameterized Complexity",
        "Exact Exponential Algorithms",
        "Streaming Algorithms and Sketching",
        "Online Algorithms",
        "AI-assisted Algorithm Design"
      ]
    }
  ],
  "Cloud Infrastructure and Services": [
    {
      "title": "CO1 — Cloud Computing Fundamentals",
      "topics": [
        "Introduction to Cloud Computing",
        "Service Models — IaaS, PaaS, SaaS",
        "On-demand Computing",
        "Elasticity and Pay-per-use",
        "Multi-tenancy",
        "Public, Private and Hybrid Clouds",
        "Major Cloud Providers"
      ]
    },
    {
      "title": "CO2 — Compute Services",
      "topics": [
        "Virtual Machines — Amazon EC2",
        "Serverless Computing — AWS Lambda, Cloud Functions",
        "Container Services — ECS, AKS, GKE",
        "Cloud Service Model Selection"
      ]
    },
    {
      "title": "CO3 — Storage Services",
      "topics": [
        "Object Storage — S3, Azure Blob Storage",
        "Block Storage — EBS, Azure Disks",
        "File Storage — EFS, Azure Files",
        "Managed Databases — RDS, Cloud SQL",
        "NoSQL Databases — DynamoDB, Cosmos DB"
      ]
    },
    {
      "title": "CO4 — Cloud Networking",
      "topics": [
        "Virtual Private Cloud (VPC)",
        "Subnets",
        "Load Balancers — ALB, NLB",
        "Content Delivery Networks (CDN)",
        "CloudFront and Cloudflare"
      ]
    },
    {
      "title": "Cloud Security and IAM",
      "topics": [
        "Security-related topics are excluded from this outline"
      ]
    },
    {
      "title": "CO6 — Modern Cloud-Native Patterns",
      "topics": [
        "Containers and Docker",
        "Kubernetes",
        "Serverless Architectures",
        "Infrastructure as Code (IaC)",
        "Terraform and CloudFormation",
        "FinOps",
        "Cloud Cost Management"
      ]
    }
  ],
  "Embedded Software Development": [
    {
      "title": "CO1 — Firmware Foundations",
      "topics": [
        "Embedded Software Architecture",
        "Compiler, Assembler and Linker",
        "ELF and Map Files",
        "Cortex-M7 Reset Sequence",
        "Startup Files and Linker Scripts",
        "STM32H753 Memory Layout",
        "Embedded C — Pointers, Registers, Masks and Shifts",
        "Stack, Static Memory and Heap",
        "Memory Alignment and Ring Buffers",
        "Clock Tree, GPIO and Timers",
        "PWM and Input Capture",
        "Interrupts and NVIC",
        "HardFault Debugging"
      ],
      "lab": "NUCLEO-H753ZI, PWM Fan and Speed Measurement"
    },
    {
      "title": "CO2 — Drivers and RTOS",
      "topics": [
        "Layered Driver Architecture",
        "SPI and ADXL345",
        "DMA and FIFO",
        "Cortex-M7 Cache Coherency",
        "CAN and CAN FD Fundamentals",
        "USB Device Descriptors and Endpoints",
        "FreeRTOS Task Scheduling",
        "Rate-Monotonic Scheduling",
        "WCET and Response-Time Analysis",
        "Concurrency in C",
        "C11 Atomics and Memory Barriers",
        "Queues, Notifications, Stream Buffers and Mutexes",
        "Priority Inversion",
        "SystemView and Zephyr Overview"
      ]
    },
    {
      "title": "CO3 — Firmware Engineering for the Field",
      "topics": [
        "Firmware Test Pyramid",
        "Unity and CMock",
        "Mocking Hardware Interfaces",
        "Line and Branch Coverage",
        "MISRA C:2023",
        "Firmware Release Lifecycle",
        "ISO-TP and UDS Overview",
        "Continuous Integration",
        "Renode Simulation",
        "Hardware-in-the-Loop Testing",
        "Release Management"
      ]
    },
    {
      "title": "CO4 — Embedded Linux and Yocto",
      "topics": [
        "Embedded Linux Boot Chain",
        "Device Tree and Overlays",
        "Kernel Configuration",
        "Root Filesystems",
        "QEMU",
        "BitBake and Yocto",
        "Layers, Recipes and .bbappend",
        "BSP and Distribution Layers",
        "Kas Configuration",
        "Build Logs and Development Tools",
        "Extensible SDK",
        "Software Bill of Materials (SBOM)"
      ]
    },
    {
      "title": "CO5 — Linux Device Drivers",
      "topics": [
        "Kernel Space and Kernel Modules",
        "Linux Device Model",
        "Platform Drivers",
        "Device Tree Bindings",
        "Interrupts and Execution Contexts",
        "Character Devices",
        "read, poll, ioctl",
        "SPI and Regmap",
        "Industrial I/O (IIO)",
        "USB Drivers and URBs",
        "Spinlocks and Mutexes",
        "Object Lifetime and Reference Counting",
        "KUnit and Kernel Testing"
      ]
    },
    {
      "title": "CO6 — Integration and Real-Time Systems",
      "topics": [
        "SocketCAN Gateway Architecture",
        "Systemd Services",
        "Watchdog Concepts",
        "Real-Time Linux",
        "PREEMPT_RT",
        "Scheduling and Latency Measurement",
        "Cortex-M4F and RPMsg",
        "Boot-Time Measurement",
        "Firmware and Linux Integration",
        "Hardware-in-the-Loop Testing"
      ],
      "lab": "Integrate an Embedded Node and Linux Gateway"
    }
  ]
};
