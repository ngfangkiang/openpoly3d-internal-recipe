// Asset: tanner_scraping_beam | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional angled convex wooden leatherworking beaming horse with splayed A-frame legs,
// draped hide, curved two-handled fleshing knife, brass workshop lantern, and tannin soaking tub.

export const meta = {
  id: 'tanner_scraping_beam',
  name: 'Tanner Scraping Beam',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'customizable_colorway', 'night_light_source'],
  sceneTags: ['tanner', 'leatherworking', 'crafting', 'medieval', 'artisan', 'wood', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper convex working face of the scraping beam for hides, tools, or craft props',
    slot_1: 'Crossbar tool hook for hanging leatherworking knives, mallets, or pouches',
    slot_2: 'Side workshop floor station next to the beam for buckets, hides, or resource bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_tannery',
      options: ['oak_tannery', 'nordic_birch', 'smoked_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.12,
      step: 0.04
    },
    hasDrapedHide: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSoakingTub: {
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
      label: 'Oak Tannery Station',
      values: {
        colorway: 'oak_tannery',
        accentColor: '',
        beamHeight: 0.94,
        hasDrapedHide: true,
        hasSoakingTub: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Beam',
      values: {
        colorway: 'nordic_birch',
        accentColor: '',
        beamHeight: 0.78,
        hasDrapedHide: false,
        hasSoakingTub: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Master Guild Tannery',
      values: {
        colorway: 'smoked_guild',
        accentColor: '',
        beamHeight: 1.12,
        hasDrapedHide: true,
        hasSoakingTub: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Tannery',
      values: {
        colorway: 'smoked_guild',
        accentColor: '#FF9E2C',
        beamHeight: 0.96,
        hasDrapedHide: true,
        hasSoakingTub: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Nordic Birch Hide Horse',
      values: {
        colorway: 'nordic_birch',
        accentColor: '#E6B84C',
        beamHeight: 0.86,
        hasDrapedHide: true,
        hasSoakingTub: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'leather_drying_rack',
    'tanner_soaking_vat',
    'artisan_cobbler_bench',
    'rolled_hide_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, rand, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_tannery', 'nordic_birch', 'smoked_guild'], 'oak_tannery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamHeight = clamp(options.beamHeight, 0.78, 1.12, 0.94);
  const hasDrapedHide = options.hasDrapedHide !== undefined ? Boolean(options.hasDrapedHide) : true;
  const hasSoakingTub = options.hasSoakingTub !== undefined ? Boolean(options.hasSoakingTub) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamHeight, hasDrapedHide, hasSoakingTub, nightMode, scale: scaleVal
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
    oak_tannery: {
      beamWood: '#9C6B3F',
      darkWood: '#6E4726',
      hide: '#8C5832',
      scraped: '#D8B384',
      iron: '#3A414A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      tannin: '#4B2A14',
      glow: '#FF9E2C'
    },
    nordic_birch: {
      beamWood: '#C29B6C',
      darkWood: '#8A633C',
      hide: '#A67246',
      scraped: '#EAD2B0',
      iron: '#454D57',
      steel: '#C4D0DC',
      brass: '#DFB25C',
      tannin: '#5A361C',
      glow: '#FFB347'
    },
    smoked_guild: {
      beamWood: '#764E2E',
      darkWood: '#4C311C',
      hide: '#6E3F24',
      scraped: '#C79B6B',
      iron: '#313740',
      steel: '#AEB9C6',
      brass: '#C9963E',
      tannin: '#381E0E',
      glow: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_tannery;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamPitch = 0.61;
  const cosP = Math.cos(beamPitch);
  const sinP = Math.sin(beamPitch);
  const skidH = 0.068 * S;
  const skidW = 0.44 * S;
  const skidD = 0.18 * S;
  const beamW = 0.30 * S;
  const beamBotY = -0.052 * S;
  const beamTopY = 0.072 * S;
  const topY = beamHeight * S;
  const yLow = skidH * 0.72;
  const yHigh = topY - beamTopY;
  const beamLen = (yHigh - yLow) / sinP;
  const yMid = (yLow + yHigh) * 0.5;
  const zFront = 0.5 * beamLen * cosP;
  const zRear = -0.5 * beamLen * cosP;

  const legAttachZLocal = -0.34 * beamLen;
  const legTopY = yMid + (beamBotY + 0.006 * S) * cosP - legAttachZLocal * sinP;
  const legTopZ = (beamBotY + 0.006 * S) * sinP + legAttachZLocal * cosP;
  const legTopHalfX = 0.105 * S;
  const legFootX = 0.34 * S;
  const legFootZ = legTopZ - 0.14 * S;
  const footPadH = 0.048 * S;
  const barFrac = 0.42;
  const barX = legTopHalfX + (legFootX - legTopHalfX) * (1 - barFrac);
  const barY = footPadH * 0.6 + (legTopY - footPadH * 0.6) * barFrac;
  const barZ = legFootZ + (legTopZ - legFootZ) * barFrac;

  const rTubBot = 0.195 * S;
  const rTubTop = 0.235 * S;
  const tubH = 0.34 * S;
  const tubX = legFootX + rTubTop + 0.14 * S;
  const tubZ = legTopZ + 0.22 * S;
  const rLantern = 0.064 * S;

  const L = strictLayout({
    S, beamPitch, cosP, sinP,
    skidH, skidW, skidD,
    beamW, beamBotY, beamTopY, topY, yLow, yHigh, beamLen, yMid, zFront, zRear,
    legAttachZLocal, legTopY, legTopZ, legTopHalfX, legFootX, legFootZ, footPadH,
    barX, barY, barZ,
    rTubBot, rTubTop, tubH, tubX, tubZ, rLantern
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const matBeamWood = makeMat('mat_beam_wood', 'wood_natural', {
    color: pal.beamWood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matHide = makeMat('mat_hide_leather', 'cloth_accent', {
    color: pal.hide, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matScraped = makeMat('mat_hide_scraped', 'cloth_accent', {
    color: pal.scraped, roughness: 0.54, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTannin = makeMat('mat_tannin_liquid', 'primary_surface', {
    color: pal.tannin, roughness: 0.10, metalness: 0.14
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFECC8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_tannery;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.beamWood);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_hide_leather) matByName.mat_hide_leather.color.set(p.hide);
    if (matByName.mat_hide_scraped) matByName.mat_hide_scraped.color.set(p.scraped);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_tannin_liquid) matByName.mat_tannin_liquid.color.set(p.tannin);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  const frameGroup = makeGroup('tanner_frame_group');
  animGroup.add(frameGroup);

  const beamGroup = makeGroup('scraping_beam_group');
  beamGroup.position.set(0, L.yMid, 0);
  beamGroup.rotation.x = L.beamPitch;
  frameGroup.add(beamGroup);

  const halfW = L.beamW * 0.5;
  const beamProfile = [
    [-halfW * 0.88, L.beamBotY],
    [halfW * 0.88, L.beamBotY],
    [halfW, L.beamBotY + 0.022 * S],
    [halfW, 0.008 * S],
    [halfW * 0.82, 0.048 * S],
    [halfW * 0.44, L.beamTopY * 0.92],
    [0, L.beamTopY],
    [-halfW * 0.44, L.beamTopY * 0.92],
    [-halfW * 0.82, 0.048 * S],
    [-halfW, 0.008 * S],
    [-halfW, L.beamBotY + 0.022 * S]
  ];

  const beamPath = [
    [0, 0, -L.beamLen * 0.5],
    [0, 0, -L.beamLen * 0.15],
    [0, 0, L.beamLen * 0.20],
    [0, 0, L.beamLen * 0.5]
  ];
  const beamStations = [
    { t: 0.0, profile: beamProfile, scaleX: 0.92, scaleY: 0.98 },
    { t: 0.35, profile: beamProfile, scaleX: 0.98, scaleY: 1.02 },
    { t: 0.72, profile: beamProfile, scaleX: 1.03, scaleY: 1.01 },
    { t: 1.0, profile: beamProfile, scaleX: 1.06, scaleY: 0.96 }
  ];
  const beamGeo = makeLoftSurface(beamPath, beamStations, {
    tubularSeg: lodSeg(14, 8),
    radialSeg: 11,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: false
  });
  const beamMesh = markNamedPart(makeMesh('scraping_beam', beamGeo, matBeamWood));
  beamGroup.add(beamMesh);
  beamGeo.dispose();

  const capBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.96, 0.032 * S, 0.042 * S, 0.008 * S, 1, smooth));
  const rearCap = makeMesh('beam_rear_iron_cap', capBandGeo, matIron);
  rearCap.position.set(0, L.beamTopY * 0.35, -L.beamLen * 0.5 + 0.032 * S);
  beamGroup.add(rearCap);
  capBandGeo.dispose();

  const bolsterGeo = makeRoundedBox(L.beamW + 0.05 * S, 0.088 * S, 0.16 * S, 0.016 * S, 2, smooth);
  const bolsterMesh = markNamedPart(makeMesh('beam_leg_bolster', bolsterGeo, matDarkWood));
  bolsterMesh.position.set(0, L.beamBotY - 0.022 * S, L.legAttachZLocal);
  beamGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, smooth);
  const skidMesh = markNamedPart(makeMesh('beam_front_skid', skidGeo, matDarkWood));
  skidMesh.position.set(0, L.skidH * 0.5, L.zFront - 0.02 * S);
  frameGroup.add(skidMesh);
  skidGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_tanner_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E17';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9963E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EAD2B0';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TANNERY GUILD', w * 0.5, h * 0.40, w - 32);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('NO. IV BEAM', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.08 });
  mountSurfaceDecal('skid_guild_brand', skidMesh, matBrandDecal, [0.22 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.skidH + 0.018 * S, L.skidD + 0.016 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`skid_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sx * (L.beamW * 0.5 + 0.018 * S), L.skidH * 0.52, L.zFront - 0.02 * S);
    frameGroup.add(strap);

    const rivetF = makeMesh(`skid_rivet_f_${tag}`, rivetGeo, matBrass);
    rivetF.position.set(sx * (L.beamW * 0.5 + 0.018 * S), L.skidH * 0.62, L.zFront - 0.02 * S + L.skidD * 0.5 + 0.008 * S);
    frameGroup.add(rivetF);

    const rivetT = makeMesh(`skid_rivet_t_${tag}`, rivetGeo, matBrass);
    rivetT.position.set(sx * (L.beamW * 0.5 + 0.018 * S), L.skidH + 0.012 * S, L.zFront - 0.02 * S);
    frameGroup.add(rivetT);
  }
  strapGeo.dispose();

  const footPadGeo = makeRoundedBox(0.115 * S, L.footPadH, 0.135 * S, 0.014 * S, 2, smooth);
  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.042 * S, 0.005 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const legMesh = markNamedPart(makeStrutBetween(
      `tanner_leg_${tag}`,
      [sx * L.legTopHalfX, L.legTopY + 0.02 * S, L.legTopZ],
      [sx * L.legFootX, L.footPadH * 0.55, L.legFootZ],
      [0.036 * S, 0.044 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: lodSeg(10, 8), parent: frameGroup }
    ));
    legMesh.castShadow = true;

    const pad = makeMesh(`tanner_foot_pad_${tag}`, footPadGeo, matIron);
    pad.position.set(sx * L.legFootX, L.footPadH * 0.5, L.legFootZ);
    frameGroup.add(pad);

    const peg = makeMesh(`crossbar_peg_${tag}`, pegGeo, matBeamWood);
    peg.position.set(sx * (L.barX + 0.036 * S), L.barY, L.barZ);
    frameGroup.add(peg);
  }
  footPadGeo.dispose();
  pegGeo.dispose();

  markNamedPart(makeStrutBetween(
    'leg_crossbar',
    [-L.barX - 0.048 * S, L.barY, L.barZ],
    [L.barX + 0.048 * S, L.barY, L.barZ],
    [0.028 * S, 0.028 * S],
    matDarkWood,
    { embed: 0.01 * S, radialSeg: lodSeg(10, 8), parent: frameGroup }
  ));

  markNamedPart(makeStrutBetween(
    'center_tie_brace',
    [0, L.barY, L.barZ],
    [0, L.skidH * 0.55, L.zFront - 0.02 * S],
    [0.024 * S, 0.028 * S],
    matDarkWood,
    { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: frameGroup }
  ));

  const hookGeo = makeTaperedTube(
    [[0, 0.02 * S, 0], [0, -0.025 * S, 0.018 * S], [0, -0.048 * S, 0.045 * S], [0, -0.022 * S, 0.062 * S]],
    [0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S],
    lodSeg(10, 6),
    6
  );
  const hookMesh = markNamedPart(makeMesh('crossbar_tool_hook', hookGeo, matIron));
  hookMesh.position.set(L.barX * 0.42, L.barY - 0.01 * S, L.barZ + 0.018 * S);
  frameGroup.add(hookMesh);
  hookGeo.dispose();

  if (hasDrapedHide) {
    const makeHideSlice = (halfSpan, drapeDrop, wave) => {
      const t = 0.011 * S;
      const topC = L.beamTopY + 0.010 * S;
      const hw = halfSpan;
      const outer = [
        [-hw - 0.016 * S, drapeDrop + wave],
        [-hw - 0.014 * S, 0.012 * S],
        [-hw * 0.80, 0.056 * S],
        [-hw * 0.42, topC * 0.96],
        [0, topC + t],
        [hw * 0.42, topC * 0.96],
        [hw * 0.80, 0.056 * S],
        [hw + 0.014 * S, 0.012 * S],
        [hw + 0.016 * S, drapeDrop - wave]
      ];
      const inner = [
        [hw + 0.005 * S, drapeDrop - wave + 0.004 * S],
        [hw + 0.004 * S, 0.010 * S],
        [hw * 0.78, 0.046 * S],
        [hw * 0.40, topC * 0.86],
        [0, topC],
        [-hw * 0.40, topC * 0.86],
        [-hw * 0.78, 0.046 * S],
        [-hw - 0.004 * S, 0.010 * S],
        [-hw - 0.005 * S, drapeDrop + wave + 0.004 * S]
      ];
      return [...outer, ...inner];
    };

    const hidePath = [
      [0, 0, -L.beamLen * 0.30],
      [0, 0, -L.beamLen * 0.16],
      [0, 0, L.beamLen * 0.02],
      [0, 0, L.beamLen * 0.16],
      [0, 0, L.beamLen * 0.27]
    ];
    const hideStations = [
      { t: 0.0, profile: makeHideSlice(halfW * 0.94, -0.055 * S, 0.006 * S), scaleX: 1, scaleY: 1 },
      { t: 0.26, profile: makeHideSlice(halfW * 1.04, -0.115 * S, -0.008 * S), scaleX: 1, scaleY: 1 },
      { t: 0.56, profile: makeHideSlice(halfW * 1.00, -0.092 * S, 0.007 * S), scaleX: 1, scaleY: 1 },
      { t: 0.80, profile: makeHideSlice(halfW * 1.06, -0.125 * S, -0.006 * S), scaleX: 1, scaleY: 1 },
      { t: 1.0, profile: makeHideSlice(halfW * 0.96, -0.068 * S, 0.005 * S), scaleX: 1, scaleY: 1 }
    ];
    const hideGeo = makeLoftSurface(hidePath, hideStations, {
      tubularSeg: lodSeg(14, 10),
      radialSeg: 18,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: false
    });
    const hideMesh = markNamedPart(makeMesh('draped_animal_hide', hideGeo, matHide));
    beamGroup.add(hideMesh);
    hideGeo.dispose();

    const scrapedPath = [
      [0, 0, -L.beamLen * 0.16],
      [0, 0, L.beamLen * 0.02],
      [0, 0, L.beamLen * 0.16]
    ];
    const scrapedProfile = [
      [-halfW * 0.58, L.beamTopY * 0.88 + 0.012 * S],
      [-halfW * 0.28, L.beamTopY + 0.021 * S],
      [0, L.beamTopY + 0.026 * S],
      [halfW * 0.28, L.beamTopY + 0.021 * S],
      [halfW * 0.58, L.beamTopY * 0.88 + 0.012 * S],
      [halfW * 0.54, L.beamTopY * 0.82 + 0.010 * S],
      [0, L.beamTopY + 0.018 * S],
      [-halfW * 0.54, L.beamTopY * 0.82 + 0.010 * S]
    ];
    const scrapedGeo = makeLoftSurface(scrapedPath, [
      { t: 0, profile: scrapedProfile, scaleX: 0.88, scaleY: 1.0 },
      { t: 0.5, profile: scrapedProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 1, profile: scrapedProfile, scaleX: 0.85, scaleY: 1.0 }
    ], {
      tubularSeg: lodSeg(8, 6),
      radialSeg: 8,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0]
    });
    const scrapedMesh = makeMesh('hide_scraped_zone', scrapedGeo, matScraped);
    beamGroup.add(scrapedMesh);
    scrapedGeo.dispose();

    const flapGeo = makeBeveledExtrude(
      [[-0.036 * S, 0.032 * S], [0.036 * S, 0.026 * S], [0.044 * S, -0.024 * S], [0.010 * S, -0.048 * S], [-0.038 * S, -0.032 * S]],
      0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    );
    const flapOffsets = [
      ['l_rear', 1, -L.beamLen * 0.16, -0.118 * S],
      ['r_rear', -1, -L.beamLen * 0.16, -0.118 * S],
      ['l_front', 1, L.beamLen * 0.16, -0.128 * S],
      ['r_front', -1, L.beamLen * 0.16, -0.128 * S]
    ];
    for (const [fTag, sx, fz, fy] of flapOffsets) {
      const flap = makeMesh(`hide_pelt_flap_${fTag}`, flapGeo, matHide);
      flap.position.set(sx * (halfW + 0.014 * S), fy, fz);
      flap.rotation.z = sx * (0.08 + (rand() - 0.5) * 0.06);
      beamGroup.add(flap);
    }
    flapGeo.dispose();

    const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.92, 0.022 * S, 0.034 * S, 0.006 * S, 1, 3.0));
    const clampBar = markNamedPart(makeMesh('hide_clamp_bar', clampBarGeo, matIron));
    clampBar.position.set(0, L.beamTopY + 0.022 * S, -L.beamLen * 0.30);
    beamGroup.add(clampBar);
    clampBarGeo.dispose();

    for (const sx of [-1, 1]) {
      const clampRivet = makeMesh(`hide_clamp_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      clampRivet.position.set(sx * L.beamW * 0.32, L.beamTopY + 0.034 * S, -L.beamLen * 0.30);
      beamGroup.add(clampRivet);
    }
  }
  rivetGeo.dispose();

  const knifeGroup = markNamedPart(makeGroup('fleshing_knife_group'));
  knifeGroup.position.set(0, L.beamTopY + (hasDrapedHide ? 0.038 * S : 0.018 * S), L.beamLen * 0.03);
  knifeGroup.rotation.y = 0.07;
  beamGroup.add(knifeGroup);

  const bladePts = [
    [-0.175 * S, -0.022 * S, 0.008 * S],
    [-0.105 * S, 0.004 * S, 0.002 * S],
    [0, 0.014 * S, 0],
    [0.105 * S, 0.004 * S, 0.002 * S],
    [0.175 * S, -0.022 * S, 0.008 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    bladePts,
    [0.018 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.018 * S],
    lodSeg(14, 10),
    8,
    { profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0] }
  ));
  const bladeMesh = markNamedPart(makeMesh('fleshing_knife_blade', bladeGeo, matSteel));
  knifeGroup.add(bladeMesh);
  bladeGeo.dispose();

  const handleProfile = [
    [0, 0],
    [0.014 * S, 0],
    [0.016 * S, 0.018 * S],
    [0.019 * S, 0.052 * S],
    [0.017 * S, 0.092 * S],
    [0.012 * S, 0.112 * S],
    [0, 0.116 * S]
  ];
  const handleGeo = makeLatheProfile(handleProfile, lodSeg(12, 8));
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.017 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(10, 8)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ferrule = makeMesh(`knife_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.position.set(sx * 0.172 * S, -0.022 * S, 0.008 * S);
    ferrule.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knifeGroup.add(ferrule);

    const handle = makeMesh(`knife_handle_${tag}`, handleGeo, matDarkWood);
    handle.position.set(sx * 0.190 * S, -0.022 * S, 0.008 * S);
    handle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knifeGroup.add(handle);
  }
  handleGeo.dispose();
  ferruleGeo.dispose();

  const lanternAnchorX = -L.legTopHalfX - 0.02 * S;
  const lanternAnchorY = L.legTopY + 0.01 * S;
  const lanternAnchorZ = L.legTopZ;
  const lanternHangX = -L.legFootX - 0.04 * S;
  const lanternHangY = L.legTopY + 0.22 * S;
  const lanternHangZ = L.legTopZ + 0.04 * S;

  const bracketGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [lanternAnchorX, lanternAnchorY, lanternAnchorZ],
      [lanternAnchorX - 0.11 * S, lanternAnchorY + 0.14 * S, lanternAnchorZ + 0.02 * S],
      [lanternHangX + 0.06 * S, lanternHangY + 0.04 * S, lanternHangZ],
      [lanternHangX, lanternHangY, lanternHangZ]
    ],
    [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S],
    lodSeg(12, 8),
    8
  ));
  const bracketMesh = markNamedPart(makeMesh('lantern_iron_bracket', bracketGeo, matIron));
  frameGroup.add(bracketMesh);
  bracketGeo.dispose();

  const lanternGroup = markNamedPart(makeGroup('workshop_lantern_group'));
  lanternGroup.position.set(lanternHangX, lanternHangY - 0.024 * S, lanternHangZ);
  frameGroup.add(lanternGroup);

  const ringMesh = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matIron);
  ringMesh.position.set(0, 0.008 * S, 0);
  lanternGroup.add(ringMesh);

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.005 * S],
    [0.020 * S, 0.005 * S],
    [0.036 * S, -0.016 * S],
    [L.rLantern * 1.15, -0.042 * S],
    [L.rLantern * 1.02, -0.052 * S],
    [0, -0.052 * S]
  ], lodSeg(12, 8)));
  const capMesh = makeMesh('lantern_brass_cap', capGeo, matBrass);
  lanternGroup.add(capMesh);
  capGeo.dispose();

  const baseLanternGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.155 * S],
    [L.rLantern * 1.05, -0.155 * S],
    [L.rLantern * 1.12, -0.178 * S],
    [L.rLantern * 0.92, -0.196 * S],
    [0, -0.196 * S]
  ], lodSeg(12, 8)));
  const baseLanternMesh = makeMesh('lantern_brass_base', baseLanternGeo, matBrass);
  lanternGroup.add(baseLanternMesh);
  baseLanternGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, -0.048 * S],
    [L.rLantern * 0.78, -0.048 * S],
    [L.rLantern * 0.84, -0.102 * S],
    [L.rLantern * 0.76, -0.158 * S],
    [0, -0.158 * S]
  ], lodSeg(12, 8));
  const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matLanternGlass, false);
  lanternGroup.add(glassMesh);
  glassGeo.dispose();

  const glowCoreGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.018 * S, -0.098 * S],
    [0.022 * S, -0.126 * S],
    [0.012 * S, -0.148 * S],
    [0, -0.150 * S]
  ], lodSeg(10, 8));
  const glowCoreMesh = markNamedPart(makeMesh('lantern_flame_core', glowCoreGeo, matLanternGlow, false));
  lanternGroup.add(glowCoreMesh);
  glowCoreGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const gx = Math.cos(ang) * L.rLantern * 0.98;
    const gz = Math.sin(ang) * L.rLantern * 0.98;
    makeStrutBetween(
      `lantern_guard_rod_${i + 1}`,
      [gx, -0.046 * S, gz],
      [gx, -0.160 * S, gz],
      [0.0045 * S, 0.0045 * S],
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup, shadow: false }
    );
  }

  let tubGroup = null;
  if (hasSoakingTub) {
    tubGroup = markNamedPart(makeGroup('tanner_soaking_tub_group'));
    tubGroup.position.set(L.tubX, 0, L.tubZ);
    animGroup.add(tubGroup);

    const wallT = 0.026 * S;
    const tubProfile = [
      [0, 0],
      [L.rTubBot, 0],
      [L.rTubTop, L.tubH],
      [L.rTubTop - wallT, L.tubH],
      [L.rTubBot - wallT, 0.042 * S],
      [0, 0.042 * S]
    ];
    const tubGeo = makeLatheProfile(tubProfile, lodSeg(18, 12));
    const tubMesh = markNamedPart(makeMesh('tanner_soaking_tub', tubGeo, matDarkWood));
    tubGroup.add(tubMesh);
    tubGeo.dispose();

    for (const [hIdx, hFrac] of [[1, 0.26], [2, 0.76]]) {
      const rHoop = L.rTubBot + (L.rTubTop - L.rTubBot) * hFrac + 0.006 * S;
      const yHoop = L.tubH * hFrac;
      const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rHoop - 0.008 * S, yHoop - 0.015 * S],
        [rHoop + 0.006 * S, yHoop - 0.015 * S],
        [rHoop + 0.006 * S, yHoop + 0.015 * S],
        [rHoop - 0.008 * S, yHoop + 0.015 * S],
        [rHoop - 0.008 * S, yHoop - 0.015 * S]
      ], lodSeg(18, 12)));
      const hoop = makeMesh(`tub_iron_hoop_${hIdx}`, hoopGeo, matIron);
      tubGroup.add(hoop);
      hoopGeo.dispose();
    }

    const earGeo = makeRoundedBox(0.064 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, smooth);
    for (const sz of [-1, 1]) {
      const ear = makeMesh(`tub_ear_handle_${sz > 0 ? 'f' : 'b'}`, earGeo, matDarkWood);
      ear.position.set(0, L.tubH + 0.016 * S, sz * (L.rTubTop - 0.012 * S));
      tubGroup.add(ear);
    }
    earGeo.dispose();

    const liqY = L.tubH * 0.78;
    const rLiq = (L.rTubBot + (L.rTubTop - L.rTubBot) * 0.78) - wallT + 0.004 * S;
    const liqGeo = makeLatheProfile([
      [0, liqY - 0.02 * S],
      [rLiq, liqY - 0.02 * S],
      [rLiq, liqY],
      [0, liqY]
    ], lodSeg(16, 10));
    const liqMesh = markNamedPart(makeMesh('tub_tannin_liquid', liqGeo, matTannin, false));
    tubGroup.add(liqMesh);
    liqGeo.dispose();

    const paddleShaft = makeStrutBetween(
      'tub_stirring_paddle',
      [-0.04 * S, 0.05 * S, -0.02 * S],
      [0.10 * S, L.tubH + 0.24 * S, 0.06 * S],
      [0.014 * S, 0.013 * S],
      matBeamWood,
      { embed: 0.01 * S, radialSeg: 8, parent: tubGroup }
    );
    paddleShaft.castShadow = true;

    const ragGeo = makeTaperedTube(
      [
        [-L.rTubTop + 0.045 * S, L.tubH - 0.075 * S, -0.02 * S],
        [-L.rTubTop + 0.012 * S, L.tubH + 0.016 * S, -0.01 * S],
        [-L.rTubTop - 0.016 * S, L.tubH - 0.048 * S, 0.01 * S],
        [-L.rTubTop - 0.018 * S, L.tubH - 0.135 * S, 0.02 * S]
      ],
      [0.042 * S, 0.048 * S, 0.052 * S, 0.046 * S],
      lodSeg(10, 8),
      8,
      { profile: 'strap', aspect: 0.28, normalHint: [1, 0, 0] }
    );
    const ragMesh = makeMesh('tub_draped_leather', ragGeo, matScraped);
    tubGroup.add(ragMesh);
    ragGeo.dispose();
  }

  addSocket('top_stack', beamGroup, [0, L.beamTopY + (hasDrapedHide ? 0.028 * S : 0.008 * S), -L.beamLen * 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', frameGroup, [L.barX * 0.42, L.barY - 0.036 * S, L.barZ + 0.055 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.tubX, 0, L.tubZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(frameGroup, {
    name: 'col_scraping_beam',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (tubGroup) {
    addAutoCollider(tubGroup, {
      name: 'col_soaking_tub',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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