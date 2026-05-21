import {
  FC,
  useState,
  createContext,
  useContext,
  Dispatch,
  SetStateAction,
} from "react";
import { AuthModel, UserModel } from "../../../domain/models/auth/AuthModel";
import * as authHelper from "../../../infraestructure/services/auth/AuthStorageService";
import { WithChildren } from "../../../_metronic/helpers";

type AuthContextProps = {
  auth: AuthModel | undefined;
  saveAuth: (auth: AuthModel | undefined) => void;
  currentUser: UserModel | undefined;
  setCurrentUser: Dispatch<SetStateAction<UserModel | undefined>>;
  saveUser: (user: UserModel | undefined) => void;
  logout: () => void;
  authenticated: boolean;
};

const initAuthContextPropsState = {
  auth: authHelper.getAuth(),
  saveAuth: () => {},
  currentUser: authHelper.getUser(),
  setCurrentUser: () => {},
  saveUser: () => {},
  logout: () => {},
  authenticated: false,
};

const AuthContext = createContext<AuthContextProps>(initAuthContextPropsState);

const useAuth = () => {
  return useContext(AuthContext);
};

const AuthProvider: FC<WithChildren> = ({ children }) => {
  const [auth, setAuth] = useState<AuthModel | undefined>(authHelper.getAuth());
  const [currentUser, setCurrentUser] = useState<UserModel | undefined>(authHelper.getUser());
  const [authenticated, setAuthenticated] = useState(false);

  const saveAuth = (auth: AuthModel | undefined) => {
    setAuth(auth);
    if (auth) {
      authHelper.setAuth(auth);
    } else {
      authHelper.removeAuth();
    }
  };

  const saveUser = (user: UserModel | undefined) => {
    setCurrentUser(user);
    if (user) {
      authHelper.setUser(user);
    } else {
      authHelper.removeUser();
    }
  };

  const logout = () => {
    saveAuth(undefined);
    saveUser(undefined);
    setAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        auth,
        saveAuth,
        currentUser,
        setCurrentUser,
        saveUser,
        logout,
        authenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, useAuth };
