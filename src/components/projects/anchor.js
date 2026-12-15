// Stable ids: the assistant links to /projects#project-<name>.
export const projectAnchor = (title) => `project-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
