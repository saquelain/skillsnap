const LatestUpdates = () => {
  return (
    <div className="bg-[#F2F2F7] p-6 rounded-xl">
      {" "}
      <h3 className="font-bold text-gray-700 mb-3 text-xl">
        {" "}
        Latest Updates{" "}
      </h3>{" "}
      <ul className="space-y-2 text-blue-600 font-semibold text-base">
        {" "}
        <li className="cursor-pointer hover:underline">
          {" "}
          Class 10 Science Notes{" "}
        </li>{" "}
        <li className="cursor-pointer hover:underline">
          {" "}
          Class 10 Math Notes{" "}
        </li>{" "}
        <li className="cursor-pointer hover:underline">
          {" "}
          Class 10 English Notes{" "}
        </li>{" "}
      </ul>{" "}
    </div>
  );
};

export default LatestUpdates;
