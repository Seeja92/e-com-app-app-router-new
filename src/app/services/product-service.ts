import { ServiceBase } from "./service-base";

export class ProductsService extends ServiceBase{
    static  getProducts=async ()=>{
        var productResponse= await fetch('https://dummyjson.com/products');
  var products= await productResponse.json();
  return products;
  
    }

    static  getProductById=async (id:number)=>{
        var productResp= await fetch('https://dummyjson.com/products/'+id);
  var product=productResp.json();
  return product;
    }

    static getProductBySearchText=async (text:string)=>{
        var productRespText=await fetch('https://dummyjson.com/products?search='+text);
        var productdet=productRespText.json();
        return productdet;
        console.log("productdetail:",productdet)
    }

}