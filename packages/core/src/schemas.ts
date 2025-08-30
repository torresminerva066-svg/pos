import { z } from 'zod'
export const OrderItemSchema = z.object({ itemId: z.string(), qty: z.number().min(1), notes: z.string().optional() })
export const OrderSchema = z.object({ type: z.enum(['DINE_IN','TAKEAWAY','DELIVERY']), items: z.array(OrderItemSchema) })
