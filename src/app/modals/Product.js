import mongoose, { Schema, model, models } from 'mongoose';

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    price: {
        type: Number,
        required: true,
    },
    category: [
        {
            name: { type: String },
        }
    ],
    stock: {
        type: Number,
        default: 0,
    },
    images: [
        {
            url: { type: String },
            alt: { type: String }
        }
    ],
    sku: {
        type: String,
        unique: true,
        required: true,
    },
    variable: {
        type: Boolean,
        default: false,
    },
    variants: [
        {
            name: { type: String },
            values: [
                {
                    value: { type: String },
                }
            ]
        }
    ],
    relatedVariants: [
        {
            id: {
                type: Schema.Types.ObjectId,
            }
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

const Product = models.Product || model('Product', productSchema);

export default Product;
