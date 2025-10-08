
const form = document.getElementById('form-validador');

form.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const campoA = document.getElementById('campo-a');
    const campoB = document.getElementById('campo-b');
    const successMessage = document.querySelector('.success-message');
    const errorMessage = document.querySelector('.error-message');

    
    const numeroA = parseFloat(campoA.value);
    const numeroB = parseFloat(campoB.value);

    //
    if (numeroB > numeroA) {
        
        successMessage.innerHTML = `Formulário válido! O número <b>${numeroB}</b> é maior que o número <b>${numeroA}</b>.`;
        successMessage.style.display = 'block';
        errorMessage.style.display = 'none';

        
        campoA.value = '';
        campoB.value = '';

    } else {
        
        errorMessage.innerHTML = `Formulário inválido! O número B (<b>${numeroB}</b>) precisa ser maior que o número A (<b>${numeroA}</b>).`;
        errorMessage.style.display = 'block';
        successMessage.style.display = 'none';
    }
});