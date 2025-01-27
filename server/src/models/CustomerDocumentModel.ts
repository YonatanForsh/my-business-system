import mongoose, { ObjectId, Schema } from "mongoose"

export interface ICustomerDocument extends Document {
    user: ObjectId
    type: string
    number: number
    customer: ObjectId
    sum: number
    date: Date
    documentStatus: string
    orderStatus: string
    productList: {
        product: ObjectId
        count: number
        isReady: boolean | number
    } []
    note: string
}

const customerDocumentSchema = new Schema<ICustomerDocument>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    type: {
        type: String,
        required: true
    },
    number: {
        type: Number,
        required: true
    },
    customer: {
        type: Schema.Types.ObjectId,
        ref: 'customer',
    },
    sum: {
        type: Number,
        required: true,
        default: 0
    },
    date: {
        type: Date,
        default: Date.now()
    },
    documentStatus: {
        type: String,
        required: true
    },
    orderStatus: {
        type: String,
        required: true
    },
    productList: {
        type: [{
            product: {
                type: Schema.Types.ObjectId,
                ref: 'product',
            },
            count: {
                type: Number
            },
            isReady: {
                type: Boolean || Number,
                default: false
            }
        }],
        required: false
    },
    note: {
        type: String,
        required: true
    },
})

export default mongoose.model<ICustomerDocument>('customerDocument', customerDocumentSchema)
