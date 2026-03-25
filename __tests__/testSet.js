import { Team, Character } from '../src/baseK';

const firsT = new Character('red');

const seconD = new Character('blue');

const thirD = new Character('green');

const df = new Team();

const grp = [firsT,seconD,thirD];

test('send person', () => {
  df.add(firsT);
  expect(df.members.size).toBe(1);
});

test('throws an error when dividing includes person', () => {
  expect(() => df.add(firsT)).toThrow('Такой персонаж уже в команде...');
});

test('send group', () => {
  df.addAll(firsT,seconD,thirD);
  console.log(df);
  expect(df.members.size).toBe(3);
});

test('convert array', () => {
  const result = df.toArray();
  expect(Array.isArray(result)).toBe(true);
});

df.members.clear();