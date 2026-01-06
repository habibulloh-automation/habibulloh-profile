const linksData = [
    {
        title: "Instagram",
        url: "https://instagram.com/haaahabib",
        icon: "instagram",
        description: "Follow untuk update harian"
    },
    {
        title: "LinkedIn",
        url: "https://linkedin.com/in/mhabibulloh",
        icon: "linkedin",
        description: "Explore pengalaman dan project saya"
    },
    {
        title: "Automation",
        url: "https://linkedin.com/in/mhabibulloh",
        icon: "Workflow",
        description: "Coba Automation yang saya buat"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('links-container');
    
    linksData.forEach((link, index) => {
        const linkElement = document.createElement('a');
        linkElement.href = link.url;
        linkElement.target = "_blank";
        linkElement.className = "card-link group animate-fade-right";
        linkElement.style.animationDelay = `${0.4 + (index * 0.1)}s`;
        
        linkElement.innerHTML = `
            <div class="flex items-center gap-4">
                <div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <i data-lucide="${link.icon}" class="w-6 h-6 text-white"></i>
                </div>
                <div class="flex-1 text-left">
                    <h3 class="text-white font-medium">
                        ${link.title}
                    </h3>
                    ${link.description ? `<p class="text-white/70 text-sm mt-0.5">${link.description}</p>` : ''}
                </div>
                <i data-lucide="chevron-right" class="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all"></i>
            </div>
        `;
        
        container.appendChild(linkElement);
    });

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const profileImg = document.querySelector('img[alt="Profile"]');
    const ERROR_IMG_SRC = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

    if (profileImg) {
        profileImg.addEventListener('error', function() {
            const wrapper = document.createElement('div');
            wrapper.className = 'flex items-center justify-center w-full h-full bg-gray-100';
            
            const errorIcon = document.createElement('img');
            errorIcon.src = ERROR_IMG_SRC;
            errorIcon.alt = 'Error loading image';
            errorIcon.style.width = '40px';
            errorIcon.style.height = '40px';
            errorIcon.style.opacity = '0.5';

            wrapper.appendChild(errorIcon);

            if (this.parentNode) {
                this.parentNode.replaceChild(wrapper, this);
            }
        });
    }
});