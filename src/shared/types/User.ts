export type User = {
  username: string;
};

export type Credentials = User & {
  password: string;
};
