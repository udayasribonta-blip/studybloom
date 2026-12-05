import { subjects } from "./data.js";

const subject = subjects[4]; // AI & Machine Learning

// 36 selected 2-mark questions, renumbered in the order provided.
export const aiml2 = [
  {
    id: 7001, subject, marks: 2,
    q: "1. A hospital AI analyzes patient symptoms and suggests treatments. Identify the AI perspective represented.",
    a: "1. The perspective is Thinking Humanly.\n2. The system analyzes symptoms in a way similar to human clinical reasoning.\n3. It uses the collected information to suggest suitable treatments.",
    example: "For example, the system considers a patient's fever and cough, then suggests that the doctor check for a respiratory infection."
  },
  {
    id: 7002, subject, marks: 2,
    q: "2. A food-delivery robot uses cameras and wheels. Identify its sensors and actuators.",
    a: "1. Sensors: Cameras observe the surroundings and detect obstacles.\n2. Actuators: Wheels move the robot.\n3. Sensors receive information; actuators perform physical actions.",
    example: "A camera detects a person near the robot, and its wheels turn to move around them."
  },
  {
    id: 7003, subject, marks: 2,
    q: "3. A navigation system chooses routes while traffic conditions keep changing. Is the environment deterministic or stochastic?",
    a: "1. It is a stochastic environment.\n2. Traffic changes make the result of a route choice uncertain.\n3. A route that is clear now may become congested.",
    example: "A route may take 20 minutes when traffic is light but 40 minutes if an unexpected traffic jam occurs."
  },
  {
    id: 7004, subject, marks: 2,
    q: "4. In medical diagnosis, what is the prior probability of a disease?",
    a: "1. Prior probability is the probability of an event before new evidence is considered.\n2. It represents the initial belief about the disease, before the test result is used.",
    example: "If 1 out of 100 people has a disease, the disease's prior probability is 1%."
  },
  {
    id: 7005, subject, marks: 2,
    q: "5. A call centre counts calls received every minute. Identify a suitable probability distribution.",
    a: "1. Use the Poisson distribution.\n2. It models the number of events occurring in a fixed time interval at an average rate.",
    example: "If a call centre averages 6 calls per minute, the Poisson distribution can model the number received in the next minute."
  },
  {
    id: 7006, subject, marks: 2,
    q: "6. A salary dataset contains a few extremely high values. Choose between the mean and median to represent its centre.",
    a: "1. Use the median.\n2. Extreme values affect the mean more strongly, while the median is more resistant to outliers.",
    example: "For salaries ₹20,000, ₹22,000, ₹23,000, and ₹2,00,000, the median better represents a typical salary than the mean."
  },
  {
    id: 7007, subject, marks: 2,
    q: "7. A smart vacuum senses dirt and cleans the floor. Identify its intelligent-agent type.",
    a: "1. It is a simple reflex agent.\n2. It selects an action from the current condition it senses, such as cleaning when it detects dirt.",
    example: "When its dirt sensor detects dust, the vacuum starts cleaning that spot."
  },
  {
    id: 7008, subject, marks: 2,
    q: "8. An autonomous car receives information from cameras and sensors before driving. Why is it a rational agent?",
    a: "1. A rational agent chooses actions that best achieve its goal using available information.\n2. The car uses sensor inputs to make safe and suitable driving decisions.",
    example: "If a camera detects a pedestrian crossing, the car applies the brakes to avoid a collision."
  },
  {
    id: 7009, subject, marks: 2,
    q: "9. In chess, each move affects later decisions. Is the environment episodic or sequential?",
    a: "1. It is sequential.\n2. Each move changes the game state and affects the choices available in later moves.",
    example: "Moving a chess piece to protect the king changes which moves are safe on the next turn."
  },
  {
    id: 7010, subject, marks: 2,
    q: "10. Define conditional probability in the context of weather forecasting.",
    a: "1. Conditional probability is the probability of an event given that another event has occurred.\n2. It updates the probability using the known condition.",
    formula: "P(A | B) = probability of A given that B has occurred",
    example: "A weather service estimates the chance of rain given that dark clouds have been observed."
  },
  {
    id: 7011, subject, marks: 2,
    q: "11. A company counts successful products among 20 tested products. Identify a suitable distribution.",
    a: "1. Use the binomial distribution when there is a fixed number of independent trials.\n2. Each trial has two outcomes, such as success or failure.",
    example: "Testing 20 products for whether each one works is a binomial setting; the number of working products is counted."
  },
  {
    id: 7012, subject, marks: 2,
    q: "12. What does standard deviation indicate about student marks?",
    a: "1. Standard deviation measures the spread of values around the mean.\n2. A smaller value means the marks are closer to the mean; a larger value means greater spread.",
    example: "If most students score close to 70, the standard deviation is small; widely varying marks give a larger standard deviation."
  },
  {
    id: 7013, subject, marks: 2,
    q: "13. Name the main components of an intelligent agent.",
    a: "1. Sensors receive information from the environment.\n2. The agent program and architecture process information and choose actions.\n3. Actuators carry out actions in the environment.",
    example: "A voice assistant's microphone receives a spoken alarm request, its program interprets it, and its speaker confirms the alarm."
  },
  {
    id: 7014, subject, marks: 2,
    q: "14. A warehouse robot can observe only nearby shelves because of limited sensor range. Classify its environment.",
    a: "1. It is partially observable.\n2. The robot cannot receive complete information about the whole warehouse at once.",
    example: "The robot can detect nearby shelves but cannot tell whether a distant aisle is blocked."
  },
  {
    id: 7015, subject, marks: 2,
    q: "15. A delivery drone chooses actions using battery level, wind, and destination. What is a rational agent in this scenario?",
    a: "1. A rational agent selects an action that best achieves its goal using available information.\n2. The drone considers battery, wind, and destination to choose a safe and efficient delivery action.",
    example: "If the battery is low and the wind is strong, the drone may choose a safer nearby landing point before continuing."
  },
  {
    id: 7016, subject, marks: 2,
    q: "16. In a recommendation system, P(B|A) is the probability a user buys after clicking an advertisement. Define conditional probability.",
    a: "1. Conditional probability is the probability of event B given that event A has occurred.\n2. Here, it is the probability of a purchase given an advertisement click.",
    formula: "P(B | A) = P(A and B) / P(A), when P(A) > 0",
    example: "If 20 of 100 ad-clicking users buy the product, the purchase probability given a click is 20/100 = 0.20."
  },
  {
    id: 7017, subject, marks: 2,
    q: "17. A website visitor selects one of several categories. Identify a suitable probability distribution.",
    a: "1. Use a categorical distribution.\n2. It models one outcome selected from multiple categories, such as Electronics, Books, Clothing, or Sports.",
    example: "One website visit may result in the visitor selecting Electronics, Books, Clothing, or Sports."
  },
  {
    id: 7018, subject, marks: 2,
    q: "18. Two datasets have the same mean but different standard deviations. What does the larger standard deviation indicate?",
    a: "1. The dataset with the larger standard deviation has greater variation.\n2. Its values are more widely spread around the mean.",
    example: "If two classes average 70 marks, the class with scores ranging from 30 to 100 has a larger standard deviation than one with scores clustered near 70."
  },
  {
    id: 7019, subject, marks: 2,
    q: "19. Write the ordinary least-squares (OLS) objective for linear regression with n samples.",
    a: "1. OLS stands for Ordinary Least Squares.\n2. It minimizes the sum of squared differences between actual and predicted values.\n3. The weights w are chosen to make this total squared error as small as possible.",
    formula: "min_w Σ(i=1 to n) (y_i - x_i^T w)^2",
    example: "If the actual value is 10 and the predicted value is 8, the squared error is (10 - 8)^2 = 4."
  },
  {
    id: 7020, subject, marks: 2,
    q: "20. State the range of the sigmoid function and its threshold for a binary decision.",
    a: "1. The sigmoid function converts an input z into a probability-like output.\n2. Its output range is greater than 0 and less than 1.\n3. At threshold 0.5, output >= 0.5 predicts Class 1; output < 0.5 predicts Class 0.",
    formula: "g(z) = 1 / (1 + e^(-z));   0 < g(z) < 1",
    example: "If the sigmoid output is 0.8, the prediction is Class 1."
  },
  {
    id: 7021, subject, marks: 2,
    q: "21. If false negatives increase while true positives stay constant, what happens to recall?",
    a: "1. Recall measures how well a model identifies actual positive cases.\n2. It is calculated by dividing true positives by all actual positive cases.\n3. If FN increases while TP stays constant, recall decreases.",
    formula: "Recall = TP / (TP + FN)",
    example: "TP = 8 and FN = 2 gives Recall = 8/(8+2) = 80%. If FN becomes 4, Recall = 8/(8+4) = 66.67%."
  },
  {
    id: 7022, subject, marks: 2,
    q: "22. Distinguish between a Core point and a Border point in DBSCAN.",
    a: "1. A Core point has at least MinPts points in its epsilon (ε) neighbourhood.\n2. A Border point has fewer than MinPts neighbours of its own.\n3. A Border point lies within the ε-neighbourhood of a Core point, so it can join that cluster.",
    example: "If MinPts = 4, a point with 4 neighbours is a Core point; a point with 2 neighbours near a Core point is a Border point."
  },
  {
    id: 7023, subject, marks: 2,
    q: "23. State the constraint on the first PCA principal-direction vector w1 during variance maximization.",
    a: "1. PCA stands for Principal Component Analysis.\n2. The first principal-direction vector must have unit length.\n3. This constraint prevents its magnitude from growing just to increase the variance objective.",
    formula: "w1^T w1 = ||w1||^2 = 1",
    example: "For w1 = (0.6, 0.8), 0.6^2 + 0.8^2 = 1, so the vector satisfies the constraint."
  },
  {
    id: 7024, subject, marks: 2,
    q: "24. Why can Euclidean distance be ineffective for anomaly detection in high-dimensional data?",
    a: "1. Euclidean distance measures the straight-line distance between two points.\n2. In high-dimensional data, distances between points tend to become increasingly similar.\n3. This makes it harder to distinguish normal points from anomalies using distance alone.",
    example: "With thousands of features, an unusual data point may have a distance similar to many normal points."
  },
  {
    id: 7025, subject, marks: 2,
    q: "25. Define binary cross-entropy (log-loss) for one logistic-regression validation sample.",
    a: "1. Binary Cross-Entropy measures the error between an actual binary label and a predicted probability.\n2. It is used to evaluate binary-classification models.\n3. A confident, correct prediction has a small loss; a confident, incorrect prediction has a large loss.",
    formula: "L = -[y log(p) + (1-y) log(1-p)]",
    example: "If y = 1 and p = 0.9, the loss is -log(0.9) ≈ 0.105, which is small because the prediction is close to the actual value."
  },
  {
    id: 7026, subject, marks: 2,
    q: "26. Write the ElasticNet penalty and name its structural hyperparameters.",
    a: "1. ElasticNet combines L1 (Lasso) and L2 (Ridge) regularization.\n2. λ controls the overall regularization strength.\n3. α controls the mixture of L1 and L2 penalties.",
    formula: "λ [ α Σ_j |w_j| + ((1-α)/2) Σ_j w_j^2 ]",
    example: "With this convention, α = 1 gives Lasso; α = 0 gives Ridge."
  },
  {
    id: 7027, subject, marks: 2,
    q: "27. Define Gini Impurity and explain how a decision tree uses it.",
    a: "1. Gini Impurity measures how mixed the classes are in a dataset node.\n2. A pure node has low Gini impurity; a mixed node has higher impurity.\n3. A decision tree prefers the split with the lowest weighted Gini impurity of its child nodes.",
    formula: "Gini = 1 - Σ(i=1 to k) p_i^2",
    example: "For 5 Yes and 5 No samples, Gini = 1 - (0.5^2 + 0.5^2) = 0.5."
  },
  {
    id: 7028, subject, marks: 2,
    q: "28. Why is k-Means sensitive to outliers and local minima?",
    a: "1. K-Means represents each cluster using its mean (centroid).\n2. Extreme outliers can pull the mean and shift the centroid.\n3. The result can depend on initial centroid positions, so K-Means may converge to a local minimum.",
    example: "For values 10, 12, 11, and 100, the outlier 100 pulls the mean away from the three nearby values."
  },
  {
    id: 7029, subject, marks: 2,
    q: "29. Distinguish agglomerative and divisive hierarchical clustering.",
    a: "1. Agglomerative clustering uses a bottom-up approach.\n2. Divisive clustering uses a top-down approach.\n3. Both methods build a hierarchy of clusters through merging or splitting.",
    example: "Agglomerative clustering combines individual students into groups; divisive clustering splits one large student group into smaller groups."
  },
  {
    id: 7030, subject, marks: 2,
    q: "30. State the main limitation of t-SNE regarding global distances.",
    a: "1. t-SNE is a dimensionality-reduction method mainly used for visualization.\n2. It focuses on preserving local similarities between nearby data points.\n3. It does not reliably preserve global distances between separate clusters.",
    example: "Two clusters far apart in a t-SNE plot are not necessarily equally far apart in the original dataset."
  },
  {
    id: 7031, subject, marks: 2,
    q: "31. For f(X) = Xw in linear regression, state the optimization target for continuous labels.",
    a: "1. Linear regression predicts continuous numerical values.\n2. It minimizes the difference between actual and predicted values.\n3. Its optimization target is the Mean Squared Error (MSE).",
    formula: "MSE(w) = (1/n) Σ(i=1 to n) (y_i - x_i^T w)^2",
    example: "If a house price is predicted as ₹20 lakhs and the actual price is ₹22 lakhs, the prediction error is ₹2 lakhs."
  },
  {
    id: 7032, subject, marks: 2,
    q: "32. What is the role of the validation set in a train-validation-test workflow?",
    a: "1. The validation set is used to tune model hyperparameters.\n2. It helps compare different models and select the best one.\n3. It is kept separate from both training data and test data.",
    example: "Try different K values in KNN and choose the K that performs best on the validation set."
  },
  {
    id: 7033, subject, marks: 2,
    q: "33. Write the linear decision-boundary equation for logistic regression.",
    a: "1. Logistic regression is used for binary classification.\n2. Its decision boundary is where the predicted probability is 0.5.\n3. The boundary separates the two predicted classes.",
    formula: "w^T x + b = 0",
    example: "For 2x1 + 3x2 - 6 = 0, all points on this line lie on the decision boundary."
  },
  {
    id: 7034, subject, marks: 2,
    q: "34. What does a dendrogram represent in hierarchical clustering?",
    a: "1. A dendrogram is a tree-like diagram used in hierarchical clustering.\n2. It shows how data points or clusters are combined or divided.\n3. The height of a branch indicates the distance or dissimilarity at which clusters are joined.",
    example: "A dendrogram can show how five students are grouped into clusters based on their marks."
  },
  {
    id: 7035, subject, marks: 2,
    q: "35. State the DBSCAN condition for labelling a point as noise.",
    a: "1. DBSCAN identifies clusters using ε (Epsilon) and MinPts.\n2. A point is noise if it is neither a Core point nor a Border point.\n3. It has too few nearby points and is not within the ε-neighbourhood of any Core point.",
    example: "If MinPts = 4, a point with only one nearby point and no Core point nearby is labelled noise."
  },
  {
    id: 7036, subject, marks: 2,
    q: "36. Why are PCA principal components orthogonal?",
    a: "1. PCA stands for Principal Component Analysis.\n2. Principal components are orthogonal, meaning they are perpendicular to each other.\n3. This lets different components capture uncorrelated directions of variation.",
    example: "In two dimensions, the X-axis and Y-axis are perpendicular and represent two orthogonal directions."
  },
];
