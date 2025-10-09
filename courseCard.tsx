type Props = { title: string; description: string; price?: number };

export default function CourseCard({ title, description, price }: Props) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300">{description}</p>
      <p className="mt-4 text-lg font-bold text-blue-600">
        {price ? `$${price}` : "Free"}
      </p>
      <button className="mt-6 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
        Enroll Now
      </button>
    </div>
  );
}

