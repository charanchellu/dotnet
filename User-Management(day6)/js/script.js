'use strict';

const API_URL = 'https://dummyjson.com/users';
const USERS_PER_PAGE = 10;

const elements = {
  refreshBtn: document.querySelector('#refreshBtn'),
  searchInput: document.querySelector('#searchInput'),
  genderFilter: document.querySelector('#genderFilter'),
  ageFilter: document.querySelector('#ageFilter'),
  departmentFilter: document.querySelector('#departmentFilter'),
  sortSelect: document.querySelector('#sortSelect'),
  clearFiltersBtn: document.querySelector('#clearFiltersBtn'),
  emptyClearBtn: document.querySelector('#emptyClearBtn'),
  userGrid: document.querySelector('#userGrid'),
  statusMessage: document.querySelector('#statusMessage'),
  emptyState: document.querySelector('#emptyState'),
  totalUsers: document.querySelector('#totalUsers'),
  maleUsers: document.querySelector('#maleUsers'),
  femaleUsers: document.querySelector('#femaleUsers'),
  departmentTotal: document.querySelector('#departmentTotal'),
  departmentList: document.querySelector('#departmentList'),
  resultCount: document.querySelector('#resultCount'),
  showingText: document.querySelector('#showingText'),
  pageSummary: document.querySelector('#pageSummary'),
  pageNumber: document.querySelector('#pageNumber'),
  previousBtn: document.querySelector('#previousBtn'),
  nextBtn: document.querySelector('#nextBtn'),
  userModal: document.querySelector('#userModal'),
  modalContent: document.querySelector('#modalContent'),
  closeModalBtn: document.querySelector('#closeModalBtn')
};

let allUsers = [];
let currentPage = 1;
let lastFocusedElement = null;

/** Fetches the first API page, then retrieves the remaining pages using limit/skip. */
async function fetchAllUsers() {
  setLoading(true);
  try {
    const firstPage = await fetchJson(`${API_URL}?limit=${USERS_PER_PAGE}&skip=0`);
    const firstUsers = Array.isArray(firstPage.users) ? firstPage.users : [];
    const total = Number(firstPage.total) || firstUsers.length;
    const pageRequests = [];

    for (let skip = USERS_PER_PAGE; skip < total; skip += USERS_PER_PAGE) {
      pageRequests.push(fetchJson(`${API_URL}?limit=${USERS_PER_PAGE}&skip=${skip}`));
    }

    const remainingPages = await Promise.all(pageRequests);
    allUsers = [
      ...firstUsers,
      ...remainingPages.flatMap((page) => Array.isArray(page.users) ? page.users : [])
    ];

    // Keep unique records by ID in case the API returns overlapping pages.
    allUsers = [...new Map(allUsers.map((user) => [user.id, user])).values()];
    currentPage = 1;

    populateDepartmentFilter();
    renderDashboardStats();
    renderDepartmentSummary();
    renderUsers();
    elements.statusMessage.classList.add('hidden');
    setLoading(false);
  } catch (error) {
    console.error('Unable to load users:', error);
    allUsers = [];
    elements.userGrid.replaceChildren();
    elements.emptyState.classList.add('hidden');
    elements.statusMessage.classList.remove('hidden');
    elements.statusMessage.classList.add('error');
    elements.statusMessage.textContent = `Unable to load user data. ${error.message || 'Please check your internet connection and try again.'}`;
    elements.resultCount.textContent = 'Data unavailable';
    elements.showingText.textContent = 'No user data to display';
    updatePagination(0, 0);
    setLoading(false);
  }
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status} ${response.statusText}).`);
  }
  return response.json();
}

function setLoading(isLoading) {
  if (isLoading) {
    elements.statusMessage.classList.remove('hidden', 'error');
    elements.statusMessage.replaceChildren();
    const spinner = document.createElement('span');
    spinner.className = 'spinner';
    spinner.setAttribute('aria-hidden', 'true');
    elements.statusMessage.append(spinner, document.createTextNode('Fetching user data from DummyJSON…'));
    elements.userGrid.replaceChildren();
    elements.emptyState.classList.add('hidden');
    elements.refreshBtn.disabled = true;
    elements.refreshBtn.innerHTML = '<span class="refresh-icon" aria-hidden="true">↻</span> Loading…';
  } else {
    elements.refreshBtn.disabled = false;
    elements.refreshBtn.innerHTML = '<span class="refresh-icon" aria-hidden="true">↻</span> Refresh data';
  }
}

function getFilteredAndSortedUsers() {
  const searchTerm = elements.searchInput.value.trim().toLowerCase();
  const gender = elements.genderFilter.value;
  const age = elements.ageFilter.value;
  const department = elements.departmentFilter.value;
  const sortMode = elements.sortSelect.value;

  const filtered = allUsers.filter((user) => {
    const firstName = String(user.firstName || '').toLowerCase();
    const lastName = String(user.lastName || '').toLowerCase();
    const matchesSearch = !searchTerm || firstName.includes(searchTerm) || lastName.includes(searchTerm);
    const matchesGender = gender === 'all' || String(user.gender || '').toLowerCase() === gender;
    const matchesAge = age === 'all' || (age === 'above' ? Number(user.age) > 30 : Number(user.age) < 30);
    const matchesDepartment = department === 'all' || (user.company?.department || 'Unassigned') === department;
    return matchesSearch && matchesGender && matchesAge && matchesDepartment;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    const nameA = `${a.firstName || ''} ${a.lastName || ''}`.trim();
    const nameB = `${b.firstName || ''} ${b.lastName || ''}`.trim();
    switch (sortMode) {
      case 'name-desc': return nameB.localeCompare(nameA);
      case 'age-asc': return Number(a.age) - Number(b.age) || nameA.localeCompare(nameB);
      case 'age-desc': return Number(b.age) - Number(a.age) || nameA.localeCompare(nameB);
      case 'name-asc':
      default: return nameA.localeCompare(nameB);
    }
  });
  return sorted;
}

function renderUsers() {
  const users = getFilteredAndSortedUsers();
  const totalPages = Math.ceil(users.length / USERS_PER_PAGE);
  if (totalPages > 0 && currentPage > totalPages) currentPage = totalPages;
  if (totalPages === 0) currentPage = 1;

  const startIndex = (currentPage - 1) * USERS_PER_PAGE;
  const pageUsers = users.slice(startIndex, startIndex + USERS_PER_PAGE);
  elements.userGrid.replaceChildren();

  if (pageUsers.length === 0) {
    elements.emptyState.classList.remove('hidden');
  } else {
    elements.emptyState.classList.add('hidden');
    const fragment = document.createDocumentFragment();
    pageUsers.forEach((user) => fragment.append(createUserCard(user)));
    elements.userGrid.append(fragment);
  }

  elements.statusMessage.classList.add('hidden');
  elements.resultCount.textContent = `${users.length} ${users.length === 1 ? 'user' : 'users'} found`;
  const shownFrom = users.length === 0 ? 0 : startIndex + 1;
  const shownTo = Math.min(startIndex + USERS_PER_PAGE, users.length);
  elements.showingText.textContent = users.length
    ? `Showing ${shownFrom}–${shownTo} of ${users.length} users`
    : 'No users match your selection';
  updatePagination(currentPage, totalPages);
}

function createUserCard(user) {
  const card = document.createElement('article');
  card.className = 'user-card';

  const top = document.createElement('div');
  top.className = 'user-card-top';
  const image = createProfileImage(user, 'user-photo');
  const primary = document.createElement('div');
  primary.className = 'user-primary';
  const nameRow = document.createElement('div');
  nameRow.className = 'user-name-row';
  const name = document.createElement('h3');
  name.className = 'user-name';
  name.textContent = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Unnamed user';
  const id = document.createElement('span');
  id.className = 'user-id';
  id.textContent = `ID #${user.id}`;
  const gender = document.createElement('span');
  gender.className = `gender-pill ${String(user.gender || '').toLowerCase()}`;
  gender.textContent = user.gender || 'Not specified';
  nameRow.append(name, id);
  const title = document.createElement('p');
  title.className = 'user-title';
  title.textContent = user.company?.title || 'Team member';
  primary.append(nameRow, title);
  top.append(image, primary, gender);

  const infoGrid = document.createElement('div');
  infoGrid.className = 'user-info-grid';
  infoGrid.append(
    createInfoItem('Email', user.email || 'Not provided', 'email'),
    createInfoItem('Phone', user.phone || 'Not provided'),
    createInfoItem('Age', user.age == null ? 'Not provided' : `${user.age} years`),
    createInfoItem('Address', formatAddress(user.address))
  );

  const bottom = document.createElement('div');
  bottom.className = 'user-card-bottom';
  const company = document.createElement('div');
  company.className = 'company-label';
  company.textContent = 'Company: ';
  const companyName = document.createElement('strong');
  companyName.textContent = user.company?.name || 'Not provided';
  company.append(companyName);
  const detailsButton = document.createElement('button');
  detailsButton.className = 'details-button';
  detailsButton.type = 'button';
  detailsButton.textContent = 'View details →';
  detailsButton.addEventListener('click', () => openUserModal(user));
  bottom.append(company, detailsButton);

  card.append(top, infoGrid, bottom);
  return card;
}

function createInfoItem(label, value, extraClass = '') {
  const wrapper = document.createElement('div');
  wrapper.className = 'info-item';
  const labelElement = document.createElement('span');
  labelElement.className = 'info-label';
  labelElement.textContent = label;
  const valueElement = document.createElement('span');
  valueElement.className = `info-value ${extraClass}`.trim();
  valueElement.textContent = value;
  wrapper.append(labelElement, valueElement);
  return wrapper;
}

function createProfileImage(user, className) {
  const image = document.createElement('img');
  image.className = className;
  image.src = user.image || '';
  image.alt = `${user.firstName || 'User'} ${user.lastName || ''}`.trim();
  image.loading = 'lazy';
  image.addEventListener('error', () => {
    image.src = `https://dummyjson.com/icon/${encodeURIComponent(user.username || 'user')}/128`;
  }, { once: true });
  return image;
}

function formatAddress(address) {
  if (!address) return 'Not provided';
  return [address.address, address.city, address.state, address.postalCode, address.country]
    .filter(Boolean).join(', ') || 'Not provided';
}

function populateDepartmentFilter() {
  const departments = [...new Set(allUsers.map((user) => user.company?.department || 'Unassigned'))]
    .sort((a, b) => a.localeCompare(b));
  const selectedValue = elements.departmentFilter.value;
  elements.departmentFilter.replaceChildren();
  const allOption = document.createElement('option');
  allOption.value = 'all';
  allOption.textContent = 'All departments';
  elements.departmentFilter.append(allOption);
  departments.forEach((department) => {
    const option = document.createElement('option');
    option.value = department;
    option.textContent = department;
    elements.departmentFilter.append(option);
  });
  elements.departmentFilter.value = departments.includes(selectedValue) ? selectedValue : 'all';
}

function renderDashboardStats() {
  const maleCount = allUsers.filter((user) => String(user.gender).toLowerCase() === 'male').length;
  const femaleCount = allUsers.filter((user) => String(user.gender).toLowerCase() === 'female').length;
  const departments = new Set(allUsers.map((user) => user.company?.department || 'Unassigned'));
  elements.totalUsers.textContent = allUsers.length.toLocaleString();
  elements.maleUsers.textContent = maleCount.toLocaleString();
  elements.femaleUsers.textContent = femaleCount.toLocaleString();
  elements.departmentTotal.textContent = departments.size.toLocaleString();
}

function renderDepartmentSummary() {
  const counts = new Map();
  allUsers.forEach((user) => {
    const department = user.company?.department || 'Unassigned';
    counts.set(department, (counts.get(department) || 0) + 1);
  });
  const sortedDepartments = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  elements.departmentList.replaceChildren();
  if (sortedDepartments.length === 0) {
    const message = document.createElement('p');
    message.className = 'muted-text';
    message.textContent = 'No department information is available.';
    elements.departmentList.append(message);
    return;
  }
  const maxCount = Math.max(...sortedDepartments.map(([, count]) => count));
  sortedDepartments.forEach(([department, count]) => {
    const item = document.createElement('div');
    item.className = 'department-item';
    const top = document.createElement('div');
    top.className = 'department-item-top';
    const name = document.createElement('span');
    name.textContent = department;
    const number = document.createElement('span');
    number.className = 'department-count';
    number.textContent = String(count);
    top.append(name, number);
    const track = document.createElement('div');
    track.className = 'department-track';
    const fill = document.createElement('div');
    fill.className = 'department-fill';
    fill.style.width = `${(count / maxCount) * 100}%`;
    track.append(fill);
    item.append(top, track);
    elements.departmentList.append(item);
  });
}

function updatePagination(page, totalPages) {
  elements.pageSummary.textContent = totalPages ? `Page ${page} of ${totalPages}` : 'Page 0 of 0';
  elements.pageNumber.textContent = String(page || 1);
  elements.previousBtn.disabled = page <= 1 || totalPages === 0;
  elements.nextBtn.disabled = page >= totalPages || totalPages === 0;
}

function clearFilters() {
  elements.searchInput.value = '';
  elements.genderFilter.value = 'all';
  elements.ageFilter.value = 'all';
  elements.departmentFilter.value = 'all';
  elements.sortSelect.value = 'name-asc';
  currentPage = 1;
  renderUsers();
}

function openUserModal(user) {
  lastFocusedElement = document.activeElement;
  elements.modalContent.replaceChildren();

  const header = document.createElement('div');
  header.className = 'modal-user-header';
  header.append(createProfileImage(user, 'modal-user-image'));
  const headingText = document.createElement('div');
  const heading = document.createElement('h2');
  heading.id = 'modalName';
  heading.textContent = `${user.firstName || ''} ${user.lastName || ''}`.trim();
  const subtitle = document.createElement('p');
  subtitle.textContent = `${user.company?.title || 'Team member'} · User ID #${user.id}`;
  headingText.append(heading, subtitle);
  header.append(headingText);
  elements.modalContent.append(header);

  const sections = [
    {
      title: 'Personal information',
      details: [
        ['Age', user.age == null ? 'Not provided' : `${user.age} years`],
        ['Gender', user.gender || 'Not provided'],
        ['Email', user.email || 'Not provided'],
        ['Phone', user.phone || 'Not provided'],
        ['Date of birth', user.birthDate || 'Not provided'],
        ['Blood group', user.bloodGroup || 'Not provided'],
        ['Username', user.username || 'Not provided'],
        ['Height / Weight', `${user.height ?? '—'} cm / ${user.weight ?? '—'} kg`]
      ]
    },
    {
      title: 'Address',
      details: [
        ['Street address', user.address?.address || 'Not provided'],
        ['City', user.address?.city || 'Not provided'],
        ['State', user.address?.state || 'Not provided'],
        ['Postal code', user.address?.postalCode || 'Not provided'],
        ['Country', user.address?.country || 'Not provided']
      ]
    },
    {
      title: 'Company',
      details: [
        ['Company name', user.company?.name || 'Not provided'],
        ['Department', user.company?.department || 'Not provided'],
        ['Job title', user.company?.title || 'Not provided'],
        ['Office address', formatAddress(user.company?.address)]
      ]
    }
  ];

  sections.forEach((section) => {
    const sectionElement = document.createElement('div');
    sectionElement.className = 'modal-section';
    const sectionTitle = document.createElement('h3');
    sectionTitle.textContent = section.title;
    const grid = document.createElement('div');
    grid.className = 'modal-details-grid';
    section.details.forEach(([label, value]) => {
      const detail = document.createElement('div');
      detail.className = 'modal-detail';
      const labelElement = document.createElement('span');
      labelElement.textContent = label;
      const valueElement = document.createElement('strong');
      valueElement.textContent = value;
      detail.append(labelElement, valueElement);
      grid.append(detail);
    });
    sectionElement.append(sectionTitle, grid);
    elements.modalContent.append(sectionElement);
  });

  elements.userModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  elements.closeModalBtn.focus();
}

function closeUserModal() {
  elements.userModal.classList.add('hidden');
  document.body.style.overflow = '';
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

// Search, filters and sorting always reset to the first page.
elements.searchInput.addEventListener('input', () => { currentPage = 1; renderUsers(); });
[elements.genderFilter, elements.ageFilter, elements.departmentFilter, elements.sortSelect].forEach((control) => {
  control.addEventListener('change', () => { currentPage = 1; renderUsers(); });
});
elements.clearFiltersBtn.addEventListener('click', clearFilters);
elements.emptyClearBtn.addEventListener('click', clearFilters);
elements.refreshBtn.addEventListener('click', fetchAllUsers);
elements.previousBtn.addEventListener('click', () => {
  if (currentPage > 1) { currentPage -= 1; renderUsers(); }
});
elements.nextBtn.addEventListener('click', () => {
  const totalPages = Math.ceil(getFilteredAndSortedUsers().length / USERS_PER_PAGE);
  if (currentPage < totalPages) { currentPage += 1; renderUsers(); }
});
elements.closeModalBtn.addEventListener('click', closeUserModal);
elements.userModal.addEventListener('click', (event) => {
  if (event.target === elements.userModal) closeUserModal();
});
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    elements.searchInput.focus();
  }
  if (event.key === 'Escape' && !elements.userModal.classList.contains('hidden')) closeUserModal();
});

// Start the dashboard after the document and its controls are ready.
fetchAllUsers();
