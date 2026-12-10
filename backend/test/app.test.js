const { describe, it, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../index.js");
const { listingSchema, reviewSchema } = require("../schema.js");

const server = app.listen(0);
const baseUrl = () => `http://127.0.0.1:${server.address().port}`;

after(() => server.close());

describe("API smoke & auth checks", () => {
  it("GET / returns API health JSON", async () => {
    const res = await fetch(`${baseUrl()}/`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
  });

  it("GET /api/auth/me returns user: null when logged out", async () => {
    const res = await fetch(`${baseUrl()}/api/auth/me`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.user, null);
  });

  it("POST /api/auth/login returns 401 JSON on missing credentials", async () => {
    const res = await fetch(`${baseUrl()}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "", password: "" }),
    });
    assert.equal(res.status, 401);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it("POST /api/listings rejects unauthenticated requests with 401", async () => {
    const res = await fetch(`${baseUrl()}/api/listings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ listing: { title: "Test" } }),
    });
    assert.equal(res.status, 401);
  });

  it("GET /api/listings/:id/edit rejects unauthenticated requests with 401", async () => {
    const res = await fetch(`${baseUrl()}/api/listings/123/edit`);
    assert.equal(res.status, 401);
  });
});

describe("Joi schema validation", () => {
  it("rejects negative listing price", () => {
    const { error } = listingSchema.validate({
      listing: {
        title: "Cabin",
        description: "Cozy",
        location: "Manali",
        country: "India",
        price: -10,
      },
    });
    assert.ok(error);
  });

  it("rejects out-of-range review rating", () => {
    const { error } = reviewSchema.validate({
      review: { rating: 6, comment: "Great" },
    });
    assert.ok(error);
  });
});
