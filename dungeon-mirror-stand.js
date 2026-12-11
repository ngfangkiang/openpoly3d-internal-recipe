// Asset: dungeon_mirror_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic tilting dungeon mirror stand with stepped stone plinth, sliding relic drawer, and optional wrought-iron candelabra.

export const meta = {
  id: 'dungeon_mirror_stand',
  name: 'Dungeon Mirror Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mirror', 'arcane_focus', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mirror', 'stand', 'gothic', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front ledge of the stepped plinth for candles, vials, or small relics',
    interior_socket: 'Inside the sliding pedestal relic drawer for keys, rings, or scrolls',
    slot_1: 'Center of the mirror glass surface for arcane reflection or portal VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gilded',
      options: ['obsidian_gilded', 'iron_crypt', 'royal_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.82,
      min: 1.50,
      max: 2.15,
      step: 0.05
    },
    hasCandelabra: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: -1.0,
      max: 1.0,
      step: 0.05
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
      label: 'Obsidian Gilded Mirror',
      values: { colorway: 'obsidian_gilded', accentColor: '', mirrorHeight: 1.82, hasCandelabra: true, tiltAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Mirror',
      values: { colorway: 'iron_crypt', accentColor: '', mirrorHeight: 1.50, hasCandelabra: false, tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Oak Mirror',
      values: { colorway: 'royal_oak', accentColor: '', mirrorHeight: 2.15, hasCandelabra: true, tiltAmount: -0.35, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Arcane Mirror',
      values: { colorway: 'obsidian_gilded', accentColor: '#00E5FF', mirrorHeight: 1.85, hasCandelabra: true, tiltAmount: 0.25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unlit Reliquary Mirror',
      values: { colorway: 'royal_oak', accentColor: '#FF9E2C', mirrorHeight: 1.95, hasCandelabra: false, tiltAmount: -0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_candelabra_stand',
    'arcane_relic_pedestal',
    'iron_bound_wardrobe',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gilded', 'iron_crypt', 'royal_oak'], 'obsidian_gilded');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorHeight = clamp(options.mirrorHeight, 1.50, 2.15, 1.82);
  const hasCandelabra = options.hasCandelabra !== undefined ? Boolean(options.hasCandelabra) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mirrorHeight, hasCandelabra, tiltAmount, nightMode, scale: scaleVal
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
    obsidian_gilded: {
      stone: '#4D5562',
      wood: '#50392B',
      trim: '#D4A24C',
      iron: '#363D47',
      mirror: '#96CCE4',
      velvet: '#6A2438',
      gem: '#C64DFF'
    },
    iron_crypt: {
      stone: '#66707E',
      wood: '#404652',
      trim: '#AEBAC8',
      iron: '#2C323C',
      mirror: '#84C4D8',
      velvet: '#2E3B5E',
      gem: '#00E5FF'
    },
    royal_oak: {
      stone: '#837C70',
      wood: '#8E5B32',
      trim: '#E2B04A',
      iron: '#48392D',
      mirror: '#A6DAF0',
      velvet: '#8A2634',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gilded;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.055 * S;
  const plinthH = 0.19 * S;
  const deckH = 0.042 * S;
  const plinthTopY = footH + plinthH + deckH;
  const mirrorH = Math.max(0.95, mirrorHeight - 0.50) * S;
  const mirrorW = 0.72 * S;
  const frameD = 0.068 * S;
  const frameBorder = 0.072 * S;
  const plinthW = mirrorW + 0.30 * S;
  const plinthD = 0.50 * S;
  const rPillar = 0.036 * S;
  const pillarX = mirrorW * 0.5 + 0.082 * S;
  const axleY = plinthTopY + mirrorH * 0.5 + 0.145 * S;
  const pillarTopY = axleY + mirrorH * 0.36;
  const drawerW = plinthW * 0.52;
  const drawerH = plinthH * 0.62;
  const drawerD = plinthD * 0.68;
  const tiltRad = tiltAmount * (26 * Math.PI / 180);

  const L = strictLayout({
    S,
    footH,
    plinthH,
    deckH,
    plinthTopY,
    mirrorH,
    mirrorW,
    frameD,
    frameBorder,
    plinthW,
    plinthD,
    rPillar,
    pillarX,
    axleY,
    pillarTopY,
    drawerW,
    drawerH,
    drawerD,
    hasCandelabra,
    tiltRad
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_mirror_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_mirror_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matTrim = makeMat('mat_mirror_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mirror_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matMirror = makeMat('mat_mirror_glass', 'glass_clear', {
    color: pal.mirror,
    roughness: 0.10,
    metalness: 0.42,
    hdrMetalness: 0.88,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08
  });
  const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_mirror_wax', 'organic_skin', {
    color: '#F4EAD5',
    roughness: 0.48,
    metalness: 0.02
  });
  const matGem = makeMat('mat_mirror_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_mirror_flame', 'emissive_core', {
    color: '#FFB84D',
    roughness: 0.16,
    metalness: 0.0,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFAE38',
    nightEmissiveIntensity: 1.65
  });

  const matMirrorRuneDecal = makeCanvasDecal('mat_mirror_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.28);
    ctx2d.lineTo(w * 0.44, h * 0.12);
    ctx2d.moveTo(w * 0.20, h * 0.36);
    ctx2d.lineTo(w * 0.56, h * 0.16);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(220, 245, 255, 0.72)';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(24, 34, w - 48, h - 68);

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.20, 24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.13);
    ctx2d.lineTo(w * 0.55, h * 0.20);
    ctx2d.lineTo(w * 0.5, h * 0.27);
    ctx2d.lineTo(w * 0.45, h * 0.20);
    ctx2d.closePath();
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.82, 18, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 512,
    roughness: 0.14,
    metalness: 0.15,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matBackSealDecal = makeCanvasDecal('mat_mirror_back_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2C221A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', w * 0.5, h * 0.5, w * 0.45);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.34,
    metalness: 0.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gilded;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_mirror_stone) matByName.mat_mirror_stone.color.set(p.stone);
    if (matByName.mat_mirror_wood) matByName.mat_mirror_wood.color.set(p.wood);
    if (matByName.mat_mirror_trim) matByName.mat_mirror_trim.color.set(p.trim);
    if (matByName.mat_mirror_iron) matByName.mat_mirror_iron.color.set(p.iron);
    if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.mirror);
    if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
    if (matByName.mat_mirror_gem) {
      matByName.mat_mirror_gem.color.set(gHex);
      setDayEmissive(matByName.mat_mirror_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_mirror_gem, gHex, 1.45);
    }
    if (matByName.mat_mirror_flame) {
      setDayEmissive(matByName.mat_mirror_flame, '#FF9E2C', 0.45);
      setNightEmissive(matByName.mat_mirror_flame, '#FFAE38', 1.65);
    }
    if (matByName.mat_mirror_rune_decal) {
      setDayEmissive(matByName.mat_mirror_rune_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_mirror_rune_decal, gHex, 0.85);
    }
  });

  // --- A. Stepped Stone Plinth, Clawed Feet & Recessed Drawer Bay ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.13 * S, 0.014 * S, 2, smooth, 0.88));
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.068 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.068 * S);
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const cap = makeMesh(`stand_foot_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matTrim);
      cap.position.set(fx, L.footH - 0.006 * S, fz);
      animGroup.add(cap);
    }
  }
  footGeo.dispose();
  footCapGeo.dispose();

  const plinthGeo = makeRecessedPanel(
    L.plinthW,
    L.plinthH,
    L.plinthD,
    0.048 * S,
    L.drawerD * 0.94,
    0.014 * S,
    { upAxis: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.028 * S,
    L.deckH,
    L.plinthD - 0.028 * S,
    0.012 * S,
    2,
    smooth,
    0.96
  ));
  const deckMesh = markNamedPart(makeMesh('stand_plinth_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.footH + L.plinthH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH - 0.012 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matTrim);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.012 * S));
      animGroup.add(brk);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.78, sz * (L.plinthD * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }
  }
  cornerBracketGeo.dispose();

  // --- B. Sliding Pedestal Relic Drawer (Prismatic Joint) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_base_pivot',
    animGroup,
    [0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5 - L.drawerD * 0.5 - 0.012 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['z'],
      limitsMeters: { z: [0, 0.22 * S] },
      defaultOpenRatio: 0
    }
  ));

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('stand_relic_drawer', drawerBoxGeo, matWood));
  drawerPivot.add(drawerBox);
  drawerBoxGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.052 * S, 0.014 * S, L.drawerD - 0.052 * S, 0.004 * S, 1, 2.2);
  const liner = makeMesh('drawer_velvet_liner', linerGeo, matVelvet);
  liner.position.set(0, -L.drawerH * 0.22, 0);
  drawerPivot.add(liner);
  linerGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.036 * S, -0.026 * S], [-0.036 * S, -0.026 * S]],
    0.012 * S,
    0.004 * S,
    { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const esc = makeMesh('drawer_pull_plate', escGeo, matTrim);
  esc.position.set(0, 0, L.drawerD * 0.5 + 0.006 * S);
  drawerPivot.add(esc);
  escGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
  const pullRing = makeMesh('drawer_pull_ring', pullRingGeo, matTrim);
  pullRing.position.set(0, -0.016 * S, L.drawerD * 0.5 + 0.018 * S);
  drawerPivot.add(pullRing);
  pullRingGeo.dispose();

  // --- C. Twin Gothic Upright Pillars, Knee Braces, Rear Cross-Bracing & Trunnions ---
  const pillarSpanH = L.pillarTopY - L.plinthTopY + 0.022 * S;
  const pillarProfile = [
    [0, 0],
    [L.rPillar * 1.48, 0],
    [L.rPillar * 1.42, 0.045 * S],
    [L.rPillar * 1.10, 0.095 * S],
    [L.rPillar * 0.94, pillarSpanH * 0.26],
    [L.rPillar * 1.18, pillarSpanH * 0.34],
    [L.rPillar * 0.92, pillarSpanH * 0.42],
    [L.rPillar * 0.98, L.axleY - L.plinthTopY - 0.04 * S],
    [L.rPillar * 1.32, L.axleY - L.plinthTopY + 0.02 * S],
    [L.rPillar * 0.92, L.axleY - L.plinthTopY + 0.09 * S],
    [L.rPillar * 0.84, pillarSpanH * 0.86],
    [L.rPillar * 1.18, pillarSpanH * 0.92],
    [L.rPillar * 0.52, pillarSpanH * 0.97],
    [0, pillarSpanH + 0.055 * S]
  ];
  const pillarGeo = makeLatheProfile(pillarProfile, 12, null, 38);

  const knobProfile = [
    [0, 0],
    [0.020 * S, 0],
    [0.022 * S, 0.028 * S],
    [0.042 * S, 0.044 * S],
    [0.044 * S, 0.068 * S],
    [0.026 * S, 0.088 * S],
    [0, 0.098 * S]
  ];
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile(knobProfile, 12, null, 36));
  const collarRingGeo = new THREE.TorusGeometry(L.rPillar * 1.18, 0.009 * S, 8, 16);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;
    const pillar = markNamedPart(makeMesh(`stand_pillar_${tag}`, pillarGeo, matWood));
    pillar.position.set(px, L.plinthTopY - 0.022 * S, 0);
    animGroup.add(pillar);

    const collarBot = makeMesh(`pillar_collar_bot_${tag}`, collarRingGeo, matTrim);
    collarBot.rotation.x = Math.PI * 0.5;
    collarBot.position.set(px, L.plinthTopY + 0.06 * S, 0);
    animGroup.add(collarBot);

    const collarTop = makeMesh(`pillar_collar_top_${tag}`, collarRingGeo, matTrim);
    collarTop.rotation.x = Math.PI * 0.5;
    collarTop.position.set(px, L.pillarTopY - 0.05 * S, 0);
    animGroup.add(collarTop);

    // Sculpted scroll knee braces fore and aft
    for (const sz of [-1, 1]) {
      const bracePts = [
        [px, L.plinthTopY + 0.24 * S, sz * 0.015 * S],
        [px, L.plinthTopY + 0.13 * S, sz * (L.plinthD * 0.24)],
        [px, L.plinthTopY + 0.015 * S, sz * (L.plinthD * 0.40)]
      ];
      const braceGeo = makeTaperedTube(bracePts, [0.016 * S, 0.020 * S, 0.024 * S], 10, 8, {
        profile: 'strap',
        aspect: 1.35,
        normalHint: [1, 0, 0]
      });
      const brace = makeMesh(`pillar_brace_${tag}_${sz > 0 ? 'f' : 'b'}`, braceGeo, matIron);
      animGroup.add(brace);
      braceGeo.dispose();
    }

    // Outer brass trunnion adjustment knob
    const knob = makeMesh(`trunnion_knob_${tag}`, knobGeo, matTrim);
    knob.position.set(px + sx * (L.rPillar * 0.72), L.axleY, 0);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(knob);

    // Horizontal axle pin bridging pillar into mirror frame
    makeStrutBetween(
      `trunnion_axle_${tag}`,
      [px, L.axleY, 0],
      [sx * (L.mirrorW * 0.5 - 0.02 * S), L.axleY, 0],
      0.016 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  }
  pillarGeo.dispose();
  knobGeo.dispose();
  collarRingGeo.dispose();

  // Rear lower wrought-iron X-brace for structural strength & back_34 richness
  makeStrutBetween(
    'stand_rear_stretcher',
    [-L.pillarX, L.plinthTopY + 0.085 * S, -L.plinthD * 0.28],
    [L.pillarX, L.plinthTopY + 0.085 * S, -L.plinthD * 0.28],
    0.014 * S,
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'stand_rear_strut_l',
    [-L.pillarX, L.plinthTopY + 0.26 * S, -0.015 * S],
    [0, L.plinthTopY + 0.085 * S, -L.plinthD * 0.28],
    0.011 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'stand_rear_strut_r',
    [L.pillarX, L.plinthTopY + 0.26 * S, -0.015 * S],
    [0, L.plinthTopY + 0.085 * S, -L.plinthD * 0.28],
    0.011 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // --- D. Optional Twin Wrought-Iron Candelabra Sconces (Structure Knob) ---
  if (L.hasCandelabra) {
    const rCandle = 0.026 * S;
    const candleH = 0.145 * S;
    const panProfile = [
      [0, 0],
      [0.016 * S, 0],
      [0.022 * S, 0.014 * S],
      [0.056 * S, 0.024 * S],
      [0.062 * S, 0.036 * S],
      [0.052 * S, 0.038 * S],
      [0.044 * S, 0.026 * S],
      [0, 0.022 * S]
    ];
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile(panProfile, 12, null, 34));

    const candleProfile = [
      [0, 0],
      [rCandle * 1.04, 0],
      [rCandle, candleH * 0.84],
      [rCandle * 1.08, candleH * 0.94],
      [rCandle * 0.82, candleH],
      [0, candleH * 0.96]
    ];
    const candleGeo = makeLatheProfile(candleProfile, 10, null, 36);

    const flameProfile = [
      [0, 0],
      [0.010 * S, 0.012 * S],
      [0.016 * S, 0.032 * S],
      [0.011 * S, 0.056 * S],
      [0, 0.078 * S]
    ];
    const flameGeo = makeLatheProfile(flameProfile, 10, null, 45);

    const sconceBaseY = L.axleY + 0.22 * S;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armStart = [sx * L.pillarX, sconceBaseY, 0.01 * S];
      const armMid = [sx * (L.pillarX + 0.11 * S), sconceBaseY - 0.045 * S, 0.08 * S];
      const armEnd = [sx * (L.pillarX + 0.145 * S), sconceBaseY + 0.045 * S, 0.12 * S];

      const armGeo = makeTaperedTube([armStart, armMid, armEnd], [0.015 * S, 0.013 * S, 0.012 * S], 12, 8, {
        profile: 'round'
      });
      const armMesh = markNamedPart(makeMesh(`candelabra_arm_${tag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const pan = makeMesh(`candelabra_pan_${tag}`, panGeo, matTrim);
      pan.position.set(armEnd[0], armEnd[1] - 0.006 * S, armEnd[2]);
      animGroup.add(pan);

      const candle = makeMesh(`candelabra_candle_${tag}`, candleGeo, matWax);
      candle.position.set(armEnd[0], armEnd[1] + 0.014 * S, armEnd[2]);
      candle.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
      animGroup.add(candle);

      const flame = makeMesh(`candelabra_flame_${tag}`, flameGeo, matFlame, false);
      flame.position.set(armEnd[0], armEnd[1] + 0.014 * S + candleH - 0.004 * S, armEnd[2]);
      animGroup.add(flame);
    }

    panGeo.dispose();
    candleGeo.dispose();
    flameGeo.dispose();
  }

  // --- E. Tilting Gothic Arch Mirror Frame, Glass, Backboard & Arcane Crown ---
  const mirrorPivot = markNamedPart(mountPivotAtLocal('mirror_pivot', animGroup, [0, L.axleY, 0], {
    role: 'mirror_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    defaultOpenRatio: tiltAmount
  }));
  const mirrorOffset = makeOffsetGroup(mirrorPivot, 'mirror_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const halfW = L.mirrorW * 0.5;
  const halfH = L.mirrorH * 0.5;
  const shoulderY = halfH * 0.34;
  const outerArchPts = [
    [-halfW, -halfH],
    [halfW, -halfH],
    [halfW, shoulderY],
    [halfW * 0.86, halfH * 0.64],
    [halfW * 0.52, halfH * 0.86],
    [0, halfH],
    [-halfW * 0.52, halfH * 0.86],
    [-halfW * 0.86, halfH * 0.64],
    [-halfW, shoulderY]
  ];

  const inW = halfW - L.frameBorder;
  const inBot = -halfH + L.frameBorder;
  const inTop = halfH - L.frameBorder * 1.25;
  const inShoulder = shoulderY - L.frameBorder * 0.15;
  const innerArchPts = [
    [-inW, inBot],
    [inW, inBot],
    [inW, inShoulder],
    [inW * 0.85, inTop * 0.62],
    [inW * 0.50, inTop * 0.85],
    [0, inTop],
    [-inW * 0.50, inTop * 0.85],
    [-inW * 0.85, inTop * 0.62],
    [-inW, inShoulder]
  ];

  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.frameD, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    bevelSegments: 2,
    holes: [innerArchPts]
  }));
  const frameMesh = markNamedPart(makeMesh('mirror_gothic_frame', frameGeo, matWood));
  mirrorOffset.add(frameMesh);
  frameGeo.dispose();

  // Inner gilded bezel molding around the arch opening
  const bezelOutPts = innerArchPts.map(([x, y]) => [x * 1.055, y > 0 ? y + 0.014 * S : y - 0.014 * S]);
  const bezelInPts = innerArchPts.map(([x, y]) => [x * 0.96, y > 0 ? y - 0.012 * S : y + 0.012 * S]);
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOutPts, L.frameD * 0.58, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1,
    holes: [bezelInPts]
  }));
  const bezelMesh = makeMesh('mirror_inner_bezel', bezelGeo, matTrim);
  bezelMesh.position.set(0, 0, L.frameD * 0.24);
  mirrorOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Mirror glass pane seated cleanly inside the recessed cavity
  const glassPts = innerArchPts.map(([x, y]) => [x * 1.03, y > 0 ? y + 0.008 * S : y - 0.008 * S]);
  const glassGeo = makeBeveledExtrude(glassPts, 0.016 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  });
  const glassMesh = markNamedPart(makeMesh('mirror_glass_pane', glassGeo, matMirror));
  glassMesh.position.set(0, 0, 0.004 * S);
  mirrorOffset.add(glassMesh);
  glassGeo.dispose();

  mountSurfaceDecal('mirror_arcane_sheen', glassMesh, matMirrorRuneDecal, [inW * 1.72, (inTop - inBot) * 0.78], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: mirrorOffset
  });

  // Solid sculpted backboard behind glass (zero Z-fighting with glass, rich back_34 detailing)
  const backPts = outerArchPts.map(([x, y]) => [x * 0.94, y * 0.95]);
  const backGeo = makeBeveledExtrude(backPts, 0.020 * S, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 1
  });
  const backMesh = markNamedPart(makeMesh('mirror_backboard', backGeo, matWood));
  backMesh.position.set(0, 0, -L.frameD * 0.30);
  mirrorOffset.add(backMesh);
  backGeo.dispose();

  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.mirrorH * 0.76, 0.016 * S, 0.005 * S, 1, 2.4));
  const backSpine = makeMesh('mirror_back_spine', backSpineGeo, matIron);
  backSpine.position.set(0, -0.04 * S, -L.frameD * 0.46);
  mirrorOffset.add(backSpine);
  backSpineGeo.dispose();

  const backCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mirrorW * 0.74, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const backCross = makeMesh('mirror_back_crossbar', backCrossGeo, matIron);
  backCross.position.set(0, 0, -L.frameD * 0.46);
  mirrorOffset.add(backCross);
  backCrossGeo.dispose();

  mountSurfaceDecal('mirror_back_seal_decal', backMesh, matBackSealDecal, [0.22 * S, 0.22 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: mirrorOffset
  });

  // Side trunnion strap collars + decorative arch bezel studs
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.115 * S, L.frameD + 0.016 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`mirror_trunnion_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
    strap.position.set(sx * (halfW - 0.010 * S), 0, 0);
    mirrorOffset.add(strap);
  }
  strapGeo.dispose();

  const studCoords = [
    [-halfW + 0.036 * S, -halfH + 0.036 * S],
    [halfW - 0.036 * S, -halfH + 0.036 * S],
    [-halfW + 0.036 * S, shoulderY],
    [halfW - 0.036 * S, shoulderY],
    [-halfW * 0.56, halfH * 0.78],
    [halfW * 0.56, halfH * 0.78]
  ];
  for (const [idx, [sx, sy]] of studCoords.entries()) {
    const stud = makeMesh(`mirror_frame_stud_${idx + 1}`, rivetGeo, matTrim);
    stud.position.set(sx, sy, L.frameD * 0.5 + 0.006 * S);
    mirrorOffset.add(stud);
  }
  rivetGeo.dispose();

  // Ornate Gothic Crown Crest & Arcane Core Pivot
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.14 * S, -0.02 * S],
      [-0.08 * S, 0.06 * S],
      [-0.11 * S, 0.11 * S],
      [-0.04 * S, 0.10 * S],
      [0, 0.18 * S],
      [0.04 * S, 0.10 * S],
      [0.11 * S, 0.11 * S],
      [0.08 * S, 0.06 * S],
      [0.14 * S, -0.02 * S],
      [0, -0.055 * S]
    ],
    0.034 * S,
    0.007 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const crestMesh = markNamedPart(makeMesh('mirror_crown_crest', crestGeo, matTrim));
  crestMesh.position.set(0, halfH + 0.010 * S, 0);
  mirrorOffset.add(crestMesh);
  crestGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', mirrorOffset, [0, halfH + 0.055 * S, 0.026 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-360, 360], z: [-15, 15] }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const crownGem = markNamedPart(makeMesh('mirror_arcane_gem', gemGeo, matGem, false));
  crownGem.scale.set(0.85, 1.35, 0.65);
  corePivot.add(crownGem);
  gemGeo.dispose();

  // --- F. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.plinthD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', mirrorOffset, [0, 0, L.frameD * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, deckMesh], {
    name: 'col_mirror_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([frameMesh, crestMesh], {
    name: 'col_mirror_frame',
    type: 'box',
    parentNode: mirrorOffset,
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