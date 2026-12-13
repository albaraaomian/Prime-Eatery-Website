import { describe, expect, it } from 'vitest';
import { menu, categories, featuredIds, filterMenu, easternStatus, addToCart, changeQuantity, subtotal, weeklyHours } from '@/lib/menu';

const classic = menu.find(item => item.id === 'classic-burger')!;
const mexicana = menu.find(item => item.id === 'mexicana-burger')!;

describe('Prime Eatery menu and hours', () => {
  it('lists 56 items in 12 categories', () => {
    expect(menu).toHaveLength(56);
    expect(categories).toEqual([
      'Burgers',
      'Bowls',
      'Chicken Sandwiches',
      'Wraps',
      'Homemade Milkshakes',
      'Chicken Wings',
      'Chicken Tenders',
      'Finger Bitez',
      'Hot Dogs',
      'Salads',
      'Canned Drinks',
      '2 Oz Side Sauces',
    ]);
    expect(new Set(menu.map(item => item.id)).size).toBe(56);
  });

  it('features the six supplied items in order', () => {
    expect(featuredIds).toEqual([
      'mexicana-bowl',
      'asian-zing-rice-bowl',
      'prime-rice-bowl',
      'mexicana-burger',
      'steak-rice-bowl',
      'mexicana-wrap',
    ]);
    expect(menu.find(item => item.id === 'mexicana-bowl')?.badge).toBe('#1 Most Liked');
    expect(menu.find(item => item.id === 'asian-zing-rice-bowl')?.badge).toBe('#2 Most Liked');
    expect(menu.find(item => item.id === 'prime-rice-bowl')?.badge).toBe('#3 Most Liked');
  });

  it('keeps the supplied prices', () => {
    expect(mexicana.price).toBe(1455);
    expect(menu.find(item => item.id === 'smash-burger')?.price).toBe(910);
    expect(menu.find(item => item.id === 'small-fries')?.price).toBe(455);
    expect(menu.find(item => item.id === 'bone-in-wings-16')?.price).toBe(2275);
    expect(menu.every(item => item.price !== null && item.inStock)).toBe(true);
  });

  it('filters names and descriptions case insensitively', () => {
    expect(filterMenu('CHEETOS', false).map(item => item.name)).toContain('Mexicana Burger');
    expect(filterMenu('jalapeno', false).map(item => item.name)).toContain('Mexicana Bowl');
  });

  it('hides unavailable items when requested', () => {
    expect(filterMenu('', true).some(item => !item.inStock)).toBe(false);
    expect(filterMenu('', false)).toHaveLength(56);
  });

  it('adds repeated items and computes the exact subtotal', () => {
    const cart = addToCart(addToCart([], classic), classic);
    expect(cart[0]?.quantity).toBe(2);
    expect(subtotal(cart)).toBe(2000);
  });

  it('removes an item at zero quantity', () => {
    const cart = addToCart([], classic);
    expect(changeQuantity(cart, cart[0]!.key, -1)).toEqual([]);
  });

  it('uses the weekly hours written on the menu', () => {
    expect(weeklyHours.Monday.label).toBe('12:00 PM – 2:00 AM');
    expect(weeklyHours.Friday.label).toBe('12:00 PM – 3:00 AM');
    expect(weeklyHours.Sunday.label).toBe('3:00 PM – 1:00 AM');
  });

  it('opens at noon Monday and stays open past midnight until 2 AM', () => {
    expect(easternStatus(new Date('2026-12-14T16:59:00Z'))).toMatchObject({ open: false, day: 'Monday', label: 'Closed – opens at 12:00 PM' });
    expect(easternStatus(new Date('2026-12-14T17:00:00Z'))).toMatchObject({ open: true, day: 'Monday', label: 'Open now · here until 2:00 AM' });
    expect(easternStatus(new Date('2026-12-15T06:30:00Z'))).toMatchObject({ open: true, day: 'Tuesday', label: 'Open now · here until 2:00 AM' });
    expect(easternStatus(new Date('2026-12-15T07:00:00Z'))).toMatchObject({ open: false, day: 'Tuesday', label: 'Closed – opens at 12:00 PM' });
  });

  it('uses Sunday afternoon through 1 AM, and Friday and Saturday through 3 AM', () => {
    expect(easternStatus(new Date('2026-12-13T19:59:00Z')).open).toBe(false);
    expect(easternStatus(new Date('2026-12-13T20:00:00Z'))).toMatchObject({ open: true, day: 'Sunday', label: 'Open now · here until 1:00 AM' });
    expect(easternStatus(new Date('2026-12-14T05:30:00Z'))).toMatchObject({ open: true, day: 'Monday', label: 'Open now · here until 1:00 AM' });
    expect(easternStatus(new Date('2026-12-14T06:00:00Z')).open).toBe(false);
    expect(easternStatus(new Date('2026-12-19T07:30:00Z'))).toMatchObject({ open: true, day: 'Saturday', label: 'Open now · here until 3:00 AM' });
    expect(easternStatus(new Date('2026-12-19T08:00:00Z')).open).toBe(false);
    expect(easternStatus(new Date('2026-12-20T07:30:00Z'))).toMatchObject({ open: true, day: 'Sunday' });
    expect(easternStatus(new Date('2026-12-21T06:30:00Z')).open).toBe(false);
  });

  it('uses Eastern daylight saving time in summer', () => {
    expect(easternStatus(new Date('2026-07-13T15:59:00Z'))).toMatchObject({ open: false, day: 'Monday' });
    expect(easternStatus(new Date('2026-07-13T16:00:00Z'))).toMatchObject({ open: true, day: 'Monday', label: 'Open now · here until 2:00 AM' });
    expect(easternStatus(new Date('2026-07-14T05:30:00Z'))).toMatchObject({ open: true, day: 'Tuesday' });
    expect(easternStatus(new Date('2026-07-14T06:00:00Z')).open).toBe(false);
  });
});
