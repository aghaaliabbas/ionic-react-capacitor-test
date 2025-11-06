import React from "react";
import { IonList, IonItem, IonLabel, IonIcon, IonButton } from "@ionic/react";
import { star, starOutline, locationOutline } from "ionicons/icons";
import { IFavorite } from "../../models/ISearchHistory";
import "./FavoritesList.scss";

interface FavoritesListProps {
  favorites: IFavorite[];
  onSelect: (query: string) => void;
  onToggleFavorite: (favorite: IFavorite) => void;
}

const FavoritesList: React.FC<FavoritesListProps> = ({
  favorites,
  onSelect,
  onToggleFavorite,
}) => {
  if (favorites?.length === 0) {
    return (
      <div className="favorites-empty">
        <IonIcon icon={starOutline} size="large" />
        <p>No favorites yet. Add cities to your favorites for quick access.</p>
      </div>
    );
  }

  return (
    <div className="favorites-list">
      <h3>Favorites</h3>
      <IonList>
        {favorites?.map((favorite) => (
          <IonItem
            key={favorite.id || favorite.query}
            button
            onClick={() => onSelect(favorite.query)}
          >
            <IonIcon
              icon={favorite.type === "postcode" ? locationOutline : star}
              slot="start"
              color="warning"
            />
            <IonLabel>
              <h2>{favorite.displayName}</h2>
              <p>{favorite.query}</p>
            </IonLabel>
            <IonButton
              slot="end"
              fill="clear"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(favorite);
              }}
            >
              <IonIcon icon={star} color="warning" />
            </IonButton>
          </IonItem>
        ))}
      </IonList>
    </div>
  );
};

export default FavoritesList;

