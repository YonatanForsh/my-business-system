import mongoose, { ObjectId, Schema } from "mongoose"

export interface IUser extends Document{
    name: string
    password: string
    phone: string
    email: string
    logo: string | null
    isAdmin: boolean
    tasks: string []
    products: ObjectId []
    customers: ObjectId []
    providers: ObjectId []
    customersDocuments: ObjectId []
    providersDocuments: ObjectId []
}

const userSchema = new Schema<IUser>({
    name: {
        type: String,
        unique: true,
        required: true,
        minlength: 5
    },
    password: {
        type: String,
        required: true,
        minlength: 4
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        validate: {
            validator: (value: string) => {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            },
            message: "Invalid email format"
        }
    },
    logo: {
        type: String,
        required: false
    },
    isAdmin: {
        type: Boolean,
        required: true
    },
    tasks: {
        type: [String],
        default: []
    },
    products: {
        type: [Schema.Types.ObjectId],
        ref: 'product',
        default: []
    },
    customers: {
        type: [Schema.Types.ObjectId],
        ref: 'customer',
        default: []
    },
    providers: {
        type: [Schema.Types.ObjectId],
        ref: 'provider',
        default: []
    },
    customersDocuments: {
        type: [Schema.Types.ObjectId],
        ref: 'customerDocument',
        default: []
    },
    providersDocuments: {
        type: [Schema.Types.ObjectId],
        ref: 'productDocument',
        default: []
    },
})

export default mongoose.model<IUser>('user',userSchema)
