import { useEffect, useState } from "react";
import { getHeroData } from "../data/hero";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function Greeting() {
  const [name, setName] = useState("");

  useEffect(() => {
    getHeroData()
      .then((data) => setName(data.name))
      .catch(() => {});
  }, []);

  return (
    <h2 className="shelf-greeting">
      {getGreeting()}
      {name && `, ${name}`}
    </h2>
  );
}
