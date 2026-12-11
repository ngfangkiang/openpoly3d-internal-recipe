// Asset: waders_rubber_boots | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy vulcanized rubber boots fused to neoprene chest waders with hinged tackle pocket,
// cross-back suspenders, clip-on night beacon, and optional cedar boot-drying stand.

export const meta = {
  id: 'waders_rubber_boots',
  name: 'Fishing Waders & Rubber Boots',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_light'],
  sceneTags: ['fishing', 'waders', 'rubber_boots', 'gear', 'cozy', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside waterproof chest tackle pocket for small lures or pickup items',
    top_stack: 'Top of the hinged chest pocket flap for small badges or pins',
    slot_1: 'Waist wading-belt brass D-ring for hanging fishing tools or net clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marsh_olive',
      options: ['marsh_olive', 'harbor_yellow', 'fjord_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    waderHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.86,
      max: 1.28,
      step: 0.06
    },
    hasDryingRack: {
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
      label: 'Marsh Olive Chest Waders',
      values: { colorway: 'marsh_olive', accentColor: '', waderHeight: 1.08, hasDryingRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hip Boots',
      values: { colorway: 'harbor_yellow', accentColor: '', waderHeight: 0.86, hasDryingRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep-Water Pro Waders',
      values: { colorway: 'fjord_navy', accentColor: '', waderHeight: 1.28, hasDryingRack: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Angler Beacon Waders',
      values: { colorway: 'fjord_navy', accentColor: '#00E5FF', waderHeight: 1.14, hasDryingRack: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Harbor Deck Standing Waders',
      values: { colorway: 'harbor_yellow', accentColor: '#FF9E2C', waderHeight: 1.02, hasDryingRack: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod_rack',
    'wicker_fish_creel',
    'pier_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marsh_olive', 'harbor_yellow', 'fjord_navy'], 'marsh_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const waderHeight = clamp(options.waderHeight, 0.86, 1.28, 1.08);
  const hasDryingRack = options.hasDryingRack !== undefined ? Boolean(options.hasDryingRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, waderHeight, hasDryingRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    marsh_olive:   { wader: '#4A6648', boot: '#2C3830', sole: '#222824', trim: '#8F6A42', strap: '#3B4236', wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', lure: '#E05A47', beacon: '#FF9E2C' },
    harbor_yellow: { wader: '#DDA32B', boot: '#283A4E', sole: '#1D2733', trim: '#C87D28', strap: '#2A3340', wood: '#A47244', woodDark: '#6E4928', brass: '#D9A84E', lure: '#3B8C5A', beacon: '#00E5FF' },
    fjord_navy:    { wader: '#2F4D6E', boot: '#24313D', sole: '#1B222A', trim: '#B84448', strap: '#262F3A', wood: '#8B5D38', woodDark: '#5E3D22', brass: '#D4A24C', lure: '#F2B83B', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.marsh_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const deckH = hasDryingRack ? 0.068 * S : 0.0;
  const bootBaseY = deckH;
  const soleH = 0.036 * S;
  const bootLen = 0.30 * S;
  const bootW = 0.132 * S;
  const bootShaftH = 0.33 * S;
  const bootTopY = bootBaseY + soleH + bootShaftH;
  const stanceHalfX = 0.128 * S;
  const totalWaderH = waderHeight * S;
  const hipY = bootBaseY + totalWaderH * 0.56;
  const waistY = bootBaseY + totalWaderH * 0.74;
  const chestTopY = bootBaseY + totalWaderH;
  const bibHalfW = 0.225 * S;
  const bibHalfD = 0.138 * S;
  const pocketW = 0.22 * S;
  const pocketH = 0.155 * S;
  const pocketD = 0.064 * S;
  const pocketY = chestTopY - 0.135 * S;
  const pocketZ = bibHalfD + pocketD * 0.28;
  const rackW = 0.62 * S;
  const rackD = 0.44 * S;
  const rackPostZ = -bibHalfD - 0.058 * S;
  const rackTopY = chestTopY + 0.115 * S;
  const rShaft = 0.066 * S;
  const rLegTop = 0.088 * S;
  const rRivet = 0.0085 * S;
  const rBeacon = 0.022 * S;

  const L = strictLayout({
    S, deckH, bootBaseY, soleH, bootLen, bootW, bootShaftH, bootTopY,
    stanceHalfX, totalWaderH, hipY, waistY, chestTopY,
    bibHalfW, bibHalfD, pocketW, pocketH, pocketD, pocketY, pocketZ,
    rackW, rackD, rackPostZ, rackTopY, rShaft, rLegTop, rRivet, rBeacon
  });

  const makeOvalProfile = (seg = 14) => {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      pts.push([Math.cos(a), Math.sin(a)]);
    }
    return pts;
  };
  const ovalProf = makeOvalProfile(14);

  const matWader = makeMat('mat_wader_neoprene', 'primary_surface', {
    color: pal.wader, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matBoot = makeMat('mat_rubber_boot', 'secondary_trim', {
    color: pal.boot, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSole = makeMat('mat_sole_lug', 'secondary_trim', {
    color: pal.sole, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_wader_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_cedar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cedar_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLure = makeMat('mat_tackle_lure', 'cloth_accent', {
    color: pal.lure, roughness: 0.28, metalness: 0.12
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matEmblemDecal = makeCanvasDecal('mat_angler_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D5A8';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.40, w * 0.26, h * 0.16, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.40);
    ctx2d.lineTo(w * 0.10, h * 0.24);
    ctx2d.lineTo(w * 0.10, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANGLER CO.', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marsh_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_wader_neoprene) matByName.mat_wader_neoprene.color.set(p.wader);
    if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.boot);
    if (matByName.mat_sole_lug) matByName.mat_sole_lug.color.set(p.sole);
    if (matByName.mat_wader_trim) matByName.mat_wader_trim.color.set(p.trim);
    if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
    if (matByName.mat_cedar_wood) matByName.mat_cedar_wood.color.set(p.wood);
    if (matByName.mat_cedar_dark) matByName.mat_cedar_dark.color.set(p.woodDark);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_tackle_lure) matByName.mat_tackle_lure.color.set(p.lure);
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.35);
    }
  });

  // ---- 1. Optional Cozy Cedar Boot-Drying Stand ----
  if (hasDryingRack) {
    const rackGroup = makeGroup('drying_rack_group');
    animGroup.add(rackGroup);

    const frameRailGeo = makeRoundedBox(L.rackW, 0.036 * S, 0.048 * S, 0.009 * S, 2, 2.3);
    for (const [tag, rz] of [['front', L.rackD * 0.5 - 0.034 * S], ['rear', -L.rackD * 0.5 + 0.034 * S]]) {
      const rail = makeMesh(`rack_rail_${tag}`, frameRailGeo, matWoodDark);
      rail.position.set(0, 0.034 * S, rz);
      rackGroup.add(rail);
    }
    frameRailGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSole);
        ft.position.set(sx * (L.rackW * 0.5 - 0.042 * S), 0.011 * S, sz * (L.rackD * 0.5 - 0.042 * S));
        rackGroup.add(ft);
      }
    }
    footGeo.dispose();

    const slatCount = 5;
    const slatW = (L.rackW - 0.06 * S) / slatCount - 0.012 * S;
    const slatGeo = makeRoundedBox(slatW, 0.024 * S, L.rackD - 0.016 * S, 0.007 * S, 2, 2.3);
    for (let i = 0; i < slatCount; i++) {
      const sxPos = -L.rackW * 0.5 + 0.03 * S + (i + 0.5) * ((L.rackW - 0.06 * S) / slatCount);
      const slat = makeMesh(`rack_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(sxPos, L.deckH - 0.012 * S, 0);
      slat.rotation.z = (rand() - 0.5) * 0.024;
      rackGroup.add(slat);
    }
    slatGeo.dispose();

    const postH = L.rackTopY - 0.03 * S;
    const postGeo = makeRoundedBox(0.044 * S, postH, 0.044 * S, 0.010 * S, 2, 2.3);
    const postX = L.bibHalfW + 0.048 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.8));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const post = markNamedPart(makeMesh(`rack_post_${side}`, postGeo, matWood));
      post.position.set(sx * postX, 0.03 * S + postH * 0.5, L.rackPostZ);
      rackGroup.add(post);

      const brk = makeMesh(`rack_bracket_${side}`, bracketGeo, matBrass);
      brk.position.set(sx * postX, L.deckH + 0.02 * S, L.rackPostZ);
      rackGroup.add(brk);
    }
    postGeo.dispose();
    bracketGeo.dispose();

    const crossBarGeo = makeRoundedBox(postX * 2 + 0.08 * S, 0.040 * S, 0.042 * S, 0.010 * S, 2, 2.3);
    const crossBar = markNamedPart(makeMesh('rack_crossbar_top', crossBarGeo, matWoodDark));
    crossBar.position.set(0, L.rackTopY - 0.028 * S, L.rackPostZ);
    rackGroup.add(crossBar);
    crossBarGeo.dispose();

    const midBarGeo = makeRoundedBox(postX * 2 - 0.02 * S, 0.032 * S, 0.028 * S, 0.008 * S, 2, 2.3);
    const midBar = makeMesh('rack_crossbar_mid', midBarGeo, matWoodDark);
    midBar.position.set(0, L.waistY - 0.04 * S, L.rackPostZ);
    rackGroup.add(midBar);
    midBarGeo.dispose();

    // Asymmetric side peg with coiled fishing line spool on left post (+X)
    const pegMesh = makeStrutBetween('rack_side_peg',
      [postX, L.waistY + 0.14 * S, L.rackPostZ],
      [postX + 0.088 * S, L.waistY + 0.165 * S, L.rackPostZ],
      [0.011 * S, 0.009 * S], matBrass, { embed: 0.014 * S, parent: rackGroup }
    );
    markNamedPart(pegMesh);

    const spoolGeo = makeLatheProfile([
      [0, -0.024 * S], [0.036 * S, -0.024 * S], [0.036 * S, -0.016 * S],
      [0.022 * S, -0.014 * S], [0.022 * S, 0.014 * S],
      [0.036 * S, 0.016 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const spoolMesh = makeMesh('rack_line_spool', spoolGeo, matTrim);
    spoolMesh.rotation.z = Math.PI * 0.5;
    spoolMesh.position.set(postX + 0.056 * S, L.waistY + 0.156 * S, L.rackPostZ);
    rackGroup.add(spoolMesh);
    spoolGeo.dispose();
  }

  // ---- 2. Pair of Chunky Vulcanized Rubber Boots (Left +X, Right -X) ----
  const solePts = [
    [-0.046 * S, -0.115 * S], [0.046 * S, -0.115 * S],
    [0.058 * S, -0.045 * S],  [0.054 * S, 0.015 * S],
    [0.068 * S, 0.085 * S],   [0.062 * S, 0.155 * S],
    [0.028 * S, 0.185 * S],   [-0.028 * S, 0.185 * S],
    [-0.062 * S, 0.155 * S],  [-0.068 * S, 0.085 * S],
    [-0.054 * S, 0.015 * S],  [-0.058 * S, -0.045 * S]
  ];
  const soleGeo = makeBeveledExtrude(solePts, L.soleH, 0.007 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const lugGeo = makeRoundedBox(L.bootW * 0.72, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5);
  const heelGeo = makeRoundedBox(L.bootW * 0.78, 0.018 * S, 0.072 * S, 0.006 * S, 1, 2.5);

  const vampGeo = makeLoftSurface(
    [[0, 0.046 * S, -0.088 * S], [0, 0.058 * S, -0.010 * S], [0, 0.052 * S, 0.085 * S], [0, 0.036 * S, 0.168 * S]],
    [
      { t: 0.0, profile: ovalProf, scaleX: 0.058 * S, scaleY: 0.048 * S },
      { t: 0.35, profile: ovalProf, scaleX: 0.064 * S, scaleY: 0.056 * S },
      { t: 0.72, profile: ovalProf, scaleX: 0.062 * S, scaleY: 0.046 * S },
      { t: 1.0, profile: ovalProf, scaleX: 0.034 * S, scaleY: 0.026 * S }
    ],
    { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  );

  const toeCapGeo = makeRoundedBox(0.098 * S, 0.046 * S, 0.074 * S, 0.020 * S, 2, 2.2);
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 0.94, 0],
    [L.rShaft * 0.96, L.bootShaftH * 0.20],
    [L.rShaft * 0.90, L.bootShaftH * 0.45],
    [L.rShaft * 1.04, L.bootShaftH * 0.85],
    [L.rShaft * 1.12, L.bootShaftH],
    [0, L.bootShaftH]
  ], 16);

  const foxingPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rx = (a > 0 && a < Math.PI ? 0.065 : 0.058) * S;
    const rz = 0.145 * S;
    foxingPts.push([Math.cos(a) * rx, L.soleH * 0.86, Math.sin(a) * rz + 0.034 * S]);
  }
  const foxingGeo = makeTaperedTube(foxingPts, 0.010 * S, 20, 8, { closed: true, profile: 'd_trim' });

  const cuffRingPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cuffRingPts.push([Math.cos(a) * (L.rShaft * 1.13), 0, Math.sin(a) * (L.rShaft * 1.13)]);
  }
  const cuffRingGeo = makeTaperedTube(cuffRingPts, 0.013 * S, 18, 8, { closed: true });
  const gussetBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.034 * S, 0.044 * S, 0.005 * S, 1, 2.8));
  const kickSpurGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.4);

  for (const [side, sx, toeYaw] of [['l', 1, 0.11], ['r', -1, -0.09]]) {
    const bootGrp = makeGroup(`rubber_boot_${side}`);
    bootGrp.position.set(sx * L.stanceHalfX, L.bootBaseY, 0.018 * S);
    bootGrp.rotation.y = toeYaw;
    animGroup.add(bootGrp);

    const soleMesh = markNamedPart(makeMesh(`boot_sole_${side}`, soleGeo, matSole));
    soleMesh.position.set(0, L.soleH * 0.5 + 0.006 * S, 0);
    bootGrp.add(soleMesh);

    const heelMesh = makeMesh(`boot_heel_${side}`, heelGeo, matSole);
    heelMesh.position.set(0, 0.009 * S, -0.072 * S);
    bootGrp.add(heelMesh);

    for (let li = 0; li < 3; li++) {
      const lug = makeMesh(`boot_lug_${side}_${li + 1}`, lugGeo, matSole);
      lug.position.set(0, 0.006 * S, (0.03 + li * 0.052) * S);
      bootGrp.add(lug);
    }

    const foxing = makeMesh(`boot_foxing_${side}`, foxingGeo, matTrim);
    bootGrp.add(foxing);

    const vamp = markNamedPart(makeMesh(`boot_vamp_${side}`, vampGeo, matBoot));
    vamp.position.set(0, L.soleH * 0.65, 0);
    bootGrp.add(vamp);

    const toeCap = makeMesh(`boot_toecap_${side}`, toeCapGeo, matSole);
    toeCap.position.set(0, L.soleH + 0.016 * S, 0.145 * S);
    bootGrp.add(toeCap);

    const kickSpur = makeMesh(`boot_kickspur_${side}`, kickSpurGeo, matSole);
    kickSpur.position.set(0, L.soleH + 0.022 * S, -0.105 * S);
    bootGrp.add(kickSpur);

    const shaft = markNamedPart(makeMesh(`boot_shaft_${side}`, shaftGeo, matBoot));
    shaft.position.set(0, L.soleH * 0.9, -0.028 * S);
    bootGrp.add(shaft);

    const cuffRing = makeMesh(`boot_weld_collar_${side}`, cuffRingGeo, matTrim);
    cuffRing.position.set(0, L.soleH * 0.9 + L.bootShaftH - 0.006 * S, -0.028 * S);
    bootGrp.add(cuffRing);

    const buckle = makeMesh(`boot_calf_buckle_${side}`, gussetBuckleGeo, matBrass);
    buckle.position.set(sx * (L.rShaft * 1.12), L.soleH + L.bootShaftH * 0.74, -0.028 * S);
    bootGrp.add(buckle);
  }
  soleGeo.dispose(); lugGeo.dispose(); heelGeo.dispose(); vampGeo.dispose();
  toeCapGeo.dispose(); shaftGeo.dispose(); foxingGeo.dispose();
  cuffRingGeo.dispose(); gussetBuckleGeo.dispose(); kickSpurGeo.dispose();

  // ---- 3. Upper Neoprene Legs & Sculpted Chest Bib Torso ----
  const kneePadGeo = makeCurvedPatch(0.115 * S, 0.125 * S, 0.014 * S, 0.24, 0.12, { segX: 8, segY: 8, oval: 0.72 });

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const legGeo = makeLoftSurface(
      [
        [sx * L.stanceHalfX, L.bootTopY - 0.045 * S, -0.010 * S],
        [sx * (L.stanceHalfX * 0.94), (L.bootTopY + L.hipY) * 0.5, 0.006 * S],
        [sx * (L.stanceHalfX * 0.72), L.hipY + 0.035 * S, -0.004 * S]
      ],
      [
        { t: 0.0, profile: ovalProf, scaleX: L.rShaft * 0.96, scaleY: L.rShaft * 0.98 },
        { t: 0.5, profile: ovalProf, scaleX: L.rLegTop * 0.96, scaleY: L.rLegTop * 1.02 },
        { t: 1.0, profile: ovalProf, scaleX: L.rLegTop * 1.12, scaleY: L.rLegTop * 1.10 }
      ],
      { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const legMesh = markNamedPart(makeMesh(`wader_leg_${side}`, legGeo, matWader));
    animGroup.add(legMesh);
    legGeo.dispose();

    const kneePad = makeMesh(`wader_knee_pad_${side}`, kneePadGeo, matBoot);
    kneePad.position.set(sx * (L.stanceHalfX * 0.94), (L.bootTopY + L.hipY) * 0.52, L.rLegTop * 0.98);
    animGroup.add(kneePad);
  }
  kneePadGeo.dispose();

  const bibGeo = makeLoftSurface(
    [
      [0, L.hipY - 0.045 * S, -0.006 * S],
      [0, L.waistY, -0.004 * S],
      [0, (L.waistY + L.chestTopY) * 0.5, 0.002 * S],
      [0, L.chestTopY, 0.004 * S]
    ],
    [
      { t: 0.0, profile: ovalProf, scaleX: L.bibHalfW * 0.96, scaleY: L.bibHalfD * 0.94 },
      { t: 0.40, profile: ovalProf, scaleX: L.bibHalfW * 0.92, scaleY: L.bibHalfD * 0.96 },
      { t: 0.78, profile: ovalProf, scaleX: L.bibHalfW * 1.00, scaleY: L.bibHalfD * 1.02 },
      { t: 1.0, profile: ovalProf, scaleX: L.bibHalfW * 0.95, scaleY: L.bibHalfD * 0.96 }
    ],
    { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  );
  const bibMesh = markNamedPart(makeMesh('wader_chest_bib', bibGeo, matWader));
  animGroup.add(bibMesh);
  bibGeo.dispose();

  // Top rim binding collar + recessed dark neoprene interior lip (top_down polish)
  const rimPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const dipBack = Math.sin(a) < 0 ? Math.sin(a) * 0.022 * S : 0;
    rimPts.push([Math.cos(a) * (L.bibHalfW * 0.95), L.chestTopY + dipBack, Math.sin(a) * (L.bibHalfD * 0.96) + 0.004 * S]);
  }
  const rimGeo = makeTaperedTube(rimPts, 0.015 * S, 24, 8, { closed: true });
  const rimMesh = markNamedPart(makeMesh('wader_top_rim', rimGeo, matTrim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const innerLipGeo = makeLatheProfile([
    [0, -0.025 * S], [L.bibHalfW * 0.84, -0.025 * S], [L.bibHalfW * 0.86, 0.002 * S], [0, 0.002 * S]
  ], 18, [1.0, 1.0, L.bibHalfD / L.bibHalfW]);
  const innerLip = makeMesh('wader_inner_lining', innerLipGeo, matSole);
  innerLip.position.set(0, L.chestTopY - 0.004 * S, 0.004 * S);
  animGroup.add(innerLip);
  innerLipGeo.dispose();

  // ---- 4. Reinforced Wading Belt, Front Quick-Release Buckle & Asymmetric Waist Gear ----
  const beltPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    beltPts.push([Math.cos(a) * (L.bibHalfW * 0.95), L.waistY, Math.sin(a) * (L.bibHalfD * 1.00) - 0.004 * S]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.019 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.7 });
  const beltMesh = markNamedPart(makeMesh('wader_waist_belt', beltGeo, matStrap));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const beltBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.048 * S, 0.024 * S, 0.007 * S, 2, 2.6));
  const beltBuckle = markNamedPart(makeMesh('wader_belt_buckle', beltBuckleGeo, matBrass));
  beltBuckle.position.set(0, L.waistY, L.bibHalfD * 1.02);
  animGroup.add(beltBuckle);
  beltBuckleGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
  const dRing = markNamedPart(makeMesh('waist_gear_dring_l', dRingGeo, matBrass));
  dRing.rotation.y = Math.PI * 0.5;
  dRing.position.set(L.bibHalfW * 0.98, L.waistY - 0.028 * S, 0.018 * S);
  animGroup.add(dRing);
  dRingGeo.dispose();

  // Asymmetric coiled landing-net lanyard + small brass clip on right hip (-X)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.026 * S, 0.007 * S, 1, 2.5));
  const hipClip = makeMesh('waist_carabiner_r', clipGeo, matBrass);
  hipClip.position.set(-L.bibHalfW * 0.97, L.waistY - 0.032 * S, 0.012 * S);
  hipClip.rotation.z = -0.18;
  animGroup.add(hipClip);
  clipGeo.dispose();

  // ---- 5. Cross-Back Elastic Suspender Straps & Clip-On Night Beacon ----
  const archTopY = hasDryingRack ? L.rackTopY - 0.004 * S : L.chestTopY + 0.135 * S;
  const strapBackZ = hasDryingRack ? L.rackPostZ + 0.004 * S : -L.bibHalfD * 0.94;
  const frontBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const frontX = sx * (L.bibHalfW * 0.58);
    const backX = -sx * (L.bibHalfW * 0.44);
    const strapPts = [
      [frontX, L.chestTopY - 0.028 * S, L.bibHalfD * 0.88],
      [frontX * 0.96, L.chestTopY + 0.055 * S, L.bibHalfD * 0.52],
      [frontX * 0.88, archTopY, (L.bibHalfD * 0.20 + strapBackZ) * 0.5],
      [sx * 0.028 * S, L.chestTopY + 0.015 * S, strapBackZ],
      [backX, L.waistY + 0.065 * S, -L.bibHalfD * 0.95]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 20, 8, { profile: 'strap', aspect: 1.85 });
    const strapMesh = markNamedPart(makeMesh(`suspender_strap_${side}`, strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const fBuckle = makeMesh(`suspender_buckle_${side}`, frontBuckleGeo, matBrass);
    fBuckle.position.set(frontX, L.chestTopY - 0.012 * S, L.bibHalfD * 0.92);
    animGroup.add(fBuckle);
  }
  frontBuckleGeo.dispose();

  // Stitched leather X-patch on back of suspenders (back_34 focal detail)
  const backPatchGeo = makeRoundedBox(0.095 * S, 0.095 * S, 0.022 * S, 0.010 * S, 2, 2.4);
  const backPatch = markNamedPart(makeMesh('suspender_back_xpatch', backPatchGeo, matTrim));
  backPatch.position.set(0, L.chestTopY - 0.005 * S, strapBackZ - 0.006 * S);
  backPatch.rotation.z = Math.PI * 0.25;
  animGroup.add(backPatch);
  backPatchGeo.dispose();

  for (const [ri, rx, ry] of [[1, -0.026, 0.026], [2, 0.026, 0.026], [3, -0.026, -0.026], [4, 0.026, -0.026]]) {
    const rv = makeMesh(`back_patch_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx * S, L.chestTopY - 0.005 * S + ry * S, strapBackZ - 0.018 * S);
    animGroup.add(rv);
  }

  // Clip-on waterproof LED Angler Beacon on left suspender (+X)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
    L.bibHalfW * 0.56, L.chestTopY + 0.048 * S, L.bibHalfD * 0.60
  ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] }
  }));

  const beaconCaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.032 * S, 0.009 * S, 2, 2.4));
  const beaconCase = makeMesh('angler_beacon_case', beaconCaseGeo, matBrass);
  corePivot.add(beaconCase);
  beaconCaseGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
  const beaconLens = markNamedPart(makeMesh('angler_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(0, 0, 0.018 * S);
  corePivot.add(beaconLens);
  beaconLensGeo.dispose();

  // ---- 6. Hinged Waterproof Chest Tackle Pocket (lid_pivot) ----
  const pocketGeo = makeRecessedPanel(L.pocketW, L.pocketH, L.pocketD, 0.016 * S, L.pocketD * 0.72, 0.008 * S, { upAxis: '+z' });
  const pocketMesh = markNamedPart(makeMesh('chest_tackle_pocket', pocketGeo, matBoot));
  pocketMesh.position.set(0, L.pocketY, L.pocketZ);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  // Miniature fly-box & bright fishing lure tucked inside the recessed pocket cavity
  const flyBoxGeo = makeRoundedBox(L.pocketW * 0.56, L.pocketH * 0.64, L.pocketD * 0.44, 0.006 * S, 1, 2.6);
  const flyBox = makeMesh('pocket_fly_box', flyBoxGeo, matTrim);
  flyBox.position.set(-0.022 * S, L.pocketY - 0.006 * S, L.pocketZ + 0.004 * S);
  flyBox.rotation.z = 0.06;
  animGroup.add(flyBox);
  flyBoxGeo.dispose();

  const lureGeo = makeRoundedBox(0.024 * S, 0.058 * S, 0.020 * S, 0.008 * S, 1, 2.2);
  const lure = makeMesh('pocket_fishing_lure', lureGeo, matLure);
  lure.position.set(0.056 * S, L.pocketY - 0.010 * S, L.pocketZ + 0.008 * S);
  lure.rotation.z = -0.14;
  animGroup.add(lure);
  lureGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [
    0, L.pocketY + L.pocketH * 0.5, L.pocketZ
  ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const flapTopGeo = makeRoundedBox(L.pocketW + 0.018 * S, 0.022 * S, L.pocketD * 0.62, 0.007 * S, 2, 2.3);
  const flapTop = makeMesh('pocket_flap_crown', flapTopGeo, matTrim);
  flapTop.position.set(0, 0.008 * S, L.pocketD * 0.28);
  lidOffset.add(flapTop);
  flapTopGeo.dispose();

  const flapFrontH = L.pocketH * 0.68;
  const flapFrontGeo = makeRoundedBox(L.pocketW + 0.018 * S, flapFrontH, 0.020 * S, 0.007 * S, 2, 2.3);
  const flapFront = markNamedPart(makeMesh('pocket_flap_front', flapFrontGeo, matTrim));
  flapFront.position.set(0, -flapFrontH * 0.5 + 0.008 * S, L.pocketD * 0.54);
  lidOffset.add(flapFront);
  flapFrontGeo.dispose();

  for (const [si, sx] of [['l', 1], ['r', -1]]) {
    const snap = makeMesh(`pocket_snap_${si}`, rivetGeo, matBrass);
    snap.position.set(sx * (L.pocketW * 0.36), -flapFrontH + 0.024 * S, L.pocketD * 0.54 + 0.011 * S);
    lidOffset.add(snap);
  }
  rivetGeo.dispose();

  mountSurfaceDecal('pocket_angler_patch', flapFront, matEmblemDecal, [L.pocketW * 0.64, flapFrontH * 0.56], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.pocketY, L.pocketZ + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.020 * S, L.pocketD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bibHalfW * 0.99, L.waistY - 0.028 * S, 0.018 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_waders_body',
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