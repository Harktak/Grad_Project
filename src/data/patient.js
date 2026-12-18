// One mock patient for the whole demo. Every screen (account, sign-up review, reports, navbar avatar)
// reads the name, contact details and initials from here so they always agree.
// TODO(backend): replace with the signed-in user from GET /me.
export const PATIENT = {
  fullName: "Nadia Mansour",
  firstName: "Nadia",
  initials: "NM",
  email: "nadia.mansour@example.com",
  dateOfBirth: "1994-05-14",
  dateOfBirthDisplay: "May 14, 1994",
  gender: "Female",
  country: "Egypt",
  phone: "+20 100 123 4567",
};
