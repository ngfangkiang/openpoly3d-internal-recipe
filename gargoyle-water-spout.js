// Asset: gargoyle_water_spout | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted gothic gargoyle water spout with sculpted corbel, swept wings, bronze nozzle, and flowing water arc.
// Rig: static_diorama | Align: wall-back | 60-30-10 PBR + Night Emissive Eyes

export const meta = {
  id: 'gargoyle_water_spout',
  name: 'Gargoyle Water Spout',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'water_emitter', 'architectural_accent', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gargoyle', 'gothic', 'water', 'spout', 'statue', 'wall', 'cathedral', 'stone'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor centered on the gothic stone backplate',
    mouth_fx: 'Inner bronze spout nozzle exit for dynamic water stream or arcane breath VFX',
    top_stack: 'Flat top ledge of the upper cornice for perched birds, snow caps, or candles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'mossy_cathedral', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoutLength: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaterStream: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Cathedral Gargoyle',
      values: { colorway: 'weathered_granite', accentColor: '', spoutLength: 0.95, hasWings: true, hasWaterStream: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Wall Head',
      values: { colorway: 'weathered_granite', accentColor: '', spoutLength: 0.75, hasWings: false, hasWaterStream: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mossy Rain Spout',
      values: { colorway: 'mossy_cathedral', accentColor: '', spoutLength: 1.25, hasWings: true, hasWaterStream: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Crypt Gargoyle',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', spoutLength: 1.00, hasWings: true, hasWaterStream: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dry Winged Sentinel',
      values: { colorway: 'mossy_cathedral', accentColor: '#FF9E2C', spoutLength: 1.10, hasWings: true, hasWaterStream: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_brazier',
    'carved_stone_drain_basin',
    'iron_cathedral_sconce',
    'weathered_gargoyle_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    createCreatureTorsoSpec, makeCreatureHeadLoft, makeSculptedPawOrHoof,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_cathedral', 'obsidian_crypt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoutLength = clamp(options.spoutLength, 0.75, 1.25, 0.95);
  const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
  const hasWaterStream = options.hasWaterStream !== undefined ? Boolean(options.hasWaterStream) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoutLength, hasWings, hasWaterStream, nightMode, scale: scaleVal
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
    weathered_granite: {
      stone: '#7C848F',
      stoneDark: '#555C66',
      iron: '#3A414A',
      brass: '#C99A49',
      moss: '#4D7D43',
      water: '#5DC8E8',
      foam: '#DDF6FF',
      eye: '#FF9E2C'
    },
    mossy_cathedral: {
      stone: '#788078',
      stoneDark: '#4F5750',
      iron: '#39403C',
      brass: '#B88E46',
      moss: '#468C44',
      water: '#4BBFD4',
      foam: '#D4F5F0',
      eye: '#7CFC54'
    },
    obsidian_crypt: {
      stone: '#4B505C',
      stoneDark: '#30343E',
      iron: '#262B34',
      brass: '#9E8556',
      moss: '#3B5C54',
      water: '#3EA8D8',
      foam: '#CBEFFF',
      eye: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const eyeHex = resolveHex(accentColor, pal.eye);

  const S = scaleVal;
  const reach = spoutLength * S;
  const plateW = 0.54 * S;
  const plateH = 0.72 * S;
  const plateD = 0.085 * S;
  const plateCenterY = 0.42 * S;
  const plateTopY = plateCenterY + plateH * 0.5;
  const corbelLen = reach * 0.62;
  const corbelW = 0.34 * S;
  const corbelTopY = plateCenterY - 0.02 * S;
  const corbelBotY = plateCenterY - 0.32 * S;
  const torsoLen = reach * 0.52;
  const torsoZ = plateD + torsoLen * 0.48;
  const torsoY = corbelTopY + 0.14 * S;
  const headLen = 0.30 * S;
  const headZ = plateD + torsoLen * 0.94 + 0.08 * S;
  const headY = corbelTopY + 0.24 * S;
  const mouthZ = headZ + headLen * 0.72;
  const mouthY = headY - 0.045 * S;
  const rSpout = 0.044 * S;
  const rEye = 0.021 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, reach, plateW, plateH, plateD, plateCenterY, plateTopY,
    corbelLen, corbelW, corbelTopY, corbelBotY,
    torsoLen, torsoZ, torsoY, headLen, headZ, headY, mouthZ, mouthY,
    rSpout, rEye, smooth,
    hasWings, hasWaterStream
  });

  const matStone = makeMat('mat_gargoyle_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.42,
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_gargoyle_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.36,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_gargoyle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_gargoyle_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_gargoyle_moss', 'organic_skin', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark',
    normalScale: 0.32
  });
  const matEye = makeMat('mat_gargoyle_eye', 'emissive_core', {
    color: eyeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: eyeHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: eyeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: eyeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_gargoyle_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.06,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: eyeHex,
    emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: eyeHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matWaterCore = makeMat('mat_gargoyle_water_core', 'primary_surface', {
    color: pal.foam,
    roughness: 0.16,
    metalness: 0.04,
    emissive: eyeHex,
    emissiveIntensity: nightMode ? 0.35 : 0.02,
    dayEmissive: pal.foam,
    dayEmissiveIntensity: 0.02,
    nightEmissive: eyeHex,
    nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });

  registerMaterialEffect(matWater, {
    scrollUV: [0, -1.25],
    pulseHz: 1.4,
    pulseAmpRange: [0.86, 1.0]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const eHex = rHex(applied.accentColor, p.eye);
    if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
    if (matByName.mat_gargoyle_stone_dark) matByName.mat_gargoyle_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_gargoyle_iron) matByName.mat_gargoyle_iron.color.set(p.iron);
    if (matByName.mat_gargoyle_brass) matByName.mat_gargoyle_brass.color.set(p.brass);
    if (matByName.mat_gargoyle_moss) matByName.mat_gargoyle_moss.color.set(p.moss);
    if (matByName.mat_gargoyle_water) {
      matByName.mat_gargoyle_water.color.set(p.water);
      setDayEmissive(matByName.mat_gargoyle_water, '#000000', 0.0);
      setNightEmissive(matByName.mat_gargoyle_water, eHex, 0.42);
    }
    if (matByName.mat_gargoyle_water_core) {
      matByName.mat_gargoyle_water_core.color.set(p.foam);
      setDayEmissive(matByName.mat_gargoyle_water_core, p.foam, 0.02);
      setNightEmissive(matByName.mat_gargoyle_water_core, eHex, 0.35);
    }
    if (matByName.mat_gargoyle_eye) {
      matByName.mat_gargoyle_eye.color.set(eHex);
      setDayEmissive(matByName.mat_gargoyle_eye, eHex, 0.18);
      setNightEmissive(matByName.mat_gargoyle_eye, eHex, 1.40);
    }
  });

  const backplateGroup = new THREE.Group();
  backplateGroup.name = 'gargoyle_backplate_group';
  animGroup.add(backplateGroup);

  const archPts = [
    [-L.plateW * 0.46, -L.plateH * 0.46],
    [L.plateW * 0.46, -L.plateH * 0.46],
    [L.plateW * 0.50, -L.plateH * 0.28],
    [L.plateW * 0.50, L.plateH * 0.24],
    [L.plateW * 0.34, L.plateH * 0.42],
    [0, L.plateH * 0.50],
    [-L.plateW * 0.34, L.plateH * 0.42],
    [-L.plateW * 0.50, L.plateH * 0.24],
    [-L.plateW * 0.50, -L.plateH * 0.28]
  ];
  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.plateD, 0.016 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', backplateGeo, matStoneDark));
  backplateMesh.position.set(0, L.plateCenterY, L.plateD * 0.5);
  backplateGroup.add(backplateMesh);
  backplateGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.88, 0.062 * S, L.plateD + 0.048 * S, 0.014 * S, 2, L.smooth, 1.06));
  const corniceMesh = markNamedPart(makeMesh('wall_top_cornice', corniceGeo, matStone));
  corniceMesh.position.set(0, L.plateTopY - 0.015 * S, (L.plateD + 0.048 * S) * 0.5 - 0.008 * S);
  backplateGroup.add(corniceMesh);
  corniceGeo.dispose();

  const innerFrameGeo = makeRecessedPanel(L.plateW * 0.72, L.plateH * 0.64, 0.036 * S, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const innerFrame = makeMesh('wall_recessed_frame', innerFrameGeo, matStone);
  innerFrame.position.set(0, L.plateCenterY - 0.01 * S, L.plateD + 0.012 * S);
  backplateGroup.add(innerFrame);
  innerFrameGeo.dispose();

  const drainCollarGeo = makeLatheProfile([
    [0.055 * S, 0],
    [0.092 * S, 0],
    [0.098 * S, 0.018 * S],
    [0.088 * S, 0.065 * S],
    [0.055 * S, 0.065 * S],
    [0.055 * S, 0]
  ], 14);
  const drainCollar = markNamedPart(makeMesh('rear_drain_intake', drainCollarGeo, matIron));
  drainCollar.rotation.x = Math.PI * 0.5;
  drainCollar.position.set(0, L.plateCenterY + 0.16 * S, 0.004 * S);
  backplateGroup.add(drainCollar);
  drainCollarGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.034 * S, 6)));
  for (const [bi, bx, by] of [
    [1, -L.plateW * 0.37, L.plateCenterY + L.plateH * 0.25],
    [2, L.plateW * 0.37, L.plateCenterY + L.plateH * 0.25],
    [3, -L.plateW * 0.37, L.plateCenterY - L.plateH * 0.30],
    [4, L.plateW * 0.37, L.plateCenterY - L.plateH * 0.30]
  ]) {
    const bolt = makeMesh(`wall_mount_bolt_${bi}`, boltGeo, matIron);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, L.plateD + 0.014 * S);
    backplateGroup.add(bolt);
  }
  boltGeo.dispose();

  const corbelPts = [
    [0, L.corbelTopY - L.corbelBotY],
    [L.corbelLen, L.corbelTopY - L.corbelBotY],
    [L.corbelLen + 0.028 * S, L.corbelTopY - L.corbelBotY - 0.048 * S],
    [L.corbelLen * 0.82, L.corbelTopY - L.corbelBotY - 0.105 * S],
    [L.corbelLen * 0.44, 0.095 * S],
    [L.corbelLen * 0.18, 0.022 * S],
    [0, 0]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.corbelW, 0.018 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));
  const corbelMesh = markNamedPart(makeMesh('stone_corbel_bracket', corbelGeo, matStoneDark));
  corbelMesh.position.set(0, L.corbelBotY, L.plateD - 0.014 * S);
  backplateGroup.add(corbelMesh);
  corbelGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corbelW + 0.085 * S, 0.068 * S, L.corbelLen + 0.055 * S, 0.016 * S, 2, L.smooth, 1.05));
  const ledgeMesh = markNamedPart(makeMesh('corbel_perch_ledge', ledgeGeo, matStone));
  ledgeMesh.position.set(0, L.corbelTopY + 0.012 * S, L.plateD + L.corbelLen * 0.5 + 0.006 * S);
  backplateGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const corbelStrutL = makeStrutBetween('corbel_iron_brace_l',
    [-L.corbelW * 0.44, L.corbelBotY + 0.06 * S, L.plateD + 0.01 * S],
    [-L.corbelW * 0.44, L.corbelTopY - 0.02 * S, L.plateD + L.corbelLen * 0.72],
    [0.015 * S, 0.013 * S], matIron, { embed: 0.018 * S, parent: backplateGroup }
  );
  const corbelStrutR = makeStrutBetween('corbel_iron_brace_r',
    [L.corbelW * 0.44, L.corbelBotY + 0.06 * S, L.plateD + 0.01 * S],
    [L.corbelW * 0.44, L.corbelTopY - 0.02 * S, L.plateD + L.corbelLen * 0.72],
    [0.015 * S, 0.013 * S], matIron, { embed: 0.018 * S, parent: backplateGroup }
  );
  corbelStrutL.castShadow = true;
  corbelStrutR.castShadow = true;

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.024 * S, 0.012 * S, 2, 2.4));
  const plaqueHost = makeMesh('corbel_front_medallion_base', plaqueHostGeo, matBrass);
  plaqueHost.position.set(0, L.corbelBotY + 0.13 * S, L.plateD + L.corbelLen * 0.44 + 0.04 * S);
  plaqueHost.rotation.x = 0.42;
  backplateGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gargoyle_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9EA8B8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XII', w * 0.5, h * 0.51, w * 0.48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('corbel_medallion_decal', plaqueHost, matCrestDecal, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: backplateGroup
  });

  const gargoyleGroup = new THREE.Group();
  gargoyleGroup.name = 'gargoyle_statue_group';
  animGroup.add(gargoyleGroup);

  const torsoSpec = createCreatureTorsoSpec(L.torsoLen, 0.155 * S, 0.138 * S, 0.84, 0.92, 0.045 * S, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.026 * S,
    sternalKeel: 0.022 * S,
    bellyFlat: 0.12
  });
  const torsoGeo = bakeConvexEdgeHighlight(torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14, smoothCapNormals: true }));
  const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, L.torsoY, L.torsoZ);
  torsoMesh.rotation.x = -0.14;
  gargoyleGroup.add(torsoMesh);
  torsoGeo.dispose();

  const gutterWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, L.torsoLen * 0.78, 0.009 * S, 1, 2.4));
  for (const [gi, gx] of [[1, -0.058 * S], [2, 0.058 * S]]) {
    const gutterWall = makeMesh(`dorsal_channel_rib_${gi}`, gutterWallGeo, matStoneDark);
    gutterWall.position.set(gx, L.torsoY + 0.125 * S, L.torsoZ - 0.03 * S);
    gutterWall.rotation.x = -0.14;
    gargoyleGroup.add(gutterWall);
  }
  gutterWallGeo.dispose();

  const spineFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.032 * S, 0], [0.008 * S, 0.052 * S], [-0.018 * S, 0.036 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (let si = 0; si < 4; si++) {
    const u = si / 3;
    const fin = makeMesh(`dorsal_spine_${si + 1}`, spineFinGeo, matStoneDark);
    fin.position.set(0, L.torsoY + (0.135 - u * 0.025) * S, L.torsoZ - L.torsoLen * 0.34 + u * L.torsoLen * 0.62);
    fin.rotation.x = -0.18 + (rand() - 0.5) * 0.06;
    gargoyleGroup.add(fin);
  }
  spineFinGeo.dispose();

  const haunchGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.115 * S, {
    wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 0.85, scaleY: 1.05, scaleZ: 1.18, seed: 13
  }));
  const shoulderGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.095 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 0.92, scaleY: 1.02, scaleZ: 1.05, seed: 21
  }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`gargoyle_haunch_${tag}`, haunchGeo, matStone);
    haunch.position.set(sx * 0.118 * S, L.corbelTopY + 0.115 * S, L.plateD + L.torsoLen * 0.24);
    gargoyleGroup.add(haunch);

    const shoulder = makeMesh(`gargoyle_shoulder_${tag}`, shoulderGeo, matStone);
    shoulder.position.set(sx * 0.135 * S, L.torsoY + 0.035 * S, L.torsoZ + L.torsoLen * 0.26);
    gargoyleGroup.add(shoulder);

    const forelegPts = [
      [sx * 0.135 * S, L.torsoY + 0.02 * S, L.torsoZ + L.torsoLen * 0.26],
      [sx * 0.158 * S, L.corbelTopY + 0.105 * S, L.torsoZ + L.torsoLen * 0.34],
      [sx * 0.132 * S, L.corbelTopY + 0.032 * S, L.plateD + L.corbelLen * 0.88]
    ];
    const forelegGeo = bakeConvexEdgeHighlight(makeTaperedTube(forelegPts, [0.054 * S, 0.044 * S, 0.038 * S], 10, 8));
    const foreleg = markNamedPart(makeMesh(`gargoyle_foreleg_${tag}`, forelegGeo, matStone));
    gargoyleGroup.add(foreleg);
    forelegGeo.dispose();

    const talon = makeSculptedPawOrHoof(`gargoyle_claw_${tag}`, 'reptile_talon', {
      primary: matStone,
      horn: matStoneDark,
      trim: matStoneDark
    }, { scale: 0.82 * S });
    talon.position.set(sx * 0.132 * S, L.corbelTopY + 0.038 * S, L.plateD + L.corbelLen * 0.92);
    gargoyleGroup.add(talon);
  }
  haunchGeo.dispose();
  shoulderGeo.dispose();

  const tailPts = [
    [0, L.corbelTopY + 0.11 * S, L.plateD + 0.06 * S],
    [-0.14 * S, L.corbelTopY + 0.075 * S, L.plateD + 0.09 * S],
    [-0.205 * S, L.corbelTopY + 0.058 * S, L.plateD + L.corbelLen * 0.42],
    [-0.175 * S, L.corbelTopY + 0.052 * S, L.plateD + L.corbelLen * 0.68]
  ];
  const tailGeo = bakeConvexEdgeHighlight(makeTaperedTube(tailPts, [0.038 * S, 0.030 * S, 0.023 * S, 0.016 * S], 14, 8));
  const tailMesh = markNamedPart(makeMesh('gargoyle_curled_tail', tailGeo, matStoneDark));
  gargoyleGroup.add(tailMesh);
  tailGeo.dispose();

  const tailSpadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.045 * S], [0.034 * S, -0.012 * S], [0, -0.032 * S], [-0.034 * S, -0.012 * S]],
    0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const tailSpade = makeMesh('gargoyle_tail_spade', tailSpadeGeo, matStoneDark);
  tailSpade.position.set(-0.172 * S, L.corbelTopY + 0.052 * S, L.plateD + L.corbelLen * 0.71);
  tailSpade.rotation.y = 0.28;
  gargoyleGroup.add(tailSpade);
  tailSpadeGeo.dispose();

  if (L.hasWings) {
    const wingWebPts = [
      [0, 0],
      [0.14 * S, 0.25 * S],
      [0.34 * S, 0.36 * S],
      [0.42 * S, 0.26 * S],
      [0.32 * S, 0.18 * S],
      [0.29 * S, 0.08 * S],
      [0.20 * S, 0.06 * S],
      [0.12 * S, -0.02 * S],
      [0.02 * S, -0.04 * S]
    ];
    const wingWebGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingWebPts, 0.034 * S, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 1
    }));
    const wingSpurGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.012 * S, 0.036 * S], [0, 0.062 * S]
    ], 8));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wingRoot = new THREE.Group();
      wingRoot.name = `gargoyle_wing_${tag}_group`;
      wingRoot.position.set(sx * 0.115 * S, L.torsoY + 0.085 * S, L.torsoZ + 0.04 * S);
      wingRoot.rotation.set(-0.22, sx * -0.58, sx * -0.14);
      gargoyleGroup.add(wingRoot);

      const web = markNamedPart(makeMesh(`gargoyle_wing_web_${tag}`, wingWebGeo, matStoneDark));
      if (sx < 0) web.rotation.y = Math.PI;
      wingRoot.add(web);

      const sparPts = [
        [0, 0, 0],
        [sx * 0.14 * S, 0.25 * S, 0.008 * S],
        [sx * 0.34 * S, 0.36 * S, 0.006 * S],
        [sx * 0.415 * S, 0.26 * S, 0.0]
      ];
      const sparGeo = bakeConvexEdgeHighlight(makeTaperedTube(sparPts, [0.034 * S, 0.026 * S, 0.021 * S, 0.014 * S], 12, 8));
      const spar = makeMesh(`gargoyle_wing_spar_${tag}`, sparGeo, matStone);
      wingRoot.add(spar);
      sparGeo.dispose();

      const ribPts = [
        [sx * 0.14 * S, 0.25 * S, 0.006 * S],
        [sx * 0.285 * S, 0.085 * S, 0.002 * S]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.018 * S, 0.011 * S], 8, 6));
      const rib = makeMesh(`gargoyle_wing_rib_${tag}`, ribGeo, matStone);
      wingRoot.add(rib);
      ribGeo.dispose();

      const spur = makeMesh(`gargoyle_wing_spur_${tag}`, wingSpurGeo, matStoneDark);
      spur.position.set(sx * 0.145 * S, 0.26 * S, 0.016 * S);
      spur.rotation.set(0.35, 0, sx * -0.45);
      wingRoot.add(spur);
    }
    wingWebGeo.dispose();
    wingSpurGeo.dispose();
  }

  const neckPts = [
    [0, L.torsoY + 0.055 * S, L.torsoZ + L.torsoLen * 0.34],
    [0, L.headY + 0.01 * S, L.headZ + 0.02 * S]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(neckPts, [0.112 * S, 0.092 * S], 10, 10));
  const neckMesh = markNamedPart(makeMesh('gargoyle_neck', neckGeo, matStone));
  gargoyleGroup.add(neckMesh);
  neckGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.082 * S, 0], [0.118 * S, 0], [0.124 * S, 0.026 * S], [0.116 * S, 0.052 * S], [0.082 * S, 0.052 * S], [0.082 * S, 0]
  ], 14));
  const neckCollar = makeMesh('gargoyle_iron_collar', collarGeo, matIron);
  neckCollar.position.set(0, L.headY - 0.01 * S, L.headZ - 0.025 * S);
  neckCollar.rotation.x = Math.PI * 0.45;
  gargoyleGroup.add(neckCollar);
  collarGeo.dispose();

  const headGroup = new THREE.Group();
  headGroup.name = 'gargoyle_head_group';
  headGroup.position.set(0, L.headY, L.headZ);
  headGroup.rotation.x = 0.08;
  gargoyleGroup.add(headGroup);

  const headSpec = {
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: 0.24 * S,
    craniumH: 0.21 * S,
    snoutW: 0.165 * S,
    snoutH: 0.125 * S,
    snoutDrop: 0.015 * S,
    browRidge: 0.026 * S,
    orbitIndent: 0.016 * S,
    cheekboneFlare: 0.022 * S,
    tubularSeg: 14,
    radialSeg: 14
  };
  const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
  const headMesh = markNamedPart(makeMesh('gargoyle_head', headGeo, matStone));
  headGroup.add(headMesh);
  headGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.054 * S, 0.175 * S, 0.014 * S, 2, L.smooth, 0.88));
  const jawMesh = markNamedPart(makeMesh('gargoyle_lower_jaw', jawGeo, matStoneDark));
  jawMesh.position.set(0, -0.088 * S, L.headLen * 0.42);
  jawMesh.rotation.x = 0.34;
  headGroup.add(jawMesh);
  jawGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.082 * S, 0.008 * S, 1, 2.3));
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.085 * S, 0.045 * S], [0.022 * S, -0.026 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const fangGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.009 * S, 0.026 * S], [0, 0.044 * S]
  ], 7));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const brow = makeMesh(`gargoyle_brow_${tag}`, browGeo, matStoneDark);
    brow.position.set(sx * 0.068 * S, 0.056 * S, L.headLen * 0.44);
    brow.rotation.set(0.12, sx * 0.24, sx * -0.26);
    headGroup.add(brow);

    const eye = markNamedPart(makeMesh(`gargoyle_eye_${tag}`, eyeGeo, matEye, false));
    eye.position.set(sx * 0.066 * S, 0.028 * S, L.headLen * 0.48);
    headGroup.add(eye);

    const ear = makeMesh(`gargoyle_ear_${tag}`, earGeo, matStoneDark);
    ear.position.set(sx * 0.095 * S, 0.045 * S, L.headLen * 0.14);
    ear.rotation.set(-0.18, sx * -0.68, sx * 0.22);
    if (sx < 0) ear.rotation.y += Math.PI;
    headGroup.add(ear);

    const hornPts = [
      [sx * 0.064 * S, 0.072 * S, L.headLen * 0.22],
      [sx * 0.118 * S, 0.148 * S, L.headLen * 0.02],
      [sx * 0.148 * S, 0.205 * S, -L.headLen * 0.22],
      [sx * 0.128 * S, 0.248 * S, -L.headLen * 0.36]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.032 * S, 0.025 * S, 0.017 * S, 0.007 * S], 12, 8));
    const horn = markNamedPart(makeMesh(`gargoyle_horn_${tag}`, hornGeo, matStoneDark));
    headGroup.add(horn);
    hornGeo.dispose();

    const upperFang = makeMesh(`gargoyle_upper_fang_${tag}`, fangGeo, matStone);
    upperFang.position.set(sx * 0.048 * S, -0.026 * S, L.headLen * 0.68);
    upperFang.rotation.x = Math.PI;
    headGroup.add(upperFang);

    const lowerFang = makeMesh(`gargoyle_lower_fang_${tag}`, fangGeo, matStone);
    lowerFang.position.set(sx * 0.038 * S, -0.078 * S, L.headLen * 0.64);
    lowerFang.rotation.x = 0.28;
    headGroup.add(lowerFang);
  }
  browGeo.dispose();
  eyeGeo.dispose();
  earGeo.dispose();
  fangGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSpout * 0.62, 0],
    [L.rSpout * 0.96, 0],
    [L.rSpout * 0.96, 0.105 * S],
    [L.rSpout * 1.18, 0.132 * S],
    [L.rSpout * 1.16, 0.152 * S],
    [L.rSpout * 0.72, 0.152 * S],
    [L.rSpout * 0.62, 0.115 * S],
    [L.rSpout * 0.62, 0]
  ], 16));
  const spoutMesh = markNamedPart(makeMesh('bronze_water_nozzle', spoutGeo, matBrass));
  spoutMesh.rotation.x = Math.PI * 0.5 + 0.06;
  spoutMesh.position.set(0, -0.038 * S, L.headLen * 0.34);
  headGroup.add(spoutMesh);
  spoutGeo.dispose();

  const mossGeo = makeSmoothBlob(0.056 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.10, seed: 31
  });
  for (const [mi, mx, my, mz, ms] of [
    [1, -0.15 * S, L.corbelTopY + 0.042 * S, L.plateD + 0.12 * S, 1.05],
    [2, 0.14 * S, L.plateTopY + 0.014 * S, L.plateD * 0.62, 0.88],
    [3, 0.09 * S, L.corbelTopY + 0.040 * S, L.plateD + L.corbelLen * 0.68, 0.75]
  ]) {
    const moss = makeMesh(`stone_moss_patch_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.scale.set(ms, ms, ms);
    moss.rotation.y = rand() * Math.PI * 2;
    backplateGroup.add(moss);
  }
  mossGeo.dispose();

  if (L.hasWaterStream) {
    const streamPts = [];
    const outerRadii = [];
    const coreRadii = [];
    const steps = 10;
    const streamFwd = 0.44 * S + (L.reach - 0.95 * S) * 0.25;
    const streamDrop = 0.62 * S;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const z = L.mouthZ - 0.035 * S + t * streamFwd;
      const y = L.mouthY - 0.02 * S * t - streamDrop * t * t;
      streamPts.push([0, y, z]);
      const rOuter = L.rSpout * (0.66 - 0.18 * t + 0.22 * Math.sin(t * Math.PI));
      outerRadii.push(rOuter);
      coreRadii.push(rOuter * 0.54);
    }

    const waterCoreGeo = makeTaperedTube(streamPts, coreRadii, 18, 10, { capEnds: true });
    const waterCore = markNamedPart(makeMesh('water_stream_core', waterCoreGeo, matWaterCore, false));
    animGroup.add(waterCore);
    waterCoreGeo.dispose();

    const waterShellGeo = makeTaperedTube(streamPts, outerRadii, 18, 12, { capEnds: true });
    const waterShell = markNamedPart(makeMesh('water_stream_shell', waterShellGeo, matWater, false));
    waterShell.renderOrder = 2;
    animGroup.add(waterShell);
    waterShellGeo.dispose();

    const splashCrownGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.048 * S, 0.025 * S], [0.038 * S, 0.048 * S], [0, 0.052 * S]
    ], 12);
    const splashTip = makeMesh('water_stream_tip_froth', splashCrownGeo, matWaterCore, false);
    const tipPt = streamPts[streamPts.length - 1];
    splashTip.position.set(tipPt[0], tipPt[1] - 0.012 * S, tipPt[2]);
    animGroup.add(splashTip);
    splashCrownGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.plateCenterY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['pipe_port']
  });
  addSocket('mouth_fx', animGroup, [0, L.mouthY, L.mouthZ], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_muzzle', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.plateTopY + 0.016 * S, L.plateD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(backplateGroup, {
    name: 'col_gargoyle_backplate',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(gargoyleGroup, {
    name: 'col_gargoyle_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}