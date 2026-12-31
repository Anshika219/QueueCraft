import Image from "next/image";

export default function Card({ title, description, image, action }: {
  title: string;
  description: string;
  image?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Image or Grey Placeholder */}
      {image ? (
        <div className="aspect-video w-full overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            unoptimized
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-video w-full items-center justify-center bg-gray-100 text-sm font-medium text-gray-400">
          Preview Image
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
          {description}
        </p>

        {/* Optional Action Area */}
        {action && <div className="mt-5 pt-4 border-t border-gray-100">{action}</div>}
      </div>
    </div>
  );
}