import { Review } from "@/interfaces/index";

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const half = rating - fullStars >= 0.5;
  return (
    <div className="flex items-center space-x-1 text-yellow-500">
      {Array.from({ length: fullStars }).map((_, i) => (
        <span key={`full-${i}`}>&#9733;</span> // filled star
      ))}
      {half && <span>&#9734;</span>}
      {Array.from({ length: 5 - fullStars - (half ? 1 : 0) }).map((_, i) => (
        <span key={`empty-${i}`} className="text-gray-300">
          &#9733;
        </span>
      ))}
    </div>
  );
};

const ReviewSection: React.FC<{ reviews: Review[] }> = ({ reviews }) => {
  if (!reviews || reviews.length === 0) return null;
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold mb-4">Reviews</h3>
      <div className="space-y-6">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="border-b pb-4 flex flex-col md:flex-row gap-4"
          >
            <div className="flex-shrink-0">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-14 h-14 rounded-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-bold">{review.name}</p>
                <StarRating rating={review.rating} />
              </div>
              <p className="mt-2 text-gray-700">{review.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;