import React from "react";
import "./SubscriptionCard.css";

const subscriptionData = {
  title: "Pro Subscription",
  price: 49,
  period: "per month",
  description: "Unlock all premium features and priority support.",
  features: [
    "Unlimited access to all tools",
    "Priority customer support",
    "Advanced analytics dashboards",
    "Free updates & new features",
  ],
};

const SubscriptionCard = () => (
  <div className="subscription-card-container">
    <div className="subscription-card">
      <h2 className="subscription-title">{subscriptionData.title}</h2>
      <p className="subscription-price">
        <span className="currency">$</span>
        {subscriptionData.price}
        <span className="period">/{subscriptionData.period}</span>
      </p>
      <p className="subscription-description">{subscriptionData.description}</p>
      <ul className="subscription-features">
        {subscriptionData.features.map((feature, idx) => (
          <li className="feature-item" key={idx}>
            {feature}
          </li>
        ))}
      </ul>
      <button className="subscription-btn">Subscribe Now</button>
    </div>
  </div>
);

export default SubscriptionCard;
