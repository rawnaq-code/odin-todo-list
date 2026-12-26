const STORAGE_KEY = "daylist-projects";

function saveProjects(projects) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

function loadProjects() {
    const savedProjects = localStorage.getItem(STORAGE_KEY);

    if (!savedProjects) {
        return [];
    }

    try {
        const projects = JSON.parse(savedProjects);

        if (!Array.isArray(projects)) {
            return [];
        }

        return projects;
    } catch (error) {
        return [];
    }
}

export { saveProjects, loadProjects };
