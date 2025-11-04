import React, { useState } from "react";
import { IonSearchbar, IonButton, IonIcon, IonSpinner } from "@ionic/react";
import { searchOutline, locationOutline } from "ionicons/icons";
import "./SearchBar.scss";

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocationClick?: () => void;
  placeholder?: string;
  loading?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onLocationClick,
  placeholder = "Search city...",
  loading = false,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-bar-container">
      <IonSearchbar
        value={searchTerm}
        onIonInput={(e) => setSearchTerm(e.detail.value!)}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        showClearButton="focus"
        className="search-input"
      />
      <div className="search-actions">
        {onLocationClick && (
          <IonButton
            fill="clear"
            onClick={onLocationClick}
            className="location-button"
          >
            <IonIcon icon={locationOutline} slot="icon-only" />
          </IonButton>
        )}
        <IonButton
          onClick={handleSearch}
          disabled={loading || !searchTerm.trim()}
          className="search-button"
        >
          {loading ? (
            <IonSpinner name="crescent" />
          ) : (
            <IonIcon icon={searchOutline} slot="icon-only" />
          )}
        </IonButton>
      </div>
    </div>
  );
};

export default SearchBar;
