import clsx from "clsx";
import { FC } from "react";
import { toAbsoluteUrl } from "../../../../../../../_metronic/helpers";
import { Profile } from "../../../../../../../domain/models/security/profileModel";

type Props = {
  profile: Profile;
};

const ProfileInfoCell: FC<Props> = ({ profile }) => {
  const getInitials = () => {
    const nameInitial = profile.Name
      ? profile.Name.slice(0, 2).toUpperCase()
      : "";
    return `${nameInitial}`;
  };

  return (
    <div className="d-flex align-items-center">
      <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
        <a href="#">
          {profile.ImageAttachmentUrl ? (
            <div className="symbol-label">
              <img
                src={toAbsoluteUrl(`media/${profile.ImageAttachmentUrl}`)}
                alt={profile.Name}
                className="w-100"
              />
            </div>
          ) : (
            <div
              className={clsx(
                "symbol-label fs-3",
                `bg-light-primary`,
                `text-primary`,
              )}
            >
              {getInitials()}
            </div>
          )}
        </a>
      </div>
      <div className="d-flex flex-column">
        <a href="#" className="text-gray-800 text-hover-primary mb-1">
          {profile.Name}
        </a>
      </div>
    </div>
  );
};

export { ProfileInfoCell };
