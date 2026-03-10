function wait(value) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value);
        }, 100);
    });
}

module.exports = { wait };