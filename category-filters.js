"use strict";

(function exposeCategoryFilters(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.DroidDeskCategoryFilters = api;
})(typeof globalThis === "undefined" ? this : globalThis, function createCategoryFilters() {
  function getCategoriesForType(media, type) {
    const matchingMedia = (Array.isArray(media) ? media : []).filter(item => {
      if (!item || typeof item !== "object") return false;
      if (type === "pelicula") return item.type === "pelicula";
      if (type === "series") return item.type !== "pelicula";
      return true;
    });

    const labelsByKey = new Map();
    matchingMedia.forEach(item => {
      if (!Array.isArray(item.categories)) return;
      item.categories.forEach(value => {
        if (typeof value !== "string") return;
        const label = value.trim().replace(/\s+/g, " ");
        if (label && !labelsByKey.has(label)) labelsByKey.set(label, label);
      });
    });
    return [...labelsByKey.values()].sort((a, b) => a.localeCompare(b, "es"));
  }

  function getGenresForType(media, type) {
    const matchingMedia = (Array.isArray(media) ? media : []).filter(item => item && (type === "all" || (type === "pelicula" ? item.type === "pelicula" : item.type !== "pelicula")));
    return [...new Set(matchingMedia.flatMap(item => Array.isArray(item.genres) ? item.genres.filter(value => typeof value === "string") : []))].sort((a, b) => a.localeCompare(b, "es"));
  }

  function filterMedia(media, { type = "all", category = "all", genre = "all", query = "" } = {}) {
    const normalizedQuery = String(query).trim().toLocaleLowerCase("es");
    return (Array.isArray(media) ? media : []).filter(item => {
      if (!item || typeof item !== "object") return false;
      const isMovie = item.type === "pelicula";
      const typeMatches = type === "all" || (type === "pelicula" ? isMovie : type === "series" ? !isMovie : false);
      const categories = Array.isArray(item.categories) ? item.categories : [];
      const categoryKey = String(category).trim().replace(/\s+/g, " ");
      const categoryMatches = category === "all" || categories.some(value =>
        typeof value === "string" && value.trim().replace(/\s+/g, " ") === categoryKey
      );
      const genres = Array.isArray(item.genres) ? item.genres : [];
      const genreMatches = genre === "all" || genres.includes(genre);
      const searchText = `${item.title || ""} ${item.description || ""} ${(Array.isArray(item.genres) ? item.genres : []).join(" ")}`
        .toLocaleLowerCase("es");
      return typeMatches && categoryMatches && genreMatches && (!normalizedQuery || searchText.includes(normalizedQuery));
    });
  }

  function getFeaturedMedia(catalog) {
    const media = Array.isArray(catalog?.media) ? catalog.media : [];
    if (!media.length) return null;
    if (typeof catalog.featuredId === "string") {
      const featured = media.find(item => item && item.id === catalog.featuredId);
      if (featured) return featured;
    }
    return media[0] || null;
  }

  function resetFilters(state) {
    state.type = "all";
    state.category = "all";
    state.genre = "all";
    state.query = "";
    state.categoryByType = { all: "all", pelicula: "all", series: "all" };
    return state;
  }

  return { getCategoriesForType, getGenresForType, filterMedia, getFeaturedMedia, resetFilters };
});


