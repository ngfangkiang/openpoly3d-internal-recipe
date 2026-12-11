// Asset: ritual_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Ancient stone ritual altar with stepped dais, fluted corner columns, recessed rune reliefs, asymmetric cloth runner, twin candelabras, and levitating arcane core.

export const meta = {
  id: 'ritual_altar',
  name: 'Ancient Ritual Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'shrine', 'ritual', 'stone', 'fantasy', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the altar mensa for relics, chalices, or arcane artifacts',
    slot_1: 'Left tabletop offering spot on the ceremonial runner',
    slot_2: 'Right tabletop offering spot for scrolls, candles, or potions',
    front_entry: 'Front ritual standing spot at the base of the altar step'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_temple',
      options: ['ancient_temple', 'obsidian_crypt', 'sunstone_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasCandelabras: {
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
      label: 'Ancient Temple Altar',
      values: { colorway: 'ancient_temple', accentColor: '', altarWidth: 1.45, hasCandelabras: true, hasRelicOrb: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Crypt Pedestal',
      values: { colorway: 'obsidian_crypt', accentColor: '', altarWidth: 1.10, hasCandelabras: false, hasRelicOrb: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sunstone Sanctum',
      values: { colorway: 'sunstone_sanctum', accentColor: '', altarWidth: 1.85, hasCandelabras: true, hasRelicOrb: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Obsidian Shrine',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', altarWidth: 1.50, hasCandelabras: true, hasRelicOrb: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Candlelit Offering Table',
      values: { colorway: 'sunstone_sanctum', accentColor: '#FF9E2C', altarWidth: 1.65, hasCandelabras: true, hasRelicOrb: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'stone_temple_pillar',
    'ritual_offering_chalice',
    'arcane_spellbook_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_temple', 'obsidian_crypt', 'sunstone_sanctum'], 'ancient_temple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 1.10, 1.85, 1.45);
  const hasCandelabras = options.hasCandelabras !== undefined ? Boolean(options.hasCandelabras) : true;
  const hasRelicOrb = options.hasRelicOrb !== undefined ? Boolean(options.hasRelicOrb) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasCandelabras, hasRelicOrb, nightMode, scale: scaleVal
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
    ancient_temple:   { stone: '#7C838E', stoneDark: '#555C68', brass: '#D4A24C', iron: '#3A414A', cloth: '#9E2E3E', wax: '#F5EAD6', rune: '#00E5FF', flame: '#FF9E2C' },
    obsidian_crypt:   { stone: '#464C58', stoneDark: '#2E333D', brass: '#B69A6B', iron: '#272C34', cloth: '#4C2A63', wax: '#E8DFCF', rune: '#FF3B6B', flame: '#FF8C32' },
    sunstone_sanctum: { stone: '#C4A67C', stoneDark: '#8F7350', brass: '#E2B24E', iron: '#4B3E34', cloth: '#2F6FD6', wax: '#FFF6E5', rune: '#FF9E2C', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_temple;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const daisH1 = 0.11 * S;
  const daisH2 = 0.095 * S;
  const daisW1 = (altarWidth + 0.36) * S;
  const daisD1 = 1.18 * S;
  const daisW2 = (altarWidth + 0.14) * S;
  const daisD2 = 0.94 * S;
  const daisTopY = daisH1 + daisH2 - 0.010 * S;

  const pedW = (altarWidth - 0.20) * S;
  const pedH = 0.68 * S;
  const pedD = 0.64 * S;
  const pedBaseY = daisTopY - 0.012 * S;
  const pedTopY = pedBaseY + pedH;

  const mensaW = altarWidth * S;
  const mensaH = 0.14 * S;
  const mensaD = 0.80 * S;
  const mensaBaseY = pedTopY - 0.012 * S;
  const mensaTopY = mensaBaseY + mensaH;

  const runnerX = -mensaW * 0.255;
  const runnerW = Math.min(0.24 * S, mensaW * 0.155);
  const frontRecessW = Math.min(pedW * 0.38, 0.44 * S);
  const frontRecessH = pedH * 0.56;
  const rCol = 0.056 * S;
  const rOrb = 0.105 * S;
  const orbCenterY = mensaTopY + 0.24 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, daisH1, daisH2, daisW1, daisD1, daisW2, daisD2, daisTopY,
    pedW, pedH, pedD, pedBaseY, pedTopY,
    mensaW, mensaH, mensaD, mensaBaseY, mensaTopY,
    runnerX, runnerW, frontRecessW, frontRecessH, rCol, rOrb, orbCenterY, smoothness
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone'
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_altar_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matRune = makeMat('mat_altar_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_altar_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.12, metalness: 0.04,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.75 : 0.78,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.78,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.75
  });

  const matFrontSigil = makeCanvasDecal('mat_altar_front_sigil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#E8C46A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, h * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.34);
    ctx2d.lineTo(cx + h * 0.24, cy);
    ctx2d.lineTo(cx, cy + h * 0.34);
    ctx2d.lineTo(cx - h * 0.24, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, h * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 192, roughness: 0.42, metalness: 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.10,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matTopCircle = makeCanvasDecal('mat_altar_top_circle', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#313742';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_temple;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
    if (matByName.mat_altar_rune) {
      matByName.mat_altar_rune.color.set(rColor);
      setDayEmissive(matByName.mat_altar_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_altar_rune, rColor, 1.45);
    }
    if (matByName.mat_altar_flame) {
      matByName.mat_altar_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_altar_flame, p.flame, 0.78);
      setNightEmissive(matByName.mat_altar_flame, p.flame, 1.75);
    }
    if (matByName.mat_altar_front_sigil) {
      setDayEmissive(matByName.mat_altar_front_sigil, rColor, 0.10);
      setNightEmissive(matByName.mat_altar_front_sigil, rColor, 0.65);
    }
    if (matByName.mat_altar_top_circle) {
      setDayEmissive(matByName.mat_altar_top_circle, rColor, 0.14);
      setNightEmissive(matByName.mat_altar_top_circle, rColor, 0.85);
    }
  });

  // Primary Massing: Stepped Stone Dais & Front Step
  const daisLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW1, L.daisH1, L.daisD1, 0.024 * S, 2, L.smoothness, 0.96));
  const daisLower = markNamedPart(makeMesh('altar_dais_lower', daisLowerGeo, matStoneDark));
  daisLower.position.set(0, L.daisH1 * 0.5, 0);
  animGroup.add(daisLower);
  daisLowerGeo.dispose();

  const daisUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW2, L.daisH2, L.daisD2, 0.022 * S, 2, L.smoothness, 0.97));
  const daisUpper = markNamedPart(makeMesh('altar_dais_upper', daisUpperGeo, matStone));
  daisUpper.position.set(0, L.daisH1 + L.daisH2 * 0.5 - 0.010 * S, 0);
  animGroup.add(daisUpper);
  daisUpperGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.72, L.daisH1 * 0.68, 0.24 * S, 0.018 * S, 2, L.smoothness, 0.96));
  const frontStep = markNamedPart(makeMesh('altar_front_step', stepGeo, matStone));
  frontStep.position.set(0, L.daisH1 * 0.34, L.daisD1 * 0.5 + 0.06 * S);
  animGroup.add(frontStep);
  stepGeo.dispose();

  const bollardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.066 * S, 0.03 * S], [0.052 * S, 0.15 * S],
    [0.062 * S, 0.18 * S], [0.038 * S, 0.23 * S], [0, 0.25 * S]
  ], 8)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bollard = makeMesh(`altar_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matStoneDark);
      bollard.position.set(sx * (L.daisW1 * 0.5 - 0.095 * S), L.daisH1 - 0.012 * S, sz * (L.daisD1 * 0.5 - 0.095 * S));
      bollard.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 0.5, (rand() - 0.5) * 0.05);
      animGroup.add(bollard);
    }
  }
  bollardGeo.dispose();

  // Main Pedestal & Corner Columns
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.034 * S, 2, L.smoothness, 0.94));
  const pedestal = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedestal.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
  animGroup.add(pedestal);
  pedGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.42, 0], [L.rCol * 1.42, 0.05 * S], [L.rCol * 1.15, 0.085 * S],
    [L.rCol * 0.96, L.pedH * 0.22], [L.rCol * 0.88, L.pedH * 0.52], [L.rCol * 0.95, L.pedH * 0.82],
    [L.rCol * 1.24, L.pedH * 0.91], [L.rCol * 1.46, L.pedH], [0, L.pedH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = makeMesh(`altar_column_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matStoneDark);
      col.position.set(sx * (L.pedW * 0.5 - 0.028 * S), L.pedBaseY, sz * (L.pedD * 0.5 - 0.028 * S));
      animGroup.add(col);
    }
  }
  colGeo.dispose();

  // Front & Back Recessed Relief Bays (Proud of Tapered Pedestal)
  const frontRecessGeo = makeRecessedPanel(L.frontRecessW, L.frontRecessH, 0.052 * S, 0.044 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('altar_front_recess', frontRecessGeo, matStoneDark));
  frontRecess.position.set(0, L.pedBaseY + L.pedH * 0.50, L.pedD * 0.5 + 0.008 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  mountSurfaceDecal('altar_front_sigil_decal', frontRecess, matFrontSigil, [L.frontRecessW - 0.10 * S, L.frontRecessH - 0.10 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backRecessGeo = makeRecessedPanel(L.pedW * 0.52, L.pedH * 0.56, 0.052 * S, 0.046 * S, 0.022 * S, 0.010 * S, { upAxis: '-z' });
  const backRecess = markNamedPart(makeMesh('altar_back_recess', backRecessGeo, matStoneDark));
  backRecess.position.set(0, L.pedBaseY + L.pedH * 0.50, -(L.pedD * 0.5 + 0.008 * S));
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.pedH * 0.44, 0.028 * S, 0.008 * S, 1, 2.8));
  for (const [rIdx, rx] of [[1, -L.pedW * 0.12], [2, L.pedW * 0.12]]) {
    const rib = makeMesh(`altar_back_rib_${rIdx}`, backRibGeo, matStone);
    rib.position.set(rx, L.pedBaseY + L.pedH * 0.50, -(L.pedD * 0.5 + 0.022 * S));
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const backKeystoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const backKeystone = makeMesh('altar_back_keystone', backKeystoneGeo, matBrass);
  backKeystone.position.set(0, L.pedBaseY + L.pedH * 0.68, -(L.pedD * 0.5 + 0.028 * S));
  animGroup.add(backKeystone);
  backKeystoneGeo.dispose();

  // Overhanging Mensa Tabletop & Brass Hardware Trim
  const mensaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mensaW, L.mensaH, L.mensaD, 0.028 * S, 2, 2.45, 1.04));
  const mensa = markNamedPart(makeMesh('altar_mensa', mensaGeo, matStone));
  mensa.position.set(0, L.mensaBaseY + L.mensaH * 0.5, 0);
  animGroup.add(mensa);
  mensaGeo.dispose();

  const inlayLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mensaW - 0.16 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  const inlaySideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, L.mensaD - 0.22 * S, 0.004 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`altar_inlay_z_${sz > 0 ? 'f' : 'b'}`, inlayLongGeo, matBrass);
    bar.position.set(0, L.mensaTopY + 0.001 * S, sz * (L.mensaD * 0.5 - 0.075 * S));
    animGroup.add(bar);
  }
  for (const sx of [-1, 1]) {
    const bar = makeMesh(`altar_inlay_x_${sx > 0 ? 'l' : 'r'}`, inlaySideGeo, matBrass);
    bar.position.set(sx * (L.mensaW * 0.5 - 0.075 * S), L.mensaTopY + 0.002 * S, 0);
    animGroup.add(bar);
  }
  inlayLongGeo.dispose();
  inlaySideGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.mensaH + 0.014 * S, 0.095 * S, 0.012 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bracket = makeMesh(`altar_mensa_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.mensaW * 0.5 - 0.032 * S), L.mensaBaseY + L.mensaH * 0.5, sz * (L.mensaD * 0.5 - 0.032 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`altar_mensa_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.mensaW * 0.5 - 0.030 * S), L.mensaBaseY + L.mensaH * 0.52, sz * (L.mensaD * 0.5 + 0.018 * S));
      animGroup.add(rivet);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Center Carved Rune Disc & Top-Down Decal
  const rRuneDisc = 0.21 * S;
  const runeDiscGeo = makeLatheProfile([
    [0, 0], [rRuneDisc, 0], [rRuneDisc * 0.96, 0.016 * S], [0, 0.016 * S]
  ], 24);
  const runeDisc = markNamedPart(makeMesh('altar_rune_disc', runeDiscGeo, matStoneDark));
  runeDisc.position.set(0, L.mensaTopY - 0.004 * S, 0);
  animGroup.add(runeDisc);
  runeDiscGeo.dispose();

  mountSurfaceDecal('altar_top_rune_decal', runeDisc, matTopCircle, [rRuneDisc * 1.72, rRuneDisc * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Hero Accent 1: Ceremonial Cloth Runner (Offset Left of Center)
  const runnerTopGeo = makeRoundedBox(L.runnerW, 0.014 * S, L.mensaD + 0.024 * S, 0.005 * S, 1, 2.6);
  const runnerTop = markNamedPart(makeMesh('altar_runner_top', runnerTopGeo, matCloth));
  runnerTop.position.set(L.runnerX, L.mensaTopY + 0.004 * S, 0);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const drapeH = L.mensaH + L.pedH * 0.48;
  const drapeGeo = makeSubdividedSheet(L.runnerW, drapeH, 0.012 * S, {
    segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
    curveZ: 0.018 * S, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
  });
  const runnerFront = makeMesh('altar_runner_front', drapeGeo, matCloth);
  runnerFront.position.set(L.runnerX, L.mensaTopY + 0.006 * S, L.mensaD * 0.5 + 0.012 * S);
  animGroup.add(runnerFront);

  const runnerBack = makeMesh('altar_runner_back', drapeGeo, matCloth);
  runnerBack.position.set(L.runnerX, L.mensaTopY + 0.006 * S, -(L.mensaD * 0.5 + 0.012 * S));
  runnerBack.rotation.y = Math.PI;
  animGroup.add(runnerBack);
  drapeGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW * 0.94, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const hemTrim = makeMesh(`altar_runner_trim_${sz > 0 ? 'f' : 'b'}`, trimBarGeo, matBrass);
    hemTrim.position.set(L.runnerX, L.mensaTopY + 0.006 * S - drapeH + 0.02 * S, sz * (L.mensaD * 0.5 + 0.026 * S));
    animGroup.add(hemTrim);
  }
  trimBarGeo.dispose();

  // Asymmetric Hero Accent 2: Ritual Scroll with Brass Caps (Right Front Quadrant)
  const scrollGroup = new THREE.Group();
  scrollGroup.name = 'altar_ritual_scroll';
  scrollGroup.position.set(L.mensaW * 0.24, L.mensaTopY + 0.024 * S, L.mensaD * 0.21);
  scrollGroup.rotation.y = -0.42;
  animGroup.add(scrollGroup);

  const rScroll = 0.026 * S;
  const scrollBodyGeo = makeLatheProfile([
    [0, -0.11 * S], [rScroll, -0.11 * S], [rScroll * 0.95, 0], [rScroll, 0.11 * S], [0, 0.11 * S]
  ], 12);
  const scrollBody = makeMesh('altar_scroll_parchment', scrollBodyGeo, matWax);
  scrollBody.rotation.z = Math.PI * 0.5;
  scrollGroup.add(scrollBody);
  scrollBodyGeo.dispose();

  const scrollCapGeo = makeLatheProfile([
    [0, 0], [rScroll * 1.18, 0], [rScroll * 1.18, 0.022 * S], [rScroll * 0.55, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`altar_scroll_cap_${sx > 0 ? 'l' : 'r'}`, scrollCapGeo, matBrass);
    cap.position.set(sx * 0.105 * S, 0, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    scrollGroup.add(cap);
  }
  scrollCapGeo.dispose();

  const sealMesh = makeMesh('altar_scroll_seal', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.010 * S, 8), matCloth);
  sealMesh.position.set(0, rScroll + 0.002 * S, 0);
  scrollGroup.add(sealMesh);

  // Center Brass Offering Cradle & Optional Levitating Arcane Core
  const cradleGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.105 * S, 0.024 * S], [0.056 * S, 0.052 * S],
    [0.068 * S, 0.088 * S], [0.128 * S, 0.118 * S], [0.116 * S, 0.126 * S],
    [0.082 * S, 0.098 * S], [0, 0.092 * S]
  ], 16);
  const cradleMesh = markNamedPart(makeMesh('altar_relic_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.mensaTopY + 0.008 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  if (hasRelicOrb) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.65 }
    }));

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0)));
    const orbMesh = markNamedPart(makeMesh('altar_arcane_crystal', orbGeo, matRune, false));
    orbMesh.scale.set(0.86, 1.32, 0.86);
    orbMesh.userData.allowFloat = true;
    corePivot.add(orbMesh);
    orbGeo.dispose();

    const haloGeo = new THREE.TorusGeometry(L.rOrb * 1.48, 0.011 * S, 8, 24);
    const haloMesh = makeMesh('altar_arcane_halo', haloGeo, matBrass, false);
    haloMesh.rotation.set(Math.PI * 0.36, 0.25, 0.18);
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);
    haloGeo.dispose();
  }

  // Optional Flanking Ritual Candelabras (Aligned Along Z to Prevent Runner Overlap)
  if (hasCandelabras) {
    const candStemGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.056 * S, 0.022 * S], [0.022 * S, 0.052 * S],
      [0.016 * S, 0.16 * S], [0.028 * S, 0.19 * S], [0.018 * S, 0.24 * S],
      [0.044 * S, 0.265 * S], [0.036 * S, 0.275 * S], [0, 0.268 * S]
    ], 12);
    const cupGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.038 * S, 0.022 * S], [0.032 * S, 0.028 * S], [0, 0.020 * S]
    ], 10);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.014 * S], [0.011 * S, 0.034 * S], [0.004 * S, 0.052 * S], [0, 0.060 * S]
    ], 8);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * (L.mensaW * 0.5 - 0.115 * S);
      const cz = -L.mensaD * 0.18;

      const stem = markNamedPart(makeMesh(`altar_candelabra_${sideTag}`, candStemGeo, matIron));
      stem.position.set(cx, L.mensaTopY - 0.006 * S, cz);
      animGroup.add(stem);

      const candleDefs = [
        { tag: 'mid', dz: 0, baseY: 0.262 * S, h: 0.15 * S, tilt: 0.02 },
        { tag: 'fwd', dz: 0.098 * S, baseY: 0.228 * S, h: 0.115 * S, tilt: 0.03 },
        { tag: 'aft', dz: -0.098 * S, baseY: 0.228 * S, h: 0.125 * S, tilt: -0.03 }
      ];

      for (const sz of [-1, 1]) {
        const armGeo = makeTaperedTube([
          [cx, L.mensaTopY + 0.165 * S, cz],
          [cx, L.mensaTopY + 0.155 * S, cz + sz * 0.058 * S],
          [cx, L.mensaTopY + 0.215 * S, cz + sz * 0.098 * S]
        ], [0.011 * S, 0.009 * S, 0.008 * S], 10, 6);
        const armMesh = makeMesh(`altar_cand_arm_${sideTag}_${sz > 0 ? 'f' : 'b'}`, armGeo, matBrass);
        animGroup.add(armMesh);
        armGeo.dispose();

        const cup = makeMesh(`altar_cand_cup_${sideTag}_${sz > 0 ? 'f' : 'b'}`, cupGeo, matBrass);
        cup.position.set(cx, L.mensaTopY + 0.205 * S, cz + sz * 0.098 * S);
        animGroup.add(cup);
      }

      for (const cd of candleDefs) {
        const rWax = 0.017 * S;
        const waxGeo = makeLatheProfile([
          [0, 0], [rWax, 0], [rWax * 0.96, cd.h * 0.72], [rWax * 1.04, cd.h * 0.92],
          [rWax * 0.85, cd.h], [0, cd.h]
        ], 10);
        const wax = makeMesh(`altar_candle_${sideTag}_${cd.tag}`, waxGeo, matWax);
        wax.position.set(cx, L.mensaTopY + cd.baseY, cz + cd.dz);
        wax.rotation.z = sx * cd.tilt;
        animGroup.add(wax);
        waxGeo.dispose();

        const flame = makeMesh(`altar_flame_${sideTag}_${cd.tag}`, flameGeo, matFlame, false);
        flame.position.set(cx - sx * Math.sin(cd.tilt) * cd.h, L.mensaTopY + cd.baseY + cd.h - 0.004 * S, cz + cd.dz);
        animGroup.add(flame);
      }
    }
    candStemGeo.dispose();
    cupGeo.dispose();
    flameGeo.dispose();
  }

  // Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.mensaTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.runnerX, L.mensaTopY + 0.012 * S, L.mensaD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_2', animGroup, [L.mensaW * 0.24, L.mensaTopY, -L.mensaD * 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.daisD1 * 0.5 + 0.28 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([daisLower, daisUpper, frontStep], {
    name: 'col_altar_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedestal, mensa], {
    name: 'col_altar_body',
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