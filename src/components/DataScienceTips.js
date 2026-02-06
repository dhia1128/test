import React, { useState } from "react";
import "../styles/DataScienceTips.css";

export default function DataScienceTips() {
    const [tips] = useState([
        {
            id: 1,
            title: "Data Cleaning is 80% of the Work",
            description: "Spend time removing duplicates, handling missing values, and fixing outliers before modeling.",
            category: "Preparation"
        },
        {
            id: 2,
            title: "Always Split Your Data",
            description: "Use 70% training, 15% validation, 15% test to avoid overfitting and get realistic performance estimates.",
            category: "Validation"
        },
        {
            id: 3,
            title: "Feature Scaling Matters",
            description: "Normalize or standardize features when using distance-based algorithms (KNN, K-means, SVM).",
            category: "Features"
        },
        {
            id: 4,
            title: "Start Simple",
            description: "Begin with simple models (Linear Regression, Logistic Regression) before complex ones (Neural Networks).",
            category: "Modeling"
        },
        {
            id: 5,
            title: "Check for Multicollinearity",
            description: "Use correlation matrices to identify and remove highly correlated features.",
            category: "Features"
        }
    ]);

    return (
        <div className="tips-container">
            <h2>📊 Data Science Tips & Tricks</h2>
            <div className="tips-grid">
                {tips.map(tip => (
                    <div key={tip.id} className="tip-card">
                        <span className="category-badge">{tip.category}</span>
                        <h3>{tip.title}</h3>
                        <p>{tip.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
