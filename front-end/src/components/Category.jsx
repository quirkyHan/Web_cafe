import { useState } from "react";

function Category() {
  const [category, setCategory] = useState("all");
  const categories = ["all", ...new Set()];

  return <p>hai</p>;
}

export default Category;
