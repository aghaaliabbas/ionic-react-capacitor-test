import React from "react";
import { IonList, IonItem, IonLabel, IonIcon, IonButton } from "@ionic/react";
import { timeOutline, locationOutline, chevronForward } from "ionicons/icons";
import { ISearchHistory } from "../../models/ISearchHistory";
import { formatDate } from "../../utils/helpers";
import "./RecentSearches.scss";
import { useNavigate } from "react-router-dom";

interface RecentSearchesProps {
  searches: ISearchHistory[];
  onSelect: (query: string) => void;
  onRemove?: (query: string) => void;
}

const RecentSearches: React.FC<RecentSearchesProps> = ({
  searches,
  onSelect,
  onRemove,
}) => {
  const navigate = useNavigate();

  if (!searches || searches.length === 0) {
    return null;
  }

  return (
    <div className="recent-searches">
      <div className="recent-searches-header">
        <h3>Recent Searches</h3>
        {searches && searches.length > 0 && (
          <IonButton
            fill="clear"
            size="small"
            onClick={() => navigate("/all-recent-searches")}
          >
            View All ({searches.length})
            <IonIcon icon={chevronForward} slot="end" />
          </IonButton>
        )}
      </div>
      <IonList>
        {searches?.slice(0, 5)?.map((search, index) => (
          <IonItem key={index} button onClick={() => onSelect(search.query)}>
            <IonIcon
              icon={search.type === "postcode" ? locationOutline : timeOutline}
              slot="start"
            />
            <IonLabel>
              <h2>{search.query}</h2>
              <p>{formatDate(search.timestamp)}</p>
            </IonLabel>
            {onRemove && (
              <IonButton
                slot="end"
                fill="clear"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(search.query);
                }}
              >
                Remove
              </IonButton>
            )}
          </IonItem>
        ))}
      </IonList>
    </div>
  );
};

export default RecentSearches;
