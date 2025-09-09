import mongoose, { Schema, model, models } from 'mongoose';

const productVariantsSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    stock: {
        type: Number,
        default: 0,
    },
    price: {
        type: Number,
        default: 0,
    },
    sku: {
        type: String,
        unique: true,
        required: true,
    },
    parentProduct: { type: Schema.Types.ObjectId, ref: 'Product' },
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

const ProductVariants = models.ProductVariants || model('ProductVariants', productVariantsSchema);

export default ProductVariants;
