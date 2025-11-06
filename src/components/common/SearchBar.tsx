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
    const trimmed = query.trim();
    if (!trimmed || trimmed.length < 1) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setLoadingSuggestions(true);
    try {
      const results = await generalServices.getLocationSuggestions(trimmed, 50);
      setSuggestions(results);
      setShowSuggestions(trimmed.length >= 1);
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

    if (value.trim().length >= 1) {
      setShowSuggestions(true);
      debounceTimerRef.current = setTimeout(() => {
        fetchSuggestions(value);
      }, 300);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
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
            if (searchTerm.trim().length >= 1 && suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
        />
        {showSuggestions && searchTerm.trim().length >= 1 && (
          <div ref={suggestionsRef} className="suggestions-dropdown">
            {loadingSuggestions ? (
              <div className="suggestions-loading">
                <IonSpinner name="crescent" />
                <span>Loading suggestions...</span>
              </div>
            ) : suggestions.length > 0 ? (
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
            ) : (
              <div className="suggestions-empty">
                <p>No suggestions found</p>
              </div>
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
