import { SetMetadata } from '@nestjs/common';
export type OrderPolicyAction='read'|'cancel'|'updateStatus';
export const ORDER_POLICY_KEY='order-policy-action';
export const CheckPolicy=(action:OrderPolicyAction)=>SetMetadata(ORDER_POLICY_KEY,action);
