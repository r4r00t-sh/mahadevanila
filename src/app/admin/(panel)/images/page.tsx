import { ImageManager } from "@/components/admin/image-manager";

export default function ImagesAdminPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Images</h1>
      <p className="mt-2 max-w-2xl text-sm text-forest-900/60">
        Replace photos used across the site, or add extra gallery images. JPEG, PNG, and WebP up to 8 MB.
      </p>
      <div className="mt-8">
        <ImageManager />
      </div>
    </div>
  );
}
