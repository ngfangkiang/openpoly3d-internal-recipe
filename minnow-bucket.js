// Asset: minnow_bucket | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'minnow_bucket',
  name: 'Cozy Minnow Bait Bucket',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'fishing_gear', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'bucket', 'minnow', 'bait', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside water cavity for live bait pickups or bubble VFX',
    top_stack: 'Top center of the hinged bait lid for stacking bobbers or small gear',
    slot_1: 'Side rim clip slot opposite the aerator pump for clipping bait nets or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_classic',
      options: ['galvanized_classic', 'vintage_enamel', 'harbor_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasAeratorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Galvanized Bait Bucket',
      values: { colorway: 'galvanized_classic', accentColor: '', bucketHeight: 0.36, hasAeratorKit: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Enamel Pail',
      values: { colorway: 'vintage_enamel', accentColor: '', bucketHeight: 0.28, hasAeratorKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Harbor Livewell Bucket',
      values: { colorway: 'harbor_yellow', accentColor: '', bucketHeight: 0.46, hasAeratorKit: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Aerator Bucket',
      values: { colorway: 'vintage_enamel', accentColor: '#00E5FF', bucketHeight: 0.38, hasAeratorKit: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Harbor Pail (No Aerator)',
      values: { colorway: 'harbor_yellow', accentColor: '#FF9E2C', bucketHeight: 0.42, hasAeratorKit: false, openAmount: 0.20, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'cozy_tackle_box',
    'wooden_dock_lantern',
    'woven_creel_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_classic', 'vintage_enamel', 'harbor_yellow'], 'galvanized_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.28, 0.48, 0.36);
  const hasAeratorKit = options.hasAeratorKit !== undefined ? Boolean(options.hasAeratorKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasAeratorKit, openAmount, nightMode, scale: scaleVal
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
    galvanized_classic: {
      body: '#B4C0CC',
      lid: '#D94B43',
      collar: '#EFE9DC',
      pump: '#2E6F7E',
      brass: '#D4A24C',
      steel: '#8B98A6',
      wood: '#9C6B3F',
      rubber: '#343A42',
      water: '#4FB8D6',
      waterDeep: '#1E6C86',
      led: '#FF9E2C',
      bobberTop: '#D94B43'
    },
    vintage_enamel: {
      body: '#2E7D78',
      lid: '#F4EFE1',
      collar: '#D96B43',
      pump: '#3E4C59',
      brass: '#D4A24C',
      steel: '#A8B6C4',
      wood: '#8C5C34',
      rubber: '#2F363D',
      water: '#56C8DB',
      waterDeep: '#1D6478',
      led: '#00E5FF',
      bobberTop: '#E55A3C'
    },
    harbor_yellow: {
      body: '#E5A92A',
      lid: '#2E4A62',
      collar: '#F5F0E4',
      pump: '#C9443A',
      brass: '#D8AB52',
      steel: '#B2BFC9',
      wood: '#7A4E2D',
      rubber: '#2D323A',
      water: '#4CC2DE',
      waterDeep: '#1A5E7A',
      led: '#00E5FF',
      bobberTop: '#D94B43'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const isGalv = colorway === 'galvanized_classic';

  const S = scaleVal;
  const h = bucketHeight * S;
  const rBot = 0.142 * S;
  const rTop = 0.176 * S;
  const wallT = 0.012 * S;
  const botThick = 0.018 * S;
  const rimThick = 0.015 * S;
  const collarY0 = h * 0.66;
  const collarY1 = h * 0.86;
  const rCollar = rTop + 0.012 * S;
  const waterY = h * 0.62;
  const earY = h - 0.042 * S;
  const lidHingeY = h + 0.002 * S;
  const lidHingeZ = -(rTop + 0.006 * S);
  const lidDomeH = 0.056 * S;
  const rLid = rTop + 0.014 * S;
  const pumpW = 0.068 * S;
  const pumpH = 0.122 * S;
  const pumpD = 0.088 * S;
  const pumpX = rTop + 0.012 * S + pumpW * 0.5;
  const pumpY = h * 0.56;
  const grommetY = h - 0.052 * S;

  const L = strictLayout({
    S, h, rBot, rTop, wallT, botThick, rimThick,
    collarY0, collarY1, rCollar, waterY, earY,
    lidHingeY, lidHingeZ, lidDomeH, rLid,
    pumpW, pumpH, pumpD, pumpX, pumpY, grommetY,
    hasAeratorKit
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body,
    roughness: isGalv ? 0.34 : 0.42,
    metalness: isGalv ? 0.52 : 0.08,
    hdrMetalness: isGalv ? 0.84 : 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_bucket_lid', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.40,
    metalness: 0.06,
    weathering: 'subtle'
  });
  const matCollar = makeMat('mat_float_collar', 'secondary_trim', {
    color: pal.collar,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matPump = makeMat('mat_aerator_pump', 'primary_surface', {
    color: pal.pump,
    roughness: 0.44,
    metalness: 0.06
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_wire', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_grip_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWaterDeep = makeMat('mat_water_deep', 'primary_surface', {
    color: pal.waterDeep,
    roughness: 0.18,
    metalness: 0.08,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.16 : 0.0,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.water,
    nightEmissiveIntensity: 0.16
  });
  const matWaterSurf = makeMat('mat_water_surface', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.64,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matMinnow = makeMat('mat_minnow_scale', 'organic_skin', {
    color: '#D8E6F0',
    roughness: 0.26,
    metalness: 0.34,
    microTexture: true,
    microKind: 'scales'
  });
  const matMinnowBack = makeMat('mat_minnow_dorsal', 'organic_skin', {
    color: '#5C7B8C',
    roughness: 0.34,
    metalness: 0.24
  });
  const matBobberRed = makeMat('mat_bobber_red', 'cloth_accent', {
    color: pal.bobberTop,
    roughness: 0.36,
    metalness: 0.04
  });
  const matBobberCream = makeMat('mat_bobber_cream', 'secondary_trim', {
    color: '#FFF6E5',
    roughness: 0.42,
    metalness: 0.02
  });
  const matAirstone = makeMat('mat_airstone', 'stone_mineral', {
    color: '#6BB8D8',
    roughness: 0.88,
    metalness: 0.02
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matDarkEye = makeMat('mat_minnow_eye', 'glass_clear', {
    color: '#1A1F26',
    roughness: 0.08,
    metalness: 0.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_classic;
    const lHex = rHex(applied.accentColor, p.led);
    const galv = applied.colorway === 'galvanized_classic';
    if (matByName.mat_bucket_body) {
      matByName.mat_bucket_body.color.set(p.body);
      setBasePbr(matByName.mat_bucket_body, {
        roughness: galv ? 0.34 : 0.42,
        metalness: galv ? 0.52 : 0.08,
        hdrMetalness: galv ? 0.84 : 0.14
      });
    }
    if (matByName.mat_bucket_lid) matByName.mat_bucket_lid.color.set(p.lid);
    if (matByName.mat_float_collar) matByName.mat_float_collar.color.set(p.collar);
    if (matByName.mat_aerator_pump) matByName.mat_aerator_pump.color.set(p.pump);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_steel_wire) matByName.mat_steel_wire.color.set(p.steel);
    if (matByName.mat_grip_wood) matByName.mat_grip_wood.color.set(p.wood);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
    if (matByName.mat_bobber_red) matByName.mat_bobber_red.color.set(p.bobberTop);
    if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.water);
    if (matByName.mat_water_deep) {
      matByName.mat_water_deep.color.set(p.waterDeep);
      setDayEmissive(matByName.mat_water_deep, p.water, 0.0);
      setNightEmissive(matByName.mat_water_deep, p.water, 0.16);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.24);
      setNightEmissive(matByName.mat_status_led, lHex, 1.55);
    }
  });

  const radialSeg = lodSeg(28, 18);
  const lerpR = (t) => L.rBot + (L.rTop - L.rBot) * t;

  // Primary hollow double-walled bucket shell with embossed reinforcement beads & rolled rim
  const shellPts = [
    [0, 0.008 * S],
    [L.rBot * 0.92, 0.008 * S],
    [L.rBot, 0.022 * S],
    [lerpR(0.24), L.h * 0.24],
    [lerpR(0.27) + 0.005 * S, L.h * 0.27],
    [lerpR(0.30), L.h * 0.30],
    [lerpR(0.54), L.h * 0.54],
    [lerpR(0.57) + 0.005 * S, L.h * 0.57],
    [lerpR(0.60), L.h * 0.60],
    [L.rTop, L.h - 0.024 * S],
    [L.rTop + L.rimThick, L.h - 0.012 * S],
    [L.rTop + L.rimThick * 0.85, L.h],
    [L.rTop - L.wallT, L.h],
    [L.rTop - L.wallT, L.h - 0.016 * S],
    [L.rBot - L.wallT, L.botThick + 0.006 * S],
    [L.rBot * 0.88 - L.wallT, L.botThick],
    [0, L.botThick]
  ];
  const shellGeo = makeLatheProfile(shellPts, radialSeg, null, 34);
  const bucketShell = markNamedPart(makeMesh('bucket_shell', shellGeo, matBody));
  bucketShell.userData._isConcave = true;
  animGroup.add(bucketShell);
  shellGeo.dispose();

  // Grounded rubber base bumper ring (rests cleanly at y = 0)
  const baseRingPts = [
    [0, 0],
    [L.rBot * 0.96, 0],
    [L.rBot + 0.008 * S, 0.006 * S],
    [L.rBot + 0.009 * S, 0.024 * S],
    [L.rBot - 0.002 * S, 0.028 * S],
    [L.rBot - 0.006 * S, 0.012 * S],
    [0, 0.012 * S]
  ];
  const baseRingGeo = makeLatheProfile(baseRingPts, radialSeg, null, 30);
  const baseRing = markNamedPart(makeMesh('bucket_base_bumper', baseRingGeo, matRubber));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Buoyant upper foam/cork float collar (stepped proud of outer wall to prevent Z-fighting)
  const rColBot = lerpR(0.66) + 0.006 * S;
  const rColTop = lerpR(0.86) + 0.006 * S;
  const collarPts = [
    [rColBot - 0.008 * S, L.collarY0],
    [rColBot + 0.010 * S, L.collarY0 + 0.008 * S],
    [L.rCollar + 0.004 * S, (L.collarY0 + L.collarY1) * 0.5],
    [rColTop + 0.010 * S, L.collarY1 - 0.008 * S],
    [rColTop - 0.008 * S, L.collarY1],
    [rColBot - 0.008 * S, L.collarY0]
  ];
  const collarGeo = makeLatheProfile(collarPts, radialSeg, null, 28);
  const floatCollar = markNamedPart(makeMesh('bucket_float_collar', collarGeo, matCollar));
  animGroup.add(floatCollar);
  collarGeo.dispose();

  // Inner perforated bait liner lip & water chamber
  const rWater = lerpR(0.62) - L.wallT - 0.002 * S;
  const waterDeepGeo = new THREE.CylinderGeometry(rWater * 0.995, (L.rBot - L.wallT) * 0.96, L.waterY - L.botThick - 0.010 * S, radialSeg);
  const waterDeep = makeMesh('bucket_water_volume', waterDeepGeo, matWaterDeep, false);
  waterDeep.position.set(0, L.botThick + (L.waterY - L.botThick - 0.010 * S) * 0.5, 0);
  animGroup.add(waterDeep);
  waterDeepGeo.dispose();

  const waterSurfGeo = new THREE.CylinderGeometry(rWater, rWater * 0.99, 0.008 * S, radialSeg);
  const waterSurf = markNamedPart(makeMesh('bucket_water_surface', waterSurfGeo, matWaterSurf, false));
  waterSurf.position.set(0, L.waterY, 0);
  animGroup.add(waterSurf);
  waterSurfGeo.dispose();

  // 3 Stylized sculpted minnows swimming inside the bucket cavity
  const minnowBodyGeo = makeSmoothBlob(0.018 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.52, scaleY: 0.68, scaleZ: 1.95, seed: 3
  });
  const minnowTailGeo = makeBeveledExtrude(
    [[0, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0], [0.022 * S, -0.014 * S]],
    0.005 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 }
  );
  const minnowFinGeo = makeBeveledExtrude(
    [[0, 0], [-0.016 * S, 0.012 * S], [-0.022 * S, 0]],
    0.004 * S, 0.001 * S, { axis: 'x', bevelSegments: 1 }
  );
  const minnowEyeGeo = new THREE.SphereGeometry(0.0032 * S, 6, 5);

  const minnowSpecs = [
    { id: 1, x: -0.042 * S, y: L.waterY - 0.010 * S, z: 0.032 * S, yaw: 0.55, roll: 0.08 },
    { id: 2, x: 0.038 * S, y: L.waterY - 0.014 * S, z: 0.018 * S, yaw: -1.15, roll: -0.06 },
    { id: 3, x: -0.006 * S, y: L.waterY - 0.012 * S, z: -0.046 * S, yaw: 2.25, roll: 0.05 }
  ];
  for (const ms of minnowSpecs) {
    const fishGroup = new THREE.Group();
    fishGroup.name = `minnow_fish_${ms.id}`;
    fishGroup.position.set(ms.x, ms.y, ms.z);
    fishGroup.rotation.set(0, ms.yaw, ms.roll);

    const bodyM = makeMesh(`minnow_body_${ms.id}`, minnowBodyGeo, matMinnow, false);
    fishGroup.add(bodyM);

    const dorsal = makeMesh(`minnow_dorsal_${ms.id}`, minnowFinGeo, matMinnowBack, false);
    dorsal.position.set(0, 0.009 * S, 0.006 * S);
    fishGroup.add(dorsal);

    const tail = makeMesh(`minnow_tail_${ms.id}`, minnowTailGeo, matMinnowBack, false);
    tail.position.set(0, 0, -0.028 * S);
    tail.rotation.y = Math.PI;
    fishGroup.add(tail);

    for (const sx of [-1, 1]) {
      const eye = makeMesh(`minnow_eye_${ms.id}_${sx > 0 ? 'l' : 'r'}`, minnowEyeGeo, matDarkEye, false);
      eye.position.set(sx * 0.0075 * S, 0.003 * S, 0.022 * S);
      fishGroup.add(eye);
    }
    animGroup.add(fishGroup);
  }
  minnowBodyGeo.dispose(); minnowTailGeo.dispose(); minnowFinGeo.dispose(); minnowEyeGeo.dispose();

  // Floating classic red-and-white cork bobber on the water surface
  const bobberGroup = markNamedPart(new THREE.Group());
  bobberGroup.name = 'floating_bobber';
  bobberGroup.position.set(0.054 * S, L.waterY + 0.002 * S, -0.036 * S);
  bobberGroup.rotation.set(0.18, 0.4, -0.14);
  const rBob = 0.020 * S;
  const bobTopGeo = makeLatheProfile([
    [0, 0], [rBob, 0], [rBob * 0.96, rBob * 0.45], [rBob * 0.65, rBob * 0.85], [0, rBob]
  ], 14);
  const bobBotGeo = makeLatheProfile([
    [0, -rBob], [rBob * 0.65, -rBob * 0.85], [rBob * 0.96, -rBob * 0.45], [rBob, 0], [0, 0]
  ], 14);
  const bobStemGeo = new THREE.CylinderGeometry(0.0026 * S, 0.0026 * S, rBob * 2.7, 8);
  bobberGroup.add(makeMesh('bobber_top', bobTopGeo, matBobberRed, false));
  bobberGroup.add(makeMesh('bobber_bottom', bobBotGeo, matBobberCream, false));
  bobberGroup.add(makeMesh('bobber_stem', bobStemGeo, matBobberCream, false));
  animGroup.add(bobberGroup);
  bobTopGeo.dispose(); bobBotGeo.dispose(); bobStemGeo.dispose();

  // Front vintage "LIVE BAIT" emblem decal on the lower-front outer wall
  const matBadgeDecal = makeCanvasDecal('mat_bait_badge_decal', (ctx2d, w, h2) => {
    const cx = w * 0.5;
    const cy = h2 * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#264653';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D94B43';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 20, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized fish emblem in center
    ctx2d.fillStyle = '#2A7B88';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 8, cy, 44, 18, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(cx + 28, cy);
    ctx2d.lineTo(cx + 56, cy - 18);
    ctx2d.lineTo(cx + 48, cy);
    ctx2d.lineTo(cx + 56, cy + 18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.beginPath();
    ctx2d.arc(cx - 34, cy - 4, 4.5, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#1D3540';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIVE BAIT', cx, cy - 52, w * 0.62);
    ctx2d.fillStyle = '#C9443A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MINNOWS', cx, cy + 54, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('bucket_front_badge', bucketShell, matBadgeDecal, [0.125 * S, 0.125 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -L.h * 0.09],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Twin side bail ears (+X & -X) with domed brass rivets
  const earPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.022 * S], [0.022 * S, 0.022 * S], [0.018 * S, -0.028 * S], [-0.018 * S, -0.028 * S]],
    0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const eyeLoopGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 8, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earX = sx * (L.rTop + 0.003 * S);
    const ear = makeMesh(`bail_ear_${tag}`, earPlateGeo, matSteel);
    ear.position.set(earX, L.earY, 0);
    animGroup.add(ear);

    const eyeLoop = makeMesh(`bail_eyelet_${tag}`, eyeLoopGeo, matBrass);
    eyeLoop.rotation.y = Math.PI / 2;
    eyeLoop.position.set(sx * (L.rTop + 0.015 * S), L.earY + 0.008 * S, 0);
    animGroup.add(eyeLoop);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`bail_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rTop + 0.010 * S), L.earY - 0.014 * S, sz * 0.010 * S);
      animGroup.add(riv);
    }
  }
  earPlateGeo.dispose(); eyeLoopGeo.dispose();

  // Articulated wire bail handle + sculpted wooden grip (rests tilted forward +Z to clear opening lid)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.earY + 0.008 * S, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const handleRestOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.72, 0, 0] });

  const rArchX = L.rTop + 0.022 * S;
  const archH = L.rTop * 1.18;
  const bailPts = [
    [-rArchX, 0, 0],
    [-rArchX - 0.006 * S, archH * 0.36, 0],
    [-rArchX * 0.84, archH * 0.78, 0],
    [-rArchX * 0.42, archH * 0.99, 0],
    [0, archH * 1.02, 0],
    [rArchX * 0.42, archH * 0.99, 0],
    [rArchX * 0.84, archH * 0.78, 0],
    [rArchX + 0.006 * S, archH * 0.36, 0],
    [rArchX, 0, 0]
  ];
  const bailWireGeo = makeTaperedTube(bailPts, 0.0046 * S, lodSeg(26, 16), 8, { profile: 'round' });
  const bailWire = markNamedPart(makeMesh('bail_wire_arch', bailWireGeo, matSteel));
  handleRestOffset.add(bailWire);
  bailWireGeo.dispose();

  // Chunky ribbed wooden handle grip centered at top of bail arch
  const gripHalfL = 0.058 * S;
  const rGrip = 0.0155 * S;
  const gripPts = [
    [0, -gripHalfL],
    [rGrip * 0.72, -gripHalfL],
    [rGrip * 0.95, -gripHalfL * 0.75],
    [rGrip, -gripHalfL * 0.35],
    [rGrip * 0.92, 0],
    [rGrip, gripHalfL * 0.35],
    [rGrip * 0.95, gripHalfL * 0.75],
    [rGrip * 0.72, gripHalfL],
    [0, gripHalfL]
  ];
  const gripGeo = makeLatheProfile(gripPts, 14);
  const gripMesh = markNamedPart(makeMesh('bail_wood_grip', gripGeo, matWood));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, archH * 1.02, 0);
  handleRestOffset.add(gripMesh);
  gripGeo.dispose();

  // Front brass latch catch plate (+Z focal affordance)
  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.018 * S], [0.024 * S, 0.018 * S], [0.018 * S, -0.028 * S], [0, -0.036 * S], [-0.018 * S, -0.028 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const frontCatch = markNamedPart(makeMesh('bucket_front_catch', catchGeo, matBrass));
  frontCatch.position.set(0, L.h - 0.026 * S, L.rTop + 0.008 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  // Rear fixed hinge base plate (-Z detail for back_34 view)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const rearHingeBase = makeMesh('bucket_rear_hinge_base', hingeBaseGeo, matBrass);
  rearHingeBase.position.set(0, L.h - 0.018 * S, -(L.rTop + 0.008 * S));
  animGroup.add(rearHingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.076 * S, 10);
  const hingePin = makeMesh('bucket_rear_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Hinged top bait-hatch dome lid (Zeroed Rest Pose on lid_pivot, preview angle sunk into lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidPts = [
    [0, L.lidDomeH - 0.014 * S],
    [L.rLid * 0.72, L.lidDomeH - 0.016 * S],
    [L.rLid - 0.014 * S, 0.004 * S],
    [L.rLid - 0.014 * S, -0.014 * S],
    [L.rLid, -0.014 * S],
    [L.rLid + 0.004 * S, 0.004 * S],
    [L.rLid * 0.94, 0.022 * S],
    [L.rLid * 0.74, L.lidDomeH * 0.84],
    [L.rLid * 0.44, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidPts, radialSeg, null, 30);
  const lidMesh = markNamedPart(makeMesh('bucket_lid_dome', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top recessed vent grate disc + radial vent bars for oxygen airflow (top_down focal detail)
  const ventBaseGeo = new THREE.CylinderGeometry(L.rLid * 0.46, L.rLid * 0.48, 0.008 * S, 20);
  const ventBase = makeMesh('lid_vent_disc', ventBaseGeo, matRubber);
  ventBase.position.set(0, L.lidDomeH + 0.001 * S, lidCenterZ);
  lidOffset.add(ventBase);
  ventBaseGeo.dispose();

  const ventRingGeo = new THREE.TorusGeometry(L.rLid * 0.46, 0.0065 * S, 8, 22);
  const ventRing = makeMesh('lid_vent_bezel', ventRingGeo, matBrass);
  ventRing.rotation.x = Math.PI * 0.5;
  ventRing.position.set(0, L.lidDomeH + 0.004 * S, lidCenterZ);
  lidOffset.add(ventRing);
  ventRingGeo.dispose();

  const ventBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 0.86, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4));
  for (let vi = 0; vi < 3; vi++) {
    const bar = makeMesh(`lid_vent_bar_${vi + 1}`, ventBarGeo, matSteel);
    bar.position.set(0, L.lidDomeH + 0.006 * S, lidCenterZ);
    bar.rotation.y = (vi * Math.PI) / 3;
    lidOffset.add(bar);
  }
  ventBarGeo.dispose();

  // Chunky center finger-lift knob on lid
  const knobStemGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.018 * S, 12);
  const knobStem = makeMesh('lid_knob_stem', knobStemGeo, matBrass);
  knobStem.position.set(0, L.lidDomeH + 0.012 * S, lidCenterZ);
  lidOffset.add(knobStem);
  knobStemGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.002 * S], [0.026 * S, 0.012 * S], [0.018 * S, 0.020 * S], [0, 0.022 * S]
  ], 14);
  const knobCap = markNamedPart(makeMesh('lid_lift_knob', knobCapGeo, matWood));
  knobCap.position.set(0, L.lidDomeH + 0.018 * S, lidCenterZ);
  lidOffset.add(knobCap);
  knobCapGeo.dispose();

  // Rear lid hinge strap + front lid latch tongue
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.6));
  const rearStrap = makeMesh('lid_rear_hinge_strap', rearStrapGeo, matBrass);
  rearStrap.position.set(0, 0.006 * S, 0.018 * S);
  lidOffset.add(rearStrap);
  rearStrapGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const lidHasp = makeMesh('lid_front_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.014 * S, lidCenterZ + L.rLid + 0.004 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // Optional asymmetric clip-on battery aerator pump + side-port air hose + airstone bubbles
  if (L.hasAeratorKit) {
    const pumpBodyGeo = makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.012 * S, 2, 2.35);
    const pumpBody = markNamedPart(makeMesh('aerator_pump_body', pumpBodyGeo, matPump));
    pumpBody.position.set(L.pumpX, L.pumpY, 0);
    animGroup.add(pumpBody);
    pumpBodyGeo.dispose();

    // Recessed control face on outer +X side of pump
    const panelGeo = makeRecessedPanel(0.016 * S, L.pumpH * 0.72, L.pumpD * 0.72, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+x' });
    const panelMesh = makeMesh('aerator_control_panel', panelGeo, matRubber);
    panelMesh.position.set(L.pumpX + L.pumpW * 0.5 - 0.003 * S, L.pumpY, 0);
    animGroup.add(panelMesh);
    panelGeo.dispose();

    // High-contrast waterproof power toggle switch + glowing status LED
    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.016 * S, 0.003 * S, 1, 2.6));
    const powerSwitch = makeMesh('aerator_power_switch', switchGeo, matBobberRed);
    powerSwitch.position.set(L.pumpX + L.pumpW * 0.5 + 0.003 * S, L.pumpY - 0.016 * S, -0.010 * S);
    animGroup.add(powerSwitch);
    switchGeo.dispose();

    const ledBezelGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.008 * S, 12);
    const ledBezel = makeMesh('aerator_led_bezel', ledBezelGeo, matBrass);
    ledBezel.rotation.z = -Math.PI * 0.5;
    ledBezel.position.set(L.pumpX + L.pumpW * 0.5 + 0.002 * S, L.pumpY + 0.020 * S, 0.012 * S);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledDomeGeo = new THREE.SphereGeometry(0.0068 * S, 10, 8);
    const ledDome = markNamedPart(makeMesh('aerator_status_led', ledDomeGeo, matLed, false));
    ledDome.position.set(L.pumpX + L.pumpW * 0.5 + 0.006 * S, L.pumpY + 0.020 * S, 0.012 * S);
    animGroup.add(ledDome);
    ledDomeGeo.dispose();

    // Sturdy steel mounting clip bridging aerator housing cleanly onto the bucket rim
    const clipPts = [
      [-0.012 * S, -0.025 * S],
      [0.014 * S, -0.025 * S],
      [0.014 * S, L.h - L.pumpY + 0.002 * S],
      [-0.024 * S, L.h - L.pumpY + 0.002 * S],
      [-0.024 * S, L.h - L.pumpY - 0.028 * S],
      [-0.014 * S, L.h - L.pumpY - 0.028 * S],
      [-0.014 * S, L.h - L.pumpY - 0.008 * S],
      [0.004 * S, L.h - L.pumpY - 0.008 * S],
      [0.004 * S, -0.016 * S],
      [-0.012 * S, -0.016 * S]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.028 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
    const clipMesh = makeMesh('aerator_rim_clip', clipGeo, matSteel);
    clipMesh.position.set(L.rTop + 0.006 * S, L.pumpY, 0);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // Brass top air-out nozzle & bucket side bulkhead grommet (below lid sweep arc)
    const nozzleGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0085 * S, 0.018 * S, 10);
    const nozzle = makeMesh('aerator_air_nozzle', nozzleGeo, matBrass);
    nozzle.position.set(L.pumpX, L.pumpY + L.pumpH * 0.5 + 0.006 * S, 0.014 * S);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const grommetGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.020 * S, 12);
    const grommet = makeMesh('bucket_air_grommet', grommetGeo, matBrass);
    grommet.rotation.z = -Math.PI * 0.5;
    grommet.position.set(L.rTop - 0.002 * S, L.grommetY, 0.028 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    // Flexible rubber air hose curving from pump nozzle into side grommet and down into water
    const hosePts = [
      [L.pumpX, L.pumpY + L.pumpH * 0.5 + 0.010 * S, 0.014 * S],
      [L.pumpX + 0.008 * S, L.grommetY + 0.018 * S, 0.026 * S],
      [L.rTop + 0.014 * S, L.grommetY, 0.028 * S],
      [L.rTop - 0.022 * S, L.grommetY - 0.006 * S, 0.026 * S],
      [rWater * 0.72, L.waterY + 0.012 * S, 0.024 * S],
      [rWater * 0.58, L.waterY - 0.036 * S, 0.022 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0044 * S, lodSeg(22, 14), 8, { profile: 'round' });
    const hoseMesh = markNamedPart(makeMesh('aerator_air_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    // Porous airstone + subtle rising surface bubbles
    const stoneGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.022 * S, 10);
    const airstone = makeMesh('aerator_airstone', stoneGeo, matAirstone, false);
    airstone.position.set(rWater * 0.58, L.waterY - 0.044 * S, 0.022 * S);
    animGroup.add(airstone);
    stoneGeo.dispose();

    const bubGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
      [1, rWater * 0.56, L.waterY + 0.004 * S, 0.022 * S, 1.0],
      [2, rWater * 0.50, L.waterY + 0.005 * S, 0.032 * S, 0.75],
      [3, rWater * 0.61, L.waterY + 0.004 * S, 0.012 * S, 0.85]
    ]) {
      const bub = makeMesh(`aerator_bubble_${bi}`, bubGeo, matWaterSurf, false);
      bub.position.set(bx, by, bz);
      bub.scale.setScalar(bs);
      animGroup.add(bub);
    }
    bubGeo.dispose();
  }
  rivetGeo.dispose();

  // Strongly-bound sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.040 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.rTop + 0.016 * S), L.h * 0.72, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_minnow_bucket_body',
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