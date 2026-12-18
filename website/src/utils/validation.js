export function safeText(value, fallback = '') {
  if (typeof value === 'string') {
    return value.trim();
  }

  if (value === null || value === undefined) {
    return fallback;
  }

  return String(value).trim() || fallback;
}

export function normalizeSkills(skills) {
  if (Array.isArray(skills)) {
    return skills.map((skill) => safeText(skill, '')).filter(Boolean);
  }

  if (typeof skills === 'string') {
    return skills
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return [];
}

export function normalizeOpportunity(raw = {}) {
  const typeValue = safeText(raw.type, 'Job');
  const normalizedType = typeValue.toLowerCase() === 'internship' ? 'Internship' : 'Job';

  const rawStatus = safeText(raw.status, 'Active');
  const status = rawStatus.toLowerCase() === 'closed' ? 'Closed' : 'Active';

  return {
    id: safeText(raw.id, raw.ID || `opp-${Math.random().toString(36).slice(2, 9)}`),
    title: safeText(raw.title, 'Untitled Opportunity'),
    type: normalizedType,
    department: safeText(raw.department, 'General'),
    location: safeText(raw.location, 'Remote'),
    workMode: safeText(raw.workMode, 'Remote'),
    experience: safeText(raw.experience, 'Not specified'),
    duration: safeText(raw.duration, 'Flexible'),
    skills: normalizeSkills(raw.skills),
    description: safeText(raw.description, 'No description provided yet.'),
    deadline: safeText(raw.deadline, ''),
    applyLink: safeText(raw.applyLink, ''),
    status,
  };
}

export function isDeadlineExpired(deadline) {
  if (!deadline) {
    return false;
  }

  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

export function isOpportunityActive(opportunity) {
  if (!opportunity) {
    return false;
  }

  const status = safeText(opportunity.status, 'Active');
  if (status.toLowerCase() === 'closed') {
    return false;
  }

  return !isDeadlineExpired(opportunity.deadline);
}

export function getOpportunityList(rawList = []) {
  if (!Array.isArray(rawList)) {
    return [];
  }

  return rawList
    .map((entry) => normalizeOpportunity(entry))
    .filter((entry) => entry && entry.title && entry.type);
}
