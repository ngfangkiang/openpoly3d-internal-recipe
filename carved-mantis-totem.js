// Asset: carved_mantis_totem | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi tribal mantis woodcarving totem with stepped basalt plinth, raptorial scythe arms, and glowing spirit eyes.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'carved_mantis_totem',
  name: 'Carved Mantis Totem',
  pack: 'tropical_island',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_totem', 'night_glow', 'customizable_colorway'],
  sceneTags: ['totem', 'mantis', 'carved', 'wood', 'tribal', 'jungle', 'tropical', 'shrine', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front offering step at the base of the totem for placing ritual bowls, candles, or small pickups',
    roof_mount: 'Crown crest atop the mantis head for spirit VFX, perched birds, or floating relics',
    slot_1: 'Side plinth ledge for an offering bowl, tribal drum, or lantern prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'teak_jade',
      options: ['teak_jade', 'obsidian_amber', 'sunbleached_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasScytheArms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpiritCrown: {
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
      label: 'Teak & Jade Totem',
      values: { colorway: 'teak_jade', accentColor: '', totemHeight: 3.2, hasScytheArms: true, hasSpiritCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Driftwood Marker',
      values: { colorway: 'sunbleached_coral', accentColor: '', totemHeight: 2.4, hasScytheArms: false, hasSpiritCrown: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Idol',
      values: { colorway: 'obsidian_amber', accentColor: '', totemHeight: 4.2, hasScytheArms: true, hasSpiritCrown: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Awakened Spirit Totem',
      values: { colorway: 'teak_jade', accentColor: '#00E5FF', totemHeight: 3.4, hasScytheArms: true, hasSpiritCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crownless Warrior Totem',
      values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', totemHeight: 3.0, hasScytheArms: true, hasSpiritCrown: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'jungle_offering_brazier',
    'carved_tiki_lantern',
    'mossy_temple_stepping_stones',
    'tribal_spirit_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    makeCurvedPatch, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['teak_jade', 'obsidian_amber', 'sunbleached_coral'], 'teak_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 2.4, 4.2, 3.2);
  const hasScytheArms = options.hasScytheArms !== undefined ? Boolean(options.hasScytheArms) : true;
  const hasSpiritCrown = options.hasSpiritCrown !== undefined ? Boolean(options.hasSpiritCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasScytheArms, hasSpiritCrown, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    teak_jade: {
      wood: '#8C5B34', woodDark: '#5A381E', stone: '#6E757E',
      moss: '#4D9448', rope: '#C9A46B', brass: '#D4A24C', glow: '#39E59A'
    },
    obsidian_amber: {
      wood: '#463C38', woodDark: '#2B2523', stone: '#4E545E',
      moss: '#3B7542', rope: '#A68352', brass: '#E0AA4A', glow: '#FF9E2C'
    },
    sunbleached_coral: {
      wood: '#B08968', woodDark: '#7D5C42', stone: '#8B9096',
      moss: '#62A858', rope: '#DBC296', brass: '#C79B54', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.teak_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = totemHeight * S;
  const plinthW = 1.62 * S;
  const plinthD = 1.54 * S;
  const plinthH = 0.24 * S;
  const collarW = 1.18 * S;
  const collarD = 1.12 * S;
  const collarH = 0.14 * S;
  const trunkBaseY = plinthH + collarH - 0.03 * S;
  const trunkH = H * 0.68;
  const rTrunkBase = 0.34 * S;
  const rTrunkMid = 0.27 * S;
  const rTrunkNeck = 0.22 * S;
  const headCenterY = trunkBaseY + trunkH + 0.34 * S;
  const headW = 0.86 * S;
  const headH = 0.68 * S;
  const headD = 0.44 * S;
  const rEye = 0.145 * S;

  const L = strictLayout({
    S, H, plinthW, plinthD, plinthH, collarW, collarD, collarH,
    trunkBaseY, trunkH, rTrunkBase, rTrunkMid, rTrunkNeck,
    headCenterY, headW, headH, headD, rEye,
    hasScytheArms, hasSpiritCrown
  });

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matRope = makeMat('mat_totem_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSpiritGlow = makeMat('mat_totem_spirit_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.teak_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
    if (matByName.mat_totem_rope) matByName.mat_totem_rope.color.set(p.rope);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_spirit_glow) {
      matByName.mat_totem_spirit_glow.color.set(gHex);
      setDayEmissive(matByName.mat_totem_spirit_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_totem_spirit_glow, gHex, 1.45);
    }
  });

  const plinthBase = markNamedPart(makeMesh(
    'totem_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.35, 0.93)),
    matStone
  ));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);

  const plinthCollar = markNamedPart(makeMesh(
    'totem_plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.045 * S, 2, 2.4, 0.92)),
    matStone
  ));
  plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthCollar);

  const offeringStep = makeMesh(
    'totem_offering_step',
    bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.10 * S, 0.32 * S, 0.025 * S, 2, 2.45)),
    matStone
  );
  offeringStep.position.set(0, L.plinthH + 0.038 * S, L.collarD * 0.5 + 0.05 * S);
  animGroup.add(offeringStep);

  const trunkProfile = [
    [0, 0],
    [L.rTrunkBase * 1.12, 0],
    [L.rTrunkBase * 1.06, L.trunkH * 0.08],
    [L.rTrunkBase * 0.94, L.trunkH * 0.24],
    [L.rTrunkMid * 0.90, L.trunkH * 0.34],
    [L.rTrunkMid * 1.08, L.trunkH * 0.44],
    [L.rTrunkMid * 1.02, L.trunkH * 0.66],
    [L.rTrunkMid * 0.86, L.trunkH * 0.76],
    [L.rTrunkNeck * 1.14, L.trunkH * 0.88],
    [L.rTrunkNeck * 0.96, L.trunkH * 0.97],
    [L.rTrunkNeck * 0.72, L.trunkH],
    [0, L.trunkH]
  ];
  const trunkGeo = makeLatheProfile(trunkProfile, 18, [1.04, 1.0, 0.96], 36);
  const trunkMesh = markNamedPart(makeMesh('totem_carved_trunk', trunkGeo, matWood));
  trunkMesh.position.set(0, L.trunkBaseY, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const evalTrunkRadius = (yVal) => {
    const t = Math.max(0, Math.min(1, (yVal - L.trunkBaseY) / L.trunkH));
    if (t < 0.34) return L.rTrunkBase * (1.06 - 0.24 * (t / 0.34));
    if (t < 0.76) return L.rTrunkMid * (0.98 + 0.08 * Math.sin(((t - 0.34) / 0.42) * Math.PI));
    return L.rTrunkNeck * (1.06 - 0.14 * ((t - 0.76) / 0.24));
  };

  for (let ri = 0; ri < 4; ri++) {
    const ang = Math.PI * 0.25 + ri * Math.PI * 0.5;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const rootPts = [
      [ca * (L.rTrunkBase * 0.72), L.trunkBaseY + L.trunkH * 0.18, sa * (L.rTrunkBase * 0.72)],
      [ca * (L.rTrunkBase * 1.18), L.trunkBaseY + L.trunkH * 0.07, sa * (L.rTrunkBase * 1.18)],
      [ca * (L.collarW * 0.44), L.plinthH + 0.04 * S, sa * (L.collarD * 0.44)]
    ];
    const rootMesh = makeMesh(
      `totem_root_buttress_${ri + 1}`,
      makeTaperedTube(rootPts, [0.078 * S, 0.068 * S, 0.052 * S], 10, 8, { profile: 'round' }),
      matWoodDark
    );
    animGroup.add(rootMesh);
  }

  for (let pi = 0; pi < 3; pi++) {
    const py = L.trunkBaseY + L.trunkH * (0.14 + pi * 0.11);
    const plateW = (0.44 - pi * 0.04) * S;
    const plateMesh = makeMesh(
      `totem_abdomen_plate_${pi + 1}`,
      bakeConvexEdgeHighlight(makeCurvedPatch(plateW, 0.14 * S, 0.048 * S, 1.8, 0.35, { segX: 8, segY: 4, oval: 0.25 })),
      matWoodDark
    );
    plateMesh.position.set(0, py, evalTrunkRadius(py) - 0.012 * S);
    plateMesh.rotation.x = 0.12;
    animGroup.add(plateMesh);
  }

  const chestPanelY = L.trunkBaseY + L.trunkH * 0.56;
  const chestPanelZ = evalTrunkRadius(chestPanelY) - 0.02 * S;
  const chestPanel = markNamedPart(makeMesh(
    'totem_chest_rune_panel',
    makeRecessedPanel(0.36 * S, 0.42 * S, 0.10 * S, 0.042 * S, 0.045 * S, 0.012 * S),
    matWoodDark
  ));
  chestPanel.position.set(0, chestPanelY, chestPanelZ + 0.03 * S);
  animGroup.add(chestPanel);

  const matFrontGlyph = makeCanvasDecal('mat_totem_front_glyph', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = '#39E59A';
    ctx2d.lineWidth = 16;
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.38);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.22, h * 0.38);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.38, 22, 0, Math.PI * 2);
    ctx2d.arc(w * 0.64, h * 0.38, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8C57B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.46);
    ctx2d.lineTo(w * 0.5, h * 0.74);
    ctx2d.moveTo(w * 0.34, h * 0.58);
    ctx2d.lineTo(w * 0.66, h * 0.58);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, roughness: 0.36, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_chest_glyph_decal', chestPanel, matFrontGlyph, [0.24 * S, 0.30 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  const backMedallion = makeMesh(
    'totem_back_wing_carving',
    makeRecessedPanel(0.38 * S, 0.52 * S, 0.09 * S, 0.045 * S, 0.036 * S, 0.012 * S, { face: '-z' }),
    matWoodDark
  );
  backMedallion.position.set(0, chestPanelY, -(evalTrunkRadius(chestPanelY) + 0.01 * S));
  animGroup.add(backMedallion);

  const matBackMotif = makeCanvasDecal('mat_totem_back_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: glowHex
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('totem_back_motif_decal', backMedallion, matBackMotif, [0.26 * S, 0.38 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  const spineFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.04 * S, -0.10 * S], [0.06 * S, -0.04 * S], [0.09 * S, 0.08 * S], [-0.04 * S, 0.11 * S]],
    0.055 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S }
  ));
  for (let si = 0; si < 3; si++) {
    const sy = L.trunkBaseY + L.trunkH * (0.20 + si * 0.32);
    const fin = makeMesh(`totem_back_spine_${si + 1}`, spineFinGeo, matWoodDark);
    fin.position.set(0, sy, -(evalTrunkRadius(sy) + 0.025 * S));
    fin.rotation.y = Math.PI;
    animGroup.add(fin);
  }
  spineFinGeo.dispose();

  const neckCollar = markNamedPart(makeMesh(
    'totem_neck_collar',
    makeLatheProfile([
      [0, -0.06 * S], [L.rTrunkNeck * 1.24, -0.06 * S],
      [L.rTrunkNeck * 1.38, 0.0], [L.rTrunkNeck * 1.24, 0.06 * S], [0, 0.06 * S]
    ], 16),
    matBrass
  ));
  neckCollar.position.set(0, L.trunkBaseY + L.trunkH - 0.02 * S, 0);
  animGroup.add(neckCollar);

  const headPts = [
    [-L.headW * 0.48, L.headH * 0.32],
    [-L.headW * 0.24, L.headH * 0.50],
    [L.headW * 0.24, L.headH * 0.50],
    [L.headW * 0.48, L.headH * 0.32],
    [L.headW * 0.34, -L.headH * 0.16],
    [L.headW * 0.12, -L.headH * 0.48],
    [-L.headW * 0.12, -L.headH * 0.48],
    [-L.headW * 0.34, -L.headH * 0.16]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headD, 0.048 * S, {
    axis: 'z', cornerRadius: 0.055 * S, bevelSegments: 2, smoothBevel: true
  }));
  const mantisHead = markNamedPart(makeMesh('totem_mantis_head', headGeo, matWood));
  mantisHead.position.set(0, L.headCenterY, 0.04 * S);
  animGroup.add(mantisHead);
  headGeo.dispose();

  const browPts = [
    [-L.headW * 0.42, 0.06 * S], [0, -0.08 * S], [L.headW * 0.42, 0.06 * S],
    [L.headW * 0.34, 0.16 * S], [0, 0.02 * S], [-L.headW * 0.34, 0.16 * S]
  ];
  const browCrest = makeMesh(
    'totem_mantis_brow',
    bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.08 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.015 * S })),
    matWoodDark
  );
  browCrest.position.set(0, L.headCenterY + L.headH * 0.22, 0.04 * S + L.headD * 0.5 + 0.01 * S);
  animGroup.add(browCrest);

  const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 14, hSeg: 10, amp: 0.02, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.96, seed: 3 });
  const eyeBezelGeo = new THREE.TorusGeometry(L.rEye * 1.02, 0.026 * S, 10, 18);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ex = sgn * L.headW * 0.44;
    const ey = L.headCenterY + L.headH * 0.26;
    const ez = 0.04 * S + L.headD * 0.26;

    const eyeMesh = markNamedPart(makeMesh(`mantis_eye_${tag}`, eyeGeo, matSpiritGlow, false));
    eyeMesh.position.set(ex, ey, ez);
    eyeMesh.rotation.set(-0.12, sgn * 0.38, sgn * -0.18);
    animGroup.add(eyeMesh);

    const bezelMesh = makeMesh(`mantis_eye_bezel_${tag}`, eyeBezelGeo, matBrass);
    bezelMesh.position.set(ex - sgn * 0.025 * S, ey, ez - 0.01 * S);
    bezelMesh.rotation.set(-0.12, sgn * 0.42, 0);
    animGroup.add(bezelMesh);

    const mandPts = [
      [sgn * 0.11 * S, L.headCenterY - L.headH * 0.38, 0.04 * S + L.headD * 0.38],
      [sgn * 0.14 * S, L.headCenterY - L.headH * 0.52, 0.04 * S + L.headD * 0.50],
      [sgn * 0.045 * S, L.headCenterY - L.headH * 0.56, 0.04 * S + L.headD * 0.54]
    ];
    const mandMesh = makeMesh(
      `mantis_mandible_${tag}`,
      makeTaperedTube(mandPts, [0.046 * S, 0.036 * S, 0.018 * S], 10, 8, { profile: 'round' }),
      matWoodDark
    );
    animGroup.add(mandMesh);
  }
  eyeGeo.dispose();
  eyeBezelGeo.dispose();

  const ocellusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const [oi, ox, oy] of [[1, 0, 0.065 * S], [2, -0.075 * S, 0.01 * S], [3, 0.075 * S, 0.01 * S]]) {
    const oc = makeMesh(`mantis_ocellus_${oi}`, ocellusGeo, matSpiritGlow, false);
    oc.position.set(ox, L.headCenterY + L.headH * 0.12 + oy, 0.04 * S + L.headD * 0.5 + 0.042 * S);
    animGroup.add(oc);
  }
  ocellusGeo.dispose();

  if (L.hasScytheArms) {
    const shoulderY = L.trunkBaseY + L.trunkH * 0.80;
    const rSh = evalTrunkRadius(shoulderY);
    const scytheBladePts = [
      [0, 0], [0.10 * S, -0.02 * S], [0.22 * S, -0.18 * S],
      [0.24 * S, -0.44 * S], [0.14 * S, -0.68 * S], [0.05 * S, -0.58 * S],
      [0.09 * S, -0.34 * S], [0.02 * S, -0.14 * S]
    ];
    const scytheBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scytheBladePts, 0.085 * S, 0.018 * S, {
      axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const jointGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.04 });
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.09 * S, 5)));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const upperPts = [
        [sgn * (rSh - 0.04 * S), shoulderY, 0.04 * S],
        [sgn * (rSh + 0.24 * S), shoulderY + 0.12 * S, 0.20 * S],
        [sgn * (rSh + 0.34 * S), shoulderY + 0.02 * S, 0.44 * S]
      ];
      const upperArm = markNamedPart(makeMesh(
        `mantis_scythe_upper_${tag}`,
        makeTaperedTube(upperPts, [0.088 * S, 0.078 * S, 0.068 * S], 12, 10, { profile: 'round' }),
        matWood
      ));
      animGroup.add(upperArm);

      const elbowPos = [sgn * (rSh + 0.34 * S), shoulderY + 0.02 * S, 0.44 * S];
      const elbow = makeMesh(`mantis_scythe_joint_${tag}`, jointGeo, matBrass);
      elbow.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
      animGroup.add(elbow);

      const blade = markNamedPart(makeMesh(`mantis_scythe_blade_${tag}`, scytheBladeGeo, matWoodDark));
      blade.position.set(elbowPos[0] - sgn * 0.02 * S, elbowPos[1] + 0.02 * S, elbowPos[2] - 0.02 * S);
      blade.rotation.set(0.18, sgn * -0.24, sgn * -0.14);
      animGroup.add(blade);

      for (let ti = 0; ti < 3; ti++) {
        const sp = makeMesh(`mantis_scythe_tooth_${tag}_${ti + 1}`, spikeGeo, matBrass);
        sp.position.set(
          elbowPos[0] - sgn * (0.04 + ti * 0.02) * S,
          elbowPos[1] - (0.18 + ti * 0.14) * S,
          elbowPos[2] + (0.04 - ti * 0.02) * S
        );
        sp.rotation.set(-Math.PI * 0.42, 0, sgn * 0.18);
        animGroup.add(sp);
      }

      const brazX = sgn * (L.plinthW * 0.36);
      const brazZ = L.plinthD * 0.30;
      const brazier = makeMesh(
        `totem_side_brazier_${tag}`,
        makeLatheProfile([
          [0, 0], [0.13 * S, 0], [0.10 * S, 0.06 * S], [0.14 * S, 0.16 * S],
          [0.16 * S, 0.22 * S], [0.11 * S, 0.22 * S], [0.09 * S, 0.15 * S], [0, 0.15 * S]
        ], 12),
        matStone
      );
      brazier.position.set(brazX, L.plinthH - 0.01 * S, brazZ);
      animGroup.add(brazier);

      const ember = makeMesh(
        `totem_brazier_ember_${tag}`,
        makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 0.65, seed: 5 + sgn }),
        matSpiritGlow,
        false
      );
      ember.position.set(brazX, L.plinthH + 0.18 * S, brazZ);
      animGroup.add(ember);
    }
    scytheBladeGeo.dispose();
    jointGeo.dispose();
    spikeGeo.dispose();
  }

  if (L.hasSpiritCrown) {
    const haloPts = [
      [-0.46 * S, 0], [-0.52 * S, 0.24 * S], [-0.30 * S, 0.50 * S],
      [0, 0.62 * S], [0.30 * S, 0.50 * S], [0.52 * S, 0.24 * S], [0.46 * S, 0],
      [0.32 * S, 0.06 * S], [0.22 * S, 0.32 * S], [0, 0.40 * S],
      [-0.22 * S, 0.32 * S], [-0.32 * S, 0.06 * S]
    ];
    const crownHalo = markNamedPart(makeMesh(
      'totem_spirit_crown_halo',
      bakeConvexEdgeHighlight(makeBeveledExtrude(haloPts, 0.09 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 })),
      matWoodDark
    ));
    crownHalo.position.set(0, L.headCenterY + L.headH * 0.18, -0.06 * S);
    animGroup.add(crownHalo);

    const crownGem = markNamedPart(makeMesh(
      'totem_crown_spirit_gem',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0))),
      matSpiritGlow,
      false
    ));
    crownGem.position.set(0, L.headCenterY + L.headH * 0.62, 0.01 * S);
    crownGem.scale.set(0.85, 1.35, 0.85);
    animGroup.add(crownGem);

    const beadGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const antPts = [
        [sgn * 0.12 * S, L.headCenterY + L.headH * 0.44, 0.08 * S],
        [sgn * 0.28 * S, L.headCenterY + L.headH * 0.78, 0.04 * S],
        [sgn * 0.44 * S, L.headCenterY + L.headH * 0.96, -0.14 * S],
        [sgn * 0.52 * S, L.headCenterY + L.headH * 0.88, -0.32 * S]
      ];
      const antenna = markNamedPart(makeMesh(
        `mantis_antenna_${tag}`,
        makeTaperedTube(antPts, [0.034 * S, 0.028 * S, 0.022 * S, 0.016 * S], 14, 8, { profile: 'round' }),
        matWood
      ));
      animGroup.add(antenna);

      const tipBead = makeMesh(`mantis_antenna_bead_${tag}`, beadGeo, matBrass);
      tipBead.position.set(antPts[3][0], antPts[3][1], antPts[3][2]);
      animGroup.add(tipBead);
    }
    beadGeo.dispose();

    const ropeLowY = L.trunkBaseY + L.trunkH * 0.30;
    const ropeMidY = L.trunkBaseY + L.trunkH * 0.72;
    const ropeLow = makeMesh(
      'totem_rope_wrap_low',
      wrapRibbonOnSurface((y) => evalTrunkRadius(y) * 1.04, ropeLowY, ropeLowY + 0.16 * S, {
        turns: 2.2, samples: 44, thickness: 0.032 * S, width: 0.038 * S, embed: 0.008 * S, profile: 'round'
      }),
      matRope
    );
    const ropeMid = makeMesh(
      'totem_rope_wrap_mid',
      wrapRibbonOnSurface((y) => evalTrunkRadius(y) * 1.05, ropeMidY, ropeMidY + 0.15 * S, {
        turns: 2.0, samples: 40, thickness: 0.030 * S, width: 0.036 * S, embed: 0.008 * S, profile: 'round'
      }),
      matRope
    );
    animGroup.add(ropeLow, ropeMid);

    const charmPts = [
      [evalTrunkRadius(ropeMidY) + 0.02 * S, ropeMidY + 0.06 * S, 0.06 * S],
      [evalTrunkRadius(ropeMidY) + 0.09 * S, ropeMidY - 0.12 * S, 0.09 * S],
      [evalTrunkRadius(ropeMidY) + 0.07 * S, ropeMidY - 0.30 * S, 0.08 * S]
    ];
    const charmCord = makeMesh(
      'totem_asymmetric_charm_cord',
      makeTaperedTube(charmPts, [0.018 * S, 0.016 * S, 0.014 * S], 10, 6, { profile: 'round' }),
      matRope
    );
    const charmTalisman = makeMesh(
      'totem_asymmetric_talisman',
      bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.15 * S, 0.036 * S, 0.012 * S, 1, 2.5)),
      matBrass
    );
    charmTalisman.position.set(charmPts[2][0], charmPts[2][1] - 0.06 * S, charmPts[2][2]);
    charmTalisman.rotation.set(0.06, -0.35, 0.12);
    animGroup.add(charmCord, charmTalisman);
  }

  const mossSpecs = [
    [-L.plinthW * 0.34, L.plinthH + 0.04 * S, -L.plinthD * 0.28, 0.20 * S, 1.25, 0.62, 1.10],
    [L.plinthW * 0.32, L.plinthH + 0.04 * S, -L.plinthD * 0.30, 0.17 * S, 1.15, 0.58, 1.15],
    [-L.collarW * 0.42, L.plinthH + L.collarH + 0.01 * S, L.collarD * 0.26, 0.14 * S, 1.18, 0.55, 0.98]
  ];
  for (let mi = 0; mi < mossSpecs.length; mi++) {
    const [mx, my, mz, mr, sx, sy, sz] = mossSpecs[mi];
    const mossTuft = makeMesh(
      `totem_moss_tuft_${mi + 1}`,
      makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + mi }),
      matMoss
    );
    mossTuft.position.set(mx, my, mz);
    mossTuft.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(mossTuft);
  }

  const offeringBowl = makeMesh(
    'totem_asymmetric_offering_bowl',
    makeLatheProfile([
      [0, 0], [0.09 * S, 0], [0.13 * S, 0.06 * S], [0.11 * S, 0.09 * S],
      [0.08 * S, 0.09 * S], [0.07 * S, 0.04 * S], [0, 0.04 * S]
    ], 12),
    matWoodDark
  );
  offeringBowl.position.set(-0.20 * S, L.plinthH + 0.085 * S, L.collarD * 0.5 + 0.04 * S);
  offeringBowl.rotation.y = 0.22;
  animGroup.add(offeringBowl);

  addSocket('front_entry', animGroup, [0, L.plinthH + 0.09 * S, L.collarD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.headCenterY + L.headH * (L.hasSpiritCrown ? 0.78 : 0.50), 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.plinthH, -L.plinthD * 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthBase, {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([trunkMesh, mantisHead], {
    name: 'col_totem_column',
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