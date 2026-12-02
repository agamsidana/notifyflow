import type { LucideIcon } from 'lucide-react';
import './StatCard.css';

interface StatCardProps {
    title:string,
    value:number,
    description:string,
    icon:LucideIcon,
    iconColor:string,
    iconColorBackground:string
}

function StatCard({
    title,
    value,
    description,
    icon:Icon,
    iconColor,
    iconColorBackground
}:StatCardProps){
     return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-title">{title}</span>

        <div
          className="stat-card-icon"
          style={{
            color: iconColor,
            backgroundColor: iconColorBackground,
          }}
        >
          <Icon size={20} />
        </div>
      </div>

      <h2 className="stat-card-value">{value.toLocaleString()}</h2>

      <p className="stat-card-description">{description}</p>
    </div>
  );



}

export default StatCard;