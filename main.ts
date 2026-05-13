/// <reference path="./user.ts" />

async function fetchUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data: User[] = await res.json();
  return data;
}

function renderTable(users: User[]): void {
  const root = document.getElementById('root')!;
  let html = `<table>
    <thead>
      <tr>
        <th>ID</th><th>Name</th><th>Username</th><th>Email</th>
        <th>Phone</th><th>Website</th><th>Address</th><th>Company</th>
      </tr>
    </thead>
    <tbody>`;

  for (const u of users) {
    const addr = `${u.address.street}, ${u.address.suite}, ${u.address.city} ${u.address.zipcode}`;
    const comp = `${u.company.name} &mdash; ${u.company.catchPhrase}`;
    html += `<tr>
      <td>${u.id}</td>
      <td>${u.name}</td>
      <td>${u.username}</td>
      <td>${u.email}</td>
      <td>${u.phone}</td>
      <td>${u.website}</td>
      <td>${addr}</td>
      <td>${comp}</td>
    </tr>`;
  }

  html += `</tbody></table>`;
  root.innerHTML = html;
}

(async () => {
  const users = await fetchUsers();
  renderTable(users);
})();
