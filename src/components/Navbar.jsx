
const Navbar = () => {
  return (
    <div className="h-16 bg-white border-b flex items-center justify-between px-6">

      <h2 className="text-lg font-semibold text-gray-700">
        Workspace
      </h2>

      <div className="flex items-center gap-3">

        <span className="text-gray-600">
          Admin
        </span>

        <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center">
          A
        </div>

      </div>

    </div>
  );
};

export default Navbar;
