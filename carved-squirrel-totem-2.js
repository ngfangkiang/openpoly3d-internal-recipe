// Asset: carved_squirrel_totem | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted woodland carved squirrel totem with stone altar plinth, held golden acorn, curled tail & glowing forest runes

export const meta = {
  id: 'carved_squirrel_totem',
  name: 'Carved Squirrel Totem',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'interactive_shrine', 'night_glow', 'customizable_colorway'],
  sceneTags: ['woodland', 'totem', 'squirrel', 'carved', 'wood', 'camping', 'shrine', 'folk_art', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown perch atop the carved squirrel head for perched birds, lanterns, or small relics',
    slot_1: 'Front stone altar ledge for acorn, crystal, or campfire tribute offerings',
    slot_2: 'Side totem peg for hanging woodland charms, lanterns, or trail tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_forest',
      options: ['cedar_forest', 'mossy_birch', 'ember_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.1
    },
    hasForestCharms: {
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
      label: 'Cedar Woodland Totem',
      values: { colorway: 'cedar_forest', accentColor: '', totemHeight: 1.85, hasForestCharms: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trailhead Waymarker',
      values: { colorway: 'mossy_birch', accentColor: '', totemHeight: 1.45, hasForestCharms: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Elder Grove Great Totem',
      values: { colorway: 'ember_walnut', accentColor: '', totemHeight: 2.35, hasForestCharms: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Spirit Totem',
      values: { colorway: 'cedar_forest', accentColor: '#00E5FF', totemHeight: 1.95, hasForestCharms: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Carved Monolith',
      values: { colorway: 'ember_walnut', accentColor: '#FF9E2C', totemHeight: 2.15, hasForestCharms: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mossy_trail_signpost',
    'carved_acorn_lantern',
    'woodland_camp_firepit',
    'timber_trail_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_forest', 'mossy_birch', 'ember_walnut'], 'cedar_forest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.45, 2.35, 1.85);
  const hasForestCharms = options.hasForestCharms !== undefined ? Boolean(options.hasForestCharms) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasForestCharms, nightMode, scale: scaleVal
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
    cedar_forest: {
      wood: '#9C6B3F', woodDark: '#684122', woodLight: '#E8CFA8',
      paint: '#3B8C5A', stone: '#7A828E', moss: '#4E9A42',
      acorn: '#C98A3A', brass: '#D4A24C', rune: '#FF9E2C'
    },
    mossy_birch: {
      wood: '#BFA282', woodDark: '#7A5E44', woodLight: '#F4EAD5',
      paint: '#2E7D6B', stone: '#868E99', moss: '#56A846',
      acorn: '#B67B35', brass: '#C9A45C', rune: '#38E8B0'
    },
    ember_walnut: {
      wood: '#73482B', woodDark: '#472B19', woodLight: '#DFC198',
      paint: '#B84438', stone: '#686F7A', moss: '#477D3B',
      acorn: '#D9963B', brass: '#E0AF4E', rune: '#FF7B29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_forest;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthH = 0.24 * S;
  const rPlinthBot = 0.40 * S;
  const rPlinthTop = 0.31 * S;
  const pedH = Math.max(0.42 * S, totalH * 0.34);
  const pedBotY = plinthH - 0.02 * S;
  const pedTopY = pedBotY + pedH;
  const rTrunkBot = 0.22 * S;
  const rTrunkTop = 0.19 * S;

  const torsoH = Math.max(0.46 * S, totalH * 0.31);
  const torsoBotY = pedTopY - 0.025 * S;
  const torsoMidY = torsoBotY + torsoH * 0.48;
  const torsoTopY = torsoBotY + torsoH;
  const rTorso = 0.225 * S;

  const headH = Math.max(0.32 * S, totalH * 0.20);
  const headCenterY = torsoTopY + headH * 0.46;
  const headTopY = headCenterY + headH * 0.50;
  const rHead = 0.195 * S;
  const earH = 0.14 * S;
  const rAcorn = 0.095 * S;
  const rEye = 0.032 * S;
  const rBell = 0.036 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop,
    pedH, pedBotY, pedTopY, rTrunkBot, rTrunkTop,
    torsoH, torsoBotY, torsoMidY, torsoTopY, rTorso,
    headH, headCenterY, headTopY, rHead, earH, rAcorn, rEye, rBell,
    hasForestCharms
  });

  const sm = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matWoodLight = makeMat('mat_totem_wood_light', 'secondary_trim', {
    color: pal.woodLight, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matPaint = makeMat('mat_totem_paint', 'cloth_accent', {
    color: pal.paint, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_totem_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'bark'
  });
  const matAcorn = makeMat('mat_totem_acorn', 'primary_surface', {
    color: pal.acorn, roughness: 0.36, metalness: 0.08
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matObsidian = makeMat('mat_totem_obsidian', 'glass_clear', {
    color: '#25201E', roughness: 0.12, metalness: 0.14
  });
  const matRune = makeMat('mat_totem_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_forest;
    const glowHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_wood_light) matByName.mat_totem_wood_light.color.set(p.woodLight);
    if (matByName.mat_totem_paint) matByName.mat_totem_paint.color.set(p.paint);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
    if (matByName.mat_totem_acorn) matByName.mat_totem_acorn.color.set(p.acorn);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_rune) {
      matByName.mat_totem_rune.color.set(glowHex);
      setDayEmissive(matByName.mat_totem_rune, glowHex, 0.22);
      setNightEmissive(matByName.mat_totem_rune, glowHex, 1.45);
    }
  });

  // ---- Tier 0: Faceted Stone Plinth & Altar Ledge ----
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.98, L.plinthH * 0.45],
    [L.rPlinthBot * 0.86, L.plinthH * 0.56],
    [L.rPlinthTop, L.plinthH * 0.62],
    [L.rPlinthTop * 0.96, L.plinthH * 0.94],
    [L.rPlinthTop * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 10)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const altarLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.085 * S, 0.22 * S, 0.018 * S, 2, sm, 0.92));
  const altarLedge = markNamedPart(makeMesh('totem_altar_ledge', altarLedgeGeo, matStone));
  altarLedge.position.set(0, L.plinthH * 0.42, L.rPlinthBot * 0.78);
  animGroup.add(altarLedge);
  altarLedgeGeo.dispose();

  // ---- Tier 1: Carved Cedar Pedestal Trunk & Folk-Art Bands ----
  const trunkGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunkBot * 1.12, 0],
    [L.rTrunkBot * 1.06, L.pedH * 0.14],
    [L.rTrunkBot * 0.96, L.pedH * 0.34],
    [L.rTrunkBot * 0.92, L.pedH * 0.52],
    [L.rTrunkTop * 0.96, L.pedH * 0.74],
    [L.rTrunkTop * 1.08, L.pedH * 0.90],
    [L.rTrunkTop * 1.02, L.pedH],
    [0, L.pedH]
  ], 18);
  const trunkMesh = markNamedPart(makeMesh('totem_pedestal_trunk', trunkGeo, matWood));
  trunkMesh.position.set(0, L.pedBotY, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const bandSpecs = [
    ['totem_band_lower', L.pedBotY + L.pedH * 0.16, L.rTrunkBot * 1.08, 0.048 * S, matWoodDark],
    ['totem_band_upper', L.pedBotY + L.pedH * 0.84, L.rTrunkTop * 1.10, 0.052 * S, matPaint]
  ];
  for (const [bName, by, br, bh, bMat] of bandSpecs) {
    const bGeo = makeLatheProfile([
      [0, -bh * 0.5], [br * 0.92, -bh * 0.5], [br, -bh * 0.28],
      [br * 1.03, 0], [br, bh * 0.28], [br * 0.92, bh * 0.5], [0, bh * 0.5]
    ], 16);
    const bMesh = makeMesh(bName, bGeo, bMat);
    bMesh.position.set(0, by, 0);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  // Front carved shield medallion + canvas forest rune decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105 * S, 0.095 * S], [0.105 * S, 0.095 * S], [0.12 * S, -0.02 * S],
    [0, -0.125 * S], [-0.12 * S, -0.02 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
  const plaqueMesh = markNamedPart(makeMesh('totem_front_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.pedBotY + L.pedH * 0.50, L.rTrunkBot * 0.92);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#4A2E19';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8CFA8';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized carved oak leaf & acorn emblem
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy + h * 0.06, w * 0.15, h * 0.20, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - h * 0.10, w * 0.18, Math.PI, 0);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.28);
    ctx2d.lineTo(cx, cy - h * 0.16);
    ctx2d.stroke();
  }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('totem_plaque_emblem', plaqueMesh, matMedallionDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 carved timber spine chevrons along pedestal rear (-Z)
  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, -0.025 * S], [0, 0.042 * S], [0.085 * S, -0.025 * S],
    [0.068 * S, -0.052 * S], [0, 0.006 * S], [-0.068 * S, -0.052 * S]
  ], 0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (const [idx, frac] of [0.34, 0.54, 0.72].entries()) {
    const chev = makeMesh(`totem_rear_chevron_${idx + 1}`, chevronGeo, idx === 1 ? matPaint : matWoodLight);
    chev.position.set(0, L.pedBotY + L.pedH * frac, -L.rTrunkBot * 0.94);
    animGroup.add(chev);
  }
  chevronGeo.dispose();

  // ---- Tier 2: Sculpted Carved Squirrel Body, Haunches & Held Hero Acorn ----
  const torsoGeo = makeLatheProfile([
    [0, 0],
    [L.rTorso * 0.82, 0],
    [L.rTorso * 1.04, L.torsoH * 0.22],
    [L.rTorso * 1.00, L.torsoH * 0.48],
    [L.rTorso * 0.88, L.torsoH * 0.76],
    [L.rTorso * 0.72, L.torsoH * 0.94],
    [L.rTorso * 0.56, L.torsoH],
    [0, L.torsoH]
  ], 20, [1.05, 1.0, 0.96]);
  const torsoMesh = markNamedPart(makeMesh('squirrel_torso', torsoGeo, matWood));
  torsoMesh.position.set(0, L.torsoBotY, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Lighter carved cream belly inset panel (+Z)
  const bellyGeo = makeLatheProfile([
    [0, 0],
    [L.rTorso * 0.62, L.torsoH * 0.06],
    [L.rTorso * 0.74, L.torsoH * 0.34],
    [L.rTorso * 0.66, L.torsoH * 0.68],
    [L.rTorso * 0.42, L.torsoH * 0.88],
    [0, L.torsoH * 0.92]
  ], 14, [0.92, 1.0, 0.42]);
  const bellyMesh = makeMesh('squirrel_belly_carving', bellyGeo, matWoodLight);
  bellyMesh.position.set(0, L.torsoBotY + L.torsoH * 0.04, L.rTorso * 0.64);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Seated carved haunches + hind paws planted on pedestal top rim
  const haunchGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.86, scaleY: 1.15, scaleZ: 1.12, seed: 11
  });
  const hindPawGeo = makeRoundedBox(0.095 * S, 0.056 * S, 0.145 * S, 0.022 * S, 2, sm, 0.92);
  const toeRidgeGeo = makeRoundedBox(0.020 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`squirrel_haunch_${tag}`, haunchGeo, matWood);
    haunch.position.set(sx * L.rTorso * 0.78, L.torsoBotY + L.torsoH * 0.28, 0.02 * S);
    haunch.rotation.set(0.12, sx * 0.24, -sx * 0.14);
    animGroup.add(haunch);

    const paw = makeMesh(`squirrel_hindpaw_${tag}`, hindPawGeo, matWoodDark);
    paw.position.set(sx * L.rTorso * 0.68, L.pedTopY + 0.018 * S, L.rTorso * 0.74);
    paw.rotation.y = sx * 0.28;
    animGroup.add(paw);

    for (const tx of [-0.024 * S, 0, 0.024 * S]) {
      const toe = makeMesh(`squirrel_hindtoe_${tag}_${tx === 0 ? 'm' : tx > 0 ? 'i' : 'o'}`, toeRidgeGeo, matWoodLight);
      toe.position.set(sx * L.rTorso * 0.68 + tx, L.pedTopY + 0.016 * S, L.rTorso * 0.74 + 0.064 * S);
      animGroup.add(toe);
    }
  }
  haunchGeo.dispose(); hindPawGeo.dispose(); toeRidgeGeo.dispose();

  // Carved forearms sweeping forward to embrace the hero golden acorn
  const acornCenterY = L.torsoBotY + L.torsoH * 0.56;
  const acornCenterZ = L.rTorso * 1.04;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armGeo = makeTaperedTube([
      [sx * L.rTorso * 0.72, L.torsoBotY + L.torsoH * 0.78, 0.01 * S],
      [sx * L.rTorso * 0.92, L.torsoBotY + L.torsoH * 0.62, L.rTorso * 0.55],
      [sx * (L.rAcorn * 1.02), acornCenterY - 0.01 * S, acornCenterZ - 0.01 * S]
    ], [0.056 * S, 0.048 * S, 0.038 * S], 12, 10, { capEnds: true });
    const armMesh = makeMesh(`squirrel_arm_${tag}`, armGeo, matWood);
    animGroup.add(armMesh);
    armGeo.dispose();

    const forePawGeo = makeRoundedBox(0.058 * S, 0.054 * S, 0.068 * S, 0.018 * S, 2, sm);
    const forePaw = makeMesh(`squirrel_forepaw_${tag}`, forePawGeo, matWoodDark);
    forePaw.position.set(sx * (L.rAcorn * 0.95), acornCenterY - 0.012 * S, acornCenterZ + 0.012 * S);
    forePaw.rotation.y = -sx * 0.35;
    animGroup.add(forePaw);
    forePawGeo.dispose();
  }

  // Hero Carved Golden Acorn + Glowing Spirit Rune Inlay
  const acornNutGeo = makeLatheProfile([
    [0, -L.rAcorn * 1.22],
    [L.rAcorn * 0.32, -L.rAcorn * 0.95],
    [L.rAcorn * 0.88, -L.rAcorn * 0.35],
    [L.rAcorn * 1.00, L.rAcorn * 0.25],
    [L.rAcorn * 0.88, L.rAcorn * 0.68],
    [0, L.rAcorn * 0.74]
  ], 16);
  const acornNut = markNamedPart(makeMesh('totem_hero_acorn', acornNutGeo, matAcorn));
  acornNut.position.set(0, acornCenterY, acornCenterZ);
  acornNut.rotation.x = 0.16;
  animGroup.add(acornNut);
  acornNutGeo.dispose();

  const acornCapGeo = makeLatheProfile([
    [0, 0],
    [L.rAcorn * 1.14, 0],
    [L.rAcorn * 1.12, L.rAcorn * 0.28],
    [L.rAcorn * 0.82, L.rAcorn * 0.62],
    [L.rAcorn * 0.25, L.rAcorn * 0.76],
    [0, L.rAcorn * 0.78]
  ], 16);
  const acornCap = makeMesh('totem_hero_acorn_cap', acornCapGeo, matWoodDark);
  acornCap.position.set(0, acornCenterY + L.rAcorn * 0.44, acornCenterZ + 0.01 * S);
  acornCap.rotation.x = 0.16;
  animGroup.add(acornCap);
  acornCapGeo.dispose();

  const stemGeo = makeTaperedTube([
    [0, acornCenterY + L.rAcorn * 1.14, acornCenterZ + 0.025 * S],
    [0.014 * S, acornCenterY + L.rAcorn * 1.46, acornCenterZ + 0.042 * S]
  ], [0.015 * S, 0.010 * S], 6, 8, { capEnds: true });
  animGroup.add(makeMesh('totem_hero_acorn_stem', stemGeo, matWoodDark));
  stemGeo.dispose();

  const acornGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const acornGem = markNamedPart(makeMesh('totem_acorn_rune', acornGemGeo, matRune, false));
  acornGem.position.set(0, acornCenterY - 0.015 * S, acornCenterZ + L.rAcorn * 0.96);
  acornGem.scale.set(0.85, 1.25, 0.55);
  animGroup.add(acornGem);
  acornGemGeo.dispose();

  // ---- Tier 3: Giant Sculpted Curled Bushy Squirrel Tail (Back-3/4 Hero!) ----
  const tailPts = [
    [0, L.torsoBotY + L.torsoH * 0.18, -L.rTorso * 0.66],
    [0, L.torsoBotY + L.torsoH * 0.28, -L.rTorso * 1.42],
    [0, L.torsoBotY + L.torsoH * 0.66, -L.rTorso * 1.72],
    [0, L.torsoTopY + L.headH * 0.18, -L.rTorso * 1.62],
    [0, L.headTopY + 0.06 * S, -L.rTorso * 1.24],
    [0, L.headTopY + 0.14 * S, -L.rTorso * 0.62],
    [0, L.headTopY + 0.02 * S, -L.rTorso * 0.36]
  ];
  const tailRadii = [0.072 * S, 0.118 * S, 0.148 * S, 0.142 * S, 0.118 * S, 0.078 * S, 0.034 * S];
  const tailGeo = makeTaperedTube(tailPts, tailRadii, 24, 14, {
    profile: 'round', aspect: 1.08, normalHint: [0, 0, 1], capEnds: true
  });
  const tailMesh = markNamedPart(makeMesh('squirrel_bushy_tail', tailGeo, matWood));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // Carved dorsal wooden brace uniting upper back to curved tail (zero floating gap)
  const tailBrace = makeStrutBetween(
    'squirrel_tail_brace',
    [0, L.torsoTopY - 0.04 * S, -L.rTorso * 0.55],
    [0, L.torsoTopY + 0.02 * S, -L.rTorso * 1.55],
    [0.048 * S, 0.056 * S],
    matWoodDark,
    { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
  );
  void tailBrace;

  // Folk-art lighter wood stripe ribs flanking the bushy tail
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stripePts = tailPts.slice(1, 6).map(([x, y, z], i) => [
      x + sx * (tailRadii[i + 1] * 0.86),
      y,
      z - 0.01 * S
    ]);
    const stripeGeo = makeTaperedTube(stripePts, [0.026 * S, 0.032 * S, 0.030 * S, 0.024 * S, 0.016 * S], 14, 8, { capEnds: true });
    animGroup.add(makeMesh(`squirrel_tail_stripe_${tag}`, stripeGeo, matWoodLight));
    stripeGeo.dispose();
  }

  // ---- Tier 4: Expressive Carved Squirrel Head, Cheeks, Ears & Spirit Eyes ----
  const neckRingGeo = new THREE.TorusGeometry(L.rTorso * 0.62, 0.026 * S, 8, 18);
  const neckRing = makeMesh('squirrel_neck_collar', neckRingGeo, matBrass);
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.set(0, L.torsoTopY + 0.008 * S, 0);
  animGroup.add(neckRing);
  neckRingGeo.dispose();

  const headGeo = makeRoundedBox(L.rHead * 2.02, L.headH * 1.02, L.rHead * 1.92, L.rHead * 0.52, 3, 2.2, 0.94);
  const headMesh = markNamedPart(makeMesh('squirrel_head', headGeo, matWood));
  headMesh.position.set(0, L.headCenterY, 0.01 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Chubby carved cheeks, snout, nose & cute buck teeth
  const cheekGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.88, scaleZ: 0.92, seed: 23
  });
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`squirrel_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWoodLight);
    cheek.position.set(sx * L.rHead * 0.66, L.headCenterY - L.headH * 0.14, L.rHead * 0.54);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const snoutGeo = makeRoundedBox(0.115 * S, 0.082 * S, 0.095 * S, 0.032 * S, 2, 2.2);
  const snoutMesh = makeMesh('squirrel_snout', snoutGeo, matWoodLight);
  snoutMesh.position.set(0, L.headCenterY - L.headH * 0.12, L.rHead * 0.92);
  animGroup.add(snoutMesh);
  snoutGeo.dispose();

  const noseGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.18, scaleY: 0.84, scaleZ: 0.88, seed: 5 });
  const noseMesh = makeMesh('squirrel_nose', noseGeo, matObsidian);
  noseMesh.position.set(0, L.headCenterY - L.headH * 0.05, L.rHead * 1.14);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const toothGeo = makeRoundedBox(0.022 * S, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tooth = makeMesh(`squirrel_tooth_${sx > 0 ? 'l' : 'r'}`, toothGeo, matWoodLight);
    tooth.position.set(sx * 0.014 * S, L.headCenterY - L.headH * 0.27, L.rHead * 1.06);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Inlaid spirit eyes with brass bezel rims & carved brow arches
  const eyeBezelGeo = new THREE.TorusGeometry(L.rEye * 1.14, 0.008 * S, 8, 16);
  const eyeBallGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
  const browGeo = makeTaperedTube([
    [-0.044 * S, 0, 0], [0, 0.016 * S, 0.012 * S], [0.044 * S, 0.004 * S, 0]
  ], [0.012 * S, 0.016 * S, 0.011 * S], 8, 8, { capEnds: true });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ex = sx * L.rHead * 0.48;
    const ey = L.headCenterY + L.headH * 0.08;
    const ez = L.rHead * 0.84;

    const bezel = makeMesh(`squirrel_eye_bezel_${tag}`, eyeBezelGeo, matBrass);
    bezel.position.set(ex, ey, ez);
    bezel.rotation.y = sx * 0.34;
    animGroup.add(bezel);

    const eye = makeMesh(`squirrel_eye_${tag}`, eyeBallGeo, matRune, false);
    eye.position.set(ex, ey, ez + 0.004 * S);
    eye.scale.set(1.0, 1.08, 0.65);
    animGroup.add(eye);

    const brow = makeMesh(`squirrel_brow_${tag}`, browGeo, matWoodDark);
    brow.position.set(ex, ey + L.rEye * 1.48, ez + 0.012 * S);
    brow.rotation.set(0, sx * 0.32, -sx * 0.14);
    animGroup.add(brow);
  }
  eyeBezelGeo.dispose(); eyeBallGeo.dispose(); browGeo.dispose();

  // Forehead spirit diamond rune
  const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const browGem = makeMesh('squirrel_forehead_rune', browGemGeo, matRune, false);
  browGem.position.set(0, L.headCenterY + L.headH * 0.28, L.rHead * 0.92);
  browGem.scale.set(0.85, 1.35, 0.50);
  animGroup.add(browGem);
  browGemGeo.dispose();

  // Tall pointed carved squirrel ears with inner carved scoops & tip tufts
  const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.052 * S, 0], [0.052 * S, 0], [0.036 * S, L.earH * 0.68], [0, L.earH], [-0.036 * S, L.earH * 0.68]
  ], 0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const earInnerGeo = makeBeveledExtrude([
    [-0.028 * S, 0.016 * S], [0.028 * S, 0.016 * S], [0.018 * S, L.earH * 0.58], [0, L.earH * 0.78], [-0.018 * S, L.earH * 0.58]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`squirrel_ear_${tag}`, earOuterGeo, matWood));
    ear.position.set(sx * L.rHead * 0.58, L.headTopY - 0.035 * S, -0.01 * S);
    ear.rotation.set(-0.08, sx * 0.22, -sx * 0.22);
    animGroup.add(ear);

    const earIn = makeMesh(`squirrel_ear_inner_${tag}`, earInnerGeo, matWoodLight);
    earIn.position.set(sx * L.rHead * 0.59, L.headTopY - 0.032 * S, 0.012 * S);
    earIn.rotation.set(-0.08, sx * 0.22, -sx * 0.22);
    animGroup.add(earIn);
  }
  earOuterGeo.dispose(); earInnerGeo.dispose();

  // ---- Tier 5: Optional Woodland Totem Wing-Plumes, Brass Bells, Asymmetric Crown Feathers & Mossy Base ----
  if (L.hasForestCharms) {
    const wingPlumeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.065 * S], [0.22 * S, -0.088 * S], [0.30 * S, -0.035 * S],
      [0.26 * S, 0.028 * S], [0.32 * S, 0.072 * S], [0.20 * S, 0.115 * S],
      [0, 0.078 * S]
    ], 0.042 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));

    const bellGeo = makeLatheProfile([
      [0, 0], [L.rBell * 1.05, 0], [L.rBell * 0.88, L.rBell * 0.72],
      [L.rBell * 0.62, L.rBell * 1.45], [L.rBell * 0.24, L.rBell * 1.75], [0, L.rBell * 1.85]
    ], 12);

    const plumeY = L.pedBotY + L.pedH * 0.76;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const plume = markNamedPart(makeMesh(`totem_wing_plume_${tag}`, wingPlumeGeo, matPaint));
      plume.position.set(sx * (L.rTrunkTop * 0.86), plumeY, -0.015 * S);
      plume.rotation.set(0, sx > 0 ? 0 : Math.PI, sx * 0.10);
      animGroup.add(plume);

      const cordTopX = sx * (L.rTrunkTop * 0.86 + 0.24 * S);
      const cordTopY = plumeY - 0.055 * S;
      const bellTopY = cordTopY - 0.14 * S;
      makeStrutBetween(
        `totem_charm_cord_${tag}`,
        [cordTopX, cordTopY, -0.015 * S],
        [cordTopX, bellTopY, -0.015 * S],
        0.007 * S,
        matWoodDark,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );

      const bell = makeMesh(`totem_charm_bell_${tag}`, bellGeo, matBrass);
      bell.position.set(cordTopX, bellTopY - L.rBell * 1.65, -0.015 * S);
      animGroup.add(bell);
    }
    wingPlumeGeo.dispose(); bellGeo.dispose();

    // Macro asymmetric focal accent: twin carved wooden feathers canted behind the right ear (-X)
    const featherGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.012 * S, 0], [0.012 * S, 0], [0.032 * S, 0.12 * S],
      [0.018 * S, 0.22 * S], [0, 0.26 * S], [-0.022 * S, 0.19 * S], [-0.030 * S, 0.09 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

    const f1 = markNamedPart(makeMesh('totem_crown_feather_1', featherGeo, matPaint));
    f1.position.set(-L.rHead * 0.72, L.headTopY - 0.06 * S, -0.045 * S);
    f1.rotation.set(-0.14, 0.24, 0.42);
    animGroup.add(f1);

    const f2 = makeMesh('totem_crown_feather_2', featherGeo, matWoodLight);
    f2.position.set(-L.rHead * 0.62, L.headTopY - 0.04 * S, -0.065 * S);
    f2.rotation.set(-0.20, 0.12, 0.68);
    f2.scale.set(0.84, 0.86, 0.90);
    animGroup.add(f2);
    featherGeo.dispose();

    // Base mossy tufts & small offering acorns on the stone plinth
    const mossGeo = makeSmoothBlob(0.072 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.10, seed: 31
    });
    for (const [mi, mx, my, mz] of [
      [1, -L.rPlinthBot * 0.64, L.plinthH * 0.52, L.rPlinthBot * 0.36],
      [2, L.rPlinthBot * 0.62, L.plinthH * 0.54, -L.rPlinthBot * 0.28],
      [3, -L.rPlinthBot * 0.22, L.plinthH * 0.96, -L.rPlinthTop * 0.72]
    ]) {
      const tuft = makeMesh(`totem_moss_tuft_${mi}`, mossGeo, matMoss);
      tuft.position.set(mx, my, mz);
      tuft.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      animGroup.add(tuft);
    }
    mossGeo.dispose();

    const miniAcornGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0.012 * S], [0.032 * S, 0.038 * S],
      [0.036 * S, 0.056 * S], [0.024 * S, 0.072 * S], [0, 0.078 * S]
    ], 10);
    const offerAcorn = makeMesh('totem_altar_acorn', miniAcornGeo, matAcorn);
    offerAcorn.position.set(0.072 * S, L.plinthH * 0.42 + 0.040 * S, L.rPlinthBot * 0.84);
    offerAcorn.rotation.set(0.45, 0.35, -0.52);
    animGroup.add(offerAcorn);
    miniAcornGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('top_stack', animGroup, [0, L.headTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH * 0.42 + 0.044 * S, L.rPlinthBot * 0.82], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.rTrunkTop * 1.08, L.pedBotY + L.pedH * 0.58, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([trunkMesh, torsoMesh, headMesh], {
    name: 'col_totem_column',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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