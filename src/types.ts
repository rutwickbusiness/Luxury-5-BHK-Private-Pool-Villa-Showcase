/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'exterior' | 'living' | 'bedroom' | 'pool' | 'wellness';
  description: string;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface Attraction {
  id: string;
  name: string;
  distance: string;
  duration: string;
  category: 'beach' | 'dining' | 'nature' | 'heritage';
  description: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  status?: string;
  stayDate: string;
}

export interface FloorHotspot {
  id: string;
  name: string;
  description: string;
  size: string;
  x: number; // percentage from left
  y: number; // percentage from top
  imageUrl: string;
}

export interface FloorPlan {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  hotspots: FloorHotspot[];
}

export interface BookingDetails {
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
}
