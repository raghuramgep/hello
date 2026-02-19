namespace WebApiDay3
{
    public class ErrorHandlerMiddleware
    {
        RequestDelegate next;
        public ErrorHandlerMiddleware(RequestDelegate _next) 
        {
            next = _next;
        }

        public async Task Invoke(HttpContext context)
        {
            try
            {
                await next(context);
            }
            catch (Exception ex) 
            {
                File.AppendAllText("d:\\errorlog.txt",ex.Message);
            }
        }
    }
}
