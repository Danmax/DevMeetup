import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, Calendar, Upload } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Card } from "../components/ui/card";
import { categories } from "../data/mockEvents";
import { toast } from "sonner";

interface EventFormData {
  title: string;
  description: string;
  category: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  maxAttendees: number;
  speakerName: string;
  speakerRole: string;
  tags: string;
  imageUrl: string;
}

export function HostEvent() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<EventFormData>();

  const selectedCategory = watch("category");

  const onSubmit = (data: EventFormData) => {
    console.log("Event Data:", data);
    toast.success("Event created successfully!", {
      description: "Your event has been submitted and will be reviewed soon.",
    });
    // Redirect to home after a short delay
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link to="/">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="size-4" />
              Back to Events
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl">Host an Event</h1>
          <p className="text-gray-600 mt-2">
            Share your knowledge and bring the developer community together
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Information */}
          <Card className="p-6">
            <h2 className="text-2xl mb-6">Basic Information</h2>

            <div className="space-y-6">
              {/* Event Title */}
              <div>
                <Label htmlFor="title">
                  Event Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., React 19 Features & Server Components Deep Dive"
                  {...register("title", {
                    required: "Event title is required",
                    minLength: {
                      value: 10,
                      message: "Title must be at least 10 characters",
                    },
                  })}
                  className="mt-2"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="Describe what attendees will learn and what makes your event special..."
                  rows={6}
                  {...register("description", {
                    required: "Description is required",
                    minLength: {
                      value: 50,
                      message: "Description must be at least 50 characters",
                    },
                  })}
                  className="mt-2"
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">
                  Category <span className="text-red-500">*</span>
                </Label>
                <Select
                  onValueChange={(value) => setValue("category", value)}
                  value={selectedCategory}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories
                      .filter((cat) => cat !== "All")
                      .map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <input
                  type="hidden"
                  {...register("category", {
                    required: "Category is required",
                  })}
                />
                {errors.category && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.category.message}
                  </p>
                )}
              </div>

              {/* Tags */}
              <div>
                <Label htmlFor="tags">
                  Tags <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="tags"
                  placeholder="e.g., React, JavaScript, Web Development (comma-separated)"
                  {...register("tags", {
                    required: "At least one tag is required",
                  })}
                  className="mt-2"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Separate tags with commas
                </p>
                {errors.tags && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.tags.message}
                  </p>
                )}
              </div>
            </div>
          </Card>

          {/* Date & Time */}
          <Card className="p-6">
            <h2 className="text-2xl mb-6">Date & Time</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Date */}
              <div>
                <Label htmlFor="date">
                  Event Date <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-2">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                  <Input
                    id="date"
                    type="date"
                    {...register("date", {
                      required: "Event date is required",
                    })}
                    className="pl-10"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                {errors.date && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.date.message}
                  </p>
                )}
              </div>

              {/* Max Attendees */}
              <div>
                <Label htmlFor="maxAttendees">
                  Max Attendees <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="maxAttendees"
                  type="number"
                  placeholder="e.g., 50"
                  {...register("maxAttendees", {
                    required: "Max attendees is required",
                    min: {
                      value: 5,
                      message: "Minimum 5 attendees required",
                    },
                    max: {
                      value: 500,
                      message: "Maximum 500 attendees allowed",
                    },
                  })}
                  className="mt-2"
                />
                {errors.maxAttendees && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.maxAttendees.message}
                  </p>
                )}
              </div>

              {/* Start Time */}
              <div>
                <Label htmlFor="startTime">
                  Start Time <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="startTime"
                  type="time"
                  {...register("startTime", {
                    required: "Start time is required",
                  })}
                  className="mt-2"
                />
                {errors.startTime && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.startTime.message}
                  </p>
                )}
              </div>

              {/* End Time */}
              <div>
                <Label htmlFor="endTime">
                  End Time <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  {...register("endTime", {
                    required: "End time is required",
                  })}
                  className="mt-2"
                />
                {errors.endTime && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.endTime.message}
                  </p>
                )}
              </div>
            </div>
          </Card>

          {/* Location */}
          <Card className="p-6">
            <h2 className="text-2xl mb-6">Location</h2>

            <div>
              <Label htmlFor="location">
                Venue <span className="text-red-500">*</span>
              </Label>
              <Input
                id="location"
                placeholder="e.g., Tech Hub, 123 Main St, Downtown"
                {...register("location", {
                  required: "Location is required",
                })}
                className="mt-2"
              />
              {errors.location && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.location.message}
                </p>
              )}
            </div>
          </Card>

          {/* Speaker Information */}
          <Card className="p-6">
            <h2 className="text-2xl mb-6">Speaker Information</h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Speaker Name */}
                <div>
                  <Label htmlFor="speakerName">
                    Speaker Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="speakerName"
                    placeholder="e.g., Sarah Chen"
                    {...register("speakerName", {
                      required: "Speaker name is required",
                    })}
                    className="mt-2"
                  />
                  {errors.speakerName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.speakerName.message}
                    </p>
                  )}
                </div>

                {/* Speaker Role */}
                <div>
                  <Label htmlFor="speakerRole">
                    Speaker Role/Title <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="speakerRole"
                    placeholder="e.g., Senior Frontend Engineer @ Meta"
                    {...register("speakerRole", {
                      required: "Speaker role is required",
                    })}
                    className="mt-2"
                  />
                  {errors.speakerRole && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.speakerRole.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Event Image */}
          <Card className="p-6">
            <h2 className="text-2xl mb-6">Event Image</h2>

            <div>
              <Label htmlFor="imageUrl">Image URL</Label>
              <div className="mt-2">
                <div className="flex gap-2">
                  <Input
                    id="imageUrl"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    {...register("imageUrl")}
                  />
                  <Button type="button" variant="outline" className="gap-2">
                    <Upload className="size-4" />
                    Upload
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Recommended size: 1200x630px
                </p>
              </div>
            </div>
          </Card>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4">
            <Link to="/">
              <Button type="button" variant="outline" className="w-full sm:w-auto">
                Cancel
              </Button>
            </Link>
            <Button type="submit" className="w-full sm:w-auto">
              Create Event
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
