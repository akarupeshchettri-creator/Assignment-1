"use strict";
/// <reference path="./user.ts" />
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function fetchUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch('https://jsonplaceholder.typicode.com/users');
        const data = yield res.json();
        return data;
    });
}
function renderTable(users) {
    const root = document.getElementById('root');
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
(() => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield fetchUsers();
    renderTable(users);
}))();
