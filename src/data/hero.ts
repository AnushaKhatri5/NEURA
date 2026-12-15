export type HeroData = {
  name: string;
  headline: string;
  message: string;
  course: string;
};

// Replace the body with your API call later
export async function getHeroData(): Promise<HeroData> {
  return {
    name: "Alex",
    headline: "Your next breakthrough starts with a foundation.",
    course: "Database Management Systems",
    message:
      "Relational Model is your highest-priority next step based on mastery gap, prerequisite readiness and review urgency.",
  };
}