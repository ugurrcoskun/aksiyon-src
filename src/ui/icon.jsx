import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import ArrowDown01Icon from "@hugeicons/core-free-icons/ArrowDown01Icon";
import ArrowDownRight01Icon from "@hugeicons/core-free-icons/ArrowDownRight01Icon";
import ArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon";
import ArrowRight01Icon from "@hugeicons/core-free-icons/ArrowRight01Icon";
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import Award01Icon from "@hugeicons/core-free-icons/Award01Icon";
import BookOpen01Icon from "@hugeicons/core-free-icons/BookOpen01Icon";
import BusFrontIcon from "@hugeicons/core-free-icons/BusFrontIcon";
import Calendar01Icon from "@hugeicons/core-free-icons/Calendar01Icon";
import Call02Icon from "@hugeicons/core-free-icons/Call02Icon";
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon";
import Certificate01Icon from "@hugeicons/core-free-icons/Certificate01Icon";
import CheckmarkCircle02Icon from "@hugeicons/core-free-icons/CheckmarkCircle02Icon";
import Clock01Icon from "@hugeicons/core-free-icons/Clock01Icon";
import Compass01Icon from "@hugeicons/core-free-icons/Compass01Icon";
import DeliveryTruck01Icon from "@hugeicons/core-free-icons/DeliveryTruck01Icon";
import ExternalLinkIcon from "@hugeicons/core-free-icons/ExternalLinkIcon";
import File01Icon from "@hugeicons/core-free-icons/File01Icon";
import FireIcon from "@hugeicons/core-free-icons/FireIcon";
import FocusPointIcon from "@hugeicons/core-free-icons/FocusPointIcon";
import Globe02Icon from "@hugeicons/core-free-icons/Globe02Icon";
import InstagramIcon from "@hugeicons/core-free-icons/InstagramIcon";
import Location01Icon from "@hugeicons/core-free-icons/Location01Icon";
import Mail01Icon from "@hugeicons/core-free-icons/Mail01Icon";
import Menu02Icon from "@hugeicons/core-free-icons/Menu02Icon";
import Message01Icon from "@hugeicons/core-free-icons/Message01Icon";
import Navigation03Icon from "@hugeicons/core-free-icons/Navigation03Icon";
import PauseIcon from "@hugeicons/core-free-icons/PauseIcon";
import PlayIcon from "@hugeicons/core-free-icons/PlayIcon";
import Add01Icon from "@hugeicons/core-free-icons/Add01Icon";
import Sun03Icon from "@hugeicons/core-free-icons/Sun03Icon";
import Moon02Icon from "@hugeicons/core-free-icons/Moon02Icon";
import QuoteUpIcon from "@hugeicons/core-free-icons/QuoteUpIcon";
import RotateLeft01Icon from "@hugeicons/core-free-icons/RotateLeft01Icon";
import RotateRight01Icon from "@hugeicons/core-free-icons/RotateRight01Icon";
import RotateThreeDIcon from "@hugeicons/core-free-icons/RotateThreeDIcon";
import Route01Icon from "@hugeicons/core-free-icons/Route01Icon";
import ShieldCheckIcon from "@hugeicons/core-free-icons/ShieldCheckIcon";
import StarIcon from "@hugeicons/core-free-icons/StarIcon";

const icons = {
  "arrow-down-right": ArrowDownRight01Icon,
  "arrow-left": ArrowLeft01Icon,
  "arrow-right": ArrowRight01Icon,
  "arrow-up-right": ArrowUpRight01Icon,
  award: Award01Icon,
  "book-open": BookOpen01Icon,
  box: RotateThreeDIcon,
  "brand-instagram": InstagramIcon,
  bus: BusFrontIcon,
  calendar: Calendar01Icon,
  certificate: Certificate01Icon,
  "check-circle": CheckmarkCircle02Icon,
  "chevron-down": ArrowDown01Icon,
  "chevron-right": ArrowRight01Icon,
  clock: Clock01Icon,
  compass: Compass01Icon,
  "external-link": ExternalLinkIcon,
  file: File01Icon,
  fire: FireIcon,
  "focus-2": FocusPointIcon,
  globe: Globe02Icon,
  mail: Mail01Icon,
  "map-pin": Location01Icon,
  "menu-2": Menu02Icon,
  message: Message01Icon,
  navigation: Navigation03Icon,
  "pause-line": PauseIcon,
  phone: Call02Icon,
  plus: Add01Icon,
  sun: Sun03Icon,
  moon: Moon02Icon,
  "play-line": PlayIcon,
  quote: QuoteUpIcon,
  rotate: RotateLeft01Icon,
  "rotate-clockwise": RotateRight01Icon,
  route: Route01Icon,
  shield: ShieldCheckIcon,
  star: StarIcon,
  truck: DeliveryTruck01Icon,
  x: Cancel01Icon,
};

export function Icon({ name, size = 18, className = "" }) {
  const iconData = icons[name];
  if (!iconData) return null;
  return (
    <HugeiconsIcon
      icon={iconData}
      size={size}
      color="currentColor"
      strokeWidth={1.85}
      className={`icon ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    />
  );
}
