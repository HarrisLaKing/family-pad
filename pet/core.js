// Sea-unicorn pet core: the pet's brain, ported line for line from ipod-pet/src/core.lua
// (2026-12-14, the iPod pet). Same numbers, same rules: the pet never dies, droopy recovers
// after one care action, a clock that goes backward or jumps 30+ days counts as no time.
// Plain old JavaScript on purpose (the Fire 7's Silk is old). Every number is an integer.
// Lua's % is a floor modulo and JavaScript's isn't, so every % here goes through mod().
(function (root) {
  var core = {};

  var HOUR = 3600;
  var DAY = 86400;
  var MAX_GAP = 30 * DAY;   // a clock jump bigger than this counts as no time passed
  var NAP = 3600;           // nap length, seconds
  var MISSED = 12 * HOUR;   // awake time away before "I missed you!"
  var KID_AT = 2 * DAY;     // awake age (since hatching) when baby becomes kid
  var GROWN_AT = 6 * DAY;   // ... and kid becomes grown
  var FLOOR = 10, CAP = 100;
  var SUM_MOD = 65521;

  // points lost per awake hour
  var RATE = { hunger: 8, happy: 6, clean: 4, energy: 5 };
  var STATS = ['hunger', 'happy', 'clean', 'energy'];

  function mod(a, n) { return ((a % n) + n) % n; }
  function floor(x) { return Math.floor(x); }
  function clamp(v) {
    if (v < FLOOR) return FLOOR;
    if (v > CAP) return CAP;
    return v;
  }

  // settings ---------------------------------------------------------------

  core.defaults_settings = function () {
    return { name: 'Luna', bedtime: 1170, wake: 420, sound: true, speed: 1 };
  };

  // time -------------------------------------------------------------------

  core.elapsed = function (prev, now, speed) {
    var d = now - prev;
    if (d < 0 || d > MAX_GAP) return 0;
    if (!speed || speed < 1) speed = 1;
    if (d > floor(MAX_GAP / speed)) return MAX_GAP;
    return d * speed;
  };

  core.is_night = function (m, settings) {
    var bed = settings.bedtime, wake = settings.wake;
    if (bed === wake) return false;
    if (bed > wake) return m >= bed || m < wake;
    return m >= bed && m < wake;
  };

  function awake_minutes(settings) {
    var bed = settings.bedtime, wake = settings.wake;
    if (bed === wake) return 1440;
    return 1440 - mod(wake - bed, 1440);
  }

  function awake_part(e, awake) {
    var q = floor(e / 1440);
    var r = mod(e, 1440);
    return q * awake + floor(r * awake / 1440);
  }

  // pet --------------------------------------------------------------------

  core.new_pet = function (now) {
    return { stage: 'egg', born: 0, hunger: 100, happy: 100, clean: 100,
             energy: 100, last: now, nap_until: 0, seq: 0, age: 0, carry: 0 };
  };

  core.hatch = function (pet, now) {
    pet.stage = 'baby';
    pet.born = now;
    pet.age = 0;
    pet.carry = 0;
    pet.last = now;
  };

  function stage_for(age) {
    if (age < KID_AT) return 'baby';
    if (age < GROWN_AT) return 'kid';
    return 'grown';
  }

  // Apply time since pet.last. Returns true if she was away 12+ awake hours.
  core.update = function (pet, now, m, settings) {
    var missed = false;
    if (pet.nap_until > 0 && pet.nap_until - now > NAP) pet.nap_until = now;
    if (pet.stage !== 'egg') {
      var e = core.elapsed(pet.last, now, settings.speed);
      if (e > 0) {
        var awake = awake_part(e, awake_minutes(settings));
        var total = pet.carry + awake;
        for (var i = 0; i < STATS.length; i++) {
          var k = STATS[i], r = RATE[k];
          var drop = floor(total * r / HOUR) - floor(pet.carry * r / HOUR);
          var v = pet[k] - drop;
          if (v < FLOOR) v = FLOOR;
          pet[k] = v;
        }
        pet.carry = mod(total, HOUR);
        if (pet.age < GROWN_AT) pet.age = pet.age + awake;
        if (pet.age > GROWN_AT) pet.age = GROWN_AT;
        pet.stage = stage_for(pet.age);
        missed = awake >= MISSED;
      }
    }
    if (pet.nap_until > 0 && now >= pet.nap_until) {
      pet.nap_until = 0;
      pet.energy = CAP;
    }
    pet.last = now;
    return missed;
  };

  core.mood = function (pet, now, m, settings) {
    if (core.is_night(m, settings) || pet.nap_until > now) return 'sleeping';
    if (pet.hunger <= 20 || pet.happy <= 20 || pet.clean <= 20 || pet.energy <= 20) return 'droopy';
    if (pet.hunger < 50) return 'hungry';
    if (pet.clean < 50) return 'dirty';
    if (pet.energy < 40) return 'sleepy';
    return 'happy';
  };

  function lift_droopy(pet) {
    for (var i = 0; i < STATS.length; i++) if (pet[STATS[i]] <= 20) pet[STATS[i]] = 21;
  }

  core.feed = function (pet, now) { pet.hunger = CAP; pet.happy = clamp(pet.happy + 5); lift_droopy(pet); };
  core.play = function (pet, now) { pet.happy = CAP; pet.energy = clamp(pet.energy - 10); lift_droopy(pet); };
  core.bath = function (pet, now) { pet.clean = CAP; lift_droopy(pet); };
  core.nap = function (pet, now) { pet.nap_until = now + NAP; };
  core.wake = function (pet, now) {
    if (pet.nap_until > 0) { pet.nap_until = 0; pet.energy = CAP; return true; }
    return false;
  };

  // save -------------------------------------------------------------------

  var FIELDS = ['stage', 'born', 'hunger', 'happy', 'clean', 'energy',
                'last', 'nap_until', 'seq', 'age', 'carry'];
  var STAGES = { egg: true, baby: true, kid: true, grown: true };

  function checksum(body) {
    var sum = 0;
    for (var i = 0; i < body.length; i++) sum = mod(sum + body.charCodeAt(i), SUM_MOD);
    return sum;
  }

  core.serialize = function (pet) {
    pet.seq = pet.seq + 1;
    var body = '';
    for (var i = 0; i < FIELDS.length; i++) body += FIELDS[i] + '=' + String(pet[FIELDS[i]]) + '\n';
    return body + 'sum=' + checksum(body) + '\n';
  };

  core.parse_save = function (text) {
    if (typeof text !== 'string') return null;
    var mm = text.match(/^([\s\S]*?\n)sum=(\d+)\n$/);
    if (!mm || Number(mm[2]) !== checksum(mm[1])) return null;
    var raw = {}, lines = mm[1].split('\n');
    for (var i = 0; i < lines.length - 1; i++) {
      var kv = lines[i].match(/^([A-Za-z0-9_]+)=(.*)$/);
      if (!kv) return null;
      raw[kv[1]] = kv[2];
    }
    var pet = {};
    for (var j = 0; j < FIELDS.length; j++) {
      var k = FIELDS[j], v = raw[k];
      if (v === undefined) return null;
      if (k === 'stage') {
        if (!STAGES.hasOwnProperty(v)) return null;
        pet.stage = v;
      } else {
        if (!/^-?\d+$/.test(v)) return null;
        pet[k] = Number(v);
      }
    }
    for (var s = 0; s < STATS.length; s++) pet[STATS[s]] = clamp(pet[STATS[s]]);
    return pet;
  };

  core.pick_save = function (text_a, text_b, now) {
    var a = core.parse_save(text_a), b = core.parse_save(text_b);
    if (a && b) return b.seq > a.seq ? [b, 'b'] : [a, 'a'];
    if (a) return [a, 'a'];
    if (b) return [b, 'b'];
    return [core.new_pet(now), 'a'];
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  else root.PetCore = core;
})(this);
