import { MemberProps } from "../constants/member";

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const sizes = {
  sm: { box: "h-12 w-12", text: "text-base" },
  md: { box: "h-24 w-24 md:h-28 md:w-28", text: "text-2xl md:text-3xl" },
  lg: { box: "h-36 w-36 md:h-44 md:w-44", text: "text-4xl md:text-5xl" },
};

/**
 * Circular photo with a gradient ring, so every picture has the same shape.
 * Members without a photo get their initials.
 */
export default function MemberAvatar({
  member,
  size = "md",
}: {
  member: MemberProps;
  size?: keyof typeof sizes;
}) {
  const label = `${member.name}, ${member.role} at Active Tech`;

  return (
    <div className="relative w-fit rounded-full bg-linear-to-br from-primary to-secondary p-[3px]">
      <div
        className={`${sizes[size].box} overflow-hidden rounded-full bg-white dark:bg-dark`}
      >
        {member.imageUrl ? (
          <img
            src={`/Images/members/${member.imageUrl}`}
            alt={label}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            style={
              member.imageScale
                ? { scale: member.imageScale, objectPosition: "center" }
                : undefined
            }
            loading="lazy"
          />
        ) : (
          <div
            role="img"
            aria-label={label}
            className={`${sizes[size].text} flex h-full w-full items-center justify-center bg-linear-to-br from-primary/15 to-secondary/25 font-bold tracking-wide text-primary dark:text-secondary`}
          >
            {initialsOf(member.name)}
          </div>
        )}
      </div>
    </div>
  );
}
