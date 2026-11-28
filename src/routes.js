const HOME_DOCUMENT = "index.html";
const SERVICES_DOCUMENT = "services.html";

export function isServicesRoute(pathname) {
  return pathname.split("/").at(-1) === SERVICES_DOCUMENT;
}

export function homePath(hash, fromServices) {
  return fromServices ? HOME_DOCUMENT + hash : hash;
}

export function servicePath(hash = "") {
  return SERVICES_DOCUMENT + hash;
}
