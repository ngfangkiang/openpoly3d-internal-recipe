// Asset: inflatable_raft | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized whitewater & expedition inflatable raft with articulated oarlocks, hollow bow dry-box, and modular expedition gear.

export const meta = {
  id: 'inflatable_raft',
  name: 'Inflatable Raft',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'seatable', 'watercraft_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'raft', 'inflatable', 'boat', 'river', 'expedition', 'water'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Primary rower seating position on the rear inflatable thwart',
    interior_socket: 'Inside the waterproof bow dry-box cavity for small camping supplies',
    top_stack: 'Top of the bow dry-box lid for stacking maps, lanterns, or small props',
    slot_1: 'Forward passenger or gear seating spot on the front inflatable thwart',
    slot_2: 'Rear deck gear slot near the stern transom for packs or coolers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_orange',
      options: ['expedition_orange', 'rescue_yellow', 'river_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    raftLength: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.00,
      max: 3.10,
      step: 0.10
    },
    hasExpeditionGear: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition River Raft',
      values: { colorway: 'expedition_orange', accentColor: '', raftLength: 2.50, hasExpeditionGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Dinghy',
      values: { colorway: 'river_teal', accentColor: '', raftLength: 2.00, hasExpeditionGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rescue Raft',
      values: { colorway: 'rescue_yellow', accentColor: '', raftLength: 3.10, hasExpeditionGear: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night River Patrol',
      values: { colorway: 'expedition_orange', accentColor: '#00E5FF', raftLength: 2.60, hasExpeditionGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Racing Raft',
      values: { colorway: 'rescue_yellow', accentColor: '#FF9E2C', raftLength: 2.80, hasExpeditionGear: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_wooden_paddle',
    'waterproof_camp_lantern',
    'inflatable_life_vest',
    'expedition_dry_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_orange', 'rescue_yellow', 'river_teal'], 'expedition_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const raftLength = clamp(options.raftLength, 2.00, 3.10, 2.50);
  const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, raftLength, hasExpeditionGear, openAmount, nightMode, scale: scaleVal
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
    expedition_orange: {
      hull: '#E25822',
      rubber: '#343A42',
      floor: '#4B535E',
      dryBox: '#2D6AA8',
      wood: '#9C6B3F',
      rope: '#EFE4CE',
      metal: '#C8CFD8',
      brass: '#D4A24C',
      bag: '#3B8C5A',
      emissive: '#FF9E2C',
      code: 'EXP-04'
    },
    rescue_yellow: {
      hull: '#E8B325',
      rubber: '#2E333B',
      floor: '#454C56',
      dryBox: '#C93B4B',
      wood: '#8A5D36',
      rope: '#F4F1E8',
      metal: '#C4CCD6',
      brass: '#D9A74A',
      bag: '#2F6FD6',
      emissive: '#FF9E2C',
      code: 'SAR-12'
    },
    river_teal: {
      hull: '#258B8C',
      rubber: '#2F363F',
      floor: '#4A555E',
      dryBox: '#D97B2B',
      wood: '#94663D',
      rope: '#EDE3CF',
      metal: '#C2CBD4',
      brass: '#D4A24C',
      bag: '#C94B3B',
      emissive: '#00E5FF',
      code: 'RIV-07'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_orange;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const raftL = raftLength * S;
  const raftW = 1.36 * S;
  const rTube = 0.23 * S;
  const trackHalfW = raftW * 0.5 - rTube;
  const straightHalfL = Math.max(0.28 * S, raftL * 0.5 - rTube - trackHalfW * 0.88);
  const floorBotY = 0.045 * S;
  const floorThick = 0.095 * S;
  const floorTopY = floorBotY + floorThick;
  const rThwart = 0.11 * S;
  const thwartY = rTube * 1.04;
  const frontThwartZ = straightHalfL * 0.30;
  const rearThwartZ = -straightHalfL * 0.42;
  const boxW = 0.46 * S;
  const boxH = 0.20 * S;
  const boxD = 0.30 * S;
  const boxZ = Math.min(straightHalfL + trackHalfW * 0.22, frontThwartZ + rThwart + boxD * 0.5 + 0.06 * S);
  const boxBaseY = floorTopY + 0.012 * S;
  const boxLidHingeY = boxBaseY + boxH;
  const boxLidHingeZ = boxZ - boxD * 0.5;
  const oarlockZ = -straightHalfL * 0.05;
  const oarlockY = rTube * 2.0 + 0.025 * S;
  const oarLen = 1.38 * S;
  const rShaft = 0.018 * S;
  const rRub = 0.028 * S;
  const rRope = 0.014 * S;
  const rValve = 0.026 * S;
  const rLantern = 0.068 * S;

  const L = strictLayout({
    S, raftL, raftW, rTube, trackHalfW, straightHalfL,
    floorBotY, floorThick, floorTopY, rThwart, thwartY,
    frontThwartZ, rearThwartZ,
    boxW, boxH, boxD, boxZ, boxBaseY, boxLidHingeY, boxLidHingeZ,
    oarlockZ, oarlockY, oarLen, rShaft, rRub, rRope, rValve, rLantern
  });

  const matHull = makeMat('mat_raft_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_raft_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });
  const matFloor = makeMat('mat_raft_floor', 'secondary_trim', {
    color: pal.floor,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.50
  });
  const matDryBox = makeMat('mat_raft_drybox', 'primary_surface', {
    color: pal.dryBox,
    roughness: 0.36,
    metalness: 0.06
  });
  const matWood = makeMat('mat_raft_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matRope = makeMat('mat_raft_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.55
  });
  const matMetal = makeMat('mat_raft_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_raft_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBag = makeMat('mat_raft_bag', 'cloth_accent', {
    color: pal.bag,
    roughness: 0.64,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_raft_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_raft_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_raft_hull) matByName.mat_raft_hull.color.set(p.hull);
    if (matByName.mat_raft_rubber) matByName.mat_raft_rubber.color.set(p.rubber);
    if (matByName.mat_raft_floor) matByName.mat_raft_floor.color.set(p.floor);
    if (matByName.mat_raft_drybox) matByName.mat_raft_drybox.color.set(p.dryBox);
    if (matByName.mat_raft_wood) matByName.mat_raft_wood.color.set(p.wood);
    if (matByName.mat_raft_rope) matByName.mat_raft_rope.color.set(p.rope);
    if (matByName.mat_raft_bag) matByName.mat_raft_bag.color.set(p.bag);
    if (matByName.mat_raft_emissive) {
      matByName.mat_raft_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_raft_emissive, gHex, 0.20);
      setNightEmissive(matByName.mat_raft_emissive, gHex, 1.45);
    }
  });

  const evalPontoonPoint = (theta, radialOffset = 0) => {
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const rx = L.trackHalfW + radialOffset;
    const rzArc = L.trackHalfW * 0.90 + radialOffset;
    const x = c * rx;
    const z = (s >= 0 ? L.straightHalfL : -L.straightHalfL) + s * rzArc;
    const bowLift = s > 0 ? Math.pow(s, 2.2) * 0.065 * S : Math.pow(-s, 2.4) * 0.028 * S;
    return [x, L.rTube + bowLift, z];
  };

  const ringPts = [];
  const ringRadii = [];
  const rubPts = [];
  const nRing = 24;
  for (let i = 0; i < nRing; i++) {
    const theta = (i / nRing) * Math.PI * 2;
    const s = Math.sin(theta);
    const pt = evalPontoonPoint(theta, 0);
    ringPts.push(pt);
    const nosePinch = s > 0.5 ? 1.0 - (s - 0.5) * 0.16 : 1.0;
    ringRadii.push(L.rTube * nosePinch);
    const rubPt = evalPontoonPoint(theta, L.rTube * nosePinch * 0.92);
    rubPts.push([rubPt[0], rubPt[1] - 0.008 * S, rubPt[2]]);
  }

  const hullGeo = makeTaperedTube(ringPts, ringRadii, lodSeg(52, 32), lodSeg(18, 12), {
    closed: true,
    normalHint: [0, 1, 0]
  });
  const hullMesh = markNamedPart(makeMesh('raft_pontoon_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const rubGeo = makeTaperedTube(rubPts, L.rRub, lodSeg(52, 32), lodSeg(10, 8), {
    closed: true,
    profile: 'd_trim',
    aspect: 1.45,
    normalHint: [0, 1, 0]
  });
  const rubMesh = markNamedPart(makeMesh('raft_rub_strake', rubGeo, matRubber));
  animGroup.add(rubMesh);
  rubGeo.dispose();

  const floorPts = [];
  const nFloor = 20;
  for (let i = 0; i < nFloor; i++) {
    const theta = (i / nFloor) * Math.PI * 2;
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const fx = c * (L.trackHalfW - L.rTube * 0.42);
    const fz = (s >= 0 ? L.straightHalfL : -L.straightHalfL) + s * (L.trackHalfW * 0.86 - L.rTube * 0.42);
    floorPts.push([fx, fz]);
  }
  const floorGeo = makeBeveledExtrude(floorPts, L.floorThick, 0.014 * S, {
    axis: 'y',
    bevelSegments: 2
  });
  const floorMesh = markNamedPart(makeMesh('raft_floor_deck', floorGeo, matFloor));
  floorMesh.position.set(0, L.floorBotY + L.floorThick * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const ribLen = L.straightHalfL * 1.95;
  const ribGeo = makeRoundedBox(0.088 * S, 0.022 * S, ribLen, 0.009 * S, 2, 2.3);
  for (const [ri, rx] of [-0.24, -0.12, 0, 0.12, 0.24].entries()) {
    const rib = makeMesh(`raft_floor_rib_${ri + 1}`, ribGeo, matRubber);
    rib.position.set(rx * S, L.floorTopY + 0.004 * S, -0.02 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const thwartSpecs = [
    ['front', L.frontThwartZ],
    ['rear', L.rearThwartZ]
  ];
  const padGeo = makeRoundedBox(L.trackHalfW * 1.15, 0.022 * S, L.rThwart * 1.18, 0.008 * S, 2, 2.3);
  for (const [tag, tz] of thwartSpecs) {
    const spanX = L.trackHalfW - L.rTube * 0.35;
    const tPts = [
      [-spanX - 0.05 * S, L.thwartY, tz],
      [-spanX * 0.45, L.thwartY + 0.008 * S, tz],
      [0, L.thwartY + 0.012 * S, tz],
      [spanX * 0.45, L.thwartY + 0.008 * S, tz],
      [spanX + 0.05 * S, L.thwartY, tz]
    ];
    const tRadii = [L.rThwart * 0.88, L.rThwart, L.rThwart * 1.04, L.rThwart, L.rThwart * 0.88];
    const tGeo = makeTaperedTube(tPts, tRadii, lodSeg(16, 10), lodSeg(14, 10), { normalHint: [0, 1, 0] });
    const tMesh = markNamedPart(makeMesh(`raft_thwart_${tag}`, tGeo, matHull));
    animGroup.add(tMesh);
    tGeo.dispose();

    const seatPad = makeMesh(`raft_seat_pad_${tag}`, padGeo, matRubber);
    seatPad.position.set(0, L.thwartY + L.rThwart + 0.005 * S, tz);
    animGroup.add(seatPad);
  }
  padGeo.dispose();

  const seamGeo = new THREE.TorusGeometry(L.rTube * 0.99, 0.014 * S, 8, lodSeg(18, 12));
  for (const sx of [-1, 1]) {
    for (const [si, sz] of [L.straightHalfL * 0.82, -L.straightHalfL * 0.82].entries()) {
      const seam = makeMesh(`raft_seam_${sx > 0 ? 'l' : 'r'}_${si + 1}`, seamGeo, matRubber);
      seam.position.set(sx * L.trackHalfW, L.rTube, sz);
      animGroup.add(seam);
    }
  }
  seamGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, 0],
    [L.rValve * 1.35, 0],
    [L.rValve * 1.35, 0.012 * S],
    [L.rValve * 0.92, 0.016 * S],
    [L.rValve * 0.92, 0.032 * S],
    [L.rValve * 0.70, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  for (const [vi, sx, vz] of [[1, 1, L.rearThwartZ + 0.16 * S], [2, -1, L.frontThwartZ - 0.16 * S]]) {
    const valve = makeMesh(`raft_air_valve_${vi}`, valveGeo, matRubber);
    valve.position.set(sx * (L.trackHalfW - L.rTube * 0.56), L.rTube * 1.72, vz);
    valve.rotation.z = sx * 0.62;
    animGroup.add(valve);
  }
  valveGeo.dispose();

  const dPatchGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.072 * S, 0.007 * S, 1, 2.5);
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ropeAnchors = [];
    const nAnchors = 4;
    for (let ai = 0; ai < nAnchors; ai++) {
      const frac = -0.82 + (ai / (nAnchors - 1)) * 1.64;
      const az = frac * L.straightHalfL;
      const ax = sx * (L.trackHalfW + L.rTube * 0.76);
      const ay = L.rTube * 1.66;

      const patch = makeMesh(`raft_dring_pad_${sideTag}_${ai + 1}`, dPatchGeo, matRubber);
      patch.position.set(ax, ay, az);
      patch.rotation.z = -sx * 0.72;
      animGroup.add(patch);

      const ring = makeMesh(`raft_dring_${sideTag}_${ai + 1}`, dRingGeo, matBrass);
      ring.position.set(ax + sx * 0.014 * S, ay + 0.012 * S, az);
      ring.rotation.y = Math.PI * 0.5;
      animGroup.add(ring);

      ropeAnchors.push([ax + sx * 0.024 * S, ay + 0.010 * S, az]);
      if (ai < nAnchors - 1) {
        const nextZ = (-0.82 + ((ai + 1) / (nAnchors - 1)) * 1.64) * L.straightHalfL;
        ropeAnchors.push([ax + sx * 0.036 * S, ay - 0.032 * S, (az + nextZ) * 0.5]);
      }
    }
    const grabRopeGeo = makeTaperedTube(ropeAnchors, L.rRope, lodSeg(26, 16), 8, { normalHint: [0, 1, 0] });
    const grabRope = markNamedPart(makeMesh(`raft_grab_line_${sideTag}`, grabRopeGeo, matRope));
    animGroup.add(grabRope);
    grabRopeGeo.dispose();
  }
  dPatchGeo.dispose();
  dRingGeo.dispose();

  const bowPt = evalPontoonPoint(Math.PI * 0.5, L.rTube * 0.84);
  const bowHandlePts = [
    [-0.085 * S, bowPt[1] + 0.05 * S, bowPt[2] - 0.015 * S],
    [-0.045 * S, bowPt[1] + 0.075 * S, bowPt[2] + 0.042 * S],
    [0.045 * S, bowPt[1] + 0.075 * S, bowPt[2] + 0.042 * S],
    [0.085 * S, bowPt[1] + 0.05 * S, bowPt[2] - 0.015 * S]
  ];
  const bowHandleGeo = makeTaperedTube(bowHandlePts, 0.018 * S, 12, 8, { normalHint: [0, 1, 0] });
  const bowHandle = markNamedPart(makeMesh('raft_bow_handle', bowHandleGeo, matRubber));
  animGroup.add(bowHandle);
  bowHandleGeo.dispose();

  const sternPt = evalPontoonPoint(-Math.PI * 0.5, 0);
  const transomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.046 * S, 0.010 * S, 2, 2.4));
  const transom = markNamedPart(makeMesh('raft_stern_transom', transomGeo, matWood));
  transom.position.set(0, sternPt[1] + 0.055 * S, sternPt[2] + 0.03 * S);
  animGroup.add(transom);
  transomGeo.dispose();

  const clampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.12 * S, 0.062 * S, 0.008 * S, 1, 2.8));
  const clampPlate = makeMesh('raft_transom_plate', clampPlateGeo, matMetal);
  clampPlate.position.set(0, sternPt[1] + 0.115 * S, sternPt[2] + 0.03 * S);
  animGroup.add(clampPlate);
  clampPlateGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]], 8);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`raft_transom_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    bolt.position.set(sx * 0.085 * S, sternPt[1] + 0.12 * S, sternPt[2] - 0.002 * S);
    bolt.rotation.x = -Math.PI * 0.5;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const railGeo = makeRoundedBox(L.boxW + 0.04 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.6);
  for (const [ri, rz] of [L.boxZ - L.boxD * 0.36, L.boxZ + L.boxD * 0.36].entries()) {
    const rail = makeMesh(`drybox_mount_rail_${ri + 1}`, railGeo, matRubber);
    rail.position.set(0, L.floorTopY + 0.006 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const dryBoxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.028 * S, L.boxH * 0.72, 0.012 * S, { upAxis: '+y' });
  const dryBoxBase = markNamedPart(makeMesh('bow_drybox_base', dryBoxGeo, matDryBox));
  dryBoxBase.position.set(0, L.boxBaseY + L.boxH * 0.5, L.boxZ);
  animGroup.add(dryBoxBase);
  dryBoxGeo.dispose();

  const medKitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, 0.10 * S, 0.008 * S, 1, 2.6));
  const medKit = makeMesh('drybox_firstaid_kit', medKitGeo, matRope);
  medKit.position.set(-0.075 * S, L.boxBaseY + 0.085 * S, L.boxZ - 0.01 * S);
  medKit.rotation.y = 0.12;
  animGroup.add(medKit);
  medKitGeo.dispose();

  const flareGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.13 * S], [0.016 * S, 0.145 * S], [0, 0.145 * S]], 10);
  const flare = makeMesh('drybox_signal_flare', flareGeo, matEmissive, false);
  flare.position.set(0.095 * S, L.boxBaseY + 0.085 * S, L.boxZ - 0.03 * S);
  flare.rotation.set(0.18, 0.25, Math.PI * 0.48);
  animGroup.add(flare);
  flareGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_drybox_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.code, w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('drybox_front_badge', dryBoxBase, matBadgeDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.boxLidHingeY, L.boxLidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidH = 0.048 * S;
  const lidArch = 0.028 * S;
  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, lidH, L.boxD, L.boxD * 0.96, lidArch, {
    hollow: true,
    wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('bow_drybox_lid', lidGeo, matDryBox));
  lidMesh.position.set(0, lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`drybox_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
    latch.position.set(sx * L.boxW * 0.30, -0.008 * S, L.boxD + 0.006 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const lidHandlePts = [
    [-0.07 * S, lidH + lidArch - 0.008 * S, L.boxD * 0.5],
    [-0.05 * S, lidH + lidArch + 0.032 * S, L.boxD * 0.5],
    [0.05 * S, lidH + lidArch + 0.032 * S, L.boxD * 0.5],
    [0.07 * S, lidH + lidArch - 0.008 * S, L.boxD * 0.5]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.010 * S, 10, 8, { normalHint: [0, 0, 1] });
  const lidHandle = makeMesh('drybox_lid_handle', lidHandleGeo, matRubber);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const oarlockPadGeo = makeRoundedBox(0.12 * S, 0.038 * S, 0.16 * S, 0.012 * S, 2, 2.4);
  const oarlockCollarGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.042 * S],
    [0.016 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 10);
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.028 * S, 0.028 * S, 0.009 * S, 1, 2.4));
  const bladePts = [
    [-0.022 * S, 0],
    [0.022 * S, 0],
    [0.078 * S, 0.12 * S],
    [0.088 * S, 0.34 * S],
    [0.058 * S, 0.44 * S],
    [-0.058 * S, 0.44 * S],
    [-0.088 * S, 0.34 * S],
    [-0.078 * S, 0.12 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.016 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lockX = sx * L.trackHalfW;
    const lockBaseY = L.rTube * 2.0 - 0.014 * S;

    const pad = makeMesh(`raft_oarlock_pad_${tag}`, oarlockPadGeo, matRubber);
    pad.position.set(lockX, lockBaseY, L.oarlockZ);
    animGroup.add(pad);

    const collar = makeMesh(`raft_oarlock_pin_${tag}`, oarlockCollarGeo, matMetal);
    collar.position.set(lockX, lockBaseY + 0.012 * S, L.oarlockZ);
    animGroup.add(collar);

    const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${tag}_pivot`, animGroup, [lockX, L.oarlockY + 0.028 * S, L.oarlockZ], {
      role: 'oar_row',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y', 'x'],
      limitsDeg: { y: [-45, 45], x: [-22, 22] },
      defaultOpenRatio: openAmount
    }));

    const yawOffset = sx * (0.20 + openAmount * 0.58);
    const pitchOffset = -0.04 - openAmount * 0.12;
    const oarOffset = makeOffsetGroup(oarPivot, `oar_${tag}_offset`, { rot: [pitchOffset, yawOffset, 0] });

    const inLen = 0.42 * S;
    const outLen = L.oarLen - inLen;
    const shaftGeo = makeTaperedTube([
      [0, 0, -inLen],
      [0, 0, 0],
      [0, 0, outLen]
    ], [L.rShaft * 0.92, L.rShaft * 1.15, L.rShaft * 0.95], 12, 10, { normalHint: [0, 1, 0] });
    const shaft = markNamedPart(makeMesh(`raft_oar_shaft_${tag}`, shaftGeo, matWood));
    oarOffset.add(shaft);
    shaftGeo.dispose();

    const dripRing = makeMesh(`raft_oar_collar_${tag}`, new THREE.TorusGeometry(L.rShaft * 1.25, 0.008 * S, 6, 12), matRubber);
    dripRing.position.set(0, 0, 0);
    oarOffset.add(dripRing);

    const grip = makeMesh(`raft_oar_grip_${tag}`, gripGeo, matRubber);
    grip.position.set(0, 0, -inLen - 0.012 * S);
    oarOffset.add(grip);

    const blade = markNamedPart(makeMesh(`raft_oar_blade_${tag}`, bladeGeo, matHull));
    blade.position.set(0, 0, outLen - 0.02 * S);
    blade.rotation.x = Math.PI * 0.5;
    oarOffset.add(blade);
  }
  oarlockPadGeo.dispose();
  oarlockCollarGeo.dispose();
  gripGeo.dispose();
  bladeGeo.dispose();

  if (hasExpeditionGear) {
    const lanternBasePos = [0.20 * S, sternPt[1] + 0.175 * S, sternPt[2] + 0.03 * S];
    const lBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.05, 0],
      [L.rLantern * 1.05, 0.032 * S],
      [L.rLantern * 0.88, 0.042 * S],
      [0, 0.042 * S]
    ], 12);
    const lBase = markNamedPart(makeMesh('stern_lantern_base', lBaseGeo, matBrass));
    lBase.position.set(lanternBasePos[0], lanternBasePos[1], lanternBasePos[2]);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.42, 0.01 * S],
      [L.rLantern * 0.48, 0.065 * S],
      [L.rLantern * 0.25, 0.11 * S],
      [0, 0.115 * S]
    ], 10);
    const lCore = makeMesh('stern_lantern_core', lCoreGeo, matEmissive, false);
    lCore.position.set(lanternBasePos[0], lanternBasePos[1] + 0.038 * S, lanternBasePos[2]);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.82, 0],
      [L.rLantern * 0.88, 0.065 * S],
      [L.rLantern * 0.80, 0.13 * S],
      [0, 0.13 * S]
    ], 12);
    const lGlass = makeMesh('stern_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lanternBasePos[0], lanternBasePos[1] + 0.036 * S, lanternBasePos[2]);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.15, 0],
      [L.rLantern * 0.92, 0.034 * S],
      [L.rLantern * 0.35, 0.056 * S],
      [0, 0.062 * S]
    ], 12);
    const lCap = makeMesh('stern_lantern_cap', lCapGeo, matBrass);
    lCap.position.set(lanternBasePos[0], lanternBasePos[1] + 0.162 * S, lanternBasePos[2]);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const bagGeo = makeSmoothBlob(0.145 * S, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.45, seed: 19
    });
    const dryBag = markNamedPart(makeMesh('stern_expedition_drybag', bagGeo, matBag));
    dryBag.position.set(-0.14 * S, L.floorTopY + 0.095 * S, L.rearThwartZ - 0.25 * S);
    dryBag.rotation.set(0, 0.24 + (rand() - 0.5) * 0.05, 0.04);
    animGroup.add(dryBag);
    bagGeo.dispose();

    const bagStrapGeo = new THREE.TorusGeometry(0.115 * S, 0.012 * S, 6, 14);
    const bagStrap = makeMesh('stern_drybag_strap', bagStrapGeo, matRubber);
    bagStrap.position.set(-0.14 * S, L.floorTopY + 0.095 * S, L.rearThwartZ - 0.25 * S);
    bagStrap.rotation.y = 0.24;
    animGroup.add(bagStrap);
    bagStrapGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.095 * S, 0.018 * S, 8, 16);
    for (const [ci, cy] of [0.018, 0.048].entries()) {
      const coil = makeMesh(`stern_throw_rope_${ci + 1}`, coilGeo, matRope);
      coil.position.set(0.14 * S, L.floorTopY + cy * S, L.rearThwartZ - 0.26 * S);
      coil.rotation.x = Math.PI * 0.5;
      animGroup.add(coil);
    }
    coilGeo.dispose();

    const beaconPodGeo = makeRoundedBox(0.12 * S, 0.046 * S, 0.095 * S, 0.012 * S, 2, 2.5);
    const beaconPod = markNamedPart(makeMesh('bow_nav_beacon_housing', beaconPodGeo, matRubber));
    beaconPod.position.set(0, bowPt[1] + L.rTube * 0.82, bowPt[2] - L.rTube * 0.65);
    beaconPod.rotation.x = -0.18;
    animGroup.add(beaconPod);
    beaconPodGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.030 * S, 0.022 * S],
      [0.018 * S, 0.034 * S],
      [0, 0.036 * S]
    ], 10);
    const beaconLens = makeMesh('bow_nav_beacon_lens', beaconLensGeo, matEmissive, false);
    beaconLens.position.set(0, bowPt[1] + L.rTube * 0.82 + 0.020 * S, bowPt[2] - L.rTube * 0.65);
    beaconLens.rotation.x = -0.18;
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();
  }

  addSocket('seat_point', animGroup, [0, L.thwartY + L.rThwart + 0.016 * S, L.rearThwartZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.thwartY + L.rThwart + 0.016 * S, L.frontThwartZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.floorTopY + 0.012 * S, L.rearThwartZ - 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.boxBaseY + L.boxH * 0.45, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidH + lidArch, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_raft_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(dryBoxBase, {
    name: 'col_bow_drybox',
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