import {deferred} from './deferred';

// Only employees with a monitoring role open this page, so nobody else downloads it.
export default deferred(()=>import('./pc-monitoring').then(page=>page.default));
