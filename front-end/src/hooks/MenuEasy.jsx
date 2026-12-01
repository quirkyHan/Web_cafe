import { useEffect, useState } from "react";

export function useMenu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/menu.json")
      .then((res) => res.json())
      .then((data) => setMenu(data))
      .finally(() => setLoading(false));
  }, []);

  return { menu, loading };
}
