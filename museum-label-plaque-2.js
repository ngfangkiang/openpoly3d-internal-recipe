// Asset: museum_label_plaque | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Angled museum gallery exhibition label lectern with brass frame, 512px archival decal,
// optional overhead brass reading lamp, and optional tactile audio-guide pod.

export const meta = {
  id: 'museum_label_plaque',
  name: 'Museum Label Plaque',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'museum_exhibit_info', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'plaque', 'lectern', 'signage', 'exhibit', 'brass', 'curator'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Viewer reading position in front of the angled exhibit plaque',
    top_stack: 'Upper clearance anchor above the plaque header for status icons or spotlight rigs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'curator_mahogany',
      options: ['curator_mahogany', 'gallery_marble', 'modern_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.38,
      max: 0.68,
      step: 0.06
    },
    hasReadingLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAudioGuide: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Curator Mahogany Stand',
      values: { colorway: 'curator_mahogany', accentColor: '', plaqueWidth: 0.52, hasReadingLamp: true, hasAudioGuide: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Label',
      values: { colorway: 'gallery_marble', accentColor: '', plaqueWidth: 0.38, hasReadingLamp: false, hasAudioGuide: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Exhibition Lectern',
      values: { colorway: 'curator_mahogany', accentColor: '', plaqueWidth: 0.68, hasReadingLamp: true, hasAudioGuide: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'modern_obsidian', accentColor: '#FF9E2C', plaqueWidth: 0.56, hasReadingLamp: true, hasAudioGuide: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lit Marble Pedestal',
      values: { colorway: 'gallery_marble', accentColor: '#00E5FF', plaqueWidth: 0.50, hasReadingLamp: true, hasAudioGuide: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_display_vitrine',
    'velvet_rope_stanchion',
    'gallery_bench_leather',
    'antique_celadon_vase'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['curator_mahogany', 'gallery_marble', 'modern_obsidian'], 'curator_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.38, 0.68, 0.52);
  const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
  const hasAudioGuide = options.hasAudioGuide !== undefined ? Boolean(options.hasAudioGuide) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, hasReadingLamp, hasAudioGuide, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    curator_mahogany: {
      base: '#4C4F56', wood: '#6E3B26', velvet: '#6C2230', metal: '#D4A24C',
      darkMetal: '#343A42', cardBg: '#F6EFE0', cardInk: '#261D18', glow: '#FF9E2C'
    },
    gallery_marble: {
      base: '#DCD8CE', wood: '#EAE4D8', velvet: '#2E435A', metal: '#C8A458',
      darkMetal: '#48505C', cardBg: '#FAF8F2', cardInk: '#1F2630', glow: '#FFF0C2'
    },
    modern_obsidian: {
      base: '#2B3038', wood: '#353C46', velvet: '#1F2A36', metal: '#B8C4D0',
      darkMetal: '#20252C', cardBg: '#1D222A', cardInk: '#EAEFF5', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.curator_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.018 * S;
  const baseLowerH = 0.052 * S;
  const baseUpperH = 0.036 * S;
  const baseW = 0.42 * S;
  const baseD = 0.36 * S;
  const plinthTopY = footH + baseLowerH + baseUpperH;
  const colH = 0.86 * S;
  const headY = plinthTopY + colH;
  const headZ = 0.025 * S;
  const boardW = plaqueWidth * S;
  const boardH = 0.34 * S;
  const boardD = 0.034 * S;
  const frameBorder = 0.026 * S;
  const plateW = boardW - frameBorder * 2.15;
  const plateH = boardH - frameBorder * 2.15;
  const tiltRad = 0.62;
  const rColBot = 0.048 * S;
  const rColTop = 0.036 * S;
  const rLampHood = 0.019 * S;
  const rBolt = 0.0085 * S;
  const rFoot = 0.026 * S;
  const rBtn = 0.011 * S;

  const L = strictLayout({
    S, footH, baseLowerH, baseUpperH, baseW, baseD, plinthTopY,
    colH, headY, headZ, boardW, boardH, boardD, frameBorder,
    plateW, plateH, tiltRad, rColBot, rColTop, rLampHood, rBolt, rFoot, rBtn,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matBase = makeMat('mat_plaque_base', 'stone_mineral', {
    color: pal.base, roughness: 0.78, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_plaque_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_plaque_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_plaque_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_plaque_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_plaque_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.curator_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plaque_base) matByName.mat_plaque_base.color.set(p.base);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.wood);
    if (matByName.mat_plaque_velvet) matByName.mat_plaque_velvet.color.set(p.velvet);
    if (matByName.mat_plaque_metal) matByName.mat_plaque_metal.color.set(p.metal);
    if (matByName.mat_plaque_dark_metal) matByName.mat_plaque_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_plaque_glow) {
      matByName.mat_plaque_glow.color.set(gHex);
      setDayEmissive(matByName.mat_plaque_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_plaque_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Plinth Base & Brass Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plaque_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseLowerH, L.baseD, 0.014 * S, 2, L.smoothness));
  const baseLower = markNamedPart(makeMesh('plaque_base_lower', baseLowerGeo, matBase));
  baseLower.position.set(0, L.footH + L.baseLowerH * 0.5, 0);
  animGroup.add(baseLower);
  baseLowerGeo.dispose();

  const baseUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.064 * S, L.baseUpperH, L.baseD - 0.056 * S, 0.012 * S, 2, L.smoothness));
  const baseUpper = markNamedPart(makeMesh('plaque_base_upper', baseUpperGeo, matWood));
  baseUpper.position.set(0, L.footH + L.baseLowerH + L.baseUpperH * 0.5 - 0.002 * S, 0);
  animGroup.add(baseUpper);
  baseUpperGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.036 * S, 0.012 * S, L.baseD - 0.032 * S, 0.004 * S, 1, 2.6));
  const baseTrim = makeMesh('plaque_base_trim_ring', baseTrimGeo, matMetal);
  baseTrim.position.set(0, L.footH + L.baseLowerH + 0.002 * S, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // 2. Pedestal Column, Collars & Rear Cable Conduit
  const colGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rColBot * 1.15, -0.012 * S],
    [L.rColBot, 0.05 * S],
    [L.rColBot * 0.92, L.colH * 0.35],
    [L.rColTop * 1.04, L.colH * 0.82],
    [L.rColTop, L.colH + 0.012 * S],
    [0, L.colH + 0.012 * S]
  ], 14);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matDarkMetal));
  colMesh.position.set(0, L.plinthTopY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const botCollarGeo = makeLatheProfile([
    [0, 0], [L.rColBot * 1.65, 0], [L.rColBot * 1.55, 0.022 * S],
    [L.rColBot * 1.24, 0.048 * S], [L.rColBot * 1.05, 0.072 * S], [0, 0.072 * S]
  ], 14);
  const botCollar = markNamedPart(makeMesh('column_collar_bot', botCollarGeo, matMetal));
  botCollar.position.set(0, L.plinthTopY - 0.004 * S, 0);
  animGroup.add(botCollar);
  botCollarGeo.dispose();

  const midCollarGeo = makeLatheProfile([
    [0, 0], [L.rColBot * 1.14, 0.006 * S], [L.rColBot * 1.18, 0.018 * S],
    [L.rColBot * 1.12, 0.030 * S], [0, 0.036 * S]
  ], 14);
  const midCollar = makeMesh('column_collar_mid', midCollarGeo, matMetal);
  midCollar.position.set(0, L.plinthTopY + L.colH * 0.48, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, 0], [L.rColTop * 1.22, 0.008 * S], [L.rColTop * 1.38, 0.032 * S],
    [L.rColTop * 1.28, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const topCollar = markNamedPart(makeMesh('column_collar_top', topCollarGeo, matMetal));
  topCollar.position.set(0, L.headY - 0.048 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const rearConduitGeo = makeRoundedBox(0.026 * S, L.colH * 0.88, 0.022 * S, 0.006 * S, 1, 2.5);
  const rearConduit = makeMesh('column_back_cable_channel', rearConduitGeo, matDarkMetal);
  rearConduit.position.set(0, L.plinthTopY + L.colH * 0.45, -L.rColBot * 0.88);
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.088 * S, 0.012 * S, 2, 2.6));
  const trunnion = markNamedPart(makeMesh('rear_trunnion_hub', trunnionGeo, matMetal));
  trunnion.position.set(0, L.headY - 0.008 * S, 0.006 * S);
  animGroup.add(trunnion);
  trunnionGeo.dispose();

  // 3. Angled Plaque Head Assembly (built axis-aligned for exact decal snapping, then tilted)
  const plaqueHead = markNamedPart(makeGroup('plaque_head_group'));
  plaqueHead.position.set(0, L.headY + 0.022 * S, L.headZ);
  animGroup.add(plaqueHead);

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, L.smoothness));
  const backingBoard = markNamedPart(makeMesh('plaque_backing_board', boardGeo, matWood));
  backingBoard.position.set(0, 0, 0);
  plaqueHead.add(backingBoard);
  boardGeo.dispose();

  const bezelGeo = makeRecessedPanel(
    L.boardW - 0.018 * S,
    L.boardH - 0.018 * S,
    0.024 * S,
    L.frameBorder,
    0.014 * S,
    0.006 * S,
    { upAxis: '+z' }
  );
  const frameBezel = markNamedPart(makeMesh('plaque_frame_bezel', bezelGeo, matMetal));
  frameBezel.position.set(0, 0, L.boardD * 0.5 + 0.004 * S);
  plaqueHead.add(frameBezel);
  bezelGeo.dispose();

  const velvetMatGeo = makeRoundedBox(L.plateW + 0.010 * S, L.plateH + 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const velvetMat = makeMesh('plaque_velvet_mat', velvetMatGeo, matVelvet);
  velvetMat.position.set(0, 0, L.boardD * 0.5 + 0.006 * S);
  plaqueHead.add(velvetMat);
  velvetMatGeo.dispose();

  const plateGeo = makeRoundedBox(L.plateW, L.plateH, 0.008 * S, 0.002 * S, 1, 2.8);
  const infoPlate = markNamedPart(makeMesh('plaque_info_plate', plateGeo, matBase));
  infoPlate.position.set(0, 0, L.boardD * 0.5 + 0.012 * S);
  plaqueHead.add(infoPlate);
  plateGeo.dispose();

  // High-Resolution 512x320 Museum Archival Label Decal
  const matLabelDecal = makeCanvasDecal('mat_plaque_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    // Header catalog code
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('GALLERY IV  |  CAT. NO. 042-A', 40, 58, w - 130);

    // Exhibit title
    ctx2d.fillStyle = pal.cardInk;
    ctx2d.font = 'bold 30px serif';
    ctx2d.fillText('IMPERIAL CELADON VASE', 40, 102, w - 130);

    // Subtitle & dating
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'italic 19px serif';
    ctx2d.fillText('Circa 1420  ·  Glazed Stoneware  ·  Height 46 cm', 40, 134, w - 130);

    // Divider rule
    ctx2d.fillStyle = pal.metal;
    ctx2d.fillRect(40, 150, w - 150, 2.5);

    // Curatorial description lines
    ctx2d.fillStyle = pal.cardInk;
    ctx2d.font = '17px sans-serif';
    ctx2d.fillText('Wheel-thrown stoneware finished in translucent', 40, 184, w - 155);
    ctx2d.fillText('jade-green ash glaze with carved lotus petals', 40, 210, w - 155);
    ctx2d.fillText('around the shoulder and twin ring handles.', 40, 236, w - 155);

    // Footer provenance
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('PERMANENT COLLECTION  ·  AUDIO GUIDE #42', 40, 278, w - 160);

    // Right-side stylized artifact emblem + mini QR badge
    const iconCx = w - 76;
    const iconCy = 108;
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(iconCx, iconCy, 34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.velvet;
    ctx2d.beginPath();
    ctx2d.moveTo(iconCx - 11, iconCy - 20);
    ctx2d.lineTo(iconCx + 11, iconCy - 20);
    ctx2d.quadraticCurveTo(iconCx + 18, iconCy, iconCx + 10, iconCy + 20);
    ctx2d.lineTo(iconCx - 10, iconCy + 20);
    ctx2d.quadraticCurveTo(iconCx - 18, iconCy, iconCx - 11, iconCy - 20);
    ctx2d.closePath();
    ctx2d.fill();

    // Mini QR code grid
    const qrX = w - 100;
    const qrY = 222;
    const cell = 7;
    ctx2d.fillStyle = pal.cardInk;
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(qrX - 4, qrY - 4, cell * 7 + 8, cell * 7 + 8);
    const pattern = [
      [1, 1, 1, 0, 1, 1, 1],
      [1, 0, 1, 1, 1, 0, 1],
      [1, 1, 1, 0, 1, 1, 1],
      [0, 1, 0, 1, 0, 1, 0],
      [1, 1, 1, 1, 0, 0, 1],
      [1, 0, 1, 0, 1, 1, 0],
      [1, 1, 1, 0, 1, 0, 1]
    ];
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (pattern[r][c]) {
          ctx2d.fillRect(qrX + c * cell, qrY + r * cell, cell - 1, cell - 1);
        }
      }
    }
  }, { width: 512, height: 320, roughness: 0.42, metalness: 0.04, transparent: false });

  mountSurfaceDecal('plaque_info_decal', infoPlate, matLabelDecal, [L.plateW * 0.96, L.plateH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueHead
  });

  // Chunky brass bottom ledge & 4 corner standoff pins
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.012 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.6));
  const bottomLedge = markNamedPart(makeMesh('plaque_bottom_ledge', ledgeGeo, matMetal));
  bottomLedge.position.set(0, -L.boardH * 0.5 + 0.004 * S, L.boardD * 0.5 + 0.012 * S);
  plaqueHead.add(bottomLedge);
  ledgeGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt * 1.12, 0.010 * S], [L.rBolt * 0.72, 0.016 * S], [0, 0.017 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`plaque_standoff_${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(
        sx * (L.boardW * 0.5 - L.frameBorder * 0.52),
        sy * (L.boardH * 0.5 - L.frameBorder * 0.52),
        L.boardD * 0.5 + 0.012 * S
      );
      plaqueHead.add(bolt);
    }
  }
  boltGeo.dispose();

  // Rear Service Plate & Screws (BACK 3/4 Polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.56, L.boardH * 0.54, 0.012 * S, 0.005 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('rear_access_plate', rearPlateGeo, matDarkMetal));
  rearPlate.position.set(0, 0, -L.boardD * 0.5 - 0.003 * S);
  plaqueHead.add(rearPlate);
  rearPlateGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [idx, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const screw = makeMesh(`rear_screw_${idx}`, screwGeo, matMetal);
    screw.position.set(sx * L.boardW * 0.23, sy * L.boardH * 0.21, -L.boardD * 0.5 - 0.008 * S);
    plaqueHead.add(screw);
  }
  screwGeo.dispose();

  // 4. Optional Overhead Brass Reading Lamp (Structure Knob #1)
  if (hasReadingLamp) {
    const lampSpan = L.plateW * 0.72;
    const lampArmX = lampSpan * 0.36;
    const lampY = L.boardH * 0.5 + 0.072 * S;
    const lampZ = 0.095 * S;

    const lampMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampSpan * 0.84, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const lampMount = markNamedPart(makeMesh('lamp_mount_block', lampMountGeo, matMetal));
    lampMount.position.set(0, L.boardH * 0.5 - 0.016 * S, -L.boardD * 0.5 - 0.004 * S);
    plaqueHead.add(lampMount);
    lampMountGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `lamp_arm_${tag}`,
        [sgn * lampArmX, L.boardH * 0.5 - 0.010 * S, -L.boardD * 0.45],
        [sgn * lampArmX, lampY, lampZ],
        0.0075 * S,
        matMetal,
        { parent: plaqueHead, embed: 0.010 * S }
      );
    }

    const hoodGeo = makeLatheProfile([
      [0, -lampSpan * 0.5],
      [L.rLampHood * 0.85, -lampSpan * 0.5],
      [L.rLampHood, -lampSpan * 0.45],
      [L.rLampHood, lampSpan * 0.45],
      [L.rLampHood * 0.85, lampSpan * 0.5],
      [0, lampSpan * 0.5]
    ], 12);
    const lampHood = markNamedPart(makeMesh('lamp_hood', hoodGeo, matMetal));
    lampHood.rotation.z = Math.PI * 0.5;
    lampHood.position.set(0, lampY, lampZ);
    plaqueHead.add(lampHood);
    hoodGeo.dispose();

    const ledGeo = makeRoundedBox(lampSpan * 0.86, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6);
    const lampLed = markNamedPart(makeMesh('lamp_led_strip', ledGeo, matGlow, false));
    lampLed.position.set(0, lampY - L.rLampHood * 0.72, lampZ - 0.006 * S);
    plaqueHead.add(lampLed);
    ledGeo.dispose();
  }

  // Apply ergonomic reading tilt to the entire plaque head (+Z face tilts upward toward viewer)
  plaqueHead.rotation.x = -L.tiltRad;

  // Diagonal brass support brace connecting column to underside of tilted plaque
  const braceLocalY = -L.boardH * 0.28;
  const braceLocalZ = -L.boardD * 0.48;
  const braceWorldY = L.headY + 0.022 * S + braceLocalY * Math.cos(L.tiltRad) + braceLocalZ * Math.sin(L.tiltRad);
  const braceWorldZ = L.headZ - braceLocalY * Math.sin(L.tiltRad) + braceLocalZ * Math.cos(L.tiltRad);
  makeStrutBetween(
    'rear_support_strut',
    [0, L.headY - 0.22 * S, 0],
    [0, braceWorldY, braceWorldZ],
    0.013 * S,
    matMetal,
    { parent: animGroup, embed: 0.014 * S }
  );

  // 5. Optional Side-Mounted Audio-Guide & Braille Pod (Structure Knob #2, Macro Asymmetry)
  if (hasAudioGuide) {
    const podX = -L.rColBot - 0.095 * S;
    const podY = L.plinthTopY + L.colH * 0.62;
    const podZ = 0.032 * S;

    makeStrutBetween(
      'audio_mount_arm',
      [0, podY, 0],
      [podX, podY, podZ],
      0.014 * S,
      matMetal,
      { parent: animGroup, embed: 0.015 * S }
    );

    const podGroup = markNamedPart(makeGroup('audio_guide_pod'));
    podGroup.position.set(podX, podY, podZ);
    podGroup.rotation.y = 0.22;
    animGroup.add(podGroup);

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.044 * S, 0.012 * S, 2, 2.5));
    const podBody = markNamedPart(makeMesh('audio_pod_body', podGeo, matDarkMetal));
    podGroup.add(podBody);
    podGeo.dispose();

    const podTrimGeo = makeRoundedBox(0.088 * S, 0.132 * S, 0.010 * S, 0.004 * S, 1, 2.6);
    const podTrim = makeMesh('audio_pod_faceplate', podTrimGeo, matMetal);
    podTrim.position.set(0, 0, 0.020 * S);
    podGroup.add(podTrim);
    podTrimGeo.dispose();

    const btnGeo = makeLatheProfile([
      [0, 0], [L.rBtn, 0], [L.rBtn, 0.010 * S], [L.rBtn * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const [bIdx, by] of [[1, 0.032 * S], [2, 0.0], [3, -0.032 * S]]) {
      const btn = makeMesh(`audio_btn_${bIdx}`, btnGeo, bIdx === 1 ? matVelvet : matBase);
      btn.rotation.x = Math.PI * 0.5;
      btn.position.set(-0.018 * S, by, 0.023 * S);
      podGroup.add(btn);
    }
    btnGeo.dispose();

    const ledDot = makeMesh('audio_status_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
    ledDot.position.set(0.022 * S, 0.044 * S, 0.025 * S);
    podGroup.add(ledDot);

    const speakerGeo = makeRoundedBox(0.028 * S, 0.052 * S, 0.008 * S, 0.003 * S, 1, 2.6);
    const speakerGrille = makeMesh('audio_speaker_grille', speakerGeo, matDarkMetal);
    speakerGrille.position.set(0.020 * S, -0.014 * S, 0.024 * S);
    podGroup.add(speakerGrille);
    speakerGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headY + L.boardH * 0.52 * Math.cos(L.tiltRad) + (hasReadingLamp ? 0.08 * S : 0), L.headZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_museum_label_plaque',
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