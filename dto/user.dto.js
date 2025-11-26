const {
  ensureBoolean,
  ensureNumber,
  ensureString,
  mapCollection,
  toPlain,
} = require('./mapper-utils');
const ActivityType = require('../model/enums/activity-type');

const mapUserActivityToDTO = (activity) => {
  const plain = toPlain(activity);
  if (!plain) return null;

  return {
    type: plain.type ?? ActivityType.PROFILE_UPDATED,
    description: plain.description ?? null,
    timeAgo: plain.timeAgo ?? null,
    createdAt: plain.createdAt ?? plain.created_at ?? null,
  };
};

const mapUserActivitiesToDTO = (activities = []) =>
  mapCollection(activities, mapUserActivityToDTO);

const mapUserToProfileDTO = (user) => {
  const plain = toPlain(user);
  if (!plain) return null;

  const isBlocked = ensureBoolean(plain.isBlocked ?? plain.is_blocked, false);

  return {
    id: ensureNumber(plain.id),
    login: plain.login ?? null,
    email: plain.email ?? null,
    firstName: plain.firstName ?? plain.first_name ?? null,
    lastName: plain.lastName ?? plain.last_name ?? null,
    photoPath: plain.photoPath ?? plain.photo_path ?? null,
    avatar: plain.photoPath ?? plain.photo_path ?? null,
    registrationDate:
      plain.registrationDate ?? plain.registration_date ?? null,
    wallet:
      plain.wallet !== undefined && plain.wallet !== null
        ? Number(plain.wallet)
        : null,
    deliveryAddress: plain.deliveryAddress ?? plain.delivery_address ?? null,
    phone: plain.phone ?? null,
    isBlocked,
    blocked: isBlocked,
    role: plain.role ?? 'USER',
  };
};

const mapUserToAllProfileDTO = (user) => {
  const plain = toPlain(user);
  if (!plain) return null;

  const isBlocked = ensureBoolean(plain.isBlocked ?? plain.is_blocked, false);

  return {
    id: ensureNumber(plain.id),
    login: plain.login ?? null,
    password: plain.password ?? null,
    email: plain.email ?? null,
    firstName: plain.firstName ?? plain.first_name ?? null,
    lastName: plain.lastName ?? plain.last_name ?? null,
    photoPath: plain.photoPath ?? plain.photo_path ?? null,
    registrationDate:
      plain.registrationDate ?? plain.registration_date ?? null,
    wallet:
      plain.wallet !== undefined && plain.wallet !== null
        ? Number(plain.wallet)
        : null,
    deliveryAddress: plain.deliveryAddress ?? plain.delivery_address ?? null,
    phone: plain.phone ?? null,
    avatar: plain.photoPath ?? plain.photo_path ?? null,
    isBlocked,
    blocked: isBlocked,
    activities: mapUserActivitiesToDTO(
      plain.activities ?? plain.userActivities ?? plain.UserActivities,
    ),
  };
};

const buildUserLoginDTO = (payload = {}) => ({
  str: ensureString(payload.str ?? payload.login ?? payload.email),
  password: ensureString(payload.password),
});

const buildUserRegistrationDTO = (payload = {}) => ({
  login: ensureString(payload.login),
  email: ensureString(payload.email),
  password: ensureString(payload.password),
  phone: ensureString(payload.phone),
  firstName: ensureString(payload.firstName ?? payload.first_name),
  lastName: ensureString(payload.lastName ?? payload.last_name),
  deliveryAddress: ensureString(
    payload.deliveryAddress ?? payload.delivery_address,
  ),
});

const buildUpdateUserDTO = (payload = {}) => ({
  id: ensureNumber(payload.id),
  firstName: ensureString(payload.firstName ?? payload.first_name),
  lastName: ensureString(payload.lastName ?? payload.last_name),
  email: ensureString(payload.email),
  phone: ensureString(payload.phone),
  deliveryAddress: ensureString(
    payload.deliveryAddress ?? payload.delivery_address,
  ),
});

const buildCreateUserActivityDTO = (payload = {}) => ({
  userId: ensureNumber(payload.userId ?? payload.user_id),
  activityType: payload.activityType || payload.type || ActivityType.PROFILE_UPDATED,
  activityDescription: ensureString(
    payload.activityDescription ?? payload.description,
  ),
});

const buildAuthResponseDTO = (token, user) => ({
  token,
  user: mapUserToProfileDTO(user),
});

module.exports = {
  buildAuthResponseDTO,
  buildCreateUserActivityDTO,
  buildUpdateUserDTO,
  buildUserLoginDTO,
  buildUserRegistrationDTO,
  mapUserActivitiesToDTO,
  mapUserActivityToDTO,
  mapUserToAllProfileDTO,
  mapUserToProfileDTO,
};

