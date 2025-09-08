
export type Widget = {
  id: string;
  title: string;
  text: string;
};

export type Category = {
  id: string;
  name: string;
  widgets: Widget[];
};

export type DashboardState = {
  categories: Category[];
  search: string;
};
