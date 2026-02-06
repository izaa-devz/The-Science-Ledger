
const posts = [
    {
        id: 1,
        category: 'biology',
        title: 'Análisis de la Comunicación Micelial en Bosques Templados',
        author: 'Dra. Elena Vega',
        role: 'Micóloga Senior',
        date: '6 Feb, 2026',
        tags: ['#Micorrizas', '#RedesFúngicas', '#Ecología'],
        excerpt: 'Nuevos estudios sugieren que las señales eléctricas en redes miceliales comparten patrones matemáticos con el lenguaje humano.',
        views: 1240,
        replies: 42,
        content: `
            <p><strong>Resumen:</strong> La hipótesis de la "World Wood Web" ha sido ampliamente debatida. Presentamos evidencia de picos de potencial eléctrico en <em>Hypholoma fasciculare</em> que demuestran una sintaxis rudimentaria en respuesta a estímulos ambientales.</p>
            
            <h2>Introducción al Problema</h2>
            <p>La transferencia de carbono entre árboles a través de redes de micorrizas es un hecho comprobado. Sin embargo, la velocidad de transmisión de señales de "alerta" (ante plagas o sequía) sugiere un mecanismo activo, no pasivo. ¿Están los hongos "procesando" información?</p>
            
            <h2>Metodología</h2>
            <p>Utilizamos electrodos diferenciales insertados en el micelio de sustrato controlado. Se registraron trenes de espigas de potencial de acción con una amplitud de 0.5 mV y frecuencia variable.</p>
            
            <p class="quote">“Los patrones de disparo observados siguen una distribución de Zipf, característica de los lenguajes complejos.”</p>
            
            <h2>Conclusiones Preliminares</h2>
            <p>No afirmamos que exista "consciencia", pero sí una complejidad computacional biológica que excede los modelos actuales de difusión química pasiva.</p>
        `,
        comments: [
            {
                user: 'Prof. J. Miller',
                time: 'Hace 2 horas',
                text: 'Fascinante correlación con la Ley de Zipf. ¿Han considerado el ruido térmico como factor en las señales de baja amplitud? Sería prudente aislar las variables de temperatura.'
            },
            {
                user: 'Estudiante_Ana',
                time: 'Hace 5 horas',
                text: '¿Podría esto implicar que la deforestación interrumpe no solo el ciclo del carbono, sino una red de información activa? Me gustaría citar esto para mi tesis.'
            }
        ]
    },
    {
        id: 2,
        category: 'physics',
        title: 'Superconductividad a Temperatura Ambiente: ¿Un Error de Medición?',
        author: 'Alejandro K. Torres',
        role: 'Físico Teórico',
        date: '5 Feb, 2026',
        tags: ['#Cuántica', '#Materiales', '#ResistenciaCero'],
        excerpt: 'Revisión crítica del paper LK-99 y sus sucesores. ¿Estamos persiguiendo fantasmas en la estructura cristalina de la apatita de plomo?',
        views: 890,
        replies: 156,
        content: `
            <p><strong>Abstracto:</strong> La búsqueda del santo grial de la física de materia condensada ha llevado a múltiples falsos positivos. Analizamos las curvas de susceptibilidad magnética reportadas recientemente.</p>
            
            <h2>El Fenómeno de Levitación</h2>
            <p>La levitación parcial observada puede explicarse por diamagnetismo fuerte, no necesariamente por el efecto Meissner completo. Es crucial distinguir entre ambos fenómenos mediante pruebas de capacidad calorífica.</p>
            
            <h2>Análisis de Estructura</h2>
            <p>La sustitución de átomos de Cobre en la red cristalina provoca una distorsión que teóricamente podría permitir pares de Cooper, pero la inestabilidad termodinámica es alta.</p>
        `,
        comments: [
            {
                user: 'Lab_Partner_X',
                time: 'Hace 1 día',
                text: 'He intentado replicar la síntesis siguiendo el método de fase de vapor y los resultados son inconsistentes. El material es semiconductor, no superconductor.'
            }
        ]
    },
    {
        id: 3,
        category: 'tech',
        title: 'Optimización de Redes Neuronales mediante Poda Sináptica Dinámica',
        author: 'Sarah Connor',
        role: 'Ingeniera de IA',
        date: '4 Feb, 2026',
        tags: ['#DeepLearning', '#Eficiencia', '#Algoritmos'],
        excerpt: 'Inspirándonos en el cerebro humano adolescente, proponemos un algoritmo que elimina pesos redundantes durante el entrenamiento, no después.',
        views: 2100,
        replies: 89,
        content: `
            <p><strong>Propuesta:</strong> Las LLMs actuales son ineficientes. El cerebro humano consume 20W; GPT-4 consume megavatios. La clave podría estar en la poda (pruning) activa.</p>
            
            <h2>Algoritmo "Sparseness-First"</h2>
            <p>En lugar de entrenar una red densa y luego podarla, forzamos la esparcidad desde la época 0. Esto reduce el coste computacional en un 40% sin pérdida significativa de precisión (p < 0.05).</p>
        `,
        comments: [
            {
                user: 'Dev_Ops_Lead',
                time: 'Hace 3 horas',
                text: 'Interesante enfoque. ¿Cómo afecta esto a la convergencia en las primeras etapas? Las redes esparsas suelen tener problemas de gradiente desvaneciente.'
            }
        ]
    },
    {
        id: 4,
        category: 'chemistry',
        title: 'Catalizadores Enzimáticos en la Degradación de Microplásticos',
        author: 'Equipo Bio-Tech A1',
        role: 'Investigación Estudiantil',
        date: '6 Feb, 2026',
        tags: ['#Polímeros', '#Ecología', '#Enzimas'],
        excerpt: 'Uso de variantes modificadas de PETasa para acelerar la descomposición de plásticos en ambientes marinos simulados.',
        views: 560,
        replies: 23,
        content: `
            <p><strong>Hipótesis:</strong> La evolución dirigida puede incrementar la eficiencia de la enzima PETasa en aguas con alta salinidad y baja temperatura.</p>
            
            <h2>Resultados Experimentales</h2>
            <p>Nuestra variante <em>Fast-PET-2.0</em> mostró una tasa de degradación 3 veces superior a la cepa salvaje en condiciones de 15°C. Esto abre la puerta a soluciones biorremediadoras en océanos reales.</p>
        `,
        comments: []
    }
];

const mainContent = document.getElementById('main-content');
const navLinks = document.querySelectorAll('.nav-list a');

function init() {
    renderFeed('all');
    setupNavigation();
}

function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // UI Update
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            link.parentElement.classList.add('active');

            const category = link.getAttribute('data-category');
            renderFeed(category);
        });
    });
}

function renderFeed(filterCategory) {
    mainContent.innerHTML = '';

    // Fade Out effect could be added here, but direct render is snappier for "News" feel

    const filteredPosts = filterCategory === 'all'
        ? posts
        : posts.filter(p => p.category === filterCategory);

    if (filteredPosts.length === 0) {
        mainContent.innerHTML = '<div class="feed-item"><p>No hay discusiones en esta categoría aún.</p></div>';
        return;
    }

    filteredPosts.forEach(post => {
        const article = document.createElement('article');
        article.className = 'feed-item';
        article.onclick = () => renderPost(post.id);

        const tagsHtml = post.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        article.innerHTML = `
            <div class="post-meta">
                ${post.category} <span style="color:#ccc; margin:0 5px;">|</span> ${post.date}
            </div>
            <h2 class="post-title">${post.title}</h2>
            <p class="post-excerpt">${post.excerpt}</p>
            
            <div class="post-footer">
                <div class="author-info">
                    Por <strong>${post.author}</strong>
                </div>
                <div class="post-stats" style="display:flex; align-items:center;">
                    <button class="vote-btn" onclick="event.stopPropagation(); this.classList.toggle('active')">
                        <i class="bi bi-arrow-up-short" style="font-size:1.2em"></i> ${post.views}
                    </button>
                    ${tagsHtml}
                    <span style="margin-left:15px"><i class="bi bi-chat-left-text"></i> ${post.replies} Respuestas</span>
                </div>
            </div>
        `;

        mainContent.appendChild(article);
    });
}

function renderPost(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let commentsHtml = '';
    post.comments.forEach(c => {
        commentsHtml += `
            <div class="comment">
                <div class="comment-author">${c.user} <span style="font-weight:400; color:#888; font-size:0.8em; margin-left:10px">${c.time}</span></div>
                <p>${c.text}</p>
            </div>
        `;
    });

    const tagsHtml = post.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

    mainContent.innerHTML = `
        <div class="full-post">
            <header class="article-header">
                <span class="article-category">${post.category}</span>
                <h1 class="article-title">${post.title}</h1>
                <div class="article-meta">
                    <strong>${post.author}</strong> - ${post.role}<br>
                    Publicado el ${post.date}
                </div>
            </header>
            
            <div class="article-body">
                ${post.content}
            </div>

            <div class="comments-section">
                <div class="comments-header">Discusión Académica (${post.replies})</div>
                ${commentsHtml}
                <div style="margin-top:2rem; padding:1.5rem; background:#fff; border:1px dashed #ccc; text-align:center; color:#888;">
                    <em>Las respuestas están cerradas para visitantes. <a href="#">Inicia sesión</a> para contribuir.</em>
                </div>
            </div>
            
            <button onclick="renderFeed('all')" style="margin-top:2rem; padding:0.8rem 1.5rem; background:#121212; color:#fff; border:none; cursor:pointer; font-family:var(--font-ui); text-transform:uppercase; font-weight:600;">&larr; Volver a la Portada</button>
        </div>
    `;
}

// Start
init();
