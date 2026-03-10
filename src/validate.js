function validateUser(user) {
    return (
        typeof user.id === "number" &&
        typeof user.name === "string" &&
        typeof user.age === "number" &&
        Array.isArray(user.roles) &&
        typeof user.active === "boolean"
    );
}

module.exports = { validateUser };