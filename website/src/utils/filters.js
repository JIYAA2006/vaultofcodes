import { isOpportunityActive } from './validation';

export function matchesSearch(opportunity, searchTerm) {
  const query = searchTerm.trim().toLowerCase();
  if (!query) {
    return true;
  }

  const searchable = [
    opportunity.title,
    opportunity.department,
    opportunity.skills.join(' '),
  ]
    .join(' ')
    .toLowerCase();

  return searchable.includes(query);
}

export function filterAndSortOpportunities(opportunities, filters = {}) {
  const {
    search = '',
    type = 'All',
    department = 'All',
    workMode = 'All',
    location = 'All',
    sort = 'newest',
  } = filters;

  let result = opportunities.filter((opportunity) => {
    const matchesType = type === 'All' || opportunity.type === type;
    const matchesDepartment = department === 'All' || opportunity.department === department;
    const matchesWorkMode = workMode === 'All' || opportunity.workMode === workMode;
    const matchesLocation = location === 'All' || opportunity.location === location;
    const matchesStatus = isOpportunityActive(opportunity);
    const matchesSearchQuery = matchesSearch(opportunity, search);

    return matchesType && matchesDepartment && matchesWorkMode && matchesLocation && matchesStatus && matchesSearchQuery;
  });

  result = [...result].sort((a, b) => {
    const parseDate = (value) => {
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? 0 : date.getTime();
    };

    switch (sort) {
      case 'oldest':
        return parseDate(a.deadline || a.id) - parseDate(b.deadline || b.id);
      case 'deadline':
        return parseDate(a.deadline || Date.now()) - parseDate(b.deadline || Date.now());
      case 'title-asc':
        return a.title.localeCompare(b.title);
      case 'title-desc':
        return b.title.localeCompare(a.title);
      case 'newest':
      default:
        return parseDate(b.deadline || b.id) - parseDate(a.deadline || a.id);
    }
  });

  return result;
}
