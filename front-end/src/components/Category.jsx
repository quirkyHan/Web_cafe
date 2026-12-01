import { useMenu } from "../hooks/MenuEasy.jsx";

function Category({ category, setCategory }) {
  const { menu } = useMenu();
  const categories = ["all", ...new Set(menu.map((item) => item.category))];

  return (
    <div className="flex gap-2 mb-6">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={`px-4 py-2 rounded-full text-sm capitalize hover:cursor-pointer ${
            category === cat
              ? "bg-espresso-800 text-latte-100"
              : "bg-latte-200 text-espresso-800"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default Category;
