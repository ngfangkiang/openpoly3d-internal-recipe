// Asset: tactical_sandbag_stack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Tactical Cover Fortification

export const meta = {
  id: 'tactical_sandbag_stack',
  name: 'Tactical Sandbag Stack',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'destructible_barricade', 'customizable_colorway'],
  sceneTags: ['tactical', 'sandbag', 'barricade', 'cover', 'military', 'fortification', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center sandbag crest for mounting bipod weapons, ammo tins, or tactical beacons',
    slot_1: 'Rear-left sheltered cover pocket for ammo crates or supply packs',
    slot_2: 'Rear-right sheltered cover pocket for field radios or tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'desert_tan',
      options: ['desert_tan', 'olive_drab', 'urban_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    wallWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.30,
      step: 0.15
    },
    hasFortificationGear: {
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
      label: 'Desert Outpost Barricade',
      values: { colorway: 'desert_tan', accentColor: '', tierCount: 4, wallWidth: 1.85, hasFortificationGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Field Sandbags',
      values: { colorway: 'olive_drab', accentColor: '', tierCount: 3, wallWidth: 1.40, hasFortificationGear: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Fortified Bunker Wall',
      values: { colorway: 'olive_drab', accentColor: '', tierCount: 5, wallWidth: 2.30, hasFortificationGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Perimeter',
      values: { colorway: 'urban_slate', accentColor: '#00E5FF', tierCount: 4, wallWidth: 2.00, hasFortificationGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Urban Cover Stack',
      values: { colorway: 'urban_slate', accentColor: '#FF9E2C', tierCount: 5, wallWidth: 1.55, hasFortificationGear: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'military_ammo_crate',
    'barbed_wire_barricade',
    'concrete_jersey_barrier',
    'tactical_field_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLoftSurface, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['desert_tan', 'olive_drab', 'urban_slate'], 'desert_tan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 3, 5, 4);
  const wallWidth = clamp(options.wallWidth, 1.40, 2.30, 1.85);
  const hasFortificationGear = options.hasFortificationGear !== undefined ? Boolean(options.hasFortificationGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, wallWidth, hasFortificationGear, nightMode, scale: scaleVal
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
    desert_tan:  { bagA: '#C9AE82', bagB: '#B59668', berm: '#7E6A52', wood: '#7D5836', crate: '#556147', iron: '#3A414A', brass: '#D4A24C', beacon: '#FF9E2C' },
    olive_drab:  { bagA: '#78805B', bagB: '#626B49', berm: '#5F5648', wood: '#6B4B2E', crate: '#424E3B', iron: '#353C44', brass: '#C99B45', beacon: '#FF9E2C' },
    urban_slate: { bagA: '#7A828C', bagB: '#626A74', berm: '#4D525A', wood: '#66523E', crate: '#3E4752', iron: '#2F363E', brass: '#C49A48', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.desert_tan;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const wallW = wallWidth * S;
  const bermH = 0.044 * S;
  const bermW = wallW + 0.30 * S;
  const bermD = 1.02 * S;
  const bagLen = 0.44 * S;
  const bagH = 0.165 * S;
  const bagD = 0.28 * S;
  const tierStepY = bagH * 0.83;
  const wallTopY = bermH + (tierCount - 1) * tierStepY + bagH * 0.86;
  const rStake = 0.032 * S;
  const rWire = 0.009 * S;
  const rRivet = 0.010 * S;
  const rBeacon = 0.048 * S;
  const crateW = 0.40 * S;
  const crateH = 0.22 * S;
  const crateD = 0.24 * S;

  const L = strictLayout({
    S, wallW, bermH, bermW, bermD, bagLen, bagH, bagD,
    tierStepY, wallTopY, rStake, rWire, rRivet, rBeacon,
    crateW, crateH, crateD, tierCount
  });

  const matBerm = makeMat('mat_sandbag_berm', 'stone_mineral', {
    color: pal.berm, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBagA = makeMat('mat_sandbag_primary', 'primary_surface', {
    color: pal.bagA, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBagB = makeMat('mat_sandbag_alt', 'cloth_accent', {
    color: pal.bagB, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matWood = makeMat('mat_sandbag_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matCrate = makeMat('mat_sandbag_crate', 'secondary_trim', {
    color: pal.crate, roughness: 0.48, metalness: 0.20, microTexture: true, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_sandbag_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sandbag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_sandbag_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_sandbag_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.desert_tan;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sandbag_berm) matByName.mat_sandbag_berm.color.set(p.berm);
    if (matByName.mat_sandbag_primary) matByName.mat_sandbag_primary.color.set(p.bagA);
    if (matByName.mat_sandbag_alt) matByName.mat_sandbag_alt.color.set(p.bagB);
    if (matByName.mat_sandbag_wood) matByName.mat_sandbag_wood.color.set(p.wood);
    if (matByName.mat_sandbag_crate) matByName.mat_sandbag_crate.color.set(p.crate);
    if (matByName.mat_sandbag_iron) matByName.mat_sandbag_iron.color.set(p.iron);
    if (matByName.mat_sandbag_brass) matByName.mat_sandbag_brass.color.set(p.brass);
    if (matByName.mat_sandbag_beacon) {
      matByName.mat_sandbag_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_sandbag_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_sandbag_beacon, bHex, 1.45);
    }
  });

  const evalArcZ = (u) => 0.18 * L.S - 0.20 * L.S * u * u;
  const evalArcYaw = (u) => Math.atan2(0.40 * L.S * u, L.wallW * 0.5);

  const bermGeo = makeRoundedBox(L.bermW, L.bermH, L.bermD, 0.018 * L.S, {
    segments: 2, smoothness: roleProfile.smoothness || 2.35, taper: 0.94, taperAnchor: 'bottom'
  });
  const bermMesh = markNamedPart(makeMesh('tactical_berm_base', bermGeo, matBerm));
  bermMesh.position.set(0, L.bermH * 0.5, -0.04 * L.S);
  animGroup.add(bermMesh);
  bermGeo.dispose();

  const duckW = L.wallW * 0.60;
  const duckSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(duckW, 0.022 * L.S, 0.072 * L.S, 0.005 * L.S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`duckboard_slat_${i + 1}`, duckSlatGeo, matWood);
    slat.position.set(0, L.bermH + 0.006 * L.S, -0.24 * L.S - i * 0.088 * L.S);
    animGroup.add(slat);
  }
  duckSlatGeo.dispose();

  const bagPath = [
    [-L.bagLen * 0.50, 0, 0],
    [-L.bagLen * 0.36, 0, 0],
    [0, 0, 0],
    [L.bagLen * 0.36, 0, 0],
    [L.bagLen * 0.50, 0, 0]
  ];
  const bagProfile = [
    [1.0, 0.0], [0.86, 0.54], [0.46, 0.92], [0.0, 1.0],
    [-0.46, 0.92], [-0.86, 0.54], [-1.0, 0.0],
    [-0.86, -0.54], [-0.46, -0.92], [0.0, -1.0],
    [0.46, -0.92], [0.86, -0.54]
  ];
  const bagGeo = makeLoftSurface(bagPath, [
    { t: 0.0, profile: bagProfile, scaleX: L.bagH * 0.24, scaleY: L.bagD * 0.42 },
    { t: 0.16, profile: bagProfile, scaleX: L.bagH * 0.52, scaleY: L.bagD * 0.52 },
    { t: 0.50, profile: bagProfile, scaleX: L.bagH * 0.48, scaleY: L.bagD * 0.49 },
    { t: 0.84, profile: bagProfile, scaleX: L.bagH * 0.52, scaleY: L.bagD * 0.52 },
    { t: 1.0, profile: bagProfile, scaleX: L.bagH * 0.24, scaleY: L.bagD * 0.42 }
  ], {
    tubularSeg: 8, radialSeg: 12,
    normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });

  const tieBandGeo = makeRoundedBox(0.026 * L.S, L.bagH * 0.56, L.bagD * 0.86, 0.008 * L.S, 1, 2.6);
  const bagMeshes = [];

  for (let tier = 0; tier < L.tierCount; tier++) {
    const tierFrac = tier / Math.max(1, L.tierCount - 1);
    const spanW = L.wallW * (1.0 - tierFrac * 0.10);
    const baseCols = Math.max(3, Math.round(spanW / (L.bagLen * 0.88)));
    const cols = tier % 2 === 1 ? Math.max(2, baseCols - 1) : baseCols;
    const stepX = cols > 1 ? (spanW - L.bagLen * 0.72) / (cols - 1) : 0;
    const yCenter = L.bermH + L.bagH * 0.42 + tier * L.tierStepY;
    const zInset = -tier * 0.012 * L.S;

    for (let c = 0; c < cols; c++) {
      const bx = cols > 1 ? (-0.5 * (cols - 1) + c) * stepX : 0;
      const u = bx / (L.wallW * 0.5);
      const bz = evalArcZ(u) + zInset + (rand() - 0.5) * 0.014 * L.S;
      const yaw = evalArcYaw(u) + (rand() - 0.5) * 0.06;
      const matBag = (tier + c) % 2 === 0 ? matBagA : matBagB;

      const bag = makeMesh(`sandbag_t${tier + 1}_c${c + 1}`, bagGeo, matBag);
      bag.position.set(bx, yCenter, bz);
      bag.rotation.set(
        (rand() - 0.5) * 0.045,
        yaw,
        (rand() - 0.5) * 0.045
      );
      animGroup.add(bag);
      bagMeshes.push(bag);

      if (tier === L.tierCount - 1 || (tier === 1 && (c === 0 || c === cols - 1))) {
        const tie = makeMesh(`sandbag_tie_t${tier + 1}_c${c + 1}`, tieBandGeo, matIron);
        tie.position.set(bx + Math.cos(yaw) * L.bagLen * 0.36, yCenter, bz - Math.sin(yaw) * L.bagLen * 0.36);
        tie.rotation.y = yaw;
        animGroup.add(tie);
      }
    }

    if (tier < L.tierCount - 1) {
      for (const sgn of [-1, 1]) {
        const wingX = sgn * (spanW * 0.5 - 0.05 * L.S);
        const wingZ = evalArcZ(sgn * 0.96) - 0.20 * L.S + zInset;
        const wingBag = makeMesh(`sandbag_wing_${sgn > 0 ? 'l' : 'r'}_t${tier + 1}`, bagGeo, tier % 2 === 0 ? matBagB : matBagA);
        wingBag.position.set(wingX, yCenter, wingZ);
        wingBag.rotation.set(
          (rand() - 0.5) * 0.035,
          Math.PI * 0.5 + sgn * 0.14,
          (rand() - 0.5) * 0.035
        );
        animGroup.add(wingBag);
        bagMeshes.push(wingBag);
      }
    }
  }
  bagGeo.dispose();
  tieBandGeo.dispose();

  if (hasFortificationGear) {
    const stakeH = L.wallTopY + 0.06 * L.S;
    const stakeGeo = makeLatheProfile([
      [0, 0],
      [L.rStake, 0],
      [L.rStake * 0.96, stakeH - 0.05 * L.S],
      [L.rStake * 0.62, stakeH],
      [0, stakeH]
    ], 8);
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rStake * 1.24, 0],
      [L.rStake * 1.24, 0.038 * L.S],
      [0, 0.038 * L.S]
    ], 10));
    const catEyeGeo = makeRoundedBox(0.028 * L.S, 0.016 * L.S, 0.014 * L.S, 0.004 * L.S, 1, 2.6);

    const stakeUs = [-0.66, -0.22, 0.22, 0.66];
    const stakeTopPts = [];

    for (let i = 0; i < stakeUs.length; i++) {
      const u = stakeUs[i];
      const sx = u * L.wallW * 0.5;
      const sz = evalArcZ(u) + L.bagD * 0.5 + L.rStake * 0.45;
      const stake = markNamedPart(makeMesh(`fort_stake_${i + 1}`, stakeGeo, matWood));
      stake.position.set(sx, L.bermH - 0.02 * L.S, sz);
      stake.rotation.x = -0.04;
      animGroup.add(stake);

      const collar = makeMesh(`fort_stake_collar_${i + 1}`, collarGeo, matIron);
      collar.position.set(sx, L.wallTopY - 0.05 * L.S, sz - 0.02 * L.S);
      animGroup.add(collar);

      if (i === 0 || i === stakeUs.length - 1) {
        const marker = makeMesh(`fort_reflector_${i === 0 ? 'r' : 'l'}`, catEyeGeo, matBeacon, false);
        marker.position.set(sx, L.wallTopY - 0.032 * L.S, sz + L.rStake * 1.15);
        animGroup.add(marker);
      }

      stakeTopPts.push([sx, L.wallTopY + 0.02 * L.S, sz - 0.02 * L.S]);
    }
    stakeGeo.dispose();
    collarGeo.dispose();
    catEyeGeo.dispose();

    const plateW = Math.min(0.46 * L.S, (stakeUs[2] - stakeUs[1]) * L.wallW * 0.5 + 0.08 * L.S);
    const plateH = 0.22 * L.S;
    const plateD = 0.028 * L.S;
    const plateY = L.bermH + (L.wallTopY - L.bermH) * 0.50;
    const plateZ = evalArcZ(0) + L.bagD * 0.5 + L.rStake * 1.05;

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008 * L.S, 1, 2.8));
    const plateMesh = markNamedPart(makeMesh('tactical_sector_plate', plateGeo, matCrate));
    plateMesh.position.set(0, plateY, plateZ);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    makeStrutBetween('plate_brace_r', [stakeTopPts[1][0], plateY, stakeTopPts[1][2]], [-plateW * 0.42, plateY, plateZ - 0.005 * L.S], 0.014 * L.S, matIron, { embed: 0.014 * L.S, parent: animGroup });
    makeStrutBetween('plate_brace_l', [stakeTopPts[2][0], plateY, stakeTopPts[2][2]], [plateW * 0.42, plateY, plateZ - 0.005 * L.S], 0.014 * L.S, matIron, { embed: 0.014 * L.S, parent: animGroup });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const rx of [-1, 1]) {
      for (const ry of [-1, 1]) {
        const rv = makeMesh(`plate_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(rx * (plateW * 0.5 - 0.028 * L.S), plateY + ry * (plateH * 0.5 - 0.028 * L.S), plateZ + plateD * 0.5 + 0.003 * L.S);
        animGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    const matSectorDecal = makeCanvasDecal('mat_sector_stencil_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3138';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E6B23C';
      const stripeH = 22;
      for (let x = -h; x < w + h; x += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 16, 0);
        ctx2d.lineTo(x + 6, stripeH);
        ctx2d.lineTo(x - 10, stripeH);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 28, w - 16, h - 36);
      ctx2d.fillStyle = '#F2E7D0';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SEC-04 COVER', w * 0.5, h * 0.52, w - 34);
      ctx2d.fillStyle = '#E6B23C';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText('DEFENSIVE LINE', w * 0.5, h * 0.78, w - 34);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('sector_plate_decal', plateMesh, matSectorDecal, [plateW * 0.84, plateH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * L.S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const coilY = L.wallTopY + 0.095 * L.S;
    const coilPicketL = [stakeTopPts[3][0], coilY + 0.06 * L.S, stakeTopPts[3][2] + 0.02 * L.S];
    const coilPicketR = [stakeTopPts[0][0], coilY + 0.06 * L.S, stakeTopPts[0][2] + 0.02 * L.S];
    const coilMidPost = [0, coilY + 0.05 * L.S, evalArcZ(0) + L.bagD * 0.34];

    makeStrutBetween('wire_picket_r', [stakeTopPts[0][0], L.wallTopY - 0.04 * L.S, stakeTopPts[0][2]], coilPicketR, 0.015 * L.S, matIron, { embed: 0.018 * L.S, parent: animGroup });
    makeStrutBetween('wire_picket_l', [stakeTopPts[3][0], L.wallTopY - 0.04 * L.S, stakeTopPts[3][2]], coilPicketL, 0.015 * L.S, matIron, { embed: 0.018 * L.S, parent: animGroup });
    makeStrutBetween('wire_picket_mid', [0, L.wallTopY - 0.04 * L.S, evalArcZ(0) + L.bagD * 0.34], coilMidPost, 0.014 * L.S, matIron, { embed: 0.018 * L.S, parent: animGroup });

    const coilPts = [];
    const coilLoops = 6;
    const coilSteps = 44;
    const rCoil = 0.062 * L.S;
    for (let s = 0; s <= coilSteps; s++) {
      const t = s / coilSteps;
      const u = -0.64 + t * 1.28;
      const ang = t * coilLoops * Math.PI * 2;
      const cx = u * L.wallW * 0.5;
      const cz = evalArcZ(u) + L.bagD * 0.36 + Math.cos(ang) * rCoil;
      const cy = coilY + Math.sin(ang) * rCoil;
      coilPts.push([cx, cy, cz]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rWire, 42, 6, { profile: 'round' });
    const coilMesh = markNamedPart(makeMesh('concertina_wire_coil', coilGeo, matIron));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const crateX = L.wallW * 0.24;
    const crateZ = -0.34 * L.S;
    const crateY = L.bermH + L.crateH * 0.5 - 0.006 * L.S;

    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.014 * L.S, 1, 2.8));
    const crateMesh = markNamedPart(makeMesh('rear_ammo_crate', crateGeo, matCrate));
    crateMesh.position.set(crateX, crateY, crateZ);
    crateMesh.rotation.y = -0.16;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const crateLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.022 * L.S, 0.036 * L.S, L.crateD + 0.022 * L.S, 0.010 * L.S, 1, 2.8));
    const crateLid = makeMesh('rear_ammo_crate_lid', crateLidGeo, matIron);
    crateLid.position.set(crateX, crateY + L.crateH * 0.5 + 0.008 * L.S, crateZ);
    crateLid.rotation.y = -0.16;
    animGroup.add(crateLid);
    crateLidGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.068 * L.S, 0.022 * L.S, 0.005 * L.S, 1, 2.8));
    for (const cs of [-1, 1]) {
      const clasp = makeMesh(`ammo_crate_clasp_${cs > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
      const localX = cs * L.crateW * 0.28;
      const localZ = -L.crateD * 0.5 - 0.008 * L.S;
      clasp.position.set(
        crateX + localX * Math.cos(-0.16) + localZ * Math.sin(-0.16),
        crateY + L.crateH * 0.26,
        crateZ - localX * Math.sin(-0.16) + localZ * Math.cos(-0.16)
      );
      clasp.rotation.y = -0.16;
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const matCrateDecal = makeCanvasDecal('mat_ammo_crate_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#364030';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2E7D0';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('5.56 AMMO', w * 0.5, h * 0.5, w - 24);
    }, { width: 192, height: 64, roughness: 0.44, metalness: 0.14 });

    mountSurfaceDecal('ammo_crate_stencil', crateMesh, matCrateDecal, [L.crateW * 0.76, L.crateH * 0.48], {
      face: '-z',
      surfaceOffset: 0.0045 * L.S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const postX = -L.wallW * 0.34;
    const postZ = -0.34 * L.S;
    const postTopY = L.bermH + 0.50 * L.S;
    makeStrutBetween('beacon_post', [postX, L.bermH - 0.018 * L.S, postZ], [postX, postTopY, postZ], 0.022 * L.S, matIron, { embed: 0.015 * L.S, parent: animGroup });

    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.15, 0],
      [L.rBeacon * 1.15, 0.036 * L.S],
      [L.rBeacon * 0.92, 0.048 * L.S],
      [0, 0.048 * L.S]
    ], 12);
    const beaconBase = markNamedPart(makeMesh('tactical_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(postX, postTopY - 0.01 * L.S, postZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.55, 0],
      [L.rBeacon * 0.58, 0.075 * L.S],
      [L.rBeacon * 0.34, 0.105 * L.S],
      [0, 0.105 * L.S]
    ], 10);
    const beaconCore = markNamedPart(makeMesh('tactical_beacon_core', beaconCoreGeo, matBeacon, false));
    beaconCore.position.set(postX, postTopY + 0.032 * L.S, postZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.92, 0],
      [L.rBeacon * 0.94, 0.095 * L.S],
      [L.rBeacon * 0.68, 0.132 * L.S],
      [0, 0.140 * L.S]
    ], 12);
    const beaconDome = makeMesh('tactical_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(postX, postTopY + 0.034 * L.S, postZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.06, 0],
      [L.rBeacon * 0.85, 0.028 * L.S],
      [0, 0.032 * L.S]
    ], 12);
    const beaconCap = makeMesh('tactical_beacon_cap', beaconCapGeo, matBrass);
    beaconCap.position.set(postX, postTopY + 0.165 * L.S, postZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2;
      const gx = postX + Math.cos(ang) * L.rBeacon * 1.02;
      const gz = postZ + Math.sin(ang) * L.rBeacon * 1.02;
      makeStrutBetween(`beacon_cage_${k + 1}`, [gx, postTopY + 0.025 * L.S, gz], [gx, postTopY + 0.175 * L.S, gz], 0.006 * L.S, matIron, { embed: 0.008 * L.S, parent: animGroup });
    }
  }

  addSocket('top_stack', animGroup, [0, L.wallTopY, evalArcZ(0) - (L.tierCount - 1) * 0.012 * L.S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.wallW * 0.24, L.bermH + (hasFortificationGear ? L.crateH + 0.02 * L.S : 0.01 * L.S), -0.34 * L.S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.wallW * 0.14, L.bermH + 0.01 * L.S, -0.32 * L.S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bagMeshes, {
    name: 'col_sandbag_wall',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bermMesh, {
    name: 'col_berm_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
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