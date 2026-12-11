import request from "./client";

export function listWallets() {
  return request("/wallets");
}

export function createWallet({ username, fullName }) {
  return request("/wallets", { method: "POST", body: { username, fullName } });
}

export function getWalletById(id) {
  return request(`/wallets/${id}`);
}

export function getWalletByUsername(username) {
  return request(`/wallets/username/${encodeURIComponent(username)}`);
}

export function fundWallet(walletId, { amount, description }, idempotencyKey) {
  return request(`/wallets/${walletId}/fund`, {
    method: "POST",
    body: { amount, description },
    headers: { "Idempotency-Key": idempotencyKey },
  });
}

export function debitWallet(walletId, { amount, merchant, cardLast4, description }, idempotencyKey) {
  return request(`/wallets/${walletId}/debit`, {
    method: "POST",
    body: { amount, merchant, cardLast4, description },
    headers: { "Idempotency-Key": idempotencyKey },
  });
}

export function getTransactions(walletId, { page = 0, size = 20 } = {}) {
  return request(`/wallets/${walletId}/transactions?page=${page}&size=${size}`);
}
