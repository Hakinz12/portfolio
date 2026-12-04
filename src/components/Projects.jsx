import { useCallback, useState } from 'react';
import { projects, projectGroups } from '../data/content.js';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import ProjectModal from './ProjectModal.jsx';

const filters = [{ id: 'all', label: 'ALL' }, ...projectGroups];
const featuredOrder = ['pilotstudio', 'marketmind', 'quantum-siege'];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  const matchesFilter = (project, id) => project.groups.includes(id);
  const list = projects
    .filter((p) => filter === 'all' || matchesFilter(p, filter))
    .sort((a, b) => {
      const aOrder = featuredOrder.indexOf(a.id);
      const bOrder = featuredOrder.indexOf(b.id);
      return (
        (aOrder < 0 ? featuredOrder.length : aOrder) -
        (bOrder < 0 ? featuredOrder.length : bOrder)
      );
    });
  const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => matchesFilter(p, id)).length);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead
          no="03"
          kicker="SELECTED WORK"
          title="Work that ships."
          desc="Development builds across games, AI automation and web products. Open any card for the details."
        />

        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.id}
              className={filter === f.id ? 'on' : ''}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <sup>{count(f.id)}</sup>
            </button>
          ))}
        </div>

        <div className={`project-grid ${filter !== 'all' ? 'filtered' : ''}`}>
          {list.map((p, i) => (
            <Reveal
              as="button"
              key={`${filter}-${p.id}`}
              delay={Math.min(i, 5) * 0.06}
              className={`pcard theme-${p.theme} ${p.featured ? 'span-2' : ''}`}
              onClick={() => setSelected(p)}
              aria-label={`Open details for ${p.title}`}
            >
              <div className="pcard-visual">
                <span className={`visual-word ${p.word.length >= 7 ? 'long' : ''}`}>{p.word}</span>
                <span className="pcard-no">{String(i + 1).padStart(2, '0')}</span>
                <span className={`pcard-cat ${p.category}`}>
                  {p.groups.map((group) => projectGroups.find((item) => item.id === group)?.label || group).join(' · ')}
                </span>
                {p.status && <span className="pcard-status">{p.status}</span>}
              </div>
              <div className="pcard-body">
                <h3>{p.title}</h3>
                <p className="pcard-kind">{p.kind}</p>
                <p className="pcard-sum">{p.summary}</p>
                <div className="pcard-foot">
                  <div className="chips">
                    {p.tags.slice(0, 3).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <span className="pcard-open">VIEW ↗</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}
