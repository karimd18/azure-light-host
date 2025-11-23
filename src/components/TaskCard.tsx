import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "todo" | "in-progress" | "completed";
  dueDate?: string;
}

const TaskCard = ({ title, description, priority, status, dueDate }: TaskCardProps) => {
  const priorityColors = {
    low: "bg-muted text-muted-foreground border-muted",
    medium: "bg-primary/10 text-primary border-primary/20",
    high: "bg-accent/10 text-accent border-accent/20",
  };

  const statusIcons = {
    todo: <Circle className="w-4 h-4 text-muted-foreground" />,
    "in-progress": <Clock className="w-4 h-4 text-primary" />,
    completed: <CheckCircle2 className="w-4 h-4 text-primary" />,
  };

  return (
    <Card 
      className={cn(
        "p-5 space-y-4 transition-all duration-300 cursor-pointer group",
        "hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1",
        "border-border/50 bg-card/80 backdrop-blur-sm"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="mt-1">{statusIcons[status]}</div>
          <div className="flex-1 space-y-1">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {description}
            </p>
          </div>
        </div>
        <Badge 
          variant="outline" 
          className={cn("text-xs capitalize", priorityColors[priority])}
        >
          {priority}
        </Badge>
      </div>
      
      {dueDate && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border/50">
          <Clock className="w-3 h-3" />
          <span>Due {dueDate}</span>
        </div>
      )}
    </Card>
  );
};

export default TaskCard;
