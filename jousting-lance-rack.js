// Asset: jousting_lance_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Blueprint: Timber A-frame tourney stand, recessed spare-tip tray, hinged iron lock bar, 1-3 striped jousting lances & vigil lantern.

export const meta = {
  id: 'jousting_lance_rack',
  name: 'Jousting Lance Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_storage', 'openable_container', 'customizable_colorway'],
  sceneTags: ['medieval', 'tournament', 'jousting', 'lance', 'weapon_rack', 'armory', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left cradle bay for a jousting lance or polearm',
    slot_2: 'Center cradle bay for a jousting lance or polearm',
    slot_3: 'Right cradle bay for a jousting lance or polearm',
    interior_socket: 'Lower armory tray for spare coronel tips, gauntlets, or pickups',
    top_stack: 'Top crest beam mount for tournament banners or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_tourney',
      options: ['royal_tourney', 'crimson_keep', 'gilded_paladin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.05,
      max: 1.70,
      step: 0.05
    },
    lanceCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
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
      label: 'Royal Tourney Rack',
      values: { colorway: 'royal_tourney', accentColor: '', rackWidth: 1.36, lanceCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Squire Stand',
      values: { colorway: 'crimson_keep', accentColor: '', rackWidth: 1.05, lanceCount: 1, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Pavilion Rack',
      values: { colorway: 'gilded_paladin', accentColor: '', rackWidth: 1.70, lanceCount: 3, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Vigil Armory',
      values: { colorway: 'crimson_keep', accentColor: '#FF9E2C', rackWidth: 1.40, lanceCount: 2, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Twin-Lance Rack',
      values: { colorway: 'gilded_paladin', accentColor: '#00E5FF', rackWidth: 1.60, lanceCount: 2, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tournament_jousting_lance',
    'heraldic_kite_shield',
    'medieval_armor_stand',
    'tourney_pavilion_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_tourney', 'crimson_keep', 'gilded_paladin'], 'royal_tourney');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.05, 1.70, 1.36);
  const lanceCount = clampInt(options.lanceCount, 1, 3, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, lanceCount, openAmount, nightMode, scale: scaleVal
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
    royal_tourney:  { wood: '#8B5A32', woodDark: '#5E3B1E', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', stripe: '#2F6FD6', cloth: '#C93B4B', leather: '#5A3A22', glow: '#FF9E2C' },
    crimson_keep:   { wood: '#6E4726', woodDark: '#472B16', iron: '#2F3540', steel: '#A8B5C4', brass: '#C9963E', stripe: '#C93B4B', cloth: '#E6B84C', leather: '#4B2E1A', glow: '#FF9E2C' },
    gilded_paladin: { wood: '#9C6B3F', woodDark: '#6B4624', iron: '#434B56', steel: '#CFD9E3', brass: '#E6B84C', stripe: '#3B8C5A', cloth: '#FFF6E5', leather: '#634026', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_tourney;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.66 * S;
  const postH = 1.48 * S;
  const postX = rackW * 0.5 - 0.10 * S;
  const skidW = 0.11 * S;
  const skidH = 0.068 * S;
  const trayY = 0.25 * S;
  const trayW = rackW - 0.26 * S;
  const trayH = 0.13 * S;
  const trayD = 0.32 * S;
  const lowerBarY = 0.48 * S;
  const lowerBarZ = 0.075 * S;
  const upperBarY = 1.12 * S;
  const upperBarZ = -0.055 * S;
  const crestY = 1.44 * S;
  const crestZ = -0.105 * S;
  const hingeY = upperBarY + 0.056 * S;
  const hingeZ = upperBarZ - 0.036 * S;
  const rShaftBase = 0.032 * S;
  const rVamplate = 0.112 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, rackW, rackD, postH, postX, skidW, skidH,
    trayY, trayW, trayH, trayD,
    lowerBarY, lowerBarZ, upperBarY, upperBarZ,
    crestY, crestZ, hingeY, hingeZ,
    rShaftBase, rVamplate, smooth, lanceCount
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_lance_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_lance_stripe', 'primary_surface', {
    color: pal.stripe, roughness: 0.44, metalness: 0.06
  });
  const matCloth = makeMat('mat_tourney_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_rack_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_tourney;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_lance_stripe) matByName.mat_lance_stripe.color.set(p.stripe);
    if (matByName.mat_tourney_cloth) matByName.mat_tourney_cloth.color.set(p.cloth);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.55);
    }
  });

  // ---- Primary: Left & Right A-Frame Timber Trestles ----
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.rackD, 0.014 * S, 2, L.smooth);
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH + 0.012 * S, 0.068 * S, 0.010 * S, 1, 3.0));
  const apexCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.022 * S, 0.11 * S, 0.155 * S, 0.014 * S, 2, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.046 * S, 0.018 * S], [0.024 * S, 0.036 * S],
    [0.036 * S, 0.068 * S], [0.022 * S, 0.105 * S], [0.008 * S, 0.132 * S], [0, 0.145 * S]
  ], lodSeg(12, 8)));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(px, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`rack_skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(px, L.skidH * 0.5 + 0.006 * S, sz * (L.rackD * 0.5 - 0.036 * S));
      animGroup.add(cap);

      const capRivet = makeMesh(`rack_skid_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      capRivet.position.set(px + sx * (L.skidW * 0.5 + 0.009 * S), L.skidH * 0.55, sz * (L.rackD * 0.5 - 0.036 * S));
      animGroup.add(capRivet);
    }

    const frontLeg = markNamedPart(makeStrutBetween(
      `rack_leg_front_${tag}`,
      [px, L.skidH * 0.72, L.rackD * 0.34],
      [px, L.postH - 0.04 * S, 0.025 * S],
      [0.046 * S, 0.038 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    ));
    const rearLeg = markNamedPart(makeStrutBetween(
      `rack_leg_rear_${tag}`,
      [px, L.skidH * 0.72, -L.rackD * 0.34],
      [px, L.postH - 0.04 * S, -0.025 * S],
      [0.046 * S, 0.038 * S],
      matWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    ));
    void frontLeg; void rearLeg;

    makeStrutBetween(
      `rack_side_tie_${tag}`,
      [px, 0.74 * S, -0.15 * S],
      [px, 0.74 * S, 0.15 * S],
      0.024 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const apexCap = markNamedPart(makeMesh(`rack_apex_cap_${tag}`, apexCapGeo, matIron));
    apexCap.position.set(px, L.postH - 0.035 * S, 0);
    animGroup.add(apexCap);

    const finial = makeMesh(`rack_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.postH + 0.015 * S, 0);
    animGroup.add(finial);
  }
  skidGeo.dispose(); skidCapGeo.dispose(); apexCapGeo.dispose(); finialGeo.dispose();

  // ---- Secondary: Cross Beams, Rear X-Bracing & Lower Recessed Armory Tray ----
  const lowerBarGeo = makeRoundedBox(L.rackW - 0.06 * S, 0.078 * S, 0.095 * S, 0.014 * S, 2, L.smooth);
  const lowerBar = markNamedPart(makeMesh('rack_lower_rest_bar', lowerBarGeo, matWood));
  lowerBar.position.set(0, L.lowerBarY, L.lowerBarZ);
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const upperBarGeo = makeRoundedBox(L.rackW - 0.06 * S, 0.088 * S, 0.102 * S, 0.014 * S, 2, L.smooth);
  const upperBar = markNamedPart(makeMesh('rack_upper_cradle_bar', upperBarGeo, matWood));
  upperBar.position.set(0, L.upperBarY, L.upperBarZ);
  animGroup.add(upperBar);
  upperBarGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.104 * S, 0.118 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const loStrap = makeMesh(`rack_lower_strap_${tag}`, strapGeo, matIron);
    loStrap.position.set(sx * (L.postX - 0.02 * S), L.lowerBarY, L.lowerBarZ);
    animGroup.add(loStrap);

    const upStrap = makeMesh(`rack_upper_strap_${tag}`, strapGeo, matIron);
    upStrap.position.set(sx * (L.postX - 0.02 * S), L.upperBarY, L.upperBarZ);
    animGroup.add(upStrap);
  }
  strapGeo.dispose();

  // Back-3/4 structural cross-braces
  makeStrutBetween(
    'rack_rear_brace_1',
    [-L.postX + 0.02 * S, L.trayY + 0.02 * S, -0.18 * S],
    [L.postX - 0.02 * S, L.upperBarY - 0.04 * S, -0.09 * S],
    0.022 * S,
    matIron,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_brace_2',
    [L.postX - 0.02 * S, L.trayY + 0.02 * S, -0.18 * S],
    [-L.postX + 0.02 * S, L.upperBarY - 0.04 * S, -0.09 * S],
    0.022 * S,
    matIron,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );

  // Lower recessed supply tray (true hollow cavity, zero AO inversion)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.032 * S, L.trayH * 0.72, 0.010 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_armory_tray', trayGeo, matWoodDark));
  trayMesh.position.set(0, L.trayY, -0.02 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayFloorY = L.trayY + L.trayH * 0.5 - L.trayH * 0.72;
  const spareTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.035 * S], [0.015 * S, 0.075 * S],
    [0.026 * S, 0.115 * S], [0.018 * S, 0.135 * S], [0, 0.140 * S]
  ], lodSeg(10, 8)));
  for (let i = 0; i < 3; i++) {
    const tip = makeMesh(`tray_spare_tip_${i + 1}`, spareTipGeo, matSteel);
    tip.position.set((-0.24 + i * 0.11) * S, trayFloorY + 0.022 * S, -0.03 * S + (i % 2) * 0.04 * S);
    tip.rotation.set(Math.PI * 0.5, 0.12 * (i - 1), 0.18 * (i - 1));
    animGroup.add(tip);
  }
  spareTipGeo.dispose();

  const flaskGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.052 * S, 0.025 * S], [0.048 * S, 0.075 * S],
    [0.020 * S, 0.102 * S], [0.024 * S, 0.122 * S], [0.016 * S, 0.132 * S], [0, 0.132 * S]
  ], lodSeg(12, 8));
  const oilFlask = makeMesh('tray_oil_flask', flaskGeo, matLeather);
  oilFlask.position.set(L.trayW * 0.28, trayFloorY - 0.002 * S, -0.02 * S);
  animGroup.add(oilFlask);
  flaskGeo.dispose();

  // ---- Top Heraldic Crest Board & Double-Sided Decal ----
  const crestHalfW = L.postX + 0.03 * S;
  const crestBoardGeo = makeBeveledExtrude([
    [-crestHalfW, -0.075 * S], [crestHalfW, -0.075 * S],
    [crestHalfW, 0.055 * S], [0.16 * S, 0.075 * S],
    [0, 0.125 * S], [-0.16 * S, 0.075 * S], [-crestHalfW, 0.055 * S]
  ], 0.042 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const crestBoard = markNamedPart(makeMesh('rack_crest_board', crestBoardGeo, matWoodDark));
  crestBoard.position.set(0, L.crestY, L.crestZ);
  animGroup.add(crestBoard);
  crestBoardGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_rack_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2B1F16',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B'
    });
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOURNEY ARMORY', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('rack_crest_front_decal', crestBoard, matHeraldryDecal, [Math.min(L.rackW * 0.54, 0.72 * S), 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('rack_crest_back_decal', crestBoard, matHeraldryDecal, [Math.min(L.rackW * 0.54, 0.72 * S), 0.115 * S], {
    face: '-z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const shieldPts = [
    [-0.085 * S, 0.085 * S], [0.085 * S, 0.085 * S],
    [0.078 * S, -0.025 * S], [0, -0.105 * S], [-0.078 * S, -0.025 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.024 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const crestShield = markNamedPart(makeMesh('rack_crest_shield', shieldGeo, matBrass));
  crestShield.position.set(0, L.crestY + 0.085 * S, L.crestZ + 0.032 * S);
  animGroup.add(crestShield);
  shieldGeo.dispose();

  // ---- Lance Cradle Bays & Sculpted Jousting Lances ----
  const allSlotXs = [-L.rackW * 0.27, 0, L.rackW * 0.27];
  const activeSlotIndices = L.lanceCount === 1 ? [1] : (L.lanceCount === 2 ? [0, 2] : [0, 1, 2]);

  const yokePts = [];
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    yokePts.push([Math.cos(a) * 0.044 * S, 0, Math.sin(a) * 0.068 * S]);
  }
  const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(yokePts, 0.010 * S, 12, 8, { profile: 'strap', aspect: 1.5 }));
  const padGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.4);

  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const sxPos = allSlotXs[sIdx];
    const yoke = makeMesh(`rack_cradle_yoke_${sIdx + 1}`, yokeGeo, matIron);
    yoke.position.set(sxPos, L.upperBarY, L.upperBarZ + 0.042 * S);
    animGroup.add(yoke);

    const restPad = makeMesh(`rack_lower_pad_${sIdx + 1}`, padGeo, matLeather);
    restPad.position.set(sxPos, L.lowerBarY + 0.044 * S, L.lowerBarZ);
    animGroup.add(restPad);

    addSocket(`slot_${sIdx + 1}`, animGroup, [sxPos, L.lowerBarY + 0.055 * S, L.lowerBarZ], [-0.085, 0, 0], {
      accepts: ['weapon_melee', 'prop_small']
    });
  }
  yokeGeo.dispose(); padGeo.dispose();

  // Shared lance geometries
  const gripGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.026 * S], [0.028 * S, 0.062 * S],
    [0.021 * S, 0.115 * S], [0.022 * S, 0.365 * S], [0.032 * S, 0.395 * S], [0, 0.405 * S]
  ], lodSeg(12, 8));
  const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.375 * S], [0.102 * S, 0.375 * S], [L.rVamplate, 0.392 * S],
    [0.095 * S, 0.435 * S], [0.064 * S, 0.525 * S], [0.038 * S, 0.625 * S], [0, 0.635 * S]
  ], lodSeg(16, 10)));
  const vamplateRimGeo = new THREE.TorusGeometry(L.rVamplate - 0.004 * S, 0.010 * S, 8, lodSeg(16, 10));
  const shaftGeo = makeLatheProfile([
    [0, 0.56 * S], [L.rShaftBase, 0.56 * S], [0.029 * S, 0.96 * S],
    [0.022 * S, 1.42 * S], [0.015 * S, 1.88 * S], [0, 1.89 * S]
  ], lodSeg(12, 8));
  const stripeRibbonGeo = wrapRibbonOnSurface(
    (y, t) => (L.rShaftBase * (1 - t) + 0.0155 * S * t) + 0.0018 * S,
    0.64 * S, 1.80 * S,
    { turns: 5.5, samples: 44, thickness: 0.0045 * S, width: 0.034 * S, embed: 0.001 * S, profile: 'strap' }
  );
  const coronelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 1.84 * S], [0.021 * S, 1.84 * S], [0.024 * S, 1.88 * S],
    [0.018 * S, 1.91 * S], [0.028 * S, 1.96 * S], [0.020 * S, 1.99 * S], [0, 1.99 * S]
  ], lodSeg(10, 8)));
  const pennantGeo = makeSubdividedSheet(0.095 * S, 0.36 * S, 0.008 * S, {
    segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
    curveZ: 0.024 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
  });
  const pennantRingGeo = new THREE.TorusGeometry(0.021 * S, 0.005 * S, 6, 10);

  for (let i = 0; i < activeSlotIndices.length; i++) {
    const slotIdx = activeSlotIndices[i];
    const lx = allSlotXs[slotIdx];
    const lanceGroup = markNamedPart(makeGroup(`jousting_lance_${i + 1}`));
    lanceGroup.position.set(lx, L.lowerBarY + 0.048 * S, L.lowerBarZ);
    lanceGroup.rotation.set(-0.085, (rand() - 0.5) * 0.14, 0);
    animGroup.add(lanceGroup);

    const grip = makeMesh(`lance_grip_${i + 1}`, gripGeo, matLeather);
    lanceGroup.add(grip);

    const vamplate = makeMesh(`lance_vamplate_${i + 1}`, vamplateGeo, matSteel);
    lanceGroup.add(vamplate);

    const vRim = makeMesh(`lance_vamplate_rim_${i + 1}`, vamplateRimGeo, matBrass);
    vRim.rotation.x = Math.PI * 0.5;
    vRim.position.set(0, 0.392 * S, 0);
    lanceGroup.add(vRim);

    const shaft = makeMesh(`lance_shaft_${i + 1}`, shaftGeo, matWood);
    lanceGroup.add(shaft);

    const stripeMat = i % 2 === 0 ? matStripe : matCloth;
    const stripe = makeMesh(`lance_stripe_${i + 1}`, stripeRibbonGeo, stripeMat);
    lanceGroup.add(stripe);

    const coronel = makeMesh(`lance_coronel_${i + 1}`, coronelCollarGeo, matSteel);
    lanceGroup.add(coronel);

    const pRing = makeMesh(`lance_pennant_ring_${i + 1}`, pennantRingGeo, matBrass);
    pRing.rotation.x = Math.PI * 0.5;
    pRing.position.set(0, 1.78 * S, 0);
    lanceGroup.add(pRing);

    const pennant = makeMesh(`lance_pennant_${i + 1}`, pennantGeo, i % 2 === 0 ? matCloth : matStripe);
    pennant.position.set(0, 1.77 * S, 0.022 * S);
    pennant.rotation.set(0.14, (i - 1) * 0.22 + (rand() - 0.5) * 0.12, 0);
    lanceGroup.add(pennant);
  }
  gripGeo.dispose(); vamplateGeo.dispose(); vamplateRimGeo.dispose();
  shaftGeo.dispose(); stripeRibbonGeo.dispose(); coronelCollarGeo.dispose();
  pennantGeo.dispose(); pennantRingGeo.dispose();

  // ---- Hinged Iron Retaining Lock Bar (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const armSpanX = L.rackW * 0.37;
  const armReachZ = 0.195 * S;
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.056 * S, 8);
  const armBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, armReachZ, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`lock_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * armSpanX, 0, 0);
    lidOffset.add(knuckle);

    const arm = makeMesh(`lock_arm_${tag}`, armBarGeo, matIron);
    arm.position.set(sx * armSpanX, -0.012 * S, armReachZ * 0.5);
    lidOffset.add(arm);
  }
  knuckleGeo.dispose(); armBarGeo.dispose();

  const lockFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(armSpanX * 2 + 0.045 * S, 0.036 * S, 0.028 * S, 0.007 * S, 1, 2.8));
  const lockFrontBar = markNamedPart(makeMesh('lock_front_bar', lockFrontGeo, matIron));
  lockFrontBar.position.set(0, -0.022 * S, armReachZ);
  lidOffset.add(lockFrontBar);
  lockFrontGeo.dispose();

  const lockHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const lockHasp = markNamedPart(makeMesh('lock_center_hasp', lockHaspGeo, matBrass));
  lockHasp.position.set(0, -0.026 * S, armReachZ + 0.016 * S);
  lidOffset.add(lockHasp);
  lockHaspGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const lockGem = markNamedPart(makeMesh('lock_affordance_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, -0.026 * S, armReachZ + 0.032 * S);
  lidOffset.add(lockGem);
  lockGemGeo.dispose();

  // ---- Hero Asymmetry: Right-Side Hanging Vigil Lantern & Left-Side Tourney Buckler ----
  const sconcePts = [
    [L.postX + 0.02 * S, 1.24 * S, 0.03 * S],
    [L.postX + 0.13 * S, 1.30 * S, 0.04 * S],
    [L.postX + 0.20 * S, 1.26 * S, 0.04 * S],
    [L.postX + 0.20 * S, 1.20 * S, 0.04 * S]
  ];
  const sconceGeo = bakeConvexEdgeHighlight(makeTaperedTube(sconcePts, [0.014 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8));
  const sconceMesh = markNamedPart(makeMesh('rack_lantern_sconce', sconceGeo, matIron));
  animGroup.add(sconceMesh);
  sconceGeo.dispose();

  const lanternGroup = markNamedPart(makeGroup('rack_vigil_lantern'));
  lanternGroup.position.set(L.postX + 0.20 * S, 1.20 * S, 0.04 * S);
  animGroup.add(lanternGroup);

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S], [0.072 * S, -0.02 * S], [0.064 * S, 0.015 * S],
    [0.024 * S, 0.048 * S], [0.014 * S, 0.065 * S], [0, 0.072 * S]
  ], 6));
  const lanternCap = makeMesh('lantern_roof_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(0, -0.065 * S, 0);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.066 * S, 0.020 * S], [0.056 * S, 0.032 * S], [0, 0.032 * S]
  ], 6));
  const lanternBase = makeMesh('lantern_base_cup', lanternBaseGeo, matBrass);
  lanternBase.position.set(0, -0.245 * S, 0);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.044 * S, 0.135 * S, 6);
  const lanternGlass = makeMesh('lantern_glass_body', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(0, -0.148 * S, 0);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lanternFlame = makeMesh('lantern_flame_core', lanternFlameGeo, matGlow, false);
  lanternFlame.scale.set(0.85, 1.45, 0.85);
  lanternFlame.position.set(0, -0.155 * S, 0);
  lanternGroup.add(lanternFlame);
  lanternFlameGeo.dispose();

  // Left-side hanging tournament buckler for macro asymmetry
  const bucklerGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.142 * S, 0.016 * S], [0.115 * S, 0.028 * S],
    [0.042 * S, 0.038 * S], [0, 0.048 * S]
  ], lodSeg(14, 10));
  const bucklerMesh = markNamedPart(makeMesh('rack_side_buckler', bucklerGeo, matWood));
  bucklerMesh.rotation.z = Math.PI * 0.5;
  bucklerMesh.position.set(-L.postX - 0.058 * S, 0.88 * S, 0.02 * S);
  animGroup.add(bucklerMesh);
  bucklerGeo.dispose();

  const bucklerBossGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.038 * S, 10, 8));
  const bucklerBoss = makeMesh('rack_buckler_boss', bucklerBossGeo, matBrass);
  bucklerBoss.scale.set(0.55, 1.0, 1.0);
  bucklerBoss.position.set(-L.postX - 0.098 * S, 0.88 * S, 0.02 * S);
  animGroup.add(bucklerBoss);
  bucklerBossGeo.dispose();

  makeStrutBetween(
    'rack_buckler_peg',
    [-L.postX - 0.01 * S, 0.94 * S, 0.02 * S],
    [-L.postX - 0.072 * S, 0.94 * S, 0.02 * S],
    0.012 * S,
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // ---- Rivets on Crest Board ----
  for (const sx of [-1, 1]) {
    const rMesh = makeMesh(`crest_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rMesh.position.set(sx * (L.postX - 0.02 * S), L.crestY, L.crestZ + 0.026 * S);
    animGroup.add(rMesh);
  }
  rivetGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, trayFloorY + 0.02 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crestY + 0.13 * S, L.crestZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lance_rack_body',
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