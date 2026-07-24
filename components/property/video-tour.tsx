import { Clapperboard, View } from "lucide-react";

export function VideoTourSection({
  videoTourUrl,
  virtualTourUrl,
}: {
  videoTourUrl?: string;
  virtualTourUrl?: string;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
        {videoTourUrl ? (
          <div className="aspect-video w-full">
            <iframe
              title="Property video tour"
              src={videoTourUrl}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-navy-50 text-center">
            <Clapperboard className="h-7 w-7 text-navy-300" />
            <p className="text-sm font-medium text-navy-700">Video Tour Coming Soon</p>
            <p className="px-6 text-xs text-muted-foreground">Request a live video walkthrough from the agent below.</p>
          </div>
        )}
        <div className="p-4">
          <h4 className="font-display text-sm font-semibold text-navy-900">Video Walkthrough</h4>
        </div>
      </div>

      <div className="flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
        {virtualTourUrl ? (
          <div className="aspect-video w-full">
            <iframe title="Virtual 3D tour" src={virtualTourUrl} className="h-full w-full" allowFullScreen />
          </div>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-navy-50 text-center">
            <View className="h-7 w-7 text-navy-300" />
            <p className="text-sm font-medium text-navy-700">Virtual 3D Tour Coming Soon</p>
            <p className="px-6 text-xs text-muted-foreground">Ask your agent to schedule an immersive remote walkthrough.</p>
          </div>
        )}
        <div className="p-4">
          <h4 className="font-display text-sm font-semibold text-navy-900">Virtual 3D Tour</h4>
        </div>
      </div>
    </div>
  );
}
