// Asset: cursed_skull_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'cursed_skull_altar',
  name: 'Cursed Skull Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_shrine', 'arcane_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'skull', 'cursed', 'ritual', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the altar offering basin for relics, grimoires, or ritual props',
    interior_socket: 'Center of the levitating cursed skull energy core for status VFX',
    front_entry: 'Front ritual offering spot at the base of the altar steps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crypt',
      options: ['obsidian_crypt', 'mossy_catacomb', 'blood_ritual']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasBrazierPillars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRitualCandles: {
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
      label: 'Obsidian Crypt Altar',
      values: { colorway: 'obsidian_crypt', accentColor: '', altarWidth: 1.15, hasBrazierPillars: true, hasRitualCandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Catacomb Shrine',
      values: { colorway: 'mossy_catacomb', accentColor: '', altarWidth: 0.90, hasBrazierPillars: false, hasRitualCandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Blood Sanctum',
      values: { colorway: 'blood_ritual', accentColor: '', altarWidth: 1.50, hasBrazierPillars: true, hasRitualCandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Cursed Altar',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', altarWidth: 1.20, hasBrazierPillars: true, hasRitualCandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Catacomb Brazier Dais',
      values: { colorway: 'mossy_catacomb', accentColor: '#FF9E2C', altarWidth: 1.35, hasBrazierPillars: true, hasRitualCandles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_ritual_brazier',
    'cursed_bone_chalice',
    'arcane_grimoire_lectern',
    'iron_crypt_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crypt', 'mossy_catacomb', 'blood_ritual'], 'obsidian_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 0.90, 1.50, 1.15);
  const hasBrazierPillars = options.hasBrazierPillars !== undefined ? Boolean(options.hasBrazierPillars) : true;
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasBrazierPillars, hasRitualCandles, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_crypt: {
      stone: '#4A505C', stoneTrim: '#677080', bone: '#E6DBC6', boneDark: '#26242C',
      iron: '#343A44', brass: '#C99848', cloth: '#5B2A52', wax: '#EDE1C8',
      rune: '#9B4DFF', flame: '#00E5FF'
    },
    mossy_catacomb: {
      stone: '#5E6860', stoneTrim: '#7D897E', bone: '#DFD6BE', boneDark: '#242A26',
      iron: '#3A423E', brass: '#B8944A', cloth: '#2F5B48', wax: '#E8DFC5',
      rune: '#39E58C', flame: '#FF9E2C'
    },
    blood_ritual: {
      stone: '#484148', stoneTrim: '#6A5B62', bone: '#EBE0CC', boneDark: '#281C20',
      iron: '#312B30', brass: '#D49E46', cloth: '#8E2432', wax: '#F0DEC8',
      rune: '#FF3B6B', flame: '#FF7B2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const daisH = 0.11 * S;
  const plinthH = 0.10 * S;
  const pedH = 0.58 * S;
  const slabH = 0.13 * S;
  const slabW = altarWidth * S;
  const slabD = 0.74 * S;
  const pedW = slabW * 0.80;
  const pedD = slabD * 0.76;
  const plinthW = slabW + 0.18 * S;
  const plinthD = slabD + 0.22 * S;
  const daisW = hasBrazierPillars ? slabW + 0.66 * S : slabW + 0.38 * S;
  const daisD = slabD + 0.44 * S;
  const plinthTopY = daisH + plinthH - 0.012 * S;
  const pedBaseY = plinthTopY - 0.012 * S;
  const slabBaseY = pedBaseY + pedH - 0.014 * S;
  const slabTopY = slabBaseY + slabH;
  const cradleBaseY = slabTopY - 0.014 * S;
  const skullCenterY = slabTopY + 0.28 * S;
  const brazierX = slabW * 0.5 + 0.19 * S;
  const brazierBaseY = daisH - 0.010 * S;
  const brazierH = 0.72 * S;

  const L = strictLayout({
    S, daisH, plinthH, pedH, slabH, slabW, slabD, pedW, pedD, plinthW, plinthD,
    daisW, daisD, plinthTopY, pedBaseY, slabBaseY, slabTopY, cradleBaseY,
    skullCenterY, brazierX, brazierBaseY, brazierH, hasBrazierPillars, hasRitualCandles
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone'
  });
  const matStoneTrim = makeMat('mat_altar_stone_trim', 'stone_mineral', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matBone = makeMat('mat_skull_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.48, metalness: 0.02, microTexture: true, microKind: 'horn_bone'
  });
  const matBoneDark = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: pal.boneDark, roughness: 0.80, metalness: 0.02
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.44, metalness: 0.01
  });
  const matRune = makeMat('mat_cursed_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_ritual_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.06,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
    const rCol = rHex(applied.accentColor, p.rune);
    const fCol = rHex(applied.accentColor, p.flame);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_trim) matByName.mat_altar_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.boneDark);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_cursed_rune) {
      matByName.mat_cursed_rune.color.set(rCol);
      setDayEmissive(matByName.mat_cursed_rune, rCol, 0.28);
      setNightEmissive(matByName.mat_cursed_rune, rCol, 1.55);
    }
    if (matByName.mat_ritual_flame) {
      matByName.mat_ritual_flame.color.set(fCol);
      setDayEmissive(matByName.mat_ritual_flame, fCol, 0.42);
      setNightEmissive(matByName.mat_ritual_flame, fCol, 1.65);
    }
  });

  // 1. Primary Massing: Stepped Stone Dais, Plinth, Pedestal & Altar Slab
  const daisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.97
  }));
  const daisMesh = markNamedPart(makeMesh('altar_dais_lower', daisGeo, matStone));
  daisMesh.position.set(0, L.daisH * 0.5, 0);
  animGroup.add(daisMesh);
  daisGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const plinthMesh = markNamedPart(makeMesh('altar_dais_upper', plinthGeo, matStoneTrim));
  plinthMesh.position.set(0, L.daisH - 0.012 * S + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.93
  }));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Four corner buttress pilasters with iron base collars
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.pedH + 0.02 * S, 0.11 * S, 0.014 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.88
  }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.045 * S, 0.132 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.pedW * 0.5 - 0.024 * S);
      const bz = sz * (L.pedD * 0.5 - 0.024 * S);
      const buttress = makeMesh(`altar_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneTrim);
      buttress.position.set(bx, L.pedBaseY + L.pedH * 0.5, bz);
      animGroup.add(buttress);

      const collar = makeMesh(`altar_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matIron);
      collar.position.set(bx, L.pedBaseY + 0.032 * S, bz);
      animGroup.add(collar);
    }
  }
  buttressGeo.dispose();
  collarGeo.dispose();

  // Front & Back Recessed Stone Relief Bays (4-view architectural depth)
  const bayW = L.pedW * 0.62;
  const bayH = L.pedH * 0.68;
  const bayD = 0.055 * S;
  const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, bayD, 0.045 * S, 0.032 * S, 0.009 * S, { face: '+z' }));
  const frontBay = markNamedPart(makeMesh('altar_front_bay', frontBayGeo, matStoneTrim));
  frontBay.position.set(0, L.pedBaseY + L.pedH * 0.5, L.pedD * 0.5 + 0.010 * S);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  const backBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, bayD, 0.045 * S, 0.032 * S, 0.009 * S, { face: '-z' }));
  const backBay = markNamedPart(makeMesh('altar_back_bay', backBayGeo, matStoneTrim));
  backBay.position.set(0, L.pedBaseY + L.pedH * 0.5, -(L.pedD * 0.5 + 0.010 * S));
  animGroup.add(backBay);
  backBayGeo.dispose();

  // Back bay iron grate bars & glowing arcane seal gem
  const backZ = -(L.pedD * 0.5 + 0.024 * S);
  for (const [bi, bxOff] of [-0.12, 0, 0.12].entries()) {
    makeStrutBetween(
      `altar_back_grate_${bi + 1}`,
      [bxOff * S, L.pedBaseY + L.pedH * 0.22, backZ],
      [bxOff * S, L.pedBaseY + L.pedH * 0.78, backZ],
      0.010 * S, matIron, { embed: 0.012 * S, parent: animGroup }
    );
  }
  const backSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const backSeal = makeMesh('altar_back_seal', backSealGeo, matRune, false);
  backSeal.position.set(0, L.pedBaseY + L.pedH * 0.5, -(L.pedD * 0.5 + 0.020 * S));
  backSeal.scale.set(1.0, 1.35, 0.55);
  animGroup.add(backSeal);
  backSealGeo.dispose();

  // Front Tablet Rune Decal (mounted cleanly inside the front relief bay)
  const matFrontDecal = makeCanvasDecal('mat_altar_front_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99848';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, Math.min(w, h) * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.34, h * 0.62);
    ctx2d.lineTo(w * 0.66, h * 0.62);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6DBC6';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MEMENTO MORI', w * 0.5, h * 0.86, w - 40);
  }, {
    width: 256, height: 256, roughness: 0.45, metalness: 0.12,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.15,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('altar_front_tablet_decal', frontBay, matFrontDecal, [bayW * 0.72, bayH * 0.74], {
    face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Overhanging Beveled Altar Slab & Top Offering Basin
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.06
  }));
  const slabMesh = markNamedPart(makeMesh('altar_slab', slabGeo, matStoneTrim));
  slabMesh.position.set(0, L.slabBaseY + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const basinW = L.slabW * 0.66;
  const basinD = L.slabD * 0.70;
  const basinH = 0.036 * S;
  const basinGeo = bakeConvexEdgeHighlight(makeRecessedPanel(basinW, basinH, basinD, 0.052 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }));
  const basinMesh = markNamedPart(makeMesh('altar_top_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.slabTopY + basinH * 0.5 - 0.012 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Top Circular Arcane Rune Sigil Decal
  const matTopRuneDecal = makeCanvasDecal('mat_altar_top_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = 'rgba(28, 26, 36, 0.82)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a1 = (i * Math.PI) / 3;
      const a2 = ((i + 2) * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a1) * rOuter * 0.70, cy + Math.sin(a1) * rOuter * 0.70);
      ctx2d.lineTo(cx + Math.cos(a2) * rOuter * 0.70, cy + Math.sin(a2) * rOuter * 0.70);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6DBC6';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rOuter * 0.85, cy + Math.sin(a) * rOuter * 0.85, 4, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.15,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  const topDecalDiam = Math.min(basinW, basinD) * 0.74;
  mountSurfaceDecal('altar_top_rune_decal', basinMesh, matTopRuneDecal, [topDecalDiam, topDecalDiam], {
    face: '+y', shape: 'circle', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Secondary Massing: Iron Corner Brackets, Rivets & Draped Ritual Cloth Runner
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.slabH + 0.018 * S, 0.088 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.slabW * 0.5 - 0.018 * S);
      const cz = sz * (L.slabD * 0.5 - 0.018 * S);
      const clampMesh = makeMesh(`altar_slab_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matIron);
      clampMesh.position.set(cx, L.slabBaseY + L.slabH * 0.5, cz);
      animGroup.add(clampMesh);

      const rivet = makeMesh(`altar_slab_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(cx, L.slabBaseY + L.slabH * 0.52, sz * (L.slabD * 0.5 + 0.024 * S));
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Ritual Cloth Runner (asymmetric offset -X for visual interest, draped front & back)
  const runnerX = -L.slabW * 0.28;
  const runnerW = 0.21 * S;
  const runnerTopGeo = makeRoundedBox(runnerW, 0.016 * S, L.slabD + 0.024 * S, 0.006 * S, 1, 2.6);
  const runnerTop = markNamedPart(makeMesh('altar_runner_top', runnerTopGeo, matCloth));
  runnerTop.position.set(runnerX, L.slabTopY + 0.004 * S, 0);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const drapeH = 0.34 * S;
  const drapeGeo = makeSubdividedSheet(runnerW, drapeH, 0.014 * S, {
    segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.90,
    curveZ: 0.012 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: true
  });
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(runnerW * 0.94, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const drape = makeMesh(`altar_runner_${sideTag}`, drapeGeo, matCloth);
    drape.position.set(runnerX, L.slabTopY - drapeH * 0.5 + 0.008 * S, sz * (L.slabD * 0.5 + 0.016 * S));
    if (sz < 0) drape.rotation.y = Math.PI;
    animGroup.add(drape);

    const hemBar = makeMesh(`altar_runner_hem_${sideTag}`, hemBarGeo, matBrass);
    hemBar.position.set(runnerX, L.slabTopY - drapeH + 0.012 * S, sz * (L.slabD * 0.5 + 0.018 * S));
    animGroup.add(hemBar);
  }
  drapeGeo.dispose();
  hemBarGeo.dispose();

  // 3. Iron Offering Claw Cradle (centered inside top basin)
  const cradleRingGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.145 * S, 0.022 * S], [0.118 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const cradleBase = markNamedPart(makeMesh('altar_cradle_base', cradleRingGeo, matBrass));
  cradleBase.position.set(0, L.cradleBaseY, 0);
  animGroup.add(cradleBase);
  cradleRingGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const clawPts = [
      [ca * 0.095 * S, L.cradleBaseY + 0.020 * S, sa * 0.095 * S],
      [ca * 0.155 * S, L.cradleBaseY + 0.085 * S, sa * 0.155 * S],
      [ca * 0.148 * S, L.cradleBaseY + 0.175 * S, sa * 0.148 * S],
      [ca * 0.112 * S, L.cradleBaseY + 0.225 * S, sa * 0.112 * S]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.018 * S, 0.015 * S, 0.011 * S, 0.005 * S], 10, 7, { capEnds: true });
    const claw = makeMesh(`altar_cradle_claw_${ci + 1}`, clawGeo, matIron);
    animGroup.add(claw);
    clawGeo.dispose();
  }

  // Arcane Energy Tether Crystal underneath the levitating skull
  const tetherGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const tetherMesh = makeMesh('altar_energy_tether', tetherGeo, matRune, false);
  tetherMesh.position.set(0, L.cradleBaseY + 0.075 * S, 0);
  tetherMesh.scale.set(0.85, 1.45, 0.85);
  animGroup.add(tetherMesh);
  tetherGeo.dispose();

  // 4. Hero Focal Centerpiece: Levitating Cursed Skull on Zeroed core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.skullCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.75 }
  }));

  const skullGroup = makeGroup('cursed_skull_assembly');
  corePivot.add(skullGroup);

  const craniumGeo = makeSmoothBlob(0.142 * S, {
    wSeg: 16, hSeg: 12, amp: 0.045, freq: 2.2, scaleX: 0.96, scaleY: 1.02, scaleZ: 1.12, seed: 19
  });
  const cranium = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
  cranium.position.set(0, 0.036 * S, -0.014 * S);
  cranium.userData.allowFloat = true;
  skullGroup.add(cranium);
  craniumGeo.dispose();

  // Brow ridge & cheekbones
  const browGeo = makeRoundedBox(0.205 * S, 0.046 * S, 0.082 * S, 0.016 * S, { segments: 2, smoothness: 2.2 });
  const browMesh = makeMesh('skull_brow', browGeo, matBone);
  browMesh.position.set(0, 0.042 * S, 0.112 * S);
  browMesh.rotation.x = 0.12;
  browMesh.userData.allowFloat = true;
  skullGroup.add(browMesh);
  browGeo.dispose();

  const cheekGeo = makeSmoothBlob(0.056 * S, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 11
  });
  const socketGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
  const eyeGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`skull_cheek_${tag}`, cheekGeo, matBone);
    cheek.position.set(sx * 0.084 * S, -0.032 * S, 0.095 * S);
    cheek.userData.allowFloat = true;
    skullGroup.add(cheek);

    const socket = makeMesh(`skull_socket_${tag}`, socketGeo, matBoneDark, false);
    socket.position.set(sx * 0.050 * S, 0.002 * S, 0.118 * S);
    socket.scale.set(1.05, 0.92, 0.58);
    socket.userData.allowFloat = true;
    skullGroup.add(socket);

    const eyeGlow = makeMesh(`skull_eye_glow_${tag}`, eyeGlowGeo, matRune, false);
    eyeGlow.position.set(sx * 0.050 * S, 0.002 * S, 0.132 * S);
    eyeGlow.userData.allowFloat = true;
    skullGroup.add(eyeGlow);
  }
  cheekGeo.dispose();
  socketGeo.dispose();
  eyeGlowGeo.dispose();

  // Nasal cavity & maxilla upper jaw with teeth
  const nasalGeo = makeBeveledExtrude(
    [[0, 0.028 * S], [0.020 * S, -0.020 * S], [0, -0.014 * S], [-0.020 * S, -0.020 * S]],
    0.026 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  );
  const nasal = makeMesh('skull_nasal', nasalGeo, matBoneDark, false);
  nasal.position.set(0, -0.034 * S, 0.134 * S);
  nasal.userData.allowFloat = true;
  skullGroup.add(nasal);
  nasalGeo.dispose();

  const maxillaGeo = makeRoundedBox(0.128 * S, 0.052 * S, 0.092 * S, 0.016 * S, { segments: 2, smoothness: 2.2, taper: 0.90 });
  const maxilla = makeMesh('skull_maxilla', maxillaGeo, matBone);
  maxilla.position.set(0, -0.068 * S, 0.092 * S);
  maxilla.userData.allowFloat = true;
  skullGroup.add(maxilla);
  maxillaGeo.dispose();

  const toothGeo = makeRoundedBox(0.018 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (const [ti, tx] of [-0.044, -0.022, 0, 0.022, 0.044].entries()) {
    const tooth = makeMesh(`skull_tooth_${ti + 1}`, toothGeo, matBone);
    tooth.position.set(tx * S, -0.098 * S, (0.132 - Math.abs(tx) * 0.25) * S);
    tooth.userData.allowFloat = true;
    skullGroup.add(tooth);
  }
  toothGeo.dispose();

  // Sculpted Lower Mandible Jaw
  const jawPts = [
    [-0.088 * S, -0.045 * S, 0.015 * S],
    [-0.072 * S, -0.118 * S, 0.078 * S],
    [0, -0.132 * S, 0.125 * S],
    [0.072 * S, -0.118 * S, 0.078 * S],
    [0.088 * S, -0.045 * S, 0.015 * S]
  ];
  const jawGeo = makeTaperedTube(jawPts, [0.020 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.020 * S], 14, 8, { capEnds: true });
  const jawMesh = markNamedPart(makeMesh('skull_jaw', jawGeo, matBone));
  jawMesh.userData.allowFloat = true;
  skullGroup.add(jawMesh);
  jawGeo.dispose();

  // Asymmetric Cursed Horns (right horn slightly chipped for hero asymmetry)
  const hornLPts = [
    [0.095 * S, 0.088 * S, 0.020 * S],
    [0.168 * S, 0.155 * S, -0.015 * S],
    [0.215 * S, 0.228 * S, -0.065 * S],
    [0.185 * S, 0.305 * S, -0.040 * S]
  ];
  const hornLGeo = makeTaperedTube(hornLPts, [0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S], 14, 8, { capEnds: true });
  const hornL = markNamedPart(makeMesh('skull_horn_l', hornLGeo, matBoneDark));
  hornL.userData.allowFloat = true;
  skullGroup.add(hornL);
  hornLGeo.dispose();

  const hornRPts = [
    [-0.095 * S, 0.088 * S, 0.020 * S],
    [-0.165 * S, 0.150 * S, -0.012 * S],
    [-0.205 * S, 0.210 * S, -0.052 * S]
  ];
  const hornRGeo = makeTaperedTube(hornRPts, [0.036 * S, 0.025 * S, 0.015 * S], 10, 8, { capEnds: true });
  const hornR = markNamedPart(makeMesh('skull_horn_r', hornRGeo, matBoneDark));
  hornR.userData.allowFloat = true;
  skullGroup.add(hornR);
  hornRGeo.dispose();

  // Tilted Brass Ritual Crown & Back Occipital Rune Gem
  const crownGeo = new THREE.TorusGeometry(0.118 * S, 0.012 * S, 8, 18);
  const crown = makeMesh('skull_crown_band', crownGeo, matBrass);
  crown.rotation.set(Math.PI * 0.5 - 0.14, 0, 0.10);
  crown.position.set(0.008 * S, 0.128 * S, 0.004 * S);
  crown.userData.allowFloat = true;
  skullGroup.add(crown);
  crownGeo.dispose();

  const occRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const occRune = makeMesh('skull_occipital_rune', occRuneGeo, matRune, false);
  occRune.position.set(0, 0.042 * S, -0.168 * S);
  occRune.scale.set(0.9, 1.35, 0.5);
  occRune.userData.allowFloat = true;
  skullGroup.add(occRune);
  occRuneGeo.dispose();

  // 5. Conditional Structure Knob 1: Flanking Iron Brazier Pillars & Draped Chains
  if (L.hasBrazierPillars) {
    const pillarGeo = makeLatheProfile([
      [0, 0], [0.105 * S, 0], [0.098 * S, 0.055 * S], [0.064 * S, 0.095 * S],
      [0.054 * S, L.brazierH * 0.72], [0.088 * S, L.brazierH * 0.80],
      [0.122 * S, L.brazierH * 0.94], [0.105 * S, L.brazierH], [0, L.brazierH * 0.88]
    ], 10);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.068 * S, 0)));
    const flameGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0.032 * S], [0.028 * S, 0.095 * S], [0, 0.145 * S]
    ], 8);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.brazierX;
      const pillar = markNamedPart(makeMesh(`altar_brazier_${tag}`, pillarGeo, matIron));
      pillar.position.set(px, L.brazierBaseY, 0);
      animGroup.add(pillar);

      const ember = makeMesh(`altar_brazier_ember_${tag}`, emberGeo, matRune, false);
      ember.position.set(px, L.brazierBaseY + L.brazierH * 0.94, 0);
      ember.scale.set(1.0, 0.58, 1.0);
      animGroup.add(ember);

      const flame = makeMesh(`altar_brazier_flame_${tag}`, flameGeo, matFlame, false);
      flame.position.set(px, L.brazierBaseY + L.brazierH * 0.96, 0);
      flame.rotation.z = sx * -0.06;
      animGroup.add(flame);

      // Catenary iron chain bridging brazier collar to altar pedestal side
      const chainPts = [
        [sx * (L.pedW * 0.5 - 0.010 * S), L.pedBaseY + L.pedH * 0.74, 0],
        [sx * (L.pedW * 0.5 + (L.brazierX - L.pedW * 0.5) * 0.48), L.pedBaseY + L.pedH * 0.56, 0.015 * S],
        [px - sx * 0.048 * S, L.brazierBaseY + L.brazierH * 0.78, 0]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.011 * S, 10, 6, { capEnds: true });
      const chain = makeMesh(`altar_brazier_chain_${tag}`, chainGeo, matIron);
      animGroup.add(chain);
      chainGeo.dispose();
    }
    pillarGeo.dispose();
    emberGeo.dispose();
    flameGeo.dispose();
  }

  // 6. Conditional Structure Knob 2: Melted Ritual Candle Clusters
  if (L.hasRitualCandles) {
    const candleFlameGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.014 * S], [0.007 * S, 0.036 * S], [0, 0.052 * S]
    ], 7);
    const candleSpecs = [
      { id: 'fl1', x: -L.slabW * 0.38, z: L.slabD * 0.28, h: 0.145 * S, r: 0.022 * S },
      { id: 'fl2', x: -L.slabW * 0.31, z: L.slabD * 0.34, h: 0.095 * S, r: 0.019 * S },
      { id: 'br1', x: L.slabW * 0.36, z: -L.slabD * 0.28, h: 0.135 * S, r: 0.022 * S },
      { id: 'br2', x: L.slabW * 0.29, z: -L.slabD * 0.33, h: 0.088 * S, r: 0.018 * S }
    ];
    for (const c of candleSpecs) {
      const cGeo = makeLatheProfile([
        [0, 0], [c.r * 1.22, 0], [c.r * 1.05, c.h * 0.18],
        [c.r, c.h * 0.88], [c.r * 1.12, c.h * 0.96], [c.r * 0.72, c.h], [0, c.h * 0.94]
      ], 10);
      const tiltX = (rand() - 0.5) * 0.06;
      const tiltZ = (rand() - 0.5) * 0.06;
      const candle = makeMesh(`altar_candle_${c.id}`, cGeo, matWax);
      candle.position.set(c.x, L.slabTopY - 0.008 * S, c.z);
      candle.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(candle);
      cGeo.dispose();

      const cFlame = makeMesh(`altar_candle_flame_${c.id}`, candleFlameGeo, matFlame, false);
      cFlame.position.set(c.x + Math.sin(tiltZ) * c.h, L.slabTopY + c.h - 0.006 * S, c.z - Math.sin(tiltX) * c.h);
      animGroup.add(cFlame);
    }
    candleFlameGeo.dispose();
  }

  // 7. Tertiary Asymmetric Offerings: Brass Ritual Chalice & Ground Tribute Tome
  const chaliceGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.042 * S, 0.016 * S], [0.015 * S, 0.032 * S],
    [0.014 * S, 0.082 * S], [0.052 * S, 0.115 * S], [0.056 * S, 0.165 * S],
    [0.046 * S, 0.165 * S], [0.036 * S, 0.118 * S], [0, 0.112 * S]
  ], 12);
  const chalice = markNamedPart(makeMesh('altar_ritual_chalice', chaliceGeo, matBrass));
  chalice.position.set(L.slabW * 0.34, L.slabTopY - 0.006 * S, L.slabD * 0.24);
  animGroup.add(chalice);
  chaliceGeo.dispose();

  const tomeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.24 * S, 0.008 * S, 1, 2.8));
  const tome = makeMesh('altar_offering_tome', tomeGeo, matCloth);
  tome.position.set(-L.plinthW * 0.32, L.daisH + 0.018 * S, L.plinthD * 0.5 + 0.032 * S);
  tome.rotation.y = 0.24;
  animGroup.add(tome);
  tomeGeo.dispose();

  const tomeClaspGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  const tomeClasp = makeMesh('altar_tome_clasp', tomeClaspGeo, matBrass);
  tomeClasp.position.set(-L.plinthW * 0.32 + 0.086 * S, L.daisH + 0.018 * S, L.plinthD * 0.5 + 0.012 * S);
  tomeClasp.rotation.y = 0.24;
  animGroup.add(tomeClasp);
  tomeClaspGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.slabTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.daisD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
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