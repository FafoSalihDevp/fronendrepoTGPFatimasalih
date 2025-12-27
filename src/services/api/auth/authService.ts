  import Api from ".."; 


  export interface RegisterData {
    username: string;
    email: string;
    password?: string;
  }

  export interface LoginCredentials {
    email: string;
    password?: string;
  }

  export const authService = {
    // ---- Sign up ----
    register: async (data: RegisterData) => {
      return await Api.post("/register", data);
    },

    // ---- Sign up ----

    login: async (credentials: LoginCredentials) => {
      return await Api.post("/login", credentials);
    },
  };
