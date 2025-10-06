import React from "react";
import Image from "next/image";

const Health: React.FC = () => {
  return (
    <main className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        Health & Wellness
      </h1>

      <p className="text-center text-gray-700 mb-10">
        A healthy lifestyle keeps your body and mind strong. Eat well, exercise
        daily, and stay positive!
      </p>

      {/* Grid for images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/h1.jpg"
            alt="Healthy Food"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-green-600">
            Eat Nutritious Food
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/h2.jpg"
            alt="Exercise"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-green-600">
            Exercise Regularly
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/h3.jpg"
            alt="Meditation"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-green-600">
            Practice Meditation
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/h4.jpg"
            alt="Sleep Well"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-green-600">
            Get Proper Sleep
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden">
          <Image
            src="/h5.jpg"
            alt="Stay Hydrated"
            width={400}
            height={250}
            className="w-full h-60 object-cover"
          />
          <h2 className="p-4 text-lg font-semibold text-green-600">
            Drink Water
          </h2>
        </div>
      </div>
    </main>
  );
};

export default Health;
