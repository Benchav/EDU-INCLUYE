import React from 'react';
import {
  FaHand,
  FaCalendarDays,
  FaHashtag,
  FaPalette,
  FaUtensils,
  FaPeopleGroup,
  FaComments,
  FaSpellCheck,
} from 'react-icons/fa6';

const ICONS = {
  hand: FaHand,
  calendar: FaCalendarDays,
  hash: FaHashtag,
  palette: FaPalette,
  utensils: FaUtensils,
  users: FaPeopleGroup,
  chat: FaComments,
  spell: FaSpellCheck,
};

export default function CategoryIcon({ name, size = 22, className = '' }) {
  const Icon = ICONS[name] || FaHand;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
