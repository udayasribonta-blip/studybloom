import { subjects } from "./data.js";

const subject = subjects[4]; // AI & Machine Learning

// Both received 4-mark sets, combined and numbered 1–24 in the order sent.
export const aiml4 = [
  {
    id: 8001, subject, marks: 4,
    q: "1. An autonomous campus shuttle must safely transport students between buildings. Identify the Performance Measure and Environment using PEAS.",
    a: "1. PEAS stands for Performance Measure, Environment, Actuators, and Sensors.\n2. Performance Measure: Safe transport, reaching destinations on time, passenger comfort, and minimum accidents.\n3. Environment: Campus roads, buildings, students, vehicles, traffic signals, and obstacles.\n4. Actuators: Steering, brakes, accelerator, wheels, and doors.\n5. Sensors: Cameras, GPS, speed sensors, distance sensors, and obstacle detectors.",
    example: "The shuttle uses GPS to locate itself and cameras to detect students before moving safely to its destination.",
    diagram: "PEAS for campus shuttle\nPerformance measure → safe, timely, comfortable transport\nEnvironment        → campus, students, roads, traffic\nActuators          → steering, brakes, accelerator, doors\nSensors            → cameras, GPS, speed and distance sensors"
  },
  {
    id: 8002, subject, marks: 4,
    q: "2. A disaster-management robot searches for a victim through multiple paths. Explain how BFS explores the search space.",
    a: "1. Breadth First Search (BFS) is an uninformed search algorithm that explores nodes level by level.\n2. It starts at the initial node and visits all neighbouring nodes before moving to the next level.\n3. It uses a Queue (FIFO: First In, First Out) to store nodes waiting to be explored.\n4. It continues level by level until it finds the victim or exhausts the search space.\n5. In an unweighted search tree, BFS finds a goal with the fewest edges.",
    example: "If the victim is at node F, the robot visits A, B, C, D, E, then finds F.",
    flow: [
      { title: "Start at the initial node", detail: "Place the starting node in a FIFO queue." },
      { title: "Explore the current level", detail: "Remove the first node and add its unvisited neighbours to the queue." },
      { title: "Check for the victim", detail: "If the goal is not found, continue with the next queued node." },
      { title: "Continue level by level", detail: "BFS visits nearer levels before deeper levels." },
    ],
    image: "/Bfs%20tree.png.jpeg",
    imageLabel: "BFS search tree"
  },
  {
    id: 8003, subject, marks: 4,
    q: "3. An online shop records customer clicks as Yes or No. Explain why the Bernoulli distribution is suitable.",
    a: "1. The Bernoulli distribution models one experiment with exactly two possible outcomes.\n2. Here the outcomes are Success (Yes, clicked) and Failure (No, did not click).\n3. It assigns probability p to success and 1 − p to failure.\n4. It is suitable because each customer either clicks the advertisement or does not click it.",
    formula: "P(X = x) = p^x (1 − p)^(1 − x),  where x ∈ {0, 1}",
    example: "If the click probability is p = 0.7, then P(Yes) = 0.7 and P(No) = 1 − 0.7 = 0.3."
  },
  {
    id: 8004, subject, marks: 4,
    q: "4. A machine-learning model performs well on training data but poorly on testing data. Identify the problem and explain its cause.",
    a: "1. This problem is called overfitting.\n2. The model learns the training examples too closely, including unnecessary details and noise.\n3. It can be caused by an overly complex model, too little training data, or excessive training.\n4. The model performs well on training data but does not generalize well to new, unseen data.",
    example: "A student memorizes textbook answers but cannot answer new exam questions; similarly, an overfitted model struggles with unseen data."
  },
  {
    id: 8005, subject, marks: 4,
    q: "5. A smart-home system controls lights, fans, and air conditioners. Identify its Sensors and Actuators using PEAS.",
    a: "1. Sensors collect information about the surroundings and user requirements.\n2. Temperature sensors detect room temperature; motion sensors detect people.\n3. Actuators perform actions based on the collected information.\n4. Lights, fans, and air conditioners are actuators that control the home environment.",
    example: "When a motion sensor detects someone entering a room, the system switches on the lights.",
    flow: [
      { title: "Sensors detect the room", detail: "Motion and temperature sensors collect current conditions." },
      { title: "Controller checks requirements", detail: "The system decides what action is needed." },
      { title: "Actuators respond", detail: "Lights, fans, or the air conditioner switch on or adjust." },
      { title: "Room condition changes", detail: "Sensors measure the updated environment again." },
    ]
  },
  {
    id: 8006, subject, marks: 4,
    q: "6. A robot must find an exit in a building with rooms and corridors. Explain how DFS can solve this problem.",
    a: "1. Depth First Search (DFS) explores one path as deeply as possible before backtracking.\n2. It starts at the initial room and moves to an unvisited neighbouring room.\n3. It uses a Stack (LIFO: Last In, First Out) to track exploration and backtracking.\n4. It continues until the exit is found or all paths have been visited.\n5. DFS may find an exit without checking every room, but it does not guarantee the shortest path.",
    example: "If the exit is at E, the robot explores A, B, and D first; after reaching a dead end, it backtracks to B and explores E.",
    flow: [
      { title: "Start at the current room", detail: "Mark the room visited and place it on a LIFO stack." },
      { title: "Choose an unvisited corridor", detail: "Move to one neighbouring room and continue deeper." },
      { title: "Check for the exit", detail: "If it is not found and no new corridor remains, backtrack using the stack." },
      { title: "Continue or finish", detail: "Repeat until the exit is found or every reachable room is visited." },
    ],
    image: "/Dfs%20tree.png.jpeg",
    imageLabel: "DFS search tree"
  },
  {
    id: 8007, subject, marks: 4,
    q: "7. Customer ages approximately follow a bell-shaped pattern. Explain why the Gaussian distribution is suitable.",
    a: "1. The Gaussian (Normal) distribution is a continuous probability distribution with a bell-shaped curve.\n2. Most values are concentrated around the mean.\n3. It is symmetric: values on either side of the mean follow a similar pattern.\n4. It is suitable when customer ages approximately follow this normal pattern.",
    formula: "f(x) = [1 / (σ√(2π))] · e^(−(x − μ)^2 / (2σ^2))\nμ = mean;  σ = standard deviation",
    example: "If the average customer age is 30 years, most customers may be near 30, with fewer much younger or older customers.",
    image: "/Gaussian.png.jpeg"
  },
  {
    id: 8008, subject, marks: 4,
    q: "8. A researcher tests whether a new teaching method improves student performance. Formulate suitable null and alternative hypotheses.",
    a: "1. The null hypothesis (H₀) states that the new method does not improve average performance.\n2. The alternative hypothesis (H₁) states that the new method improves average performance.\n3. The researcher uses a statistical test to decide whether the observed evidence is sufficient to support H₁.\n4. This is a one-sided test because the question asks specifically about improvement.",
    formula: "Let μ_new = mean score with new method; μ_old = mean score with old method.\nH₀: μ_new ≤ μ_old\nH₁: μ_new > μ_old",
    example: "If the new-method group scores higher, the researcher tests whether the improvement is statistically significant."
  },
  {
    id: 8009, subject, marks: 4,
    q: "9. An agricultural robot monitors crops and removes weeds. Identify all four PEAS elements.",
    a: "1. PEAS describes an agent using Performance Measure, Environment, Actuators, and Sensors.\n2. Performance Measure: Accurate weed removal, crop safety, minimum damage, and efficient operation.\n3. Environment: Fields, crops, weeds, soil, plants, and weather.\n4. Actuators: Robotic arms, cutting tools, wheels, and motors.\n5. Sensors: Cameras, GPS, soil sensors, and object-detection sensors.",
    example: "A camera identifies a weed, and a robotic arm removes it without damaging nearby crops.",
    diagram: "PEAS for agricultural robot\nPerformance → remove weeds accurately; protect crops\nEnvironment → field, crops, weeds, soil, weather\nActuators   → arm, cutter, wheels, motors\nSensors     → camera, GPS, soil and object sensors"
  },
  {
    id: 8010, subject, marks: 4,
    q: "10. A navigation app must find a route between cities with different road costs. Explain how UCS selects nodes and finds a least-cost path.",
    a: "1. Uniform Cost Search (UCS) searches for a path with the lowest total cost.\n2. It selects the node with the smallest cumulative path cost from the start.\n3. A Priority Queue orders nodes by cumulative cost.\n4. With non-negative step costs, UCS returns a least-cost path when the destination is removed from the queue for expansion.",
    example: "UCS compares the total cost of each candidate route and chooses A → C → D, whose cost is 15 + 10 = 25.",
    flow: [
      { title: "Start at the source", detail: "Insert the source city with path cost zero." },
      { title: "Choose the cheapest route so far", detail: "A priority queue returns the city with the lowest cumulative cost." },
      { title: "Expand and update routes", detail: "Add its outgoing roads and update their cumulative costs." },
      { title: "Select the destination", detail: "When the destination is removed from the queue, its route is least-cost (for non-negative road costs)." },
    ],
    table: [["Route", "Travel cost"], ["A → B → D", "10 + 20 = 30"], ["A → C → D", "15 + 10 = 25"], ["A → D", "40"], ["Least-cost route", "A → C → D = 25"]]
  },
  {
    id: 8011, subject, marks: 4,
    q: "11. A quality-control process inspects 15 components, each defective or non-defective. Explain why the Binomial distribution is suitable.",
    a: "1. The Binomial distribution counts successes in a fixed number of independent trials.\n2. The number of trials is fixed: n = 15 components.\n3. Each trial has two outcomes: defective or non-defective.\n4. The probability p of a defect is assumed constant for every component, and inspections are independent.",
    formula: "P(X = k) = C(n, k) p^k (1 − p)^(n − k)\nHere n = 15; k = number of defective components; p = defect probability",
    example: "For exactly 3 defective components, substitute n = 15 and k = 3 in the Binomial formula, assuming constant p and independent inspections."
  },
  {
    id: 8012, subject, marks: 4,
    q: "12. A team obtains p-value 0.03 when testing whether a new teaching method improves performance at a 5% significance level. Interpret and decide about H₀.",
    a: "1. The p-value is 0.03 and the significance level is α = 0.05.\n2. Since 0.03 < 0.05, the result is statistically significant.\n3. Reject the null hypothesis (H₀).\n4. There is sufficient statistical evidence, at the 5% level, that the new method improves performance.",
    formula: "p-value = 0.03\nα = 0.05\n0.03 < 0.05  ⇒  Reject H₀",
    example: "Because the observed result would be unlikely under H₀ at the 5% threshold, the team rejects H₀."
  },
  {
    id: 8013, subject, marks: 4,
    q: "13. Formulate L1 (Lasso) and L2 (Ridge) cost functions. Explain why L1 induces sparsity.",
    a: "1. L1 (Lasso) adds the absolute values of the weights as a penalty.\n2. L2 (Ridge) adds the squared weights as a penalty; it reduces large weights but usually does not make them exactly zero.\n3. L1 can drive less-important feature weights exactly to zero.\n4. This feature selection creates a sparse model.",
    formula: "L1 / Lasso:  J(w) = MSE + λ Σ_j |w_j|\nL2 / Ridge:  J(w) = MSE + λ Σ_j w_j^2",
    example: "L1 regularization may change weights [5, 3, 0.2] to [4.5, 2.5, 0], removing the least useful feature."
  },
  {
    id: 8014, subject, marks: 4,
    q: "14. Describe the maximum-margin optimization problem for SVM and explain the role of kernel K(xᵢ, xⱼ).",
    a: "1. A Support Vector Machine (SVM) is a supervised classifier that finds a separating hyperplane.\n2. It maximizes the margin between classes; the closest training points are the support vectors.\n3. For linearly separable data, it minimizes the weight norm subject to classification constraints.\n4. A kernel computes similarity in a transformed feature space and lets SVM model nonlinear boundaries without explicitly calculating that transformation.",
    formula: "Minimize:  (1/2) ||w||²\nSubject to:  yᵢ(wᵀxᵢ + b) ≥ 1\nKernel:  K(xᵢ, xⱼ) = φ(xᵢ)ᵀ φ(xⱼ)",
    example: "An RBF kernel can separate data arranged in circles when a straight line cannot separate the classes."
  },
  {
    id: 8015, subject, marks: 4,
    q: "15. Outline k-Means steps and explain how its objective function is minimized iteratively.",
    a: "1. Initialization: Choose the number of clusters K and initial centroids.\n2. Assignment: Assign each data point to its nearest centroid.\n3. Update: Recalculate each centroid as the mean of its assigned points.\n4. Repeat assignment and update until centroids or assignments stop changing.\n5. Each assignment/update iteration does not increase the within-cluster sum of squared distances, so the objective converges to a local minimum.",
    formula: "J = Σ(i=1 to K) Σ(x ∈ Cᵢ) ||x − μᵢ||²",
    example: "k-Means can group students by marks: assign each student to the nearest group mean, then recompute the group means."
  },
  {
    id: 8016, subject, marks: 4,
    q: "16. Explain explained variance ratio in PCA and how eigenvalues λⱼ determine the number of components.",
    a: "1. PCA reduces the number of features while retaining as much data variance as possible.\n2. Each eigenvalue λⱼ gives the variance captured by its corresponding principal component.\n3. The explained variance ratio gives that component's share of total variance.\n4. Select the components with the largest eigenvalues until the desired cumulative explained variance is reached.",
    formula: "EVRⱼ = λⱼ / Σᵢ λᵢ\nCumulative EVR(k) = Σ(j=1 to k) EVRⱼ",
    example: "If the first two components explain 60% and 25%, together they retain 85% of the total variance."
  },
  {
    id: 8017, subject, marks: 4,
    q: "17. Explain how random-feature selection and bagging reduce variance in a Random Forest loan-default model.",
    a: "1. Bagging trains each decision tree on a different bootstrap sample drawn from the training data.\n2. At each split, random-feature selection lets the tree consider only a random subset of features.\n3. This makes trees less correlated and reduces the effect of any one training sample or feature.\n4. Combining tree predictions by majority vote reduces variance, improving stability and generalization.",
    example: "If 7 of 10 trees predict No Default, the forest predicts No Default; the combined result is less dependent on one tree.",
    flow: [
      { title: "Training Data", detail: "Start with the bank's labelled customer records." },
      { title: "Bootstrap Samples", detail: "Random samples are selected with replacement." },
      { title: "Multiple Decision Trees", detail: "Each tree is trained on a different sample." },
      { title: "Random Feature Subset at Each Split", detail: "Each tree considers randomly selected features at every split." },
      { title: "Majority Voting", detail: "Combine predictions from all trees." },
      { title: "Final Loan Default Prediction", detail: "Output Default or No Default." },
    ]
  },
  {
    id: 8018, subject, marks: 4,
    q: "18. Analyze how stratified k-fold cross-validation supports reliable evaluation for imbalanced classes.",
    a: "1. Stratified k-fold divides data into k folds while keeping approximately the same class proportions in each fold.\n2. With 5% positive patients, each fold contains about 5% positive cases.\n3. The model trains on k−1 folds and is evaluated on the remaining fold; this repeats k times.\n4. The results cover all folds and provide a more reliable estimate, including performance on the minority class.",
    example: "For 1,000 patients with 50 positive cases, five stratified folds contain about 10 positive patients each."
  },
  {
    id: 8019, subject, marks: 4,
    q: "19. Demonstrate how ε and MinPts let DBSCAN form arbitrary-shaped clusters and filter GPS noise.",
    a: "1. DBSCAN is a density-based clustering algorithm that groups nearby points.\n2. Epsilon (ε) sets the maximum distance for two points to count as neighbours.\n3. MinPts sets the minimum number of points required in an ε-neighbourhood to be considered dense.\n4. Connected dense regions form clusters of arbitrary shape; points outside dense regions are labelled noise.",
    example: "GPS locations along a curved road can form one cluster, while isolated GPS error locations are marked as noise.",
    diagram: "Dense curved region:  • • •\n                  • •       → cluster\n                    • • •\nIsolated point:                         × → noise"
  },
  {
    id: 8020, subject, marks: 4,
    q: "20. Show how SVD components relate to PCA projections and form the reduced representation of centered X.",
    a: "1. For centered data, write the Singular Value Decomposition as X = UΣVᵀ.\n2. Columns of V are principal directions; columns of U are left singular vectors; Σ contains singular values.\n3. The PCA variance for component j is λⱼ = σⱼ²/(m−1), where m is the number of samples.\n4. Select the first k directions Vₖ and project X onto them to get the reduced representation Z.",
    formula: "X = UΣVᵀ\nλⱼ = σⱼ² / (m − 1)\nZ = XVₖ = UₖΣₖ",
    example: "A dataset with 5 features can be projected onto its first 2 principal directions to create a 2-feature representation.",
    flow: [
      { title: "Centered Data X", detail: "Begin with each feature mean-subtracted." },
      { title: "SVD Decomposition", detail: "Factor X into U, Σ, and Vᵀ." },
      { title: "Select Principal Directions", detail: "Choose the first k columns of V to form Vₖ." },
      { title: "Project the Data", detail: "Calculate Z = XVₖ = UₖΣₖ to get the reduced representation." },
    ]
  },
  {
    id: 8021, subject, marks: 4,
    q: "21. Explain the machine-learning lifecycle and identify where data leakage must be prevented.",
    a: "1. Problem definition: Set the goal and target variable.\n2. Data preparation: Collect, clean, preprocess, and split the data.\n3. Model development: Train, tune, and evaluate the model.\n4. Deployment and monitoring: Use the model and monitor its performance.\n5. Prevent leakage at splitting, preprocessing, feature selection, and training: fit transformations using training data only, then apply them to validation/test data.",
    example: "Using future loan-default information to predict an earlier default leaks information that would not have been available at prediction time.",
    flow: [
      { title: "Problem Definition", detail: "Set the goal and target variable." },
      { title: "Data Preparation and Split", detail: "Collect, clean, preprocess, then split data; fit transformations on training data only." },
      { title: "Train and Tune", detail: "Train the model and tune parameters without using held-out test information." },
      { title: "Evaluate", detail: "Measure performance on separate validation/test data." },
      { title: "Deploy and Monitor", detail: "Use the model and check its performance over time." },
    ]
  },
  {
    id: 8022, subject, marks: 4,
    q: "22. Compare the Normal Equation with Gradient Descent as feature dimension grows.",
    a: "1. The Normal Equation computes weights directly, without iterative updates or a learning rate.\n2. It requires solving a matrix system involving XᵀX; matrix computation becomes costly as the number of features grows.\n3. Gradient Descent repeatedly updates weights in the direction that reduces the cost and requires a learning rate.\n4. For large feature sets, Gradient Descent is often more practical because it avoids explicitly inverting XᵀX.",
    formula: "Normal Equation:  w = (XᵀX)⁻¹Xᵀy\nGradient Descent:  w := w − α∇J(w)",
    example: "For a small feature set, the Normal Equation can solve directly; with many features, iterative Gradient Descent can avoid an expensive matrix inverse.",
    table: [["Method", "How weights are found", "As features grow"], ["Normal Equation", "Direct matrix calculation", "Matrix solve/inversion becomes costly"], ["Gradient Descent", "Repeated cost-reducing updates", "Often more practical; choose learning rate α"]]
  },
  {
    id: 8023, subject, marks: 4,
    q: "23. Formulate Information Gain using Shannon Entropy and explain its role in decision-tree splitting.",
    a: "1. Shannon Entropy measures uncertainty or class impurity in a dataset.\n2. Information Gain measures how much entropy decreases after splitting on feature A.\n3. For each candidate feature, calculate parent entropy and the weighted child entropy.\n4. A decision tree selects the feature with the highest Information Gain because it gives the greatest impurity reduction.",
    formula: "H(S) = −Σᵢ pᵢ log₂(pᵢ)\nIG(S, A) = H(S) − Σᵥ (|Sᵥ| / |S|) H(Sᵥ)",
    example: "If parent entropy is 1 and weighted child entropy is 0.4, then IG = 1 − 0.4 = 0.6.",
    flow: [
      { title: "Parent Dataset S", detail: "Calculate its Shannon entropy H(S)." },
      { title: "Choose a Feature A", detail: "Split the data into child groups S₁, S₂, and so on." },
      { title: "Calculate Weighted Child Entropy", detail: "Weight each child entropy by its share of the samples." },
      { title: "Calculate Information Gain", detail: "Subtract weighted child entropy from parent entropy." },
      { title: "Select the Split", detail: "Choose the feature with the highest Information Gain." },
    ]
  },
  {
    id: 8024, subject, marks: 4,
    q: "24. Detail the mathematical steps of PCA starting from raw matrix X.",
    a: "1. Mean-centre each feature by subtracting its mean from the raw data.\n2. Calculate the covariance matrix of the centered data.\n3. Find the covariance matrix's eigenvalues and eigenvectors; sort eigenvalues from largest to smallest and choose the top k eigenvectors.\n4. Project the centered data onto the selected principal directions to obtain the reduced data Z.",
    formula: "Mean-centering:  Xc = X − X̄\nCovariance:       C = (1 / (m − 1)) XcᵀXc\nEigenproblem:     Cv = λv\nProjection:       Z = XcVk",
    example: "PCA can reduce a dataset with 4 original features to 2 principal components by selecting the top 2 eigenvectors.",
    flow: [
      { title: "Raw Data X", detail: "Start with the original feature matrix." },
      { title: "Mean-Center the Features", detail: "Subtract each feature mean to get Xc = X − X̄." },
      { title: "Calculate Covariance Matrix", detail: "Compute C = (1 / (m − 1)) XcᵀXc." },
      { title: "Find Eigenvalues and Eigenvectors", detail: "Solve Cv = λv and sort eigenvalues from largest to smallest." },
      { title: "Choose the Top k Directions", detail: "Use the eigenvectors with the largest eigenvalues to form Vk." },
      { title: "Project to Reduced Data", detail: "Calculate Z = XcVk." },
    ]
  },
];
