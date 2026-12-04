using Carter;
using InstituteMigSystem.Api.MiddleWare.ResultResponseMiddleWare;

namespace CodzSkillLabs.API.MiddleWare
{
    public static class RequestPipeLine
    {
        public static WebApplication UseCustomMiddleWare(this WebApplication app)
        {

            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.MapCarter();

            app.UseCors("AllowFrontend");

            app.UseHttpsRedirection();

            app.UseRateLimiter();

            app.UseStaticFiles();

            app.UseAuthentication();

            app.UseAuthorization();

            app.MapControllers();

            app.UseExceptionHandler();

            app.UseResultResponseMiddleware();

            app.Run();

            return app;
        }
    }
}
