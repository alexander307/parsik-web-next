import {
  createMockAccount,
  getAllMockAccounts,
  loadRegisteredAccounts,
  MOCK_ACCOUNTS_KEY,
} from "../../src/mocks/account-store";

function newRegistration(overrides: Partial<{
  login: string;
  email: string;
  first_name: string;
  last_name: string;
  password: string;
}> = {}) {
  return {
    login: "new_user",
    email: "new@example.com",
    first_name: "New",
    last_name: "User",
    password: "password123",
    ...overrides,
  };
}

describe("registered mock account storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("persists created accounts and combines them with built-in fixtures", () => {
    const result = createMockAccount(newRegistration(), localStorage);
    expect(result.success).toBe(true);

    const accounts = loadRegisteredAccounts(localStorage);
    expect(accounts).toHaveLength(1);
    expect(accounts[0].user.login).toBe("new_user");
    expect(getAllMockAccounts(localStorage)).toHaveLength(4);
  });

  it("discards malformed account data and reports the cause", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    localStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify([{ invalid: true }]));

    expect(loadRegisteredAccounts(localStorage)).toEqual([]);
    expect(localStorage.getItem(MOCK_ACCOUNTS_KEY)).toBeNull();
    expect(error).toHaveBeenCalledOnce();
    error.mockRestore();
  });
});
