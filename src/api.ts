import axios from 'axios';
import { OrderFormData, ApiResponse } from './types';

// Function to submit order to Shopify webhook
export const submitOrderToShopify = async (orderData: OrderFormData): Promise<ApiResponse> => {
  try {
    const response = await axios.post(
      process.env.SHOPIFY_WEBHOOK_URL || '',
      orderData
    );
    
    return {
      success: true,
      message: 'Order submitted to Shopify successfully',
      orderId: response.data.id
    };
  } catch (error) {
    console.error('Error submitting order to Shopify:', error);
    return {
      success: false,
      message: 'Failed to submit order to Shopify',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Function to submit order to Google Sheets
export const submitOrderToGoogleSheets = async (orderData: OrderFormData): Promise<ApiResponse> => {
  try {
    const response = await axios.post(
      process.env.GOOGLE_SHEETS_URL || '',
      orderData
    );
    
    return {
      success: true,
      message: 'Order submitted to Google Sheets successfully',
      orderId: response.data.id
    };
  } catch (error) {
    console.error('Error submitting order to Google Sheets:', error);
    return {
      success: false,
      message: 'Failed to submit order to Google Sheets',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Function to submit order to both Shopify and Google Sheets
export const submitOrder = async (orderData: OrderFormData): Promise<ApiResponse> => {
  try {
    // Submit to Shopify
    const shopifyResponse = await submitOrderToShopify(orderData);
    
    // Submit to Google Sheets regardless of Shopify result
    const sheetsResponse = await submitOrderToGoogleSheets(orderData);
    
    // If both succeeded
    if (shopifyResponse.success && sheetsResponse.success) {
      return {
        success: true,
        message: 'Order submitted successfully to both Shopify and Google Sheets',
        orderId: shopifyResponse.orderId
      };
    }
    
    // If only Google Sheets succeeded
    if (sheetsResponse.success) {
      return {
        success: true,
        message: 'Order submitted to Google Sheets, but failed to submit to Shopify',
        orderId: sheetsResponse.orderId,
        error: shopifyResponse.error
      };
    }
    
    // If only Shopify succeeded
    if (shopifyResponse.success) {
      return {
        success: true,
        message: 'Order submitted to Shopify, but failed to submit to Google Sheets',
        orderId: shopifyResponse.orderId,
        error: sheetsResponse.error
      };
    }
    
    // If both failed
    return {
      success: false,
      message: 'Failed to submit order',
      error: `Shopify: ${shopifyResponse.error}, Google Sheets: ${sheetsResponse.error}`
    };
  } catch (error) {
    console.error('Error submitting order:', error);
    return {
      success: false,
      message: 'Failed to submit order',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};