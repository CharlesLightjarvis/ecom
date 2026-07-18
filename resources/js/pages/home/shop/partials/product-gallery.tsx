export function ProductGallery({
    image,
    name,
}: {
    image: string;
    name: string;
}) {
    return (
        <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
            <img
                src={image}
                alt={name}
                className="h-full w-full object-cover"
            />
        </div>
    );
}
