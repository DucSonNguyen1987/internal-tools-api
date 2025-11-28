function errorHandler(err, req, res, next){
    console.log(err.stack);

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Interval Server Error';

    res.status(statusCode).json({
        success: false,
        message
    });
}

module.exports = errorHandler;
