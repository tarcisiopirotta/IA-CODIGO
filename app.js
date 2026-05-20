// IA & CÓDIGO - SYSTEM INTERACTIVE LOGIC (app.js)

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  /* ==========================================================================
     1. SYSTEM DUAL THEME (Dark / Light Mode)
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Check user preference in localStorage or default to dark
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  /* ==========================================================================
     2. MOBILE MENU DRAWER
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close menu when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navMenu.classList.remove('open');
      
      // Update active state
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Track scroll position to update active navigation item
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    if (current) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }
  });

  /* ==========================================================================
     3. 3D GLOW COORDINATES & ACCORDION (Principles Section)
     ========================================================================== */
  const conceptCards = document.querySelectorAll('.concept-card');
  
  conceptCards.forEach(card => {
    // Interactive mouse glow effect
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });

    // Accordion toggle on click
    card.addEventListener('click', (e) => {
      // Don't toggle if the user is clicking on already expanded elements or buttons, 
      // but let's toggle when clicking headers or cards in general
      const isButton = e.target.closest('.expand-btn');
      
      // If clicking another card, collapse all other cards first
      conceptCards.forEach(otherCard => {
        if (otherCard !== card && otherCard.classList.contains('expanded')) {
          otherCard.classList.remove('expanded');
        }
      });

      card.classList.toggle('expanded');
    });
  });

  /* ==========================================================================
     4. TABS SWITCHER (AI in Programming Section)
     ========================================================================== */
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetTab = trigger.getAttribute('data-tab');
      
      // Update trigger states
      tabTriggers.forEach(t => t.classList.remove('active'));
      trigger.classList.add('active');
      
      // Update panel states
      tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.getAttribute('id') === `tab-${targetTab}`) {
          panel.classList.add('active');
        }
      });
    });
  });

  /* ==========================================================================
     5. SIMULATED AI COPILOT ENGINE
     ========================================================================== */
  
  // Scenario Data
  const scenarios = {
    api: {
      lang: 'JS',
      steps: [
        'Analizando el prompt del usuario y seleccionando dependencias...',
        'Configurando servidor Express básico y middleware JSON...',
        'Implementando endpoint POST /todos con validación y guardado en memoria...',
        'Generando código final estructurado con buenas prácticas...'
      ],
      code: `const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Base de datos en memoria para tareas
const todos = [];

// Endpoint para crear una tarea
app.post('/api/todos', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'El título es requerido' });
  }
  
  const newTodo = {
    id: todos.length + 1,
    title,
    completed: false,
    createdAt: new Date()
  };
  
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.listen(PORT, () => {
  console.log(\`Servidor activo en http://localhost:\${PORT}\`);
});`,
      explanation: {
        what: 'Crea un servidor Node.js/Express robusto. Define un arreglo en memoria para almacenar tareas e implementa un endpoint POST bajo "/api/todos" que valida que el campo "title" esté presente, generando una respuesta formateada.',
        complexity: 'Complejidad Temporal: O(1) para inserciones en memoria. Complejidad Espacial: O(N) donde N es el número de tareas almacenadas.'
      }
    },
    quicksort: {
      lang: 'PY',
      steps: [
        'Identificando caso base para la recursividad del algoritmo...',
        'Seleccionando el elemento medio como pivote para la partición...',
        'Dividiendo el array mediante comprensiones de listas (menores, iguales, mayores)...',
        'Concatenando resultados ordenados recursivamente...'
      ],
      code: `def quicksort(arr):
    # Caso base: arrays vacíos o con un elemento ya están ordenados
    if len(arr) <= 1:
        return arr
    
    # Seleccionamos el elemento medio como pivote
    pivot = arr[len(arr) // 2]
    
    # Dividimos los elementos según su valor respecto al pivote
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    
    # Ordenamos recursivamente y unimos los arrays
    return quicksort(left) + middle + quicksort(right)

# Ejemplo de uso:
numeros = [3, 6, 8, 10, 1, 2, 1]
print("Ordenado:", quicksort(numeros))`,
      explanation: {
        what: 'Implementa el algoritmo de ordenamiento QuickSort en Python usando una aproximación declarativa y comprensiones de lista muy legibles. Divide el array de entrada recursivamente alrededor de un elemento pivote.',
        complexity: 'Complejidad Temporal: Promedio O(N log N), Peor caso O(N²). Complejidad Espacial: O(N) de memoria auxiliar debido a las nuevas listas creadas.'
      }
    },
    db: {
      lang: 'SQL',
      steps: [
        'Seleccionando columnas de ventas y fecha truncada...',
        'Uniendo la tabla de ventas con clientes mediante INNER JOIN...',
        'Usando una Expresión de Tabla Común (CTE) para la agregación previa...',
        'Aplicando la función de ventana SUM(...) OVER (ORDER BY fecha) para el acumulado diario...'
      ],
      code: `-- Consulta para obtener ventas diarias y su acumulado en el tiempo
WITH ventas_diarias AS (
    SELECT 
        DATE_TRUNC('day', v.fecha_venta) AS fecha,
        COUNT(v.id) AS total_transacciones,
        SUM(v.monto) AS ingresos_diarios
    FROM ventas v
    INNER JOIN clientes c ON v.cliente_id = c.id
    WHERE v.estado = 'COMPLETADO'
    GROUP BY 1
)
SELECT 
    fecha,
    total_transacciones,
    ingresos_diarios,
    -- Función de ventana para el acumulado acumulativo
    SUM(ingresos_diarios) OVER (
        ORDER BY fecha 
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS ingresos_acumulados
FROM ventas_diarias
ORDER BY fecha ASC;`,
      explanation: {
        what: 'Utiliza una Expresión de Tabla Común (CTE) para agregar primero las transacciones e ingresos por día. Luego, emplea una función de ventana analítica de SQL "SUM() OVER" para calcular de manera eficiente el acumulado histórico acumulativo sin necesidad de subconsultas costosas.',
        complexity: 'Complejidad: O(N log N) para ordenar y calcular las ventanas. Altamente optimizado para bases de datos relacionales.'
      }
    }
  };

  const promptBtns = document.querySelectorAll('.prompt-btn');
  const customPromptInput = document.getElementById('custom-prompt-input');
  const sendCustomBtn = document.getElementById('send-custom-btn');
  const startBtn = document.getElementById('start-simulation-btn');
  
  const terminalLang = document.getElementById('terminal-lang');
  const thoughtSteps = document.getElementById('thought-steps');
  const terminalCode = document.getElementById('terminal-code');
  const explanationCard = document.getElementById('explanation-card');
  const expWhat = document.getElementById('exp-what');
  const expComplexity = document.getElementById('exp-complexity');
  const charCounter = document.getElementById('char-counter');
  
  let activeScenario = 'api';
  let isSimulating = false;

  // Scenario Buttons click
  promptBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isSimulating) return;
      promptBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeScenario = btn.getAttribute('data-scenario');
      customPromptInput.value = ''; // Clear custom input
    });
  });

  // Custom Prompt Input trigger
  sendCustomBtn.addEventListener('click', () => {
    if (isSimulating || !customPromptInput.value.trim()) return;
    promptBtns.forEach(b => b.classList.remove('active'));
    activeScenario = 'custom';
    startSimulation();
  });

  customPromptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (isSimulating || !customPromptInput.value.trim()) return;
      promptBtns.forEach(b => b.classList.remove('active'));
      activeScenario = 'custom';
      startSimulation();
    }
  });

  startBtn.addEventListener('click', () => {
    if (isSimulating) return;
    startSimulation();
  });

  // Typewriting logic & Step triggers
  function startSimulation() {
    isSimulating = true;
    startBtn.disabled = true;
    startBtn.style.opacity = '0.5';
    explanationCard.classList.add('disabled');
    
    let scenarioData = scenarios[activeScenario];
    
    // If it's custom, generate dynamic simulation code based on the prompt
    if (activeScenario === 'custom') {
      const promptText = customPromptInput.value.trim();
      scenarioData = {
        lang: 'AI',
        steps: [
          'Analizando tu prompt personalizado en el LLM...',
          'Detectando intención del desarrollador e identificando el paradigma correcto...',
          'Diseñando una plantilla de solución óptima estructurada...',
          'Renderizando código autoejecutable en base a tu entrada...'
        ],
        code: `// [Asistente Inteligente Antigravity]
// Respondiendo a tu prompt: "${promptText}"

function resolverProblema() {
  const prompt = "${promptText}";
  
  console.log("¡Hola! Tu prompt ha sido procesado de manera inteligente.");
  console.log("Requisito: " + prompt);
  
  // Simulación de código optimizado para tu petición
  const resultado = {
    success: true,
    prompt: prompt,
    message: "Solución generada con éxito basándose en tus requerimientos.",
    version: "1.0.0",
    timestamp: new Date().toLocaleTimeString()
  };
  
  return resultado;
}

// Ejecutando módulo inteligente
console.log(resolverProblema());`,
        explanation: {
          what: `Genera dinámicamente un módulo funcional de JavaScript adaptado para simular la resolución de tu requerimiento: "${promptText}".`,
          complexity: 'Complejidad Temporal: O(1) operaciones constantes. Complejidad Espacial: O(1).'
        }
      };
    }

    terminalLang.textContent = scenarioData.lang;
    
    // Reset Terminal screen
    terminalCode.textContent = '';
    charCounter.textContent = '0 chars';
    
    // Initialize Thought Steps
    thoughtSteps.innerHTML = '';
    
    // Animate thought steps one by one
    let stepIndex = 0;
    
    function runNextStep() {
      if (stepIndex < scenarioData.steps.length) {
        // Mark previous as completed
        const prevActive = thoughtSteps.querySelector('.active');
        if (prevActive) {
          prevActive.classList.remove('active');
          prevActive.classList.add('complete');
          const bullet = prevActive.querySelector('.step-bullet');
          if (bullet) bullet.innerHTML = '✓';
        }
        
        // Add new step
        const li = document.createElement('li');
        li.className = 'active';
        li.innerHTML = `<span class="step-bullet">${stepIndex + 1}</span> ${scenarioData.steps[stepIndex]}`;
        thoughtSteps.appendChild(li);
        
        stepIndex++;
        // Speed up the steps to keep it dynamic and fast
        setTimeout(runNextStep, 1000);
      } else {
        // Start typewriting the code
        // Mark the last step as complete
        const lastActive = thoughtSteps.querySelector('.active');
        if (lastActive) {
          lastActive.classList.remove('active');
          lastActive.classList.add('complete');
          const bullet = lastActive.querySelector('.step-bullet');
          if (bullet) bullet.innerHTML = '✓';
        }
        
        typeWriteCode(scenarioData);
      }
    }
    
    runNextStep();
  }

  function typeWriteCode(data) {
    const code = data.code;
    let i = 0;
    const typingSpeed = code.length > 300 ? 5 : 12; // Dynamic typing speed (faster for longer code)
    
    function type() {
      if (i < code.length) {
        // Type characters
        // Slice a chunk of characters if length is huge to keep it flowing fast
        const chunkSize = code.length > 400 ? 3 : 1;
        terminalCode.textContent += code.substr(i, chunkSize);
        i += chunkSize;
        
        charCounter.textContent = `${terminalCode.textContent.length} chars`;
        
        // Auto scroll terminal screen to bottom
        const screen = terminalCode.parentElement;
        screen.scrollTop = screen.scrollHeight;
        
        setTimeout(type, typingSpeed);
      } else {
        // Typing finished!
        isSimulating = false;
        startBtn.disabled = false;
        startBtn.style.opacity = '1';
        
        // Show Explanatory breakdown
        expWhat.textContent = data.explanation.what;
        expComplexity.textContent = data.explanation.complexity;
        explanationCard.classList.remove('disabled');
        
        // Trigger a nice completion animation flash on terminal
        terminalCode.style.animation = 'fadeIn 0.5s ease';
        setTimeout(() => {
          terminalCode.style.animation = '';
        }, 500);
      }
    }
    
    type();
  }

  /* ==========================================================================
     6. CANVAS ABSTRACT NEURAL NETWORK GRAPHICS
     ========================================================================== */
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    
    canvas.width = width;
    canvas.height = height;
    
    const nodes = [];
    const maxNodes = 40;
    const connectionDistance = 110;
    
    const mouse = {
      x: null,
      y: null,
      radius: 120
    };
    
    window.addEventListener('resize', () => {
      if (canvas.offsetWidth !== width || canvas.offsetHeight !== height) {
        width = canvas.offsetWidth;
        height = canvas.offsetHeight;
        canvas.width = width;
        canvas.height = height;
      }
    });

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Node {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2.5 + 1.5;
      }
      
      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        
        // Mouse push/pull logic
        if (mouse.x !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 1.5;
            this.y += (dy / dist) * force * 1.5;
          }
        }
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        // Change color based on theme
        const activeTheme = document.documentElement.getAttribute('data-theme');
        ctx.fillStyle = activeTheme === 'dark' ? 'rgba(139, 92, 246, 0.7)' : 'rgba(99, 102, 241, 0.6)';
        ctx.fill();
      }
    }

    // Populate nodes
    for (let i = 0; i < maxNodes; i++) {
      nodes.push(new Node());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      
      // Draw Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            
            const alpha = (connectionDistance - dist) / connectionDistance * 0.15;
            const activeTheme = document.documentElement.getAttribute('data-theme');
            ctx.strokeStyle = activeTheme === 'dark' ? `rgba(6, 182, 212, ${alpha})` : `rgba(8, 145, 178, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      
      // Draw Nodes
      nodes.forEach(node => {
        node.update();
        node.draw();
      });
      
      requestAnimationFrame(animate);
    }
    
    animate();
  }
});
