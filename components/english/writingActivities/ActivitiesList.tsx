type Props = {
  activities: {
    title: string;
    desc: string;
  }[];
};

export default function ActivitiesList({ activities }: Props) {
  return (
    <div className="space-y-6">
      {activities.map((item, i) => (
        <div key={i}>
          <h3 className="font-semibold text-lg">{item.title}</h3>
          <p className="text-gray-600">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}