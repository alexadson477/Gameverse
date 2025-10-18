document.addEventListener("DOMContentLoaded", () => {

  const lancamentos = [
    { 
      title:"Assassin’s Creed: Shadows", 
      desc:"Nova aventura no Japão Feudal.", 
      img:"https://images.unsplash.com/photo-1605902711622-cfb43c4437d7?auto=format&fit=crop&w=800", 
      more:`Mergulhe na era dos samurais e shinobis. O jogador controla um assassino que precisa equilibrar furtividade e combate direto.  
- História: explore vilarejos, templos e castelos, conhecendo lendas locais e conspirações políticas.  
- Gameplay: o sistema de combate combina espadas, kunais e habilidades especiais.  
- Dica: use sombras e telhados para evitar confrontos diretos. Interaja com NPCs para desbloquear missões secretas.  
- Curiosidade: existem múltiplos finais dependendo de suas escolhas, e alguns easter eggs remetem aos antigos jogos da série.`
    },
    { 
      title:"GTA VI", 
      desc:"Mapa gigantesco e gráficos absurdos.", 
      img:"https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&fit=crop&w=800", 
      more:`A cidade de Vice City agora é moderna, vibrante e cheia de vida. Explore diferentes bairros, faça missões épicas e descubra segredos escondidos.  
- História: siga a dupla de protagonistas em uma narrativa cheia de crime, humor e reviravoltas.  
- Gameplay: novos veículos, habilidades de parkour e opções de personalização para armas e carros.  
- Dica: use o modo stealth para algumas missões e descubra rotas alternativas para evitar perseguições policiais.  
- Curiosidade: alguns NPCs interagem de forma única dependendo da hora do dia ou clima, criando experiências diferentes em cada jogada.` 
    },
    { 
      title:"Elden Ring DLC", 
      desc:"Shadow of the Erdtree, chefes e segredos.", 
      img:"https://images.unsplash.com/photo-1625187247826-342c8b1b8b3e?auto=format&fit=crop&w=800", 
      more:`Explore novas terras corrompidas pelo poder da Erdtree e enfrente chefes inéditos com padrões únicos.  
- História: expanda o lore do mundo principal, conhecendo antigas linhagens e segredos esquecidos.  
- Gameplay: builds de fé e destreza são recomendadas. Chefes exigem estratégias diferentes, alguns preferindo ataques rápidos, outros paciência e defesa.  
- Dica: preste atenção em runas escondidas e objetos que aumentam força ou resistências.  
- Curiosidade: existe uma área secreta onde o tempo parece congelar, revelando itens raros. Easter eggs fazem referência a Dark Souls.` 
    }
  ];

  const curiosidades = [
    { 
      title:"Primeiro easter egg", 
      desc:"Apareceu em 1980, no jogo Adventure.", 
      img:"https://images.unsplash.com/photo-1572025442646-866d16c84a54?auto=format&fit=crop&w=800", 
      more:`Warren Robinett inseriu seu nome escondido no jogo, criando o primeiro easter egg da história dos videogames.  
- Curiosidade histórica: os jogadores da época não sabiam como acessar o segredo, tornando a descoberta lendária.  
- Impacto: inspirou futuras gerações a esconder itens secretos em jogos.` 
    },
    { 
      title:"MissingNo.", 
      desc:"Bug lendário de Pokémon.", 
      img:"https://images.unsplash.com/photo-1606813909027-441c8e20fca2?auto=format&fit=crop&w=800", 
      more:`Ocorreu por leitura incorreta da memória, criando um Pokémon fantasma.  
- Consequência: pode duplicar itens e alterar gráficos.  
- Curiosidade: virou ícone da cultura gamer, sendo referência em memes, livros e artigos.  
- Dica: evite em cartuchos originais se não quiser corromper o save.` 
    },
    { 
      title:"Mario quase 'Jumpman'", 
      desc:"Nome alterado por causa do dono do depósito.", 
      img:"https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800", 
      more:`Originalmente chamado Jumpman, Mario recebeu o nome em homenagem a Mario Segale, locador do depósito da Nintendo of America.  
- Curiosidade: pequenas alterações no design do personagem foram feitas para se adaptar à época dos 8 bits.  
- Impacto: Mario se tornou um ícone mundial e o rosto da Nintendo.` 
    }
  ];

  const dicas = [
    { 
      title:"Dicas Elden Ring", 
      desc:"Enfrente chefes e monte builds.", 
      img:"https://images.unsplash.com/photo-1605902711622-cfb43c4437d7?auto=format&fit=crop&w=800", 
      more:`- Aprenda padrões de ataque dos chefes antes de atacar.  
- Use escudos leves e combos rápidos.  
- Experimente builds de fé, destreza e magia.  
- Explore o mapa para descobrir armas secretas e itens raros.  
- Curiosidade: certas áreas só podem ser acessadas em horários ou condições especiais do jogo.` 
    },
    { 
      title:"Segredos RDR2", 
      desc:"Missões e locais secretos.", 
      img:"https://images.unsplash.com/photo-1618005198919-d3d4b5a92eee?auto=format&fit=crop&w=800", 
      more:`- Descubra cabanas isoladas com diários antigos.  
- Realize missões opcionais para ganhar recompensas únicas.  
- Curiosidade: NPCs escondem histórias secretas dependendo da sua reputação.  
- Dica: preste atenção ao nascer e pôr do sol; certos eventos só ocorrem em horários específicos.` 
    },
    { 
      title:"Aumentar FPS", 
      desc:"Otimização de PC.", 
      img:"https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&fit=crop&w=800", 
      more:`- Atualize todos os drivers da placa de vídeo.  
- Desative sombras e efeitos gráficos pesados.  
- Feche aplicativos em segundo plano.  
- Use SSD para carregamento mais rápido.  
- Curiosidade: pequenas alterações em configurações gráficas podem aumentar FPS em até 30%.` 
    }
  ];

  function renderCards(id, data){
    const container = document.getElementById(id);
    container.innerHTML = data.map(post=>`
      <div class="card" data-title="${post.title}" data-text="${post.more}">
        <img src="${post.img}" alt="${post.title}">
        <h3>${post.title}</h3>
        <p>${post.desc}</p>
        <button class="read-more">Ler mais</button>
      </div>
    `).join("");
  }

  renderCards("gridLancamentos", lancamentos);
  renderCards("gridCuriosidades", curiosidades);
  renderCards("gridDicas", dicas);

  document.getElementById("year").textContent = new Date().getFullYear();

  // Modal Ler Mais
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const closeModal = document.getElementById("closeModal");

  document.querySelectorAll(".read-more").forEach(button=>{
    button.addEventListener("click", e=>{
      const card = e.target.closest(".card");
      modalTitle.textContent = card.dataset.title;
      modalText.textContent = card.dataset.text;
      modal.classList.add("active");
    });
  });

  closeModal.addEventListener("click", ()=> modal.classList.remove("active"));
  modal.addEventListener("click", e => { if(e.target===modal) modal.classList.remove("active"); });

  // Pesquisa
  const search = document.getElementById("search");
  search.addEventListener("input", () => {
    const term = search.value.toLowerCase();
    document.querySelectorAll(".card").forEach(card=>{
      const title = card.querySelector("h3").textContent.toLowerCase();
      card.style.display = title.includes(term)?"block":"none";
    });
  });

  // Fundo neon interativo
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];
  const PARTICLE_COUNT = 120;
  const MAX_DIST = 150;

  for(let i=0;i<PARTICLE_COUNT;i++){
    particles.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height,
      r: Math.random()*2+1,
      dx: (Math.random()-0.5)*1.5,
      dy: (Math.random()-0.5)*1.5
    });
  }

  function animate(){
    ctx.fillStyle = "#0b0b0f";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    particles.forEach((p,i)=>{
      p.x += p.dx;
      p.y += p.dy;
      if(p.x<0||p.x>canvas.width) p.dx*=-1;
      if(p.y<0||p.y>canvas.height) p.dy*=-1;

      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = "#8b5cf6";
      ctx.fill();

      // Linhas entre partículas próximas
      for(let j=i+1;j<particles.length;j++){
        const p2 = particles[j];
        const dist = Math.hypot(p.x-p2.x, p.y-p2.y);
        if(dist<MAX_DIST){
          ctx.beginPath();
          ctx.strokeStyle = `rgba(139,92,246,${1-dist/MAX_DIST})`;
          ctx.moveTo(p.x,p.y);
          ctx.lineTo(p2.x,p2.y);
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("resize", ()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

});
