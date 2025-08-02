const form = document.getElementById('form-evaluacion');
const metodoSelect = document.getElementById('metodo');
const plieguesContainer = document.getElementById('pliegues-container');
const resultadosDiv = document.getElementById('resultados');

const pliegues4 = ['Tríceps', 'Suprailiaco', 'Abdominal', 'Muslo'];
const pliegues7 = ['Tríceps', 'Suprailiaco', 'Abdominal', 'Muslo', 'Subescapular', 'Bíceps', 'Pantorrilla'];

metodoSelect.addEventListener('change', () => {
  const seleccion = metodoSelect.value;
  plieguesContainer.innerHTML = '';
  const lista = seleccion === '4' ? pliegues4 : pliegues7;

  lista.forEach(pliegue => {
    const label = document.createElement('label');
    label.textContent = `${pliegue} (mm):`;
    const input = document.createElement('input');
    input.type = 'number';
    input.name = pliegue.toLowerCase();
    input.required = true;
    input.step = '0.1';
    plieguesContainer.appendChild(label);
    plieguesContainer.appendChild(input);
  });
});

form.addEventListener('submit', e => {
  e.preventDefault();

  const sexo = document.getElementById('sexo').value;
  const edad = parseInt(document.getElementById('edad').value);
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const metodo = metodoSelect.value;

  const inputs = plieguesContainer.querySelectorAll('input');
  let suma = 0;
  inputs.forEach(input => {
    suma += parseFloat(input.value);
  });

  let porcentajeGrasa = 0;

  if (metodo === '4') {
    porcentajeGrasa = sexo === 'hombre'
      ? 0.29288 * suma - 0.0005 * Math.pow(suma, 2) + 0.15845 * edad - 5.76377
      : 0.29669 * suma - 0.00043 * Math.pow(suma, 2) + 0.02963 * edad + 1.4072;
  } else {
    porcentajeGrasa = sexo === 'hombre'
      ? 0.097 * suma + 3.64
      : 0.105 * suma + 4.12;
  }

  const grasaKg = (porcentajeGrasa / 100) * peso;
  const grasaIdeal = sexo === 'hombre' ? 0.15 * peso : 0.22 * peso;
  const grasaExceso = grasaKg - grasaIdeal;

  let tipoCuerpo = '';
  const imc = peso / Math.pow(altura / 100, 2);
  if (imc < 18.5) tipoCuerpo = 'Ectomorfo';
  else if (imc < 25) tipoCuerpo = 'Mesomorfo';
  else tipoCuerpo = 'Endomorfo';

  resultadosDiv.innerHTML = `
    <h2>Resultados:</h2>
    <p><strong>% Grasa:</strong> ${porcentajeGrasa.toFixed(2)}%</p>
    <p><strong>Grasa corporal (kg):</strong> ${grasaKg.toFixed(2)} kg</p>
    <p><strong>Grasa a perder:</strong> ${grasaExceso > 0 ? grasaExceso.toFixed(2) + ' kg' : 'Dentro del rango saludable'}</p>
    <p><strong>Tipo de cuerpo:</strong> ${tipoCuerpo}</p>
  `;
});
