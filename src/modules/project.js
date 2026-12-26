function createProject(name) {
    return {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        name,
        todos: []
    };
}

export default createProject;
