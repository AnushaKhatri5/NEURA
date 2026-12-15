import StatsGrid from "../components/StatGrid";
import MasteryByConcept from "../components/MasterByConcept";
import RecommendedNext from "../components/RecommendedNext";

export default function Dashboard() {
  return (
    <div className="db">
      <StatsGrid />
      <div className="db-lower">
        <MasteryByConcept />
        <RecommendedNext />
      </div>
    </div>
  );
}
