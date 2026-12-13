const User = require('../models/User');

// Jobs created from the admin panel are owned by an admin account. The public
// UI shows these differently (no in-app "Apply Now") so the flag is resolved
// dynamically instead of being stored on every job document.
async function getAdminEmployerIds() {
  const admins = await User.find({ role: 'admin' }).select('_id').lean();
  return new Set(admins.map((admin) => String(admin._id)));
}

function withAdminPostingFlag(data, adminIds) {
  return {
    ...data,
    postedByAdmin: adminIds ? adminIds.has(String(data.employer)) : false,
  };
}

module.exports = { getAdminEmployerIds, withAdminPostingFlag };
