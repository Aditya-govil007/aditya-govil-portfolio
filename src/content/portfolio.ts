type Portfolio = {
  resumeHref?: `/${string}`;
  contact: {
    email: string;
    github: string;
    linkedin?: string;
  };
};

export const portfolio: Portfolio = {
  resumeHref: "/resume.pdf",
  contact: {
    email: "adityagovil2004@gmail.com",
    github: "https://github.com/Aditya-govil007",
  },
};

