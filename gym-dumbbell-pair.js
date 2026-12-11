// Asset: gym_dumbbell_pair | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial-grade rubber-encased dumbbell pair with knurled chrome handles, weight medallions, and optional floor cradle mat.

export const meta = {
  id: 'gym_dumbbell_pair',
  name: 'Gym Dumbbell Pair',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'customizable_colorway', 'adjustable_weight'],
  sceneTags: ['gym', 'fitness', 'dumbbell', 'weights', 'workout', 'rubber', 'steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left dumbbell knurled handle center for character hand pickup or equipment pairing',
    grip_r: 'Right dumbbell knurled handle center for character hand pickup or equipment pairing',
    tabletop_center: 'Center surface between the dumbbell pair for gym chalk or small fitness props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_rubber_chrome',
      options: ['pro_rubber_chrome', 'olympic_crimson', 'studio_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    weightTier: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    plateProfile: {
      type: 'select',
      group: 'structure',
      default: 'hex_pro',
      options: ['hex_pro', 'round_urethane']
    },
    hasFloorCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro 20kg Hex Pair',
      values: { colorway: 'pro_rubber_chrome', accentColor: '', weightTier: 2, plateProfile: 'hex_pro', hasFloorCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 10kg Floor Pair',
      values: { colorway: 'studio_teal', accentColor: '', weightTier: 1, plateProfile: 'hex_pro', hasFloorCradle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 30kg Urethane Set',
      values: { colorway: 'olympic_crimson', accentColor: '', weightTier: 3, plateProfile: 'round_urethane', hasFloorCradle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Studio Glow Pair',
      values: { colorway: 'pro_rubber_chrome', accentColor: '#00E5FF', weightTier: 2, plateProfile: 'round_urethane', hasFloorCradle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Free-Floor 30kg Hex Pair',
      values: { colorway: 'olympic_crimson', accentColor: '#FF9E2C', weightTier: 3, plateProfile: 'hex_pro', hasFloorCradle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'gym_kettlebell_set',
    'tiered_dumbbell_rack',
    'olympic_barbell_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_rubber_chrome', 'olympic_crimson', 'studio_teal'], 'pro_rubber_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const weightTier = clampInt(options.weightTier, 1, 3, 2);
  const plateProfile = pick(options.plateProfile, ['hex_pro', 'round_urethane'], 'hex_pro');
  const hasFloorCradle = options.hasFloorCradle !== undefined ? Boolean(options.hasFloorCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, weightTier, plateProfile, hasFloorCradle, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pro_rubber_chrome: { rubber: '#2B3038', matRubber: '#20242B', chrome: '#C4CED8', steel: '#525964', accent: '#FF9E2C', glow: '#FF9E2C' },
    olympic_crimson:   { rubber: '#2A2D34', matRubber: '#1E2128', chrome: '#BCC6D2', steel: '#464D58', accent: '#C93B4B', glow: '#FF3B6B' },
    studio_teal:       { rubber: '#313942', matRubber: '#222830', chrome: '#CAD4DE', steel: '#56616E', accent: '#2FA4A9', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_rubber_chrome;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);
  const kgLabel = `${weightTier * 10} KG`;

  const tierIdx = weightTier - 1;
  const rHead = (0.072 + tierIdx * 0.016) * S;
  const headThick = (0.076 + tierIdx * 0.018) * S;
  const headBevel = 0.011 * S;
  const handleLen = (0.145 + tierIdx * 0.010) * S;
  const rBarMid = 0.019 * S;
  const rBarNeck = 0.0155 * S;
  const rCollar = 0.029 * S;
  const collarThick = 0.018 * S;
  const rCap = rHead * 0.56;
  const capThick = 0.014 * S;
  const headCenterZ = handleLen * 0.5 + headThick * 0.5;
  const headHalfH = plateProfile === 'hex_pro'
    ? (rHead - headBevel) * 0.8660254 + headBevel
    : rHead;
  const totalLen = handleLen + headThick * 2 + capThick;
  const pairSep = rHead * 2.55;
  const matH = 0.026 * S;
  const saddleFloorH = 0.012 * S;
  const matW = pairSep + rHead * 2.55;
  const matD = totalLen + 0.14 * S;
  const barCenterY = hasFloorCradle
    ? matH + saddleFloorH + headHalfH - 0.003 * S
    : headHalfH;

  const L = strictLayout({
    S,
    rHead,
    headThick,
    headBevel,
    handleLen,
    rBarMid,
    rBarNeck,
    rCollar,
    collarThick,
    rCap,
    capThick,
    headCenterZ,
    headHalfH,
    totalLen,
    pairSep,
    matH,
    saddleFloorH,
    matW,
    matD,
    barCenterY
  });

  const matRubber = makeMat('mat_db_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matMatRubber = makeMat('mat_db_floor_mat', 'secondary_trim', {
    color: pal.matRubber,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_db_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_db_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matAccent = makeMat('mat_db_accent', 'secondary_trim', {
    color: accentHex,
    roughness: 0.42,
    metalness: 0.14
  });
  const matGlow = makeMat('mat_db_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matWeightDecal = makeCanvasDecal('mat_db_weight_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#8A96A6';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 28, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(kgLabel, cx, cy - 8, w * 0.64);

    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRO SERIES', cx, cy + 46, w * 0.56);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.22
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_rubber_chrome;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_db_rubber) matByName.mat_db_rubber.color.set(p.rubber);
    if (matByName.mat_db_floor_mat) matByName.mat_db_floor_mat.color.set(p.matRubber);
    if (matByName.mat_db_chrome) matByName.mat_db_chrome.color.set(p.chrome);
    if (matByName.mat_db_steel) matByName.mat_db_steel.color.set(p.steel);
    if (matByName.mat_db_accent) matByName.mat_db_accent.color.set(aHex);
    if (matByName.mat_db_glow) {
      matByName.mat_db_glow.color.set(gHex);
      setDayEmissive(matByName.mat_db_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_db_glow, gHex, 1.45);
    }
  });

  const makeHex2D = (rad) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const halfSpan = L.handleLen * 0.5 + 0.025 * S;
  const handleGeo = makeLatheProfile([
    [0, -halfSpan],
    [L.rBarNeck * 1.15, -halfSpan],
    [L.rBarNeck, -L.handleLen * 0.42],
    [L.rBarMid * 0.92, -L.handleLen * 0.24],
    [L.rBarMid, 0],
    [L.rBarMid * 0.92, L.handleLen * 0.24],
    [L.rBarNeck, L.handleLen * 0.42],
    [L.rBarNeck * 1.15, halfSpan],
    [0, halfSpan]
  ], 14);

  const gripRingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBarMid + 0.003 * S, -0.008 * S],
    [L.rBarMid + 0.004 * S, 0],
    [L.rBarMid + 0.003 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);

  const collarGeo = makeLatheProfile([
    [0, -L.collarThick * 0.5],
    [L.rCollar * 0.78, -L.collarThick * 0.5],
    [L.rCollar, -L.collarThick * 0.18],
    [L.rCollar, L.collarThick * 0.28],
    [L.rCollar * 0.86, L.collarThick * 0.5],
    [0, L.collarThick * 0.5]
  ], 14);

  const headGeo = plateProfile === 'hex_pro'
    ? makeBeveledExtrude(makeHex2D(L.rHead - L.headBevel), L.headThick - L.headBevel * 2, L.headBevel, {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 2,
      bevelHighlight: 0.14
    })
    : makeLatheProfile([
      [0, -L.headThick * 0.5],
      [L.rHead - L.headBevel, -L.headThick * 0.5],
      [L.rHead, -L.headThick * 0.5 + L.headBevel],
      [L.rHead, L.headThick * 0.5 - L.headBevel],
      [L.rHead - L.headBevel, L.headThick * 0.5],
      [0, L.headThick * 0.5]
    ], 18);

  const stripeGeo = plateProfile === 'hex_pro'
    ? makeBeveledExtrude(makeHex2D(L.rHead - L.headBevel + 0.005 * S), L.headThick * 0.20, 0.0035 * S, {
      axis: 'z',
      cornerRadius: 0.009 * S,
      bevelSegments: 1
    })
    : makeLatheProfile([
      [0, -L.headThick * 0.12],
      [L.rHead + 0.0045 * S, -L.headThick * 0.12],
      [L.rHead + 0.0055 * S, 0],
      [L.rHead + 0.0045 * S, L.headThick * 0.12],
      [0, L.headThick * 0.12]
    ], 18);

  const capGeo = makeLatheProfile([
    [0, -L.capThick * 0.5],
    [L.rCap, -L.capThick * 0.5],
    [L.rCap, L.capThick * 0.25],
    [L.rCap - 0.006 * S, L.capThick * 0.5],
    [0, L.capThick * 0.5]
  ], 16);

  const rimStudGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);

  const dbGroups = [];
  for (const [dIdx, sgn] of [-1, 1].entries()) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dbGroup = markNamedPart(makeGroup(`dumbbell_${tag}_group`));

    const handle = markNamedPart(makeMesh(`db_${tag}_handle`, handleGeo, matChrome));
    handle.rotation.x = Math.PI * 0.5;
    dbGroup.add(handle);

    const gripRing = makeMesh(`db_${tag}_grip_ring`, gripRingGeo, matAccent);
    gripRing.rotation.x = Math.PI * 0.5;
    dbGroup.add(gripRing);

    for (const endSgn of [-1, 1]) {
      const endTag = endSgn > 0 ? 'f' : 'b';
      const zHead = endSgn * L.headCenterZ;

      const collar = makeMesh(`db_${tag}_collar_${endTag}`, collarGeo, matSteel);
      collar.rotation.x = endSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      collar.position.set(0, 0, endSgn * (L.handleLen * 0.5 + 0.002 * S));
      dbGroup.add(collar);

      const head = markNamedPart(makeMesh(`db_${tag}_head_${endTag}`, headGeo, matRubber));
      if (plateProfile === 'round_urethane') head.rotation.x = Math.PI * 0.5;
      head.position.set(0, 0, zHead);
      dbGroup.add(head);

      const stripe = makeMesh(`db_${tag}_stripe_${endTag}`, stripeGeo, nightMode ? matGlow : matAccent);
      if (plateProfile === 'round_urethane') stripe.rotation.x = Math.PI * 0.5;
      stripe.position.set(0, 0, zHead);
      dbGroup.add(stripe);

      const cap = makeMesh(`db_${tag}_cap_${endTag}`, capGeo, matSteel);
      cap.rotation.x = endSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      cap.position.set(0, 0, endSgn * (L.headCenterZ + L.headThick * 0.5 + L.capThick * 0.18));
      dbGroup.add(cap);

      const decalDiam = L.rCap * 1.66;
      mountSurfaceDecal(`db_${tag}_decal_${endTag}`, cap, matWeightDecal, [decalDiam, decalDiam], {
        face: endSgn > 0 ? '+z' : '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: dbGroup
      });

      const stud = makeMesh(`db_${tag}_top_stud_${endTag}`, rimStudGeo, matChrome);
      stud.position.set(0, L.headHalfH - 0.002 * S, zHead);
      dbGroup.add(stud);
    }

    addSocket(`grip_${tag}`, dbGroup, [0, 0, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup'],
      provides: 'tool'
    });

    if (hasFloorCradle) {
      dbGroup.position.set(sgn * L.pairSep * 0.5, L.barCenterY, 0);
    } else {
      const yawOff = dIdx === 0 ? 0.14 : -0.18;
      const zOff = dIdx === 0 ? 0.025 * S : -0.025 * S;
      dbGroup.position.set(sgn * L.pairSep * 0.52, L.barCenterY, zOff);
      dbGroup.rotation.y = yawOff;
    }

    animGroup.add(dbGroup);
    dbGroups.push(dbGroup);
  }

  handleGeo.dispose();
  gripRingGeo.dispose();
  collarGeo.dispose();
  headGeo.dispose();
  stripeGeo.dispose();
  capGeo.dispose();
  rimStudGeo.dispose();

  if (hasFloorCradle) {
    const matBaseGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.012 * S, 2, 2.55);
    const matBase = markNamedPart(makeMesh('cradle_mat_base', matBaseGeo, matMatRubber));
    matBase.position.set(0, L.matH * 0.5, 0);
    animGroup.add(matBase);
    matBaseGeo.dispose();

    const deckGeo = makeRecessedPanel(L.matW - 0.036 * S, 0.014 * S, L.matD - 0.036 * S, 0.028 * S, 0.007 * S, 0.004 * S, { upAxis: '+y' });
    const deck = markNamedPart(makeMesh('cradle_deck_frame', deckGeo, matRubber));
    deck.position.set(0, L.matH + 0.003 * S, 0);
    animGroup.add(deck);
    deckGeo.dispose();

    const sHalfW = L.rHead * 1.06;
    const sWallW = 0.022 * S;
    const sSideH = L.rHead * 0.42;
    const sInnerW = L.rHead * 0.52;
    const saddleGeo = makeBeveledExtrude([
      [-sHalfW, 0],
      [sHalfW, 0],
      [sHalfW, sSideH],
      [sHalfW - sWallW, sSideH],
      [sInnerW, L.saddleFloorH],
      [-sInnerW, L.saddleFloorH],
      [-sHalfW + sWallW, sSideH],
      [-sHalfW, sSideH]
    ], L.headThick * 0.78, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 1
    });

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const saddle = makeMesh(`cradle_saddle_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, saddleGeo, matRubber);
        saddle.position.set(sx * L.pairSep * 0.5, L.matH - 0.004 * S, sz * L.headCenterZ);
        animGroup.add(saddle);
      }
    }
    saddleGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.012 * S, 0.064 * S, 0.004 * S, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cx = sx * (L.matW * 0.5 - 0.044 * S);
        const cz = sz * (L.matD * 0.5 - 0.044 * S);
        const plate = makeMesh(`cradle_corner_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matSteel);
        plate.position.set(cx, L.matH + 0.007 * S, cz);
        const bolt = makeMesh(`cradle_bolt_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
        bolt.position.set(cx, L.matH + 0.014 * S, cz);
        animGroup.add(plate, bolt);
      }
    }
    cornerGeo.dispose();
    boltGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW * 0.62, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    const ledGeo = makeRoundedBox(L.matW * 0.44, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const fb = sz > 0 ? 'f' : 'b';
      const trim = makeMesh(`cradle_trim_${fb}`, trimGeo, matSteel);
      trim.position.set(0, L.matH * 0.52, sz * (L.matD * 0.5 + 0.002 * S));
      const led = makeMesh(`cradle_led_${fb}`, ledGeo, matGlow, false);
      led.position.set(0, L.matH * 0.52, sz * (L.matD * 0.5 + 0.012 * S));
      animGroup.add(trim, led);
    }
    trimGeo.dispose();
    ledGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.8));
    const plaque = markNamedPart(makeMesh('cradle_spec_plaque', plaqueGeo, matSteel));
    plaque.position.set(0, L.matH + 0.006 * S, L.matD * 0.34);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`${kgLabel} PAIR`, w * 0.5, h * 0.42, w * 0.80);
      ctx2d.fillStyle = accentHex;
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('GYM FITNESS', w * 0.5, h * 0.74, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });

    mountSurfaceDecal('cradle_plaque_decal', plaque, matPlaqueDecal, [0.098 * S, 0.044 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('tabletop_center', animGroup, [0, hasFloorCradle ? L.matH + 0.006 * S : 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  if (hasFloorCradle) {
    addAutoCollider(animGroup, {
      name: 'col_dumbbell_pair_set',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  } else {
    addAutoCollider(dbGroups[0], {
      name: 'col_dumbbell_l',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
    addAutoCollider(dbGroups[1], {
      name: 'col_dumbbell_r',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}