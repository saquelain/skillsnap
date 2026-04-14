const CourseBooks = () => {
  return (
     <section>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Class 10 English CourseBooks
              </h3>

              <ul className="space-y-2 text-blue-600 font-semibold text-base">
                <li className="flex items-center gap-2">
                  <span>•</span>
                  <span className="cursor-pointer hover:underline">
                    NCERT Solutions for Class 10 English First Flight
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span>•</span>
                  <span className="cursor-pointer hover:underline">
                    NCERT Solutions for Class 10 English Footprints Without Feet
                  </span>
                </li>
              </ul>

              <p className="text-sm text-gray-500 mt-4 leading-relaxed italic">
                <strong>Note:</strong> The chapters on Communication Systems
                have been excluded from the Class 10 English textbook for the
                2025-26 academic year.
              </p>
            </section>
  );
};

export default CourseBooks;