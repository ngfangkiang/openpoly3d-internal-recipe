// Asset: siege_shield_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Mobile medieval pavise mantlet cart with spoked siege wheels, hinged firing shutter, and ram plow.
export const meta = {
  id: 'siege_shield_cart',
  name: 'Siege Shield Cart',
  pack: 'military_tactics',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16A_wheeled_aircraft',
  rigClass: 'wheeled_vehicle',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['driveable_vehicle', 'mobile_cover', 'openable_shutter', 'siege_ram'],
  sceneTags: ['siege', 'medieval', 'shield', 'cart', 'mantlet', 'military', 'tactical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    driver_seat: 'Rear operator station between push handles behind the armored pavise wall',
    turret_muzzle: 'Front firing embrasure loophole for crossbow bolts or siege projectiles',
    cargo_slot_1: 'Rear deck platform slot for supply crates, shields, or ammo bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_citadel',
      options: ['iron_citadel', 'royal_crimson', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.8,
      max: 2.5,
      step: 0.1
    },
    hasRamSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Iron Citadel Mantlet',
      values: { colorway: 'iron_citadel', accentColor: '', cartLength: 2.1, hasRamSpikes: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Scout Pavise',
      values: { colorway: 'nordic_ash', accentColor: '', cartLength: 1.8, hasRamSpikes: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Royal Assault Ram Open',
      values: { colorway: 'royal_crimson', accentColor: '', cartLength: 2.5, hasRamSpikes: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Siege Lantern',
      values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', cartLength: 2.2, hasRamSpikes: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Supply Cart',
      values: { colorway: 'royal_crimson', accentColor: '#00E5FF', cartLength: 2.3, hasRamSpikes: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_battering_ram',
    'medieval_ballista_cart',
    'ironbound_ammo_wagon',
    'fortified_siege_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, makeBeveledExtrude, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_citadel', 'royal_crimson', 'nordic_ash'], 'iron_citadel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 1.8, 2.5, 2.1);
  const hasRamSpikes = options.hasRamSpikes !== undefined ? Boolean(options.hasRamSpikes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, cartLength, hasRamSpikes, openAmount, nightMode, scale: S });

  inferHeroMechVehicleRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    iron_citadel: { wood: '#8B5A34', darkWood: '#5D3B20', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F6FD6', leather: '#5A3A22', light: '#FF9E2C' },
    royal_crimson: { wood: '#7E4A28', darkWood: '#4E2C18', iron: '#323842', brass: '#E2B452', cloth: '#C93B4B', leather: '#4C2E1B', light: '#FFAE42' },
    nordic_ash: { wood: '#9A7D5E', darkWood: '#66503B', iron: '#434B56', brass: '#C49A48', cloth: '#3B8C5A', leather: '#523B29', light: '#FFA73B' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_citadel;
  const lightHex = resolveHex(accentColor, pal.light);

  const length = cartLength * S;
  const frameW = 1.14 * S;
  const rWheel = 0.36 * S;
  const tireW = 0.13 * S;
  const trackHalfW = 0.76 * S;
  const frontAxleZ = length * 0.28;
  const rearAxleZ = -length * 0.30;
  const deckY = rWheel + 0.10 * S;
  const shieldW = 1.72 * S;
  const shieldH = 1.78 * S;
  const shieldThick = 0.11 * S;
  const shieldTiltRad = 0.26;
  const shieldPivotY = 0.28 * S;
  const shieldPivotZ = length * 0.44;
  const slitLocalY = 1.18 * S;
  const slitW = 0.48 * S;
  const slitH = 0.22 * S;

  const L = strictLayout({
    S, length, frameW, rWheel, tireW, trackHalfW,
    frontAxleZ, rearAxleZ, deckY,
    shieldW, shieldH, shieldThick, shieldTiltRad,
    shieldPivotY, shieldPivotZ, slitLocalY, slitW, slitH
  });

  const matWood = makeMat('mat_siege_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
  const matDarkWood = makeMat('mat_siege_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.82, metalness: 0.02, weathering: 'subtle' });
  const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
  const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
  const matLeather = makeMat('mat_siege_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x' });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
  const matLantern = makeMat('mat_siege_lantern', 'emissive_core', {
    color: lightHex, roughness: 0.14, metalness: 0.06,
    emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
    nightEmissive: lightHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
    const lx = rHex(applied.accentColor, p.light);
    if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
    if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
    if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
    if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
    if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
    if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_siege_lantern) {
      matByName.mat_siege_lantern.color.set(lx);
      setDayEmissive(matByName.mat_siege_lantern, lx, 0.25);
      setNightEmissive(matByName.mat_siege_lantern, lx, 1.55);
    }
  });

  const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
    role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
  }));

  // 1. Heavy Timber Chassis Frame & Deck
  const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, L.length * 0.94, 0.014 * S, 2, 2.4));
  for (const sgn of [-1, 1]) {
    const beam = makeMesh(`chassis_stringer_${sgn > 0 ? 'l' : 'r'}`, stringerGeo, matDarkWood);
    beam.position.set(sgn * (L.frameW * 0.5 - 0.06 * S), L.deckY - 0.05 * S, -0.04 * S);
    chassisPivot.add(beam);
  }
  stringerGeo.dispose();

  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.06 * S, 0.10 * S, 0.12 * S, 0.012 * S, 2, 2.4));
  for (const [idx, cz] of [[1, L.frontAxleZ], [2, -0.02 * S], [3, L.rearAxleZ]]) {
    const cross = makeMesh(`chassis_crossbeam_${idx}`, crossGeo, matDarkWood);
    cross.position.set(0, L.deckY - 0.08 * S, cz);
    chassisPivot.add(cross);
  }
  crossGeo.dispose();

  const plankCount = 5;
  const plankW = (L.frameW - 0.06 * S) / plankCount - 0.008 * S;
  const plankGeo = makeRoundedBox(plankW, 0.045 * S, L.length * 0.82, 0.008 * S, 2, 2.3);
  for (let i = 0; i < plankCount; i++) {
    const px = -L.frameW * 0.5 + 0.03 * S + (i + 0.5) * ((L.frameW - 0.06 * S) / plankCount);
    const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
    plank.position.set(px, L.deckY + 0.024 * S, -0.06 * S);
    plank.rotation.z = (rand() - 0.5) * 0.016;
    chassisPivot.add(plank);
  }
  plankGeo.dispose();

  // Rear push handles with leather wraps & iron ferrules
  const handleLen = 0.54 * S;
  const handleGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, handleLen * 0.65], [0.028 * S, handleLen * 0.96], [0, handleLen]
  ], 10);
  handleGeo.rotateX(-Math.PI * 0.5);
  const wrapGeo = makeLatheProfile([
    [0.033 * S, 0], [0.036 * S, 0.02 * S], [0.036 * S, 0.16 * S], [0.033 * S, 0.18 * S]
  ], 10);
  wrapGeo.rotateX(-Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (L.frameW * 0.5 - 0.06 * S);
    const handle = makeMesh(`push_handle_${tag}`, handleGeo, matWood);
    handle.position.set(hx, L.deckY + 0.08 * S, -L.length * 0.44);
    handle.rotation.x = 0.24;
    const wrap = makeMesh(`push_grip_${tag}`, wrapGeo, matLeather);
    wrap.position.set(hx, L.deckY + 0.16 * S, -L.length * 0.44 - 0.30 * S);
    wrap.rotation.x = 0.24;
    chassisPivot.add(handle, wrap);
  }
  handleGeo.dispose();
  wrapGeo.dispose();

  // 2. Sloped Armored Pavise Shield Wall (+Z Front)
  const shieldWallGroup = makeGroup('shield_wall_group');
  shieldWallGroup.position.set(0, L.shieldPivotY, L.shieldPivotZ);
  shieldWallGroup.rotation.x = -L.shieldTiltRad;
  chassisPivot.add(shieldWallGroup);

  const shieldToChassis = (x, yLoc, zLoc) => [
    x,
    L.shieldPivotY + yLoc * Math.cos(L.shieldTiltRad) + zLoc * Math.sin(L.shieldTiltRad),
    L.shieldPivotZ - yLoc * Math.sin(L.shieldTiltRad) + zLoc * Math.cos(L.shieldTiltRad)
  ];

  // 5 heavy beveled vertical shield planks with central cutout window for firing slit
  const sPlankCount = 5;
  const sPlankStep = L.shieldW / sPlankCount;
  const fullPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(sPlankStep - 0.010 * S, L.shieldH, L.shieldThick, 0.014 * S, 2, 2.35));
  const lowerCenterH = L.slitLocalY - L.slitH * 0.5;
  const upperCenterH = L.shieldH - (L.slitLocalY + L.slitH * 0.5);
  const lowPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(sPlankStep - 0.010 * S, lowerCenterH, L.shieldThick, 0.012 * S, 2, 2.35));
  const topPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(sPlankStep - 0.010 * S, upperCenterH, L.shieldThick, 0.012 * S, 2, 2.35));

  let heroShieldPlank = null;
  for (let i = 0; i < sPlankCount; i++) {
    const px = -L.shieldW * 0.5 + (i + 0.5) * sPlankStep;
    const tiltZ = (rand() - 0.5) * 0.014;
    if (i === 2) {
      const lowP = markNamedPart(makeMesh('shield_center_lower', lowPlankGeo, matWood));
      lowP.position.set(px, lowerCenterH * 0.5, 0);
      const topP = makeMesh('shield_center_upper', topPlankGeo, matWood);
      topP.position.set(px, L.slitLocalY + L.slitH * 0.5 + upperCenterH * 0.5, 0);
      shieldWallGroup.add(lowP, topP);
      heroShieldPlank = lowP;
    } else {
      const pMesh = makeMesh(`shield_plank_${i + 1}`, fullPlankGeo, i % 2 === 0 ? matWood : matDarkWood);
      pMesh.position.set(px, L.shieldH * 0.5, 0);
      pMesh.rotation.z = tiltZ;
      shieldWallGroup.add(pMesh);
    }
  }
  fullPlankGeo.dispose();
  lowPlankGeo.dispose();
  topPlankGeo.dispose();

  // Horizontal wrought-iron reinforcing bands + domed brass rivets
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.05 * S, 0.095 * S, L.shieldThick + 0.032 * S, 0.012 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
  for (const [bIdx, by] of [[1, 0.22 * S], [2, 0.90 * S], [3, L.shieldH - 0.14 * S]]) {
    const band = markNamedPart(makeMesh(`shield_iron_band_${bIdx}`, bandGeo, matIron));
    band.position.set(0, by, 0.004 * S);
    shieldWallGroup.add(band);
    for (const rx of [-0.72 * S, -0.36 * S, 0.36 * S, 0.72 * S]) {
      const rev = makeMesh(`shield_rivet_${bIdx}_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx * 100))}`, rivetGeo, matBrass);
      rev.position.set(rx, by, L.shieldThick * 0.5 + 0.022 * S);
      shieldWallGroup.add(rev);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Angled side cheek armor wings wrapping backward (-Z) to protect flanks
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.shieldH * 0.88, 0.44 * S, 0.012 * S, 2, 2.4));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`shield_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matDarkWood);
    cheek.position.set(sgn * (L.shieldW * 0.5 - 0.01 * S), L.shieldH * 0.48, -0.18 * S);
    cheek.rotation.y = sgn * 0.28;
    shieldWallGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Recessed iron embrasure frame around firing slit + crossbow rest bar
  const slitFrameGeo = makeRecessedPanel(L.slitW + 0.12 * S, L.slitH + 0.10 * S, L.shieldThick + 0.04 * S, 0.048 * S, 0.04 * S, 0.008 * S, { omitBack: true });
  const slitFrame = markNamedPart(makeMesh('embrasure_frame', slitFrameGeo, matIron));
  slitFrame.position.set(0, L.slitLocalY, 0.012 * S);
  shieldWallGroup.add(slitFrame);
  slitFrameGeo.dispose();

  const restBar = makeMesh('crossbow_rest_bar', makeRoundedBox(L.slitW * 0.88, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.5), matBrass);
  restBar.position.set(0, L.slitLocalY - L.slitH * 0.5 - 0.01 * S, -0.05 * S);
  shieldWallGroup.add(restBar);

  // Articulated Firing Shutter (zeroed rest pose, opens upward around -X)
  const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', shieldWallGroup, [0, L.slitLocalY + L.slitH * 0.5 + 0.025 * S, L.shieldThick * 0.5 + 0.032 * S], {
    role: 'firing_shutter', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_offset', { rot: [-openAmount * 1.38, 0, 0] });
  const shutterPlate = markNamedPart(makeMesh('firing_shutter_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.08 * S, L.slitH + 0.06 * S, 0.036 * S, 0.008 * S, 2, 2.6)), matIron));
  shutterPlate.position.set(0, -(L.slitH * 0.5 + 0.025 * S), 0.016 * S);
  const shutterHandle = makeMesh('firing_shutter_handle', makeRoundedBox(0.16 * S, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.6), matBrass);
  shutterHandle.position.set(0, -(L.slitH + 0.015 * S), 0.042 * S);
  shutterOffset.add(shutterPlate, shutterHandle);

  const hingeGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.075 * S, 8);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`shutter_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    knuckle.position.set(sgn * 0.16 * S, L.slitLocalY + L.slitH * 0.5 + 0.025 * S, L.shieldThick * 0.5 + 0.032 * S);
    shieldWallGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 512px Heraldic Shield Emblem Decal on Front Center Shield Face
  const matHeraldry = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
    });
    ctx2d.strokeStyle = pal.iron;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
  if (heroShieldPlank) {
    mountSurfaceDecal('shield_heraldic_crest', heroShieldPlank, matHeraldry, [0.46 * S, 0.46 * S], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.006 * S,
      parent: shieldWallGroup
    });
  }

  // Overhead Arrow-Deflecting Timber Roof Canopy (Top-Down Hero Detail)
  const roofGroup = makeGroup('shield_roof_canopy');
  roofGroup.position.set(0, L.shieldH - 0.04 * S, -0.34 * S);
  roofGroup.rotation.x = 0.34;
  shieldWallGroup.add(roofGroup);

  const roofDeck = markNamedPart(makeMesh('overhead_arrow_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.06 * S, 0.075 * S, 0.88 * S, 0.014 * S, 2, 2.35)), matWood));
  roofGroup.add(roofDeck);
  const roofStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.095 * S, 0.90 * S, 0.010 * S, 1, 2.6));
  for (const [rIdx, rx] of [[1, -0.62 * S], [2, 0], [3, 0.62 * S]]) {
    const rStrap = makeMesh(`roof_iron_strap_${rIdx}`, roofStrapGeo, matIron);
    rStrap.position.set(rx, 0.006 * S, 0);
    roofGroup.add(rStrap);
  }
  roofStrapGeo.dispose();

  // 3. Structural Knob: Front Iron Ramming Plow & Forged Spikes
  if (hasRamSpikes) {
    const ramBeam = markNamedPart(makeMesh('front_ram_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.04 * S, 0.16 * S, 0.15 * S, 0.016 * S, 2, 2.6)), matIron));
    ramBeam.position.set(0, 0.08 * S, L.shieldThick * 0.5 + 0.06 * S);
    shieldWallGroup.add(ramBeam);

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.052 * S, 0.34 * S, 6)));
    spikeGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
      const sx = -0.68 * S + i * 0.34 * S;
      const spike = makeMesh(`ram_spike_${i + 1}`, spikeGeo, matIron);
      spike.position.set(sx, 0.08 * S, L.shieldThick * 0.5 + 0.24 * S);
      shieldWallGroup.add(spike);
    }
    spikeGeo.dispose();
  }

  // 4. Rear Structural Diagonal A-Frame Braces (Back 3/4 Polish)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xBrace = sgn * (L.frameW * 0.5 - 0.06 * S);
    const pTop = shieldToChassis(xBrace, 1.38 * S, -L.shieldThick * 0.45);
    const pMid = shieldToChassis(xBrace, 0.68 * S, -L.shieldThick * 0.45);
    makeStrutBetween(`rear_brace_main_${tag}`, [xBrace, L.deckY, -L.length * 0.28], pTop, 0.052 * S, matDarkWood, { embed: 0.03 * S, parent: chassisPivot });
    makeStrutBetween(`rear_brace_lower_${tag}`, [xBrace, L.deckY, 0.08 * S], pMid, 0.042 * S, matDarkWood, { embed: 0.025 * S, parent: chassisPivot });
  }
  const rearCrossBraceY = L.deckY + 0.56 * S;
  makeStrutBetween('rear_brace_tiebar', [-(L.frameW * 0.5 - 0.06 * S), rearCrossBraceY, 0.05 * S], [L.frameW * 0.5 - 0.06 * S, rearCrossBraceY, 0.05 * S], 0.038 * S, matIron, { embed: 0.025 * S, parent: chassisPivot });

  // 5. Rear Articulated Ammo Crate & Hero Asymmetry Props (Quiver Rack + Hanging Lantern)
  const crateW = 0.56 * S;
  const crateH = 0.28 * S;
  const crateD = 0.36 * S;
  const cratePos = [-0.20 * S, L.deckY + 0.04 * S + crateH * 0.5, -0.08 * S];
  const crateBase = markNamedPart(makeMesh('rear_ammo_crate', makeRecessedPanel(crateW, crateH, crateD, 0.035 * S, crateH * 0.68, 0.010 * S, { upAxis: '+y' }), matWood));
  crateBase.position.set(cratePos[0], cratePos[1], cratePos[2]);
  chassisPivot.add(crateBase);

  const rearLidPivot = markNamedPart(mountPivotAtLocal('rear_lid_pivot', chassisPivot, [cratePos[0], cratePos[1] + crateH * 0.5, cratePos[2] - crateD * 0.5], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const rearLidOffset = makeOffsetGroup(rearLidPivot, 'rear_lid_offset', { rot: [-openAmount * 1.25, 0, 0] });
  const crateLid = makeMesh('ammo_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.02 * S, 0.045 * S, crateD + 0.02 * S, 0.008 * S, 1, 2.5)), matDarkWood);
  crateLid.position.set(0, 0.022 * S, crateD * 0.5);
  const crateLatch = makeMesh('ammo_crate_latch', makeRoundedBox(0.08 * S, 0.06 * S, 0.024 * S, 0.005 * S, 1, 2.6), matBrass);
  crateLatch.position.set(0, -0.01 * S, crateD + 0.014 * S);
  rearLidOffset.add(crateLid, crateLatch);

  // Asymmetric Left (+X): Leather Bolt Quiver with Feathered Crossbow Bolts
  const quiverGroup = makeGroup('bolt_quiver_rack');
  quiverGroup.position.set(0.38 * S, L.deckY + 0.28 * S, 0.14 * S);
  quiverGroup.rotation.set(0.18, 0, -0.14);
  chassisPivot.add(quiverGroup);

  const quiverGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.095 * S, 0.36 * S], [0.082 * S, 0.38 * S], [0.065 * S, 0.36 * S]], 10);
  quiverGroup.add(markNamedPart(makeMesh('leather_bolt_quiver', quiverGeo, matLeather)));
  quiverGeo.dispose();

  const boltShaftGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.32 * S, 6);
  const fletchGeo = makeBeveledExtrude([[0, 0], [0.032 * S, 0.02 * S], [0.026 * S, 0.08 * S], [0, 0.06 * S]], 0.006 * S, 0.002 * S);
  for (const [bi, bx, bz] of [[1, -0.025, 0.015], [2, 0.022, 0.018], [3, 0.0, -0.024]]) {
    const shaft = makeMesh(`quiver_bolt_${bi}`, boltShaftGeo, matWood);
    shaft.position.set(bx * S, 0.36 * S, bz * S);
    const fletch = makeMesh(`quiver_fletch_${bi}`, fletchGeo, matCloth);
    fletch.position.set(bx * S, 0.45 * S, bz * S);
    fletch.rotation.y = bi * 1.1;
    quiverGroup.add(shaft, fletch);
  }
  boltShaftGeo.dispose();
  fletchGeo.dispose();

  // Asymmetric Right (-X): Hanging Wrought-Iron Siege Lantern (Day/Night Focal Accent)
  const lanternMount = shieldToChassis(-L.shieldW * 0.5 - 0.04 * S, 1.32 * S, -0.08 * S);
  makeStrutBetween('lantern_iron_arm', [lanternMount[0] + 0.10 * S, lanternMount[1], lanternMount[2]], [lanternMount[0] - 0.16 * S, lanternMount[1] + 0.04 * S, lanternMount[2] - 0.06 * S], 0.018 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
  const lPos = [lanternMount[0] - 0.15 * S, lanternMount[1] - 0.15 * S, lanternMount[2] - 0.06 * S];
  makeStrutBetween('lantern_chain', [lPos[0], lPos[1] + 0.18 * S, lPos[2]], [lPos[0], lPos[1] + 0.09 * S, lPos[2]], 0.010 * S, matIron, { parent: chassisPivot });
  const lanternCap = makeMesh('siege_lantern_cap', makeLatheProfile([[0, 0.09 * S], [0.085 * S, 0.02 * S], [0.075 * S, 0], [0, 0]], 8), matIron);
  lanternCap.position.set(lPos[0], lPos[1] + 0.07 * S, lPos[2]);
  const lanternCore = markNamedPart(makeMesh('siege_lantern_glow', makeLatheProfile([[0, 0], [0.062 * S, 0.015 * S], [0.068 * S, 0.11 * S], [0.052 * S, 0.15 * S], [0, 0.15 * S]], 8), matLantern, false));
  lanternCore.position.set(lPos[0], lPos[1] - 0.08 * S, lPos[2]);
  const lanternBase = makeMesh('siege_lantern_base', makeRoundedBox(0.12 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.5), matIron);
  lanternBase.position.set(lPos[0], lPos[1] - 0.095 * S, lPos[2]);
  chassisPivot.add(lanternCap, lanternCore, lanternBase);

  // Coiled Hemp Rope on Right Stringer Side
  const ropePts = [];
  for (let i = 0; i <= 18; i++) {
    const ang = (i / 18) * Math.PI * 2;
    ropePts.push([0, Math.cos(ang) * 0.11 * S, Math.sin(ang) * 0.11 * S]);
  }
  const ropeMesh = makeMesh('side_coiled_rope', makeTaperedTube(ropePts, 0.022 * S, 18, 8, { closed: true }), matLeather);
  ropeMesh.position.set(-(L.frameW * 0.5 + 0.025 * S), L.deckY + 0.04 * S, -0.02 * S);
  chassisPivot.add(ropeMesh);

  // 6. Four Heavy Iron-Banded Spoked Siege Wheels (wheeled_vehicle Rig Contract)
  const tireGeo = makeLatheProfile([
    [L.rWheel - 0.028 * S, -L.tireW * 0.5], [L.rWheel, -L.tireW * 0.46],
    [L.rWheel, L.tireW * 0.46], [L.rWheel - 0.028 * S, L.tireW * 0.5],
    [L.rWheel - 0.036 * S, L.tireW * 0.44], [L.rWheel - 0.036 * S, -L.tireW * 0.44],
    [L.rWheel - 0.028 * S, -L.tireW * 0.5]
  ], 18);
  tireGeo.rotateZ(-Math.PI * 0.5);

  const felloeGeo = makeLatheProfile([
    [L.rWheel - 0.088 * S, -L.tireW * 0.44], [L.rWheel - 0.032 * S, -L.tireW * 0.44],
    [L.rWheel - 0.032 * S, L.tireW * 0.44], [L.rWheel - 0.088 * S, L.tireW * 0.44],
    [L.rWheel - 0.088 * S, -L.tireW * 0.44]
  ], 18);
  felloeGeo.rotateZ(-Math.PI * 0.5);

  const hubGeo = makeLatheProfile([
    [0, -0.105 * S], [0.072 * S, -0.105 * S], [0.095 * S, -0.055 * S],
    [0.095 * S, 0.055 * S], [0.072 * S, 0.105 * S], [0, 0.105 * S]
  ], 12);
  hubGeo.rotateZ(-Math.PI * 0.5);

  const capGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.032 * S], [0, 0.042 * S]], 10);
  capGeo.rotateZ(-Math.PI * 0.5);

  for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
    makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW + 0.02 * S, L.rWheel, zPos], [L.trackHalfW - 0.02 * S, L.rWheel, zPos], 0.048 * S, matIron, { parent: chassisPivot });
    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const host = canSteer
        ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
        : chassisPivot;
      if (canSteer) {
        makeStrutBetween(`caster_fork_${side}`, [0, L.deckY - L.rWheel - 0.02 * S, 0], [0, 0.02 * S, 0], 0.032 * S, matIron, { embed: 0.02 * S, parent: host });
      }
      const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
      }));

      wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, tireGeo, matWheelIron));
      wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
      wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood));
      const cap = makeMesh(`wheel_cap_${axleTag}${side}`, capGeo, matWheelBrass);
      cap.position.set(sgn * 0.095 * S, 0, 0);
      if (sgn < 0) cap.rotation.y = Math.PI;
      wPivot.add(cap);

      for (let si = 0; si < 4; si++) {
        const ang = (si / 4) * Math.PI;
        const rSpan = L.rWheel - 0.068 * S;
        const py = Math.cos(ang) * rSpan;
        const pz = Math.sin(ang) * rSpan;
        makeStrutBetween(`wheel_spoke_${axleTag}${side}_${si + 1}`, [0, -py, -pz], [0, py, pz], 0.022 * S, matWheelWood, { parent: wPivot });
      }
    }
  }
  tireGeo.dispose();
  felloeGeo.dispose();
  hubGeo.dispose();
  capGeo.dispose();

  // 7. Standard Sockets & Physics Colliders
  addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.04 * S, -L.length * 0.24], [0, 0, 0], { accepts: ['character_driver'] });
  const muzzlePos = shieldToChassis(0, L.slitLocalY, L.shieldThick * 0.5 + 0.08 * S);
  addSocket('turret_muzzle', chassisPivot, muzzlePos, [0, 0, 0], { accepts: ['vfx_muzzle'] });
  addSocket('cargo_slot_1', chassisPivot, [0.16 * S, L.deckY + 0.05 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(chassisPivot, { name: 'col_siege_cart_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
  const shieldCenter = shieldToChassis(0, L.shieldH * 0.5, 0);
  addCollider({
    name: 'col_siege_shield_wall',
    type: 'box',
    parentNode: chassisPivot,
    center: shieldCenter,
    rot: [-L.shieldTiltRad, 0, 0],
    halfExtents: [L.shieldW * 0.5, L.shieldH * 0.5, L.shieldThick * 0.65],
    layer: 'vehicle'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {
      wheelRadius: Number(L.rWheel.toFixed(4)),
      wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
    }
  });
}