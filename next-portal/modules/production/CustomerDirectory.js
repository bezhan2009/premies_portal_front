import {Customers} from '../../client/extensions';
// Recovered from the production release. Shared dependencies are bound once.
export default function bindCustomerDirectory({
  jsxRuntimeExports
}) {
  return function CustomerDirectory() {return jsxRuntimeExports.jsx(Customers,{});};
}
