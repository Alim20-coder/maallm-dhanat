window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.custom-navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});
// Navbar Logic End/////////////////////////////////////

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.custom-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * index);
    });
});
// HERO,SECOND LOGIC////////////////////////////////////////////////////

const counters = document.querySelectorAll('.counter');
const speed = 200;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 50);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

let observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        startCounters();
        observer.disconnect(); // 
    }
}, { threshold: 0.5 });
observer.observe(document.querySelector('.about-me')); 

// Counters Logic End/////////////////////////////////////////////
const projects = [
    { id: 1, category: 'painting', img: './Style/Photos/1.jpeg' },
    { id: 2, category: 'design', img: './Style/Photos/2.jpeg' },
    { id: 3, category: 'painting', img: './Style/Photos/3.jpeg' },
    { id: 4, category: 'design', img: './Style/Photos/4.jpeg' },
    { id: 5, category: 'painting', img: './Style/Photos/5.jpeg' },
    { id: 6, category: 'design', img: './Style/Photos/6.jpeg' },
    { id: 7, category: 'painting', img: './Style/Photos/7.jpeg' },
    { id: 8, category: 'design', img: './Style/Photos/8.jpeg' },
    { id: 9, category: 'painting', img: './Style/Photos/9.jpeg' },
    { id: 10, category: 'design', img: './Style/Photos/10.jpeg' },
    { id: 11, category: 'painting', img: './Style/Photos/11.jpeg' },
    { id: 12, category: 'design', img: './Style/Photos/12.jpeg' },
    { id: 13, category: 'painting', img: './Style/Photos/13.jpeg' },
    { id: 14, category: 'painting', img: './Style/Photos/15.jpeg' },
    { id: 15, category: 'design', img: './Style/Photos/16.jpeg' },
];

const grid = document.getElementById('portfolio-grid');

function displayProjects(data) {
    grid.innerHTML = data.map(project => `
        <div class="col-md-4 col-sm-6 project-card" data-category="${project.category}">
            <div class="portfolio-item">
                <img src="${project.img}" alt="Work" class="img-fluid">
                <div class="overlay">
                    <div class="brush-icon">
                        <i class="fas fa-paint-brush"></i>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function filterSelection(cat) {
    if (cat === 'all') {
        displayProjects(projects);
    } else {
        const filtered = projects.filter(p => p.category === cat);
        displayProjects(filtered);
    }
}

displayProjects(projects);
// Three Logic End/////////////////////////////////////////////