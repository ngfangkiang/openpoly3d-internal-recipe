// Asset: wooden_totem_base | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted cedar totem pedestal with carved guardian face, mortise crown socket, optional side wings & stone plinth.
// Modular stackable base (top_stack + twin offering slots) with day/night emissive spirit runes.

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
  affordances: ['placeable_floor', 'stackable_base', 'emissive_night_runes', 'customizable_colorway'],
  sceneTags: ['totem', 'wood', 'carved', 'tribal', 'camp', 'pedestal', 'prop', 'ritual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top mortise socket on the totem crown for stacking upper totem segments, spirit heads, or lanterns',
    slot_1: 'Front-left offering ledge on the base for small relics, candles, or pickups',
    slot_2: 'Front-right offering ledge on the base for small relics, candles, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_ochre',
      options: ['cedar_ochre', 'mossy_pine', 'charred_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasSideWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStonePlinth: {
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
      label: 'Cedar Guardian Base',
      values: { colorway: 'cedar_ochre', accentColor: '', baseHeight: 1.15, hasSideWings: true, hasStonePlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trailhead Stump Base',
      values: { colorway: 'mossy_pine', accentColor: '', baseHeight: 0.85, hasSideWings: false, hasStonePlinth: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Chieftain Plinth',
      values: { colorway: 'cedar_ochre', accentColor: '#FF9E2C', baseHeight: 1.55, hasSideWings: true, hasStonePlinth: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Ember Spirit Ritual Base',
      values: { colorway: 'charred_ember', accentColor: '#00E5FF', baseHeight: 1.25, hasSideWings: true, hasStonePlinth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Mossy Monolith Pedestal',
      values: { colorway: 'mossy_pine', accentColor: '#FF3B6B', baseHeight: 1.05, hasSideWings: false, hasStonePlinth: true, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'carved_owl_totem_segment',
    'bear_spirit_totem_head',
    'stone_campfire_ring',
    'ritual_wooden_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeSmoothBlob, makeTaperedTube, makeFeatherGeo,
    makeGroundFoliageClump, wrapRibbonOnSurface,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_ochre', 'mossy_pine', 'charred_ember'], 'cedar_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseHeight = clamp(options.baseHeight, 0.85, 1.55, 1.15);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseHeight, hasSideWings, hasStonePlinth, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_ochre:   { wood: '#9C6B3F', woodDark: '#684224', paint: '#C93B4B', cream: '#F2E4C8', stone: '#7A828E', rope: '#C8A878', metal: '#D4A24C', foliage: '#4E9444', rune: '#FF9E2C' },
    mossy_pine:    { wood: '#7B6142', woodDark: '#4D3B28', paint: '#2E7D6B', cream: '#E8DFC8', stone: '#687570', rope: '#A89978', metal: '#B89352', foliage: '#3B7D4F', rune: '#3FB950' },
    charred_ember: { wood: '#523B2B', woodDark: '#33251D', paint: '#B83232', cream: '#DCD3C4', stone: '#4D545E', rope: '#7A6A58', metal: '#4E5764', foliage: '#526B3E', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_ochre;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthH1 = hasStonePlinth ? 0.14 * S : 0;
  const plinthH2 = hasStonePlinth ? 0.10 * S : 0;
  const plinthH = plinthH1 + plinthH2;
  const rPlinthBot = 0.56 * S;
  const rPlinthTop = 0.44 * S;
  const trunkH = baseHeight * S;
  const rBase = 0.34 * S;
  const rMid = 0.285 * S;
  const rNeck = 0.255 * S;
  const rCrown = 0.32 * S;
  const crownCapH = 0.085 * S;
  const mortiseW = 0.32 * S;
  const mortiseH = 0.055 * S;
  const faceCenterY = plinthH + trunkH * 0.54;
  const topY = plinthH + trunkH + crownCapH + mortiseH * 0.5;
  const slotX = hasStonePlinth ? 0.34 * S : 0.38 * S;
  const slotY = hasStonePlinth ? plinthH1 : 0.0;
  const slotZ = hasStonePlinth ? 0.32 * S : 0.36 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, plinthH1, plinthH2, plinthH, rPlinthBot, rPlinthTop,
    trunkH, rBase, rMid, rNeck, rCrown, crownCapH, mortiseW, mortiseH,
    faceCenterY, topY, slotX, slotY, slotZ, smooth
  });

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'bark', normalScale: 0.55
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', normalScale: 0.45
  });
  const matPaint = makeMat('mat_totem_paint', 'secondary_trim', {
    color: pal.paint, roughness: 0.46, metalness: 0.04
  });
  const matCream = makeMat('mat_totem_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.50, metalness: 0.02
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', normalScale: 0.65
  });
  const matRope = makeMat('mat_totem_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'woven_basket', normalScale: 0.55
  });
  const matMetal = makeMat('mat_totem_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matFoliage = makeMat('mat_totem_foliage', 'cloth_accent', {
    color: pal.foliage, roughness: 0.72, metalness: 0.0
  });
  const matRune = makeMat('mat_totem_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_ochre;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_paint) matByName.mat_totem_paint.color.set(p.paint);
    if (matByName.mat_totem_cream) matByName.mat_totem_cream.color.set(p.cream);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_rope) matByName.mat_totem_rope.color.set(p.rope);
    if (matByName.mat_totem_metal) matByName.mat_totem_metal.color.set(p.metal);
    if (matByName.mat_totem_foliage) matByName.mat_totem_foliage.color.set(p.foliage);
    if (matByName.mat_totem_rune) {
      matByName.mat_totem_rune.color.set(gHex);
      setDayEmissive(matByName.mat_totem_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_totem_rune, gHex, 1.45);
    }
  });

  const evalTrunkR = (y) => {
    const t = clamp((y - L.plinthH) / L.trunkH, 0, 1, 0.5);
    if (t < 0.14) return L.rBase - (L.rBase - L.rMid) * (t / 0.14);
    if (t < 0.80) return L.rMid + Math.sin(((t - 0.14) / 0.66) * Math.PI) * 0.018 * S;
    if (t < 0.90) return L.rMid - (L.rMid - L.rNeck) * ((t - 0.80) / 0.10);
    return L.rNeck + (L.rCrown - L.rNeck) * ((t - 0.90) / 0.10);
  };

  // 1. Optional Stepped River-Stone Plinth & Offering Bowl
  if (hasStonePlinth) {
    const octPts = (rad) => Array.from({ length: 8 }, (_, i) => {
      const a = (i + 0.5) * (Math.PI / 4);
      return [Math.cos(a) * rad, Math.sin(a) * rad];
    });
    const slabBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinthBot), L.plinthH1, 0.018 * S, {
      axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    const slabBot = markNamedPart(makeMesh('totem_plinth_lower', slabBotGeo, matStone));
    slabBot.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(slabBot);
    slabBotGeo.dispose();

    const slabTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinthTop), L.plinthH2 + 0.01 * S, 0.015 * S, {
      axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    const slabTop = markNamedPart(makeMesh('totem_plinth_upper', slabTopGeo, matStone));
    slabTop.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.005 * S, 0);
    animGroup.add(slabTop);
    slabTopGeo.dispose();

    const rockConfigs = [
      [1, -0.44, 0.34, 0.095, 1.15, 0.68, 0.95],
      [2, 0.46, 0.28, 0.085, 1.05, 0.62, 1.10],
      [3, -0.42, -0.36, 0.105, 1.20, 0.72, 0.90],
      [4, 0.43, -0.34, 0.090, 0.95, 0.65, 1.15]
    ];
    for (const [idx, rx, rz, rRock, sx, sy, sz] of rockConfigs) {
      const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + idx * 7
      })));
      const rock = makeMesh(`totem_plinth_rock_${idx}`, rGeo, matStone);
      rock.position.set(rx * S, rRock * sy * 0.58 * S, rz * S);
      rock.rotation.set((rand() - 0.5) * 0.06, idx * 1.1, (rand() - 0.5) * 0.06);
      animGroup.add(rock);
      rGeo.dispose();
    }

    const bowlGeo = makeLatheProfile([
      [0, 0], [0.065 * S, 0], [0.088 * S, 0.036 * S], [0.092 * S, 0.056 * S],
      [0.076 * S, 0.056 * S], [0.056 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const bowl = markNamedPart(makeMesh('totem_offering_bowl', bowlGeo, matWoodDark));
    bowl.position.set(-0.24 * S, L.plinthH1 - 0.004 * S, 0.38 * S);
    animGroup.add(bowl);
    bowlGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const ember = makeMesh('totem_offering_gem', emberGeo, matRune, false);
    ember.position.set(-0.24 * S, L.plinthH1 + 0.034 * S, 0.38 * S);
    ember.rotation.set(0.35, 0.6, 0.2);
    animGroup.add(ember);
    emberGeo.dispose();
  }

  // 2. Primary Carved Cedar Trunk (Watertight Lathe)
  const trunkProfile = [
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 0.98, L.trunkH * 0.06],
    [L.rMid * 1.03, L.trunkH * 0.15],
    [L.rMid, L.trunkH * 0.24],
    [L.rMid * 1.06, L.trunkH * 0.52],
    [L.rMid * 1.01, L.trunkH * 0.78],
    [L.rNeck, L.trunkH * 0.87],
    [L.rCrown, L.trunkH * 0.96],
    [L.rCrown * 0.96, L.trunkH],
    [0, L.trunkH]
  ];
  const trunkGeo = makeLatheProfile(trunkProfile, 22, null, 32);
  const trunkMesh = markNamedPart(makeMesh('totem_trunk', trunkGeo, matWood));
  trunkMesh.position.set(0, L.plinthH, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  // 4 Sculpted Root Buttresses
  const rootPts = [
    [-0.03 * S, 0],
    [0.14 * S, 0],
    [0.125 * S, 0.055 * S],
    [0.055 * S, 0.24 * S],
    [-0.03 * S, 0.30 * S]
  ];
  const rootGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rootPts, 0.088 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const rootMesh = makeMesh(`totem_root_${i + 1}`, rootGeo, matWoodDark);
    rootMesh.position.set(Math.cos(ang) * (L.rBase * 0.78), L.plinthH, Math.sin(ang) * (L.rBase * 0.78));
    rootMesh.rotation.y = -ang;
    animGroup.add(rootMesh);
  }
  rootGeo.dispose();

  // 3. Stepped Crown Capital & Recessed Mortise Top Socket
  const crownGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.98, 0],
    [L.rCrown * 1.12, L.crownCapH * 0.35],
    [L.rCrown * 1.10, L.crownCapH * 0.82],
    [L.rCrown * 1.02, L.crownCapH],
    [0, L.crownCapH]
  ], 20, null, 28);
  const crownMesh = markNamedPart(makeMesh('totem_crown_collar', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.plinthH + L.trunkH - 0.012 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const mortiseGeo = makeRecessedPanel(L.mortiseW, L.mortiseH, L.mortiseW, 0.048 * S, L.mortiseH * 0.65, 0.008 * S, { upAxis: '+y' });
  const mortiseMesh = markNamedPart(makeMesh('totem_mortise_cap', mortiseGeo, matWood));
  mortiseMesh.position.set(0, L.plinthH + L.trunkH + L.crownCapH - 0.012 * S + L.mortiseH * 0.46, 0);
  animGroup.add(mortiseMesh);
  mortiseGeo.dispose();

  const matSunDecal = makeCanvasDecal('mat_totem_sun_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#5B3A1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2E4C8';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('totem_top_sun_decal', mortiseMesh, matSunDecal, [L.mortiseW * 0.62, L.mortiseW * 0.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: L.mortiseH * 0.62,
    parent: animGroup
  });

  // 4. Front Carved Guardian Spirit Face (+Z)
  const browY = L.faceCenterY + L.trunkH * 0.16;
  const browZ = evalTrunkR(browY);
  const browPts = [
    [-0.22 * S, 0.048 * S],
    [0, 0.015 * S],
    [0.22 * S, 0.048 * S],
    [0.24 * S, -0.022 * S],
    [0, -0.048 * S],
    [-0.24 * S, -0.022 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.075 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const browMesh = markNamedPart(makeMesh('totem_brow_ridge', browGeo, matPaint));
  browMesh.position.set(0, browY, browZ - 0.005 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  const eyeY = L.faceCenterY + L.trunkH * 0.065;
  const eyeZ = evalTrunkR(eyeY);
  const eyeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.078 * S, 0.056 * S, 0.018 * S, 2, L.smooth));
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eFrame = makeMesh(`totem_eye_frame_${tag}`, eyeFrameGeo, matWoodDark);
    eFrame.position.set(sx * 0.105 * S, eyeY, eyeZ - 0.014 * S);
    eFrame.rotation.set(0, sx * 0.34, sx * -0.10);
    animGroup.add(eFrame);

    const eGem = makeMesh(`totem_eye_gem_${tag}`, eyeGemGeo, matRune, false);
    eGem.position.set(sx * 0.112 * S, eyeY, eyeZ + 0.014 * S);
    eGem.scale.set(1.25, 0.85, 0.72);
    eGem.rotation.set(0, sx * 0.34, sx * -0.10);
    animGroup.add(eGem);
  }
  eyeFrameGeo.dispose();
  eyeGemGeo.dispose();

  const noseY = L.faceCenterY - L.trunkH * 0.02;
  const noseZ = evalTrunkR(noseY);
  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.16 * S, 0.095 * S, 0.018 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.68, taperAnchor: 'bottom'
  }));
  const noseMesh = markNamedPart(makeMesh('totem_nose', noseGeo, matWoodDark));
  noseMesh.position.set(0, noseY, noseZ + 0.018 * S);
  noseMesh.rotation.x = -0.12;
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const mouthY = L.faceCenterY - L.trunkH * 0.175;
  const mouthZ = evalTrunkR(mouthY);
  const mouthFrameGeo = makeRecessedPanel(0.28 * S, 0.115 * S, 0.068 * S, 0.022 * S, 0.040 * S, 0.008 * S, { upAxis: '+z' });
  const mouthFrame = markNamedPart(makeMesh('totem_mouth_frame', mouthFrameGeo, matPaint));
  mouthFrame.position.set(0, mouthY, mouthZ - 0.006 * S);
  animGroup.add(mouthFrame);
  mouthFrameGeo.dispose();

  const toothGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.028 * S, 0.008 * S, 1, 2.4);
  for (const [ti, tx] of [-0.084, -0.028, 0.028, 0.084].entries()) {
    const tooth = makeMesh(`totem_tooth_${ti + 1}`, toothGeo, matCream);
    tooth.position.set(tx * S, mouthY, mouthZ + 0.006 * S);
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  const cheekPts = [
    [-0.048 * S, 0.042 * S],
    [0.048 * S, 0.018 * S],
    [0.036 * S, -0.042 * S],
    [-0.048 * S, -0.018 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const cheekY = L.faceCenterY - L.trunkH * 0.05;
  const cheekZ = evalTrunkR(cheekY);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`totem_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCream);
    cheek.position.set(sx * 0.215 * S, cheekY, cheekZ * 0.72);
    cheek.rotation.y = sx * 0.68;
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Lower Front Belly Inlaid Spirit Rune
  const runeY = L.plinthH + L.trunkH * 0.21;
  const runeZ = evalTrunkR(runeY);
  const bellyRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const bellyRune = markNamedPart(makeMesh('totem_belly_rune', bellyRuneGeo, matRune, false));
  bellyRune.position.set(0, runeY, runeZ + 0.006 * S);
  bellyRune.scale.set(0.85, 1.45, 0.45);
  animGroup.add(bellyRune);
  bellyRuneGeo.dispose();

  // 5. Back-3/4 Carved Spine & Clan Crest Plaque (-Z)
  const spinePts = [
    [-0.065 * S, L.trunkH * 0.34],
    [0.065 * S, L.trunkH * 0.34],
    [0.048 * S, -L.trunkH * 0.32],
    [0, -L.trunkH * 0.38],
    [-0.048 * S, -L.trunkH * 0.32]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, 0.048 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const spineMesh = markNamedPart(makeMesh('totem_back_spine', spineGeo, matWoodDark));
  spineMesh.position.set(0, L.plinthH + L.trunkH * 0.50, -(L.rMid - 0.006 * S));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.046 * S, 0.014 * S, 2, L.smooth));
  const plaqueMesh = markNamedPart(makeMesh('totem_back_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.plinthH + L.trunkH * 0.54, -(L.rMid + 0.018 * S));
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_totem_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5A381C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2E4C8';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.78, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.22, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('totem_back_plaque_decal', plaqueMesh, matBackDecal, [0.19 * S, 0.21 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Forged Metal Reinforcement Bands, Rivets & Coiled Hemp Rope Lashings
  const bandYBot = L.plinthH + L.trunkH * 0.14;
  const bandYTop = L.plinthH + L.trunkH * 0.87;
  const buildHoop = (name, yPos, rHoop) => {
    const pts = Array.from({ length: 20 }, (_, i) => {
      const a = (i / 20) * Math.PI * 2;
      return [Math.cos(a) * rHoop, yPos, Math.sin(a) * rHoop];
    });
    const hGeo = makeTaperedTube(pts, 0.020 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0] });
    const hoop = markNamedPart(makeMesh(name, hGeo, matMetal));
    animGroup.add(hoop);
    hGeo.dispose();
  };
  buildHoop('totem_band_bot', bandYBot, evalTrunkR(bandYBot) + 0.008 * S);
  buildHoop('totem_band_top', bandYTop, evalTrunkR(bandYTop) + 0.008 * S);

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const rRivetRing = evalTrunkR(bandYBot) + 0.022 * S;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`totem_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.cos(a) * rRivetRing, bandYBot, Math.sin(a) * rRivetRing);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const ropeBotGeo = wrapRibbonOnSurface(evalTrunkR, L.plinthH + L.trunkH * 0.17, L.plinthH + L.trunkH * 0.23, {
    turns: 2.5, samples: 40, thickness: 0.016 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round'
  });
  animGroup.add(markNamedPart(makeMesh('totem_rope_bot', ropeBotGeo, matRope)));
  ropeBotGeo.dispose();

  const ropeTopGeo = wrapRibbonOnSurface(evalTrunkR, L.plinthH + L.trunkH * 0.80, L.plinthH + L.trunkH * 0.85, {
    turns: 2.2, samples: 38, thickness: 0.015 * S, width: 0.020 * S, embed: 0.004 * S, profile: 'round'
  });
  animGroup.add(markNamedPart(makeMesh('totem_rope_top', ropeTopGeo, matRope)));
  ropeTopGeo.dispose();

  // 7. Optional Carved Side Wing-Fin Brackets + Asymmetric Hanging Feather Charm
  if (hasSideWings) {
    const wingY = L.plinthH + L.trunkH * 0.56;
    const wingMountX = evalTrunkR(wingY) - 0.025 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.30 * S, 0.11 * S, 0.014 * S, 2, L.smooth));
    const wingPts = [
      [0, 0.18 * S],
      [0.24 * S, 0.28 * S],
      [0.34 * S, 0.19 * S],
      [0.28 * S, 0.08 * S],
      [0.31 * S, -0.02 * S],
      [0.21 * S, -0.14 * S],
      [0.08 * S, -0.22 * S],
      [0, -0.16 * S]
    ];
    const wingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.048 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const wingPtsR = wingPts.map(([px, py]) => [-px, py]).reverse();
    const wingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsR, 0.048 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.032 * S, 0.062 * S, 0.008 * S, 1, 2.4));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bracket = makeMesh(`totem_wing_bracket_${tag}`, bracketGeo, matWoodDark);
      bracket.position.set(sx * wingMountX, wingY, -0.01 * S);
      animGroup.add(bracket);

      const wing = markNamedPart(makeMesh(`totem_wing_${tag}`, sx > 0 ? wingGeoL : wingGeoR, matWood));
      wing.position.set(sx * (wingMountX + 0.02 * S), wingY + 0.02 * S, -0.01 * S);
      wing.rotation.y = sx * -0.16;
      animGroup.add(wing);

      const bar1 = makeMesh(`totem_wing_accent_${tag}_1`, barGeo, matPaint);
      bar1.position.set(sx * (wingMountX + 0.16 * S), wingY + 0.13 * S, -0.01 * S - 0.02 * S);
      bar1.rotation.set(0, sx * -0.16, sx * 0.24);
      animGroup.add(bar1);

      const bar2 = makeMesh(`totem_wing_accent_${tag}_2`, barGeo, matCream);
      bar2.position.set(sx * (wingMountX + 0.14 * S), wingY - 0.01 * S, -0.01 * S - 0.018 * S);
      bar2.rotation.set(0, sx * -0.16, sx * 0.12);
      animGroup.add(bar2);
    }
    bracketGeo.dispose();
    wingGeoL.dispose();
    wingGeoR.dispose();
    barGeo.dispose();

    // Asymmetric Ritual Feather Charm hanging from right wingtip
    const charmX = -(wingMountX + 0.25 * S);
    const charmTopY = wingY - 0.08 * S;
    const cordGeo = makeTaperedTube([
      [charmX, charmTopY, -0.04 * S],
      [charmX - 0.012 * S, charmTopY - 0.08 * S, -0.032 * S],
      [charmX - 0.008 * S, charmTopY - 0.16 * S, -0.025 * S]
    ], 0.007 * S, 8, 6);
    animGroup.add(makeMesh('totem_charm_cord', cordGeo, matRope));
    cordGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const bead = makeMesh('totem_charm_bead', beadGeo, matPaint);
    bead.position.set(charmX - 0.010 * S, charmTopY - 0.155 * S, -0.026 * S);
    animGroup.add(bead);
    beadGeo.dispose();

    const featherGeo = makeFeatherGeo(0.16 * S, 0.052 * S, 0.012 * S, { side: 'r', droop: 0.018 * S, style: 'avian_organic' });
    const feather = markNamedPart(makeMesh('totem_charm_feather', featherGeo, matCream));
    feather.position.set(charmX - 0.010 * S, charmTopY - 0.168 * S, -0.026 * S);
    feather.rotation.set(Math.PI * 0.5, 0.25, 0.14);
    animGroup.add(feather);
    featherGeo.dispose();
  }

  // 8. Ground Foliage Tufts (Asymmetric Diorama Grounding)
  const tuftR = hasStonePlinth ? L.rPlinthBot * 0.88 : L.rBase * 1.02;
  for (const [ti, tx, tz, yaw] of [[1, tuftR * 0.78, tuftR * 0.65, 0.4], [2, -tuftR * 0.82, -tuftR * 0.58, 2.3]]) {
    const tuft = makeGroundFoliageClump(`totem_tuft_${ti}`, matFoliage, {
      blades: 5, width: 0.055 * S, height: 0.12 * S, tiltDeg: 24
    });
    tuft.position.set(tx, 0, tz);
    tuft.rotation.y = yaw;
    animGroup.add(tuft);
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.slotX, L.slotY, L.slotZ], [0, 0.35, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.slotX, L.slotY, L.slotZ], [0, -0.35, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_totem_base',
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