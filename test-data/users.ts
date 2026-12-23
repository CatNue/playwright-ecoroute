// The EcoRoute login field accepts a username or an email, so TEST_USER_EMAIL can hold either.
export const validUser = {
  username: process.env.TEST_USER_USERNAME ?? process.env.TEST_USER_EMAIL ?? '',
  password: process.env.TEST_USER_PASSWORD ?? '',
};
export const hasCredentials = Boolean(validUser.username && validUser.password);

export const invalidUser = { username: 'no.such.user.qa', password: 'Wrong-Pass-123!' };
export const sqlInjection = { username: "' OR '1'='1", password: "' OR '1'='1" };
export const whitespace = { username: '   ', password: '   ' };
export const INVALID_MESSAGE = /Invalid username\/email or password/i;
