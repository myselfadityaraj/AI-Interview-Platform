// Dummy Firebase admin stub for local testing
// Prevents errors from invalid/missing private key

export const auth = {
  verifyIdToken: async (token: string) => {
    // Return null or dummy user
    return null;
  },
  createUser: async (data: any) => {
    return { uid: "dummy_uid", ...data };
  },
};

export const db = {
  collection: (name: string) => ({
    doc: (id?: string) => ({
      get: async () => ({ exists: false, data: () => null }),
      set: async (data: any) => null,
      update: async (data: any) => null,
      delete: async () => null,
    }),
  }),
};
