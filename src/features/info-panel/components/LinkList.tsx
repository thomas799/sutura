import { EntityLink } from './EntityLink';

type LinkListProps = { ids: string[]; title: string };

export const LinkList = ({ ids, title }: LinkListProps) =>
  ids.length > 0 && (
    <section>
      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h4>
      <div className="flex flex-wrap gap-1.5">
        {ids.map((id) => (
          <EntityLink id={id} key={id} />
        ))}
      </div>
    </section>
  );
