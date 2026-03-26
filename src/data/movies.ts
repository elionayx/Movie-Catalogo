export interface Movie {
  id: string;
  title: string;
  year: string;
  description: string;
  image: string;
}

export const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Interestelar',
    year: '2014',
    description: 'Uma jornada pelo espaço para salvar a humanidade.',
    image: 'https://cdn.ome.lt/legacy/images/galerias/Interstellar/Interstellar-poster-11ago2014-01.jpg',
  },
  {
    id: '2',
    title: 'Vingadores',
    year: '2012',
    description: 'Heróis se unem para salvar o mundo.',
    image: 'https://br.web.img2.acsta.net/pictures/18/03/16/15/08/2019826.jpg',
  },
  {
    id: '3',
    title: 'Coringa',
    year: '2019',
    description: 'A origem de um dos maiores vilões.',
    image: 'https://static.wixstatic.com/media/5801fd_071b71daa7c24b04a5478815dee17030~mv2.jpg/v1/fill/w_568,h_842,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/5801fd_071b71daa7c24b04a5478815dee17030~mv2.jpg',
  },
];