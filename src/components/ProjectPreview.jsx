const previewContent = {
  1: {
    label: 'Workflow illustration · replace with project screenshot',
    nodes: ['Dataset', 'Schema check', 'Quality signals', 'Review'],
    footnote: 'Data quality pipeline'
  },
  2: {
    label: 'Workflow illustration · replace with project screenshot',
    nodes: ['Validate', 'Policy rules', 'ML decision', 'Audit + fairness'],
    footnote: 'Verified decisioning flow'
  },
  3: {
    label: 'Architecture illustration · replace with project screenshot',
    nodes: ['React UI', 'Express API', 'MongoDB'],
    footnote: 'MERN application'
  },
  6: {
    label: 'Architecture illustration · replace with project screenshot',
    nodes: ['Components', 'Assemblies', 'Dependencies', 'Validation'],
    footnote: 'Engineering lifecycle'
  }
};

export function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <figure className="project-preview">
        <img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" />
        <figcaption className="preview-caption">Project screenshot</figcaption>
      </figure>
    );
  }

  const preview = previewContent[project.id];

  if (!preview) {
    return (
      <div className="project-preview project-preview-empty" role="img" aria-label="Screenshot not available for this completed project">
        <span className="preview-mark">Preview unavailable</span>
        <span className="preview-caption">{project.title} · add a real project screenshot</span>
      </div>
    );
  }

  return (
    <figure className={`project-preview project-preview-diagram project-preview-${project.id}`}>
      <div className="diagram-topline">
        <span className="diagram-window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>{preview.footnote}</span>
      </div>
      <div
        className="diagram-flow"
        role="img"
        aria-label={`${preview.footnote}: ${preview.nodes.map((node) => typeof node === 'string' ? node : node.label).join(' to ')}`}
      >
        {preview.nodes.map((node, index) => {
          const label = typeof node === 'string' ? node : node.label;
          return (
            <div className="diagram-step-wrap" key={label}>
              <span className="diagram-step">
                <span className="diagram-step-index">{String(index + 1).padStart(2, '0')}</span>
                {label}
              </span>
              {index < preview.nodes.length - 1 && <span className="diagram-connector" aria-hidden="true" />}
            </div>
          );
        })}
      </div>
      <figcaption className="preview-caption">{preview.label}</figcaption>
    </figure>
  );
}
