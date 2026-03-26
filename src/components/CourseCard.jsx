function CourseCard({ course }) {
  return (
    <div className="bg-white p-4 shadow rounded-xl">
      <h2 className="font-bold text-lg">{course.title}</h2>
      <p className="text-gray-600">{course.description}</p>
      <p className="text-blue-500 mt-2">₹{course.price}</p>
    </div>
  );
}

export default CourseCard;