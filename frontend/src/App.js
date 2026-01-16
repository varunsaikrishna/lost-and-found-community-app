// src/App.js
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Filters
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [communityFilter, setCommunityFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("LOST");
  const [community, setCommunity] = useState("COMMUNITY_A");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Load items once on mount
  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("http://localhost:8080/api/items");
      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
      setError("Could not load items. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Simple client-side filtering (keeps backend unchanged)
  const filteredItems = items.filter((item) => {
    const matchesType =
      typeFilter === "ALL" ? true : item.type === typeFilter;

    const matchesCommunity =
      communityFilter === "ALL" ? true : item.community === communityFilter;

    const matchesStatus =
      statusFilter === "ALL" ? true : item.status === statusFilter;

    const text = (
      (item.title || "") +
      " " +
      (item.description || "") +
      " " +
      (item.category || "") +
      " " +
      (item.location || "")
    ).toLowerCase();

    const matchesSearch = searchText.trim()
      ? text.includes(searchText.toLowerCase())
      : true;

    return matchesType && matchesCommunity && matchesStatus && matchesSearch;
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    if (!title.trim() || !description.trim() || !contactEmail.trim()) {
      setFormError("Title, description and contact email are required.");
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim(),
      type,
      community,
      category: category.trim(),
      location: location.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      imageUrl: imageUrl.trim() || null,
    };

    try {
      setSubmitting(true);
      const res = await fetch("http://localhost:8080/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }

      await fetchItems(); // refresh list

      // Clear form
      setTitle("");
      setDescription("");
      setType("LOST");
      setCommunity("COMMUNITY_A");
      setCategory("");
      setLocation("");
      setContactEmail("");
      setContactPhone("");
      setImageUrl("");
    } catch (err) {
      console.error(err);
      setFormError("Could not post item. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleString();
  }

  return (
    <div className="app-root">
      <div className="container">
        {/* Header */}
        <header className="app-header">
          <h1 className="app-title">Lost &amp; Found - Community Portal</h1>
          <p className="app-subtitle">
            Post and search for lost or found items in your community.
          </p>
        </header>

        {/* Search + Filters */}
        <section className="panel">
          <div className="section-title">Search &amp; Filters</div>
          <div className="search-row">
            <div className="search-top">
              <div className="search-input">
                <input
                  type="text"
                  placeholder="Search by title, description, category, location..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  // Filters are already live; button kept for UX
                }}
              >
                Search
              </button>
            </div>

            <div className="filters-row">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="ALL">All Types</option>
                <option value="LOST">Lost</option>
                <option value="FOUND">Found</option>
              </select>

              <select
                value={communityFilter}
                onChange={(e) => setCommunityFilter(e.target.value)}
              >
                <option value="ALL">All Communities</option>
                <option value="COMMUNITY_A">Community A</option>
                <option value="COMMUNITY_B">Community B</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="OPEN">Open</option>
                <option value="RESOLVED">Resolved</option>
              </select>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  // same as above: kept for UX; filters are instant
                }}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </section>

        {/* Create item */}
        <section className="panel">
          <div className="section-title">Create Lost / Found Item</div>
          <form onSubmit={handleSubmit} className="form-grid">
            <div>
              <label className="form-label">Title</label>
              <input
                className="input-pill"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Short title..."
              />
            </div>

            <div>
              <label className="form-label">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the item, where it was lost/found, any identifying marks..."
              />
            </div>

            <div className="form-row">
              <div>
                <label className="form-label">Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="LOST">Lost</option>
                  <option value="FOUND">Found</option>
                </select>
              </div>
              <div>
                <label className="form-label">Community</label>
                <select
                  value={community}
                  onChange={(e) => setCommunity(e.target.value)}
                >
                  <option value="COMMUNITY_A">Community A</option>
                  <option value="COMMUNITY_B">Community B</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div>
                <label className="form-label">Category</label>
                <input
                  className="input-pill"
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Electronics, Books, Accessories..."
                />
              </div>
              <div>
                <label className="form-label">Location</label>
                <input
                  className="input-pill"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Library, Cafeteria..."
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label className="form-label">Contact Email</label>
                <input
                  className="input-pill"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="form-label">Contact Phone</label>
                <input
                  className="input-pill"
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+1 555 123 4567"
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label className="form-label">Image URL (optional)</label>
                <input
                  className="input-pill"
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? "Posting..." : "Post Item"}
                </button>
              </div>
            </div>

            {formError && <div className="error">{formError}</div>}
          </form>
        </section>

        {/* Items list */}
        <section className="panel items-layout">
          <div className="section-title">Recent Items</div>

          {loading && <p>Loading items...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && !error && filteredItems.length === 0 && (
            <p>No items match your filters yet.</p>
          )}

          {!loading && !error && filteredItems.length > 0 && (
            <ul className="item-list">
              {filteredItems.map((item) => (
                <li key={item.id} className="item-card">
                  <div className="item-card-header">
                    <div className="item-title">{item.title}</div>
                    <div className="item-badges">
                      <span
                        className={
                          "badge " +
                          (item.type === "FOUND" ? "badge-found" : "badge-lost")
                        }
                      >
                        {item.type}
                      </span>
                      <span className="badge badge-status">{item.status}</span>
                    </div>
                  </div>

                  <div className="item-description">{item.description}</div>

                  <div className="item-meta">
                    {item.community && (
                      <span>Community: {item.community}</span>
                    )}
                    {item.category && <span>Category: {item.category}</span>}
                    {item.location && <span>Location: {item.location}</span>}
                  </div>

                  <div className="item-footer">
                    <div className="item-contact">
                      {item.contactEmail && (
                        <span>Email: {item.contactEmail}</span>
                      )}
                      {item.contactPhone && (
                        <span>Phone: {item.contactPhone}</span>
                      )}
                      {item.imageUrl && (
                        <a
                          href={item.imageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="item-link"
                        >
                          View image
                        </a>
                      )}
                    </div>
                    <div>Posted: {formatDate(item.createdAt)}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
