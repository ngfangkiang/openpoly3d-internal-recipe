// Asset: harpoon_gun_rack | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime A-frame timber & brass harpoon gun rack with hinged locking bar, coiled rope drum, and bulkhead lantern.

export const meta = {
  id: 'harpoon_gun_rack',
  name: 'Harpoon Gun Rack',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'weapon_storage', 'customizable_colorway'],
  sceneTags: ['fishing', 'maritime', 'harpoon', 'weapon_rack', 'nautical', 'prop', 'dock'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower timber trough cavity for spare spearheads, tackle boxes, or coiled line',
    top_stack: 'Top center of hinged brass locking bar for stacking small lanterns or maritime gear',
    slot_1: 'Primary left harpoon bay mount',
    slot_2: 'Center harpoon bay mount',
    slot_3: 'Right harpoon bay mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautical_oak',
      options: ['nautical_oak', 'deep_sea_iron', 'coral_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHarpoons: {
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
      label: 'Nautical Oak Armory',
      values: { colorway: 'nautical_oak', accentColor: '', slotCount: 3, hasHarpoons: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Deck Twin-Rack',
      values: { colorway: 'deep_sea_iron', accentColor: '', slotCount: 2, hasHarpoons: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Whaler Quad Rack',
      values: { colorway: 'coral_brass', accentColor: '', slotCount: 4, hasHarpoons: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Rack',
      values: { colorway: 'deep_sea_iron', accentColor: '#00E5FF', slotCount: 3, hasHarpoons: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Coral Brass Rack',
      values: { colorway: 'coral_brass', accentColor: '#FF9E2C', slotCount: 4, hasHarpoons: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_rope_bollard',
    'wooden_tackle_chest',
    'brass_diving_helmet',
    'whaler_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautical_oak', 'deep_sea_iron', 'coral_brass'], 'nautical_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = clampInt(options.slotCount, 2, 4, 3);
  const hasHarpoons = options.hasHarpoons !== undefined ? Boolean(options.hasHarpoons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slotCount, hasHarpoons, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    nautical_oak:  { wood: '#8D5B34', trimWood: '#5E3A1E', brass: '#D4A24C', iron: '#3A424D', steel: '#B6C3D0', rope: '#D8B986', leather: '#5A3A22', glow: '#FF9E2C' },
    deep_sea_iron: { wood: '#57463B', trimWood: '#3B302A', brass: '#B69A64', iron: '#2C3440', steel: '#9FB0C2', rope: '#BFA984', leather: '#3F2E24', glow: '#00E5FF' },
    coral_brass:   { wood: '#9E5338', trimWood: '#6E3422', brass: '#E2B44F', iron: '#414752', steel: '#C2CDD9', rope: '#E2C99A', leather: '#6A3B28', glow: '#FF7A45' }
  };
  const pal = PALETTES[colorway] || PALETTES.nautical_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const slotPitch = 0.255 * S;
  const innerW = slotCount * slotPitch + 0.13 * S;
  const postW = 0.072 * S;
  const postD = 0.105 * S;
  const postH = 1.24 * S;
  const baseW = innerW + postW * 2 + 0.12 * S;
  const baseH = 0.165 * S;
  const baseD = 0.46 * S;
  const footH = 0.036 * S;
  const baseTopY = footH + baseH;
  const troughDepth = baseH * 0.56;
  const troughFloorY = baseTopY - troughDepth;
  const postZ = -0.055 * S;
  const postX = innerW * 0.5 + postW * 0.5;
  const postTopY = baseTopY + postH;
  const cradleY = baseTopY + 0.84 * S;
  const cradleH = 0.072 * S;
  const cradleD = 0.118 * S;
  const headerY = postTopY - 0.072 * S;
  const lockHingeY = cradleY + cradleH * 0.5;
  const lockHingeZ = postZ - cradleD * 0.5;
  const lockBarW = innerW - 0.024 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, slotCount, slotPitch, innerW, postW, postD, postH,
    baseW, baseH, baseD, footH, baseTopY, troughDepth, troughFloorY,
    postZ, postX, postTopY, cradleY, cradleH, cradleD, headerY,
    lockHingeY, lockHingeZ, lockBarW, sm
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'secondary_trim', {
    color: pal.trimWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_rack_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_rack_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautical_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.trimWood);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_rope) matByName.mat_rack_rope.color.set(p.rope);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // --- Primary Base Plinth & Recessed Butt-Stock Trough ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.056 * S, L.troughDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('rack_base_plinth', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bumperGeo = makeRoundedBox(L.innerW - 0.04 * S, 0.018 * S, L.baseD - 0.14 * S, 0.006 * S, 2, L.sm);
  const bumperMesh = makeMesh('rack_trough_pad', bumperGeo, matLeather);
  bumperMesh.position.set(0, L.troughFloorY + 0.009 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.012 * S, 2, L.sm, 0.92));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.baseH + 0.014 * S, 0.054 * S, 0.010 * S, 2, L.sm));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const corner = makeMesh(`rack_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`rack_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  // --- Side Stanchions & Tapered Buttress Gussets ---
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.024 * S, L.postD, 0.014 * S, 2, L.sm, 0.94);
  const gussetPts = [
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.052 * S, 0.34 * S],
    [-0.052 * S, 0.34 * S]
  ];
  const gussetGeo = makeBeveledExtrude(gussetPts, 0.042 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.036 * S, L.postD + 0.022 * S, 0.010 * S, 2, L.sm));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const post = markNamedPart(makeMesh(`rack_stanchion_${sideTag}`, postGeo, matDarkWood));
    post.position.set(sx * L.postX, L.baseTopY + L.postH * 0.5 - 0.012 * S, L.postZ);
    animGroup.add(post);

    const gusset = makeMesh(`rack_gusset_${sideTag}`, gussetGeo, matWood);
    gusset.position.set(sx * L.postX, L.baseTopY - 0.015 * S, L.postZ + 0.018 * S);
    animGroup.add(gusset);

    const cap = makeMesh(`rack_post_cap_${sideTag}`, capGeo, matBrass);
    cap.position.set(sx * L.postX, L.postTopY + 0.012 * S, L.postZ);
    animGroup.add(cap);
  }
  postGeo.dispose();
  gussetGeo.dispose();
  capGeo.dispose();

  // --- Crossbeams, Barrel Cradle Bar & Top Marquee Header ---
  const lowerBeamY = L.baseTopY + 0.34 * S;
  const lowerBeamGeo = makeRoundedBox(L.innerW + 0.036 * S, 0.076 * S, 0.044 * S, 0.010 * S, 2, L.sm);
  const lowerBeam = markNamedPart(makeMesh('rack_rear_lower_beam', lowerBeamGeo, matWood));
  lowerBeam.position.set(0, lowerBeamY, L.postZ - L.postD * 0.28);
  animGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  const cradleGeo = makeRoundedBox(L.innerW + 0.036 * S, L.cradleH, L.cradleD, 0.012 * S, 2, L.sm);
  const cradleMesh = markNamedPart(makeMesh('rack_barrel_cradle', cradleGeo, matWood));
  cradleMesh.position.set(0, L.cradleY, L.postZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const headerGeo = makeRoundedBox(L.baseW + 0.03 * S, 0.098 * S, L.postD + 0.026 * S, 0.016 * S, 2, L.sm, 1.03);
  const headerMesh = markNamedPart(makeMesh('rack_top_header', headerGeo, matDarkWood));
  headerMesh.position.set(0, L.headerY, L.postZ);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.112 * S, L.postD + 0.042 * S, 0.008 * S, 2, L.sm));
  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const band = makeMesh(`rack_header_band_${bTag}`, headerBandGeo, matBrass);
    band.position.set(sx * L.postX, L.headerY, L.postZ);
    animGroup.add(band);
  }
  headerBandGeo.dispose();

  // Rear structural X-bracing & deck anchor cleat (back_34 detail)
  const braceZ = L.postZ - L.postD * 0.34;
  makeStrutBetween('rack_rear_x_strut_1', [-L.postX + 0.02 * S, lowerBeamY, braceZ], [L.postX - 0.02 * S, L.cradleY, braceZ], 0.013 * S, matIron, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('rack_rear_x_strut_2', [L.postX - 0.02 * S, lowerBeamY, braceZ], [-L.postX + 0.02 * S, L.cradleY, braceZ], 0.013 * S, matIron, { embed: 0.02 * S, parent: animGroup });

  const xHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, L.sm));
  const xHub = makeMesh('rack_rear_x_hub', xHubGeo, matBrass);
  xHub.position.set(0, (lowerBeamY + L.cradleY) * 0.5, braceZ);
  animGroup.add(xHub);
  xHubGeo.dispose();

  // --- Front Nautical Nameplate & Rear Spec Plaque (makeCanvasDecal + mountSurfaceDecal) ---
  const matFrontPlaque = makeCanvasDecal('mat_rack_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D13';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D07A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARPOON ARMORY', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('rack_header_plaque', headerMesh, matFrontPlaque, [Math.min(L.innerW * 0.74, 0.58 * S), 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearBadge = makeCanvasDecal('mat_rack_rear_badge', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B2118',
      primaryColor: '#D4A24C',
      accentColor: '#F6E3B4',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.28, clipCircle: true });

  mountSurfaceDecal('rack_base_rear_compass', baseMesh, matRearBadge, [0.11 * S, 0.11 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Brass Barrel Cradle Saddles & Bay Slots ---
  const saddleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.048 * S, 0.008 * S, 2, L.sm));
  const saddleHornGeo = makeTaperedTube(
    [[-0.032 * S, 0.018 * S, 0.018 * S], [-0.026 * S, -0.014 * S, 0.004 * S], [0, -0.022 * S, 0], [0.026 * S, -0.014 * S, 0.004 * S], [0.032 * S, 0.018 * S, 0.018 * S]],
    0.0095 * S, 12, 8
  );

  const bayXs = [];
  for (let i = 0; i < L.slotCount; i++) {
    const gx = (i - (L.slotCount - 1) * 0.5) * L.slotPitch;
    bayXs.push(gx);

    const sBase = makeMesh(`rack_cradle_pad_${i + 1}`, saddleBaseGeo, matBrass);
    sBase.position.set(gx, L.cradleY, L.postZ + L.cradleD * 0.5 + 0.014 * S);
    animGroup.add(sBase);

    const sHorn = makeMesh(`rack_cradle_fork_${i + 1}`, saddleHornGeo, matIron);
    sHorn.position.set(gx, L.cradleY, L.postZ + L.cradleD * 0.5 + 0.038 * S);
    animGroup.add(sHorn);

    addSocket(`slot_${i + 1}`, animGroup, [gx, L.cradleY, L.postZ + L.cradleD * 0.5 + 0.045 * S], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
  }
  saddleBaseGeo.dispose();
  saddleHornGeo.dispose();

  // --- Hinged Brass Security Locking Bar (lid_pivot at upper-rear rim Z <= 0) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lockHingeY, L.lockHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const armLen = L.cradleD + 0.088 * S;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, armLen, 0.007 * S, 2, L.sm));
  const knuckleGeo = makeLatheProfile([[0, -0.022 * S], [0.018 * S, -0.022 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 12);

  for (const [hTag, sx] of [['l', 1], ['r', -1]]) {
    const ax = sx * (L.lockBarW * 0.5 - 0.016 * S);
    const arm = makeMesh(`lock_hinge_arm_${hTag}`, armGeo, matBrass);
    arm.position.set(ax, 0.016 * S, armLen * 0.5);
    lidOffset.add(arm);

    const knuckle = makeMesh(`lock_hinge_knuckle_${hTag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(ax, 0, 0);
    lidOffset.add(knuckle);
  }
  armGeo.dispose();
  knuckleGeo.dispose();

  const frontLockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lockBarW, 0.044 * S, 0.030 * S, 0.009 * S, 2, L.sm));
  const frontLockBar = markNamedPart(makeMesh('lock_security_bar', frontLockBarGeo, matBrass));
  frontLockBar.position.set(0, -0.018 * S, armLen - 0.010 * S);
  lidOffset.add(frontLockBar);
  frontLockBarGeo.dispose();

  const claspPts = [
    [-0.048 * S, 0.042 * S],
    [0.048 * S, 0.042 * S],
    [0.038 * S, -0.048 * S],
    [0, -0.068 * S],
    [-0.038 * S, -0.048 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.020 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  const claspMesh = markNamedPart(makeMesh('lock_center_clasp', claspGeo, matIron));
  claspMesh.position.set(0, -0.028 * S, armLen + 0.008 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const claspGem = makeMesh('lock_clasp_gem', claspGemGeo, matGlow, false);
  claspGem.position.set(0, -0.026 * S, armLen + 0.022 * S);
  lidOffset.add(claspGem);
  claspGemGeo.dispose();

  // --- Racked Harpoon Guns (Structure Toggle: hasHarpoons) ---
  if (hasHarpoons) {
    const stockGeo = makeRoundedBox(0.044 * S, 0.28 * S, 0.095 * S, 0.012 * S, 2, L.sm, 0.78);
    const buttPadGeo = makeRoundedBox(0.048 * S, 0.026 * S, 0.102 * S, 0.008 * S, 2, L.sm);
    const gripGeo = makeRoundedBox(0.034 * S, 0.11 * S, 0.044 * S, 0.009 * S, 2, L.sm);
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.22 * S, 0.078 * S, 0.010 * S, 2, L.sm));
    const barrelGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.022 * S, 0.08 * S],
      [0.017 * S, 0.10 * S],
      [0.016 * S, 0.62 * S],
      [0.023 * S, 0.64 * S],
      [0.023 * S, 0.68 * S],
      [0, 0.68 * S]
    ], 12);
    const reelGeo = makeLatheProfile([
      [0, -0.026 * S],
      [0.036 * S, -0.026 * S],
      [0.036 * S, -0.019 * S],
      [0.026 * S, -0.016 * S],
      [0.026 * S, 0.016 * S],
      [0.036 * S, 0.019 * S],
      [0.036 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const spearShaftGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0],
      [0.0085 * S, 0.26 * S],
      [0, 0.26 * S]
    ], 8);
    const barbPts = [
      [0, 0.18 * S],
      [0.042 * S, 0.03 * S],
      [0.016 * S, 0.055 * S],
      [0.012 * S, 0],
      [-0.012 * S, 0],
      [-0.016 * S, 0.055 * S],
      [-0.042 * S, 0.03 * S]
    ];
    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barbPts, 0.012 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const triggerGuardGeo = makeTaperedTube([
      [0, 0.038 * S, 0.022 * S],
      [0, 0.030 * S, 0.062 * S],
      [0, -0.026 * S, 0.060 * S],
      [0, -0.034 * S, 0.018 * S]
    ], 0.0055 * S, 10, 6);
    const bandGeo = makeTaperedTube([
      [0.024 * S, 0.14 * S, 0.012 * S],
      [0.026 * S, 0.42 * S, 0.012 * S],
      [0.020 * S, 0.64 * S, 0.010 * S]
    ], 0.0065 * S, 10, 6);

    for (let i = 0; i < bayXs.length; i++) {
      const gx = bayXs[i];
      const gunGroup = markNamedPart(makeGroup(`harpoon_gun_${i + 1}`));
      const microTiltZ = (rand() - 0.5) * 0.035;
      gunGroup.position.set(gx, L.troughFloorY + 0.022 * S, 0.068 * S);
      gunGroup.rotation.set(-0.072, 0, microTiltZ);
      animGroup.add(gunGroup);

      const buttPad = makeMesh(`harpoon_butt_${i + 1}`, buttPadGeo, matLeather);
      buttPad.position.set(0, 0.013 * S, 0);
      gunGroup.add(buttPad);

      const stock = makeMesh(`harpoon_stock_${i + 1}`, stockGeo, matWood);
      stock.position.set(0, 0.16 * S, 0);
      gunGroup.add(stock);

      const grip = makeMesh(`harpoon_grip_${i + 1}`, gripGeo, matLeather);
      grip.position.set(0, 0.30 * S, 0.044 * S);
      grip.rotation.x = 0.42;
      gunGroup.add(grip);

      const receiver = makeMesh(`harpoon_receiver_${i + 1}`, receiverGeo, matBrass);
      receiver.position.set(0, 0.40 * S, -0.006 * S);
      gunGroup.add(receiver);

      const tGuard = makeMesh(`harpoon_trigger_guard_${i + 1}`, triggerGuardGeo, matIron);
      tGuard.position.set(0, 0.36 * S, 0.012 * S);
      gunGroup.add(tGuard);

      const barrel = makeMesh(`harpoon_barrel_${i + 1}`, barrelGeo, matIron);
      barrel.position.set(0, 0.49 * S, -0.010 * S);
      gunGroup.add(barrel);

      const lineReel = makeMesh(`harpoon_reel_${i + 1}`, reelGeo, matRope);
      lineReel.rotation.z = Math.PI * 0.5;
      lineReel.position.set(0, 0.96 * S, 0.036 * S);
      gunGroup.add(lineReel);

      for (const [bSide, sx] of [['l', 1], ['r', -1]]) {
        const band = makeMesh(`harpoon_band_${i + 1}_${bSide}`, bandGeo, matLeather);
        band.position.set(0, 0.49 * S, -0.010 * S);
        band.scale.x = sx;
        gunGroup.add(band);
      }

      const spearShaft = makeMesh(`harpoon_shaft_${i + 1}`, spearShaftGeo, matSteel);
      spearShaft.position.set(0, 1.13 * S, -0.010 * S);
      gunGroup.add(spearShaft);

      const barb = makeMesh(`harpoon_barb_${i + 1}`, barbGeo, matSteel);
      barb.position.set(0, 1.36 * S, -0.010 * S);
      gunGroup.add(barb);
    }

    stockGeo.dispose(); buttPadGeo.dispose(); gripGeo.dispose(); receiverGeo.dispose();
    barrelGeo.dispose(); reelGeo.dispose(); spearShaftGeo.dispose(); barbGeo.dispose();
    triggerGuardGeo.dispose(); bandGeo.dispose();
  }

  // --- Hero Asymmetry Left Flank: Coiled Harpoon Retrieval Rope Drum ---
  const drumX = L.postX + L.postW * 0.5 + 0.068 * S;
  const drumY = L.baseTopY + 0.56 * S;
  const drumBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.064 * S, 0.008 * S, 2, L.sm));
  const drumBracket = makeMesh('rack_rope_drum_bracket', drumBracketGeo, matIron);
  drumBracket.position.set(L.postX + L.postW * 0.5 + 0.028 * S, drumY, L.postZ);
  animGroup.add(drumBracket);
  drumBracketGeo.dispose();

  const drumCoilGeo = makeLatheProfile([
    [0, -0.062 * S],
    [0.098 * S, -0.062 * S],
    [0.098 * S, -0.050 * S],
    [0.078 * S, -0.046 * S],
    [0.084 * S, -0.024 * S],
    [0.078 * S, 0],
    [0.084 * S, 0.024 * S],
    [0.078 * S, 0.046 * S],
    [0.098 * S, 0.050 * S],
    [0.098 * S, 0.062 * S],
    [0, 0.062 * S]
  ], 16);
  const drumCoil = markNamedPart(makeMesh('rack_rope_drum', drumCoilGeo, matRope));
  drumCoil.rotation.z = -Math.PI * 0.5;
  drumCoil.position.set(drumX + 0.018 * S, drumY, L.postZ);
  animGroup.add(drumCoil);
  drumCoilGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.082 * S, 0.022 * S, 0.005 * S, 2, L.sm));
  const crankArm = makeMesh('rack_rope_crank_arm', crankArmGeo, matBrass);
  crankArm.position.set(drumX + 0.088 * S, drumY + 0.032 * S, L.postZ);
  animGroup.add(crankArm);
  crankArmGeo.dispose();

  const crankKnobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.048 * S], [0, 0.052 * S]], 10);
  const crankKnob = makeMesh('rack_rope_crank_knob', crankKnobGeo, matDarkWood);
  crankKnob.rotation.z = -Math.PI * 0.5;
  crankKnob.position.set(drumX + 0.092 * S, drumY + 0.064 * S, L.postZ);
  animGroup.add(crankKnob);
  crankKnobGeo.dispose();

  // --- Hero Asymmetry Right Flank: Maritime Brass Bulkhead Cage Lantern ---
  const lanternX = -L.postX - L.postW * 0.5 - 0.088 * S;
  const lanternY = L.headerY - 0.055 * S;
  makeStrutBetween('rack_lantern_arm', [-L.postX, lanternY + 0.085 * S, L.postZ], [lanternX, lanternY + 0.085 * S, L.postZ], 0.014 * S, matIron, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('rack_lantern_brace', [-L.postX, lanternY - 0.025 * S, L.postZ], [lanternX + 0.035 * S, lanternY + 0.082 * S, L.postZ], 0.011 * S, matIron, { embed: 0.02 * S, parent: animGroup });

  const lanternCapGeo = makeLatheProfile([
    [0, 0.064 * S],
    [0.018 * S, 0.062 * S],
    [0.042 * S, 0.040 * S],
    [0.068 * S, 0.012 * S],
    [0.068 * S, 0],
    [0, 0]
  ], 14);
  const lanternCap = markNamedPart(makeMesh('rack_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternY + 0.030 * S, L.postZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.036 * S],
    [0.048 * S, -0.034 * S],
    [0.062 * S, -0.014 * S],
    [0.062 * S, 0],
    [0, 0]
  ], 14);
  const lanternBase = makeMesh('rack_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternY - 0.088 * S, L.postZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCoreGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
  const lanternCore = makeMesh('rack_lantern_core', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(lanternX, lanternY - 0.030 * S, L.postZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0.048 * S, -0.086 * S],
    [0.052 * S, -0.030 * S],
    [0.048 * S, 0.030 * S]
  ], 14);
  const lanternGlass = makeMesh('rack_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY, L.postZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const rCage = 0.058 * S;
  for (let c = 0; c < 4; c++) {
    const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = lanternX + Math.cos(ang) * rCage;
    const cz = L.postZ + Math.sin(ang) * rCage;
    makeStrutBetween(`rack_lantern_cage_${c + 1}`, [cx, lanternY - 0.092 * S, cz], [cx, lanternY + 0.036 * S, cz], 0.0055 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  }

  rivetGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.troughFloorY + 0.03 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.036 * S, armLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_harpoon_rack',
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