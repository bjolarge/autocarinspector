import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';


@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
private logger = new Logger('Exceptions');


catch(exception: unknown, host: ArgumentsHost) {
const ctx = host.switchToHttp();
const response = ctx.getResponse();
const request = ctx.getRequest();


let status = HttpStatus.INTERNAL_SERVER_ERROR;
let message = 'Internal server error';


if (exception instanceof HttpException) {
status = exception.getStatus();
const res = exception.getResponse();
message = typeof res === 'string' ? res : (res as any).message || message;
}


this.logger.error(JSON.stringify({ status, message }));


response.status(status).json({
statusCode: status,
timestamp: new Date().toISOString(),
path: request.url,
message,
});
}
}