import { SERVICE_STATS } from "../../../../content/pages/services/detail-shared";
import AnimatedCounter from "../../../ui/AnimatedCounter";
import ImpactIcon from "../../home/impact/ImpactIcon";

export default function ServiceStatsBar() {
  return (
    <ul className="service-detail-stats" aria-label="Canopy Arc in numbers">
      {SERVICE_STATS.map((stat) => (
        <li key={stat.label}>
          <span className="service-detail-stat-icon" aria-hidden="true"><ImpactIcon name={stat.icon} /></span>
          <div>
            <AnimatedCounter value={stat.value} className="service-detail-stat-value" />
            <p className="service-detail-muted">{stat.label}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
