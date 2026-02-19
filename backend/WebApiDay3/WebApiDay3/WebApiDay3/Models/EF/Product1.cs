

using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WebApiDay3.Models.EF
{
    //[Table("product1")]    // name for sql server table
    public class Product1
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int ProductId { get; set; }

        [Column(TypeName ="varchar(20)")]
        public string ProductName { get; set; }
        
        public int Price { get; set; }

       // public int Token { get; set; }
    }

    public class ProductDbContext:DbContext
    {
        public DbSet<Product1> Products { get; set; }

        public ProductDbContext(DbContextOptions<ProductDbContext> options):base(options)
        {
        }
    }
}
