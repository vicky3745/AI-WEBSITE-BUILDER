import React from 'react';

export default function About() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">About Us</h1>
        <p className="mt-6 text-xl text-gray-600">
          We are a team of data scientists and engineers passionate about helping businesses make better decisions. Our customer churn prediction tool is designed to be simple, intuitive, and powerful.
        </p>
        <p className="mt-4 text-xl text-gray-600">
          We believe that by leveraging the power of machine learning, businesses can proactively identify customers who are at risk of churning and take action to retain them.
        </p>
      </div>
    </div>
  );
}
