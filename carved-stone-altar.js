// Asset: carved_stone_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted dungeon ritual altar with stepped dais, recessed rune friezes, flanking braziers, and arcane relic core.
// 4-view polish: carved front/back reliefs, side ring niches, corner pilasters, beeswax candles, and day/night runes.

export const meta = {
  id: 'carved_stone_altar',
  name: 'Carved Stone Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_station', 'emissive_runes', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'stone', 'carved', 'ritual', 'fantasy', 'shrine', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the altar capstone for relics, grimoires, or ritual offerings',
    front_entry: 'Front approach tile in front of the carved altar threshold',
    slot_1: 'Left tabletop ritual offering slot for candles, chalices, or scrolls',
    slot_2: 'Right tabletop ritual offering slot for candles, chalices, or scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'obsidian_sanctum', 'sunbleached_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRelicOrb: {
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
      label: 'Mossy Granite Altar',
      values: { colorway: 'mossy_granite', accentColor: '', altarWidth: 1.56, hasBraziers: true, hasRelicOrb: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ruined Shrine',
      values: { colorway: 'sunbleached_temple', accentColor: '', altarWidth: 1.20, hasBraziers: false, hasRelicOrb: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Obsidian Sanctum',
      values: { colorway: 'obsidian_sanctum', accentColor: '#FF9E2C', altarWidth: 1.95, hasBraziers: true, hasRelicOrb: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Midnight Altar',
      values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', altarWidth: 1.60, hasBraziers: true, hasRelicOrb: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sun Temple Reliquary',
      values: { colorway: 'sunbleached_temple', accentColor: '#FF3B6B', altarWidth: 1.45, hasBraziers: false, hasRelicOrb: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_offering_brazier',
    'carved_rune_pillar',
    'ceremonial_chalice',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_sanctum', 'sunbleached_temple'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.20, 1.95, 1.56);
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const hasRelicOrb = options.hasRelicOrb !== undefined ? Boolean(options.hasRelicOrb) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasBraziers, hasRelicOrb, nightMode, scale: scaleVal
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
    mossy_granite: {
      stone: '#7A828E', trimStone: '#58606B', bronze: '#C89B4B', iron: '#3A414A',
      cloth: '#3B6E52', wax: '#F2E7CF', rune: '#00E5FF', ember: '#FF9E2C'
    },
    obsidian_sanctum: {
      stone: '#3E4350', trimStone: '#282C36', bronze: '#D4A24C', iron: '#2C3038',
      cloth: '#7C293B', wax: '#E8DCC6', rune: '#FF3B6B', ember: '#FF8C24'
    },
    sunbleached_temple: {
      stone: '#C6B497', trimStone: '#9E8B6E', bronze: '#D8A648', iron: '#4E463E',
      cloth: '#2F5FA8', wax: '#FFF6E5', rune: '#FF9E2C', ember: '#FFB338'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const runeHex = resolveHex(accentColor, pal.rune);
  const emberHex = pal.ember;

  const S = scaleVal;
  const step1W = (altarWidth + 0.44) * S;
  const step1D = 1.22 * S;
  const step1H = 0.13 * S;
  const step2W = (altarWidth + 0.18) * S;
  const step2D = 0.96 * S;
  const step2H = 0.12 * S;
  const daisTopY = step1H + step2H;

  const bodyW = (altarWidth - 0.16) * S;
  const bodyD = 0.68 * S;
  const bodyH = 0.60 * S;
  const corniceH = 0.065 * S;
  const slabW = (altarWidth + 0.08) * S;
  const slabD = 0.84 * S;
  const slabH = 0.135 * S;
  const tableTopY = daisTopY + bodyH + corniceH + slabH;

  const pilasterW = 0.175 * S;
  const pilasterH = bodyH + 0.02 * S;
  const rOrb = 0.11 * S;
  const cradleBaseH = 0.11 * S;
  const orbCenterY = tableTopY + cradleBaseH + 0.18 * S;

  const rBrazierBase = 0.135 * S;
  const brazierX = step1W * 0.5 + rBrazierBase + 0.03 * S;
  const brazierZ = 0.14 * S;
  const brazierBaseH = 0.48 * S;
  const brazierBowlY = brazierBaseH + 0.15 * S;

  const L = strictLayout({
    S, step1W, step1D, step1H, step2W, step2D, step2H, daisTopY,
    bodyW, bodyD, bodyH, corniceH, slabW, slabD, slabH, tableTopY,
    pilasterW, pilasterH, rOrb, cradleBaseH, orbCenterY,
    rBrazierBase, brazierX, brazierZ, brazierBaseH, brazierBowlY
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
  });
  const matTrimStone = makeMat('mat_altar_trim_stone', 'secondary_trim', {
    color: pal.trimStone, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle', aoMode: 'warm'
  });
  const matBronze = makeMat('mat_altar_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_altar_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matRune = makeMat('mat_altar_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_altar_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.50
  });

  const matFriezeDecal = makeCanvasDecal('mat_altar_frieze_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(32, 36, 44, 0.55)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 34);
    ctx2d.lineTo(cx + 28, cy);
    ctx2d.lineTo(cx, cy + 34);
    ctx2d.lineTo(cx - 28, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.stroke();
    for (const sx of [-1, 1]) {
      const rx = cx + sx * 66;
      ctx2d.beginPath();
      ctx2d.moveTo(rx, cy - 28);
      ctx2d.lineTo(rx, cy + 28);
      ctx2d.moveTo(rx - sx * 16, cy - 12);
      ctx2d.lineTo(rx, cy - 26);
      ctx2d.lineTo(rx + sx * 16, cy - 12);
      ctx2d.moveTo(rx - sx * 14, cy + 12);
      ctx2d.lineTo(rx + sx * 14, cy + 12);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 128, roughness: 0.42, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSealDecal = makeCanvasDecal('mat_altar_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.44;
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * Math.PI * 2;
      const a1 = ((i + 2) / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rad * 0.76, cy + Math.sin(a0) * rad * 0.76);
      ctx2d.lineTo(cx + Math.cos(a1) * rad * 0.76, cy + Math.sin(a1) * rad * 0.76);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.22,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.10 : 0.14,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_trim_stone) matByName.mat_altar_trim_stone.color.set(p.trimStone);
    if (matByName.mat_altar_bronze) matByName.mat_altar_bronze.color.set(p.bronze);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
    if (matByName.mat_altar_rune) {
      matByName.mat_altar_rune.color.set(rColor);
      setDayEmissive(matByName.mat_altar_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_altar_rune, rColor, 1.45);
    }
    if (matByName.mat_altar_ember) {
      matByName.mat_altar_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_altar_ember, p.ember, 0.42);
      setNightEmissive(matByName.mat_altar_ember, p.ember, 1.50);
    }
    if (matByName.mat_altar_frieze_decal) {
      setDayEmissive(matByName.mat_altar_frieze_decal, rColor, 0.16);
      setNightEmissive(matByName.mat_altar_frieze_decal, rColor, 1.15);
    }
    if (matByName.mat_altar_seal_decal) {
      setDayEmissive(matByName.mat_altar_seal_decal, rColor, 0.14);
      setNightEmissive(matByName.mat_altar_seal_decal, rColor, 1.10);
    }
  });

  const altarGroup = makeGroup('altar_structure');
  animGroup.add(altarGroup);

  // 1. Stepped Stone Dais & Front Approach Threshold
  const dais1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.024 * S, 2, smoothVal));
  const dais1Mesh = markNamedPart(makeMesh('altar_dais_lower', dais1Geo, matTrimStone));
  dais1Mesh.position.set(0, L.step1H * 0.5, 0);
  altarGroup.add(dais1Mesh);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.020 * S, 2, smoothVal));
  const dais2Mesh = markNamedPart(makeMesh('altar_dais_upper', dais2Geo, matStone));
  dais2Mesh.position.set(0, L.step1H + L.step2H * 0.5, 0);
  altarGroup.add(dais2Mesh);
  dais2Geo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.62, L.step1H * 0.88, 0.24 * S, 0.018 * S, 2, smoothVal));
  const frontStep = markNamedPart(makeMesh('altar_front_threshold', frontStepGeo, matStone));
  frontStep.position.set(0, L.step1H * 0.44, L.step1D * 0.5 + 0.08 * S);
  frontStep.rotation.y = (rand() - 0.5) * 0.02;
  altarGroup.add(frontStep);
  frontStepGeo.dispose();

  const stepTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.step1H * 0.96, 0.22 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`altar_threshold_cheek_${sx > 0 ? 'l' : 'r'}`, stepTrimGeo, matTrimStone);
    cheek.position.set(sx * (L.bodyW * 0.31 + 0.055 * S), L.step1H * 0.48, L.step1D * 0.5 + 0.06 * S);
    altarGroup.add(cheek);
  }
  stepTrimGeo.dispose();

  // 2. Main Sculpted Altar Block, Recessed Front/Back Reliefs & Side Niches
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 2, smoothVal, 0.96));
  const bodyMesh = markNamedPart(makeMesh('altar_core_block', bodyGeo, matStone));
  bodyMesh.position.set(0, L.daisTopY + L.bodyH * 0.5, 0);
  altarGroup.add(bodyMesh);
  bodyGeo.dispose();

  const friezeW = L.bodyW * 0.58;
  const friezeH = L.bodyH * 0.64;
  const friezeD = 0.062 * S;
  const recessD = 0.030 * S;
  const frontPanelGeo = makeRecessedPanel(friezeW, friezeH, friezeD, 0.040 * S, recessD, 0.010 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('altar_front_relief', frontPanelGeo, matTrimStone));
  frontPanel.position.set(0, L.daisTopY + L.bodyH * 0.52, L.bodyD * 0.5 + 0.014 * S);
  altarGroup.add(frontPanel);
  frontPanelGeo.dispose();

  mountSurfaceDecal('altar_front_rune_decal', frontPanel, matFriezeDecal, [friezeW - 0.092 * S, friezeH - 0.092 * S], {
    face: '+z', insideRecess: true, recessDepth: recessD, surfaceOffset: 0.0045 * S, parent: altarGroup
  });

  const backPanelGeo = makeRecessedPanel(friezeW, friezeH, friezeD, 0.040 * S, recessD, 0.010 * S, { upAxis: '-z' });
  const backPanel = markNamedPart(makeMesh('altar_back_relief', backPanelGeo, matTrimStone));
  backPanel.position.set(0, L.daisTopY + L.bodyH * 0.52, -(L.bodyD * 0.5 + 0.014 * S));
  altarGroup.add(backPanel);
  backPanelGeo.dispose();

  mountSurfaceDecal('altar_back_rune_decal', backPanel, matFriezeDecal, [friezeW - 0.092 * S, friezeH - 0.092 * S], {
    face: '-z', insideRecess: true, recessDepth: recessD, surfaceOffset: 0.0045 * S, parent: altarGroup
  });

  const sideBossGeo = makeLatheProfile([[0, -0.018 * S], [0.052 * S, -0.018 * S], [0.046 * S, 0.014 * S], [0, 0.022 * S]], 10);
  const sideRingGeo = new THREE.TorusGeometry(0.064 * S, 0.012 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideNicheGeo = makeRecessedPanel(0.055 * S, L.bodyH * 0.54, L.bodyD * 0.48, 0.036 * S, 0.024 * S, 0.008 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sideNiche = makeMesh(`altar_side_niche_${sideTag}`, sideNicheGeo, matTrimStone);
    sideNiche.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.daisTopY + L.bodyH * 0.52, 0);
    altarGroup.add(sideNiche);
    sideNicheGeo.dispose();

    const boss = makeMesh(`altar_side_boss_${sideTag}`, sideBossGeo, matBronze);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.bodyW * 0.5 + 0.020 * S), L.daisTopY + L.bodyH * 0.55, 0);
    altarGroup.add(boss);

    const ring = makeMesh(`altar_side_ring_${sideTag}`, sideRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.bodyW * 0.5 + 0.038 * S), L.daisTopY + L.bodyH * 0.46, 0);
    altarGroup.add(ring);
  }
  sideBossGeo.dispose();
  sideRingGeo.dispose();

  // 3. Four Sculpted Corner Pilasters with Capitals & Bronze Clamps
  const pilasterShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.pilasterH, L.pilasterW, 0.016 * S, 2, smoothVal, 0.94));
  const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.038 * S, 0.056 * S, L.pilasterW + 0.038 * S, 0.010 * S, 1, 2.5, 1.06));
  const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.036 * S, 0.058 * S, L.pilasterW + 0.036 * S, 0.010 * S, 1, 2.5, 0.94));
  const clampBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.022 * S, 0.034 * S, L.pilasterW + 0.022 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.bodyW * 0.5 - L.pilasterW * 0.28);
      const pz = sz * (L.bodyD * 0.5 - L.pilasterW * 0.28);

      const shaft = makeMesh(`altar_pilaster_${tag}`, pilasterShaftGeo, matTrimStone);
      shaft.position.set(px, L.daisTopY + L.pilasterH * 0.5, pz);
      altarGroup.add(shaft);

      const pBase = makeMesh(`altar_pilaster_base_${tag}`, pilasterBaseGeo, matStone);
      pBase.position.set(px, L.daisTopY + 0.029 * S, pz);
      altarGroup.add(pBase);

      const pCap = makeMesh(`altar_pilaster_cap_${tag}`, pilasterCapGeo, matStone);
      pCap.position.set(px, L.daisTopY + L.bodyH - 0.022 * S, pz);
      altarGroup.add(pCap);

      const band = makeMesh(`altar_pilaster_band_${tag}`, clampBandGeo, matBronze);
      band.position.set(px, L.daisTopY + L.bodyH * 0.52, pz);
      altarGroup.add(band);

      const rivet = makeMesh(`altar_pilaster_rivet_${tag}`, rivetGeo, matBronze);
      rivet.position.set(px + sx * (L.pilasterW * 0.5 + 0.012 * S), L.daisTopY + L.bodyH * 0.52, pz + sz * (L.pilasterW * 0.5 + 0.012 * S));
      altarGroup.add(rivet);
    }
  }
  pilasterShaftGeo.dispose();
  pilasterCapGeo.dispose();
  pilasterBaseGeo.dispose();
  clampBandGeo.dispose();
  rivetGeo.dispose();

  // 4. Stepped Cornice, Heavy Capstone Slab & Corner Stone Horn Finials
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.14 * S, L.corniceH, L.bodyD + 0.12 * S, 0.014 * S, 2, smoothVal, 1.07));
  const corniceMesh = markNamedPart(makeMesh('altar_cornice', corniceGeo, matTrimStone));
  corniceMesh.position.set(0, L.daisTopY + L.bodyH + L.corniceH * 0.5, 0);
  altarGroup.add(corniceMesh);
  corniceGeo.dispose();

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.024 * S, 2, smoothVal, 1.03));
  const slabMesh = markNamedPart(makeMesh('altar_capstone_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.tableTopY - L.slabH * 0.5, 0);
  altarGroup.add(slabMesh);
  slabGeo.dispose();

  const sealDiam = Math.min(L.slabW, L.slabD) * 0.54;
  mountSurfaceDecal('altar_top_seal_decal', slabMesh, matSealDecal, [sealDiam, sealDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: altarGroup
  });

  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0], [0.065 * S, 0], [0.055 * S, 0.055 * S], [0.015 * S, 0.095 * S], [-0.045 * S, 0.075 * S]],
    0.095 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const horn = makeMesh(`altar_corner_horn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hornGeo, matTrimStone);
      horn.position.set(sx * (L.slabW * 0.5 - 0.065 * S), L.tableTopY - 0.015 * S, sz * (L.slabD * 0.5 - 0.065 * S));
      horn.rotation.y = (sx < 0 ? Math.PI : 0) + (sz < 0 ? sx * 0.25 : -sx * 0.25);
      altarGroup.add(horn);
    }
  }
  hornGeo.dispose();

  // 5. Asymmetric Tabletop Ritual Accents (Beeswax Candle Cluster + Ancient Scroll)
  const flameGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.012 * S], [0.008 * S, 0.032 * S], [0, 0.048 * S]], 8);
  const candleSpecs = [
    { name: 'altar_candle_tall', x: -L.slabW * 0.34, z: -L.slabD * 0.22, h: 0.145 * S, r: 0.026 * S },
    { name: 'altar_candle_mid',  x: -L.slabW * 0.27, z: -L.slabD * 0.14, h: 0.095 * S, r: 0.022 * S },
    { name: 'altar_candle_low',  x:  L.slabW * 0.34, z:  L.slabD * 0.20, h: 0.082 * S, r: 0.024 * S }
  ];
  for (const cs of candleSpecs) {
    const cGeo = makeLatheProfile([
      [0, 0], [cs.r * 1.18, 0], [cs.r * 1.05, cs.h * 0.18],
      [cs.r, cs.h * 0.88], [cs.r * 1.12, cs.h * 0.96], [cs.r * 0.72, cs.h], [0, cs.h - 0.008 * S]
    ], 10);
    const cMesh = makeMesh(cs.name, cGeo, matWax);
    cMesh.position.set(cs.x, L.tableTopY - 0.006 * S, cs.z);
    cMesh.rotation.z = (rand() - 0.5) * 0.05;
    altarGroup.add(cMesh);
    cGeo.dispose();

    const fMesh = makeMesh(`${cs.name}_flame`, flameGeo, matEmber, false);
    fMesh.position.set(cs.x, L.tableTopY + cs.h - 0.006 * S, cs.z);
    altarGroup.add(fMesh);
  }
  flameGeo.dispose();

  const rScroll = 0.024 * S;
  const scrollGeo = makeLatheProfile([
    [0, -0.11 * S], [rScroll * 0.82, -0.11 * S], [rScroll * 0.82, -0.095 * S],
    [rScroll, -0.09 * S], [rScroll, 0.09 * S], [rScroll * 0.82, 0.095 * S],
    [rScroll * 0.82, 0.11 * S], [0, 0.11 * S]
  ], 10);
  const scrollMesh = markNamedPart(makeMesh('altar_ritual_scroll', scrollGeo, matWax));
  scrollMesh.rotation.set(0, 0.42, Math.PI * 0.5);
  scrollMesh.position.set(L.slabW * 0.30, L.tableTopY + rScroll - 0.004 * S, -L.slabD * 0.18);
  altarGroup.add(scrollMesh);
  scrollGeo.dispose();

  const scrollBandGeo = new THREE.TorusGeometry(rScroll + 0.003 * S, 0.005 * S, 6, 12);
  const scrollBand = makeMesh('altar_scroll_band', scrollBandGeo, matCloth);
  scrollBand.rotation.set(0, 0.42 + Math.PI * 0.5, 0);
  scrollBand.position.set(L.slabW * 0.30, L.tableTopY + rScroll - 0.004 * S, -L.slabD * 0.18);
  altarGroup.add(scrollBand);
  scrollBandGeo.dispose();

  // 6. Optional Relic Cradle, Draped Runner Tabs & Levitating Arcane Core
  if (hasRelicOrb) {
    const runnerTopGeo = makeRoundedBox(0.32 * S, 0.018 * S, L.slabD + 0.032 * S, 0.006 * S, 1, 2.4);
    const runnerTop = markNamedPart(makeMesh('altar_cloth_runner_top', runnerTopGeo, matCloth));
    runnerTop.position.set(0, L.tableTopY + 0.005 * S, 0);
    altarGroup.add(runnerTop);
    runnerTopGeo.dispose();

    const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.15 * S, 0], [0.15 * S, 0], [0.135 * S, -0.105 * S], [0, -0.145 * S], [-0.135 * S, -0.105 * S]],
      0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    for (const sz of [-1, 1]) {
      const apron = makeMesh(`altar_cloth_apron_${sz > 0 ? 'f' : 'b'}`, apronGeo, matCloth);
      apron.position.set(0, L.tableTopY + 0.004 * S, sz * (L.slabD * 0.5 + 0.016 * S));
      altarGroup.add(apron);
    }
    apronGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, 0], [0.16 * S, 0], [0.15 * S, 0.028 * S], [0.10 * S, 0.052 * S],
      [0.085 * S, 0.085 * S], [0.125 * S, L.cradleBaseH], [0, L.cradleBaseH]
    ], 12);
    const cradleBase = markNamedPart(makeMesh('altar_relic_cradle', cradleGeo, matBronze));
    cradleBase.position.set(0, L.tableTopY + 0.006 * S, 0);
    altarGroup.add(cradleBase);
    cradleGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const prongPts = [
        [ca * 0.10 * S, L.tableTopY + L.cradleBaseH - 0.01 * S, sa * 0.10 * S],
        [ca * 0.16 * S, L.tableTopY + L.cradleBaseH + 0.08 * S, sa * 0.16 * S],
        [ca * 0.145 * S, L.orbCenterY - 0.01 * S, sa * 0.145 * S]
      ];
      const prongGeo = makeTaperedTube(prongPts, [0.016 * S, 0.013 * S, 0.007 * S], 8, 6, { capEnds: true });
      const prong = makeMesh(`altar_cradle_prong_${i + 1}`, prongGeo, matBronze);
      altarGroup.add(prong);
      prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.028 * S, bobHz: 0.72 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0)));
    crystalGeo.scale(0.84, 1.38, 0.84);
    const crystalMesh = markNamedPart(makeMesh('altar_arcane_crystal', crystalGeo, matRune, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const ringOffset = makeOffsetGroup(corePivot, 'orb_ring_offset', { rot: [0.46, 0.28, -0.34] });
    const haloRingGeo = new THREE.TorusGeometry(L.rOrb * 1.48, 0.011 * S, 8, 20);
    const haloRing = makeMesh('altar_astrolabe_ring', haloRingGeo, matBronze, false);
    haloRing.userData.allowFloat = true;
    ringOffset.add(haloRing);
    haloRingGeo.dispose();
  }

  // 7. Optional Flanking Stone & Forged-Iron Braziers
  const brazierGroups = [];
  if (hasBraziers) {
    const pedGeo = makeLatheProfile([
      [0, 0], [L.rBrazierBase, 0], [L.rBrazierBase * 0.96, 0.06 * S],
      [L.rBrazierBase * 0.68, 0.11 * S], [L.rBrazierBase * 0.58, L.brazierBaseH - 0.08 * S],
      [L.rBrazierBase * 0.84, L.brazierBaseH - 0.03 * S], [L.rBrazierBase * 0.84, L.brazierBaseH], [0, L.brazierBaseH]
    ], 8);
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.065 * S, 0.01 * S], [0.145 * S, 0.075 * S], [0.165 * S, 0.115 * S],
      [0.145 * S, 0.125 * S], [0.115 * S, 0.085 * S], [0, 0.055 * S]
    ], 12);
    const emberGeo = makeFaceted(makeSmoothBlob(0.095 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.58, scaleZ: 1.05, seed: 19
    }));
    const brazierFlameGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0.035 * S], [0.038 * S, 0.105 * S], [0, 0.175 * S]
    ], 8);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bGrp = makeGroup(`altar_brazier_${sideTag}`);
      bGrp.position.set(sx * L.brazierX, 0, L.brazierZ);
      animGroup.add(bGrp);
      brazierGroups.push({ grp: bGrp, sideTag });

      const ped = markNamedPart(makeMesh(`brazier_pedestal_${sideTag}`, pedGeo, matTrimStone));
      bGrp.add(ped);

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${sideTag}`, bowlGeo, matIron));
      bowl.position.set(0, L.brazierBowlY, 0);
      bGrp.add(bowl);

      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + (sx > 0 ? 0.3 : -0.3);
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        makeStrutBetween(
          `brazier_strut_${sideTag}_${k + 1}`,
          [ca * L.rBrazierBase * 0.62, L.brazierBaseH - 0.01 * S, sa * L.rBrazierBase * 0.62],
          [ca * 0.132 * S, L.brazierBowlY + 0.068 * S, sa * 0.132 * S],
          [0.016 * S, 0.013 * S], matBronze, { embed: 0.018 * S, parent: bGrp }
        );
      }

      const embers = makeMesh(`brazier_embers_${sideTag}`, emberGeo, matEmber, false);
      embers.position.set(0, L.brazierBowlY + 0.088 * S, 0);
      bGrp.add(embers);

      const bFlame = makeMesh(`brazier_flame_${sideTag}`, brazierFlameGeo, matEmber, false);
      bFlame.position.set(0, L.brazierBowlY + 0.095 * S, 0);
      bGrp.add(bFlame);
    }

    pedGeo.dispose();
    bowlGeo.dispose();
    emberGeo.dispose();
    brazierFlameGeo.dispose();
  }

  // 8. Hardware Interface Sockets & Analytical Physics Colliders
  addSocket('top_stack', animGroup, [0, L.tableTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.step1D * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.slabW * 0.34, L.tableTopY, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.slabW * 0.34, L.tableTopY, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(altarGroup, {
    name: 'col_altar_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  for (const bg of brazierGroups) {
    addAutoCollider(bg.grp, {
      name: `col_brazier_${bg.sideTag}`,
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