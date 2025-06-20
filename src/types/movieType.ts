export type Movie = {
  mal_id: number;
  title: string;
  synopsis: string;
  trailer: {
    youtube_id: string;
  };
  images: {
    jpg: {
      image_url: string;
      large_image_url: string;
    };
  };
};
