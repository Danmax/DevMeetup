import { useParams, Link } from "react-router";
import {
  Calendar,
  MapPin,
  Users,
  ArrowLeft,
  Share2,
  Clock,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { mockEvents } from "../data/mockEvents";
import { format } from "date-fns";

export function EventDetail() {
  const { id } = useParams();
  const event = mockEvents.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Event not found</h2>
          <Link to="/">
            <Button>Back to Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const spotsLeft = event.maxAttendees - event.attendees;
  const attendancePercentage = (event.attendees / event.maxAttendees) * 100;

  return (
    <div className="min-h-screen pb-12">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link to="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="size-4" />
            Back to Events
          </Button>
        </Link>
      </div>

      {/* Hero Image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="relative h-80 md:h-96 rounded-xl overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
            <Badge className="bg-white text-gray-900 mb-4">
              {event.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl mb-2">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Event Details */}
            <Card className="p-6">
              <h2 className="text-2xl mb-4">About this event</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {event.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <Calendar className="size-5 text-blue-600" />
                  <div>
                    <div className="font-medium">
                      {format(new Date(event.date), "EEEE, MMMM d, yyyy")}
                    </div>
                    <div className="text-sm text-gray-600">{event.time}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="size-5 text-blue-600" />
                  <div>
                    <div className="font-medium">{event.location}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Clock className="size-5 text-blue-600" />
                  <div>
                    <div className="font-medium">Duration: 2.5 hours</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Speaker */}
            <Card className="p-6">
              <h2 className="text-2xl mb-4">Speaker</h2>
              <div className="flex items-start gap-4">
                <img
                  src={event.speaker.avatar}
                  alt={event.speaker.name}
                  className="size-16 rounded-full"
                />
                <div>
                  <h3 className="font-semibold text-lg">
                    {event.speaker.name}
                  </h3>
                  <p className="text-gray-600 mb-2">{event.speaker.role}</p>
                </div>
              </div>
            </Card>

            {/* Tags */}
            <Card className="p-6">
              <h2 className="text-2xl mb-4">Topics</h2>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Attendees</span>
                  <span className="font-semibold">
                    {event.attendees}/{event.maxAttendees}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${attendancePercentage}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600">
                  {spotsLeft} spot{spotsLeft !== 1 && "s"} left
                </p>
              </div>

              <Button className="w-full mb-3" size="lg">
                <Users className="size-4 mr-2" />
                Register for Event
              </Button>

              <Button variant="outline" className="w-full gap-2">
                <Share2 className="size-4" />
                Share Event
              </Button>

              <div className="mt-6 pt-6 border-t text-sm text-gray-600">
                <p className="mb-2">
                  <strong>Free</strong> event
                </p>
                <p>Registration required</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
