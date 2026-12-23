const form = document.querySelector('#book form');
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
form.querySelector('#preferred-date').min = today.toISOString().slice(0, 10);

form.addEventListener('submit', () => {
  const value = id => form.querySelector("#" + id).value.trim();
  form.elements.namedItem('text').value = [
    'Hello Royal Celsa, I would like to request a booking.',
    'Name: ' + value('client-name'),
    'Service: ' + value('service'),
    'Date: ' + (value('preferred-date') || 'Flexible'),
    'Time: ' + (value('preferred-time') || 'Flexible'),
    'Area: ' + (value('area') || 'To be arranged'),
    'People: ' + value('guests')
  ].join('\n');
});

const requestedPackage = new URLSearchParams(location.search).get('package');
const service = form.querySelector('#service');
const packageOption = Array.from(service.options).find(
  option => option.value === 'Package: ' + requestedPackage
);
if (packageOption) service.value = packageOption.value;
