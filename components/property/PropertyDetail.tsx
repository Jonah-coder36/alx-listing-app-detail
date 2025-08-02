import { useState } from "react";
import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

const tabs = ["What we offer", "Reviews", "About host"];

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({
  property,
}) => {
  const [activeTab, setActiveTab] = useState<string>(tabs[0]);

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <h1 className="text-4xl font-bold">{property.name}</h1>
          <div className="flex items-center space-x-4 mt-2 flex-wrap">
            <div className="flex items-center space-x-1">
              <span className="text-yellow-500 font-medium">
                {property.rating.toFixed(1)}
              </span>
              <span className="text-sm">stars</span>
            </div>
            <div className="text-sm text-gray-600">
              {property.address.city}, {property.address.country}
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <img
              src={property.image}
              alt={property.name}
              className="md:col-span-2 w-full h-64 object-cover rounded-lg"
            />
            <div className="grid grid-rows-2 gap-4">
              {property.images?.slice(0, 2).map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${property.name}-${i}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-8">
            <div className="flex border-b">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-4 -mb-px font-medium border-b-2 ${
                    activeTab === tab
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-6">
              {activeTab === "What we offer" && (
                <>
                  <h2 className="text-2xl font-semibold mb-2">
                    Description
                  </h2>
                  <p className="text-gray-700">{property.description}</p>

                  <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-2">
                      Amenities & Services
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {property.category.map((amenity, idx) => (
                        <li
                          key={idx}
                          className="bg-gray-100 p-3 rounded flex items-center"
                        >
                          <span className="mr-2">&#10003;</span>
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {activeTab === "Reviews" && (
                <ReviewSection reviews={property.reviews || []} />
              )}

              {activeTab === "About host" && property.host && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={property.host.avatar}
                      alt={property.host.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-lg">
                        {property.host.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        Host
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">About the host</h3>
                    <p className="text-gray-700 mt-1">
                      {property.host.about}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Booking sidebar */}
        <div className="w-full lg:w-1/3">
          <BookingSection price={property.pricePerNight} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;