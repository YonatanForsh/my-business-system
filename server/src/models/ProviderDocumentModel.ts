import mongoose, { ObjectId, Schema } from "mongoose"

export interface IProviderDocument extends Document {
    user: ObjectId
    type: string
    number: number
    provider: ObjectId
    sum: number
    date: Date
    documentStatus: string
    isProvided: boolean
    productList: {
        product: ObjectId
        count: number
        isReady: boolean | number
    } []
    note: string
}

const providerDocumentSchema = new Schema<IProviderDocument>({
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
    provider: {
        type: Schema.Types.ObjectId,
        ref: 'provider'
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
    isProvided: {
        type: Boolean,
        default: false
    },
    productList: {
        type: [{
            product: {
                type: Schema.Types.ObjectId,
                ref: 'product'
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

export default mongoose.model<IProviderDocument>('providerDocument', providerDocumentSchema)
