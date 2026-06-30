import { cn } from "@/utils/cn";

type AvatarUrl = {
  imageUrl: string;
  profileUrl: string;
};

type AvatarCirclesProps = {
  numPeople?: number;
  avatarUrls?: AvatarUrl[];
  className?: string;
  avatarClassName?: string;
};

export function AvatarCircles({
  numPeople = 0,
  avatarUrls = [],
  className,
  avatarClassName,
}: AvatarCirclesProps) {
  return (
    <div className={cn("flex items-center", className)}>
      {avatarUrls.map((avatar, index) => (
        <a
          href={avatar.profileUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Profil client ${index + 1}`}
          className={cn(
            "relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-[#F5F0E8] bg-[#D4A574] shadow-sm transition-transform duration-300 hover:z-10 hover:-translate-y-1",
            index !== 0 && "-ml-3",
            avatarClassName,
          )}
          key={avatar.imageUrl}
        >
          <img
            src={avatar.imageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </a>
      ))}

      {numPeople > 0 ? (
        <div
          className={cn(
            "relative -ml-3 inline-flex h-12 min-w-12 items-center justify-center rounded-full border-2 border-[#F5F0E8] bg-[#6B4226] px-3 font-measure text-[11px] font-medium tracking-[1px] text-[#F5F0E8] shadow-sm",
            avatarClassName,
          )}
          aria-label={`${numPeople} persoane în plus`}
        >
          +{numPeople}
        </div>
      ) : null}
    </div>
  );
}