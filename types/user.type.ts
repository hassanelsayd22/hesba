export type UserProps = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  tenantName: string;
  tenantId: string;
  role: {
    id: string;
    name: string;
  };
  permissions: string[];
};
