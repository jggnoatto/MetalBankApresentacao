// --- SCRIPT DOS STORIES 
const allStories = document.querySelectorAll('.story');
const storyViewer = document.getElementById('story-viewer');
const closeStoryBtn = document.getElementById('close-story-btn');
const progressContainer = document.getElementById('progress-container');
const storyImage = storyViewer.querySelector('.story-image');
const storyAvatarImg = storyViewer.querySelector('.avatar img');
const storyUsername = storyViewer.querySelector('.username');
const navPrev = document.getElementById('story-nav-prev');
const navNext = document.getElementById('story-nav-next');
const body = document.body;
const StoryButton = document.getElementById('story-btn-youtube'); // NOVO: Seleciona o botão


let currentUserStories = [];
let currentStoryIndex = 0;
let storyTimeout;

// Função para exibir o story atual
function displayCurrentStory() {
    clearTimeout(storyTimeout); // Limpa o timer anterior
    // Controla a visibilidade dos botões
    navPrev.style.display = currentStoryIndex > 0 ? 'flex' : 'none';
    navNext.style.display = currentStoryIndex < currentUserStories.length - 1 ? 'flex' : 'none';

    // Atualiza a imagem principal do story
    storyImage.src = currentUserStories[currentStoryIndex];

    const segments = progressContainer.querySelectorAll('.progress-segment');

    // Resetar o estado de TODAS as barras
    segments.forEach((segment, index) => {
        const filler = segment.querySelector('.progress-filler');
        segment.classList.remove('active', 'viewed');

        if (index < currentStoryIndex) {
            // Se o story já foi visto, a barra fica 100% cheia, sem animação
            segment.classList.add('viewed');
            filler.style.transition = 'none';
            filler.style.width = '100%';
        } else {
            // Se for o atual ou futuro, a barra é forçada a começar em 0%
            filler.style.transition = 'none';
            filler.style.width = '0%';
        }
    });

    // Pequeno timeout para garantir que o navegador processe o 'reset' antes de animar
    setTimeout(() => {
        const activeSegment = segments[currentStoryIndex];
        if (activeSegment) {
            const activeFiller = activeSegment.querySelector('.progress-filler');

            activeSegment.classList.add('active');
            // Reativa a transição e define a largura final para iniciar a animação
            activeFiller.style.transition = 'width 5s linear';
            activeFiller.style.width = '100%';
        }
    }, 10); // Delay mínimo é suficiente para o navegador processar as mudanças

    if (StoryButton) {
        const StoryIndex = 1; // O índice do segundo story (0, 1, 2...)

        if (currentStoryIndex === StoryIndex) {
            StoryButton.style.display = 'flex'; // Mostra o botão
        } else {
            StoryButton.style.display = 'none'; // Esconde o botão
        }
    }
    // Define um timer para avançar para o próximo story
    storyTimeout = setTimeout(nextStory, 5000);
}
// Função para ir para o próximo story
function nextStory() {
    if (currentStoryIndex < currentUserStories.length - 1) {
        currentStoryIndex++;
        displayCurrentStory();
    } else {
        closeStory(); // Fecha se for o último
    }
}

// Função para voltar para o story anterior
function prevStory() {
    if (currentStoryIndex > 0) {
        currentStoryIndex--;
        displayCurrentStory();
    }
}

// Função para abrir o story viewer
function openStory(storyElement) {
    // Pega as imagens do atributo data-stories, se não houver, usa um array vazio
    const storiesAttr = storyElement.dataset.stories || '';
    currentUserStories = storiesAttr.split(',').filter(Boolean); // Filtra strings vazias

    // Se não houver stories, não faz nada
    if (currentUserStories.length === 0) return;

    currentStoryIndex = 0; // Começa pelo primeiro

    // Atualiza avatar e nome de usuário
    storyAvatarImg.src = storyElement.querySelector('.story-avatar-inner img').src;
    storyUsername.textContent = storyElement.querySelector('.story-username').textContent;

    // Cria as barras de progresso dinamicamente
    progressContainer.innerHTML = ''; // Limpa barras antigas
    currentUserStories.forEach(() => {
        const segment = document.createElement('div');
        segment.classList.add('progress-segment');
        segment.innerHTML = '<div class="progress-filler"></div>';
        progressContainer.appendChild(segment);
    });

    // Mostra o primeiro story e o viewer
    displayCurrentStory();
    storyViewer.classList.add('active');
    body.classList.add('story-active');
}

function closeStory() {
    clearTimeout(storyTimeout);
    storyViewer.classList.remove('active');
    body.classList.remove('story-active');
}

// Adiciona eventos de clique
allStories.forEach(story => {
    story.addEventListener('click', () => openStory(story));
});

closeStoryBtn.addEventListener('click', closeStory);
navNext.addEventListener('click', nextStory);
navPrev.addEventListener('click', prevStory);

// ----- Carousel -----
const carousel = document.querySelector('.post-image-carousel');
if (carousel) {
    const wrapper = carousel.querySelector('.carousel-wrapper');
    const images = carousel.querySelectorAll('.carousel-wrapper img');
    const btnPrev = carousel.querySelector('.carousel-btn.prev');
    const btnNext = carousel.querySelector('.carousel-btn.next');
    const paginationContainer = carousel.querySelector('.carousel-pagination');
    const totalImages = images.length;
    let currentIndex = 0;

    if (totalImages > 1) {
        for (let i = 0; i < totalImages; i++) {
            const dot = document.createElement('div');
            dot.classList.add('pagination-dot');
            paginationContainer.appendChild(dot);
        }
        const dots = paginationContainer.querySelectorAll('.pagination-dot');

        function updateCarousel() {
            wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            btnPrev.classList.toggle('visible', currentIndex > 0);
            btnNext.classList.toggle('visible', currentIndex < totalImages - 1);
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        btnNext.addEventListener('click', () => {
            if (currentIndex < totalImages - 1) {
                currentIndex++;
                updateCarousel();
            }
        });

        btnPrev.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        updateCarousel();
    }
}
