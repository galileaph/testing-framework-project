class UserService {

    connect(database) {
        return database.isAvailable();
    }
}

module.exports = UserService;