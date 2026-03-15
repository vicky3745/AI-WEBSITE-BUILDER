import React, { useState } from 'react';
import FloatingLabelInput from '../FloatingLabelInput';

export default function Home() {
  const [formData, setFormData] = useState({
    tenure: '',
    MonthlyCharges: '',
    TotalCharges: '',
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);

    // Simulate API call
    setTimeout(() => {
      const { tenure, MonthlyCharges, TotalCharges } = formData;
      if (tenure && MonthlyCharges && TotalCharges) {
        // Simple logic for placeholder
        if (parseInt(tenure) < 6 && parseFloat(MonthlyCharges) > 50) {
          setPrediction('Yes');
        } else {
          setPrediction('No');
        }
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <main className="flex-auto flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl tracking-tight font-extrabold sm:text-5xl">
            Customer Churn Prediction
          </h1>
          <p className="mt-6 text-lg tracking-tight text-gray-600">
            Enter the customer details below to predict whether they are likely to churn. This tool uses a machine learning model to provide a prediction.
          </p>
        </div>

        <div className="mt-12 max-w-md w-full mx-auto">
          <div className="card p-8 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <FloatingLabelInput
                id="tenure"
                name="tenure"
                type="number"
                value={formData.tenure}
                onChange={handleChange}
                label="Tenure (months)"
                required
              />
              <FloatingLabelInput
                id="MonthlyCharges"
                name="MonthlyCharges"
                type="number"
                value={formData.MonthlyCharges}
                onChange={handleChange}
                label="Monthly Charges"
                required
              />
              <FloatingLabelInput
                id="TotalCharges"
                name="TotalCharges"
                type="number"
                value={formData.TotalCharges}
                onChange={handleChange}
                label="Total Charges"
                required
              />
              <button
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                disabled={loading}
              >
                {loading ? 'Predicting...' : 'Predict'}
              </button>
            </form>
            {loading && (
              <div className="mt-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800 mx-auto"></div>
              </div>
            )}
            {prediction && !loading && (
              <div className="mt-8 text-center bg-gray-100 p-6 rounded-lg">
                <h2 className="text-2xl font-bold text-gray-800">Prediction Result</h2>
                <p className={`text-3xl mt-4 font-bold ${prediction === 'Yes' ? 'text-red-500' : 'text-green-500'}`}>
                  {prediction}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
