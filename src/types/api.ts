// Tipovi iz API dokumentacije (PDF KT2)

export type ErrorCode =
  | 'DUPLICATE_USERNAME'
  | 'BAD_PICTURE_DATA'
  | 'LOGGED_IN'
  | 'INCORRECT_CREDENTIALS'
  | 'INVALID_DATA'
  | 'NO_SUCH_ENTITY'
  | 'NOT_YOURS'
  | 'NOT_AUTHENTICATED'
  | 'INTERNAL_ERROR'

export interface LoginRes {
  failed: false
  token: string
  user_id: string
  username: string
}

export interface UserCreationRes {
  failed: false
  user_id: string
}

export interface BasePictureDto {
  name: string
  picture_data: string[][]
}

export interface PictureDto extends BasePictureDto {
  picture_id: string
  author: {
    user_id: string
    username: string
  }
  created_at: string
  updated_at: string
}

export interface NewPictureRes {
  failed: false
  picture_id: string
}

export interface PictureListingPage {
  pictures: PictureDto[]
  total: number
}

export interface GetPictureRes {
  failed: false
  picture: PictureDto
}

export interface UpdatePictureRes {
  failed: false
}

export interface DeletePictureRes {
  failed: false
}
