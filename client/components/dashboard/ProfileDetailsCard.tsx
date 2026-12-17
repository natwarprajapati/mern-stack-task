import type React from "react";
import { Mail, MapPin, Phone, User as UserIcon } from "lucide-react";
import { ProfileFieldItem } from "@/components/dashboard/ProfileFieldItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { User } from "@/models";

interface ProfileDetailsCardProps {
  user: User;
}

export const ProfileDetailsCard: React.FC<ProfileDetailsCardProps> = ({
  user,
}) => (
  <Card>
    <CardHeader className="pb-3">
      <CardTitle className="text-lg">Profile Details</CardTitle>
    </CardHeader>
    <Separator />
    <CardContent className="pt-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <ProfileFieldItem
          label="Name"
          value={user.name}
          icon={<UserIcon className="h-3.5 w-3.5" />}
        />
        <ProfileFieldItem
          label="City"
          value={user.city}
          icon={<MapPin className="h-3.5 w-3.5" />}
        />
        <ProfileFieldItem
          label="Email"
          value={user.email}
          icon={<Mail className="h-3.5 w-3.5" />}
        />
        <ProfileFieldItem
          label="Mobile"
          value={user.mobile}
          icon={<Phone className="h-3.5 w-3.5" />}
        />
      </div>
    </CardContent>
  </Card>
);
