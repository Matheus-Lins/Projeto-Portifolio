// Seletor da Seção About (section)
const about = document.querySelector("#about");

// Função para buscar os dados do Perfil do GitHub
async function getAboutGitHub() {
  try {
    const resposta = await fetch('https://api.github.com/users/Matheus-Lins');
    const perfil = await resposta.json();

    about.innerHTML = `
      <figure class="about-image">
        <img src="${perfil.avatar_url}" alt="Foto do perfil - ${perfil.name}">
      </figure>

      <article class="about-content">
        <h2>Sobre mim</h2>

        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Dicta assumenda, quasi sit reiciendis nihil ea id in facilis
          dolorum voluptatem asperiores perferendis obcaecati excepturi,
          quo optio est quis magni.
        </p>

        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Dicta assumenda, quasi sit reiciendis nihil ea id in facilis
          dolorum voluptatem asperiores perferendis obcaecati excepturi,
          quo optio est quis magni.
        </p>

        <div class="about-buttons-data">
          <div class="buttons-container">
            <a href="${perfil.html_url}" target="_blank" class="botao">Ver GitHub</a>
            <a href="https://drive.google.com/file/d/1bMoXAL5-GzCAPTDN9O05JBWAFCgeN98j/view?usp=sharing" target="_blank" class="botao-outline">Currículo</a>
          </div>

          <div class="data-container">
            <div class="data-item">
              <span class="data-number">${perfil.followers}</span>
              <span class="data-label">Seguidores</span>
            </div>

            <div class="data-item">
              <span class="data-number">${perfil.public_repos}</span>
              <span class="data-label">Repositórios</span>
            </div>
          </div>
        </div>
      </article>
    `;

  } catch (error) {
    console.error('Erro ao buscar dados do GitHub:', error);
  }
}

// Executar a função ao carregar o script
getAboutGitHub();