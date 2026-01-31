
window.switchTheme = function() {
  const body = document.body;
  const music = document.getElementById('music');
  
  // Toggle themes
  body.classList.toggle('light-theme');
  body.classList.toggle('dark-theme');
  
  const isDark = body.classList.contains('dark-theme');
  
  // Update Accessibility
  body.setAttribute('aria-label', isDark ? 'O site está utilizando o tema dark' : 'O site está utilizando o tema light');
  
  // Switch Music
  const theme = isDark ? 'inverted-world' : 'normal-world';
  const audioSource = `assets/musics/${theme}.mpeg`;
  
  music.src = audioSource;
  music.play().catch(error => console.log('Audio play failed:', error));
  music.volume = 0.2;
}

window.addEventListener('DOMContentLoaded', () => {
    // Set initial volume
    const music = document.getElementById('music');
    if(music) {
        music.volume = 0.2;
    }

    // Subscribe Button Handler
    const btnSubscribe = document.getElementById('btnSubscribe');
    if(btnSubscribe) {
        btnSubscribe.addEventListener('click', () => {
            const txtName = document.getElementById('txtName');
            const txtEmail = document.getElementById('txtEmail');
            
            if(txtName.value && txtEmail.value) {
                alert(`Obrigado pela inscrição, ${txtName.value}! Bem-vindo ao clube!`);
                // Reset form
                txtName.value = '';
                txtEmail.value = '';
                document.getElementById('txtLevel').value = '';
                document.getElementById('txtCharacter').value = '';
            } else {
                alert('Por favor, preencha pelo menos nome e email.');
            }
        });
    }
});
