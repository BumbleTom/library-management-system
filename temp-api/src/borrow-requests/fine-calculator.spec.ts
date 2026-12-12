import {
  calculateFine,
} from './fine-calculator';

describe(
  'calculateFine',
  () => {
    it(
      'returns zero when returned on time',
      () => {
        const dueDate =
          new Date('2026-12-01');

        const returnDate =
          new Date('2026-12-01');

        expect(
          calculateFine(
            dueDate,
            returnDate,
            10,
          ),
        ).toBe(0);
      },
    );

    it(
      'returns fine when returned late',
      () => {
        const dueDate =
          new Date('2026-12-01');

        const returnDate =
          new Date('2026-12-04');

        expect(
          calculateFine(
            dueDate,
            returnDate,
            10,
          ),
        ).toBe(30);
      },
    );
  },
);