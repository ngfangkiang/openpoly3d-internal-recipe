// Asset: viking_rune_pillar | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Sculpted Nordic runestone monolith on a stepped diorama plinth with glowing Elder Futhark tablets, forged iron bands, and optional offering brazier & war-banner.
export const meta = {
  id: 'viking_rune_pillar',
  name: 'Viking Rune Pillar',
  pack: 'viking_nordic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_monument', 'night_glow', 'customizable_colorway'],
  sceneTags: ['viking', 'nordic', 'rune', 'pillar', 'monolith', 'stone', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Offering spot in front of the runestone dais for ritual props or quest pickups',
    roof_mount: 'Summit of the rune keystone crown for status VFX or perched creatures'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fjord_granite',
      options: ['fjord_granite', 'frost_basalt', 'mossy_barrow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasBraziersAndBanner: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fjord Granite Runestone',
      values: { colorway: 'fjord_granite', accentColor: '', pillarHeight: 3.2, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Waystone',
      values: { colorway: 'mossy_barrow', accentColor: '', pillarHeight: 2.4, hasBraziersAndBanner: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Jarl Obelisk',
      values: { colorway: 'frost_basalt', accentColor: '', pillarHeight: 4.2, hasBraziersAndBanner: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Awakened Bifrost Pillar',
      values: { colorway: 'frost_basalt', accentColor: '#00E5FF', pillarHeight: 3.4, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Barrow Stone',
      values: { colorway: 'mossy_barrow', accentColor: '#FF9E2C', pillarHeight: 3.6, hasBraziersAndBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'viking_mead_hall',
    'nordic_longship_prow',
    'runic_offering_brazier',
    'viking_round_shield_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fjord_granite', 'frost_basalt', 'mossy_barrow'], 'fjord_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 2.4, 4.2, 3.2);
  const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, hasBraziersAndBanner, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    fjord_granite: {
      stone: '#7C8592', stoneDark: '#555E6B', timber: '#7A5130',
      moss: '#4D8E47', cloth: '#B83642', iron: '#3A424D', brass: '#D4A24C',
      glow: '#00E5FF', ember: '#FF9E2C'
    },
    frost_basalt: {
      stone: '#5E6878', stoneDark: '#3E4654', timber: '#63442C',
      moss: '#E6F0F8', cloth: '#2B5B9E', iron: '#323A46', brass: '#C7A05A',
      glow: '#38D9FF', ember: '#FF8A2B'
    },
    mossy_barrow: {
      stone: '#757E78', stoneDark: '#4F5752', timber: '#6B4829',
      moss: '#427E3E', cloth: '#346E4A', iron: '#3D4245', brass: '#C99642',
      glow: '#FF9E2C', ember: '#FF6B2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fjord_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.22 * S;
  const rPlinth = 1.28 * S;
  const daisW = 1.44 * S;
  const daisH = 0.24 * S;
  const daisD = 1.32 * S;
  const daisTopY = plinthH - 0.03 * S + daisH;
  const collarW = 1.04 * S;
  const collarH = 0.16 * S;
  const collarD = 0.88 * S;
  const collarTopY = daisTopY - 0.02 * S + collarH;
  const shaftW = 0.78 * S;
  const shaftD = 0.52 * S;
  const shaftTaper = 0.82;
  const crownH = 0.56 * S;
  const shaftH = Math.max(1.35 * S, pillarHeight * S - collarTopY - crownH + 0.09 * S);
  const shaftBotY = collarTopY - 0.04 * S;
  const shaftTopY = shaftBotY + shaftH;
  const crownTopY = shaftTopY - 0.05 * S + crownH;

  const L = strictLayout({
    S, plinthH, rPlinth, daisW, daisH, daisD, daisTopY,
    collarW, collarH, collarD, collarTopY,
    shaftW, shaftD, shaftTaper, shaftH, shaftBotY, shaftTopY, crownH, crownTopY
  });

  const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_rune_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.91, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matTimber = makeMat('mat_rune_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02
  });
  const matMoss = makeMat('mat_rune_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.85, metalness: 0.02
  });
  const matCloth = makeMat('mat_rune_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matIron = makeMat('mat_rune_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_rune_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.22, metalness: 0.06,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.50 : 0.38,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.38,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.50
  });

  const drawFrontRunes = (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#505B6B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#8FA0B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    const cx = w * 0.5;
    // Elder Futhark vertical sequence: Algiz, Ansuz, Othala, Tiwaz
    ctx2d.beginPath();
    // Top Algiz
    ctx2d.moveTo(cx, 78); ctx2d.lineTo(cx, 166);
    ctx2d.moveTo(cx, 118); ctx2d.lineTo(cx - 42, 82);
    ctx2d.moveTo(cx, 118); ctx2d.lineTo(cx + 42, 82);
    // Ansuz
    ctx2d.moveTo(cx - 24, 198); ctx2d.lineTo(cx - 24, 286);
    ctx2d.moveTo(cx - 24, 206); ctx2d.lineTo(cx + 34, 232);
    ctx2d.moveTo(cx - 24, 240); ctx2d.lineTo(cx + 34, 266);
    // Othala
    ctx2d.moveTo(cx, 312); ctx2d.lineTo(cx + 40, 352); ctx2d.lineTo(cx, 392);
    ctx2d.lineTo(cx - 40, 352); ctx2d.closePath();
    ctx2d.moveTo(cx - 12, 380); ctx2d.lineTo(cx - 38, 412);
    ctx2d.moveTo(cx + 12, 380); ctx2d.lineTo(cx + 38, 412);
    // Tiwaz
    ctx2d.moveTo(cx, 424); ctx2d.lineTo(cx, 470);
    ctx2d.moveTo(cx - 34, 448); ctx2d.lineTo(cx, 424); ctx2d.lineTo(cx + 34, 448);
    ctx2d.stroke();
  };

  const drawBackValknut = (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#505B6B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    const cx = w * 0.5;
    const cy = h * 0.48;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx2d.stroke();
    // Interlocked geometric Nordic triangles
    for (const [ox, oy] of [[0, -24], [-22, 16], [22, 16]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + ox, cy + oy - 36);
      ctx2d.lineTo(cx + ox + 32, cy + oy + 22);
      ctx2d.lineTo(cx + ox - 32, cy + oy + 22);
      ctx2d.closePath();
      ctx2d.stroke();
    }
    // Compass spokes
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 86, cy + Math.sin(a) * 86);
      ctx2d.lineTo(cx + Math.cos(a) * 106, cy + Math.sin(a) * 106);
      ctx2d.stroke();
    }
  };

  const matFrontRuneDecal = makeCanvasDecal('mat_rune_front_decal', drawFrontRunes, {
    width: 256, height: 512, roughness: 0.42, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matBackRuneDecal = makeCanvasDecal('mat_rune_back_decal', drawBackValknut, {
    width: 256, height: 512, roughness: 0.44, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fjord_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
    if (matByName.mat_rune_stone_dark) matByName.mat_rune_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_rune_timber) matByName.mat_rune_timber.color.set(p.timber);
    if (matByName.mat_rune_moss) matByName.mat_rune_moss.color.set(p.moss);
    if (matByName.mat_rune_cloth) matByName.mat_rune_cloth.color.set(p.cloth);
    if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
    if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rune_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rune_glow, gHex, 1.45);
    }
    if (matByName.mat_rune_ember) {
      matByName.mat_rune_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_rune_ember, p.ember, 0.38);
      setNightEmissive(matByName.mat_rune_ember, p.ember, 1.50);
    }
    if (matByName.mat_rune_front_decal) {
      setDayEmissive(matByName.mat_rune_front_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_rune_front_decal, gHex, 1.30);
    }
    if (matByName.mat_rune_back_decal) {
      setDayEmissive(matByName.mat_rune_back_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_rune_back_decal, gHex, 1.15);
    }
  });

  // 1. Stepped Diorama Plinth, Carved Dais & Collar
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.58],
    [L.rPlinth * 0.89, L.plinthH],
    [0, L.plinthH]
  ], 10);
  const plinthMesh = markNamedPart(makeMesh('pillar_plinth', plinthGeo, matStoneDark));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const daisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.05 * S, 2, 2.45, 0.90));
  const daisMesh = markNamedPart(makeMesh('pillar_dais', daisGeo, matStone));
  daisMesh.position.set(0, L.plinthH - 0.03 * S + L.daisH * 0.5, 0);
  animGroup.add(daisMesh);
  daisGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.04 * S, 2, 2.45, 0.92));
  const collarMesh = markNamedPart(makeMesh('pillar_collar', collarGeo, matStoneDark));
  collarMesh.position.set(0, L.daisTopY - 0.02 * S + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Perimeter standing border stones & moss/snow tufts clamped strictly inside plinth
  const rockAngles = [0.42, 1.38, 2.24, 3.05, 4.12, 5.45];
  for (const [ri, ang] of rockAngles.entries()) {
    const rDist = L.rPlinth * (0.76 + (ri % 2) * 0.06);
    const rx = Math.cos(ang) * rDist;
    const rz = Math.sin(ang) * rDist;
    const rSize = (0.14 + (ri % 3) * 0.035) * S;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rSize, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.18, scaleY: 0.78, scaleZ: 0.94, seed: 11 + ri * 7
    })));
    const rock = makeMesh(`plinth_boulder_${ri + 1}`, rockGeo, ri % 2 === 0 ? matStone : matStoneDark);
    rock.position.set(rx, L.plinthH + rSize * 0.42, rz);
    rock.rotation.set((rand() - 0.5) * 0.10, ang, (rand() - 0.5) * 0.10);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 6, amp: 0.10, scaleX: 1.4, scaleY: 0.36, scaleZ: 1.1, seed: 31 });
  for (const [mi, mx, my, mz] of [
    [1, 0.54 * S, L.daisTopY + 0.01 * S, -0.44 * S],
    [2, -0.56 * S, L.daisTopY + 0.01 * S, 0.46 * S],
    [3, 0.38 * S, L.plinthH + 0.02 * S, 0.86 * S],
    [4, -0.42 * S, L.plinthH + 0.02 * S, -0.82 * S]
  ]) {
    const moss = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = mi * 1.1;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // 2. Main Tapered Monolith Shaft & Side Buttress Ribs
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.07 * S, 2, 2.35, L.shaftTaper));
  const shaftMesh = markNamedPart(makeMesh('rune_monolith_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const evalShaftHalfW = (y) => L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0.5));
  const evalShaftHalfD = (y) => L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0.5));

  const ribH = L.shaftH * 0.72;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, ribH, 0.16 * S, 0.024 * S, 2, 2.45, 0.84));
  for (const sgn of [-1, 1]) {
    const ribY = L.shaftBotY + ribH * 0.5 + 0.06 * S;
    const rib = makeMesh(`monolith_side_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matStoneDark);
    rib.position.set(sgn * (evalShaftHalfW(ribY) + 0.015 * S), ribY, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Front (+Z) & Back (-Z) Carved Recessed Rune Tablets
  const tabW = L.shaftW * 0.54;
  const tabH = L.shaftH * 0.60;
  const tabD = 0.12 * S;
  const tabRecess = 0.036 * S;
  const tabBotY = L.shaftBotY + L.shaftH * 0.18;
  const tabMidY = tabBotY + tabH * 0.5;
  const zWallAtTabBot = evalShaftHalfD(tabBotY);

  const frontTabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(tabW, tabH, tabD, 0.048 * S, tabRecess, 0.014 * S, { upAxis: '+z' }));
  const frontTablet = markNamedPart(makeMesh('rune_tablet_front', frontTabGeo, matStoneDark));
  frontTablet.position.set(0, tabMidY, zWallAtTabBot + 0.016 * S);
  animGroup.add(frontTablet);
  frontTabGeo.dispose();

  mountSurfaceDecal('rune_front_glyphs', frontTablet, matFrontRuneDecal, [tabW * 0.78, tabH * 0.86], {
    face: '+z', insideRecess: true, recessDepth: tabRecess, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const backTabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(tabW * 0.94, tabH * 0.94, tabD, 0.045 * S, tabRecess, 0.014 * S, { upAxis: '-z' }));
  const backTablet = markNamedPart(makeMesh('rune_tablet_back', backTabGeo, matStoneDark));
  backTablet.position.set(0, tabMidY, -(zWallAtTabBot + 0.016 * S));
  animGroup.add(backTablet);
  backTabGeo.dispose();

  mountSurfaceDecal('rune_back_valknut', backTablet, matBackRuneDecal, [tabW * 0.72, tabH * 0.80], {
    face: '-z', insideRecess: true, recessDepth: tabRecess, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Forged Iron Binding Bands & Chunky Rivets
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const [bIdx, frac] of [[1, 0.10], [2, 0.86]]) {
    const by = L.shaftBotY + L.shaftH * frac;
    const bw = evalShaftHalfW(by) * 2 + 0.064 * S;
    const bd = evalShaftHalfD(by) * 2 + 0.064 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.095 * S, bd, 0.018 * S, 2, 2.5));
    const band = markNamedPart(makeMesh(`monolith_iron_band_${bIdx}`, bandGeo, matIron));
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`band_${bIdx}_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (bw * 0.34), by, sz * (bd * 0.5 + 0.006 * S));
        animGroup.add(riv);
      }
    }
  }
  rivetGeo.dispose();

  // 5. Stepped Viking Gable Capstone, Curved Iron Horns & Rune Keystone Crystal
  const topW = L.shaftW * L.shaftTaper;
  const topD = L.shaftD * L.shaftTaper;
  const capPts = [
    [-topW * 0.62, 0],
    [-topW * 0.68, L.crownH * 0.32],
    [-topW * 0.44, L.crownH * 0.62],
    [-topW * 0.24, L.crownH * 0.94],
    [0, L.crownH],
    [topW * 0.24, L.crownH * 0.94],
    [topW * 0.44, L.crownH * 0.62],
    [topW * 0.68, L.crownH * 0.32],
    [topW * 0.62, 0]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, topD + 0.08 * S, 0.028 * S, {
    axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('monolith_capstone', crownGeo, matStone));
  crownMesh.position.set(0, L.shaftTopY - 0.05 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  for (const sgn of [-1, 1]) {
    const hornPts = [
      [sgn * topW * 0.46, L.shaftTopY + L.crownH * 0.48, 0],
      [sgn * (topW * 0.68), L.shaftTopY + L.crownH * 0.72, 0],
      [sgn * (topW * 0.56), L.crownTopY + 0.16 * S, 0],
      [sgn * (topW * 0.30), L.crownTopY + 0.28 * S, 0]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.044 * S, 0.036 * S, 0.026 * S, 0.012 * S], 10, 8);
    const horn = makeMesh(`crown_iron_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matIron);
    animGroup.add(horn);
    hornGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY + 0.14 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.65 }
  }));
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.20 * S],
    [0.12 * S, -0.20 * S],
    [0.15 * S, -0.10 * S],
    [0.10 * S, -0.06 * S],
    [0, -0.06 * S]
  ], 10));
  const cradleMesh = makeMesh('crown_crystal_cradle', cradleGeo, matBrass);
  cradleMesh.position.set(0, 0, 0);
  corePivot.add(cradleMesh);
  cradleGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.13 * S, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const crystalMesh = markNamedPart(makeMesh('rune_keystone_crystal', crystalGeo, matGlow, false));
  crystalMesh.position.set(0, 0.06 * S, 0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // 6. Optional Hero Asymmetry: Iron Offering Brazier (+X), Nordic War-Banner & Shield (-X)
  if (hasBraziersAndBanner) {
    // Left (+X) Tripod Offering Brazier strictly inside plinth footprint
    const bx = 0.82 * S;
    const bz = 0.36 * S;
    const brazierH = 0.66 * S;
    const rBowl = 0.19 * S;
    for (let li = 0; li < 3; li++) {
      const la = (li / 3) * Math.PI * 2 + 0.4;
      makeStrutBetween(
        `brazier_leg_${li + 1}`,
        [bx + Math.cos(la) * 0.14 * S, L.plinthH - 0.02 * S, bz + Math.sin(la) * 0.14 * S],
        [bx + Math.cos(la) * 0.09 * S, L.plinthH + brazierH - 0.08 * S, bz + Math.sin(la) * 0.09 * S],
        [0.022 * S, 0.018 * S],
        matIron,
        { parent: animGroup, embed: 0.02 * S }
      );
    }
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rBowl * 0.48, 0.02 * S],
      [rBowl, 0.12 * S],
      [rBowl * 1.06, 0.18 * S],
      [rBowl * 0.84, 0.18 * S],
      [rBowl * 0.72, 0.09 * S],
      [0, 0.08 * S]
    ], 12));
    const bowlMesh = markNamedPart(makeMesh('offering_brazier_bowl', bowlGeo, matIron));
    bowlMesh.position.set(bx, L.plinthH + brazierH - 0.14 * S, bz);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = makeSmoothBlob(rBowl * 0.68, { wSeg: 10, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 41 });
    const emberMesh = makeMesh('brazier_ember_bed', emberGeo, matEmber, false);
    emberMesh.position.set(bx, L.plinthH + brazierH + 0.01 * S, bz);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    // Right (-X) Viking War-Banner Pole, Crossbar & Draped Banner
    const px = -0.84 * S;
    const pz = -0.14 * S;
    const poleH = Math.min(L.shaftTopY * 0.84, 2.35 * S);
    makeStrutBetween(
      'viking_banner_pole',
      [px, L.plinthH - 0.03 * S, pz],
      [px, L.plinthH + poleH, pz],
      [0.034 * S, 0.026 * S],
      matTimber,
      { parent: animGroup, embed: 0.02 * S }
    );
    const spearGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.052 * S, 0.22 * S, 4)));
    const spearTip = makeMesh('banner_spear_finial', spearGeo, matIron);
    spearTip.position.set(px, L.plinthH + poleH + 0.10 * S, pz);
    animGroup.add(spearTip);
    spearGeo.dispose();

    const barY = L.plinthH + poleH - 0.18 * S;
    makeStrutBetween(
      'banner_crossbar',
      [px - 0.26 * S, barY, pz + 0.02 * S],
      [px + 0.26 * S, barY, pz + 0.02 * S],
      0.018 * S,
      matIron,
      { parent: animGroup, embed: 0.02 * S }
    );

    const bannerW = 0.44 * S;
    const bannerH = 0.96 * S;
    const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.016 * S, {
      segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      pleatAmp: 0.016 * S, pleatCount: 2, curveZ: 0.04 * S, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('viking_war_banner', bannerGeo, matCloth));
    bannerMesh.position.set(px, barY - 0.01 * S, pz + 0.03 * S);
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    // Propped Nordic Round Shield leaning against front-right dais face
    const rShield = 0.28 * S;
    const shieldGeo = makeLatheProfile([
      [0, -0.024 * S],
      [rShield, -0.024 * S],
      [rShield, 0.024 * S],
      [0, 0.024 * S]
    ], 14);
    const shieldMesh = markNamedPart(makeMesh('propped_viking_shield', shieldGeo, matTimber));
    shieldMesh.position.set(-0.56 * S, L.plinthH + rShield * 0.92, L.daisD * 0.5 + 0.10 * S);
    shieldMesh.rotation.set(Math.PI * 0.5 - 0.26, 0.28, 0);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.078 * S, 10, 8));
    const bossMesh = makeMesh('viking_shield_boss', bossGeo, matBrass);
    bossMesh.position.set(0, 0.026 * S, 0);
    bossMesh.scale.set(1, 0.58, 1);
    shieldMesh.add(bossMesh);
    bossGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(rShield - 0.012 * S, 0.022 * S, 8, 18);
    const rimMesh = makeMesh('viking_shield_rim', rimGeo, matIron);
    rimMesh.rotation.x = Math.PI * 0.5;
    shieldMesh.add(rimMesh);
    rimGeo.dispose();
  } else {
    // Asymmetric companion waystone marker when brazier & banner are disabled
    const markerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.64 * S, 0.20 * S, 0.04 * S, 2, 2.35, 0.78));
    const marker = markNamedPart(makeMesh('companion_waystone', markerGeo, matStone));
    marker.position.set(-0.74 * S, L.plinthH + 0.29 * S, 0.36 * S);
    marker.rotation.set(0.04, 0.38, -0.08);
    animGroup.add(marker);
    markerGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.daisD * 0.5 + 0.24 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.34 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, daisMesh], {
    name: 'col_pillar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([shaftMesh, crownMesh], {
    name: 'col_pillar_monolith',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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