// Asset: sculpted_stone_bust | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'sculpted_stone_bust',
  name: 'Sculpted Stone Bust',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'museum_exhibit', 'inspectable_sculpture', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'sculpture', 'bust', 'stone', 'marble', 'classical', 'pedestal', 'plinth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    head_top: 'Crown of the sculpted bust for placing wreaths, hats, or gallery status icons',
    plinth_front: 'Front pedestal mount above the nameplate for custom museum signage or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_marble',
      options: ['carrara_marble', 'weathered_limestone', 'obsidian_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    hasLaurelCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlinthUplights: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carrara Marble Hero',
      values: { colorway: 'carrara_marble', accentColor: '', pedestalHeight: 0.85, hasLaurelCrown: true, hasPlinthUplights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Limestone Study',
      values: { colorway: 'weathered_limestone', accentColor: '', pedestalHeight: 0.55, hasLaurelCrown: false, hasPlinthUplights: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Basalt',
      values: { colorway: 'obsidian_basalt', accentColor: '', pedestalHeight: 1.15, hasLaurelCrown: true, hasPlinthUplights: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Spotlight',
      values: { colorway: 'carrara_marble', accentColor: '#FF9E2C', pedestalHeight: 0.90, hasLaurelCrown: true, hasPlinthUplights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Classical Philosopher',
      values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', pedestalHeight: 0.75, hasLaurelCrown: false, hasPlinthUplights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gilded_gallery_vitrine',
    'classical_marble_column',
    'antique_museum_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeVinylHead,
    makeHairCap, evalVinylHeadPoint, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_marble', 'weathered_limestone', 'obsidian_basalt'], 'carrara_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.55, 1.15, 0.85);
  const hasLaurelCrown = options.hasLaurelCrown !== undefined ? Boolean(options.hasLaurelCrown) : true;
  const hasPlinthUplights = options.hasPlinthUplights !== undefined ? Boolean(options.hasPlinthUplights) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasLaurelCrown, hasPlinthUplights, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carrara_marble: {
      stone: '#EAE6DF', stoneTrim: '#D3CEC4', wood: '#5E3824', velvet: '#8B2635',
      brass: '#D4A24C', iron: '#353A42', glow: '#FFBE6B'
    },
    weathered_limestone: {
      stone: '#C9BEA8', stoneTrim: '#AEA189', wood: '#6E4C31', velvet: '#2E5A44',
      brass: '#C49A48', iron: '#3E434B', glow: '#FFD27D'
    },
    obsidian_basalt: {
      stone: '#484E58', stoneTrim: '#343942', wood: '#2B2E36', velvet: '#2C4A7A',
      brass: '#E2B454', iron: '#23272E', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.024 * S;
  const baseStep1H = 0.068 * S;
  const baseStep2H = 0.048 * S;
  const capLowerH = 0.046 * S;
  const capUpperH = 0.056 * S;
  const plinthH = pedestalHeight * S;
  const shaftH = Math.max(0.22 * S, plinthH - footH - baseStep1H - baseStep2H - capLowerH - capUpperH);
  const shaftW = 0.42 * S;
  const shaftD = 0.42 * S;
  const baseStep1W = 0.56 * S;
  const baseStep2W = 0.49 * S;
  const capLowerW = 0.48 * S;
  const capUpperW = 0.54 * S;
  const plinthTopY = footH + baseStep1H + baseStep2H + shaftH + capLowerH + capUpperH;
  const velvetH = 0.032 * S;
  const velvetW = 0.36 * S;
  const velvetTopY = plinthTopY + velvetH;
  const socleH = 0.145 * S;
  const torsoH = 0.255 * S;
  const neckH = 0.095 * S;
  const headH = 0.255 * S;
  const bustBaseY = velvetTopY - 0.008 * S;
  const torsoBaseY = bustBaseY + socleH - 0.014 * S;
  const neckBaseY = torsoBaseY + torsoH - 0.022 * S;
  const headCenterY = neckBaseY + neckH + headH * 0.34;
  const plaqueW = 0.23 * S;
  const plaqueH = 0.105 * S;

  const L = strictLayout({
    S, footH, baseStep1H, baseStep2H, capLowerH, capUpperH, plinthH, shaftH,
    shaftW, shaftD, baseStep1W, baseStep2W, capLowerW, capUpperW, plinthTopY,
    velvetH, velvetW, velvetTopY, socleH, torsoH, neckH, headH,
    bustBaseY, torsoBaseY, neckBaseY, headCenterY, plaqueW, plaqueH
  });

  const matStone = makeMat('mat_bust_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_bust_stone_trim', 'stone_mineral', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.04, weathering: 'none'
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_gallery_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_gallery_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85
  });
  const matGlow = makeMat('mat_bust_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_museum_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#9C7836';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('CIVITAS AURELIUS', w * 0.5, h * 0.40, w - 84);
    ctx2d.fillStyle = '#D4A857';
    ctx2d.font = '600 26px Georgia, serif';
    ctx2d.fillText('MARBLE BUST · II CENT.', w * 0.5, h * 0.68, w - 96);
  }, { width: 512, height: 256, roughness: 0.28, metalness: 0.35 });

  const matRearTagDecal = makeCanvasDecal('mat_rear_catalog_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('GAL-042 · INV', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('CURATORIAL ARCHIVE', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bust_stone) matByName.mat_bust_stone.color.set(p.stone);
    if (matByName.mat_bust_stone_trim) matByName.mat_bust_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_gallery_brass) matByName.mat_gallery_brass.color.set(p.brass);
    if (matByName.mat_gallery_iron) matByName.mat_gallery_iron.color.set(p.iron);
    if (matByName.mat_bust_glow) {
      matByName.mat_bust_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bust_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bust_glow, gHex, 1.65);
    }
  });

  const plinthGroup = makeGroup('plinth_assembly');
  animGroup.add(plinthGroup);

  const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, L.footH * 0.65], [0.024 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseStep1W * 0.5 - 0.06 * S), 0, sz * (L.baseStep1W * 0.5 - 0.06 * S));
      plinthGroup.add(foot);
    }
  }
  footGeo.dispose();

  const base1 = markNamedPart(makeMesh('plinth_base_tier_1', makeRoundedBox(L.baseStep1W, L.baseStep1H, L.baseStep1W, 0.014 * S, 2, 2.5), matWood));
  base1.position.set(0, L.footH + L.baseStep1H * 0.5, 0);
  const base2 = makeMesh('plinth_base_tier_2', makeRoundedBox(L.baseStep2W, L.baseStep2H, L.baseStep2W, 0.012 * S, 2, 2.4), matWood);
  base2.position.set(0, L.footH + L.baseStep1H + L.baseStep2H * 0.5 - 0.004 * S, 0);
  plinthGroup.add(base1, base2);

  const shaftCenterY = L.footH + L.baseStep1H + L.baseStep2H + L.shaftH * 0.5 - 0.004 * S;
  const shaftCore = markNamedPart(makeMesh('plinth_shaft_core', makeRoundedBox(L.shaftW, L.shaftH + 0.016 * S, L.shaftD, 0.014 * S, 2, 2.6), matWood));
  shaftCore.position.set(0, shaftCenterY, 0);
  plinthGroup.add(shaftCore);

  const panelW = L.shaftW * 0.78;
  const panelH = L.shaftH * 0.80;
  const panelD = 0.026 * S;
  const wainscotGeo = makeRecessedPanel(panelW, panelH, panelD, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });

  const panelFront = makeMesh('plinth_panel_front', wainscotGeo, matWood);
  panelFront.position.set(0, shaftCenterY, L.shaftD * 0.5 + 0.006 * S);
  const panelBack = makeMesh('plinth_panel_back', wainscotGeo, matWood);
  panelBack.rotation.y = Math.PI;
  panelBack.position.set(0, shaftCenterY, -(L.shaftD * 0.5 + 0.006 * S));
  const panelLeft = makeMesh('plinth_panel_left', wainscotGeo, matWood);
  panelLeft.rotation.y = Math.PI * 0.5;
  panelLeft.position.set(L.shaftW * 0.5 + 0.006 * S, shaftCenterY, 0);
  const panelRight = makeMesh('plinth_panel_right', wainscotGeo, matWood);
  panelRight.rotation.y = -Math.PI * 0.5;
  panelRight.position.set(-(L.shaftW * 0.5 + 0.006 * S), shaftCenterY, 0);
  plinthGroup.add(panelFront, panelBack, panelLeft, panelRight);
  wainscotGeo.dispose();

  const plaqueFrame = markNamedPart(makeMesh(
    'plinth_plaque_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.016 * S, 0.005 * S, 2, 2.6)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, panelFront, '+z', 0.002 * S, [0, L.shaftH * 0.14, 0], plinthGroup);
  mountSurfaceDecal('plinth_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: plinthGroup
  });

  const rearTagFrame = makeMesh(
    'plinth_rear_tag_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
    matIron
  );
  mountOnBounds(rearTagFrame, panelBack, '-z', 0.002 * S, [0, -L.shaftH * 0.16, 0], plinthGroup);
  mountSurfaceDecal('plinth_rear_tag_decal', rearTagFrame, matRearTagDecal, [0.124 * S, 0.058 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: plinthGroup
  });

  const rearLatch = makeMesh('plinth_rear_service_latch', makeRoundedBox(0.032 * S, 0.055 * S, 0.018 * S, 0.005 * S, 1, 2.6), matBrass);
  mountOnBounds(rearLatch, panelBack, '-z', 0.003 * S, [0, L.shaftH * 0.18, 0], plinthGroup);

  const capLow = makeMesh('plinth_cap_lower', makeRoundedBox(L.capLowerW, L.capLowerH, L.capLowerW, 0.012 * S, 2, 2.4), matWood);
  capLow.position.set(0, L.plinthTopY - L.capUpperH - L.capLowerH * 0.5 + 0.004 * S, 0);
  const capUp = markNamedPart(makeMesh('plinth_cap_upper', makeRoundedBox(L.capUpperW, L.capUpperH, L.capUpperW, 0.014 * S, 2, 2.5), matWood));
  capUp.position.set(0, L.plinthTopY - L.capUpperH * 0.5, 0);
  plinthGroup.add(capLow, capUp);

  const brassBezel = makeMesh('plinth_velvet_bezel', bakeConvexEdgeHighlight(makeRoundedBox(L.velvetW + 0.026 * S, 0.018 * S, L.velvetW + 0.026 * S, 0.006 * S, 2, 2.5)), matBrass);
  brassBezel.position.set(0, L.plinthTopY + 0.006 * S, 0);
  const velvetPad = markNamedPart(makeMesh('plinth_velvet_pad', makeRoundedBox(L.velvetW, L.velvetH, L.velvetW, 0.012 * S, 2, 2.2), matVelvet));
  velvetPad.position.set(0, L.plinthTopY + L.velvetH * 0.5 + 0.002 * S, 0);
  plinthGroup.add(brassBezel, velvetPad);

  if (hasPlinthUplights) {
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.014 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const lampHoodGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.028 * S, 0.056 * S], [0.024 * S, 0.062 * S], [0, 0.054 * S]], 12);
    const lampLensGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lx = sgn * (L.capUpperW * 0.5 - 0.052 * S);
      const lz = L.capUpperW * 0.5 - 0.052 * S;
      const base = makeMesh(`plinth_uplight_base_${tag}`, lampBaseGeo, matBrass);
      base.position.set(lx, L.plinthTopY - 0.003 * S, lz);
      plinthGroup.add(base);
      makeStrutBetween(
        `plinth_uplight_stem_${tag}`,
        [lx, L.plinthTopY + 0.018 * S, lz],
        [lx - sgn * 0.018 * S, L.plinthTopY + 0.062 * S, lz - 0.018 * S],
        0.006 * S, matIron, { parent: plinthGroup, embed: 0.008 * S }
      );
      const hood = makeMesh(`plinth_uplight_hood_${tag}`, lampHoodGeo, matBrass);
      hood.position.set(lx - sgn * 0.018 * S, L.plinthTopY + 0.058 * S, lz - 0.018 * S);
      hood.rotation.set(-0.58, sgn * 0.65, 0);
      const lens = makeMesh(`plinth_uplight_lens_${tag}`, lampLensGeo, matGlow, false);
      lens.position.set(lx - sgn * 0.036 * S, L.plinthTopY + 0.098 * S, lz - 0.038 * S);
      plinthGroup.add(hood, lens);
    }
    lampBaseGeo.dispose();
    lampHoodGeo.dispose();
    lampLensGeo.dispose();
  }

  const bustGroup = makeGroup('sculpted_bust_assembly');
  animGroup.add(bustGroup);

  const socleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.125 * S, 0],
    [0.128 * S, 0.022 * S],
    [0.112 * S, 0.036 * S],
    [0.078 * S, 0.064 * S],
    [0.064 * S, 0.090 * S],
    [0.088 * S, 0.118 * S],
    [0.112 * S, L.socleH],
    [0, L.socleH]
  ], 18));
  const socleMesh = markNamedPart(makeMesh('bust_socle', socleGeo, matStoneTrim));
  socleMesh.position.set(0, L.bustBaseY, 0);
  bustGroup.add(socleMesh);
  socleGeo.dispose();

  const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, 0, 0],
      [0, L.torsoH * 0.24, 0.008 * S],
      [0, L.torsoH * 0.58, 0.014 * S],
      [0, L.torsoH * 0.88, 0.006 * S],
      [0, L.torsoH, -0.004 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.092 * S, scaleY: 0.078 * S },
      { t: 0.26, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.112 * S },
      { t: 0.62, profile: 'circle', scaleX: 0.238 * S, scaleY: 0.132 * S },
      { t: 0.88, profile: 'circle', scaleX: 0.215 * S, scaleY: 0.114 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.078 * S }
    ],
    { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  ));
  const torsoMesh = markNamedPart(makeMesh('bust_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, L.torsoBaseY, 0);
  bustGroup.add(torsoMesh);
  torsoGeo.dispose();

  const togaSashGeo = makeTaperedTube(
    [
      [0.185 * S, L.torsoBaseY + L.torsoH * 0.86, -0.045 * S],
      [0.145 * S, L.torsoBaseY + L.torsoH * 0.84, 0.082 * S],
      [0.035 * S, L.torsoBaseY + L.torsoH * 0.56, 0.136 * S],
      [-0.115 * S, L.torsoBaseY + L.torsoH * 0.30, 0.105 * S],
      [-0.155 * S, L.torsoBaseY + L.torsoH * 0.24, -0.042 * S]
    ],
    [0.036 * S, 0.046 * S, 0.052 * S, 0.044 * S, 0.032 * S],
    14, 8, { profile: 'strap', aspect: 0.38, normalHint: [0, 0, 1] }
  );
  const togaSash = markNamedPart(makeMesh('bust_toga_sash', togaSashGeo, matStoneTrim));
  bustGroup.add(togaSash);
  togaSashGeo.dispose();

  const togaFoldGeo = makeTaperedTube(
    [
      [0.155 * S, L.torsoBaseY + L.torsoH * 0.78, 0.068 * S],
      [0.025 * S, L.torsoBaseY + L.torsoH * 0.44, 0.138 * S],
      [-0.125 * S, L.torsoBaseY + L.torsoH * 0.20, 0.092 * S]
    ],
    [0.020 * S, 0.028 * S, 0.022 * S],
    10, 7, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] }
  );
  const togaFold = makeMesh('bust_toga_fold_front', togaFoldGeo, matStone);
  bustGroup.add(togaFold);
  togaFoldGeo.dispose();

  const backDrapeGeo = makeTaperedTube(
    [
      [0.165 * S, L.torsoBaseY + L.torsoH * 0.84, -0.068 * S],
      [0.055 * S, L.torsoBaseY + L.torsoH * 0.56, -0.118 * S],
      [-0.125 * S, L.torsoBaseY + L.torsoH * 0.28, -0.088 * S]
    ],
    [0.026 * S, 0.034 * S, 0.024 * S],
    10, 7, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] }
  );
  const backDrape = makeMesh('bust_toga_fold_back', backDrapeGeo, matStoneTrim);
  bustGroup.add(backDrape);
  backDrapeGeo.dispose();

  const fibulaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0, 0.020 * S]
  ], 12));
  const fibula = markNamedPart(makeMesh('bust_toga_fibula', fibulaGeo, matBrass));
  fibula.position.set(0.145 * S, L.torsoBaseY + L.torsoH * 0.84, 0.085 * S);
  fibula.rotation.set(0.95, 0.35, -0.35);
  bustGroup.add(fibula);
  fibulaGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.062 * S, L.neckH * 0.48],
    [0.060 * S, L.neckH * 0.82],
    [0.066 * S, L.neckH + 0.018 * S],
    [0, L.neckH + 0.018 * S]
  ], 14, [1.0, 1.0, 1.08]);
  const neckMesh = markNamedPart(makeMesh('bust_neck', neckGeo, matStone));
  neckMesh.position.set(0, L.neckBaseY, -0.004 * S);
  bustGroup.add(neckMesh);
  neckGeo.dispose();

  const headGroup = makeGroup('bust_head_group');
  headGroup.position.set(0, L.headCenterY, 0.006 * S);
  headGroup.rotation.set(-0.035, 0.075, -0.02);
  bustGroup.add(headGroup);

  const headMesh = markNamedPart(makeMesh('bust_head', bakeConvexEdgeHighlight(makeVinylHead(L.headH, 20)), matStone));
  headGroup.add(headMesh);

  const browPts = [-36, -18, 0, 18, 36].map((az) => evalVinylHeadPoint(L.headH, az, 12, 0.006 * S));
  const browGeo = makeTaperedTube(browPts, [0.007 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.007 * S], 10, 7);
  headGroup.add(makeMesh('bust_brow_ridge', browGeo, matStone));
  browGeo.dispose();

  const noseTip = evalVinylHeadPoint(L.headH, 0, -4, 0.016 * S);
  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.034 * S, 0.008 * S, 2, 2.6, 0.72));
  const noseMesh = makeMesh('bust_nose', noseGeo, matStone);
  noseMesh.position.set(noseTip[0], noseTip[1] + 0.006 * S, noseTip[2] - 0.008 * S);
  noseMesh.rotation.x = -0.18;
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const eyeGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.65, seed: 3 });
  const earGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.2, scaleX: 0.45, scaleY: 1.25, scaleZ: 0.75, seed: 5 });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ePos = evalVinylHeadPoint(L.headH, sgn * 24, 1, 0.002 * S);
    const eye = makeMesh(`bust_eye_${tag}`, eyeGeo, matStoneTrim);
    eye.position.set(ePos[0], ePos[1], ePos[2]);
    eye.rotation.y = sgn * 0.34;
    headGroup.add(eye);

    const earPos = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.004 * S);
    const ear = makeMesh(`bust_ear_${tag}`, earGeo, matStone);
    ear.position.set(earPos[0], earPos[1], earPos[2]);
    ear.rotation.y = sgn * 0.22;
    headGroup.add(ear);
  }
  eyeGeo.dispose();
  earGeo.dispose();

  const lipPts = [-18, -8, 0, 8, 18].map((az) => evalVinylHeadPoint(L.headH, az, -24, 0.005 * S));
  const lipGeo = makeTaperedTube(lipPts, [0.005 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.005 * S], 8, 6);
  headGroup.add(makeMesh('bust_lips', lipGeo, matStoneTrim));
  lipGeo.dispose();

  const beardPts = [-58, -32, 0, 32, 58].map((az, idx) => evalVinylHeadPoint(L.headH, az, idx === 2 ? -48 : -36, 0.010 * S));
  const beardGeo = bakeConvexEdgeHighlight(makeTaperedTube(beardPts, [0.018 * S, 0.030 * S, 0.036 * S, 0.030 * S, 0.018 * S], 12, 8));
  const beardMesh = markNamedPart(makeMesh('bust_beard', beardGeo, matStoneTrim));
  headGroup.add(beardMesh);
  beardGeo.dispose();

  const hairCapGeo = bakeConvexEdgeHighlight(makeHairCap(L.headH, {
    crownExpand: 0.022 * S, sideExpand: 0.018 * S, backExpand: 0.024 * S,
    frontCutRatio: 0.36, backCutRatio: -0.32
  }));
  const hairCap = markNamedPart(makeMesh('bust_hair_cap', hairCapGeo, matStone));
  headGroup.add(hairCap);
  hairCapGeo.dispose();

  const curlCoords = [
    [-42, 46, 0.028], [-16, 48, 0.030], [16, 48, 0.030], [42, 46, 0.028],
    [-68, 34, 0.028], [68, 34, 0.028], [-98, 22, 0.029], [98, 22, 0.029],
    [-132, 16, 0.031], [132, 16, 0.031], [180, 18, 0.034], [180, -8, 0.032]
  ];
  for (let i = 0; i < curlCoords.length; i++) {
    const [az, el, rNorm] = curlCoords[i];
    const cPos = evalVinylHeadPoint(L.headH, az, el, 0.016 * S);
    const curlGeo = makeSmoothBlob(rNorm * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8,
      scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 11 + i * 3
    });
    const curl = makeMesh(`bust_hair_curl_${i + 1}`, curlGeo, matStoneTrim);
    curl.position.set(cPos[0], cPos[1], cPos[2]);
    curl.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.12);
    headGroup.add(curl);
    curlGeo.dispose();
  }

  if (hasLaurelCrown) {
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.016 * S], [0.011 * S, -0.004 * S], [0.009 * S, 0.012 * S], [0, 0.022 * S], [-0.009 * S, 0.012 * S], [-0.011 * S, -0.004 * S]],
      0.005 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const stemAz = [12, 42, 76, 114, 154];
      const stemEl = [44, 40, 32, 24, 18];
      const stemPts = stemAz.map((az, idx) => evalVinylHeadPoint(L.headH, sgn * az, stemEl[idx], 0.020 * S));
      const stemGeo = makeTaperedTube(stemPts, [0.005 * S, 0.006 * S, 0.006 * S, 0.005 * S, 0.004 * S], 10, 6);
      headGroup.add(makeMesh(`laurel_stem_${tag}`, stemGeo, matBrass));
      stemGeo.dispose();

      for (let li = 0; li < 4; li++) {
        const lPos = evalVinylHeadPoint(L.headH, sgn * (22 + li * 32), 42 - li * 6, 0.026 * S);
        const leaf = makeMesh(`laurel_leaf_${tag}_${li + 1}`, leafGeo, matBrass);
        leaf.position.set(lPos[0], lPos[1], lPos[2]);
        leaf.rotation.set(-0.35 + li * 0.08, sgn * (0.35 + li * 0.52), sgn * -0.45);
        headGroup.add(leaf);
      }
    }
    leafGeo.dispose();

    const crownMedPos = evalVinylHeadPoint(L.headH, 0, 44, 0.024 * S);
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.008 * S], [0, 0.010 * S]], 10));
    const med = markNamedPart(makeMesh('laurel_forehead_medallion', medGeo, matBrass));
    med.position.set(crownMedPos[0], crownMedPos[1], crownMedPos[2]);
    med.rotation.x = Math.PI * 0.32;
    headGroup.add(med);
    medGeo.dispose();
  }

  addSocket('head_top', animGroup, [0, L.headCenterY + L.headH * 0.56, 0.006 * S], [0, 0, 0], {
    accepts: ['hat', 'vfx_status']
  });
  addSocket('plinth_front', animGroup, [0, shaftCenterY + L.shaftH * 0.14, L.shaftD * 0.5 + 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(plinthGroup, { name: 'col_plinth_body', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(bustGroup, { name: 'col_bust_sculpture', type: 'box', parentNode: animGroup, layer: 'prop' });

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