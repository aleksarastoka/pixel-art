// Tipovi odgovora servera, prepisani iz API dokumentacije (PDF KT2)

export interface LoginRes {
  failed: false
  token: string
  user_id: string
  username: string
}

export interface PictureDto {
  picture_id: string
  name: string
  picture_data: string[][] // picture_data[x][y] = boja piksela u koloni x i redu y
  author: {
    user_id: string
    username: string
  }
  created_at: string
  updated_at: string
}

export interface PictureListingPage {
  pictures: PictureDto[]
  total: number
}

export interface GetPictureRes {
  failed: false
  picture: PictureDto
}

export interface NewPictureRes {
  failed: false
  picture_id: string
}
