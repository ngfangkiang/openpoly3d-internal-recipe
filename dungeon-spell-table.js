// Asset: dungeon_spell_table | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_spell_table',
  name: 'Dungeon Spell Table',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway', 'night_glow'],
  sceneTags: ['dungeon', 'spell', 'table', 'arcane', 'magic', 'altar', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center arcane rune circle on tabletop for summoning relics or catalysts',
    interior_socket: 'Inside sliding front apothecary drawer for scrolls, gems, or reagents',
    top_stack: 'Top of hinged grimoire cover for stacking small focus items',
    slot_1: 'Left tabletop station for candles, flasks, or alchemical tools',
    slot_2: 'Right tabletop station for crystals, inkwells, or arcane instruments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'royal_crypt', 'emerald_alchemy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    hasArcaneProps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Obsidian Spell Table',
      values: { colorway: 'obsidian_arcane', accentColor: '', tableWidth: 1.28, hasArcaneProps: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Crypt Altar',
      values: { colorway: 'royal_crypt', accentColor: '', tableWidth: 1.05, hasArcaneProps: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Alchemist Table',
      values: { colorway: 'emerald_alchemy', accentColor: '', tableWidth: 1.55, hasArcaneProps: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ritual Table',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', tableWidth: 1.35, hasArcaneProps: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gilded Study Altar',
      values: { colorway: 'royal_crypt', accentColor: '#FF9E2C', tableWidth: 1.45, hasArcaneProps: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_spellbook_pedestal',
    'dungeon_potion_rack',
    'enchanted_crystal_orb',
    'iron_dungeon_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'royal_crypt', 'emerald_alchemy'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 1.05, 1.55, 1.28);
  const hasArcaneProps = options.hasArcaneProps !== undefined ? Boolean(options.hasArcaneProps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasArcaneProps, openAmount, nightMode, scale: scaleVal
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
    obsidian_arcane: { stone: '#58606E', wood: '#5C3D28', cloth: '#5B2C6F', iron: '#363D47', brass: '#D4A24C', rune: '#00E5FF', potion: '#FF3B6B' },
    royal_crypt:     { stone: '#737B87', wood: '#6E4726', cloth: '#9E2A3B', iron: '#3E4652', brass: '#E2B454', rune: '#FF9E2C', potion: '#2F6FD6' },
    emerald_alchemy: { stone: '#5E6B66', wood: '#4E3B2B', cloth: '#2B6E4F', iron: '#343D3B', brass: '#CFA04A', rune: '#3FB950', potion: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const tableW = tableWidth * S;
  const tableD = 0.78 * S;
  const tableH = 0.82 * S;
  const slabH = 0.095 * S;
  const apronH = 0.165 * S;
  const apronW = tableW - 0.16 * S;
  const apronD = tableD - 0.14 * S;
  const apronTopY = tableH - slabH;
  const apronCenterY = apronTopY - apronH * 0.5;
  const plinthH = 0.056 * S;
  const legH = apronTopY - plinthH + 0.025 * S;
  const legInsetX = tableW * 0.5 - 0.125 * S;
  const legInsetZ = tableD * 0.5 - 0.125 * S;
  const stretcherY = plinthH + 0.15 * S;
  const drawerW = Math.min(apronW * 0.54, 0.58 * S);
  const drawerH = apronH * 0.68;
  const drawerD = apronD * 0.58;
  const drawerSlideMax = 0.24 * S;
  const drawerCenterZ = apronD * 0.5 - drawerD * 0.5 + 0.012 * S;
  const rDisc = 0.155 * S;
  const discH = 0.018 * S;
  const discZ = 0.14 * S;
  const lecternW = 0.34 * S;
  const lecternD = 0.24 * S;
  const lecternBaseH = 0.068 * S;
  const lecternZ = -0.175 * S;
  const coverThick = 0.020 * S;
  const lidHingeY = tableH + lecternBaseH + 0.018 * S;
  const lidHingeZ = lecternZ - lecternD * 0.5;

  const L = strictLayout({
    S, tableW, tableD, tableH, slabH, apronH, apronW, apronD, apronTopY, apronCenterY,
    plinthH, legH, legInsetX, legInsetZ, stretcherY,
    drawerW, drawerH, drawerD, drawerSlideMax, drawerCenterZ,
    rDisc, discH, discZ, lecternW, lecternD, lecternBaseH, lecternZ, coverThick, lidHingeY, lidHingeZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_table_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_table_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matCloth = makeMat('mat_table_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_table_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_table_wax', 'organic_skin', {
    color: '#FFF4DE', roughness: 0.46, metalness: 0.02
  });
  const matGlass = makeMat('mat_table_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matRune = makeMat('mat_table_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPotion = makeMat('mat_table_potion', 'emissive_core', {
    color: pal.potion, roughness: 0.14, metalness: 0.10,
    emissive: pal.potion, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: pal.potion, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.potion, nightEmissiveIntensity: 1.15
  });
  const matFlame = makeMat('mat_table_flame', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.04,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.55,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_circle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.45;
    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    for (let t = 0; t < 2; t++) {
      ctx2d.beginPath();
      for (let i = 0; i < 3; i++) {
        const ang = (i * 2 * Math.PI) / 3 + t * Math.PI - Math.PI / 2;
        const px = cx + Math.cos(ang) * rOuter * 0.74;
        const py = cy + Math.sin(ang) * rOuter * 0.74;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
    }

    ctx2d.fillStyle = runeHex;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ang) * rOuter * 0.89, cy + Math.sin(ang) * rOuter * 0.89, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matBannerDecal = makeCanvasDecal('mat_banner_sigil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w - 46, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.lineTo(46, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA', w * 0.5, h * 0.5, w - 72);
  }, {
    width: 256,
    height: 256,
    roughness: 0.65,
    metalness: 0.12,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.90,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_table_stone) matByName.mat_table_stone.color.set(p.stone);
    if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
    if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
    if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
    if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
    if (matByName.mat_table_rune) {
      matByName.mat_table_rune.color.set(rColor);
      setDayEmissive(matByName.mat_table_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_table_rune, rColor, 1.45);
    }
    if (matByName.mat_table_potion) {
      matByName.mat_table_potion.color.set(p.potion);
      setDayEmissive(matByName.mat_table_potion, p.potion, 0.18);
      setNightEmissive(matByName.mat_table_potion, p.potion, 1.15);
    }
    if (matByName.mat_table_flame) {
      setDayEmissive(matByName.mat_table_flame, '#FF9E2C', 0.55);
      setNightEmissive(matByName.mat_table_flame, '#FF9E2C', 1.65);
    }
    if (matByName.mat_rune_circle_decal) {
      setDayEmissive(matByName.mat_rune_circle_decal, rColor, 0.20);
      setNightEmissive(matByName.mat_rune_circle_decal, rColor, 1.40);
    }
    if (matByName.mat_banner_sigil_decal) {
      setDayEmissive(matByName.mat_banner_sigil_decal, rColor, 0.10);
      setNightEmissive(matByName.mat_banner_sigil_decal, rColor, 0.90);
    }
  });

  // 1. Primary Tabletop Slab & Ritual Disc
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.slabH, L.tableD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.035
  }));
  const slabMesh = markNamedPart(makeMesh('table_top_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.tableH - L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDisc + 0.012 * S, 0],
    [L.rDisc + 0.008 * S, L.discH * 0.65],
    [L.rDisc, L.discH],
    [0, L.discH]
  ], 24));
  const discMesh = markNamedPart(makeMesh('table_ritual_disc', discGeo, matBrass));
  discMesh.position.set(0, L.tableH - 0.004 * S, L.discZ);
  animGroup.add(discMesh);
  discGeo.dispose();

  mountSurfaceDecal('table_rune_circle_decal', discMesh, matRuneDecal, [L.rDisc * 1.80, L.rDisc * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Recessed Apron Housing (True Hollow Cavity for Front Drawer)
  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.068 * S, L.apronD * 0.58, 0.012 * S, { upAxis: '+z' });
  const apronMesh = markNamedPart(makeMesh('table_apron', apronGeo, matWood));
  apronMesh.position.set(0, L.apronCenterY, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Rear Hanging Arcane Banner (Back-3/4 Focal Detail)
  const bannerGeo = makeBeveledExtrude([
    [-0.18 * S, 0.0],
    [0.18 * S, 0.0],
    [0.165 * S, -0.30 * S],
    [0, -0.38 * S],
    [-0.165 * S, -0.30 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const bannerMesh = markNamedPart(makeMesh('table_rear_banner', bannerGeo, matCloth));
  bannerMesh.position.set(0, L.apronTopY - 0.015 * S, -L.apronD * 0.5 - 0.012 * S);
  animGroup.add(bannerMesh);
  bannerGeo.dispose();

  const bannerRodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.026 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const bannerRod = makeMesh('table_rear_banner_rod', bannerRodGeo, matBrass);
  bannerRod.position.set(0, L.apronTopY - 0.015 * S, -L.apronD * 0.5 - 0.014 * S);
  animGroup.add(bannerRod);
  bannerRodGeo.dispose();

  mountSurfaceDecal('table_rear_banner_sigil', bannerMesh, matBannerDecal, [0.24 * S, 0.24 * S], {
    face: '-z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Sculpted Corner Pillars, Plinths, Iron Brackets & Side Rings
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, L.plinthH, 0.165 * S, 0.014 * S, {
    segments: 1, smoothness: 2.5, taper: 0.86
  }));
  const legGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.064 * S, 0],
    [0.056 * S, L.legH * 0.14],
    [0.044 * S, L.legH * 0.34],
    [0.054 * S, L.legH * 0.52],
    [0.046 * S, L.legH * 0.72],
    [0.062 * S, L.legH * 0.88],
    [0.068 * S, L.legH],
    [0, L.legH]
  ], 12));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.slabH + 0.014 * S, 0.088 * S, 0.012 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.034 * S, 0.128 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.legInsetX;
      const pz = sz * L.legInsetZ;

      const plinth = makeMesh(`table_plinth_${tag}`, plinthGeo, matStone);
      plinth.position.set(px, L.plinthH * 0.5, pz);
      animGroup.add(plinth);

      const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matStone));
      leg.position.set(px, L.plinthH - 0.008 * S, pz);
      animGroup.add(leg);

      const collar = makeMesh(`table_leg_collar_${tag}`, collarGeo, matIron);
      collar.position.set(px, L.stretcherY, pz);
      animGroup.add(collar);

      const bracket = makeMesh(`table_corner_bracket_${tag}`, bracketGeo, matIron);
      bracket.position.set(sx * (L.tableW * 0.5 - 0.032 * S), L.tableH - L.slabH * 0.5, sz * (L.tableD * 0.5 - 0.032 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.tableW * 0.5 - 0.018 * S), L.tableH - L.slabH * 0.45, sz * (L.tableD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }

    const sideStretcherGeo = makeRoundedBox(0.068 * S, 0.056 * S, L.legInsetZ * 2, 0.010 * S, 1, 2.5);
    const sideStretcher = makeMesh(`table_stretcher_${sx > 0 ? 'l' : 'r'}`, sideStretcherGeo, matWood);
    sideStretcher.position.set(sx * L.legInsetX, L.stretcherY, 0);
    animGroup.add(sideStretcher);
    sideStretcherGeo.dispose();

    const sideRing = makeMesh(`table_side_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.044 * S, 0.009 * S, 8, 14), matIron);
    sideRing.rotation.y = Math.PI / 2;
    sideRing.position.set(sx * (L.apronW * 0.5 + 0.016 * S), L.apronCenterY, 0);
    animGroup.add(sideRing);
  }
  plinthGeo.dispose(); legGeo.dispose(); bracketGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  const crossBarGeo = makeRoundedBox(L.legInsetX * 2, 0.060 * S, 0.095 * S, 0.012 * S, 1, 2.5);
  const crossBar = markNamedPart(makeMesh('table_cross_stretcher', crossBarGeo, matWood));
  crossBar.position.set(0, L.stretcherY + 0.008 * S, 0);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const lowerShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.44, 0.034 * S, L.tableD * 0.42, 0.010 * S, 1, 2.4));
  const lowerShelf = markNamedPart(makeMesh('table_lower_shelf', lowerShelfGeo, matStone));
  lowerShelf.position.set(0, L.stretcherY + 0.046 * S, 0);
  animGroup.add(lowerShelf);
  lowerShelfGeo.dispose();

  // 4. Sliding Front Apothecary Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, L.apronCenterY, L.drawerCenterZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('table_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.036 * S, L.drawerH + 0.020 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const drawerFace = makeMesh('table_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerEscutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const drawerEscutcheon = makeMesh('table_drawer_escutcheon', drawerEscutcheonGeo, matBrass);
  drawerEscutcheon.position.set(0, 0, L.drawerD * 0.5 + 0.024 * S);
  drawerOffset.add(drawerEscutcheon);
  drawerEscutcheonGeo.dispose();

  const drawerHandle = makeMesh('table_drawer_handle', new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 12), matBrass);
  drawerHandle.position.set(0, -0.012 * S, L.drawerD * 0.5 + 0.036 * S);
  drawerHandle.rotation.x = 0.25;
  drawerOffset.add(drawerHandle);

  // Interior Drawer Loot (Scroll + Mana Crystal)
  const scrollGeo = makeLatheProfile([
    [0, -0.10 * S],
    [0.018 * S, -0.10 * S],
    [0.020 * S, 0],
    [0.018 * S, 0.10 * S],
    [0, 0.10 * S]
  ], 10);
  const drawerScroll = makeMesh('drawer_scroll', scrollGeo, matWax);
  drawerScroll.rotation.z = Math.PI * 0.5;
  drawerScroll.rotation.y = 0.12;
  drawerScroll.position.set(-0.07 * S, -L.drawerH * 0.14, 0.02 * S);
  drawerOffset.add(drawerScroll);
  scrollGeo.dispose();

  const drawerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const drawerGem = makeMesh('drawer_mana_crystal', drawerGemGeo, matRune, false);
  drawerGem.position.set(0.11 * S, -L.drawerH * 0.08, -0.01 * S);
  drawerGem.rotation.set(0.4, 0.6, 0.2);
  drawerOffset.add(drawerGem);
  drawerGemGeo.dispose();

  // 5. Rear Lectern Cradle & Hinged Spellbook Grimoire (lid_pivot)
  const lecternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lecternW + 0.036 * S, L.lecternBaseH, L.lecternD + 0.032 * S, 0.014 * S, {
    segments: 1, smoothness: 2.5, taper: 0.90
  }));
  const lecternBase = markNamedPart(makeMesh('lectern_base', lecternBaseGeo, matIron));
  lecternBase.position.set(0, L.tableH + L.lecternBaseH * 0.5 - 0.008 * S, L.lecternZ);
  animGroup.add(lecternBase);
  lecternBaseGeo.dispose();

  const pageBlockGeo = makeRoundedBox(L.lecternW * 0.90, 0.034 * S, L.lecternD * 0.88, 0.006 * S, 1, 2.4);
  const pageBlock = markNamedPart(makeMesh('grimoire_pages', pageBlockGeo, matWax));
  pageBlock.position.set(0, L.tableH + L.lecternBaseH + 0.004 * S, L.lecternZ);
  animGroup.add(pageBlock);
  pageBlockGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.32, 0, 0]
  });

  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lecternW, L.coverThick, L.lecternD, 0.008 * S, 1, 2.5));
  const coverMesh = markNamedPart(makeMesh('grimoire_cover', coverGeo, matCloth));
  coverMesh.position.set(0, L.coverThick * 0.5, L.lecternD * 0.5);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.coverThick + 0.010 * S, 0.044 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [0.025 * S, L.lecternD - 0.025 * S]) {
      const clasp = makeMesh(`grimoire_clasp_${sx > 0 ? 'l' : 'r'}_${sz > L.lecternD * 0.5 ? 'f' : 'b'}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.lecternW * 0.5 - 0.018 * S), L.coverThick * 0.5, sz);
      lidOffset.add(clasp);
    }
  }
  claspGeo.dispose();

  const coverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const coverGem = markNamedPart(makeMesh('grimoire_cover_gem', coverGemGeo, matRune, false));
  coverGem.scale.set(1.2, 0.55, 1.2);
  coverGem.position.set(0, L.coverThick + 0.012 * S, L.lecternD * 0.5);
  lidOffset.add(coverGem);
  coverGemGeo.dispose();

  // 6. Optional Arcane Props (Candles, Potion Flask, Crystal Focus Pedestal, Scroll)
  if (hasArcaneProps) {
    const leftX = -(L.tableW * 0.5 - 0.145 * S);
    const rightX = +(L.tableW * 0.5 - 0.145 * S);

    // Left Rear: Brass Candelabra & Twin Wax Candles
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.074 * S, 0.016 * S], [0.056 * S, 0.022 * S], [0, 0.014 * S]
    ], 14));
    const candleDish = markNamedPart(makeMesh('arcane_candle_dish', dishGeo, matBrass));
    candleDish.position.set(leftX, L.tableH - 0.004 * S, -0.14 * S);
    animGroup.add(candleDish);
    dishGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.012 * S], [0.010 * S, 0.028 * S], [0, 0.048 * S]
    ], 8);
    for (const [ci, dx, dz, ch, rCandle] of [
      [1, -0.022 * S, -0.012 * S, 0.155 * S, 0.022 * S],
      [2, 0.024 * S, 0.016 * S, 0.105 * S, 0.020 * S]
    ]) {
      const cGeo = makeLatheProfile([
        [0, 0], [rCandle, 0], [rCandle * 0.96, ch * 0.85], [rCandle * 0.88, ch], [0, ch]
      ], 10);
      const candle = makeMesh(`arcane_candle_${ci}`, cGeo, matWax);
      candle.position.set(leftX + dx, L.tableH + 0.006 * S, -0.14 * S + dz);
      candle.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
      animGroup.add(candle);
      cGeo.dispose();

      const flame = makeMesh(`arcane_flame_${ci}`, flameGeo, matFlame, false);
      flame.position.set(leftX + dx, L.tableH + 0.008 * S + ch, -0.14 * S + dz);
      animGroup.add(flame);
    }
    flameGeo.dispose();

    // Left Front: Glowing Potion Flask (Opaque Inner Liquid + FrontSide Glass Shell)
    const bottleX = leftX + 0.015 * S;
    const bottleZ = 0.165 * S;
    const liquidGeo = makeLatheProfile([
      [0, 0.010 * S], [0.044 * S, 0.014 * S], [0.052 * S, 0.046 * S], [0.042 * S, 0.078 * S], [0, 0.078 * S]
    ], 12);
    const potionLiquid = makeMesh('arcane_potion_liquid', liquidGeo, matPotion, false);
    potionLiquid.position.set(bottleX, L.tableH - 0.002 * S, bottleZ);
    animGroup.add(potionLiquid);
    liquidGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [0.050 * S, 0], [0.060 * S, 0.046 * S], [0.046 * S, 0.092 * S],
      [0.020 * S, 0.118 * S], [0.024 * S, 0.148 * S], [0.016 * S, 0.148 * S], [0, 0.142 * S]
    ], 14);
    const potionGlass = markNamedPart(makeMesh('arcane_potion_flask', glassGeo, matGlass, false));
    potionGlass.position.set(bottleX, L.tableH - 0.004 * S, bottleZ);
    animGroup.add(potionGlass);
    glassGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.020 * S, 0.028 * S], [0, 0.028 * S]
    ], 8);
    const potionCork = makeMesh('arcane_potion_cork', corkGeo, matWood);
    potionCork.position.set(bottleX, L.tableH + 0.136 * S, bottleZ);
    animGroup.add(potionCork);
    corkGeo.dispose();

    // Right Rear: Sculpted Brass Pedestal & Faceted Arcane Focus Crystal
    const crystalZ = -0.12 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.064 * S, 0.026 * S], [0.032 * S, 0.062 * S], [0.052 * S, 0.092 * S], [0, 0.082 * S]
    ], 12));
    const crystalPed = markNamedPart(makeMesh('arcane_crystal_pedestal', pedGeo, matBrass));
    crystalPed.position.set(rightX, L.tableH - 0.004 * S, crystalZ);
    animGroup.add(crystalPed);
    pedGeo.dispose();

    const focusCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 0)));
    const focusCrystal = markNamedPart(makeMesh('arcane_focus_crystal', focusCrystalGeo, matRune, false));
    focusCrystal.scale.set(0.82, 1.55, 0.82);
    focusCrystal.position.set(rightX, L.tableH + 0.165 * S, crystalZ);
    focusCrystal.rotation.y = 0.45;
    animGroup.add(focusCrystal);
    focusCrystalGeo.dispose();

    // Right Front: Rolled Spell Scroll & Brass Band
    const topScrollGeo = makeLatheProfile([
      [0, -0.095 * S], [0.022 * S, -0.095 * S], [0.024 * S, 0], [0.022 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const topScroll = markNamedPart(makeMesh('arcane_table_scroll', topScrollGeo, matWax));
    topScroll.rotation.z = Math.PI * 0.5;
    topScroll.rotation.y = -0.48;
    topScroll.position.set(rightX - 0.015 * S, L.tableH + 0.018 * S, 0.175 * S);
    animGroup.add(topScroll);
    topScrollGeo.dispose();

    const scrollBand = makeMesh('arcane_scroll_band', new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 12), matBrass);
    scrollBand.rotation.y = Math.PI * 0.5 - 0.48;
    scrollBand.position.set(rightX - 0.015 * S, L.tableH + 0.018 * S, 0.175 * S);
    animGroup.add(scrollBand);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.tableH + L.discH, L.discZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', lidOffset, [0, L.coverThick + 0.01 * S, L.lecternD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.tableW * 0.5 - 0.15 * S), L.tableH, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [+(L.tableW * 0.5 - 0.15 * S), L.tableH, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([slabMesh, apronMesh, lowerShelf], {
    name: 'col_table_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_table_drawer',
    type: 'box',
    parentNode: drawerOffset,
    layer: 'mechanism'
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