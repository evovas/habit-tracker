// oxlint-disable-next-line unicorn/prefer-export-from
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek.js';
import utc from 'dayjs/plugin/utc.js';

dayjs.extend(isoWeek);
dayjs.extend(utc);

export { dayjs };
