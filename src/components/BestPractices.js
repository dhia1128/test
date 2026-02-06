import React, { useState } from "react";
import "../styles/BestPractices.css";

export default function BestPractices() {
    const [activeTab, setActiveTab] = useState("workflow");

    const workflows = {
        workflow: [
            "1. Define the Problem Clearly",
            "2. Collect & Explore Data",
            "3. Clean & Preprocess Data",
            "4. Feature Engineering",
            "5. Train Multiple Models",
            "6. Evaluate & Compare Results",
            "7. Hyperparameter Tuning",
            "8. Final Testing & Deployment"
        ],
        warnings: [
            "⚠️ Don't use test data for training",
            "⚠️ Don't ignore class imbalance",
            "⚠️ Don't forget to handle categorical variables",
            "⚠️ Don't use raw data without scaling",
            "⚠️ Don't train on all features blindly"
        ],
        tools: [
            "🐍 Python: scikit-learn, pandas, numpy",
            "📊 Visualization: matplotlib, seaborn, plotly",
            "🧠 Deep Learning: TensorFlow, PyTorch",
            "📈 Statistical: scipy, statsmodels",
            "⚙️ AutoML: AutoKeras, Auto-sklearn"
        ]
    };

    return (
        <div className="practices-container">
            <h2>✨ Data Science Best Practices</h2>
            
            <div className="tabs">
                <button 
                    className={activeTab === "workflow" ? "active" : ""} 
                    onClick={() => setActiveTab("workflow")}
                >
                    Workflow
                </button>
                <button 
                    className={activeTab === "warnings" ? "active" : ""} 
                    onClick={() => setActiveTab("warnings")}
                >
                    Common Mistakes
                </button>
                <button 
                    className={activeTab === "tools" ? "active" : ""} 
                    onClick={() => setActiveTab("tools")}
                >
                    Popular Tools
                </button>
            </div>

            <div className="tab-content">
                <ul className="practices-list">
                    {workflows[activeTab].map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
