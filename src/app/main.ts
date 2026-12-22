// Startpunt van de app. In latere stappen komen hier het startscherm en de hoofdlus.
const app = document.querySelector('#app');

if (app) {
  const title = document.createElement('h1');
  title.textContent = "Don't let go";
  app.append(title);
}
