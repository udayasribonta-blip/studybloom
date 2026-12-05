import { subjects } from "./data.js";

const subject = subjects[4]; // AI & Machine Learning

export const aiml56 = [
  // 5-Mark Questions
  {
    id: 9001, subject, marks: 5,
    q: "Q11. A housing model gives actual y = [50, 60, 70, 80] lakhs and predictions ŷ = [48, 63, 68, 82] lakhs. Calculate MSE and RMSE.",
    a: "Given actual values = 50, 60, 70, 80 lakhs and predicted values = 48, 63, 68, 82 lakhs.\n1. Mean Squared Error (MSE) is the average of the squared prediction errors.\n2. Root Mean Squared Error (RMSE) is the square root of MSE and is expressed in the original unit, lakhs.",
    formula: "MSE = Σ(y − ŷ)² / n\nRMSE = √MSE",
    table: [["Actual y", "Predicted ŷ", "Error y − ŷ", "Squared error"], ["50", "48", "2", "4"], ["60", "63", "−3", "9"], ["70", "68", "2", "4"], ["80", "82", "−2", "4"]],
    calculation: "Sum of squared errors = 4 + 9 + 4 + 4 = 21\nMSE = 21 / 4 = 5.25\nRMSE = √5.25 = 2.291… ≈ 2.29 lakhs\n\nFinal: MSE = 5.25; RMSE ≈ 2.29 lakhs."
  },
  {
    id: 9002, subject, marks: 5,
    q: "Q13. A classifier has TP = 85, FP = 15, FN = 5, TN = 95. Calculate Accuracy, Precision and Recall.",
    a: "Given TP = 85, FP = 15, FN = 5, TN = 95.\n1. Accuracy measures the proportion of all predictions that are correct.\n2. Precision measures the proportion of predicted positives that are truly positive.\n3. Recall measures the proportion of actual positives correctly identified.",
    formula: "Accuracy = (TP + TN) / (TP + TN + FP + FN) × 100%\nPrecision = TP / (TP + FP) × 100%\nRecall = TP / (TP + FN) × 100%",
    calculation: "Accuracy = (85 + 95) / (85 + 95 + 15 + 5) × 100%\n         = 180 / 200 × 100% = 90%\n\nPrecision = 85 / (85 + 15) × 100% = 85%\n\nRecall = 85 / (85 + 5) × 100%\n       = 85 / 90 × 100% ≈ 94.44%\n\nFinal: Accuracy = 90%; Precision = 85%; Recall ≈ 94.44%."
  },
  {
    id: 9003, subject, marks: 5,
    q: "Q15. For X = {2, 4, 10, 12, 3, 20, 30, 11, 25}, k = 2, and initial centroids c₁ = 3, c₂ = 12, perform one assignment/update iteration and calculate the new centroids.",
    a: "K-Means groups similar data points into clusters.\n1. For one-dimensional data, assign each point to its nearest centroid using d = |x − c|.\n2. The midpoint between the initial centroids separates the two clusters.\n3. Recalculate each centroid as the mean of its assigned values.",
    formula: "Distance: d = |x − c|\nNew centroid = (sum of values in cluster) / (number of values)\nMidpoint = (3 + 12) / 2 = 7.5",
    table: [["Cluster", "Assigned values"], ["C₁ (below midpoint 7.5)", "{2, 3, 4}"], ["C₂ (above midpoint 7.5)", "{10, 11, 12, 20, 25, 30}"]],
    calculation: "C₁ = (2 + 3 + 4) / 3 = 9 / 3 = 3\nC₂ = (10 + 11 + 12 + 20 + 25 + 30) / 6\n   = 108 / 6 = 18\n\nAfter one assignment/update: new c₁ = 3; new c₂ = 18."
  },
  {
    id: 9004, subject, marks: 5,
    q: "Q17. Formulate the Isolation Forest anomaly-score basis using path length h(x) and score s(x,n).",
    a: "Isolation Forest is an unsupervised algorithm for anomaly detection.\n1. Path length is the number of splits needed to isolate a data point.\n2. Normal points generally need more splits; anomalies are isolated with fewer splits.\n3. The anomaly score uses the average path length E[h(x)] normalized by c(n).\n4. A score close to 1 indicates an anomaly; around 0.5 is near the boundary; below 0.5 is usually normal.",
    formula: "s(x,n) = 2^(−E[h(x)] / c(n))\nc(n) = 2H(n − 1) − 2(n − 1)/n\nH(i) = the i-th harmonic number",
    table: [["Score", "Interpretation"], ["Close to 1", "Likely anomaly"], ["Close to 0.5", "Near the normal/anomaly boundary"], ["Below 0.5", "Usually normal"]],
    example: "An unusual point isolated after only a few tree splits has a shorter path length and therefore a higher anomaly score."
  },
  {
    id: 9005, subject, marks: 5,
    q: "Q29. A regression model produces MSE = 49.0. Calculate RMSE and explain the difference in penalty interpretation between MSE and RMSE.",
    a: "Given MSE = 49.\n1. RMSE is the square root of the Mean Squared Error.\n2. MSE squares errors, so large errors contribute disproportionately and its unit is squared.\n3. RMSE is in the same unit as the target values and is easier to interpret as a typical error.",
    formula: "RMSE = √MSE",
    calculation: "RMSE = √49 = 7\n\nFinal: RMSE = 7. MSE penalizes large errors through squaring; RMSE returns the error to the original unit."
  },
  {
    id: 9006, subject, marks: 5,
    q: "Q31. A bank's transaction classifier has TP = 8, FP = 2, FN = 4 and TN = 986. Calculate Accuracy, Precision and Recall.",
    a: "Given TP = 8, FP = 2, FN = 4, TN = 986.\n1. Accuracy measures overall correct predictions.\n2. Precision measures how many predicted fraud cases are actually fraud.\n3. Recall measures how many actual fraud cases are detected.",
    formula: "Accuracy = (TP + TN) / Total × 100%\nPrecision = TP / (TP + FP) × 100%\nRecall = TP / (TP + FN) × 100%",
    calculation: "Total = 8 + 2 + 4 + 986 = 1000\nAccuracy = (8 + 986) / 1000 × 100% = 99.4%\n\nPrecision = 8 / (8 + 2) × 100% = 80%\n\nRecall = 8 / (8 + 4) × 100%\n       = 8 / 12 × 100% ≈ 66.67%\n\nFinal: Accuracy = 99.4%; Precision = 80%; Recall ≈ 66.67%."
  },
  {
    id: 9007, subject, marks: 5,
    q: "Q33. In single-linkage clustering, d(PA, PB) = 3.6 and d(PA, PC) = 5.2. Calculate the distance between PA and cluster {PB, PC}.",
    a: "Single linkage calculates the minimum pairwise distance between two clusters.\n1. Compare the distances from PA to each member of {PB, PC}.\n2. Select the smaller distance.",
    formula: "D_single(PA, {PB, PC}) = min[d(PA, PB), d(PA, PC)]",
    calculation: "D_single(PA, {PB, PC}) = min(3.6, 5.2) = 3.6\n\nFinal: The single-linkage distance is 3.6."
  },
  {
    id: 9008, subject, marks: 5,
    q: "Q35. An autoencoder gives reconstruction errors 0.04, 0.09, 0.12 and 0.81. Using threshold 0.20, identify the anomaly or anomalies.",
    a: "An autoencoder reconstructs input data; a high reconstruction error can indicate an anomaly.\nRule: error > 0.20 means anomaly; error ≤ 0.20 means normal.",
    table: [["Observation", "Reconstruction error", "Classification"], ["1", "0.04", "Normal"], ["2", "0.09", "Normal"], ["3", "0.12", "Normal"], ["4", "0.81", "Anomaly"]],
    calculation: "0.04 ≤ 0.20 → Normal\n0.09 ≤ 0.20 → Normal\n0.12 ≤ 0.20 → Normal\n0.81 > 0.20 → Anomaly\n\nFinal: The fourth observation, with error 0.81, is an anomaly."
  },
  {
    id: 9009, subject, marks: 5,
    q: "Q47. A customer-retention model has TP = 90, FP = 10, FN = 20 and TN = 80. Calculate F1-score and TPR.",
    a: "Given TP = 90, FP = 10, FN = 20, TN = 80.\n1. F1-score is the harmonic mean of Precision and Recall.\n2. True Positive Rate (TPR) is also called Recall or Sensitivity.",
    formula: "F1 = 2TP / (2TP + FP + FN)\nTPR = TP / (TP + FN)",
    calculation: "F1 = 2(90) / [2(90) + 10 + 20]\n   = 180 / 210 = 0.8571 ≈ 85.71%\n\nTPR = 90 / (90 + 20) = 90 / 110\n    ≈ 0.8182 = 81.82%\n\nFinal: F1 ≈ 85.71%; TPR ≈ 81.82%."
  },
  {
    id: 9010, subject, marks: 5,
    q: "Q49. A classifier has 950 negatives and 50 positives. It predicts 45 positives correctly, misses 5 positives, and falsely labels 20 negatives as positive. Calculate Accuracy, Precision and Recall.",
    a: "Given actual negatives = 950, actual positives = 50, TP = 45, FN = 5 and FP = 20.\nFirst find TN by subtracting false positives from actual negatives.",
    formula: "TN = Actual negatives − FP\nAccuracy = (TP + TN) / Total × 100%\nPrecision = TP / (TP + FP) × 100%\nRecall = TP / (TP + FN) × 100%",
    calculation: "TN = 950 − 20 = 930\nTotal = 950 + 50 = 1000\n\nAccuracy = (45 + 930) / 1000 × 100% = 97.5%\nPrecision = 45 / (45 + 20) × 100%\n          = 45 / 65 × 100% ≈ 69.23%\nRecall = 45 / (45 + 5) × 100% = 90%\n\nFinal: Accuracy = 97.5%; Precision ≈ 69.23%; Recall = 90%."
  },
  {
    id: 9011, subject, marks: 5,
    q: "Q51. For A(2,2), B(3,2), C(11,11), calculate complete-linkage and average-linkage distances between clusters {A, B} and {C}.",
    a: "Given A = (2,2), B = (3,2), C = (11,11). First calculate the Euclidean distances from each point in {A,B} to C.\nComplete linkage takes the maximum pairwise distance; average linkage takes their mean.",
    formula: "d(P,Q) = √[(x₂ − x₁)² + (y₂ − y₁)²]\nD_complete({A,B},{C}) = max[d(A,C), d(B,C)]\nD_average({A,B},{C}) = [d(A,C) + d(B,C)] / 2",
    calculation: "d(A,C) = √[(11−2)² + (11−2)²] = √162 ≈ 12.73\nd(B,C) = √[(11−3)² + (11−2)²] = √145 ≈ 12.04\n\nComplete linkage = max(12.73, 12.04) = 12.73\nAverage linkage = (12.73 + 12.04) / 2 ≈ 12.39\n\nFinal: Complete linkage ≈ 12.73; average linkage ≈ 12.39."
  },
  {
    id: 9012, subject, marks: 5,
    q: "Q53. Three PCA components have eigenvalues 8, 3 and 1. Calculate each explained-variance ratio and the cumulative ratio of the first two.",
    a: "Given λ₁ = 8, λ₂ = 3, λ₃ = 1.\n1. Add the eigenvalues to find total variance.\n2. Divide each eigenvalue by the total to obtain its explained-variance ratio.\n3. Add the first two ratios for their cumulative ratio.",
    formula: "EVRᵢ = λᵢ / Σⱼ λⱼ × 100%\nCumulative EVR(first two) = EVR₁ + EVR₂",
    calculation: "Total eigenvalues = 8 + 3 + 1 = 12\nPC1 = 8 / 12 × 100% ≈ 66.67%\nPC2 = 3 / 12 × 100% = 25%\nPC3 = 1 / 12 × 100% ≈ 8.33%\nFirst two cumulative = 66.67% + 25% = 91.67%",
    table: [["Component", "Explained variance ratio"], ["PC1", "66.67%"], ["PC2", "25%"], ["PC3", "8.33%"], ["PC1 + PC2 cumulative", "91.67%"]]
  },

  // 6-Mark Questions
  {
    id: 9013, subject, marks: 6,
    q: "Q12. Explain data leakage in z-score scaling and show how scaling should be performed within a cross-validation workflow.",
    a: "Data leakage occurs when information from validation or test data is used during model training, producing an unreliable evaluation.\n1. Z-score scaling standardizes values using a mean μ and standard deviation σ.\n2. Calculating μ and σ from the entire dataset leaks validation/test information into training.\n3. In each cross-validation fold, fit the scaler on that fold's training portion only.\n4. Use those same training-fold statistics to transform both its training and validation portions.\n5. Train and evaluate the model, then repeat for every fold.\nConclusion: Fit preprocessing only on training data within each fold.",
    formula: "z = (X − μ) / σ",
    flow: [
      { title: "Original Dataset", detail: "Keep validation data out of preprocessing fits." },
      { title: "Split into CV Folds", detail: "For each round, reserve one fold for validation." },
      { title: "Fit Scaler on Training Fold Only", detail: "Calculate μ and σ using only the training portion." },
      { title: "Transform Both Portions", detail: "Apply the training-fold μ and σ to training and validation data." },
      { title: "Train and Evaluate", detail: "Fit the model and score it on the held-out fold; repeat for all folds." },
    ]
  },
  {
    id: 9014, subject, marks: 6,
    q: "Q14. Using 4.A, calculate F1-score and explain when F1 should be preferred over Accuracy.",
    a: "F1-score is the harmonic mean of Precision and Recall. It balances false positives and false negatives. Prefer F1 over Accuracy when classes are imbalanced or when both false positives and false negatives matter. The referenced matrix 4.A was not included, so this worked example explicitly reuses TP=85, FP=15 and FN=5 from the supplied classifier question; replace them if matrix 4.A has different values.",
    formula: "F1 = 2 × Precision × Recall / (Precision + Recall)\nEquivalent: F1 = 2TP / (2TP + FP + FN)",
    calculation: "Illustrative values: TP=85, FP=15, FN=5.\nF1 = 2TP / (2TP + FP + FN)\n   = 2×85 / (2×85 + 15 + 5)\n   = 170 / 190 = 0.8947 ≈ 89.47%.\nPrefer F1 when class imbalance or error costs make Accuracy misleading."
  },
  {
    id: 9015, subject, marks: 6,
    q: "Q16. Contrast soft GMM clustering with hard k-Means and explain the EM framework.",
    a: "GMM (Gaussian Mixture Model) is a probabilistic clustering method.\n1. K-Means is hard clustering: each point is assigned to one nearest centroid; it is simple and fast.\n2. GMM is soft clustering: a point has a probability of belonging to each cluster; it models distributions using means and covariances.\n3. K-Means is distance-based; GMM is likelihood-based and more flexible for overlapping or elliptical clusters.\n4. GMM parameters are commonly estimated with Expectation-Maximization (EM).\n5. E-step: calculate each point's responsibility/probability for every cluster.\n6. M-step: update cluster weights, means and covariances using those responsibilities.\nRepeat E and M steps until the model converges or likelihood stops improving.",
    table: [["Feature", "K-Means", "GMM"], ["Assignment", "Hard: one cluster per point", "Soft: probability for each cluster"], ["Model", "Centroids", "Probability distributions"], ["Criterion", "Distance", "Likelihood"], ["Shape", "Typically compact clusters", "Can model flexible covariance shapes"]],
    flow: [
      { title: "E-Step (Expectation)", detail: "Estimate each point's probability/responsibility for every Gaussian cluster." },
      { title: "M-Step (Maximization)", detail: "Update cluster weights, means and covariances using responsibilities." },
      { title: "Repeat EM", detail: "Alternate E and M until the model converges." },
    ]
  },
  {
    id: 9016, subject, marks: 6,
    q: "Q18. Compare Isolation Forest and One-Class SVM for high-dimensional, noisy anomaly detection.",
    a: "Both are unsupervised anomaly-detection methods.\n1. Isolation Forest isolates points with random tree splits; anomalies usually need fewer splits. It scales well and does not assume a normal-data distribution.\n2. One-Class SVM learns a boundary around normal data; points outside the boundary are flagged. A kernel can represent complex boundaries.\n3. Isolation Forest is often faster and more practical for large, high-dimensional noisy datasets.\n4. One-Class SVM can be effective on smaller datasets with a suitable boundary, but it can be sensitive to noise and parameter selection.\nConclusion: Isolation Forest is usually the practical first choice for large noisy data; One-Class SVM may suit smaller datasets with complex boundaries.",
    table: [["Feature", "Isolation Forest", "One-Class SVM"], ["Method", "Tree-based isolation", "Learns a boundary around normal data"], ["Speed / scale", "Often fast and scalable", "Can be slower on large data"], ["High dimensions", "Often practical", "May struggle as dimensions/data grow"], ["Noise", "Relatively robust", "Sensitive to noise and settings"], ["Best fit", "Large, noisy datasets", "Smaller datasets with complex boundaries"]]
  },
  {
    id: 9017, subject, marks: 6,
    q: "Q30. A house-price model has training MSE = 9 and validation MSE = 81. Diagnose the bias–variance condition and recommend three regularization actions.",
    a: "Given Training MSE = 9 and Validation MSE = 81.\n1. The low training error and much higher validation error indicate overfitting (high variance).\n2. The model fits the training data closely but performs poorly on unseen data.\n3. L1 (Lasso): penalizes absolute coefficient values and can set unimportant coefficients to zero.\n4. L2 (Ridge): penalizes squared coefficients and shrinks large coefficients.\n5. Reduce model complexity: use a simpler model, remove unnecessary features or avoid excessive polynomial terms.\nConclusion: These actions reduce overfitting and improve generalization.",
    table: [["Action", "How it helps"], ["L1 regularization", "Can zero unimportant coefficients and select features"], ["L2 regularization", "Shrinks large coefficients and controls complexity"], ["Reduce model complexity", "Simpler model, fewer unnecessary features/terms"]]
  },
  {
    id: 9018, subject, marks: 6,
    q: "Q32. A fraud classifier has TP = 8, FP = 2, FN = 4 and TN = 986. Calculate F1-score and explain why Accuracy can mislead on this imbalanced dataset.",
    a: "Given TP = 8, FP = 2, FN = 4, TN = 986; total = 1000.\n1. F1 combines Precision and Recall and considers both false positives and false negatives.\n2. Fraud is the minority class; many normal transactions can make overall Accuracy look high even when fraud detection is weak.\n3. Accuracy alone therefore does not show minority-class performance. Compare it with Recall, Precision and F1.",
    formula: "F1 = 2TP / (2TP + FP + FN)\nAccuracy = (TP + TN) / Total × 100%",
    calculation: "F1 = 2(8) / [2(8) + 2 + 4]\n   = 16 / 22 = 0.7273 ≈ 72.73%\n\nAccuracy = (8 + 986) / 1000 × 100% = 99.4%\n\nFinal: F1 ≈ 72.73%; Accuracy = 99.4%. The high Accuracy hides lower fraud-class performance."
  },
  {
    id: 9019, subject, marks: 6,
    q: "Q34. Given silhouette scores for k = 2, 3, 4 as 0.41, 0.62, 0.48, identify the preferred k and explain the decision.",
    a: "The silhouette score measures how well points fit within their own cluster compared with other clusters. A higher score generally indicates better-separated clusters.\n1. Compare the scores for each k.\n2. Select the k with the highest silhouette score.",
    formula: "Preferred k = arg maxₖ Silhouette(k)",
    table: [["Number of clusters k", "Silhouette score"], ["2", "0.41"], ["3", "0.62"], ["4", "0.48"]],
    calculation: "max(0.41, 0.62, 0.48) = 0.62\nThe maximum occurs at k = 3.\n\nFinal: Choose k = 3."
  },
  {
    id: 9020, subject, marks: 6,
    q: "Q36. Explain a PCA + k-Means market-segmentation pipeline and how cluster profiles can be interpreted.",
    a: "PCA + k-Means groups customers with similar characteristics.\n1. Collect customer features such as age, income, purchase history, spending habits and product preferences.\n2. Preprocess data: handle missing/duplicate values and scale numeric features.\n3. Apply PCA to reduce dimensions while retaining important variation.\n4. Run k-Means on the selected PCA representation: choose K, initialize centroids, assign points, update centroids and repeat until stable.\n5. Profile each cluster using customer features and translate the groups into business actions, such as targeted offers or retention programs.",
    table: [["Example cluster profile", "Possible interpretation"], ["Cluster 1", "High-income customers"], ["Cluster 2", "Regular customers"], ["Cluster 3", "Low-spending customers"]],
    flow: [
      { title: "Collect Customer Data", detail: "Gather age, income, purchases, spending habits and preferences." },
      { title: "Preprocess and Scale", detail: "Handle missing/duplicate values and scale numeric features." },
      { title: "Apply PCA", detail: "Reduce dimensions while preserving important information." },
      { title: "Run k-Means", detail: "Assign customers to clusters and update centroids until stable." },
      { title: "Interpret Cluster Profiles", detail: "Describe customer groups and plan targeted marketing or retention actions." },
    ]
  },
  {
    id: 9021, subject, marks: 6,
    q: "Q48. Using the same confusion matrix as Q47 (TP = 90, FP = 10, FN = 20, TN = 80), calculate Accuracy and Precision. Explain which metric changes most when false positives increase.",
    a: "Given TP = 90, FP = 10, FN = 20, TN = 80.\n1. Accuracy measures all correct predictions among all cases.\n2. Precision measures how many predicted positives are truly positive.\n3. Increasing FP directly enlarges Precision's denominator; Accuracy also generally falls if the other values stay fixed. Precision directly reflects the fraction of positive predictions that are correct.",
    formula: "Accuracy = (TP + TN) / (TP + TN + FP + FN)\nPrecision = TP / (TP + FP)",
    calculation: "Accuracy = (90 + 80) / (90 + 80 + 10 + 20)\n         = 170 / 200 = 0.85 = 85%\n\nPrecision = 90 / (90 + 10)\n          = 90 / 100 = 0.90 = 90%\n\nFinal: Accuracy = 85%; Precision = 90%. Precision is especially sensitive to FP."
  },
  {
    id: 9022, subject, marks: 6,
    q: "Q50. For the Q49 classifier (TP = 45, FP = 20, FN = 5, TN = 930), calculate F1-score and Specificity. Explain why class imbalance makes Accuracy alone insufficient.",
    a: "Given TP = 45, FP = 20, FN = 5, TN = 930.\n1. F1-score combines Precision and Recall.\n2. Specificity measures how correctly negative cases are identified.\n3. With more negative than positive cases, a model can achieve high Accuracy by predicting mostly negative while missing positives. Use F1, Recall and Specificity for a fuller evaluation.",
    formula: "F1 = 2TP / (2TP + FP + FN)\nSpecificity = TN / (TN + FP)",
    calculation: "F1 = 2(45) / [2(45) + 20 + 5]\n   = 90 / 115 ≈ 0.7826 = 78.26%\n\nSpecificity = 930 / (930 + 20)\n            = 930 / 950 ≈ 0.9789 = 97.89%\n\nFinal: F1 ≈ 78.26%; Specificity ≈ 97.89%."
  },
  {
    id: 9023, subject, marks: 6,
    q: "Q52. DBSCAN uses ε = 2 and MinPts = 3. A point has 2 neighbours within ε. Classify it as core, border or noise and explain why.",
    a: "DBSCAN groups points by density. Under the usual convention, MinPts includes the point itself.\n1. The point has 2 neighbours within ε.\n2. Count the point itself: 2 neighbours + 1 point = 3 points.\n3. This meets MinPts = 3, so the point is a Core Point.",
    formula: "Points in ε-neighbourhood = neighbours + point itself = 2 + 1 = 3\n3 ≥ MinPts (3)",
    calculation: "Classification: Core Point.\nA Border Point has too few points in its own ε-neighbourhood but lies within ε of a Core Point. A Noise Point is neither Core nor density-reachable from a Core Point."
  },
  {
    id: 9024, subject, marks: 6,
    q: "Q54. Explain how PCA results can guide the number of dimensions retained before clustering.",
    a: "PCA reduces dimensions while preserving important information.\n1. Calculate eigenvalues; larger eigenvalues indicate components that capture more variance.\n2. Calculate each component's explained-variance ratio and its cumulative sum.\n3. Retain enough components to meet the desired cumulative variance, often around 90–95% depending on the application.\n4. Use a scree plot and its elbow as another guide; retain components before the point where additional components contribute little.\n5. Apply a clustering algorithm such as k-Means to the selected principal components and interpret the clusters.",
    formula: "EVRᵢ = λᵢ / Σⱼ λⱼ\nCumulative EVR(k) = Σ(i=1 to k) EVRᵢ",
    flow: [
      { title: "Calculate PCA Eigenvalues", detail: "Higher eigenvalues indicate more variance captured by a component." },
      { title: "Review Explained Variance", detail: "Calculate individual and cumulative explained-variance ratios." },
      { title: "Choose the Number of Components", detail: "Keep enough components for the target variance (often 90–95%) and check the scree-plot elbow." },
      { title: "Cluster the Reduced Data", detail: "Apply k-Means or another clustering method to the retained components." },
    ]
  },
];
