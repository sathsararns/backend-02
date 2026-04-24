import Product from "../models/productModel.js";

//create product

export async function createProduct(req, res) {

    if(req.user ==null){
        res.status(401).json({message: "Unauthorized"})
        return
    }

    if(!req.user.admin){
        res.status(403).json({message: "Only admin can create products"})
        return
    }

    try {
        
        const existingProduct = await Product.findOne({name: req.body.name})

        if(existingProduct != null){
            res.status(400).json({message: "Product with the same name already exists"})
            return
        }
        const product = new.Product(req.body)

        await product.save()

        res.json({message: "Product created successfully"})

    } catch (error) {
        res.status(500).json({message: error.message})
        
    }
}
