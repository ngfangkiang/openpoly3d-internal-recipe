// Asset: locking_climbing_carabiner | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// HMS locking climbing carabiner with articulated spring gate, sliding knurled lock sleeve, and optional belay keeper.

export const meta = {
  id: 'locking_climbing_carabiner',
  name: 'Locking Climbing Carabiner',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'climbing_hardware', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'climbing', 'carabiner', 'hardware', 'mountaineering', 'gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main upper basket loop for clipping climbing rope, quickdraws, or hanging props',
    slot_1: 'Lower belay basket anchor point for harness loop or gear lanyard',
    top_stack: 'Top crown anchor point for suspension or overhead belay connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_cobalt',
      options: ['alpine_cobalt', 'rescue_crimson', 'tactical_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasBelayKeeper: {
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
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Cobalt HMS',
      values: { colorway: 'alpine_cobalt', accentColor: '', bodyHeight: 0.46, hasBelayKeeper: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titanium Solo',
      values: { colorway: 'tactical_titanium', accentColor: '', bodyHeight: 0.36, hasBelayKeeper: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Rescue Belay',
      values: { colorway: 'rescue_crimson', accentColor: '', bodyHeight: 0.58, hasBelayKeeper: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Ascent Unlocked',
      values: { colorway: 'tactical_titanium', accentColor: '#00E5FF', bodyHeight: 0.48, hasBelayKeeper: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Open Sport Gate',
      values: { colorway: 'rescue_crimson', accentColor: '#FF9E2C', bodyHeight: 0.52, hasBelayKeeper: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'coiled_climbing_rope',
    'alpine_ice_axe',
    'chalk_bag_pouch',
    'belay_figure_eight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_cobalt', 'rescue_crimson', 'tactical_titanium'], 'alpine_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.36, 0.58, 0.46);
  const hasBelayKeeper = options.hasBelayKeeper !== undefined ? Boolean(options.hasBelayKeeper) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasBelayKeeper, openAmount, nightMode, scale: scaleVal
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
    alpine_cobalt:     { frame: '#2F6FD6', sleeve: '#D4A24C', steel: '#B8C4D0', dark: '#3A414A', webbing: '#C93B4B', glow: '#FF9E2C' },
    rescue_crimson:    { frame: '#C93B4B', sleeve: '#E2B44F', steel: '#C2CCD6', dark: '#2E333B', webbing: '#3A414A', glow: '#00E5FF' },
    tactical_titanium: { frame: '#525964', sleeve: '#3A414A', steel: '#9AA6B2', dark: '#262B32', webbing: '#5A3A22', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = bodyHeight * S;
  const W = H * 0.64;
  const rBody = H * 0.068;
  const rGate = rBody * 0.62;
  const rSleeve = rGate * 1.48;
  const rPin = rBody * 0.34;
  const xSpine = -W * 0.36;
  const noseX = W * 0.35;
  const noseY = H * 0.73;
  const hingeX = W * 0.23;
  const hingeY = H * 0.27;
  const gateDx = noseX - hingeX;
  const gateDy = noseY - hingeY;
  const gateLen = Math.hypot(gateDx, gateDy);
  const gateTiltZ = -Math.atan2(gateDx, gateDy);
  const sleeveH = gateLen * 0.44;
  const sleeveRestY = gateLen * 0.56;
  const sleeveSlideMax = 0.075 * H;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, H, W, rBody, rGate, rSleeve, rPin,
    xSpine, noseX, noseY, hingeX, hingeY,
    gateLen, gateTiltZ, sleeveH, sleeveRestY, sleeveSlideMax, smooth
  });

  const matFrame = makeMat('mat_carabiner_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSleeve = makeMat('mat_carabiner_sleeve', 'secondary_trim', {
    color: pal.sleeve, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_carabiner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_carabiner_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matWebbing = makeMat('mat_carabiner_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_carabiner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carabiner_frame) matByName.mat_carabiner_frame.color.set(p.frame);
    if (matByName.mat_carabiner_sleeve) matByName.mat_carabiner_sleeve.color.set(p.sleeve);
    if (matByName.mat_carabiner_steel) matByName.mat_carabiner_steel.color.set(p.steel);
    if (matByName.mat_carabiner_rubber) matByName.mat_carabiner_rubber.color.set(p.dark);
    if (matByName.mat_carabiner_webbing) matByName.mat_carabiner_webbing.color.set(p.webbing);
    if (matByName.mat_carabiner_glow) {
      matByName.mat_carabiner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_carabiner_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_carabiner_glow, gHex, 1.35);
    }
  });

  // 1. Main Forged C-Frame Body
  const framePts = [
    [L.noseX - 0.012 * L.H, L.noseY + 0.024 * L.H, 0],
    [L.W * 0.34, L.H * 0.85, 0],
    [L.W * 0.14, L.H - L.rBody * 1.04, 0],
    [-L.W * 0.14, L.H - L.rBody * 1.06, 0],
    [-L.W * 0.34, L.H * 0.84, 0],
    [L.xSpine, L.H * 0.66, 0],
    [L.xSpine, L.H * 0.48, 0],
    [L.xSpine, L.H * 0.30, 0],
    [-L.W * 0.30, L.H * 0.15, 0],
    [-L.W * 0.10, L.rBody * 1.05, 0],
    [L.W * 0.11, L.rBody * 1.08, 0],
    [L.hingeX + 0.008 * L.H, L.hingeY - 0.058 * L.H, 0],
    [L.hingeX, L.hingeY - 0.014 * L.H, 0]
  ];
  const frameRadii = [
    L.rBody * 0.88, L.rBody * 0.98, L.rBody * 1.06, L.rBody * 1.06, L.rBody * 1.02,
    L.rBody * 0.96, L.rBody * 0.96, L.rBody * 0.96, L.rBody * 1.00,
    L.rBody * 1.04, L.rBody * 1.02, L.rBody * 0.94, L.rBody * 0.90
  ];
  const frameGeo = bakeConvexEdgeHighlight(makeTaperedTube(framePts, frameRadii, 42, 14, {
    profile: 'round',
    capEnds: true,
    normalHint: [0, 0, 1]
  }));
  const frameMesh = markNamedPart(makeMesh('carabiner_frame', frameGeo, matFrame));
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // 2. I-Beam Forged Spine Flanges (Front & Back for 4-View Depth)
  const flangePts = [
    [-L.W * 0.32, L.H * 0.80, 0],
    [L.xSpine, L.H * 0.64, 0],
    [L.xSpine, L.H * 0.48, 0],
    [L.xSpine, L.H * 0.32, 0],
    [-L.W * 0.28, L.H * 0.18, 0]
  ];
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const fPts = flangePts.map(([px, py]) => [px, py, sz * (L.rBody * 0.72)]);
    const flangeGeo = bakeConvexEdgeHighlight(makeTaperedTube(fPts, L.rBody * 0.42, 20, 8, {
      profile: 'strap',
      aspect: 0.45,
      capEnds: true,
      normalHint: [0, 0, sz]
    }));
    const flangeMesh = makeMesh(`spine_flange_${sideTag}`, flangeGeo, matFrame);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();
  }

  // 3. Flat Spine Rating Bosses & Laser-Etched Strength Decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBody * 1.12, L.H * 0.34, L.rBody * 0.46, 0.006 * L.S, 2, L.smooth));
  const spinePlateF = markNamedPart(makeMesh('spine_rating_plate_f', plateGeo, matFrame));
  spinePlateF.position.set(L.xSpine, L.H * 0.49, L.rBody * 0.78);
  animGroup.add(spinePlateF);

  const spinePlateB = makeMesh('spine_rating_plate_b', plateGeo, matFrame);
  spinePlateB.position.set(L.xSpine, L.H * 0.49, -L.rBody * 0.78);
  animGroup.add(spinePlateB);
  plateGeo.dispose();

  const matRatingDecal = makeCanvasDecal('mat_carabiner_rating_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(240,248,255,0.88)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F8FC';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('24 kN', w * 0.5, h * 0.25, w - 24);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('8 kN', w * 0.5, h * 0.50, w - 24);
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('CE 0321', w * 0.5, h * 0.75, w - 24);
  }, { width: 128, height: 256, roughness: 0.38, metalness: 0.20 });

  mountSurfaceDecal('spine_rating_decal', spinePlateF, matRatingDecal, [L.rBody * 0.82, L.H * 0.26], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // 4. Outer Spine Thumb-Grip Notches & Upper Crown Wear Insert
  const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBody * 0.42, L.H * 0.028, L.rBody * 1.24, 0.004 * L.S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ny = L.H * (0.37 + i * 0.075);
    const notch = makeMesh(`spine_grip_notch_${i + 1}`, notchGeo, matRubber);
    notch.position.set(L.xSpine - L.rBody * 0.78, ny, 0);
    animGroup.add(notch);
  }
  notchGeo.dispose();

  const crownWearPts = [
    [L.W * 0.16, L.H - L.rBody * 0.88, 0],
    [0.0, L.H - L.rBody * 0.78, 0],
    [-L.W * 0.16, L.H - L.rBody * 0.90, 0]
  ];
  const crownWearGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownWearPts, L.rBody * 0.54, 14, 10, {
    profile: 'round',
    capEnds: true,
    normalHint: [0, 0, 1]
  }));
  const crownWear = markNamedPart(makeMesh('crown_wear_guard', crownWearGeo, matSteel));
  animGroup.add(crownWear);
  crownWearGeo.dispose();

  // 5. Keylock Nose Assembly (Upper +X)
  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBody * 1.95, L.rBody * 1.85, L.rBody * 1.72, 0.009 * L.S, 2, L.smooth));
  const noseBlock = markNamedPart(makeMesh('nose_catch_block', noseGeo, matFrame));
  noseBlock.position.set(L.noseX, L.noseY + L.rBody * 0.55, 0);
  noseBlock.rotation.z = L.gateTiltZ;
  animGroup.add(noseBlock);
  noseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBody * 1.15, L.rBody * 1.35, L.rBody * 0.42, 0.005 * L.S, 1, 2.4));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const cheek = makeMesh(`nose_catch_cheek_${sideTag}`, cheekGeo, matSteel);
    cheek.position.set(L.noseX - L.rBody * 0.12, L.noseY - L.rBody * 0.12, sz * L.rBody * 0.68);
    cheek.rotation.z = L.gateTiltZ;
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(L.rBody * 0.24, 10, 8);
  const nosePip = makeMesh('nose_locator_pip', pipGeo, matGlow, false);
  nosePip.position.set(L.noseX + L.rBody * 0.10, L.noseY + L.rBody * 0.52, L.rBody * 0.86);
  animGroup.add(nosePip);

  // 6. Hinge Clevis & Machined Pivot Pin (Lower +X)
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBody * 1.75, L.rBody * 1.75, L.rBody * 0.48, 0.006 * L.S, 2, L.smooth));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const ear = makeMesh(`clevis_ear_${sideTag}`, clevisGeo, matFrame);
    ear.position.set(L.hingeX, L.hingeY, sz * L.rBody * 0.76);
    animGroup.add(ear);
  }
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.rBody * 2.28, 12);
  const hingePin = markNamedPart(makeMesh('hinge_pin', pinGeo, matSteel));
  hingePin.rotation.x = Math.PI * 0.5;
  hingePin.position.set(L.hingeX, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const pinCapGeo = new THREE.CylinderGeometry(L.rPin * 1.28, L.rPin * 1.28, L.rBody * 0.22, 6);
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const cap = makeMesh(`hinge_pin_cap_${sideTag}`, pinCapGeo, matSleeve);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(L.hingeX, L.hingeY, sz * L.rBody * 1.12);
    animGroup.add(cap);
  }
  pinCapGeo.dispose();

  // 7. Articulated Spring Gate (lever_pivot -> lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 36] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, 0, L.gateTiltZ + openAmount * 0.54]
  });

  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.rBody * 0.40],
    [L.rGate * 0.92, -L.rBody * 0.40],
    [L.rGate * 1.06, L.gateLen * 0.08],
    [L.rGate * 1.00, L.gateLen * 0.24],
    [L.rGate * 0.96, L.gateLen * 0.78],
    [L.rGate * 1.08, L.gateLen * 0.88],
    [L.rGate * 0.84, L.gateLen * 0.97],
    [0, L.gateLen * 0.97]
  ], 16));
  const gateShaft = markNamedPart(makeMesh('gate_shaft', shaftGeo, matSteel));
  leverOffset.add(gateShaft);
  shaftGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGate * 2.35, L.rGate * 2.40, L.rBody * 1.02, 0.005 * L.S, 1, 2.4));
  const gateKnuckle = makeMesh('gate_hinge_knuckle', knuckleGeo, matSteel);
  gateKnuckle.position.set(0, 0, 0);
  leverOffset.add(gateKnuckle);
  knuckleGeo.dispose();

  const keylockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGate * 1.75, L.rGate * 1.95, L.rBody * 0.84, 0.005 * L.S, 1, 2.4));
  const gateKeylock = markNamedPart(makeMesh('gate_keylock_tip', keylockGeo, matSteel));
  gateKeylock.position.set(0, L.gateLen - L.rGate * 0.52, 0);
  leverOffset.add(gateKeylock);
  keylockGeo.dispose();

  const springCollarGeo = new THREE.CylinderGeometry(L.rGate * 1.28, L.rGate * 1.32, L.gateLen * 0.09, 14);
  const springCollar = makeMesh('gate_spring_collar', springCollarGeo, matRubber);
  springCollar.position.set(0, L.gateLen * 0.14, 0);
  leverOffset.add(springCollar);
  springCollarGeo.dispose();

  const warnRingGeo = new THREE.CylinderGeometry(L.rGate * 1.18, L.rGate * 1.18, L.gateLen * 0.095, 16);
  const warnRing = markNamedPart(makeMesh('gate_warning_ring', warnRingGeo, matGlow, false));
  warnRing.position.set(0, L.gateLen * 0.77, 0);
  leverOffset.add(warnRing);
  warnRingGeo.dispose();

  // 8. Prismatic Sliding Knurled Lock Sleeve (lock_sleeve_pivot -> lock_sleeve_offset)
  const lockSleevePivot = markNamedPart(mountPivotAtLocal('lock_sleeve_pivot', leverOffset, [0, L.sleeveRestY, 0], {
    role: 'lock_sleeve_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.sleeveSlideMax, 0.012 * L.H] },
    defaultOpenRatio: openAmount
  }));
  const lockSleeveOffset = makeOffsetGroup(lockSleevePivot, 'lock_sleeve_offset', {
    pos: [0, -openAmount * L.sleeveSlideMax, 0]
  });

  const halfSleeve = L.sleeveH * 0.5;
  const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfSleeve],
    [L.rSleeve * 0.84, -halfSleeve],
    [L.rSleeve * 1.00, -halfSleeve * 0.82],
    [L.rSleeve * 1.04, -halfSleeve * 0.25],
    [L.rSleeve * 1.04, halfSleeve * 0.25],
    [L.rSleeve * 1.00, halfSleeve * 0.82],
    [L.rSleeve * 0.84, halfSleeve],
    [0, halfSleeve]
  ], 18));
  const sleeveBarrel = markNamedPart(makeMesh('lock_sleeve_barrel', sleeveGeo, matSleeve));
  lockSleeveOffset.add(sleeveBarrel);
  sleeveGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rSleeve * 0.96, L.rSleeve * 0.14, 8, 16);
  for (const [rTag, ry] of [['top', halfSleeve * 0.82], ['bot', -halfSleeve * 0.82]]) {
    const ring = makeMesh(`lock_sleeve_collar_${rTag}`, trimRingGeo, matSteel);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    lockSleeveOffset.add(ring);
  }
  trimRingGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rSleeve * 0.86, L.rSleeve * 0.13, 8, 14);
  const sleeveGasket = makeMesh('lock_sleeve_gasket', gasketGeo, matRubber);
  sleeveGasket.rotation.x = Math.PI * 0.5;
  sleeveGasket.position.set(0, -halfSleeve * 0.98, 0);
  lockSleeveOffset.add(sleeveGasket);
  gasketGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSleeve * 0.22, L.sleeveH * 0.62, L.rSleeve * 0.24, 0.0025 * L.S, 1, 2.2));
  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2;
    const rib = makeMesh(`lock_sleeve_rib_${i + 1}`, ribGeo, matSleeve);
    rib.position.set(Math.cos(ang) * L.rSleeve * 0.98, 0, Math.sin(ang) * L.rSleeve * 0.98);
    rib.rotation.y = -ang;
    lockSleeveOffset.add(rib);
  }
  ribGeo.dispose();

  const sleevePip = makeMesh('lock_sleeve_pip', pipGeo, matGlow, false);
  sleevePip.position.set(0, halfSleeve * 0.42, L.rSleeve * 1.06);
  lockSleeveOffset.add(sleevePip);
  pipGeo.dispose();

  // 9. Optional Captive Anti-Crossload Belay Keeper & Webbing Tab (Structure Knob)
  if (hasBelayKeeper) {
    const keeperY = L.H * 0.20;
    const keeperLeft = [-L.W * 0.30, keeperY, 0];
    const keeperRight = [L.W * 0.19, keeperY, 0];
    const keeperBar = markNamedPart(makeStrutBetween('belay_keeper_bar', keeperLeft, keeperRight, L.rBody * 0.34, matSteel, {
      embed: 0.014 * L.S,
      radialSeg: 10,
      parent: animGroup
    }));
    keeperBar.name = 'belay_keeper_bar';

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBody * 0.95, L.rBody * 0.92, L.rBody * 2.10, 0.005 * L.S, 1, 2.4));
    const clampL = makeMesh('belay_keeper_collar_l', clampGeo, matRubber);
    clampL.position.set(keeperLeft[0], keeperY, 0);
    animGroup.add(clampL);

    const clampR = makeMesh('belay_keeper_collar_r', clampGeo, matRubber);
    clampR.position.set(keeperRight[0], keeperY, 0);
    animGroup.add(clampR);
    clampGeo.dispose();

    const strapLoopPts = [
      [-L.W * 0.08, L.rBody * 1.65, L.rBody * 1.08],
      [-L.W * 0.08, L.rBody * 0.35, L.rBody * 1.08],
      [L.W * 0.08, L.rBody * 0.35, L.rBody * 1.08],
      [L.W * 0.08, L.rBody * 1.65, L.rBody * 1.08],
      [L.W * 0.08, L.rBody * 1.65, -L.rBody * 1.08],
      [L.W * 0.08, L.rBody * 0.35, -L.rBody * 1.08],
      [-L.W * 0.08, L.rBody * 0.35, -L.rBody * 1.08],
      [-L.W * 0.08, L.rBody * 1.65, -L.rBody * 1.08]
    ];
    const strapGeo = makeTaperedTube(strapLoopPts, L.rBody * 0.32, 28, 8, {
      profile: 'strap',
      aspect: 0.36,
      closed: true,
      normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('belay_webbing_strap', strapGeo, matWebbing));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.19, L.rBody * 1.05, L.rBody * 0.36, 0.004 * L.S, 1, 2.2));
    const stitchPatch = makeMesh('belay_bartack_patch', patchGeo, matWebbing);
    stitchPatch.position.set(0, L.rBody * 1.02, L.rBody * 1.18);
    animGroup.add(stitchPatch);
    patchGeo.dispose();

    const matStitchDecal = makeCanvasDecal('mat_belay_stitch_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.beginPath();
      for (let x = 18; x <= w - 18; x += 14) {
        ctx2d.moveTo(x, 14);
        ctx2d.lineTo(x + 7, h - 14);
      }
      ctx2d.stroke();
    }, { width: 128, height: 64, roughness: 0.82, metalness: 0.0 });

    mountSurfaceDecal('belay_webbing_decal', stitchPatch, matStitchDecal, [L.W * 0.15, L.rBody * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045 * L.S,
      parent: animGroup
    });
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.H * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.W * 0.02, L.H * 0.12, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.H, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_carabiner_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}