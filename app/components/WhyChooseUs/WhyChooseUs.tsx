"use client";
import React, { useEffect, useState } from "react";
import css from "./WhyChooseUs.module.scss";

const reasons = [
  {
    title: "Global Reach",
    description: "Delivering reliable radiology services to clients worldwide, ensuring accessibility and consistency everywhere.",
    icon: "🌍"
  },
  {
    title: "Affordable Pricing",
    description: "Transparent, per-study pricing. Leveraging AI and cloud technology to keep solutions cost-effective.",
    icon: "💰"
  },
  {
    title: "Rapid Turnaround",
    description: "A dedicated team of radiologists available 24/7, providing fast, tailored reporting for every client.",
    icon: "⚡"
  },
  {
    title: "Quality Focused",
    description: "Every report undergoes thorough review by our expert panel, guaranteeing accuracy and reliability.",
    icon: "🎯"
  },
  {
    title: "Client-First Approach",
    description: "We listen, adapt, and build solutions around your needs, putting your values at the heart of our service.",
    icon: "❤️"
  }
];

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(reasons.length).fill(false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate cards one by one with delay
          reasons.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 200);
          });
        }
      },
      { threshold: 0.1 }
    );

    const section = document.querySelector(`.${css.whyChooseUsSection}`);
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  return (
    <div className={css.whyChooseUsSection}>
      <div className={css.container}>
        <h2 className={`${css.heading} ${isVisible ? css.headingVisible : ''}`}>
          Why Choose Us?
        </h2>
        <div className={css.reasonsGrid}>
          {reasons.map((reason, idx) => (
            <div 
              className={`${css.reasonCard} ${visibleCards[idx] ? css.cardVisible : ''}`} 
              key={idx}
              style={{ '--delay': `${idx * 0.1}s` } as React.CSSProperties}
            >
              <div className={css.cardHeader}>
                <div className={css.iconWrapper}>
                  <span className={css.icon}>{reason.icon}</span>
                </div>
                <h3>{reason.title}</h3>
              </div>
              <p>{reason.description}</p>
              <div className={css.cardGlow}></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
