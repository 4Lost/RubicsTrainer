const RUST_API_URL =
  process.env.RUST_API_URL ?? "http://localhost:3000";

export class AlgorithmClient {
  async getAlgorithms() {
    const response = await fetch(
      `${RUST_API_URL}/api/algorithms`
    );

    if (!response.ok) {
      throw new Error("Could not retrieve algorithms");
    }

    return response.json();
  }

  async getDefaultAlgorithm() {
    const response = await fetch(
      `${RUST_API_URL}/api/algorithms/default`
    );

    if (!response.ok) {
      throw new Error("Could not retrieve default algorithm");
    }

    return response.json();
  }

  async setDefaultAlgorithm(id: string) {
    const response = await fetch(
      `${RUST_API_URL}/api/algorithms/default`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          algorithm_id: id,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Could not set default algorithm");
    }

    return response.json();
  }
}
