using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using WebApiDay3.Models;
using WebApiDay3.Models.EF;

namespace WebApiDay3
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            builder.Services.AddSwaggerGen();

            builder.Services.AddCors(setup => {

                setup.AddPolicy("policy1", policy => {
                    policy.WithOrigins("http://localhost:4200","http://localhost:3000");

                    policy.WithMethods("GET", "PUT", "POST", "DELETE");
                    policy.AllowAnyHeader();
                });
            });


           builder.Services.AddDbContext<ProductDbContext>(c=>c.UseSqlServer(builder.Configuration.GetConnectionString("Cstr")));
            
            //one repository object per requester
            //builder.Services.AddSingleton<ProductStore>();

            
            builder.Services.AddTransient<IStore<Product1>, Repository>();

            //For every request a new Repository object will be created
            //builder.Services.AddScoped<IStore<Product>, Repository>();

            //Only one Repository object will be created for all to use
            //builder.Services.AddSingleton<IStore<Product>, Repository>();


            builder.Services.Configure<ApiBehaviorOptions>(options =>
            {
                options.SuppressModelStateInvalidFilter = true;
            });
            var app = builder.Build();

          //  app.UseMiddleware<ErrorHandlerMiddleware>();

            app.UseSwagger();
            app.UseSwaggerUI();

            // Configure the HTTP request pipeline.

            app.UseHttpsRedirection();

            app.UseAuthorization();

            app.UseCors("policy1");

            app.MapControllers();
            ApplyMigration();
            app.Run();




            void ApplyMigration()
            {
                using (var scope = app.Services.CreateScope())
                {
                    var _db = scope.ServiceProvider.GetRequiredService<ProductDbContext>();

                    if (_db.Database.GetPendingMigrations().Count() > 0)
                    {
                        _db.Database.Migrate();
                    }
                }
            }
        }
    }
}
