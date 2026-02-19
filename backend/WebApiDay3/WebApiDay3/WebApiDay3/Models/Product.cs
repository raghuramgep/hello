using System.ComponentModel.DataAnnotations;
using WebApiDay3.Models.EF;

namespace WebApiDay3.Models
{
    public class Product
    {
        [Required]
        public int Id { get; set; }

        [Required]
        [StringLength(10, MinimumLength = 4)]
        public string Name { get; set; }

        [Required]
        [Range(300, 1000)]
        public int Price { get; set; }
    }
    //Repository Pattern
    public interface IStore<T>
    {
        List<T> GetAll();
        T GetOne(int id);
        void Add(T item);
        Task<bool> Update(T item);
        Task<bool> Delete(int id);

    }

    public class Repository:IStore<Product1>
    {
        ProductDbContext context;
        public Repository(ProductDbContext _context)
        {
            //Store=new ProductStore();
            context = _context;
        }
        public List<Product1> GetAll()
        {
            return context.Products.ToList();
        }

        public async Task<bool> Delete(int id)
        {
            var product = context.Products.SingleOrDefault(p => p.ProductId == id);
            if (product != null)
            {
                context.Products.Remove(product);
                await context.SaveChangesAsync();
                return true;
            }
            else
            {
                return false;
            }
        }
        public Product1 GetOne(int id)
        {
            var product=context.Products.SingleOrDefault(x => x.ProductId == id);
            return product;
        }
        public void Add(Product1 item)
        {
            context.Products.Add(item);
            context.SaveChanges();
        }

        public async Task<bool> Update(Product1 item) 
        {
            Product1? p=context.Products.SingleOrDefault(y => y.ProductId == item.ProductId);
            if (p != null)
            {
                p.Price = item.Price;
                p.ProductName = item.ProductName;
                
                await context.SaveChangesAsync();
                return true;
            }
            else
                return false;
        }
    }

    public class ProductStore
    {
        public List<Product> Products { get; set; }
        public ProductStore()
        {
            Products = new List<Product>()
            {
                new Product(){Id=20,Name="AngularBook",Price=500},
                new Product(){ Id=21,Name="Notebook", Price=340},
                new Product(){ Id=22,Name="C#Book", Price=540},
                new Product(){ Id=23,Name="NodeJsBook", Price=650}

            };
        }
    }
}
