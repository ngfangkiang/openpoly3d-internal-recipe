// Asset: waystone_fast_travel_obelisk | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stepped faceted rune plinth -> bronze-ribbed crystal chamber -> levitating core & astrolabe ring -> asymmetric brazier & cairn

export const meta = {
  id: 'waystone_fast_travel_obelisk',
  name: 'Waystone Fast Travel Obelisk',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'fast_travel_waypoint', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['waystone', 'obelisk', 'fast_travel', 'shrine', 'arcane', 'rune', 'trigger', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front activation standing pad facing +Z for interaction or ground aura VFX',
    top_stack: 'Obelisk pyramidion apex mount for beacon beam or status signifier VFX',
    slot_1: 'Front-left plinth offering ledge for small relics, candles, or travel tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_slate',
      options: ['ancient_slate', 'obsidian_void', 'sunstone_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    obeliskHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasRuneRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideBraziers: {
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
      label: 'Awakened Slate Waystone',
      values: { colorway: 'ancient_slate', accentColor: '', obeliskHeight: 3.2, hasRuneRing: true, hasSideBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Trail Marker',
      values: { colorway: 'sunstone_ruin', accentColor: '', obeliskHeight: 2.4, hasRuneRing: false, hasSideBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Citadel Grand Obelisk',
      values: { colorway: 'obsidian_void', accentColor: '', obeliskHeight: 4.2, hasRuneRing: true, hasSideBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Portal Beacon',
      values: { colorway: 'obsidian_void', accentColor: '#00E5FF', obeliskHeight: 3.4, hasRuneRing: true, hasSideBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sunstone Shrine Pillar',
      values: { colorway: 'sunstone_ruin', accentColor: '#FF9E2C', obeliskHeight: 3.6, hasRuneRing: false, hasSideBraziers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_teleport_pad',
    'stone_brazier_pedestal',
    'runic_boundary_marker',
    'ancient_lore_stele'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_slate', 'obsidian_void', 'sunstone_ruin'], 'ancient_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const obeliskHeight = clamp(options.obeliskHeight, 2.4, 4.2, 3.2);
  const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, obeliskHeight, hasRuneRing, hasSideBraziers, nightMode, scale: scaleVal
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
    ancient_slate: { stone: '#737D8C', dark: '#464E5C', bronze: '#C99B4E', iron: '#353C47', core: '#00E5FF' },
    obsidian_void: { stone: '#454A58', dark: '#272B35', bronze: '#B589D6', iron: '#2C303A', core: '#FF3B6B' },
    sunstone_ruin: { stone: '#C4A57B', dark: '#7D6346', bronze: '#D6A142', iron: '#4A3C31', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_slate;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = obeliskHeight * S;
  const hPlinth1 = 0.14 * S;
  const hPlinth2 = 0.15 * S;
  const plinthTopY = hPlinth1 + hPlinth2;
  const rPlinth1 = 0.86 * S;
  const rPlinth2 = 0.64 * S;

  const shaftSpan = totalH - plinthTopY;
  const lowerShaftH = shaftSpan * 0.44;
  const chamberH = shaftSpan * 0.22;
  const upperShaftH = shaftSpan * 0.20;
  const apexH = shaftSpan * 0.14;

  const lowerShaftW = 0.56 * S;
  const lowerTopW = lowerShaftW * 0.84;
  const chamberBaseY = plinthTopY + lowerShaftH;
  const chamberCenterY = chamberBaseY + chamberH * 0.5;
  const chamberTopY = chamberBaseY + chamberH;
  const upperBaseW = lowerTopW * 0.94;
  const upperTopW = upperBaseW * 0.72;
  const apexBaseY = chamberTopY + upperShaftH;
  const apexY = apexBaseY + apexH;

  const rCore = Math.min(lowerTopW * 0.26, chamberH * 0.28);
  const coreH = chamberH * 0.72;
  const rRing = lowerTopW * 0.96;

  const L = strictLayout({
    S, totalH, hPlinth1, hPlinth2, plinthTopY, rPlinth1, rPlinth2,
    lowerShaftH, chamberH, upperShaftH, apexH,
    lowerShaftW, lowerTopW, chamberBaseY, chamberCenterY, chamberTopY,
    upperBaseW, upperTopW, apexBaseY, apexY, rCore, coreH, rRing,
    hasRuneRing, hasSideBraziers
  });

  const matStone = makeMat('mat_waystone_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_waystone_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matBronze = makeMat('mat_waystone_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_waystone_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCore = makeMat('mat_waystone_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, {
    pulseHz: 0.75,
    pulseAmpRange: [0.85, 1.35]
  });

  const matRuneDecal = makeCanvasDecal('mat_waystone_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 54);
    ctx2d.lineTo(w * 0.5, h - 54);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 86);
    ctx2d.lineTo(w * 0.74, 152);
    ctx2d.lineTo(w * 0.5, 218);
    ctx2d.lineTo(w * 0.26, 152);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.72);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.72, h * 0.72);
    ctx2d.moveTo(w * 0.34, h * 0.84);
    ctx2d.lineTo(w * 0.5, h * 0.90);
    ctx2d.lineTo(w * 0.66, h * 0.84);
    ctx2d.stroke();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WAYPOINT', w * 0.5, h - 28, w - 64);
  }, {
    width: 256,
    height: 512,
    tint: coreHex,
    roughness: 0.42,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCompassDecal = makeCanvasDecal('mat_waystone_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * w * 0.35);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.44, cy + Math.sin(a) * w * 0.44);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    tint: coreHex,
    roughness: 0.45,
    metalness: 0.12,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.2 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.2,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_slate;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_waystone_stone) matByName.mat_waystone_stone.color.set(p.stone);
    if (matByName.mat_waystone_dark) matByName.mat_waystone_dark.color.set(p.dark);
    if (matByName.mat_waystone_bronze) matByName.mat_waystone_bronze.color.set(p.bronze);
    if (matByName.mat_waystone_iron) matByName.mat_waystone_iron.color.set(p.iron);
    if (matByName.mat_waystone_core) {
      matByName.mat_waystone_core.color.set(cHex);
      setDayEmissive(matByName.mat_waystone_core, cHex, 0.38);
      setNightEmissive(matByName.mat_waystone_core, cHex, 1.65);
    }
    if (matByName.mat_waystone_rune_decal) {
      matByName.mat_waystone_rune_decal.color.set(cHex);
      setDayEmissive(matByName.mat_waystone_rune_decal, cHex, 0.28);
      setNightEmissive(matByName.mat_waystone_rune_decal, cHex, 1.45);
    }
    if (matByName.mat_waystone_compass_decal) {
      matByName.mat_waystone_compass_decal.color.set(cHex);
      setDayEmissive(matByName.mat_waystone_compass_decal, cHex, 0.22);
      setNightEmissive(matByName.mat_waystone_compass_decal, cHex, 1.2);
    }
  });

  // ---- 1. Stepped Octagonal Stone Plinth ----
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth1, 0],
    [L.rPlinth1, L.hPlinth1 * 0.74],
    [L.rPlinth1 * 0.94, L.hPlinth1],
    [0, L.hPlinth1]
  ], 8)));
  const plinth1Mesh = markNamedPart(makeMesh('waystone_plinth_base', plinth1Geo, matDark));
  plinth1Mesh.rotation.y = Math.PI / 8;
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth2, 0],
    [L.rPlinth2, L.hPlinth2 * 0.72],
    [L.rPlinth2 * 0.92, L.hPlinth2],
    [0, L.hPlinth2]
  ], 8)));
  const plinth2Mesh = markNamedPart(makeMesh('waystone_plinth_upper', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.hPlinth1 - 0.01 * S, 0);
  plinth2Mesh.rotation.y = Math.PI / 8;
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  mountSurfaceDecal('waystone_plinth_compass', plinth2Mesh, matCompassDecal, [L.rPlinth2 * 1.56, L.rPlinth2 * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.hPlinth1 * 0.86, 0.28 * S, 0.016 * S, 2, 2.4));
  const stepMesh = markNamedPart(makeMesh('waystone_front_step', stepGeo, matStone));
  stepMesh.position.set(0, L.hPlinth1 * 0.43, L.rPlinth1 * 0.86);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const stepTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const stepTrim = makeMesh('waystone_step_trim', stepTrimGeo, matBronze);
  stepTrim.position.set(0, L.hPlinth1 * 0.84, L.rPlinth1 * 0.86 + 0.128 * S);
  animGroup.add(stepTrim);
  stepTrimGeo.dispose();

  // ---- 2. Lower Monolithic Shaft & Diagonal Buttresses ----
  const lowerShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.lowerShaftW, L.lowerShaftH + 0.02 * S, L.lowerShaftW,
    0.036 * S, { segments: 2, smoothness: 2.35, taper: 0.84, taperAnchor: 'bottom' }
  ));
  const lowerShaftMesh = markNamedPart(makeMesh('waystone_lower_shaft', lowerShaftGeo, matStone));
  lowerShaftMesh.position.set(0, L.plinthTopY + L.lowerShaftH * 0.5 - 0.01 * S, 0);
  animGroup.add(lowerShaftMesh);
  lowerShaftGeo.dispose();

  const decalW = L.lowerShaftW * 0.62;
  const decalH = L.lowerShaftH * 0.72;
  mountSurfaceDecal('waystone_rune_front', lowerShaftMesh, matRuneDecal, [decalW, decalH], {
    face: '+z',
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('waystone_rune_back', lowerShaftMesh, matRuneDecal, [decalW, decalH], {
    face: '-z',
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.16 * S, 0.24 * S], [0.02 * S, L.lowerShaftH * 0.62], [0, L.lowerShaftH * 0.62]],
    0.082 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI / 4) + (i * Math.PI) / 2;
    const bx = Math.cos(ang) * (L.lowerShaftW * 0.44);
    const bz = Math.sin(ang) * (L.lowerShaftW * 0.44);
    const fin = makeMesh(`waystone_buttress_${i + 1}`, buttressGeo, matDark);
    fin.position.set(bx, L.plinthTopY - 0.012 * S, bz);
    fin.rotation.y = -ang;
    animGroup.add(fin);

    const bCap = makeMesh(`waystone_buttress_cap_${i + 1}`, buttressCapGeo, matBronze);
    bCap.position.set(Math.cos(ang) * (L.lowerShaftW * 0.56), L.plinthTopY + 0.24 * S, Math.sin(ang) * (L.lowerShaftW * 0.56));
    bCap.rotation.y = -ang;
    animGroup.add(bCap);
  }
  buttressGeo.dispose();
  buttressCapGeo.dispose();

  // ---- 3. Bronze Collars, Rivets & Open Crystal Chamber Struts ----
  const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.lowerTopW + 0.075 * S, 0.072 * S, L.lowerTopW + 0.075 * S, 0.014 * S, 2, 2.6
  ));
  const lowerCollar = markNamedPart(makeMesh('waystone_chamber_collar_bot', lowerCollarGeo, matBronze));
  lowerCollar.position.set(0, L.chamberBaseY, 0);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const upperCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.upperBaseW + 0.072 * S, 0.068 * S, L.upperBaseW + 0.072 * S, 0.014 * S, 2, 2.6
  ));
  const upperCollar = markNamedPart(makeMesh('waystone_chamber_collar_top', upperCollarGeo, matBronze));
  upperCollar.position.set(0, L.chamberTopY, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const collarHalf = (L.lowerTopW + 0.075 * S) * 0.5;
  for (const [ri, rx, rz] of [
    [1, 0, collarHalf + 0.004 * S],
    [2, 0, -(collarHalf + 0.004 * S)],
    [3, collarHalf + 0.004 * S, 0],
    [4, -(collarHalf + 0.004 * S), 0]
  ]) {
    const rBot = makeMesh(`waystone_collar_rivet_bot_${ri}`, rivetGeo, matIron);
    rBot.position.set(rx, L.chamberBaseY, rz);
    animGroup.add(rBot);
    const rTop = makeMesh(`waystone_collar_rivet_top_${ri}`, rivetGeo, matIron);
    rTop.position.set(rx * 0.95, L.chamberTopY, rz * 0.95);
    animGroup.add(rTop);
  }
  rivetGeo.dispose();

  const strutOffBot = L.lowerTopW * 0.44;
  const strutOffTop = L.upperBaseW * 0.44;
  let strutIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      strutIdx++;
      makeStrutBetween(
        `waystone_chamber_rib_${strutIdx}`,
        [sx * strutOffBot, L.chamberBaseY, sz * strutOffBot],
        [sx * strutOffTop, L.chamberTopY, sz * strutOffTop],
        [0.028 * S, 0.024 * S],
        matIron,
        { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // ---- 4. Upper Tapered Spire & Faceted Pyramidion Apex ----
  const upperShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.upperBaseW, L.upperShaftH + 0.02 * S, L.upperBaseW,
    0.028 * S, { segments: 2, smoothness: 2.35, taper: 0.72, taperAnchor: 'bottom' }
  ));
  const upperShaftMesh = markNamedPart(makeMesh('waystone_upper_shaft', upperShaftGeo, matStone));
  upperShaftMesh.position.set(0, L.chamberTopY + L.upperShaftH * 0.5, 0);
  animGroup.add(upperShaftMesh);
  upperShaftGeo.dispose();

  const neckBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.upperTopW + 0.056 * S, 0.052 * S, L.upperTopW + 0.056 * S, 0.012 * S, 2, 2.6
  ));
  const neckBand = makeMesh('waystone_apex_collar', neckBandGeo, matBronze);
  neckBand.position.set(0, L.apexBaseY, 0);
  animGroup.add(neckBand);
  neckBandGeo.dispose();

  const rApexBase = L.upperTopW * 0.71;
  const apexGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rApexBase, L.apexH, 4, 1)));
  const apexMesh = markNamedPart(makeMesh('waystone_pyramidion', apexGeo, matDark));
  apexMesh.position.set(0, L.apexBaseY + L.apexH * 0.5 - 0.01 * S, 0);
  apexMesh.rotation.y = Math.PI / 4;
  animGroup.add(apexMesh);
  apexGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const finialMesh = makeMesh('waystone_apex_finial', finialGeo, matBronze);
  finialMesh.position.set(0, L.apexY + 0.012 * S, 0);
  finialMesh.scale.set(0.85, 1.35, 0.85);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // ---- 5. Levitating Waystone Core Crystal (core_pivot) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.038 * S, bobHz: 0.75 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.coreH * 0.5],
    [L.rCore * 0.72, -L.coreH * 0.22],
    [L.rCore, 0],
    [L.rCore * 0.78, L.coreH * 0.24],
    [0, L.coreH * 0.5]
  ], 6)));
  const coreMesh = markNamedPart(makeMesh('waystone_energy_crystal', coreGeo, matCore, false));
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.011 * S, 8, lodSeg(16, 12));
  const coreBand = makeMesh('waystone_core_cradle', coreBandGeo, matBronze, false);
  coreBand.rotation.x = Math.PI * 0.5;
  coreBand.userData.allowFloat = true;
  corePivot.add(coreBand);
  coreBandGeo.dispose();

  // ---- 6. Optional Orbiting Astrolabe Rune Ring (hasRuneRing) ----
  if (L.hasRuneRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_pivot', animGroup, [0, L.chamberCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -10, spinAxis: 'y' }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.24, 0, -0.16] });

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.022 * S, 8, lodSeg(28, 16));
    const ringMesh = markNamedPart(makeMesh('waystone_rune_ring', ringGeo, matBronze));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.userData.allowFloat = true;
    ringOffset.add(ringMesh);
    ringGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const stud = makeMesh(`waystone_ring_stud_${i + 1}`, studGeo, matCore, false);
      stud.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
      stud.userData.allowFloat = true;
      ringOffset.add(stud);
    }
    studGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + 0.4;
      const shard = makeMesh(`waystone_orbit_shard_${i + 1}`, shardGeo, matDark);
      shard.position.set(Math.cos(a) * (L.rRing * 1.18), (i - 1) * 0.06 * S, Math.sin(a) * (L.rRing * 1.18));
      shard.scale.set(0.65, 1.45, 0.65);
      shard.rotation.set(0.2 * i, a, 0.15);
      shard.userData.allowFloat = true;
      ringOffset.add(shard);
    }
    shardGeo.dispose();
  }

  // ---- 7. Optional Asymmetric Flanking Brazier & Trail Cairn (hasSideBraziers) ----
  if (L.hasSideBraziers) {
    const brazierX = L.rPlinth1 * 0.62;
    const brazierZ = -L.rPlinth1 * 0.24;
    const brazierY = L.hPlinth1;
    const rBowl = 0.14 * S;
    const bowlY = brazierY + 0.34 * S;

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rBowl * 0.52, 0.02 * S],
      [rBowl, 0.11 * S],
      [rBowl * 1.06, 0.14 * S],
      [rBowl * 0.86, 0.14 * S],
      [rBowl * 0.72, 0.06 * S],
      [0, 0.05 * S]
    ], lodSeg(14, 10)));
    const bowlMesh = markNamedPart(makeMesh('waystone_brazier_bowl', bowlGeo, matIron));
    bowlMesh.position.set(brazierX, bowlY, brazierZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = makeFaceted(makeSmoothBlob(rBowl * 0.62, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 11
    }));
    const emberMesh = makeMesh('waystone_brazier_ember', emberGeo, matCore, false);
    emberMesh.position.set(brazierX, bowlY + 0.095 * S, brazierZ);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + 0.3;
      makeStrutBetween(
        `waystone_brazier_leg_${i + 1}`,
        [brazierX + Math.cos(a) * rBowl * 0.88, brazierY - 0.015 * S, brazierZ + Math.sin(a) * rBowl * 0.88],
        [brazierX + Math.cos(a) * rBowl * 0.48, bowlY + 0.04 * S, brazierZ + Math.sin(a) * rBowl * 0.48],
        0.015 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const cairnX = -L.rPlinth1 * 0.64;
    const cairnZ = L.rPlinth1 * 0.22;
    let cy = L.hPlinth1 - 0.008 * S;
    for (const [ci, rRock, hScale] of [[1, 0.13 * S, 0.58], [2, 0.095 * S, 0.62], [3, 0.065 * S, 0.72]]) {
      const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.15, scaleY: hScale, scaleZ: 0.96, seed: 20 + ci
      })));
      const rockMesh = makeMesh(`waystone_cairn_stone_${ci}`, rockGeo, ci === 2 ? matDark : matStone);
      rockMesh.position.set(cairnX + (rand() - 0.5) * 0.02 * S, cy + rRock * hScale * 0.78, cairnZ + (rand() - 0.5) * 0.02 * S);
      rockMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(rockMesh);
      rockGeo.dispose();
      cy += rRock * hScale * 1.42;
    }
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth1 + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.apexY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rPlinth1 * 0.58, L.hPlinth1, L.rPlinth1 * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_waystone_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.rPlinth1, L.plinthTopY * 0.5, L.rPlinth1],
    layer: 'prop'
  });
  addCollider({
    name: 'col_waystone_shaft',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.apexY - L.plinthTopY) * 0.5, 0],
    halfExtents: [L.lowerShaftW * 0.58, (L.apexY - L.plinthTopY) * 0.5, L.lowerShaftW * 0.58],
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