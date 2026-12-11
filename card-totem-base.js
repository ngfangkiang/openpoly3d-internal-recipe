// Asset: card_totem_base | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'card_totem_base',
  name: 'Card Totem Base',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'card_display_stand', 'arcane_pedestal', 'customizable_colorway'],
  sceneTags: ['card', 'totem', 'base', 'pedestal', 'tabletop', 'arcane', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed upper card-dock channel for upright hero cards, slabs, or spell tokens',
    top_stack: 'Top center of the totem cradle deck for stacking relics or status markers',
    slot_1: 'Left totem pillar crown or shoulder pad for mana orbs or counter gems',
    slot_2: 'Right totem pillar crown or shoulder pad for mana orbs or counter gems'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'ivory_sanctum', 'jade_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.22,
      max: 0.54,
      step: 0.04
    },
    hasRunePillars: {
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
      label: 'Obsidian Gold Totem',
      values: { colorway: 'obsidian_gold', accentColor: '', baseWidth: 0.76, pillarHeight: 0.36, hasRunePillars: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Card Stand',
      values: { colorway: 'ivory_sanctum', accentColor: '', baseWidth: 0.56, pillarHeight: 0.22, hasRunePillars: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Jade Relic Altar',
      values: { colorway: 'jade_relic', accentColor: '', baseWidth: 1.04, pillarHeight: 0.54, hasRunePillars: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Surge Totem',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', baseWidth: 0.80, pillarHeight: 0.40, hasRunePillars: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sanctum Plinth',
      values: { colorway: 'ivory_sanctum', accentColor: '#FF9E2C', baseWidth: 0.92, pillarHeight: 0.28, hasRunePillars: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_spell_card',
    'mana_crystal_shard',
    'tabletop_dice_tray',
    'rune_turn_marker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'ivory_sanctum', 'jade_relic'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseWidth = clamp(options.baseWidth, 0.56, 1.04, 0.76);
  const pillarHeight = clamp(options.pillarHeight, 0.22, 0.54, 0.36);
  const hasRunePillars = options.hasRunePillars !== undefined ? Boolean(options.hasRunePillars) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseWidth, pillarHeight, hasRunePillars, nightMode, scale: scaleVal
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
    obsidian_gold: { stone: '#3E444F', slate: '#2B3038', brass: '#D4A24C', iron: '#4B5360', velvet: '#5C2236', core: '#00E5FF', decalBg: '#232831', decalInk: '#F2C96B' },
    ivory_sanctum: { stone: '#DCD5C8', slate: '#ACA393', brass: '#D9A74A', iron: '#626B78', velvet: '#2F5AA8', core: '#FF9E2C', decalBg: '#463F37', decalInk: '#FFF2D6' },
    jade_relic:    { stone: '#426B5E', slate: '#2B4A41', brass: '#E0B24C', iron: '#3A4A46', velvet: '#7A2E3A', core: '#3BFF9C', decalBg: '#1F3630', decalInk: '#E8D08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const wBase = baseWidth * S;
  const dBase = Math.max(0.42 * S, wBase * 0.62);
  const footH = 0.032 * S;
  const lowerH = 0.095 * S;
  const trimH = 0.028 * S;
  const upperW = wBase * 0.76;
  const upperD = dBase * 0.74;
  const upperH = 0.145 * S;

  const lowerTopY = footH + lowerH;
  const trimTopY = lowerTopY + trimH;
  const upperCenterY = trimTopY + upperH * 0.5;
  const upperTopY = trimTopY + upperH;

  const cradleW = Math.min(upperW * 0.84, 0.56 * S);
  const cradleD = 0.125 * S;
  const cradleH = 0.078 * S;
  const cradleZ = -0.025 * S;
  const cradleBorder = 0.024 * S;
  const cradleRecess = cradleH * 0.72;
  const cradleCenterY = upperTopY + cradleH * 0.5 - 0.010 * S;
  const cradleTopY = cradleCenterY + cradleH * 0.5;
  const slotFloorY = cradleTopY - cradleRecess + 0.008 * S;

  const backstopH = 0.135 * S;
  const backstopW = cradleW * 0.62;
  const backstopZ = cradleZ - cradleD * 0.5 - 0.018 * S;

  const pillarX = wBase * 0.43;
  const pillarW = 0.115 * S;
  const pillarH = pillarHeight * S;
  const pillarBaseY = lowerTopY - 0.012 * S;
  const pillarTopY = pillarBaseY + pillarH;

  const altarW = Math.min(upperW * 0.42, 0.24 * S);
  const altarH = upperH * 0.76;
  const altarD = 0.056 * S;
  const altarZ = upperD * 0.5 + 0.012 * S;
  const coreY = upperCenterY + 0.004 * S;
  const coreZ = altarZ + 0.004 * S;

  const plaqueW = Math.min(wBase * 0.44, 0.30 * S);
  const plaqueH = lowerH * 0.66;
  const sealDiam = Math.min(upperH * 0.72, 0.105 * S);
  const rCrystal = 0.026 * S;
  const rRivet = 0.011 * S;
  const rCoreRing = 0.036 * S;

  const L = strictLayout({
    S, wBase, dBase, footH, lowerH, trimH, upperW, upperD, upperH,
    lowerTopY, trimTopY, upperCenterY, upperTopY,
    cradleW, cradleD, cradleH, cradleZ, cradleBorder, cradleRecess, cradleCenterY, cradleTopY, slotFloorY,
    backstopH, backstopW, backstopZ,
    pillarX, pillarW, pillarH, pillarBaseY, pillarTopY,
    altarW, altarH, altarD, altarZ, coreY, coreZ,
    plaqueW, plaqueH, sealDiam, rCrystal, rRivet, rCoreRing,
    hasRunePillars
  });

  const smooth = roleProfile.smoothness || 2.35;
  const bevelSegs = Math.max(2, roleProfile.bevelSegments || 2);

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSlate = makeMat('mat_totem_slate', 'secondary_trim', {
    color: pal.slate, roughness: 0.78, metalness: 0.06, microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_totem_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_totem_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.16,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_slate) matByName.mat_totem_slate.color.set(p.slate);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_velvet) matByName.mat_totem_velvet.color.set(p.velvet);
    if (matByName.mat_totem_core) {
      matByName.mat_totem_core.color.set(cHex);
      setDayEmissive(matByName.mat_totem_core, cHex, 0.22);
      setNightEmissive(matByName.mat_totem_core, cHex, 1.40);
    }
  });

  const makeOctagonPts = (rx, rz, chamfer = 0.28) => {
    const cx = rx * (1 - chamfer);
    const cz = rz * (1 - chamfer);
    return [
      [-cx, -rz], [cx, -rz], [rx, -cz], [rx, cz],
      [cx, rz], [-cx, rz], [-rx, cz], [-rx, -cz]
    ];
  };

  // 1. Corner Feet & Lower Stepped Octagonal Plinth
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.012 * S, {
    segments: 2, smoothness: smooth, taper: 0.88
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.wBase * 0.36), (L.footH + 0.012 * S) * 0.5, sz * (L.dBase * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.wBase * 0.5, L.dBase * 0.5, 0.24),
    L.lowerH, 0.012 * S,
    { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: bevelSegs }
  ));
  const lowerPlinth = markNamedPart(makeMesh('totem_plinth_lower', lowerGeo, matStone));
  lowerPlinth.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerPlinth);
  lowerGeo.dispose();

  // 2. Stepped Brass Mid Trim Band & Upper Tapered Stone Pedestal
  const trimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.wBase * 0.43, L.dBase * 0.43, 0.24),
    L.trimH + 0.012 * S, 0.008 * S,
    { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: bevelSegs }
  ));
  const midTrim = markNamedPart(makeMesh('totem_mid_trim', trimGeo, matBrass));
  midTrim.position.set(0, L.lowerTopY + L.trimH * 0.5 - 0.004 * S, 0);
  animGroup.add(midTrim);
  trimGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH + 0.012 * S, L.upperD, 0.018 * S, {
    segments: 2, smoothness: smooth, taper: 0.90
  }));
  const upperPlinth = markNamedPart(makeMesh('totem_plinth_upper', upperGeo, matSlate));
  upperPlinth.position.set(0, L.upperCenterY - 0.004 * S, 0);
  animGroup.add(upperPlinth);
  upperGeo.dispose();

  // Corner Brass Rivets & Deck Studs
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.wBase * 0.34), L.lowerTopY + 0.004 * S, sz * (L.dBase * 0.34));
      animGroup.add(rivet);

      const stud = makeMesh(`deck_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (L.upperW * 0.38), L.upperTopY + 0.005 * S, sz * (L.upperD * 0.36));
      animGroup.add(stud);
    }
  }
  rivetGeo.dispose();
  studGeo.dispose();

  // 3. Recessed Card Cradle Housing, Velvet Lining, Emissive Slot Strip & Retaining Clamps
  const cradleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.cradleW, L.cradleH, L.cradleD, L.cradleBorder, L.cradleRecess, 0.008 * S, { upAxis: '+y' }
  ));
  const cradleMesh = markNamedPart(makeMesh('card_cradle_housing', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.cradleCenterY, L.cradleZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const liningW = Math.max(0.08 * S, L.cradleW - L.cradleBorder * 2 - 0.014 * S);
  const liningD = Math.max(0.03 * S, L.cradleD - L.cradleBorder * 2 - 0.014 * S);
  const liningGeo = makeRoundedBox(liningW, 0.014 * S, liningD, 0.004 * S, 1, 2.4);
  const liningMesh = markNamedPart(makeMesh('card_slot_lining', liningGeo, matVelvet));
  liningMesh.position.set(0, L.slotFloorY - 0.002 * S, L.cradleZ);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const runeBarGeo = makeRoundedBox(liningW * 0.86, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const runeBar = markNamedPart(makeMesh('card_slot_rune_bar', runeBarGeo, matCore, false));
  runeBar.position.set(0, L.slotFloorY + 0.005 * S, L.cradleZ);
  animGroup.add(runeBar);
  runeBarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.028 * S, 0], [0.024 * S, 0.082 * S], [0.004 * S, 0.102 * S], [-0.022 * S, 0.072 * S]],
    0.044 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const clampMesh = markNamedPart(makeMesh(`card_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matIron));
    clampMesh.position.set(sx * (L.cradleW * 0.5 + 0.006 * S), L.upperTopY - 0.008 * S, L.cradleZ);
    if (sx < 0) clampMesh.rotation.y = Math.PI;
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // 4. Sculpted Dorsal Backstop Arch (Enriches Silhouette & Back-3/4 View)
  const backstopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.backstopW * 0.5, 0],
      [L.backstopW * 0.5, 0],
      [L.backstopW * 0.36, L.backstopH * 0.72],
      [0, L.backstopH],
      [-L.backstopW * 0.36, L.backstopH * 0.72]
    ],
    0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: bevelSegs }
  ));
  const backstopMesh = markNamedPart(makeMesh('card_backstop_arch', backstopGeo, matStone));
  backstopMesh.position.set(0, L.upperTopY - 0.012 * S, L.backstopZ);
  animGroup.add(backstopMesh);
  backstopGeo.dispose();

  const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backstopW * 0.34, L.backstopH * 0.42, 0.018 * S, 0.005 * S, 1, 2.4));
  const backCrest = makeMesh('card_backstop_crest', backCrestGeo, matBrass);
  backCrest.position.set(0, L.upperTopY + L.backstopH * 0.46, L.backstopZ - 0.012 * S);
  animGroup.add(backCrest);
  backCrestGeo.dispose();

  // 5. Front Recessed Altar Niche & Zeroed core_pivot Energy Core
  const altarGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.altarW, L.altarH, L.altarD, 0.022 * S, L.altarD * 0.62, 0.007 * S, { upAxis: '+z' }
  ));
  const altarMesh = markNamedPart(makeMesh('front_altar_niche', altarGeo, matBrass));
  altarMesh.position.set(0, L.upperCenterY, L.altarZ - L.altarD * 0.36);
  animGroup.add(altarMesh);
  altarGeo.dispose();

  const pinGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.2);
  const corePin = makeMesh('core_cradle_pin', pinGeo, matIron);
  corePin.position.set(0, L.coreY - L.rCrystal - 0.012 * S, L.coreZ);
  animGroup.add(corePin);
  pinGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010, bobHz: 0.8 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  const coreCrystal = markNamedPart(makeMesh('totem_core_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(0.82, 1.28, 0.82);
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCoreRing, 0.0055 * S, 8, 18);
  const coreRing = markNamedPart(makeMesh('totem_core_ring', coreRingGeo, matBrass, false));
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // 6. Front Nameplate Plaque & High-Contrast Canvas Decal (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.022 * S, 0.006 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('totem_front_plaque', plaqueGeo, matIron));
  frontPlaque.position.set(0, L.footH + L.lowerH * 0.5, L.dBase * 0.5 + 0.005 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_totem_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.5);
    ctx2d.lineTo(44, h * 0.28);
    ctx2d.lineTo(64, h * 0.5);
    ctx2d.lineTo(44, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w - 24, h * 0.5);
    ctx2d.lineTo(w - 44, h * 0.28);
    ctx2d.lineTo(w - 64, h * 0.5);
    ctx2d.lineTo(w - 44, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOTEM', w * 0.5, h * 0.52, w - 144);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('totem_front_emblem', frontPlaque, matFrontDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Rear Mana Conduits & Circular Seal Medallion (-Z Back-3/4 Polish)
  const sealPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sealDiam, L.sealDiam, 0.020 * S, 0.006 * S, 1, 2.4));
  const rearSealPlate = markNamedPart(makeMesh('totem_rear_seal_plate', sealPlateGeo, matBrass));
  rearSealPlate.position.set(0, L.upperCenterY, -L.upperD * 0.5 - 0.004 * S);
  animGroup.add(rearSealPlate);
  sealPlateGeo.dispose();

  const matRearSeal = makeCanvasDecal('mat_totem_rear_seal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.26);
    ctx2d.lineTo(cx + w * 0.22, cy + w * 0.16);
    ctx2d.lineTo(cx - w * 0.22, cy + w * 0.16);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('totem_rear_seal_decal', rearSealPlate, matRearSeal, [L.sealDiam * 0.84, L.sealDiam * 0.84], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  for (const sx of [-1, 1]) {
    const conduitPts = [
      [sx * (L.upperW * 0.26), L.upperTopY - 0.028 * S, -L.upperD * 0.46],
      [sx * (L.upperW * 0.30), L.upperCenterY, -L.upperD * 0.56],
      [sx * (L.wBase * 0.28), L.lowerTopY - 0.015 * S, -L.dBase * 0.44]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, [0.014 * S, 0.016 * S, 0.015 * S], 10, 8, { profile: 'round' });
    const conduit = makeMesh(`rear_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matIron);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  // 8. Conditional Structure Knob: Flanking Rune Totem Pillars & Mana Crystals
  if (L.hasRunePillars) {
    const pilPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.24, 0.044 * S, L.pillarW * 1.24, 0.008 * S, {
      segments: 2, smoothness: smooth, taper: 0.90
    }));
    const pilShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.86, L.pillarH, L.pillarW * 0.86, 0.012 * S, {
      segments: 2, smoothness: smooth, taper: 0.78
    }));
    const pilCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.06, 0.026 * S, L.pillarW * 1.06, 0.006 * S, 1, 2.6));
    const pilCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.92, 0.024 * S, L.pillarW * 0.92, 0.006 * S, 1, 2.6));
    const pilCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal * 0.88, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.pillarX;
      const pz = L.cradleZ;

      const pilPlinth = makeMesh(`pillar_plinth_${tag}`, pilPlinthGeo, matSlate);
      pilPlinth.position.set(px, L.lowerTopY + 0.010 * S, pz);
      animGroup.add(pilPlinth);

      const pilShaft = markNamedPart(makeMesh(`totem_pillar_${tag}`, pilShaftGeo, matStone));
      pilShaft.position.set(px, L.pillarBaseY + L.pillarH * 0.5, pz);
      animGroup.add(pilShaft);

      const pilBotCollar = makeMesh(`pillar_collar_bot_${tag}`, pilCollarGeo, matBrass);
      pilBotCollar.position.set(px, L.pillarBaseY + 0.042 * S, pz);
      animGroup.add(pilBotCollar);

      const pilTopCollar = makeMesh(`pillar_crown_${tag}`, pilCrownGeo, matBrass);
      pilTopCollar.position.set(px, L.pillarTopY - 0.006 * S, pz);
      animGroup.add(pilTopCollar);

      const pilCrystal = markNamedPart(makeMesh(`pillar_crystal_${tag}`, pilCrystalGeo, matCore, false));
      pilCrystal.scale.set(0.76, 1.38, 0.76);
      pilCrystal.position.set(px, L.pillarTopY + L.rCrystal * 1.12, pz);
      animGroup.add(pilCrystal);

      makeStrutBetween(
        `pillar_bridge_strut_${tag}`,
        [px - sx * (L.pillarW * 0.34), L.upperCenterY, pz],
        [sx * (L.upperW * 0.44), L.upperCenterY, pz],
        0.016 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    pilPlinthGeo.dispose();
    pilShaftGeo.dispose();
    pilCollarGeo.dispose();
    pilCrownGeo.dispose();
    pilCrystalGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.slotFloorY + 0.008 * S, L.cradleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cradleTopY, L.cradleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const slotY = L.hasRunePillars ? L.pillarTopY + L.rCrystal * 2.2 : L.upperTopY + 0.014 * S;
  const slotX = L.hasRunePillars ? L.pillarX : L.upperW * 0.38;
  addSocket('slot_1', animGroup, [slotX, slotY, L.cradleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-slotX, slotY, L.cradleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_totem_base',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}