class BaseController {
    wrap(method) {
        return function(req, res, next) {
            Promise.resolve()
                .then(() => method(req, res))
                .catch(next);
        }
    }
}

module.exports = BaseController;