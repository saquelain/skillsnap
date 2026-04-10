type HeaderProps = {
  title: string;
  subtitle: string;
};

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <div className="bg-[#FE60061A] min-h-[220px] flex flex-col justify-center text-center px-4 shadow-sm">

      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl lg:text-4xl font-bold text-orange-600 leading-tight">
          {title}
        </h1>

        <p className="text-base text-gray-700">
          {subtitle}
        </p>
      </div>

    </div>
  );
}