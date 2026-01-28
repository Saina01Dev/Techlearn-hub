interface Props {
  params: {
    slug: string;
  };
}

export default function LanguagePage({ params }: Props) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Tutorials
       
      </h1>

      <p className="mb-4">
        This page contains theory and videos for 
       
      </p>

      <iframe
        className="w-full h-64"
        src="https://www.youtube.com/@CodeWithHarry/playlists"


        title="YouTube video"
        allowFullScreen
      ></iframe>
    </div>
  );
}
