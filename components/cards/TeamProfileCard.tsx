import { TeamMemberProfile } from "@/data/faculty";
import { ImagePlaceholder } from "@/components/placeholders/ImagePlaceholder";

interface TeamProfileCardProps {
  member: TeamMemberProfile;
}

export function TeamProfileCard({ member }: TeamProfileCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-academic-gold/30 bg-white shadow-xs transition-shadow hover:shadow-md">
      <div className="p-4 pb-0">
        <ImagePlaceholder
          label={member.photoLabel}
          aspectRatio="3/4"
          variant="portrait"
          src={member.photoSrc}
          alt={member.name}
          note="Reserved portrait space"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {member.name && (
          <h3 className="font-heading text-lg font-bold text-forest-teal">
            {member.name}
          </h3>
        )}
        {member.designation && (
          <p className="mt-0.5 text-xs font-semibold tracking-wide text-leaf-green-dark uppercase">
            {member.designation}
          </p>
        )}

        {(member.qualification || member.responsibility) && (
          <dl className="mt-4 space-y-2 border-t border-warm-ivory-deep pt-4 text-xs">
            {member.qualification && (
              <div>
                <dt className="font-bold text-tree-bark">Qualification</dt>
                <dd className="text-ink-muted">{member.qualification}</dd>
              </div>
            )}
            {member.responsibility && (
              <div>
                <dt className="font-bold text-tree-bark">
                  Subject / Responsibility
                </dt>
                <dd className="text-ink-muted">{member.responsibility}</dd>
              </div>
            )}
          </dl>
        )}

        {member.biography && (
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            {member.biography}
          </p>
        )}
      </div>
    </article>
  );
}
