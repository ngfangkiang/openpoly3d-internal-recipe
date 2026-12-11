// Asset: tactical_sandbag_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m tactical sandbag fortification wall with running-bond burlap courses,
// timber braces, optional concertina barbed wire, firing-port shield, rear ammo crate & beacon.

export const meta = {
  id: 'tactical_sandbag_wall',
  name: 'Tactical Sandbag Wall',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'tactical_cover', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['tactical', 'sandbag', 'wall', 'barricade', 'cover', 'military', 'fortification', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap seam (-X)',
    snap_right: 'Right 2.0m modular snap seam (+X)',
    top_stack: 'Center crest of sandbag wall for bipod mounts, lanterns, or small props',
    slot_1: 'Rear cover deck slot behind the barricade for supply pickups or ammo boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'desert_khaki',
      options: ['desert_khaki', 'olive_drab', 'urban_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagRows: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    wallDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.56,
      max: 0.76,
      step: 0.04
    },
    hasBarbedWire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTacticalKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Desert Outpost Barricade',
      values: { colorway: 'desert_khaki', accentColor: '', bagRows: 4, wallDepth: 0.64, hasBarbedWire: true, hasTacticalKit: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Field Sandbag Cover',
      values: { colorway: 'desert_khaki', accentColor: '', bagRows: 3, wallDepth: 0.56, hasBarbedWire: false, hasTacticalKit: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Jungle Fortification',
      values: { colorway: 'olive_drab', accentColor: '', bagRows: 5, wallDepth: 0.76, hasBarbedWire: true, hasTacticalKit: true, nightMode: false }
    },
    night_or_state: {
      label: 'Urban Night Checkpoint',
      values: { colorway: 'urban_slate', accentColor: '#FF9E2C', bagRows: 4, wallDepth: 0.68, hasBarbedWire: true, hasTacticalKit: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Shielded Parapet',
      values: { colorway: 'olive_drab', accentColor: '#00E5FF', bagRows: 5, wallDepth: 0.60, hasBarbedWire: false, hasTacticalKit: true, nightMode: false }
    }
  },
  relatedAssets: [
    'barbed_wire_gate_segment',
    'tactical_concrete_jersey_barrier',
    'sandbag_corner_bunker',
    'military_ammo_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['desert_khaki', 'olive_drab', 'urban_slate'], 'desert_khaki');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagRows = clampInt(options.bagRows, 3, 5, 4);
  const wallDepth = clamp(options.wallDepth, 0.56, 0.76, 0.64);
  const hasBarbedWire = options.hasBarbedWire !== undefined ? Boolean(options.hasBarbedWire) : true;
  const hasTacticalKit = options.hasTacticalKit !== undefined ? Boolean(options.hasTacticalKit) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bagRows, wallDepth, hasBarbedWire, hasTacticalKit, nightMode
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
    desert_khaki: {
      bagMain: '#C7AE82',
      bagAlt: '#B3986B',
      timber: '#7E5938',
      steelDark: '#3E454E',
      wireSteel: '#9AA4AE',
      crate: '#5B6746',
      beacon: '#FF9E2C',
      stencilBg: '#2D3238',
      stencilFg: '#E8B838'
    },
    olive_drab: {
      bagMain: '#8A8B68',
      bagAlt: '#747755',
      timber: '#6B4B2E',
      steelDark: '#353E38',
      wireSteel: '#949EA6',
      crate: '#495A3F',
      beacon: '#FF9E2C',
      stencilBg: '#262E28',
      stencilFg: '#E2C044'
    },
    urban_slate: {
      bagMain: '#8C9196',
      bagAlt: '#737980',
      timber: '#5C4A3A',
      steelDark: '#2E343C',
      wireSteel: '#ABB4BE',
      crate: '#46505C',
      beacon: '#00E5FF',
      stencilBg: '#232830',
      stencilFg: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.desert_khaki;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const baseH = 0.085;
  const bagH = 0.215;
  const rowPitch = 0.192;
  const crestY = baseH + bagRows * rowPitch + 0.018;
  const wireH = hasBarbedWire ? 0.34 : 0.0;
  const totalH = crestY + wireH;
  const duckDepth = 0.34;
  const duckTopY = 0.068;

  const L = strictLayout({
    wallW,
    wallD: wallDepth,
    baseH,
    bagH,
    rowPitch,
    bagRows,
    crestY,
    wireH,
    totalH,
    duckDepth,
    duckTopY,
    rStake: 0.036,
    rWire: 0.0085,
    rRivet: 0.010,
    rBeacon: 0.038
  });

  const matBagMain = makeMat('mat_sandbag_main', 'cloth_accent', {
    color: pal.bagMain,
    roughness: 0.89,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    aoYRange: [0, L.crestY],
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBagAlt = makeMat('mat_sandbag_alt', 'cloth_accent', {
    color: pal.bagAlt,
    roughness: 0.87,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoYRange: [0, L.crestY],
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTimber = makeMat('mat_brace_timber', 'wood_natural', {
    color: pal.timber,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    aoYRange: [0, L.crestY]
  });
  const matSteelDark = makeMat('mat_tactical_steel', 'metal_hardware', {
    color: pal.steelDark,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matWireSteel = makeMat('mat_barbed_wire', 'metal_hardware', {
    color: pal.wireSteel,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCrate = makeMat('mat_ammo_crate', 'primary_surface', {
    color: pal.crate,
    roughness: 0.58,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.desert_khaki;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sandbag_main) matByName.mat_sandbag_main.color.set(p.bagMain);
    if (matByName.mat_sandbag_alt) matByName.mat_sandbag_alt.color.set(p.bagAlt);
    if (matByName.mat_brace_timber) matByName.mat_brace_timber.color.set(p.timber);
    if (matByName.mat_tactical_steel) matByName.mat_tactical_steel.color.set(p.steelDark);
    if (matByName.mat_barbed_wire) matByName.mat_barbed_wire.color.set(p.wireSteel);
    if (matByName.mat_ammo_crate) matByName.mat_ammo_crate.color.set(p.crate);
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.65);
    }
  });

  const wallNodes = [];

  // 1. Exact 2.000m flush mating base sill (flatAxes: ['x'] for zero V-groove seam)
  const baseSillGeo = makeRoundedBox(L.wallW, L.baseH, L.wallD, 0.014, {
    segments: 1,
    smoothness: 2.5,
    flatAxes: ['x']
  });
  const baseSill = markNamedPart(makeMesh('barricade_base_sill', baseSillGeo, matTimber));
  baseSill.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSill);
  wallNodes.push(baseSill);
  baseSillGeo.dispose();

  // Steel ground-anchor straps along front & rear sill (strictly inboard of |x| <= 0.96m)
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.baseH + 0.012, 0.026, 0.005, 1, 2.8));
  for (const sx of [-0.74, 0.0, 0.74]) {
    for (const sz of [-1, 1]) {
      const plate = makeMesh(`base_anchor_${sx < 0 ? 'l' : sx > 0 ? 'r' : 'c'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matSteelDark);
      plate.position.set(sx, L.baseH * 0.5, sz * (L.wallD * 0.5 + 0.008));
      animGroup.add(plate);
    }
  }
  anchorPlateGeo.dispose();

  // 2. Rear firing-step duckboard platform (-Z detail for back_34 & top_down)
  const bearerGeo = makeRoundedBox(0.08, 0.036, L.duckDepth, 0.006, 1, 2.5);
  for (const bx of [-0.78, 0.0, 0.78]) {
    const bearer = makeMesh(`duckboard_bearer_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'c'}`, bearerGeo, matTimber);
    bearer.position.set(bx, 0.018, -L.wallD * 0.5 - L.duckDepth * 0.5 + 0.02);
    animGroup.add(bearer);
  }
  bearerGeo.dispose();

  const slatGeo = makeRoundedBox(1.94, 0.032, 0.088, 0.006, 1, 2.4);
  for (let si = 0; si < 3; si++) {
    const slat = makeMesh(`duckboard_slat_${si + 1}`, slatGeo, matTimber);
    slat.position.set(0, L.duckTopY - 0.016, -L.wallD * 0.5 - 0.055 - si * 0.105);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 3. Staggered Running-Bond Sculpted Sandbag Courses (2 depth tiers, |x| <= 0.994m)
  const bagD = L.wallD * 0.49;
  const fullBagW = 0.486;
  const halfBagW = 0.252;
  const fullBagGeo = makeRoundedBox(fullBagW, L.bagH, bagD, 0.052, { segments: 2, smoothness: 2.25, taper: 0.94 });
  const halfBagGeo = makeRoundedBox(halfBagW, L.bagH, bagD, 0.044, { segments: 2, smoothness: 2.25, taper: 0.94 });
  const tieEarGeo = makeRoundedBox(0.046, 0.074, 0.095, 0.016, 1, 2.2);

  let bagIdx = 0;
  for (let r = 0; r < L.bagRows; r++) {
    const rowY = L.baseH + L.bagH * 0.46 + r * L.rowPitch;
    const depthShrink = 1.0 - r * 0.028;
    const isOdd = r % 2 === 1;

    for (const [tierIdx, zSign] of [[0, 1], [1, -1]]) {
      const tierOdd = tierIdx === 1 ? !isOdd : isOdd;
      const slots = tierOdd
        ? [
            { x: -0.864, half: true },
            { x: -0.494, half: false },
            { x: 0.0, half: false },
            { x: 0.494, half: false },
            { x: 0.864, half: true }
          ]
        : [
            { x: -0.744, half: false },
            { x: -0.248, half: false },
            { x: 0.248, half: false },
            { x: 0.744, half: false }
          ];

      for (let c = 0; c < slots.length; c++) {
        bagIdx += 1;
        const slot = slots[c];
        const useAlt = (r + c + tierIdx) % 2 === 1;
        const bagMat = useAlt ? matBagAlt : matBagMain;
        const geo = slot.half ? halfBagGeo : fullBagGeo;
        const bag = makeMesh(`sandbag_r${r + 1}_t${tierIdx + 1}_${c + 1}`, geo, bagMat);
        if (bagIdx === 1) markNamedPart(bag);

        const jitterZ = (rand() - 0.5) * 0.018;
        const jitterY = (rand() - 0.5) * 0.008;
        const baseZ = zSign * (L.wallD * 0.235 * depthShrink);
        bag.position.set(slot.x, rowY + jitterY, baseZ + jitterZ);
        bag.rotation.set(
          (rand() - 0.5) * 0.045,
          (rand() - 0.5) * 0.042,
          (rand() - 0.5) * 0.048
        );
        animGroup.add(bag);
        wallNodes.push(bag);

        if (!slot.half && (r + c) % 2 === 0 && Math.abs(slot.x) < 0.72) {
          const ear = makeMesh(`sandbag_tie_${bagIdx}`, tieEarGeo, matBagAlt);
          const earSign = c % 2 === 0 ? 1 : -1;
          ear.position.set(slot.x + earSign * (fullBagW * 0.48), rowY + 0.005, baseZ + zSign * 0.015);
          ear.rotation.set(0, earSign * 0.12, earSign * 0.18);
          animGroup.add(ear);
        }
      }
    }
  }
  fullBagGeo.dispose();
  halfBagGeo.dispose();
  tieEarGeo.dispose();

  // 4. Vertical Timber Retaining Stakes + Steel Collar Clamps (front & rear, |x| = 0.88m)
  const stakeH = L.crestY + 0.08;
  const stakeGeo = makeRoundedBox(L.rStake * 2.0, stakeH, L.rStake * 2.0, 0.012, 1, 2.6);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStake * 2.36, 0.056, L.rStake * 2.36, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-0.88, 0.88]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const faceTag = sz > 0 ? 'f' : 'b';
      const postZ = sz * (L.wallD * 0.5 + L.rStake * 0.42);
      const stake = markNamedPart(makeMesh(`retaining_stake_${sideTag}_${faceTag}`, stakeGeo, matTimber));
      stake.position.set(sx, stakeH * 0.5, postZ);
      animGroup.add(stake);

      for (const [ci, cy] of [[1, 0.24], [2, L.crestY - 0.14]]) {
        const collar = makeMesh(`stake_collar_${sideTag}_${faceTag}_${ci}`, collarGeo, matSteelDark);
        collar.position.set(sx, cy, postZ);
        animGroup.add(collar);

        const rivet = makeMesh(`stake_rivet_${sideTag}_${faceTag}_${ci}`, rivetGeo, matWireSteel);
        rivet.position.set(sx, cy, postZ + sz * (L.rStake * 1.18 + 0.004));
        animGroup.add(rivet);
      }
    }
    // Cross-tie steel rod bridging front and rear retaining stakes
    makeStrutBetween(
      `stake_tie_rod_${sideTag}`,
      [sx, L.crestY - 0.14, L.wallD * 0.5 + L.rStake * 0.42],
      [sx, L.crestY - 0.14, -L.wallD * 0.5 - L.rStake * 0.42],
      0.012,
      matSteelDark,
      { embed: 0.01, radialSeg: 8, parent: animGroup }
    );
  }
  stakeGeo.dispose();
  collarGeo.dispose();
  rivetGeo.dispose();

  // 5. Optional Concertina Barbed Wire Crest (structure knob #1)
  if (hasBarbedWire) {
    const wireBaseY = L.crestY - 0.04;
    const wireTopY = L.crestY + L.wireH;
    const postXs = [-0.80, 0.0, 0.80];

    for (let pi = 0; pi < postXs.length; pi++) {
      const px = postXs[pi];
      makeStrutBetween(
        `wire_xpost_f_${pi + 1}`,
        [px, wireBaseY, -0.08],
        [px, wireTopY, 0.16],
        0.016,
        matSteelDark,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `wire_xpost_b_${pi + 1}`,
        [px, wireBaseY, 0.08],
        [px, wireTopY, -0.16],
        0.016,
        matSteelDark,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
    }

    // Twin helical concertina barbed wire coils spanning x in [-0.92, +0.92]
    const coilCenterY = L.crestY + L.wireH * 0.52;
    const rCoil = 0.135;
    const barbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018, 0)));

    for (const [coilIdx, phaseOffset, zOff] of [[1, 0, 0.03], [2, Math.PI, -0.03]]) {
      const pts = [];
      const steps = 42;
      const turns = 6.0;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = -0.92 + t * 1.84;
        const ang = t * turns * Math.PI * 2 + phaseOffset;
        const y = coilCenterY + Math.sin(ang) * rCoil;
        const z = zOff + Math.cos(ang) * rCoil * 0.92;
        pts.push([x, y, z]);
      }
      const coilGeo = makeTaperedTube(pts, L.rWire, 48, 6, { profile: 'round' });
      const coilMesh = markNamedPart(makeMesh(`barbed_wire_coil_${coilIdx}`, coilGeo, matWireSteel));
      animGroup.add(coilMesh);
      coilGeo.dispose();

      for (let bi = 4; bi < pts.length - 3; bi += 7) {
        const p = pts[bi];
        const barb = makeMesh(`wire_barb_${coilIdx}_${bi}`, barbGeo, matWireSteel);
        barb.position.set(p[0], p[1], p[2]);
        barb.rotation.set(bi * 0.5, bi * 0.8, 0.4);
        animGroup.add(barb);
      }
    }
    barbGeo.dispose();

    addCollider({
      name: 'col_barbed_crest',
      type: 'box',
      parentNode: animGroup,
      center: [0, coilCenterY, 0],
      halfExtents: [0.96, L.wireH * 0.5, 0.19],
      layer: 'architecture'
    });
  }

  // 6. Optional Tactical Kit: Armored Firing-Port Shield, Hazard Stencil, Rear Ammo Crate & Beacon
  if (hasTacticalKit) {
    // 6a. Asymmetric Armored Firing-Port Gun Shield mounted on left-center crest
    const shieldX = -0.26;
    const shieldW = 0.54;
    const shieldH = 0.34;
    const shieldPts = [
      [-shieldW * 0.5, 0],
      [shieldW * 0.5, 0],
      [shieldW * 0.44, shieldH],
      [0.075, shieldH],
      [0.065, shieldH * 0.46],
      [-0.065, shieldH * 0.46],
      [-0.075, shieldH],
      [-shieldW * 0.44, shieldH]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.032, 0.007, {
      axis: 'z',
      cornerRadius: 0.008,
      bevelSegments: 1
    }));
    const gunShield = markNamedPart(makeMesh('tactical_gun_shield', shieldGeo, matSteelDark));
    gunShield.position.set(shieldX, L.crestY - 0.025, L.wallD * 0.24);
    gunShield.rotation.x = -0.14;
    animGroup.add(gunShield);
    shieldGeo.dispose();

    for (const sx of [-0.18, 0.18]) {
      makeStrutBetween(
        `shield_brace_${sx < 0 ? 'l' : 'r'}`,
        [shieldX + sx, L.crestY + 0.18, L.wallD * 0.21],
        [shieldX + sx, L.crestY - 0.03, -L.wallD * 0.12],
        0.015,
        matSteelDark,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
    }

    // 6b. Front Tactical Stencil Hazard Placard (right-center front face)
    const placardW = 0.42;
    const placardH = 0.20;
    const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(placardW, placardH, 0.024, 0.006, 1, 2.6));
    const placard = markNamedPart(makeMesh('tactical_hazard_placard', placardGeo, matSteelDark));
    placard.position.set(0.38, L.baseH + L.rowPitch * 1.85, L.wallD * 0.5 + 0.008);
    animGroup.add(placard);
    placardGeo.dispose();

    const matStencil = makeCanvasDecal('mat_tactical_stencil_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.stencilBg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = pal.stencilFg;
      for (let x = -h; x < w + h; x += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 14, 0);
        ctx2d.lineTo(x + 2, 22);
        ctx2d.lineTo(x - 12, 22);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(x, h - 22);
        ctx2d.lineTo(x + 14, h - 22);
        ctx2d.lineTo(x + 2, h);
        ctx2d.lineTo(x - 12, h);
        ctx2d.closePath();
        ctx2d.fill();
      }

      ctx2d.strokeStyle = pal.stencilFg;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 26, w - 20, h - 52);

      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SECTOR 04', w * 0.5, h * 0.43, w - 44);

      ctx2d.fillStyle = pal.stencilFg;
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('HARD COVER', w * 0.5, h * 0.67, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('tactical_stencil_face', placard, matStencil, [placardW * 0.90, placardH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // 6c. Rear Tactical Ammo Supply Crate seated on rear duckboard (-Z side)
    const crateW = 0.44;
    const crateH = 0.24;
    const crateD = 0.24;
    const crateX = 0.34;
    const crateZ = -L.wallD * 0.5 - 0.175;
    const crateY = L.duckTopY + crateH * 0.5 - 0.008;

    const crateBody = markNamedPart(makeMesh('tactical_ammo_crate', makeRoundedBox(crateW, crateH, crateD, 0.014, 1, 2.6), matCrate));
    crateBody.position.set(crateX, crateY, crateZ);
    crateBody.rotation.y = -0.14;
    animGroup.add(crateBody);

    const crateLid = makeMesh('tactical_ammo_lid', bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.016, 0.044, crateD + 0.016, 0.010, 1, 2.8)), matSteelDark);
    crateLid.position.set(crateX, crateY + crateH * 0.5 + 0.010, crateZ);
    crateLid.rotation.y = -0.14;
    animGroup.add(crateLid);

    const latchGeo = makeRoundedBox(0.044, 0.068, 0.018, 0.004, 1, 2.8);
    for (const lx of [-0.12, 0.12]) {
      const latch = makeMesh(`ammo_crate_latch_${lx < 0 ? 'l' : 'r'}`, latchGeo, matWireSteel);
      latch.position.set(crateX + lx * Math.cos(0.14), crateY + crateH * 0.36, crateZ - crateD * 0.5 - 0.008);
      latch.rotation.y = -0.14;
      animGroup.add(latch);
    }
    latchGeo.dispose();

    // 6d. Tactical Perimeter Warning Beacon on left front retaining stake
    const beaconX = -0.88;
    const beaconY = L.crestY + 0.11;
    const beaconZ = L.wallD * 0.5 + L.rStake * 0.42;

    const beaconBase = markNamedPart(makeMesh('tactical_beacon_base', bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.065, 0.095, 0.012, 1, 2.8)), matSteelDark));
    beaconBase.position.set(beaconX, beaconY - 0.025, beaconZ);
    animGroup.add(beaconBase);

    const beaconLens = markNamedPart(makeMesh('tactical_beacon_lens', new THREE.CylinderGeometry(L.rBeacon, L.rBeacon * 1.06, 0.072, 12), matBeacon, false));
    beaconLens.position.set(beaconX, beaconY + 0.036, beaconZ);
    animGroup.add(beaconLens);

    const beaconCap = makeMesh('tactical_beacon_cap', bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.18, 0.022, 12)), matSteelDark);
    beaconCap.position.set(beaconX, beaconY + 0.080, beaconZ);
    animGroup.add(beaconCap);
  }

  // 7. Modular 2.0m Snap Sockets, Tactical Slots & Physics Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.crestY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'weapon_ranged']
  });
  addSocket('slot_1', animGroup, [0.34, L.duckTopY, -L.wallD * 0.5 - 0.18], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(wallNodes, {
    name: 'col_sandbag_wall',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}