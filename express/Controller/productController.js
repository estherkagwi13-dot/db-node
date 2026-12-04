import database from '../Db/database.js'
const products=database.products
let nextId=Math.max(...products.map((p)=>p.id))+1

//get all products
export const getAllProducts=(req,res)=>{
    return res.json(products)
}

//get 1 product
export const getProduct=(req,res)=>{
    const id=req.params.id
    const product=products.find((p)=>p.id===Number(id))
    if(!product){
        return res.status(404).json({error:'Product Not found!'})
    }
    return res.json(product)
}

//filter by category
export const getProductByCategory=(req,res)=>{
    const category=req.params.category
    const productByCategory=products.filter((p)=>p.category===category)
    if(!productByCategory){
        return  res.status(404).json({error:'No product in this category!'})
    }
    return res.json(productByCategory)
}
//add product
export const addProduct=(req,res)=>{
    const{product_name,description,price,category,seller_id,stock}=req.body
    if(!product_name||!description||!price||!category||!seller_id||!stock){
        return res.status(404).json({error:'All fileld are required forr new product registration!'})
    }
    const newProduct={
        id:nextId++,
        product_name,
        description,
        price,
        category,
        seller_id,
        stock
    }
    products.push(newProduct)
    return res.status(201).json({
        message:'New product added successfully!',
        products
    })
}




//update product

//delete product