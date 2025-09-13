import React from "react";
import "./PlanCard.css";

const PlanCard = () => {
  const plans = [
    {
      id: 1,
      name: "Basic Plan",
      price: 10,
      features: ["Feature 1", "Feature 2", "Feature 3"],
    },
    {
      id: 2,
      name: "Standard Plan",
      price: 20,
      features: ["Feature A", "Feature B", "Feature C"],
    },
    {
      id: 3,
      name: "Premium Plan",
      price: 30,
      features: ["Feature X", "Feature Y", "Feature Z"],
    },
  ];

  
  return (
    <div className="plan-container">
      {plans.map((plan) => (
        <div className="plan-card" key={plan.id}>
          <h2 className="plan-name">{plan.name}</h2>
          <p className="plan-price">${plan.price}/month</p>
          <ul className="plan-features">
            {plan.features.map((feature, index) => (
              <li className="plan-feature" key={index}>{feature}</li>
            ))}
          </ul>
          <button className="plan-select-button">Subscribe</button>
        </div>
      ))}
    </div>
  );
};

export default PlanCard;

