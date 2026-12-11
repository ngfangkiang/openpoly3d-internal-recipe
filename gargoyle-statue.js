// Asset: gargoyle_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted Gothic Gargoyle Statue perched on a carved stone plinth with spreadable wings, glowing arcane eyes, and optional hanging runic lanterns.

export const meta = {
  id: 'gargoyle_statue',
  name: 'Gothic Gargoyle Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sentinel_landmark', 'arcane_ward', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gargoyle', 'statue', 'gothic', 'stone', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the gargoyle head crest for perched birds or arcane ward crystals',
    mouth_fx: 'Open stone maw spout for rainwater streams, cursed mist, or arcane breath VFX',
    front_entry: 'Front plinth step ledge for offerings, candles, or dungeon trigger runes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'obsidian_crypt', 'mossy_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.45,
      max: 1.15,
      step: 0.05
    },
    wingSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    hasRunicLanterns: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Cathedral Sentinel',
      values: { colorway: 'weathered_granite', accentColor: '', plinthHeight: 0.72, wingSpread: 0.55, hasRunicLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Folded Moss Gargoyle',
      values: { colorway: 'mossy_cathedral', accentColor: '', plinthHeight: 0.48, wingSpread: 0.15, hasRunicLanterns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Guardian',
      values: { colorway: 'obsidian_crypt', accentColor: '', plinthHeight: 1.10, wingSpread: 0.95, hasRunicLanterns: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Awakened Arcane Sentinel',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', plinthHeight: 0.80, wingSpread: 0.70, hasRunicLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Spire Perched Gargoyle',
      values: { colorway: 'mossy_cathedral', accentColor: '#FF9E2C', plinthHeight: 0.90, wingSpread: 0.30, hasRunicLanterns: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_stone_brazier',
    'dungeon_iron_gate',
    'cracked_cathedral_pillar',
    'hanging_crypt_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeCreatureHeadLoft,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'obsidian_crypt', 'mossy_cathedral'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.45, 1.15, 0.72);
  const wingSpread = clamp(options.wingSpread, 0.0, 1.0, 0.55);
  const hasRunicLanterns = options.hasRunicLanterns !== undefined ? Boolean(options.hasRunicLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, wingSpread, hasRunicLanterns, nightMode, scale: scaleVal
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
    weathered_granite: { stone: '#7C8490', darkStone: '#505763', accentStone: '#959DA8', iron: '#353C46', brass: '#C99B49', emissive: '#FF9E2C' },
    obsidian_crypt:    { stone: '#474E5A', darkStone: '#2D323C', accentStone: '#646D7D', iron: '#282E36', brass: '#B68C52', emissive: '#00E5FF' },
    mossy_cathedral:   { stone: '#757F78', darkStone: '#4A544E', accentStone: '#58784E', iron: '#3B423E', brass: '#C49A4A', emissive: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const plinthW = 0.66 * S;
  const plinthD = 0.66 * S;
  const baseFootH = 0.11 * S;
  const stepH = 0.065 * S;
  const capH = 0.095 * S;
  const totalPlinthH = plinthHeight * S;
  const shaftH = Math.max(0.20 * S, totalPlinthH - baseFootH - stepH - capH);
  const shaftCenterY = baseFootH + stepH + shaftH * 0.5;
  const plinthTopY = baseFootH + stepH + shaftH + capH;

  const pelvisY = plinthTopY + 0.24 * S;
  const chestY = plinthTopY + 0.52 * S;
  const neckBaseY = plinthTopY + 0.68 * S;
  const headCenterY = plinthTopY + 0.80 * S;
  const headCenterZ = 0.19 * S;
  const rEye = 0.022 * S;

  const L = strictLayout({
    S, plinthW, plinthD, baseFootH, stepH, capH, shaftH, shaftCenterY, plinthTopY,
    pelvisY, chestY, neckBaseY, headCenterY, headCenterZ, rEye,
    wingSpread, hasRunicLanterns
  });

  const matStone = makeMat('mat_gargoyle_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matDarkStone = makeMat('mat_gargoyle_trim', 'secondary_trim', {
    color: pal.darkStone,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matMossAccent = makeMat('mat_gargoyle_accent', 'primary_surface', {
    color: pal.accentStone,
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_gargoyle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gargoyle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFF',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gargoyle_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
    if (matByName.mat_gargoyle_trim) matByName.mat_gargoyle_trim.color.set(p.darkStone);
    if (matByName.mat_gargoyle_accent) matByName.mat_gargoyle_accent.color.set(p.accentStone);
    if (matByName.mat_gargoyle_iron) matByName.mat_gargoyle_iron.color.set(p.iron);
    if (matByName.mat_gargoyle_brass) matByName.mat_gargoyle_brass.color.set(p.brass);
    if (matByName.mat_gargoyle_glow) {
      matByName.mat_gargoyle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gargoyle_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gargoyle_glow, gHex, 1.55);
    }
  });

  // 1. Tiered Gothic Stone Plinth
  const plinthGroup = markNamedPart(makeGroup('plinth_group'));
  animGroup.add(plinthGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 1.18, L.baseFootH, L.plinthD * 1.18, 0.022 * S, {
    segments: 2, smoothness: 2.6, taper: 0.96
  }));
  const footMesh = markNamedPart(makeMesh('plinth_foot_slab', footGeo, matDarkStone));
  footMesh.position.set(0, L.baseFootH * 0.5, 0);
  plinthGroup.add(footMesh);
  footGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 1.07, L.stepH, L.plinthD * 1.07, 0.016 * S, {
    segments: 2, smoothness: 2.5, taper: 0.94
  }));
  const stepMesh = makeMesh('plinth_step_collar', stepGeo, matStone);
  stepMesh.position.set(0, L.baseFootH + L.stepH * 0.5, 0);
  plinthGroup.add(stepMesh);
  stepGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.92, L.shaftH, L.plinthD * 0.92, 0.022 * S, {
    segments: 2, smoothness: 2.55, taper: 0.95
  }));
  const shaftMesh = markNamedPart(makeMesh('plinth_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftCenterY, 0);
  plinthGroup.add(shaftMesh);
  shaftGeo.dispose();

  const panelW = L.plinthW * 0.62;
  const panelH = Math.max(0.14 * S, L.shaftH * 0.74);
  const panelD = 0.036 * S;
  const panelFrontGeo = makeRecessedPanel(panelW, panelH, panelD, 0.042 * S, 0.020 * S, 0.009 * S, { upAxis: '+z' });
  const panelBackGeo = makeRecessedPanel(panelW, panelH, panelD, 0.042 * S, 0.020 * S, 0.009 * S, { upAxis: '-z' });
  const panelRightGeo = makeRecessedPanel(panelD, panelH, panelW, 0.042 * S, 0.020 * S, 0.009 * S, { upAxis: '+x' });
  const panelLeftGeo = makeRecessedPanel(panelD, panelH, panelW, 0.042 * S, 0.020 * S, 0.009 * S, { upAxis: '-x' });

  const panelOffset = L.plinthW * 0.455;
  const frontPanel = markNamedPart(makeMesh('plinth_panel_front', panelFrontGeo, matDarkStone));
  frontPanel.position.set(0, L.shaftCenterY, panelOffset);
  plinthGroup.add(frontPanel);

  const backPanel = makeMesh('plinth_panel_back', panelBackGeo, matDarkStone);
  backPanel.position.set(0, L.shaftCenterY, -panelOffset);
  plinthGroup.add(backPanel);

  const sidePanelL = makeMesh('plinth_panel_l', panelRightGeo, matDarkStone);
  sidePanelL.position.set(panelOffset, L.shaftCenterY, 0);
  plinthGroup.add(sidePanelL);

  const sidePanelR = makeMesh('plinth_panel_r', panelLeftGeo, matDarkStone);
  sidePanelR.position.set(-panelOffset, L.shaftCenterY, 0);
  plinthGroup.add(sidePanelR);
  panelFrontGeo.dispose(); panelBackGeo.dispose(); panelRightGeo.dispose(); panelLeftGeo.dispose();

  // Corner Gothic Buttress Pilasters & Iron Brackets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.shaftH + 0.018 * S, 0.095 * S, 0.016 * S, {
    segments: 2, smoothness: 2.5, taper: 0.92
  }));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.036 * S, 0.112 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.plinthW * 0.44);
      const pz = sz * (L.plinthD * 0.44);
      const pilaster = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
      pilaster.position.set(px, L.shaftCenterY, pz);
      plinthGroup.add(pilaster);

      const bracket = makeMesh(`plinth_iron_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      bracket.position.set(px, L.baseFootH + L.stepH + L.shaftH * 0.84, pz);
      plinthGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * 0.048 * S, L.baseFootH + L.stepH + L.shaftH * 0.84, pz + sz * 0.048 * S);
      plinthGroup.add(rivet);
    }
  }
  pilasterGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 1.14, L.capH, L.plinthD * 1.14, 0.020 * S, {
    segments: 2, smoothness: 2.5, taper: 1.06
  }));
  const capMesh = markNamedPart(makeMesh('plinth_cornice_cap', capGeo, matStone));
  capMesh.position.set(0, L.plinthTopY - L.capH * 0.5, 0);
  plinthGroup.add(capMesh);
  capGeo.dispose();

  // Front Gothic Shield Sigil Decal
  const matSigilDecal = makeCanvasDecal('mat_gargoyle_sigil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99B49';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.10);
    ctx2d.lineTo(w * 0.84, h * 0.28);
    ctx2d.lineTo(w * 0.76, h * 0.72);
    ctx2d.lineTo(w * 0.5, h * 0.90);
    ctx2d.lineTo(w * 0.24, h * 0.72);
    ctx2d.lineTo(w * 0.16, h * 0.28);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(32, 36, 44, 0.86)';
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D8B36A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.18, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.74);
    ctx2d.moveTo(w * 0.30, h * 0.48);
    ctx2d.lineTo(w * 0.70, h * 0.48);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CUSTOS', w * 0.5, h * 0.84, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25 });

  mountSurfaceDecal('plinth_front_sigil', frontPanel, matSigilDecal, [panelW * 0.62, Math.min(panelH * 0.68, panelW * 0.62)], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  // Rear Iron Tie-Ring for Back-3/4 Polish
  const backRing = makeMesh('plinth_back_ring', new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 16), matIron);
  backRing.position.set(0, L.shaftCenterY, -panelOffset - 0.018 * S);
  plinthGroup.add(backRing);

  // Hero Asymmetry: Left-front moss/stone rubble cluster & right corner weathered iron ring
  const mossGeo = makeFaceted(makeSmoothBlob(0.088 * S, {
    wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 19
  }));
  const mossCluster = makeMesh('plinth_asymm_moss_stone', mossGeo, matMossAccent);
  mossCluster.position.set(L.plinthW * 0.44, L.baseFootH + 0.022 * S, L.plinthD * 0.44);
  mossCluster.rotation.set(0.04, 0.45, -0.05);
  plinthGroup.add(mossCluster);
  mossGeo.dispose();

  const mossTopGeo = makeFaceted(makeSmoothBlob(0.055 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.90, seed: 31
  }));
  const mossTop = makeMesh('plinth_cornice_moss_patch', mossTopGeo, matMossAccent);
  mossTop.position.set(-L.plinthW * 0.42, L.plinthTopY + 0.008 * S, -L.plinthD * 0.36);
  mossTop.rotation.y = 0.6;
  plinthGroup.add(mossTop);
  mossTopGeo.dispose();

  // 2. Sculpted Crouching Gargoyle Body
  const gargoyleGroup = markNamedPart(makeGroup('gargoyle_body_group'));
  animGroup.add(gargoyleGroup);

  const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, L.pelvisY - 0.04 * S, -0.17 * S],
      [0, L.pelvisY + 0.09 * S, -0.09 * S],
      [0, L.chestY - 0.04 * S, 0.01 * S],
      [0, L.chestY + 0.07 * S, 0.08 * S],
      [0, L.neckBaseY, 0.14 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.125 * S, scaleY: 0.115 * S },
      { t: 0.28, profile: 'circle', scaleX: 0.145 * S, scaleY: 0.130 * S },
      { t: 0.58, profile: 'circle', scaleX: 0.215 * S, scaleY: 0.175 * S },
      { t: 0.84, profile: 'circle', scaleX: 0.205 * S, scaleY: 0.165 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.115 * S, scaleY: 0.105 * S }
    ],
    { tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(14, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  ));
  const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoGeo, matStone));
  gargoyleGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Sculpted Chest Pectoral Plates & Central Arcane Ward Core
  const pecGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.155 * S, 0.135 * S, 0.032 * S, 0.35, 0.22, { segX: 6, segY: 5, oval: 0.85 }));
  for (const sx of [-1, 1]) {
    const pec = makeMesh(`gargoyle_chest_plate_${sx > 0 ? 'l' : 'r'}`, pecGeo, matDarkStone);
    pec.position.set(sx * 0.088 * S, L.chestY + 0.01 * S, 0.185 * S);
    pec.rotation.set(0.22, sx * 0.26, -sx * 0.08);
    gargoyleGroup.add(pec);
  }
  pecGeo.dispose();

  const wardFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.068 * S], [0.048 * S, 0], [0, -0.068 * S], [-0.048 * S, 0]],
    0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const wardFrame = makeMesh('gargoyle_chest_ward_frame', wardFrameGeo, matIron);
  wardFrame.position.set(0, L.chestY + 0.015 * S, 0.205 * S);
  wardFrame.rotation.x = 0.22;
  gargoyleGroup.add(wardFrame);
  wardFrameGeo.dispose();

  const wardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const wardGem = markNamedPart(makeMesh('gargoyle_chest_ward_gem', wardGemGeo, matGlow, false));
  wardGem.position.set(0, L.chestY + 0.018 * S, 0.222 * S);
  wardGem.scale.set(0.85, 1.35, 0.65);
  gargoyleGroup.add(wardGem);
  wardGemGeo.dispose();

  // Dorsal Stone Spine Plates along Hunched Back
  const spinePlateGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.018 * S, -0.02 * S], [0.028 * S, -0.02 * S], [0.004 * S, 0.068 * S], [-0.036 * S, 0.032 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  )));
  const spineCoords = [
    [L.pelvisY + 0.04 * S, -0.22 * S, 0.72, 0.85],
    [L.pelvisY + 0.14 * S, -0.18 * S, 0.56, 1.00],
    [L.chestY - 0.04 * S, -0.14 * S, 0.42, 1.15],
    [L.chestY + 0.07 * S, -0.08 * S, 0.26, 1.10],
    [L.neckBaseY - 0.01 * S, 0.00 * S, 0.12, 0.90]
  ];
  for (const [idx, [sy, sz, rx, sc]] of spineCoords.entries()) {
    const sp = makeMesh(`gargoyle_spine_ridge_${idx + 1}`, spinePlateGeo, matDarkStone);
    sp.position.set(0, sy, sz);
    sp.rotation.x = rx;
    sp.scale.setScalar(sc);
    gargoyleGroup.add(sp);
  }
  spinePlateGeo.dispose();

  // 3. Muscular Neck, Fierce Horned Head, Ears, Roaring Jaw & Glowing Eyes
  const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [0, L.neckBaseY - 0.05 * S, 0.11 * S],
      [0, L.neckBaseY + 0.04 * S, 0.15 * S],
      [0, L.headCenterY - 0.02 * S, L.headCenterZ - 0.04 * S]
    ],
    [0.105 * S, 0.090 * S, 0.084 * S],
    lodSeg(10, 6), lodSeg(12, 8)
  ));
  const neckMesh = makeMesh('gargoyle_neck', neckGeo, matStone);
  gargoyleGroup.add(neckMesh);
  neckGeo.dispose();

  const headGroup = markNamedPart(makeGroup('gargoyle_head_group'));
  headGroup.position.set(0, L.headCenterY, L.headCenterZ - 0.03 * S);
  headGroup.rotation.x = 0.14;
  gargoyleGroup.add(headGroup);

  const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({
    headProfile: 'draconic',
    headLen: 0.30 * S,
    craniumW: 0.24 * S,
    craniumH: 0.22 * S,
    snoutW: 0.155 * S,
    snoutH: 0.125 * S,
    snoutDrop: 0.018 * S,
    browRidge: 0.036 * S,
    orbitIndent: 0.020 * S,
    cheekboneFlare: 0.028 * S,
    tubularSeg: lodSeg(14, 10),
    radialSeg: lodSeg(14, 10)
  }));
  const headMesh = markNamedPart(makeMesh('gargoyle_cranium', headGeo, matStone));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Lower Roaring Jaw & Fangs
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.052 * S, 0.175 * S, 0.016 * S, {
    segments: 2, smoothness: 2.5, taper: 0.86
  }));
  const jawMesh = makeMesh('gargoyle_lower_jaw', jawGeo, matStone);
  jawMesh.position.set(0, -0.068 * S, 0.128 * S);
  jawMesh.rotation.x = 0.34;
  headGroup.add(jawMesh);
  jawGeo.dispose();

  const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.012 * S, 0.042 * S, 5)));
  for (const sx of [-1, 1]) {
    const upperFang = makeMesh(`gargoyle_fang_upper_${sx > 0 ? 'l' : 'r'}`, fangGeo, matDarkStone);
    upperFang.position.set(sx * 0.042 * S, -0.042 * S, 0.195 * S);
    upperFang.rotation.x = Math.PI;
    headGroup.add(upperFang);

    const lowerFang = makeMesh(`gargoyle_fang_lower_${sx > 0 ? 'l' : 'r'}`, fangGeo, matDarkStone);
    lowerFang.position.set(sx * 0.036 * S, -0.056 * S, 0.175 * S);
    lowerFang.rotation.x = 0.28;
    headGroup.add(lowerFang);
  }
  fangGeo.dispose();

  // Glowing Recessed Eyes & Heavy Brow Ridges
  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEye, 1)));
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.024 * S], [0.025 * S, 0.020 * S], [0.115 * S, 0.088 * S], [0.018 * S, 0.036 * S], [-0.016 * S, 0.012 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const eye = makeMesh(`gargoyle_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
    eye.position.set(sx * 0.066 * S, 0.026 * S, 0.128 * S);
    eye.scale.set(1.15, 0.72, 0.85);
    eye.rotation.set(0.08, sx * 0.32, -sx * 0.22);
    headGroup.add(eye);

    // Swept-back Carved Demon Horns
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [sx * 0.068 * S, 0.072 * S, 0.032 * S],
        [sx * 0.135 * S, 0.145 * S, -0.045 * S],
        [sx * 0.175 * S, 0.195 * S, -0.145 * S],
        [sx * 0.148 * S, 0.265 * S, -0.205 * S]
      ],
      [0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S],
      lodSeg(12, 8), lodSeg(8, 6)
    ));
    const horn = markNamedPart(makeMesh(`gargoyle_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matDarkStone));
    headGroup.add(horn);
    hornGeo.dispose();

    const ear = makeMesh(`gargoyle_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matStone);
    ear.position.set(sx * 0.095 * S, 0.032 * S, 0.012 * S);
    ear.rotation.set(0.15, sx > 0 ? -0.45 : Math.PI + 0.45, sx * 0.12);
    headGroup.add(ear);
  }
  eyeGeo.dispose(); earGeo.dispose();

  // 4. Perched Muscular Hind Legs & Front Braced Forearms with Clawed Talons
  const talonGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.068 * S, 6)));
  const haunchGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.125 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.82, scaleY: 1.15, scaleZ: 1.22, seed: 11
  }));
  const shoulderGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.105 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 1.05, scaleY: 1.02, scaleZ: 1.08, seed: 23
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    // Hind Haunch & Perched Leg
    const haunch = makeMesh(`gargoyle_haunch_${tag}`, haunchGeo, matStone);
    haunch.position.set(sx * 0.165 * S, L.pelvisY + 0.03 * S, -0.10 * S);
    haunch.rotation.set(-0.35, sx * 0.18, sx * 0.12);
    gargoyleGroup.add(haunch);

    const hindLegGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [sx * 0.165 * S, L.pelvisY + 0.04 * S, -0.10 * S],
        [sx * 0.215 * S, L.plinthTopY + 0.20 * S, 0.01 * S],
        [sx * 0.210 * S, L.plinthTopY + 0.055 * S, -0.05 * S],
        [sx * 0.225 * S, L.plinthTopY + 0.025 * S, 0.04 * S]
      ],
      [0.082 * S, 0.064 * S, 0.052 * S, 0.058 * S],
      lodSeg(12, 8), lodSeg(10, 8)
    ));
    const hindLeg = markNamedPart(makeMesh(`gargoyle_hind_leg_${tag}`, hindLegGeo, matStone));
    gargoyleGroup.add(hindLeg);
    hindLegGeo.dispose();

    // Forelimb Braced onto Front Cornice Corners
    const shoulder = makeMesh(`gargoyle_shoulder_${tag}`, shoulderGeo, matStone);
    shoulder.position.set(sx * 0.205 * S, L.chestY + 0.05 * S, 0.08 * S);
    gargoyleGroup.add(shoulder);

    const foreArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [sx * 0.205 * S, L.chestY + 0.04 * S, 0.08 * S],
        [sx * 0.255 * S, L.plinthTopY + 0.28 * S, 0.14 * S],
        [sx * 0.220 * S, L.plinthTopY + 0.045 * S, 0.25 * S],
        [sx * 0.220 * S, L.plinthTopY + 0.018 * S, 0.29 * S]
      ],
      [0.074 * S, 0.058 * S, 0.048 * S, 0.056 * S],
      lodSeg(12, 8), lodSeg(10, 8)
    ));
    const foreArm = markNamedPart(makeMesh(`gargoyle_forearm_${tag}`, foreArmGeo, matStone));
    gargoyleGroup.add(foreArm);
    foreArmGeo.dispose();

    // 3 Front Talons Gripping Over Front Cornice Rim + 3 Hind Talons
    for (const [ti, dx] of [-0.036, 0, 0.036].entries()) {
      const fClaw = makeMesh(`gargoyle_front_claw_${tag}_${ti + 1}`, talonGeo, matDarkStone);
      fClaw.position.set(sx * 0.220 * S + dx * S, L.plinthTopY + 0.008 * S, 0.345 * S);
      fClaw.rotation.set(Math.PI * 0.62, dx * 2.5, 0);
      gargoyleGroup.add(fClaw);

      const hClaw = makeMesh(`gargoyle_hind_claw_${tag}_${ti + 1}`, talonGeo, matDarkStone);
      hClaw.position.set(sx * 0.225 * S + dx * S, L.plinthTopY + 0.012 * S, 0.095 * S);
      hClaw.rotation.set(Math.PI * 0.52, dx * 2.2, 0);
      gargoyleGroup.add(hClaw);
    }
  }
  talonGeo.dispose(); haunchGeo.dispose(); shoulderGeo.dispose();

  // 5. Sculpted Bat-Like Stone Wings (Dynamic Spread via wingSpread)
  const wingYawOut = 0.22 + L.wingSpread * 0.78;
  const wingRollUp = -0.10 + L.wingSpread * 0.28;
  const wingMembranePts = [
    [0.00 * S, 0.00 * S],
    [0.24 * S, 0.36 * S],
    [0.54 * S, 0.44 * S],
    [0.74 * S, 0.28 * S],
    [0.64 * S, 0.06 * S],
    [0.52 * S, 0.12 * S],
    [0.40 * S, -0.06 * S],
    [0.26 * S, 0.02 * S],
    [0.14 * S, -0.14 * S],
    [0.02 * S, -0.12 * S]
  ];
  const wingMembraneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingMembranePts, 0.032 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const thumbClawGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.020 * S, 0.095 * S, 6)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wingRoot = markNamedPart(makeGroup(`gargoyle_wing_${tag}_group`));
    wingRoot.position.set(sx * 0.145 * S, L.chestY + 0.09 * S, -0.05 * S);
    wingRoot.rotation.set(-0.16, sx > 0 ? -Math.PI * 0.36 + wingYawOut * 0.65 : Math.PI + Math.PI * 0.36 - wingYawOut * 0.65, sx * wingRollUp);
    gargoyleGroup.add(wingRoot);

    const membrane = makeMesh(`gargoyle_wing_membrane_${tag}`, wingMembraneGeo, matStone);
    wingRoot.add(membrane);

    const armBoneGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      [
        [-0.04 * S, -0.02 * S, 0],
        [0.24 * S, 0.36 * S, 0.008 * S],
        [0.54 * S, 0.44 * S, 0.004 * S],
        [0.75 * S, 0.28 * S, 0]
      ],
      [0.046 * S, 0.038 * S, 0.030 * S, 0.014 * S],
      lodSeg(12, 8), lodSeg(8, 6)
    ));
    const armBone = makeMesh(`gargoyle_wing_arm_${tag}`, armBoneGeo, matDarkStone);
    wingRoot.add(armBone);
    armBoneGeo.dispose();

    const fingerRibs = [
      [[0.24 * S, 0.36 * S, 0], [0.64 * S, 0.06 * S, 0]],
      [[0.24 * S, 0.36 * S, 0], [0.40 * S, -0.06 * S, 0]],
      [[0.24 * S, 0.36 * S, 0], [0.14 * S, -0.14 * S, 0]]
    ];
    for (const [fi, [pA, pB]] of fingerRibs.entries()) {
      makeStrutBetween(`gargoyle_wing_rib_${tag}_${fi + 1}`, pA, pB, [0.020 * S, 0.010 * S], matDarkStone, {
        embed: 0.012 * S, radialSeg: 6, parent: wingRoot
      });
    }

    const thumb = makeMesh(`gargoyle_wing_claw_${tag}`, thumbClawGeo, matDarkStone);
    thumb.position.set(0.24 * S, 0.41 * S, 0.015 * S);
    thumb.rotation.set(0.25, 0, -0.35);
    wingRoot.add(thumb);
  }
  wingMembraneGeo.dispose(); thumbClawGeo.dispose();

  // 6. Curled Barbed Stone Tail Wrapping Asymmetric Right Cornice
  const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [0, L.pelvisY - 0.02 * S, -0.15 * S],
      [-0.08 * S, L.plinthTopY + 0.14 * S, -0.28 * S],
      [-0.25 * S, L.plinthTopY + 0.05 * S, -0.26 * S],
      [-0.32 * S, L.plinthTopY + 0.035 * S, -0.06 * S],
      [-0.31 * S, L.plinthTopY + 0.065 * S, 0.12 * S]
    ],
    [0.052 * S, 0.042 * S, 0.034 * S, 0.026 * S, 0.018 * S],
    lodSeg(16, 10), lodSeg(8, 6)
  ));
  const tailMesh = markNamedPart(makeMesh('gargoyle_tail', tailGeo, matStone));
  gargoyleGroup.add(tailMesh);
  tailGeo.dispose();

  const spadeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[0, 0.085 * S], [0.046 * S, -0.012 * S], [0, -0.042 * S], [-0.046 * S, -0.012 * S]],
    0.018 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const tailSpade = makeMesh('gargoyle_tail_barb', spadeGeo, matDarkStone);
  tailSpade.position.set(-0.31 * S, L.plinthTopY + 0.072 * S, 0.155 * S);
  tailSpade.rotation.set(0.32, 0.15, -0.18);
  gargoyleGroup.add(tailSpade);
  spadeGeo.dispose();

  // 7. Optional Structure Knob: Twin Hanging Runic Iron Lanterns & Cornice Chain
  if (L.hasRunicLanterns) {
    const lanternGroup = markNamedPart(makeGroup('runic_lanterns_group'));
    plinthGroup.add(lanternGroup);

    const lanternY = L.baseFootH + L.stepH + L.shaftH * 0.78;
    const armOutX = L.plinthW * 0.50 + 0.19 * S;
    const roofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.086 * S, 0.082 * S, 4)));
    const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.008 * S, 1, 2.8));
    const glassGeo = makeRoundedBox(0.082 * S, 0.125 * S, 0.082 * S, 0.012 * S, 1, 2.6);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wallX = sx * (L.plinthW * 0.44);
      const tipX = sx * armOutX;

      makeStrutBetween(`lantern_arm_top_${tag}`, [wallX, lanternY, 0], [tipX, lanternY, 0], 0.016 * S, matIron, {
        embed: 0.025 * S, radialSeg: 8, parent: lanternGroup
      });
      makeStrutBetween(`lantern_arm_brace_${tag}`, [wallX, lanternY - 0.13 * S, 0], [tipX - sx * 0.04 * S, lanternY, 0], 0.012 * S, matIron, {
        embed: 0.020 * S, radialSeg: 6, parent: lanternGroup
      });
      makeStrutBetween(`lantern_chain_${tag}`, [tipX, lanternY, 0], [tipX, lanternY - 0.085 * S, 0], 0.009 * S, matBrass, {
        embed: 0.014 * S, radialSeg: 6, parent: lanternGroup
      });

      const cage = makeGroup(`lantern_cage_${tag}`);
      cage.position.set(tipX, lanternY - 0.165 * S, 0);
      cage.rotation.z = sx * (0.025 + rand() * 0.02);
      lanternGroup.add(cage);

      const roof = makeMesh(`lantern_roof_${tag}`, roofGeo, matIron);
      roof.position.set(0, 0.092 * S, 0);
      roof.rotation.y = Math.PI * 0.25;
      cage.add(roof);

      const bottom = makeMesh(`lantern_bottom_${tag}`, baseCapGeo, matIron);
      bottom.position.set(0, -0.068 * S, 0);
      cage.add(bottom);

      const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
      cage.add(glass);

      const flame = makeMesh(`lantern_core_${tag}`, flameGeo, matGlow, false);
      flame.scale.set(0.85, 1.45, 0.85);
      cage.add(flame);

      for (const cx of [-1, 1]) {
        for (const cz of [-1, 1]) {
          makeStrutBetween(
            `lantern_bar_${tag}_${cx > 0 ? 'a' : 'b'}_${cz > 0 ? 'f' : 'r'}`,
            [cx * 0.042 * S, -0.064 * S, cz * 0.042 * S],
            [cx * 0.042 * S, 0.064 * S, cz * 0.042 * S],
            0.006 * S, matIron, { embed: 0.010 * S, radialSeg: 5, parent: cage }
          );
        }
      }
    }
    roofGeo.dispose(); baseCapGeo.dispose(); glassGeo.dispose(); flameGeo.dispose();

    // Front Draped Iron Ward Chain across Upper Plinth
    const chainGeo = makeTaperedTube(
      [
        [-L.plinthW * 0.44, L.baseFootH + L.stepH + L.shaftH * 0.84, L.plinthD * 0.46],
        [-L.plinthW * 0.20, L.baseFootH + L.stepH + L.shaftH * 0.72, L.plinthD * 0.50],
        [0, L.baseFootH + L.stepH + L.shaftH * 0.68, L.plinthD * 0.51],
        [L.plinthW * 0.20, L.baseFootH + L.stepH + L.shaftH * 0.72, L.plinthD * 0.50],
        [L.plinthW * 0.44, L.baseFootH + L.stepH + L.shaftH * 0.84, L.plinthD * 0.46]
      ],
      0.012 * S, lodSeg(14, 8), 6
    );
    const frontChain = makeMesh('plinth_front_ward_chain', chainGeo, matIron);
    lanternGroup.add(frontChain);
    chainGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.headCenterY + 0.14 * S, L.headCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('mouth_fx', headGroup, [0, -0.048 * S, 0.225 * S], [0.18, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.baseFootH, L.plinthD * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(gargoyleGroup, {
    name: 'col_gargoyle_statue',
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