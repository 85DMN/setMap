import {Team, Character} from "../src/baseK"

const firsT = new Character('red');

const seconD = new Character('blue');

const thirD = new Character('green')

const df = new Team();

const grp = [firsT,seconD,thirD]

test('send person', () => {
  const result = df.add(firsT);
  expect(result.size()).toBe(1)
});

//df.add(firsT)

test('throws an error when dividing includes person', () => {
  expect(() => df.add(firsT)).toThrow('Такой персонаж уже в команде...');
});

test('send group', () => {
  const result = df.addAll(grp);
  expect(result.size()).toBe(3)
});

df.members.clear()