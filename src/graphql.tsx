import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
const defaultOptions =  {}
// Generated on 2022-02-27T22:10:21+05:30

/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  BigInt: any;
  Date: any;
  DateTime: any;
  Decimal: any;
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: any;
  /** The `JSONObject` scalar type represents JSON objects as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSONObject: any;
  LimitInt: any;
  Time: any;
  /** The `Upload` scalar type represents a file upload. */
  Upload: any;
};

export type Address = {
  __typename?: 'Address';
  addressLine1: Scalars['String'];
  addressLine2?: Maybe<Scalars['String']>;
  city: Scalars['String'];
  country: Scalars['String'];
  countryCode: Scalars['String'];
  latitude: Scalars['String'];
  longitude: Scalars['String'];
  owner: User;
  phone: Scalars['String'];
  state: Scalars['String'];
  title: Scalars['String'];
  type: Scalars['String'];
  uid: Scalars['String'];
  zipCode: Scalars['String'];
};

export type AddressInput = {
  addressLine1: Scalars['String'];
  addressLine2?: Maybe<Scalars['String']>;
  city: Scalars['String'];
  country: Scalars['String'];
  countryCode: Scalars['String'];
  latitude: Scalars['String'];
  longitude: Scalars['String'];
  phone: Scalars['String'];
  state: Scalars['String'];
  title: Scalars['String'];
  type: Scalars['String'];
  zipCode: Scalars['String'];
};

export type AuthResponse = {
  __typename?: 'AuthResponse';
  accessToken?: Maybe<Scalars['String']>;
  isFirstLogin?: Maybe<Scalars['Boolean']>;
  refreshToken?: Maybe<Scalars['String']>;
  user?: Maybe<User>;
};

export type File = {
  __typename?: 'File';
  encoding: Scalars['String'];
  filename: Scalars['String'];
  mimetype: Scalars['String'];
};

export type Food = {
  __typename?: 'Food';
  uid: Scalars['String'];
};

export type FoodCategory = {
  __typename?: 'FoodCategory';
  description?: Maybe<Scalars['String']>;
  image?: Maybe<Scalars['String']>;
  isAvailable?: Maybe<Scalars['String']>;
  isDisabled?: Maybe<Scalars['String']>;
  shop: Shop;
  title: Scalars['String'];
};

export type FoodCategoryCreateInput = {
  description?: Maybe<Scalars['String']>;
  image?: Maybe<Scalars['String']>;
  isAvailable?: Maybe<Scalars['String']>;
  isDisabled?: Maybe<Scalars['String']>;
  shopId: Scalars['String'];
  title: Scalars['String'];
};

export type FoodCategoryUpdateInput = {
  description?: Maybe<Scalars['String']>;
  image?: Maybe<Scalars['String']>;
  isAvailable?: Maybe<Scalars['String']>;
  isDisabled?: Maybe<Scalars['String']>;
  title?: Maybe<Scalars['String']>;
};

export type FoodCreateInput = {
  categoryId?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  image?: Maybe<Scalars['String']>;
  isAvailable: Scalars['String'];
  price: Scalars['String'];
  shopId: Scalars['String'];
  title: Scalars['String'];
};

export type FoodUpdateInput = {
  categoryId?: Maybe<Scalars['String']>;
  description?: Maybe<Scalars['String']>;
  image?: Maybe<Scalars['String']>;
  isAvailable?: Maybe<Scalars['String']>;
  isDisabled?: Maybe<Scalars['String']>;
  price?: Maybe<Scalars['String']>;
  title?: Maybe<Scalars['String']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  _empty?: Maybe<Scalars['String']>;
  addAddress?: Maybe<Address>;
  addFoodCategory?: Maybe<FoodCategory>;
  addFoodItem?: Maybe<Food>;
  createShop?: Maybe<Shop>;
  deleteAddress?: Maybe<Status>;
  disableFoodCategory?: Maybe<FoodCategory>;
  disableFoodItem?: Maybe<Food>;
  sendPhoneOtp: Status;
  updateAddress?: Maybe<Status>;
  updateFoodCategory?: Maybe<FoodCategory>;
  updateFoodItem?: Maybe<Food>;
  updateShop?: Maybe<Status>;
  verifyPhoneOtp: AuthResponse;
};


export type MutationAddAddressArgs = {
  addressArgs: AddressInput;
  ownerId: Scalars['String'];
};


export type MutationAddFoodCategoryArgs = {
  categoryArgs: FoodCategoryCreateInput;
  shopId?: Maybe<Scalars['String']>;
};


export type MutationAddFoodItemArgs = {
  foodArgs: FoodCreateInput;
  shopId?: Maybe<Scalars['String']>;
};


export type MutationCreateShopArgs = {
  shopArgs: ShopCreateInput;
};


export type MutationDeleteAddressArgs = {
  uid: Scalars['String'];
};


export type MutationDisableFoodCategoryArgs = {
  uid: Scalars['String'];
};


export type MutationDisableFoodItemArgs = {
  uid: Scalars['String'];
};


export type MutationSendPhoneOtpArgs = {
  phone: Scalars['String'];
};


export type MutationUpdateAddressArgs = {
  addressArgs: AddressInput;
  uid: Scalars['String'];
};


export type MutationUpdateFoodCategoryArgs = {
  categoryArgs: FoodCategoryUpdateInput;
  uid: Scalars['String'];
};


export type MutationUpdateFoodItemArgs = {
  foodArgs: FoodUpdateInput;
  uid: Scalars['String'];
};


export type MutationUpdateShopArgs = {
  shopArgs: ShopUpdateInput;
  shopId?: Maybe<Scalars['String']>;
};


export type MutationVerifyPhoneOtpArgs = {
  otp: Scalars['String'];
  phone: Scalars['String'];
};

export type Query = {
  __typename?: 'Query';
  _empty?: Maybe<Scalars['String']>;
  food?: Maybe<Food>;
  foods?: Maybe<Array<Maybe<Food>>>;
  shop?: Maybe<Shop>;
  shops?: Maybe<Array<Maybe<Shop>>>;
  user?: Maybe<User>;
  users?: Maybe<Array<Maybe<User>>>;
};


export type QueryFoodArgs = {
  uid: Scalars['String'];
};


export type QueryFoodsArgs = {
  shopId?: Maybe<Scalars['String']>;
};


export type QueryShopArgs = {
  uid: Scalars['String'];
};


export type QueryUserArgs = {
  uid: Scalars['String'];
};

export enum Role {
  Admin = 'ADMIN',
  Delivery = 'DELIVERY',
  User = 'USER',
  Vendor = 'VENDOR'
}

export type Shop = {
  __typename?: 'Shop';
  addressLine1?: Maybe<Scalars['String']>;
  addressLine2?: Maybe<Scalars['String']>;
  city?: Maybe<Scalars['String']>;
  closingAt?: Maybe<Scalars['Int']>;
  country?: Maybe<Scalars['String']>;
  countryCode?: Maybe<Scalars['String']>;
  cuisines?: Maybe<Array<Maybe<Scalars['String']>>>;
  image?: Maybe<Scalars['String']>;
  isAcceptingOrders?: Maybe<Scalars['Boolean']>;
  isActive?: Maybe<Scalars['Boolean']>;
  latitude?: Maybe<Scalars['Float']>;
  longitude?: Maybe<Scalars['Float']>;
  name?: Maybe<Scalars['String']>;
  openingAt?: Maybe<Scalars['Int']>;
  ownerId?: Maybe<Scalars['String']>;
  phone?: Maybe<Scalars['String']>;
  state?: Maybe<Scalars['String']>;
  uid: Scalars['String'];
  website?: Maybe<Scalars['String']>;
  zipCode?: Maybe<Scalars['String']>;
};

export type ShopCreateInput = {
  addressLine1?: Maybe<Scalars['String']>;
  addressLine2?: Maybe<Scalars['String']>;
  city?: Maybe<Scalars['String']>;
  closingAt?: Maybe<Scalars['Int']>;
  country?: Maybe<Scalars['String']>;
  countryCode?: Maybe<Scalars['String']>;
  cuisines?: Maybe<Array<Maybe<Scalars['String']>>>;
  fssaiNumber?: Maybe<Scalars['String']>;
  gstNumber?: Maybe<Scalars['String']>;
  image?: Maybe<Scalars['Upload']>;
  latitude?: Maybe<Scalars['Float']>;
  longitude?: Maybe<Scalars['Float']>;
  name: Scalars['String'];
  openingAt?: Maybe<Scalars['Int']>;
  ownerId: Scalars['String'];
  panNumber?: Maybe<Scalars['String']>;
  phone?: Maybe<Scalars['String']>;
  state?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['String']>;
  zipCode?: Maybe<Scalars['String']>;
};

export type ShopUpdateInput = {
  addressLine1?: Maybe<Scalars['String']>;
  addressLine2?: Maybe<Scalars['String']>;
  city?: Maybe<Scalars['String']>;
  closingAt?: Maybe<Scalars['Int']>;
  country?: Maybe<Scalars['String']>;
  countryCode?: Maybe<Scalars['String']>;
  cuisines?: Maybe<Array<Maybe<Scalars['String']>>>;
  fssaiNumber?: Maybe<Scalars['String']>;
  gstNumber?: Maybe<Scalars['String']>;
  image?: Maybe<Scalars['String']>;
  isAcceptingOrders?: Maybe<Scalars['Boolean']>;
  isActive?: Maybe<Scalars['Boolean']>;
  latitude?: Maybe<Scalars['Float']>;
  longitude?: Maybe<Scalars['Float']>;
  name?: Maybe<Scalars['String']>;
  openingAt?: Maybe<Scalars['Int']>;
  ownerId?: Maybe<Scalars['String']>;
  panNumber?: Maybe<Scalars['String']>;
  phone?: Maybe<Scalars['String']>;
  state?: Maybe<Scalars['String']>;
  website?: Maybe<Scalars['String']>;
  zipCode?: Maybe<Scalars['String']>;
};

export type Status = {
  __typename?: 'Status';
  data?: Maybe<Scalars['JSON']>;
  message?: Maybe<Scalars['String']>;
  status: Scalars['Boolean'];
};

export type Subscription = {
  __typename?: 'Subscription';
  _empty?: Maybe<Scalars['String']>;
};

export type User = {
  __typename?: 'User';
  countryCode?: Maybe<Scalars['String']>;
  email?: Maybe<Scalars['String']>;
  firstName?: Maybe<Scalars['String']>;
  lastName?: Maybe<Scalars['String']>;
  phone?: Maybe<Scalars['String']>;
  uid: Scalars['String'];
};

export type SendOtpMutationVariables = Exact<{
  phone: Scalars['String'];
}>;


export type SendOtpMutation = { __typename?: 'Mutation', sendPhoneOtp: { __typename?: 'Status', data?: any | null | undefined, status: boolean, message?: string | null | undefined } };

export type VerifyOtpMutationVariables = Exact<{
  phone: Scalars['String'];
  otp: Scalars['String'];
}>;


export type VerifyOtpMutation = { __typename?: 'Mutation', verifyPhoneOtp: { __typename?: 'AuthResponse', accessToken?: string | null | undefined, refreshToken?: string | null | undefined, user?: { __typename?: 'User', email?: string | null | undefined, firstName?: string | null | undefined, lastName?: string | null | undefined } | null | undefined } };


export const SendOtpDocument = gql`
    mutation SendOTP($phone: String!) {
  sendPhoneOtp(phone: $phone) {
    data
    status
    message
  }
}
    `;
export type SendOtpMutationFn = Apollo.MutationFunction<SendOtpMutation, SendOtpMutationVariables>;

/**
 * __useSendOtpMutation__
 *
 * To run a mutation, you first call `useSendOtpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSendOtpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [sendOtpMutation, { data, loading, error }] = useSendOtpMutation({
 *   variables: {
 *      phone: // value for 'phone'
 *   },
 * });
 */
export function useSendOtpMutation(baseOptions?: Apollo.MutationHookOptions<SendOtpMutation, SendOtpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SendOtpMutation, SendOtpMutationVariables>(SendOtpDocument, options);
      }
export type SendOtpMutationHookResult = ReturnType<typeof useSendOtpMutation>;
export type SendOtpMutationResult = Apollo.MutationResult<SendOtpMutation>;
export type SendOtpMutationOptions = Apollo.BaseMutationOptions<SendOtpMutation, SendOtpMutationVariables>;
export const VerifyOtpDocument = gql`
    mutation VerifyOTP($phone: String!, $otp: String!) {
  verifyPhoneOtp(phone: $phone, otp: $otp) {
    user {
      email
      firstName
      lastName
    }
    accessToken
    refreshToken
  }
}
    `;
export type VerifyOtpMutationFn = Apollo.MutationFunction<VerifyOtpMutation, VerifyOtpMutationVariables>;

/**
 * __useVerifyOtpMutation__
 *
 * To run a mutation, you first call `useVerifyOtpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useVerifyOtpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [verifyOtpMutation, { data, loading, error }] = useVerifyOtpMutation({
 *   variables: {
 *      phone: // value for 'phone'
 *      otp: // value for 'otp'
 *   },
 * });
 */
export function useVerifyOtpMutation(baseOptions?: Apollo.MutationHookOptions<VerifyOtpMutation, VerifyOtpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<VerifyOtpMutation, VerifyOtpMutationVariables>(VerifyOtpDocument, options);
      }
export type VerifyOtpMutationHookResult = ReturnType<typeof useVerifyOtpMutation>;
export type VerifyOtpMutationResult = Apollo.MutationResult<VerifyOtpMutation>;
export type VerifyOtpMutationOptions = Apollo.BaseMutationOptions<VerifyOtpMutation, VerifyOtpMutationVariables>;