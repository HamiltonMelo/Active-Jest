function createUser(name, age) {
    return {
        id: Date.now(),
        name,
        age,
        roles: ["user"],
        active: true
    };
}

module.exports = { createUser };