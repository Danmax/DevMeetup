import { Link } from "react-router";
import { Calendar, MapPin, Users } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import type { Event } from "../data/mockEvents";
import { format } from "date-fns";

interface EventCardProps {
  event: Event;
  featured?: boolean;
}

export function EventCard({ event, featured = false }: EventCardProps) {
  const spotsLeft = event.maxAttendees - event.attendees;
  const isAlmostFull = spotsLeft <= 10;

  return (
    <Link to={`/event/${event.id}`}>
      <Card
        className={`overflow-hidden hover:shadow-lg transition-shadow ${
          featured ? "border-blue-500 border-2" : ""
        }`}
      >
        <div className="relative">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-48 object-cover"
          />
          {featured && (
            <Badge className="absolute top-3 right-3 bg-blue-600">
              Featured
            </Badge>
          )}
          <Badge className="absolute top-3 left-3 bg-white text-gray-900">
            {event.category}
          </Badge>
        </div>

        <div className="p-5">
          <h3 className="font-semibold text-lg mb-3 line-clamp-2">
            {event.title}
          </h3>

          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 shrink-0" />
              <span>
                {format(new Date(event.date), "EEE, MMM d")} • {event.time}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="size-4 shrink-0" />
              <span>
                {event.attendees}/{event.maxAttendees} attending
              </span>
              {isAlmostFull && (
                <Badge variant="outline" className="text-xs text-orange-600">
                  Almost Full
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t">
            <img
              src={event.speaker.avatar}
              alt={event.speaker.name}
              className="size-8 rounded-full"
            />
            <div className="text-sm">
              <div className="font-medium">{event.speaker.name}</div>
              <div className="text-gray-600 text-xs">
                {event.speaker.role}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
