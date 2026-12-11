// Asset: wooden_totem_base | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized carved cedar totem base with stepped plinth, spirit mask relief, cairn stones & top mortise socket
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'wooden_totem_base',
  name: 'Wooden Totem Base',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_base', 'ambient_light', 'customizable_colorway'],
  sceneTags: ['totem', 'wood', 'tribal', 'camp', 'carved', 'plinth', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed timber mortise socket at the crown for stacking upper totem segments or finials',
    front_entry: 'Front offering ledge facing +Z for placing candles, bowls, or quest pickups',
    slot_1: 'Left side timber peg anchor for hanging charms, feathers, or camp lanterns',
    slot_2: 'Right side timber peg anchor for hanging charms, feathers, or camp lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_heritage',
      options: ['cedar_heritage', 'mossy_forest', 'obsidian_shaman']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    hasCairnStones: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tierRings: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
      label: 'Cedar Heritage Base',
      values: { colorway: 'cedar_heritage', accentColor: '', baseHeight: 1.35, hasCairnStones: true, tierRings: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Stump',
      values: { colorway: 'mossy_forest', accentColor: '', baseHeight: 0.95, hasCairnStones: false, tierRings: 1, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tribal Pedestal',
      values: { colorway: 'cedar_heritage', accentColor: '', baseHeight: 1.85, hasCairnStones: true, tierRings: 3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spirit Night Shrine',
      values: { colorway: 'obsidian_shaman', accentColor: '#00E5FF', baseHeight: 1.45, hasCairnStones: true, tierRings: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Mossy Monolith',
      values: { colorway: 'mossy_forest', accentColor: '#FF9E2C', baseHeight: 1.60, hasCairnStones: false, tierRings: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_totem_owl_head',
    'wooden_totem_winged_crown',
    'stone_campfire_ring',
    'tribal_spirit_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_heritage', 'mossy_forest', 'obsidian_shaman'], 'cedar_heritage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseHeight = clamp(options.baseHeight, 0.95, 1.85, 1.35);
  const hasCairnStones = options.hasCairnStones !== undefined ? Boolean(options.hasCairnStones) : true;
  const tierRings = clampInt(options.tierRings, 1, 3, 2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseHeight, hasCairnStones, tierRings, nightMode, scale: scaleVal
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
    cedar_heritage: {
      wood: '#9C6B3F', darkWood: '#633F22', paint: '#EFE2C6', paintAccent: '#C94A38',
      stone: '#7B838D', rope: '#B8925E', brass: '#D4A24C', rune: '#FF9E2C'
    },
    mossy_forest: {
      wood: '#7E6548', darkWood: '#4B3C2B', paint: '#D9E2C4', paintAccent: '#3B8C5A',
      stone: '#6B776D', rope: '#9E8558', brass: '#BFA054', rune: '#4ADE80'
    },
    obsidian_shaman: {
      wood: '#5A463B', darkWood: '#352925', paint: '#D6D0C8', paintAccent: '#3E5F8A',
      stone: '#525964', rope: '#8C7458', brass: '#C79B52', rune: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_heritage;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = baseHeight * S;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.11 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinthBot = 0.50 * S;
  const rPlinthTop = 0.37 * S;
  const trunkBotY = plinthTopY - 0.02 * S;
  const crownH = 0.14 * S;
  const trunkTopY = totalH - crownH * 0.65;
  const trunkLen = Math.max(0.42 * S, trunkTopY - trunkBotY);
  const rTrunkBot = 0.27 * S;
  const rTrunkMid = 0.232 * S;
  const rTrunkTop = 0.255 * S;
  const rCrownOuter = 0.295 * S;
  const rWell = 0.145 * S;
  const wellDepth = 0.058 * S;
  const crownTopY = totalH;
  const faceCenterY = trunkBotY + trunkLen * 0.54;
  const lugY = trunkBotY + trunkLen * 0.68;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY,
    rPlinthBot, rPlinthTop, trunkBotY, crownH, trunkTopY, trunkLen,
    rTrunkBot, rTrunkMid, rTrunkTop, rCrownOuter, rWell, wellDepth,
    crownTopY, faceCenterY, lugY, hasCairnStones, tierRings
  });

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_totem_wood_dark', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matPaint = makeMat('mat_totem_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.56, metalness: 0.04
  });
  const matPaintAccent = makeMat('mat_totem_paint_accent', 'cloth_accent', {
    color: pal.paintAccent, roughness: 0.58, metalness: 0.04
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_totem_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRune = makeMat('mat_totem_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_heritage;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.darkWood);
    if (matByName.mat_totem_paint) matByName.mat_totem_paint.color.set(p.paint);
    if (matByName.mat_totem_paint_accent) matByName.mat_totem_paint_accent.color.set(p.paintAccent);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_rope) matByName.mat_totem_rope.color.set(p.rope);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_rune) {
      matByName.mat_totem_rune.color.set(gHex);
      setDayEmissive(matByName.mat_totem_rune, gHex, 0.18);
      setNightEmissive(matByName.mat_totem_rune, gHex, 1.45);
    }
  });

  // 1. Stepped Octagonal Foundation Plinth
  const plinth1Profile = [
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.98, L.plinthH1 * 0.72],
    [L.rPlinthBot * 0.90, L.plinthH1],
    [0, L.plinthH1]
  ];
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinth1Profile, 8)));
  const plinth1Mesh = markNamedPart(makeMesh('totem_plinth_lower', plinth1Geo, matStone));
  plinth1Mesh.rotation.y = Math.PI / 8;
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Profile = [
    [0, L.plinthH1 - 0.012 * S],
    [L.rPlinthTop, L.plinthH1 - 0.012 * S],
    [L.rPlinthTop * 0.97, L.plinthTopY - 0.022 * S],
    [L.rPlinthTop * 0.88, L.plinthTopY],
    [0, L.plinthTopY]
  ];
  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinth2Profile, 8)));
  const plinth2Mesh = markNamedPart(makeMesh('totem_plinth_upper', plinth2Geo, matDarkWood));
  plinth2Mesh.rotation.y = Math.PI / 8;
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  // 4 Carved Corner Buttress Knees bridging Plinth to Trunk
  const buttressPts = [
    [0, 0],
    [0.145 * S, 0],
    [0.125 * S, 0.065 * S],
    [0.055 * S, 0.21 * S],
    [0, 0.25 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.072 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI / 4) + i * (Math.PI / 2);
    const buttress = makeMesh(`totem_buttress_${i + 1}`, buttressGeo, matDarkWood);
    buttress.position.set(
      Math.cos(ang) * (L.rTrunkBot * 0.72),
      L.plinthTopY - 0.015 * S,
      Math.sin(ang) * (L.rTrunkBot * 0.72)
    );
    buttress.rotation.y = -ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // 2. Sculpted Cedar Trunk with Recessed Top Mortise Crown
  const evalTrunkRadius = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.trunkBotY) / Math.max(0.01, L.trunkLen)));
    const waist = Math.sin(t * Math.PI);
    return (L.rTrunkBot * (1 - t) + L.rTrunkTop * t) - 0.022 * S * waist;
  };
  const trunkProfile = [
    [0, L.trunkBotY],
    [L.rTrunkBot * 1.04, L.trunkBotY],
    [L.rTrunkBot, L.trunkBotY + L.trunkLen * 0.14],
    [L.rTrunkMid, L.trunkBotY + L.trunkLen * 0.48],
    [L.rTrunkMid * 1.02, L.trunkBotY + L.trunkLen * 0.78],
    [L.rTrunkTop, L.trunkTopY],
    [L.rCrownOuter, L.trunkTopY + L.crownH * 0.28],
    [L.rCrownOuter * 0.96, L.crownTopY - 0.018 * S],
    [L.rCrownOuter * 0.86, L.crownTopY],
    [L.rWell + 0.014 * S, L.crownTopY],
    [L.rWell, L.crownTopY - 0.014 * S],
    [L.rWell * 0.96, L.crownTopY - L.wellDepth],
    [0, L.crownTopY - L.wellDepth]
  ];
  const trunkGeo = makeLatheProfile(trunkProfile, 16, null, 28);
  const trunkMesh = markNamedPart(makeMesh('totem_trunk_core', trunkGeo, matWood));
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  // Top Mortise Socket Rune Medallion (Top-Down Focal Detail)
  const runeDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rWell * 0.84, 0],
    [L.rWell * 0.80, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const runeDiscMesh = markNamedPart(makeMesh('totem_crown_rune_disc', runeDiscGeo, matDarkWood));
  runeDiscMesh.position.set(0, L.crownTopY - L.wellDepth - 0.004 * S, 0);
  animGroup.add(runeDiscMesh);
  runeDiscGeo.dispose();

  const matCrownDecal = makeCanvasDecal('mat_totem_crown_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3D2716';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EFE2C6';
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.38, metalness: 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_crown_socket_decal', runeDiscMesh, matCrownDecal, [L.rWell * 1.48, L.rWell * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Carved Guardian Spirit Mask Relief (+Z Hero Face)
  const faceZ = evalTrunkRadius(L.faceCenterY);

  const browPts = [
    [-0.175 * S, 0.020 * S],
    [-0.085 * S, 0.052 * S],
    [0, 0.022 * S],
    [0.085 * S, 0.052 * S],
    [0.175 * S, 0.020 * S],
    [0.155 * S, -0.026 * S],
    [0, -0.008 * S],
    [-0.155 * S, -0.026 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.072 * S, 0.011 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const browMesh = markNamedPart(makeMesh('totem_face_brow', browGeo, matPaintAccent));
  browMesh.position.set(0, L.faceCenterY + 0.125 * S, faceZ - 0.016 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  const nosePts = [
    [-0.036 * S, 0.075 * S],
    [0.036 * S, 0.075 * S],
    [0.056 * S, -0.052 * S],
    [0, -0.078 * S],
    [-0.056 * S, -0.052 * S]
  ];
  const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, 0.088 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const noseMesh = markNamedPart(makeMesh('totem_face_nose', noseGeo, matPaint));
  noseMesh.position.set(0, L.faceCenterY + 0.018 * S, faceZ - 0.010 * S);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const cheekGeo = makeRoundedBox(0.092 * S, 0.098 * S, 0.068 * S, 0.018 * S, { segments: 2, smoothness: 2.3 });
  const eyeSocketGeo = makeRoundedBox(0.074 * S, 0.058 * S, 0.048 * S, 0.014 * S, { segments: 2, smoothness: 2.35 });
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`totem_face_cheek_${sideTag}`, cheekGeo, matWood);
    cheek.position.set(sx * 0.115 * S, L.faceCenterY - 0.012 * S, faceZ - 0.024 * S);
    cheek.rotation.y = sx * 0.36;
    animGroup.add(cheek);

    const eyeFrame = makeMesh(`totem_eye_socket_${sideTag}`, eyeSocketGeo, matDarkWood);
    eyeFrame.position.set(sx * 0.086 * S, L.faceCenterY + 0.066 * S, faceZ - 0.010 * S);
    eyeFrame.rotation.y = sx * 0.28;
    eyeFrame.rotation.z = sx * -0.10;
    animGroup.add(eyeFrame);

    const eyeGem = markNamedPart(makeMesh(`totem_eye_gem_${sideTag}`, eyeGemGeo, matRune, false));
    eyeGem.position.set(sx * 0.088 * S, L.faceCenterY + 0.066 * S, faceZ + 0.016 * S);
    eyeGem.scale.set(1.15, 0.85, 0.72);
    animGroup.add(eyeGem);
  }
  cheekGeo.dispose();
  eyeSocketGeo.dispose();
  eyeGemGeo.dispose();

  // Carved Mouth Frame & Chunky Stylized Teeth
  const mouthFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.084 * S, 0.062 * S, 0.015 * S, { segments: 2, smoothness: 2.35 }));
  const mouthFrame = markNamedPart(makeMesh('totem_face_mouth_frame', mouthFrameGeo, matDarkWood));
  mouthFrame.position.set(0, L.faceCenterY - 0.105 * S, faceZ - 0.018 * S);
  animGroup.add(mouthFrame);
  mouthFrameGeo.dispose();

  const toothGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.028 * S, 0.006 * S, { segments: 1, smoothness: 2.4 });
  for (let ti = 0; ti < 4; ti++) {
    const tx = (-0.060 + ti * 0.040) * S;
    const tooth = makeMesh(`totem_face_tooth_${ti + 1}`, toothGeo, matPaint);
    tooth.position.set(tx, L.faceCenterY - 0.105 * S, faceZ + 0.010 * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Lower Chest Tribal Chevron Plaque + Surface Decal
  const chestPlaqueY = L.trunkBotY + L.trunkLen * 0.22;
  const chestPlaqueZ = evalTrunkRadius(chestPlaqueY);
  const chestPlaqueGeo = makeRoundedBox(0.18 * S, 0.15 * S, 0.048 * S, 0.012 * S, { segments: 2, smoothness: 2.4 });
  const chestPlaque = markNamedPart(makeMesh('totem_front_chest_plaque', chestPlaqueGeo, matDarkWood));
  chestPlaque.position.set(0, chestPlaqueY, chestPlaqueZ - 0.012 * S);
  animGroup.add(chestPlaque);
  chestPlaqueGeo.dispose();

  const matTribalDecal = makeCanvasDecal('mat_totem_tribal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EFE2C6';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C94A38';
    ctx2d.lineWidth = 14;
    for (let row = 0; row < 2; row++) {
      const yOff = h * (0.34 + row * 0.28);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, yOff - h * 0.10);
      ctx2d.lineTo(w * 0.50, yOff + h * 0.12);
      ctx2d.lineTo(w * 0.84, yOff - h * 0.10);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.28, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.48, metalness: 0.08,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.10,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_front_chevron_decal', chestPlaque, matTribalDecal, [0.145 * S, 0.118 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Back-3/4 Sculpted Heritage Plaque, Iron Clamp & Spirit Stone (-Z Detail)
  const backPlaqueY = L.trunkBotY + L.trunkLen * 0.48;
  const backZ = -evalTrunkRadius(backPlaqueY);
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.26 * S, 0.052 * S, 0.012 * S, { segments: 2, smoothness: 2.35 }));
  const backPlaque = markNamedPart(makeMesh('totem_back_plaque', backPlaqueGeo, matDarkWood));
  backPlaque.position.set(0, backPlaqueY, backZ + 0.014 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  mountSurfaceDecal('totem_back_motif_decal', backPlaque, matTribalDecal, [0.125 * S, 0.18 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.032 * S, 0.044 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [ci, cyOff] of [[1, 0.105 * S], [2, -0.105 * S]]) {
    const clampBar = makeMesh(`totem_back_clamp_${ci}`, backClampGeo, matBrass);
    clampBar.position.set(0, backPlaqueY + cyOff, backZ - 0.004 * S);
    animGroup.add(clampBar);
    for (const [si, sx] of [['l', 0.072 * S], ['r', -0.072 * S]]) {
      const rv = makeMesh(`totem_back_rivet_${ci}_${si}`, rivetGeo, matBrass);
      rv.position.set(sx, backPlaqueY + cyOff, backZ - 0.024 * S);
      animGroup.add(rv);
    }
  }
  backClampGeo.dispose();

  // 5. Side Wing-Peg Mortise Lugs & Asymmetric Hanging Charms
  const lugR = evalTrunkRadius(L.lugY);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.076 * S, 0.014 * S, { segments: 2, smoothness: 2.3, taper: 0.86 }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const lug = markNamedPart(makeMesh(`totem_side_lug_${sideTag}`, lugGeo, matDarkWood));
    lug.position.set(sx * (lugR + 0.028 * S), L.lugY, 0);
    lug.rotation.z = sx * 0.16;
    animGroup.add(lug);

    const lugBand = makeMesh(`totem_side_lug_band_${sideTag}`, new THREE.TorusGeometry(0.042 * S, 0.009 * S, 8, 12), matBrass);
    lugBand.rotation.y = Math.PI / 2;
    lugBand.position.set(sx * (lugR + 0.056 * S), L.lugY + 0.005 * S, 0);
    animGroup.add(lugBand);
  }
  lugGeo.dispose();

  // Asymmetric Charm on Left (+X): Braided Cord + Painted Wooden Feather Talisman
  const leftCharmX = lugR + 0.068 * S;
  const cordGeo = makeTaperedTube(
    [[0, 0, 0], [0.006 * S, -0.08 * S, 0.008 * S], [0.010 * S, -0.16 * S, 0.004 * S]],
    0.008 * S, 8, 6
  );
  const leftCord = makeMesh('totem_charm_cord_l', cordGeo, matRope);
  leftCord.position.set(leftCharmX, L.lugY - 0.022 * S, 0);
  animGroup.add(leftCord);
  cordGeo.dispose();

  const featherPts = [
    [0, 0.09 * S],
    [0.032 * S, 0.04 * S],
    [0.026 * S, -0.05 * S],
    [0, -0.105 * S],
    [-0.026 * S, -0.05 * S],
    [-0.032 * S, 0.04 * S]
  ];
  const featherGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(featherPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const leftFeather = markNamedPart(makeMesh('totem_charm_feather_l', featherGeo, matPaintAccent));
  leftFeather.position.set(leftCharmX + 0.010 * S, L.lugY - 0.25 * S, 0.004 * S);
  leftFeather.rotation.set(0.08, 0.42, 0.12);
  animGroup.add(leftFeather);
  featherGeo.dispose();

  // Asymmetric Charm on Right (-X): Tied Spirit Bead & Brass Ring
  const rightCharmX = -(lugR + 0.064 * S);
  const beadCordGeo = makeTaperedTube([[0, 0, 0], [-0.005 * S, -0.10 * S, 0.005 * S]], 0.008 * S, 6, 6);
  const rightCord = makeMesh('totem_charm_cord_r', beadCordGeo, matRope);
  rightCord.position.set(rightCharmX, L.lugY - 0.022 * S, 0);
  animGroup.add(rightCord);
  beadCordGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 1)));
  const rightBead = markNamedPart(makeMesh('totem_charm_bead_r', beadGeo, matRune, false));
  rightBead.position.set(rightCharmX - 0.005 * S, L.lugY - 0.138 * S, 0.005 * S);
  animGroup.add(rightBead);
  beadGeo.dispose();

  // 6. Tier Rings Structure Knob (Braided Rope Lashings + Hammered Brass Collars)
  const ringFracs = L.tierRings === 1 ? [0.10] : L.tierRings === 2 ? [0.10, 0.88] : [0.10, 0.35, 0.88];
  ringFracs.forEach((frac, idx) => {
    const ry = L.trunkBotY + L.trunkLen * frac;
    const rAtY = evalTrunkRadius(ry);

    const brassBandGeo = new THREE.TorusGeometry(rAtY + 0.008 * S, 0.014 * S, 8, 20);
    const brassBand = makeMesh(`totem_brass_ring_${idx + 1}`, brassBandGeo, matBrass);
    brassBand.rotation.x = Math.PI / 2;
    brassBand.position.set(0, ry, 0);
    animGroup.add(brassBand);
    brassBandGeo.dispose();

    const ropeWrapGeo = wrapRibbonOnSurface(
      (yVal) => evalTrunkRadius(yVal) + 0.006 * S,
      ry - 0.026 * S,
      ry + 0.026 * S,
      { turns: 2.0, samples: 28, thickness: 0.016 * S, width: 0.022 * S, embed: 0.005 * S, profile: 'round' }
    );
    const ropeWrap = makeMesh(`totem_rope_lash_${idx + 1}`, ropeWrapGeo, matRope);
    animGroup.add(ropeWrap);
    ropeWrapGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2 + Math.PI / 4;
      const rv = makeMesh(`totem_ring_rivet_${idx + 1}_${k + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(a) * (rAtY + 0.020 * S), ry, Math.sin(a) * (rAtY + 0.020 * S));
      animGroup.add(rv);
    }
  });
  rivetGeo.dispose();

  // 7. Cairn Anchor Stones & Front Offering Bowl (Structure Knob)
  if (L.hasCairnStones) {
    const stoneConfigs = [
      { ang: 0.62, rScale: 1.05, sX: 1.25, sY: 0.72, sZ: 0.95, seed: 11 },
      { ang: 1.28, rScale: 0.85, sX: 1.10, sY: 0.68, sZ: 1.02, seed: 23 },
      { ang: 2.15, rScale: 1.12, sX: 1.30, sY: 0.78, sZ: 0.92, seed: 37 },
      { ang: 2.95, rScale: 0.90, sX: 1.15, sY: 0.65, sZ: 1.05, seed: 43 },
      { ang: 3.85, rScale: 1.08, sX: 1.22, sY: 0.74, sZ: 0.96, seed: 59 },
      { ang: 5.10, rScale: 0.96, sX: 1.18, sY: 0.70, sZ: 0.98, seed: 71 }
    ];
    stoneConfigs.forEach((sc, idx) => {
      const rStone = 0.095 * S * sc.rScale;
      const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4,
        scaleX: sc.sX, scaleY: sc.sY, scaleZ: sc.sZ, seed: sc.seed
      })));
      const stoneMesh = makeMesh(`totem_cairn_stone_${idx + 1}`, stoneGeo, matStone);
      const dist = L.rPlinthBot * 0.88 + rStone * 0.25;
      stoneMesh.position.set(
        Math.cos(sc.ang) * dist,
        rStone * sc.sY * 0.74,
        Math.sin(sc.ang) * dist
      );
      stoneMesh.rotation.set((rand() - 0.5) * 0.14, sc.ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.12);
      animGroup.add(stoneMesh);
      stoneGeo.dispose();
    });

    // Front Carved Offering Bowl + Glowing Ember Crystal
    const bowlProfile = [
      [0, 0],
      [0.082 * S, 0],
      [0.108 * S, 0.052 * S],
      [0.092 * S, 0.062 * S],
      [0.068 * S, 0.022 * S],
      [0, 0.022 * S]
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(bowlProfile, 10)));
    const bowlMesh = markNamedPart(makeMesh('totem_offering_bowl', bowlGeo, matStone));
    bowlMesh.position.set(0, L.plinthH1 - 0.008 * S, L.rPlinthBot * 0.74);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const emberMesh = markNamedPart(makeMesh('totem_offering_ember', emberGeo, matRune, false));
    emberMesh.position.set(0, L.plinthH1 + 0.042 * S, L.rPlinthBot * 0.74);
    emberMesh.rotation.set(0.25, 0.5, 0.15);
    animGroup.add(emberMesh);
    emberGeo.dispose();
  }

  // 8. Standard Hardware Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crownTopY - L.wellDepth + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinthTop * 0.88], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [lugR + 0.090 * S, L.lugY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-(lugR + 0.090 * S), L.lugY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinth1Mesh, plinth2Mesh], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([trunkMesh, browMesh], {
    name: 'col_totem_trunk',
    type: 'capsule',
    axis: 'y',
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