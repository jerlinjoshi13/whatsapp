import React from 'react';
import { Phone, Mail, Tag, ShoppingBag, Star } from 'lucide-react';
import { Contact } from '../types';

interface CustomerInfoProps {
  contact: Contact;
}

const CustomerInfo: React.FC<CustomerInfoProps> = ({ contact }) => {
  return (
    <div className="w-80 bg-white border-l flex flex-col">
      <div className="p-6 border-b">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Info</h2>
        
        <div className="text-center mb-6">
          <img
            src={contact.avatar}
            alt={contact.name}
            className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
          />
          <h3 className="font-medium text-gray-900">{contact.name}</h3>
          <div className="flex items-center justify-center mt-2">
            <div className={`w-2 h-2 rounded-full mr-2 ${
              contact.isOnline ? 'bg-green-500' : 'bg-gray-400'
            }`}></div>
            <span className="text-sm text-gray-500">
              {contact.isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Phone className="w-4 h-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium text-gray-900">{contact.phone}</p>
            </div>
          </div>
          
          {contact.orderId && (
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-4 h-4 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-medium text-gray-900">{contact.orderId}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-gray-900">Tags</h4>
          <button className="text-sm text-green-600 hover:text-green-700">Add</button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {contact.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
            >
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-6 border-t">
        <h4 className="font-medium text-gray-900 mb-3">Customer Rating</h4>
        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-4 h-4 ${
                star <= 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">4.0</span>
        </div>
      </div>
    </div>
  );
};

export default CustomerInfo;