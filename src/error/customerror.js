//Customized common error object
class AppError extends Error {
  constructor(message, statusCode){
    super(message);
    this.statusCode = statusCode
    //Telling that error is thrown explicitly i.e invalid credential or validation etc. and not by server due to internal error
    this.isOperational = true
  };
}

module.exports = {AppError}
