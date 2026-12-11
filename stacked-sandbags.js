// Asset: stacked_sandbags | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical curved running-bond sandbag barricade with optional timber stakes, hazard stencil & clip-on warning beacon.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'stacked_sandbags',
  name: 'Stacked Sandbags Barricade',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'destructible_barricade', 'customizable_colorway'],
  sceneTags: ['sandbags', 'barricade', 'cover', 'military', 'construction', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center crest of sandbag wall for mounting bipod weapons, lanterns, or small props',
    front_entry: 'Front tactical face (+Z) for attaching barricade warnings or status signifiers',
    slot_1: 'Rear sheltered ledge (-Z) behind the barricade for resting gear or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'field_burlap',
      options: ['field_burlap', 'olive_tactical', 'flood_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.45,
      step: 0.1
    },
    stackTiers: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasReinforcementKit: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Field Burlap Barricade',
      values: { colorway: 'field_burlap', accentColor: '', wallWidth: 1.85, stackTiers: 4, hasReinforcementKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low hasty Cover',
      values: { colorway: 'olive_tactical', accentColor: '', wallWidth: 1.35, stackTiers: 2, hasReinforcementKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Flood Fortification',
      values: { colorway: 'flood_hazard', accentColor: '', wallWidth: 2.45, stackTiers: 5, hasReinforcementKit: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Checkpoint',
      values: { colorway: 'olive_tactical', accentColor: '#FF9E2C', wallWidth: 1.95, stackTiers: 4, hasReinforcementKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unbraced Sandwall',
      values: { colorway: 'flood_hazard', accentColor: '#00E5FF', wallWidth: 2.15, stackTiers: 3, hasReinforcementKit: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'barbed_wire_coil',
    'wooden_ammo_crate',
    'portable_floodlight_tripod',
    'concrete_jersey_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['field_burlap', 'olive_tactical', 'flood_hazard'], 'field_burlap');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallWidth = clamp(options.wallWidth, 1.35, 2.45, 1.85);
  const stackTiers = clampInt(options.stackTiers, 2, 5, 4);
  const hasReinforcementKit = options.hasReinforcementKit !== undefined ? Boolean(options.hasReinforcementKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wallWidth, stackTiers, hasReinforcementKit, nightMode, scale: scaleVal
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
    field_burlap: {
      bagA: '#C7A97C', bagB: '#B59466', sand: '#D8BD8B', timber: '#865B38',
      rope: '#7A5E42', iron: '#3A414A', brass: '#D4A24C', ammo: '#4A5D3F',
      beacon: '#FF9E2C', hazardBg: '#E6B325', hazardStripe: '#262A30'
    },
    olive_tactical: {
      bagA: '#7F8463', bagB: '#6E7354', sand: '#C6B083', timber: '#6E4C30',
      rope: '#5C513D', iron: '#323840', brass: '#C49A45', ammo: '#3D4D36',
      beacon: '#FF6B35', hazardBg: '#D9A426', hazardStripe: '#1F2429'
    },
    flood_hazard: {
      bagA: '#D9CBB2', bagB: '#C7B89D', sand: '#DEC492', timber: '#94673F',
      rope: '#8A5B36', iron: '#3D444E', brass: '#E0A83C', ammo: '#C94A38',
      beacon: '#FF3B30', hazardBg: '#F2B705', hazardStripe: '#22262B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.field_burlap;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bagL = 0.52 * S;
  const bagH = 0.155 * S;
  const bagD = 0.31 * S;
  const bagPitchX = bagL * 0.85;
  const tierStepY = bagH * 0.81;
  const baseY0 = bagH * 0.45;
  const baseCols = Math.max(3, Math.round(wallWidth / 0.47));
  const halfSpanMax = (baseCols - 1) * bagPitchX * 0.5;
  const wallH = baseY0 + (stackTiers - 1) * tierStepY + bagH * 0.52;
  const arcDepth = 0.14 * S;
  const rStake = 0.032 * S;
  const stakeH = wallH + 0.15 * S;
  const ammoW = 0.32 * S;
  const ammoH = 0.20 * S;
  const ammoD = 0.17 * S;
  const rBeacon = 0.056 * S;

  const L = strictLayout({
    S, bagL, bagH, bagD, bagPitchX, tierStepY, baseY0, baseCols,
    halfSpanMax, wallH, arcDepth, rStake, stakeH, ammoW, ammoH, ammoD, rBeacon,
    stackTiers, hasReinforcementKit
  });

  const matBagA = makeMat('mat_sandbag_primary', 'cloth_accent', {
    color: pal.bagA, roughness: 0.88, metalness: 0.01,
    microKind: 'woven_basket', weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
  });
  const matBagB = makeMat('mat_sandbag_alt', 'primary_surface', {
    color: pal.bagB, roughness: 0.86, metalness: 0.01,
    microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
  });
  const matSand = makeMat('mat_sand_spill', 'stone_mineral', {
    color: pal.sand, roughness: 0.92, metalness: 0.0,
    aoMode: 'warm', aoBottom: 0.76, aoTop: 1.02
  });
  const matTimber = makeMat('mat_timber_stake', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02,
    microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_hemp_cord', 'secondary_trim', {
    color: pal.rope, roughness: 0.82, metalness: 0.02,
    microKind: 'cloth'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAmmo = makeMat('mat_ammo_tin', 'secondary_trim', {
    color: pal.ammo, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.field_burlap;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sandbag_primary) matByName.mat_sandbag_primary.color.set(p.bagA);
    if (matByName.mat_sandbag_alt) matByName.mat_sandbag_alt.color.set(p.bagB);
    if (matByName.mat_sand_spill) matByName.mat_sand_spill.color.set(p.sand);
    if (matByName.mat_timber_stake) matByName.mat_timber_stake.color.set(p.timber);
    if (matByName.mat_hemp_cord) matByName.mat_hemp_cord.color.set(p.rope);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_ammo_tin) matByName.mat_ammo_tin.color.set(p.ammo);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.50);
    }
  });

  // Sculpted pillowed sandbag loft profile (cross-section in N=+Y, B=+Z; loft along X)
  const bagProfile = [];
  const profPts = lodSeg(10, 8);
  for (let i = 0; i < profPts; i++) {
    const a = (i / profPts) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const yHalf = ca < 0 ? L.bagH * 0.45 : L.bagH * 0.55;
    const zHalf = L.bagD * 0.50;
    const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.76) * yHalf;
    const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.76) * zHalf;
    bagProfile.push([px, py]);
  }
  const bagGeo = makeLoftSurface(
    [
      [-L.bagL * 0.50, -0.008 * S, 0],
      [-L.bagL * 0.28, 0.004 * S, 0],
      [0, 0.008 * S, 0],
      [L.bagL * 0.28, 0.004 * S, 0],
      [L.bagL * 0.50, -0.008 * S, 0]
    ],
    [
      { t: 0.00, profile: bagProfile, scaleX: 0.28, scaleY: 0.42 },
      { t: 0.14, profile: bagProfile, scaleX: 0.88, scaleY: 0.94 },
      { t: 0.50, profile: bagProfile, scaleX: 1.04, scaleY: 1.02 },
      { t: 0.86, profile: bagProfile, scaleX: 0.88, scaleY: 0.94 },
      { t: 1.00, profile: bagProfile, scaleX: 0.28, scaleY: 0.42 }
    ],
    { tubularSeg: lodSeg(8, 6), radialSeg: profPts, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true }
  );

  const cordGeo = new THREE.TorusGeometry(L.bagH * 0.26, 0.009 * S, 6, 10);
  cordGeo.rotateY(Math.PI / 2);

  let heroTopCenterBag = null;
  let leftTopBagPos = [L.halfSpanMax * 0.72, L.wallH, -L.arcDepth * 0.55];

  // Primary running-bond curved barricade wall
  for (let t = 0; t < L.stackTiers; t++) {
    const isOdd = t % 2 === 1;
    const isTop = t === L.stackTiers - 1;
    const cols = isOdd ? Math.max(2, L.baseCols - 1) : (isTop && L.stackTiers >= 4 ? Math.max(2, L.baseCols - 1) : L.baseCols);
    const tierSpan = (cols - 1) * L.bagPitchX;
    const yTier = L.baseY0 + t * L.tierStepY;
    const zTierInset = -t * 0.012 * S;

    for (let c = 0; c < cols; c++) {
      const u = cols > 1 ? (c / (cols - 1)) * 2 - 1 : 0;
      const uGlobal = L.halfSpanMax > 0.01 ? (u * tierSpan * 0.5) / L.halfSpanMax : 0;
      const bx = u * tierSpan * 0.5 + (rand() - 0.5) * 0.014 * S;
      const bz = -uGlobal * uGlobal * L.arcDepth + zTierInset + (rand() - 0.5) * 0.016 * S;
      const by = yTier + (t > 0 ? (rand() - 0.5) * 0.008 * S : 0);
      const yaw = uGlobal * 0.22 + (rand() - 0.5) * 0.055;
      const roll = t > 0 ? (rand() - 0.5) * 0.045 : 0;
      const pitch = t > 0 ? (rand() - 0.5) * 0.035 : 0;

      const bagMat = (t + c) % 2 === 0 ? matBagA : matBagB;
      const bagMesh = makeMesh(`sandbag_t${t}_c${c}`, bagGeo, bagMat);
      bagMesh.position.set(bx, by, bz);
      bagMesh.rotation.set(pitch, yaw, roll);
      if (isTop && c === Math.floor(cols / 2)) {
        heroTopCenterBag = markNamedPart(bagMesh);
      }
      if (isTop && c === cols - 1) {
        leftTopBagPos = [bx, by + L.bagH * 0.48, bz];
      }
      animGroup.add(bagMesh);

      // Cinch tie-cord on outer/top hero bags for crisp sack silhouette
      if (isTop || c === 0 || c === cols - 1) {
        const endSign = c === 0 ? -1 : 1;
        const cord = makeMesh(`sandbag_cord_t${t}_c${c}`, cordGeo, matRope);
        const cx = bx + Math.cos(yaw) * endSign * (L.bagL * 0.39);
        const cz = bz - Math.sin(yaw) * endSign * (L.bagL * 0.39);
        cord.position.set(cx, by - 0.002 * S, cz);
        cord.rotation.set(pitch, yaw, roll);
        animGroup.add(cord);
      }
    }
  }

  // Wing return bags on left (+X) & right (-X) flanks for 360-degree tactical depth
  const wingTiers = Math.max(1, L.stackTiers - 1);
  for (const side of [-1, 1]) {
    const tag = side > 0 ? 'l' : 'r';
    for (let wt = 0; wt < wingTiers; wt++) {
      const wx = side * (L.halfSpanMax + L.bagL * 0.22 - wt * 0.025 * S);
      const wz = -L.arcDepth - L.bagL * 0.32 - (wt % 2) * 0.045 * S;
      const wy = L.baseY0 + wt * L.tierStepY;
      const wYaw = side * (1.16 + (rand() - 0.5) * 0.06);
      const wingBag = makeMesh(`sandbag_wing_${tag}_t${wt}`, bagGeo, wt % 2 === 0 ? matBagB : matBagA);
      wingBag.position.set(wx, wy, wz);
      wingBag.rotation.set(0, wYaw, wt > 0 ? (rand() - 0.5) * 0.04 : 0);
      animGroup.add(wingBag);
    }
  }
  bagGeo.dispose();
  cordGeo.dispose();

  // Organic sand spill mounds tucked at the base seam
  const spillSpecs = [
    [-L.halfSpanMax * 0.55, L.bagD * 0.44, 1.35, 0.34, 0.85, 11],
    [L.halfSpanMax * 0.42, L.bagD * 0.48, 1.15, 0.30, 0.78, 23],
    [0.08 * S, -L.bagD * 0.48, 1.25, 0.32, 0.82, 37]
  ];
  for (let i = 0; i < spillSpecs.length; i++) {
    const [sx, sz, scX, scY, scZ, sd] = spillSpecs[i];
    const spillGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 10, hSeg: 6, amp: 0.10, freq: 3.2, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: sd
    });
    const spill = makeMesh(`sand_spill_${i + 1}`, spillGeo, matSand);
    spill.position.set(sx, 0.028 * S, sz);
    animGroup.add(spill);
    spillGeo.dispose();
  }

  // Optional Reinforcement Kit: wooden picket stakes, timber bracing rail, rear kick-braces & hazard sign
  let beaconAnchor = [leftTopBagPos[0], leftTopBagPos[1], leftTopBagPos[2]];
  let beaconOnStake = false;

  if (L.hasReinforcementKit) {
    const stakeProfile = [
      [0, 0],
      [L.rStake, 0],
      [L.rStake * 1.02, L.stakeH * 0.82],
      [L.rStake * 0.84, L.stakeH * 0.90],
      [0.004 * S, L.stakeH],
      [0, L.stakeH]
    ];
    const stakeGeo = makeLatheProfile(stakeProfile, lodSeg(8, 6));
    const collarGeo = new THREE.CylinderGeometry(L.rStake * 1.16, L.rStake * 1.16, 0.036 * S, lodSeg(8, 6));
    const stakeUs = L.baseCols >= 5 ? [-0.84, -0.30, 0.30, 0.84] : [-0.78, -0.24, 0.24, 0.78];
    const stakePts = [];

    for (let i = 0; i < stakeUs.length; i++) {
      const u = stakeUs[i];
      const sx = u * L.halfSpanMax;
      const sz = -u * u * L.arcDepth + L.bagD * 0.50 + L.rStake * 0.45;
      const stake = makeMesh(`picket_stake_${i + 1}`, stakeGeo, matTimber);
      stake.position.set(sx, 0, sz);
      stake.rotation.set(-0.04, 0, (rand() - 0.5) * 0.03);
      if (i === stakeUs.length - 1) {
        markNamedPart(stake);
        beaconAnchor = [sx, L.stakeH - 0.03 * S, sz - L.stakeH * 0.04];
        beaconOnStake = true;
      }
      animGroup.add(stake);

      const collar = makeMesh(`stake_collar_${i + 1}`, collarGeo, matIron);
      collar.position.set(sx, L.stakeH * 0.81, sz - L.stakeH * 0.81 * 0.04);
      collar.rotation.x = -0.04;
      animGroup.add(collar);

      stakePts.push([sx, L.wallH * 0.48, sz + L.rStake * 0.55]);
    }
    stakeGeo.dispose();
    collarGeo.dispose();

    // Horizontal timber bracing rail curving across the front stakes
    const railGeo = makeTaperedTube(stakePts, 0.026 * S, lodSeg(12, 8), 6, {
      profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
    });
    const railMesh = markNamedPart(makeMesh('front_bracing_rail', railGeo, matTimber));
    animGroup.add(railMesh);
    railGeo.dispose();

    // Hemp lashing bands binding rail to stakes
    const lashGeo = new THREE.TorusGeometry(L.rStake * 1.38, 0.010 * S, 6, 10);
    for (let i = 0; i < stakePts.length; i++) {
      const [lx, ly, lz] = stakePts[i];
      const lash = makeMesh(`rail_lashing_${i + 1}`, lashGeo, matRope);
      lash.position.set(lx, ly, lz - 0.014 * S);
      lash.rotation.set(Math.PI * 0.38, 0, 0.25 * (i % 2 === 0 ? 1 : -1));
      animGroup.add(lash);
    }
    lashGeo.dispose();

    // Rear (-Z) diagonal kick-braces & ground pegs for back_34 structural polish
    const pegGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.16 * S], [0, 0.20 * S]], 6);
    for (const side of [-1, 1]) {
      const tag = side > 0 ? 'l' : 'r';
      const u = side * 0.52;
      const bx = u * L.halfSpanMax;
      const zWallRear = -u * u * L.arcDepth - L.bagD * 0.42;
      const zPeg = zWallRear - 0.32 * S;
      const peg = makeMesh(`rear_anchor_peg_${tag}`, pegGeo, matTimber);
      peg.position.set(bx, 0, zPeg);
      peg.rotation.x = 0.18;
      animGroup.add(peg);

      const brace = makeStrutBetween(
        `rear_kick_brace_${tag}`,
        [bx, L.wallH * 0.66, zWallRear + 0.03 * S],
        [bx, 0.07 * S, zPeg + 0.01 * S],
        [0.022 * S, 0.024 * S],
        matTimber,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
      markNamedPart(brace);
    }
    pegGeo.dispose();

    // Front stenciled metal hazard / sector sign plate
    const signW = 0.42 * S;
    const signH = 0.22 * S;
    const signD = 0.022 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.008 * S, 1, 2.8));
    const signMesh = markNamedPart(makeMesh('hazard_sign_plate', signGeo, matIron));
    const signZ = L.bagD * 0.50 + L.rStake * 1.45 + signD * 0.5;
    signMesh.position.set(0, L.wallH * 0.48, signZ);
    animGroup.add(signMesh);
    signGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 6, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const rv = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (signW * 0.42), L.wallH * 0.48 + sy * (signH * 0.38), signZ + signD * 0.52);
        animGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_hazard_stencil_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.hazardBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.hazardStripe;
      const stripeH = Math.round(h * 0.22);
      for (let x = -h; x < w + h; x += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 14, 0);
        ctx2d.lineTo(x + 2, stripeH);
        ctx2d.lineTo(x - 12, stripeH);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(x, h - stripeH);
        ctx2d.lineTo(x + 14, h - stripeH);
        ctx2d.lineTo(x + 2, h);
        ctx2d.lineTo(x - 12, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = pal.hazardStripe;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SECTOR 04', w * 0.5, h * 0.50, w - 24);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

    mountSurfaceDecal('hazard_sign_decal', signMesh, matHazardDecal, [signW * 0.90, signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Tactical Clip-On Warning Beacon (mounted on left corner stake or steel saddle bracket on top-left bag)
  const [bAx, bAy, bAz] = beaconAnchor;
  if (!beaconOnStake) {
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 2.2, 0.028 * S, L.rBeacon * 2.2, 0.006 * S, 1, 2.8));
    const saddle = makeMesh('beacon_saddle_bracket', saddleGeo, matIron);
    saddle.position.set(bAx, bAy - 0.006 * S, bAz);
    animGroup.add(saddle);
    saddleGeo.dispose();
  }

  const beaconBaseGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBeacon * 1.04, L.rBeacon * 1.14, 0.048 * S, 10));
  const beaconBase = markNamedPart(makeMesh('warning_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(bAx, bAy + 0.022 * S, bAz);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconRingGeo = new THREE.CylinderGeometry(L.rBeacon * 1.08, L.rBeacon * 1.08, 0.016 * S, 10);
  const beaconRing = makeMesh('warning_beacon_collar', beaconRingGeo, matBrass);
  beaconRing.position.set(bAx, bAy + 0.050 * S, bAz);
  animGroup.add(beaconRing);
  beaconRingGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 0)));
  const beaconCore = markNamedPart(makeMesh('warning_beacon_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(bAx, bAy + 0.098 * S, bAz);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const lensProfile = [
    [0, 0],
    [L.rBeacon * 0.90, 0],
    [L.rBeacon * 0.92, 0.068 * S],
    [L.rBeacon * 0.72, 0.104 * S],
    [0, 0.114 * S]
  ];
  const beaconLensGeo = makeLatheProfile(lensProfile, lodSeg(12, 8));
  const beaconLens = makeMesh('warning_beacon_lens', beaconLensGeo, matGlass, false);
  beaconLens.position.set(bAx, bAy + 0.052 * S, bAz);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconCapGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBeacon * 0.74, L.rBeacon * 0.96, 0.024 * S, 10));
  const beaconCap = makeMesh('warning_beacon_cap', beaconCapGeo, matIron);
  beaconCap.position.set(bAx, bAy + 0.168 * S, bAz);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  for (let g = 0; g < 3; g++) {
    const ang = (g / 3) * Math.PI * 2 + 0.4;
    const gx = bAx + Math.cos(ang) * L.rBeacon * 0.96;
    const gz = bAz + Math.sin(ang) * L.rBeacon * 0.96;
    makeStrutBetween(
      `beacon_guard_${g + 1}`,
      [gx, bAy + 0.045 * S, gz],
      [gx * 0.999, bAy + 0.162 * S, gz],
      0.006 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 5, parent: animGroup }
    );
  }

  // Rear (-Z) sheltered steel ammo/supply tin for asymmetric back_34 storytelling & PBR contrast
  const ammoX = -L.halfSpanMax * 0.36;
  const ammoZ = -(L.bagD * 0.56 + L.ammoD * 0.50 + 0.09 * S);
  const ammoBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ammoW, L.ammoH, L.ammoD, 0.012 * S, 1, 2.8));
  const ammoBody = markNamedPart(makeMesh('rear_ammo_tin', ammoBodyGeo, matAmmo));
  ammoBody.position.set(ammoX, L.ammoH * 0.5, ammoZ);
  ammoBody.rotation.y = 0.24;
  animGroup.add(ammoBody);
  ammoBodyGeo.dispose();

  const ammoLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ammoW + 0.016 * S, 0.032 * S, L.ammoD + 0.016 * S, 0.008 * S, 1, 2.8));
  const ammoLid = makeMesh('rear_ammo_lid', ammoLidGeo, matIron);
  ammoLid.position.set(ammoX, L.ammoH + 0.006 * S, ammoZ);
  ammoLid.rotation.y = 0.24;
  animGroup.add(ammoLid);
  ammoLidGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const clasp = makeMesh('rear_ammo_clasp', claspGeo, matBrass);
  clasp.position.set(
    ammoX - Math.sin(0.24) * (L.ammoD * 0.52),
    L.ammoH * 0.78,
    ammoZ - Math.cos(0.24) * (L.ammoD * 0.52)
  );
  clasp.rotation.y = 0.24;
  animGroup.add(clasp);
  claspGeo.dispose();

  const handleGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 6, 10, Math.PI);
  const handle = makeMesh('rear_ammo_handle', handleGeo, matIron);
  handle.position.set(ammoX, L.ammoH + 0.022 * S, ammoZ);
  handle.rotation.y = 0.24;
  animGroup.add(handle);
  handleGeo.dispose();

  const matAmmoDecal = makeCanvasDecal('mat_ammo_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D59E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D59E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY 5.56', w * 0.5, h * 0.52, w - 24);
  }, { width: 192, height: 64, roughness: 0.55, metalness: 0.05 });

  mountSurfaceDecal('rear_ammo_decal', ammoBody, matAmmoDecal, [L.ammoW * 0.78, L.ammoH * 0.46], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Standard sockets & analytical colliders
  const topStackY = heroTopCenterBag ? heroTopCenterBag.position.y + L.bagH * 0.52 : L.wallH;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_ranged']
  });
  addSocket('front_entry', animGroup, [0, L.wallH * 0.5, L.bagD * 0.55 + (L.hasReinforcementKit ? 0.09 * S : 0.02 * S)], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.halfSpanMax * 0.35, 0.01 * S, -(L.bagD * 0.60 + 0.16 * S)], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_sandbag_wall',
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