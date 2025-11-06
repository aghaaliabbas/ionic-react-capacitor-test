import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  IonSearchbar,
  IonButton,
  IonIcon,
  IonSpinner,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { searchOutline, locationOutline } from "ionicons/icons";
import {
  generalServices,
  ILocationSuggestion,
} from "../../services/general.services";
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
  const [suggestions, setSuggestions] = useState<ILocationSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const searchBarRef = useRef<HTMLIonSearchbarElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const fetchSuggestions = useCallback(async (query: string) => {
    if (!query || query.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setLoadingSuggestions(true);
    try {
      const results = await generalServices.getLocationSuggestions(query, 5);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    } catch (error) {
      setSuggestions([]);
      setShowSuggestions(false);
    } finally {
      setLoadingSuggestions(false);
    }
  }, []);

  const handleInputChange = (value: string) => {
    setSearchTerm(value);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      fetchSuggestions(value);
    }, 500);
  };

  const handleSuggestionClick = (suggestion: ILocationSuggestion) => {
    if (suggestion.country !== "GB") {
      setShowSuggestions(false);
      return;
    }
    setSearchTerm(suggestion.displayName);
    setShowSuggestions(false);
    onSearch(suggestion.name);
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      setShowSuggestions(false);
      onSearch(searchTerm.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      setShowSuggestions(false);
      handleSearch();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        searchBarRef.current &&
        !searchBarRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <IonSearchbar
          ref={searchBarRef}
          value={searchTerm}
          onIonInput={(e) => handleInputChange(e.detail.value!)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          showClearButton="focus"
          className="search-input"
          onFocus={() => {
            if (suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
        />
        {showSuggestions && suggestions.length > 0 && (
          <div ref={suggestionsRef} className="suggestions-dropdown">
            {loadingSuggestions ? (
              <div className="suggestions-loading">
                <IonSpinner name="crescent" />
                <span>Loading suggestions...</span>
              </div>
            ) : (
              <IonList>
                {suggestions.map((suggestion, index) => (
                  <IonItem
                    key={`${suggestion.lat}-${suggestion.lon}-${index}`}
                    button
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="suggestion-item"
                  >
                    <IonIcon icon={locationOutline} slot="start" />
                    <IonLabel>
                      <h3>
                        {suggestion.name}
                        {suggestion.postalCode && (
                          <span className="postal-code-badge">
                            {" "}
                            {suggestion.postalCode}
                          </span>
                        )}
                      </h3>
                      <p>
                        {suggestion.state
                          ? `${suggestion.state}, ${suggestion.country}`
                          : suggestion.country}
                      </p>
                    </IonLabel>
                  </IonItem>
                ))}
              </IonList>
            )}
          </div>
        )}
      </div>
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
