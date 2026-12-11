// Asset: siege_spear_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Heavy timber A-frame siege weapon rack with notched iron cradles, butt trough,
// varied forged siege spears, side lantern, and optional skinned heraldic war banner.

export const meta = {
  id: 'siege_spear_rack',
  name: 'Siege Rack of Spears',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_rack', 'siege_armory', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'spear', 'weapon_rack', 'armory', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left front spear bay for melee polearm or pike attachment',
    slot_2: 'Center front spear bay for hero siege spear or halberd',
    slot_3: 'Right front spear bay for melee polearm or pike attachment',
    top_stack: 'Upper yoke crest mount for torches, banners, or small siege props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironclad_oak',
      options: ['ironclad_oak', 'crimson_vanguard', 'royal_gilded']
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
      min: 1.04,
      max: 1.72,
      step: 0.08
    },
    spearCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasWarBanner: {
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
      label: 'Ironclad Siege Rack',
      values: { colorway: 'ironclad_oak', accentColor: '', rackWidth: 1.36, spearCount: 5, hasWarBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Rack',
      values: { colorway: 'ironclad_oak', accentColor: '', rackWidth: 1.04, spearCount: 3, hasWarBanner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Pike Rack',
      values: { colorway: 'royal_gilded', accentColor: '', rackWidth: 1.72, spearCount: 7, hasWarBanner: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Vanguard',
      values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', rackWidth: 1.44, spearCount: 5, hasWarBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bannerless Armory',
      values: { colorway: 'crimson_vanguard', accentColor: '#00E5FF', rackWidth: 1.28, spearCount: 6, hasWarBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'iron_brazier_stand',
    'wooden_arrow_barrel',
    'medieval_shield_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeDiamondBlade, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironclad_oak', 'crimson_vanguard', 'royal_gilded'], 'ironclad_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.04, 1.72, 1.36);
  const spearCount = clampInt(options.spearCount, 3, 7, 5);
  const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, spearCount, hasWarBanner, nightMode, scale: scaleVal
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
    ironclad_oak: {
      wood: '#8E623B', darkWood: '#5D3C22', iron: '#3A414A', steel: '#B8C4D0',
      brass: '#D4A24C', cloth: '#B83642', leather: '#5A3A22', rope: '#C9AD7F', glow: '#FF9E2C'
    },
    crimson_vanguard: {
      wood: '#73482B', darkWood: '#4A2E1B', iron: '#323842', steel: '#C2CDD8',
      brass: '#C99542', cloth: '#C93B4B', leather: '#492E1C', rope: '#BFA378', glow: '#FF7A29'
    },
    royal_gilded: {
      wood: '#7D512E', darkWood: '#523219', iron: '#3D4552', steel: '#D0DCE8',
      brass: '#E2B44E', cloth: '#2F6FD6', leather: '#5E3B24', rope: '#D6BC8B', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironclad_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.78 * S;
  const rackH = 1.24 * S;
  const skidW = 0.11 * S;
  const skidH = 0.095 * S;
  const frameHalfW = rackW * 0.5 - skidW * 0.65;
  const beamHalfW = rackW * 0.5 + 0.05 * S;
  const legFootZ = rackD * 0.34;
  const legThick = 0.078 * S;
  const legStartY = skidH * 0.58;
  const legLen = Math.hypot(rackH - legStartY, legFootZ);
  const legTilt = Math.atan2(legFootZ, rackH - legStartY);

  const troughW = frameHalfW * 2 - skidW * 0.6;
  const troughH = 0.105 * S;
  const troughD = 0.22 * S;
  const troughZ = 0.20 * S;
  const troughFloorY = skidH * 0.55 + troughH * 0.44;

  const midBeamY = 0.62 * S;
  const midBeamZ = 0.12 * S;
  const yokeY = rackH - 0.055 * S;
  const yokeD = 0.088 * S;
  const yokeH = 0.088 * S;
  const yokeFrontZ = yokeD * 0.5 + 0.018 * S;

  const rShaft = 0.019 * S;
  const rGrip = 0.024 * S;
  const rRivet = 0.011 * S;
  const rPole = 0.022 * S;
  const rLantern = 0.078 * S;
  const rShield = 0.24 * S;

  const spearSpanHalf = Math.max(0.24 * S, frameHalfW - 0.15 * S);
  const spearLeanX = Math.atan2(troughZ - (yokeFrontZ + rShaft), yokeY - troughFloorY);
  const bannerPoleX = frameHalfW + skidW * 0.62;
  const bannerPoleZ = -0.06 * S;
  const bannerTopY = 2.18 * S;
  const flagW = 0.56 * S;
  const flagH = 0.42 * S;

  const L = strictLayout({
    S, rackW, rackD, rackH, skidW, skidH, frameHalfW, beamHalfW,
    legFootZ, legThick, legStartY, legLen, legTilt,
    troughW, troughH, troughD, troughZ, troughFloorY,
    midBeamY, midBeamZ, yokeY, yokeD, yokeH, yokeFrontZ,
    rShaft, rGrip, rRivet, rPole, rLantern, rShield,
    spearSpanHalf, spearLeanX,
    bannerPoleX, bannerPoleZ, bannerTopY, flagW, flagH
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_spear_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_spear_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01,
    side: THREE.DoubleSide, microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_siege_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmissive = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_spear_steel) matByName.mat_spear_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_spear_leather) matByName.mat_spear_leather.color.set(p.leather);
    if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(p.cloth);
    if (matByName.mat_siege_rope) matByName.mat_siege_rope.color.set(p.rope);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Primary Timber A-Frame Skids & Uprights
  const skidPts = [
    [-L.rackD * 0.50, 0.018 * S],
    [-L.rackD * 0.42, 0],
    [L.rackD * 0.42, 0],
    [L.rackD * 0.50, 0.018 * S],
    [L.rackD * 0.46, L.skidH],
    [-L.rackD * 0.46, L.skidH]
  ];
  const skidGeo = makeBeveledExtrude(skidPts, L.skidW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  const skidBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH + 0.014 * S, 0.068 * S, 0.010 * S, 2, smooth));
  const legGeo = makeRoundedBox(L.legThick, L.legLen + 0.025 * S, L.legThick * 1.08, 0.012 * S, 2, smooth);
  const apexCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick + 0.036 * S, 0.11 * S, 0.14 * S, 0.014 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.frameHalfW;

    const skid = markNamedPart(makeMesh(`rack_skid_${sideTag}`, skidGeo, matDarkWood));
    skid.position.set(fx, 0, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const band = makeMesh(`rack_skid_band_${sideTag}_${sz > 0 ? 'f' : 'b'}`, skidBandGeo, matIron);
      band.position.set(fx, L.skidH * 0.5 + 0.004 * S, sz * (L.rackD * 0.36));
      animGroup.add(band);

      const leg = markNamedPart(makeMesh(`rack_leg_${sideTag}_${sz > 0 ? 'f' : 'b'}`, legGeo, matWood));
      leg.position.set(fx, (L.legStartY + L.rackH) * 0.5, sz * L.legFootZ * 0.5);
      leg.rotation.x = sz * L.legTilt;
      animGroup.add(leg);

      const footBracket = makeMesh(`rack_leg_bracket_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      footBracket.position.set(fx + sx * (L.skidW * 0.5 + 0.008 * S), L.skidH * 0.55, sz * (L.rackD * 0.36));
      animGroup.add(footBracket);
    }

    const apexCap = markNamedPart(makeMesh(`rack_apex_cap_${sideTag}`, apexCapGeo, matIron));
    apexCap.position.set(fx, L.rackH - 0.015 * S, 0);
    animGroup.add(apexCap);

    const apexRivet = makeMesh(`rack_apex_rivet_${sideTag}`, rivetGeo, matBrass);
    apexRivet.position.set(fx + sx * (L.legThick * 0.5 + 0.018 * S), L.rackH - 0.015 * S, 0);
    animGroup.add(apexRivet);

    // Side cross-tie between front and rear A-frame legs
    const tieZ = L.legFootZ * (1 - (L.midBeamY - L.legStartY) / (L.rackH - L.legStartY));
    makeStrutBetween(
      `rack_side_tie_${sideTag}`,
      [fx, L.midBeamY, -tieZ],
      [fx, L.midBeamY, tieZ],
      0.026 * S,
      matDarkWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose();
  skidBandGeo.dispose();
  legGeo.dispose();
  apexCapGeo.dispose();

  // 2. Lower Butt Trough, Mid Rest Beam, Upper Notched Yoke & Rear X-Bracing
  const troughGeo = makeRecessedPanel(
    L.troughW, L.troughH, L.troughD, 0.032 * S, L.troughH * 0.58, 0.012 * S, { upAxis: '+y' }
  );
  const troughMesh = markNamedPart(makeMesh('rack_butt_trough', troughGeo, matDarkWood));
  troughMesh.position.set(0, L.skidH * 0.55 + L.troughH * 0.5, L.troughZ);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // Front iron strap + heraldic crest plaque on the trough
  const troughStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.troughH + 0.010 * S, L.troughD + 0.016 * S, 0.008 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`trough_strap_${sx > 0 ? 'l' : 'r'}`, troughStrapGeo, matIron);
    strap.position.set(sx * (L.troughW * 0.36), L.skidH * 0.55 + L.troughH * 0.5, L.troughZ);
    animGroup.add(strap);
  }
  troughStrapGeo.dispose();

  const plaquePts = [
    [-0.14 * S, 0.046 * S], [0.14 * S, 0.046 * S],
    [0.12 * S, -0.036 * S], [0, -0.056 * S], [-0.12 * S, -0.036 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const plaqueMesh = markNamedPart(makeMesh('rack_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.skidH * 0.55 + L.troughH * 0.52, L.troughZ + L.troughD * 0.5 + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3A281A',
      primaryColor: pal.brass,
      accentColor: pal.cloth,
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('rack_crest_decal', troughMesh, matCrestDecal, [0.22 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.018 * S,
    parent: animGroup
  });

  // Mid horizontal beam
  const midBeamGeo = makeRoundedBox(L.beamHalfW * 1.94, 0.068 * S, 0.064 * S, 0.011 * S, 2, smooth);
  const midBeam = markNamedPart(makeMesh('rack_mid_beam', midBeamGeo, matWood));
  midBeam.position.set(0, L.midBeamY, L.midBeamZ);
  animGroup.add(midBeam);
  midBeamGeo.dispose();

  // Upper yoke beam + iron end caps
  const yokeGeo = makeRoundedBox(L.beamHalfW * 2.0, L.yokeH, L.yokeD, 0.013 * S, 2, smooth);
  const yokeMesh = markNamedPart(makeMesh('rack_top_beam', yokeGeo, matWood));
  yokeMesh.position.set(0, L.yokeY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.yokeH + 0.014 * S, L.yokeD + 0.016 * S, 0.010 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`yoke_end_cap_${sx > 0 ? 'l' : 'r'}`, yokeCapGeo, matBrass);
    cap.position.set(sx * (L.beamHalfW - 0.018 * S), L.yokeY, 0);
    animGroup.add(cap);
  }
  yokeCapGeo.dispose();

  // Rear X-bracing (stepped in Z to eliminate coplanar Z-fighting)
  const rearBotZ = -L.legFootZ * 0.86;
  const rearTopZ = -L.legFootZ * 0.16;
  makeStrutBetween(
    'rack_rear_brace_1',
    [-L.frameHalfW, L.skidH + 0.06 * S, rearBotZ],
    [L.frameHalfW, L.rackH - 0.18 * S, rearTopZ],
    0.025 * S,
    matDarkWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rack_rear_brace_2',
    [L.frameHalfW, L.skidH + 0.06 * S, rearBotZ - 0.026 * S],
    [-L.frameHalfW, L.rackH - 0.18 * S, rearTopZ - 0.026 * S],
    0.025 * S,
    matDarkWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  const rearHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.052 * S, 0.012 * S, 2, smooth));
  const rearHub = markNamedPart(makeMesh('rack_rear_x_hub', rearHubGeo, matIron));
  rearHub.position.set(0, (L.skidH + L.rackH) * 0.48, (rearBotZ + rearTopZ) * 0.5 - 0.013 * S);
  rearHub.rotation.z = Math.PI * 0.25;
  animGroup.add(rearHub);
  rearHubGeo.dispose();

  // 3. Secondary Massing — Row of Forged Siege Spears + Iron Cradle Forks
  const buttGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0.028 * S],
    [L.rShaft * 1.12, 0.11 * S],
    [L.rShaft * 1.24, 0.13 * S],
    [L.rShaft * 1.05, 0.145 * S],
    [0, 0.145 * S]
  ], 10);

  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 1.08, 0.015 * S],
    [L.rGrip, 0.06 * S],
    [L.rGrip * 1.06, 0.12 * S],
    [L.rGrip, 0.18 * S],
    [L.rGrip * 1.08, 0.225 * S],
    [0, 0.24 * S]
  ], 10);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.38, 0.018 * S],
    [L.rShaft * 1.22, 0.055 * S],
    [L.rShaft * 1.46, 0.092 * S],
    [L.rShaft * 1.15, 0.135 * S],
    [0, 0.14 * S]
  ], 10);

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, smooth));
  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.025 * S],
    [0.026 * S, 0.095 * S],
    [0.018 * S, 0.125 * S],
    [0, 0.13 * S]
  ], 10);

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.038 * S, 0.036 * S, 0.008 * S, 1, smooth));
  const cradleProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.034 * S, 0.052 * S, 0.006 * S, 1, smooth));

  const midIdx = (spearCount - 1) * 0.5;

  for (let i = 0; i < spearCount; i++) {
    const t = spearCount > 1 ? i / (spearCount - 1) : 0.5;
    const sxPos = -L.spearSpanHalf + t * (L.spearSpanHalf * 2);
    const isHeroCenter = Math.abs(i - midIdx) < 0.6;
    const heightBoost = (1 - Math.abs(t - 0.5) * 1.4) * 0.18 * S;
    const shaftLen = 1.62 * S + heightBoost;

    // Iron U-cradle mounted on front of top yoke beam
    const cradleBase = makeMesh(`spear_cradle_${i + 1}`, cradleBaseGeo, matIron);
    cradleBase.position.set(sxPos, L.yokeY, L.yokeD * 0.5 + 0.008 * S);
    animGroup.add(cradleBase);

    for (const ps of [-1, 1]) {
      const prong = makeMesh(`spear_cradle_prong_${i + 1}_${ps > 0 ? 'l' : 'r'}`, cradleProngGeo, matIron);
      prong.position.set(sxPos + ps * 0.026 * S, L.yokeY, L.yokeD * 0.5 + 0.034 * S);
      animGroup.add(prong);
    }

    const spearGrp = makeGroup(`spear_${i + 1}_grp`);
    spearGrp.position.set(sxPos, L.troughFloorY - 0.006 * S, L.troughZ);
    spearGrp.rotation.set(
      -L.spearLeanX + (rand() - 0.5) * 0.018,
      (rand() - 0.5) * 0.14,
      (rand() - 0.5) * 0.022
    );
    animGroup.add(spearGrp);

    const butt = makeMesh(`spear_butt_${i + 1}`, buttGeo, matIron);
    spearGrp.add(butt);

    const shaftGeo = makeLatheProfile([
      [0, 0.135 * S],
      [L.rShaft * 0.96, 0.14 * S],
      [L.rShaft * 1.04, shaftLen * 0.52],
      [L.rShaft * 0.94, shaftLen],
      [0, shaftLen + 0.006 * S]
    ], 10);
    const shaft = markNamedPart(makeMesh(`spear_shaft_${i + 1}`, shaftGeo, matWood));
    spearGrp.add(shaft);
    shaftGeo.dispose();

    const grip = makeMesh(`spear_grip_${i + 1}`, gripGeo, matLeather);
    grip.position.set(0, shaftLen * 0.44, 0);
    spearGrp.add(grip);

    const collar = makeMesh(`spear_collar_${i + 1}`, collarGeo, isHeroCenter ? matBrass : matIron);
    collar.position.set(0, shaftLen - 0.03 * S, 0);
    spearGrp.add(collar);

    const lugs = makeMesh(`spear_lugs_${i + 1}`, lugGeo, isHeroCenter ? matBrass : matIron);
    lugs.position.set(0, shaftLen + 0.075 * S, 0);
    spearGrp.add(lugs);

    const bladeLen = (isHeroCenter ? 0.42 : 0.34) * S;
    const bladeW = (isHeroCenter ? 0.072 : 0.056) * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.028 * S, bladeW, 0.018 * S, 0.32));
    const blade = markNamedPart(makeMesh(`spear_blade_${i + 1}`, bladeGeo, matSteel));
    blade.position.set(0, shaftLen + 0.088 * S, 0);
    spearGrp.add(blade);
    bladeGeo.dispose();

    if (isHeroCenter || i === 0 || i === spearCount - 1) {
      const tassel = makeMesh(`spear_tassel_${i + 1}`, tasselGeo, matCloth);
      tassel.position.set(0, shaftLen - 0.13 * S, 0);
      spearGrp.add(tassel);
    }
  }
  buttGeo.dispose();
  gripGeo.dispose();
  collarGeo.dispose();
  lugGeo.dispose();
  tasselGeo.dispose();
  cradleBaseGeo.dispose();
  cradleProngGeo.dispose();

  // 4. Asymmetric Hero Accent A (Right Side -X): Wrought-Iron Siege Lantern
  const lanternBracketPts = [
    [-L.frameHalfW, L.rackH - 0.04 * S, 0],
    [-L.frameHalfW - 0.11 * S, L.rackH + 0.06 * S, 0.02 * S],
    [-L.frameHalfW - 0.22 * S, L.rackH + 0.08 * S, 0.03 * S],
    [-L.frameHalfW - 0.26 * S, L.rackH + 0.01 * S, 0.03 * S]
  ];
  const bracketGeo = makeTaperedTube(lanternBracketPts, [0.016 * S, 0.013 * S, 0.012 * S, 0.010 * S], 12, 8);
  const lanternBracket = markNamedPart(makeMesh('lantern_scroll_arm', bracketGeo, matIron));
  animGroup.add(lanternBracket);
  bracketGeo.dispose();

  const lanternX = -L.frameHalfW - 0.26 * S;
  const lanternZ = 0.03 * S;
  const lanternTopY = L.rackH - 0.055 * S;

  makeStrutBetween(
    'lantern_chain_link',
    [lanternX, L.rackH + 0.018 * S, lanternZ],
    [lanternX, lanternTopY, lanternZ],
    0.008 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 1.15, 0.012 * S],
    [L.rLantern * 0.72, 0.062 * S],
    [L.rLantern * 0.25, 0.088 * S],
    [0, 0.095 * S]
  ], 8);
  const lanternCap = markNamedPart(makeMesh('siege_lantern_cap', lanternCapGeo, matIron));
  lanternCap.position.set(lanternX, lanternTopY - 0.088 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.68, 0.005 * S],
    [L.rLantern * 0.82, 0.135 * S],
    [0, 0.14 * S]
  ], 8);
  const lanternGlass = makeMesh('siege_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.225 * S, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const lanternCore = markNamedPart(makeMesh('beacon_core', lanternCoreGeo, matEmissive, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.155 * S, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.45, 0.012 * S],
    [L.rLantern * 0.92, 0.042 * S],
    [0, 0.046 * S]
  ], 8);
  const lanternBase = makeMesh('siege_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternTopY - 0.268 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // 5. Asymmetric Hero Accent B (Left Side +X, Structural Knob): War Banner & Buckler
  if (hasWarBanner) {
    const poleGeo = makeLatheProfile([
      [0, 0],
      [L.rPole * 1.15, 0.04 * S],
      [L.rPole, L.bannerTopY - L.skidH * 0.7],
      [0, L.bannerTopY - L.skidH * 0.65]
    ], 10);
    const bannerPole = markNamedPart(makeMesh('war_banner_pole', poleGeo, matDarkWood));
    bannerPole.position.set(L.bannerPoleX, L.skidH * 0.65, L.bannerPoleZ);
    animGroup.add(bannerPole);
    poleGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.18 * S, 0.022 * S, 0.042 * S, 0.016 * S, 0.35));
    const finial = makeMesh('war_banner_finial', finialGeo, matBrass);
    finial.position.set(L.bannerPoleX, L.bannerTopY - 0.015 * S, L.bannerPoleZ);
    animGroup.add(finial);
    finialGeo.dispose();

    // Twin iron mounting brackets binding pole to left A-frame
    for (const [bIdx, by] of [[1, L.midBeamY], [2, L.rackH - 0.04 * S]]) {
      makeStrutBetween(
        `banner_pole_clamp_${bIdx}`,
        [L.frameHalfW, by, L.bannerPoleZ],
        [L.bannerPoleX, by, L.bannerPoleZ],
        0.018 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Skinned waving heraldic pennant (flag_1..3_bone per static_diorama contract)
    const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.010 * S, {
      segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
      curveZ: 0.042 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: true
    });
    flagGeo.translate(L.flagW * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('siege_war_banner', flagGeo, matCloth, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', invert: false, pinRoot: true,
      parent: animGroup, ignoreGroundAlign: true, shadow: true
    });
    flagRig.group.position.set(L.bannerPoleX + L.rPole * 0.55, L.bannerTopY - 0.08 * S - L.flagH * 0.5, L.bannerPoleZ);
    flagRig.mesh.receiveShadow = false;
    flagGeo.dispose();

    // Round iron-bossed buckler hooked onto the right rear skid/frame
    const shieldGeo = makeLatheProfile([
      [0, 0],
      [L.rShield, 0.008 * S],
      [L.rShield * 0.96, 0.036 * S],
      [L.rShield * 0.34, 0.046 * S],
      [L.rShield * 0.24, 0.088 * S],
      [0, 0.095 * S]
    ], 16);
    const buckler = markNamedPart(makeMesh('siege_side_buckler', shieldGeo, matWood));
    buckler.position.set(L.frameHalfW + L.skidW * 0.56, L.skidH + L.rShield * 0.98, -0.14 * S);
    buckler.rotation.set(0.08, 0.14, -Math.PI * 0.5);
    animGroup.add(buckler);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.96, 0.018 * S, 8, 18);
    const shieldRim = makeMesh('siege_buckler_rim', shieldRimGeo, matIron);
    shieldRim.position.set(L.frameHalfW + L.skidW * 0.58, L.skidH + L.rShield * 0.98, -0.14 * S);
    shieldRim.rotation.set(0.08, Math.PI * 0.5 + 0.14, 0);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();
  }

  // 6. Tertiary Ground & Top-Down Detail: Coiled Siege Rope on Rear Left Skid
  const ropePts = [];
  for (let k = 0; k < 16; k++) {
    const ang = (k / 16) * Math.PI * 2;
    ropePts.push([Math.cos(ang) * 0.095 * S, 0, Math.sin(ang) * 0.095 * S]);
  }
  const ropeRingGeo = makeTaperedTube(ropePts, 0.019 * S, 16, 7, { closed: true });
  for (let tier = 0; tier < 2; tier++) {
    const coil = makeMesh(`siege_rope_coil_${tier + 1}`, ropeRingGeo, matRope);
    coil.position.set(-L.frameHalfW + 0.01 * S, L.skidH + 0.016 * S + tier * 0.032 * S, -0.22 * S);
    coil.rotation.y = tier * 0.4;
    animGroup.add(coil);
  }
  ropeRingGeo.dispose();
  rivetGeo.dispose();

  // 7. Standard Sockets & Colliders
  const slotXs = [-L.spearSpanHalf * 0.72, 0, L.spearSpanHalf * 0.72];
  for (let sIdx = 0; sIdx < 3; sIdx++) {
    addSocket(`slot_${sIdx + 1}`, animGroup, [slotXs[sIdx], L.yokeY, L.yokeFrontZ + 0.03 * S], [-L.spearLeanX, 0, 0], {
      accepts: ['weapon_melee']
    });
  }
  addSocket('top_stack', animGroup, [0, L.yokeY + L.yokeH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_siege_spear_rack',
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