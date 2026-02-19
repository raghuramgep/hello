using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Net;
using WebApiDay3.Models;
using WebApiDay3.Models.EF;

namespace WebApiDay3.Controllers
{
   // [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        IStore<Product1> store;
        public ProductController(IStore<Product1> _store)
        {
            store = _store;
        }

        [HttpGet]
        [Route("getAll")]
        public IActionResult GetAllProducts()
        {

           //throw new DivideByZeroException();
            DTO dto = new DTO();
            var products = store.GetAll();
            if (products == null)
            {
                dto.Sucecss = false;
                dto.Message = "No Product Available";
            }
            else
            {
                dto.Sucecss = true;
                dto.Data = products;
                dto.Message = "Products are availabe";
            }
            return Ok(dto);
        }

        [HttpGet]
        [Route("product/{id}")]
        public IActionResult GetOne(int id)
        {
            var product = store.GetOne(id);
            if (product == null)
            {
                return NotFound();
            }
            else
            {
                return Ok(product);
            }
        }

        [HttpPost]
        [Route("add")]
        public IActionResult Add(Product product)
        {
            DTO dto=new DTO();
            if (ModelState.IsValid) 
            {
                var obj=new Product1() { ProductId=product.Id, ProductName=product.Name,Price=product.Price};
                store.Add(obj);
                dto.Sucecss = true;
                dto.Message = "Added";
                return Ok(dto);
            }
            else
            {
                var errors=ModelState.Values.SelectMany(c=>c.Errors).Select(c=>c.ErrorMessage);
                
                return BadRequest(errors);
            }
        }

        [HttpDelete]
        [Route("delete/{id}")]
        public async Task<IActionResult> Delete(int id) 
        { 
            bool result=await store.Delete(id);
            if(result==true) return Ok();
            return NotFound();
        }
        [HttpPut]
        [Route("update")]
        public async Task<IActionResult> Update(Product product) 
        {
            var prod = new Product1() { ProductId = product.Id, ProductName = product.Name, Price = product.Price };
                bool result=await store.Update(prod);
            if (result == true)
                return Content("Record Updated");
            else
                return NotFound();
        }
    }
}
