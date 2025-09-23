// Projects array (unchanged from your original code)
const projects = [
    {
        id: 1,
        title: "Bird Assault",
        category: "Games",
        image: "Images/IMG_BirdAssault.jpg",
        video: "Videos/VID_BirdAssault.mp4",
        description: "",
        date: "29/12/2023",
        link: "Projects/BirdAssault.html"
    },
    {
        id: 2,
        title: "Seaside diorama",
        category: "Art",
        image: "Images/IMG_Diorama.jpg",
        video: "Videos/VID_Diorama.mp4",
        description: "This scene is set in norway where tv signal is scarce..",
        date: "9/01/2024",
        link: "Projects/Diorama.html"
    },
    {
        id: 3,
        title: "RoBuddy: Plugger",
        category: "Art",
        image: "Images/IMG_Robuddy.png",
        video: "Videos/VID_Robuddy.mp4",
        description: "He is a walking cable extender!",
        date: "08/12/2024",
        link: "Projects/Robuddy.html"
    },
    {
        id: 4,
        title: "The Monopolist",
        category: "Art",
        image: "Images/IMG_Kart.png",
        video: "Videos/VID_Kart.mp4",
        description: "",
        date: "16/01/2025",
        link: "Projects/TheMonopolist.html"
    },
    {
        id: 5,
        title: "Two Left Jams",
        category: "Games",
        image: "Images/IMG_TwoLeftJams.jpg",
        video: "Videos/VID_TwoLeftJams.mp4",
        description: "This game was made by me and 4 friends for a game jam organised by DAE. It won us the first place out of over 20 other teams.",
        date: "03/04/2025",
        link: "Projects/TwoLeftJams.html"
    },
    {
        id: 6,
        title: "Windmill Scene",
        category: "Art",
        image: "Images/IMG_Windmill.png",
        video: "Videos/VID_Windmill.mp4",
        description: "This game was made by me and 4 friends for a game jam organised by DAE. It won us the first place out of over 20 other teams.",
        date: "06/05/2025",
        link: "Projects/Windmill.html"
    },
    {
        id: 7,
        title: "Animation Not Found",
        category: "Games",
        image: "Images/IMG_AnimationNotFound.jpg",
        video: "Videos/VID_AnimationNotFound.mp4",
        description: "My entry for the GMTK Game Jam 2025. It was made by just me in 4 days and managed to get #39 on creativity out of 10.000 other submissions",
        date: "03/08/2025",
        link: "Projects/AnimationNotFound.html"
    },
];

// Function to create project cards - Updated to include video
function createProjectCard(project) {
    return `
        <div class="project-card" data-category="${project.category.toLowerCase()}">
            <div class="media-container">
                <img src="${project.image}" alt="${project.title}" class="project-image">
                <video src="${project.video}" muted loop class="project-video"></video>
            </div>
            <div class="project-content">
                <span class="project-category">${project.category}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <p class="project-date">${project.date}</p>
            </div>
        </div>
    `;
}

        //<div class="project-card" data-category="${project.category.toLowerCase()}">
        //    <a href="${project.link}" class="project-link">
        //        <div class="media-container">
        //            <img src="${project.image}" alt="${project.title}" class="project-image">
        //            <video src="${project.video}" muted loop class="project-video"></video>
        //        </div>
        //        <div class="project-content">
        //            <span class="project-category">${project.category}</span>
        //            <h3 class="project-title">${project.title}</h3>
        //            <p class="project-description">${project.description}</p>
        //            <p class="project-date">${project.date}</p>
        //        </div>
        //    </a>
        //</div>

// Function to load all projects
function loadProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';

    // Sort projects by id in descending order
    const sortedProjects = [...projects].sort((a, b) => b.id - a.id);

    sortedProjects.forEach(project => {
        projectsGrid.innerHTML += createProjectCard(project);
    });
    
    // Add event listeners for video hover effects after creating cards
    setupVideoHoverEffects();
}

// Add this new function to handle video hover effects
function setupVideoHoverEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const video = card.querySelector('.project-video');
        
        card.addEventListener('mouseenter', () => {
            if (video) {
                video.currentTime = 0; // Reset to beginning
                video.play();
                video.classList.add('show');
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (video) {
                video.pause();
                video.classList.remove('show');
            }
        });
    });
}

// Function to filter projects
function filterProjects(category) {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('fade-out');
            card.classList.add('fade-in');
            setTimeout(() => {
                card.style.display = 'block';
            }, 300);
        } else {
            card.classList.remove('fade-in');
            card.classList.add('fade-out');
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// Add event listeners to filter buttons
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter projects based on category
            const category = button.getAttribute('data-filter');
            filterProjects(category);
        });
    });
}

// Function to add a new project (can be called from anywhere)
function addProject(project) {
    // Add project to the array
    projects.push(project);

    // Reload projects to ensure the new project appears at the top
    loadProjects();

    // Reapply the current filter
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    filterProjects(activeFilter);
}

// Header shrink effect on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.height = '80px';
        header.style.padding = '15px 40px';
    } else {
        header.style.height = '100px';
        header.style.padding = '20px 40px';
    }
});

// Initialize the portfolio when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    setupFilters();
});