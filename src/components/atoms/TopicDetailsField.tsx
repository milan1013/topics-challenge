type TopicDetailsFieldProps = {
  label: string;
  value: string | number;
  className?: string;
  valueClassName?: string;
}

export default function TopicDetailsField({
  label,
  value,
  className = "",
  valueClassName = "",
}: TopicDetailsFieldProps) {
  return (
    <div className={`flex justify-between ${className}`}>
      <span className="font-medium text-muted-foreground">{label}:</span>
      <span className={valueClassName}>{value}</span>
    </div>
  );
}
