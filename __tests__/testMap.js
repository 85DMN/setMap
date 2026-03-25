import ErrorRepository from '../src/mapZ';

const m = new ErrorRepository();

const dataList = [
    [0, 'm'],
    [5, 't'],
    [15, 'i'],
    [16, 'Unknown error'],
];

const handler = test.each(dataList);

handler('testing class with code %i', (code, value) => {
    const result = m.translate(code);
    expect(result).toBe(value);
});