using Microsoft.AspNetCore.Mvc;
using WebApiDay3.Models.EF;

namespace WebApiDay3.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class WeatherForecastController : ControllerBase
    {
        private static readonly string[] Summaries = new[]
        {
            "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
        };

        private readonly ILogger<WeatherForecastController> _logger;
        IConfiguration _config;
        public WeatherForecastController(IConfiguration config,ILogger<WeatherForecastController> logger)
        {
            _logger = logger;
            _config = config;
        }

        [HttpGet]
        [Route("forecast")]
        public IEnumerable<WeatherForecast> Get()
        {


            return Enumerable.Range(1, 5).Select(index => new WeatherForecast
            {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            })
            .ToArray();
        }

        [HttpGet]
        [Route("env")]
        public IActionResult GetEnv()
        {
            return Ok(_config["CONNECTIONSTRING"]);
        }
    }
}
