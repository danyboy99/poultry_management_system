const passport = require("passport");
const localStrategy = require("passport-local").Strategy;
const argon = require("argon2");
const databaseConnect = require("./databaseconfig");
const Staff = require("../entries/staff");

passport.use(
  "staff.login",
  new localStrategy(
    {
      usernameField: "staffno",
      passwordField: "password",
      passReqToCallback: true,
    },
    async (req, staffno, password, done) => {
      try {
        const staffRepo = databaseConnect.getRepository(Staff);
        const foundStaff = await staffRepo.findOneBy({ staff_no: staffno });
        if (!foundStaff) {
          return done(null, false);
        }
        let verifyPassword = await argon.verify(foundStaff.password, password);
        if (!verifyPassword) {
          return done(null, false);
        } else {
          return done(null, foundStaff);
        }
      } catch (err) {
        console.log(err);
        return done(null, false, err.message);
      }
    }
  )
);

passport.serializeUser(function (user, done) {
  done(null, user.id);
});
passport.deserializeUser(async function (id, done) {
  const staffRepo = databaseConnect.getRepository(Staff);
  const foundStaff = await staffRepo.findOneBy({ id: id });
  return done(null, foundStaff);
});

module.exports = passport;
