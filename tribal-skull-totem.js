// Asset: tribal_skull_totem | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted shamanic timber totem with faceted stone plinth, lashed tilted crossbar, horned bone skull, glowing spirit core, and feathered headdress.
// Rig: static_diorama + core_pivot (energy_core) | 4-view vinyl_chibi polish

export const meta = {
  id: 'tribal_skull_totem',
  name: 'Tribal Skull Totem',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_beacon', 'light_source', 'customizable_colorway'],
  sceneTags: ['tribal', 'skull', 'totem', 'shaman', 'dungeon', 'ritual', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown perch atop the totem skull for spirit flames, ravens, or ritual offerings',
    slot_1: 'Front stone altar offering ledge at the totem plinth',
    slot_2: 'Left crossbar hanging charm anchor for lanterns or talismans',
    slot_3: 'Right crossbar hanging charm anchor for lanterns or talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_shaman',
      options: ['crimson_shaman', 'jade_swamp', 'ashen_bone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.80,
      max: 3.00,
      step: 0.10
    },
    hasHornsAndFeathers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAltarStones: {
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
      label: 'Crimson Shaman Totem',
      values: {
        colorway: 'crimson_shaman', accentColor: '', totemHeight: 2.35,
        hasHornsAndFeathers: true, hasAltarStones: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Trail Marker Post',
      values: {
        colorway: 'ashen_bone', accentColor: '', totemHeight: 1.80,
        hasHornsAndFeathers: false, hasAltarStones: false, nightMode: false, scale: 0.80
      }
    },
    grand_max: {
      label: 'Chieftain Grand Totem',
      values: {
        colorway: 'jade_swamp', accentColor: '', totemHeight: 3.00,
        hasHornsAndFeathers: true, hasAltarStones: true, nightMode: false, scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Spirit Totem',
      values: {
        colorway: 'crimson_shaman', accentColor: '#00E5FF', totemHeight: 2.50,
        hasHornsAndFeathers: true, hasAltarStones: true, nightMode: true, scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Horned Bone Idol',
      values: {
        colorway: 'ashen_bone', accentColor: '#FF9E2C', totemHeight: 2.10,
        hasHornsAndFeathers: true, hasAltarStones: false, nightMode: false, scale: 1.0
      }
    }
  },
  relatedAssets: [
    'shaman_ritual_brazier',
    'tribal_war_drum',
    'carved_bone_lantern',
    'runic_offering_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeBeveledExtrude,
    makeFeatherGeo, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_shaman', 'jade_swamp', 'ashen_bone'], 'crimson_shaman');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.80, 3.00, 2.35);
  const hasHornsAndFeathers = options.hasHornsAndFeathers !== undefined ? Boolean(options.hasHornsAndFeathers) : true;
  const hasAltarStones = options.hasAltarStones !== undefined ? Boolean(options.hasAltarStones) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasHornsAndFeathers, hasAltarStones, nightMode, scale: scaleVal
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
    crimson_shaman: {
      wood: '#7A4E2D', woodDark: '#4D301C', stone: '#6E747E', leather: '#5A3A22',
      bone: '#EFE5D1', horn: '#5B4636', featherA: '#C93B4B', featherB: '#E29E38',
      brass: '#D4A24C', spirit: '#FF5A2C', paintBg: '#4A2B18', paintFg: '#E85D4A'
    },
    jade_swamp: {
      wood: '#5E4B36', woodDark: '#3A2E22', stone: '#63706B', leather: '#4B3828',
      bone: '#E6E2CE', horn: '#484D42', featherA: '#2F8F6B', featherB: '#D4B64C',
      brass: '#C49A48', spirit: '#00E5A8', paintBg: '#2F3D34', paintFg: '#3CD096'
    },
    ashen_bone: {
      wood: '#5C544E', woodDark: '#3A3430', stone: '#7C828C', leather: '#473B33',
      bone: '#F2ECE1', horn: '#3E3936', featherA: '#D96B27', featherB: '#CFC7BA',
      brass: '#C2A060', spirit: '#FF9E2C', paintBg: '#36312E', paintFg: '#E69F45'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_shaman;
  const spiritHex = resolveHex(accentColor, pal.spirit);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthH = 0.24 * S;
  const rPlinthBot = 0.44 * S;
  const rPlinthTop = 0.34 * S;
  const poleBaseY = plinthH - 0.03 * S;
  const poleH = totalH - poleBaseY - 0.16 * S;
  const rPoleBot = 0.155 * S;
  const rPoleMid = 0.118 * S;
  const rPoleTop = 0.102 * S;
  const crossY = poleBaseY + poleH * 0.56;
  const crossHalfW = 0.62 * S;
  const rCross = 0.056 * S;
  const skullY = poleBaseY + poleH * 0.80;
  const skullZ = rPoleTop * 0.72 + 0.075 * S;
  const rSkull = 0.195 * S;
  const tabletY = poleBaseY + poleH * 0.31;
  const tabletW = 0.27 * S;
  const tabletH = 0.46 * S;
  const tabletD = 0.068 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinthBot, rPlinthTop,
    poleBaseY, poleH, rPoleBot, rPoleMid, rPoleTop,
    crossY, crossHalfW, rCross, skullY, skullZ, rSkull,
    tabletY, tabletW, tabletH, tabletD,
    hasHornsAndFeathers, hasAltarStones
  });

  const evalPoleR = (y) => {
    const t = clamp((y - L.poleBaseY) / Math.max(0.01, L.poleH), 0, 1, 0);
    if (t < 0.35) return L.rPoleBot + (L.rPoleMid - L.rPoleBot) * (t / 0.35);
    return L.rPoleMid + (L.rPoleTop - L.rPoleMid) * ((t - 0.35) / 0.65);
  };

  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_totem_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matBone = makeMat('mat_totem_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
  });
  const matHorn = makeMat('mat_totem_horn', 'secondary_trim', {
    color: pal.horn, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone'
  });
  const matFeatherA = makeMat('mat_totem_feather_a', 'cloth_accent', {
    color: pal.featherA, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFeatherB = makeMat('mat_totem_feather_b', 'cloth_accent', {
    color: pal.featherB, roughness: 0.60, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSpirit = makeMat('mat_totem_spirit', 'emissive_core', {
    color: spiritHex, roughness: 0.12, metalness: 0.15,
    emissive: spiritHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: spiritHex, dayEmissiveIntensity: 0.24,
    nightEmissive: spiritHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matWarpaintDecal = makeCanvasDecal('mat_totem_warpaint_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paintBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.paintFg;
    ctx2d.lineWidth = 14;
    for (let row = 0; row < 3; row++) {
      const y0 = 64 + row * 72;
      ctx2d.beginPath();
      ctx2d.moveTo(32, y0 + 28);
      ctx2d.lineTo(w * 0.5, y0 - 16);
      ctx2d.lineTo(w - 32, y0 + 28);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.bone;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.64);
    ctx2d.lineTo(w * 0.72, h * 0.78);
    ctx2d.lineTo(w * 0.5, h * 0.92);
    ctx2d.lineTo(w * 0.28, h * 0.78);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.paintFg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.78, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 384, roughness: 0.62, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_shaman;
    const sHex = rHex(applied.accentColor, p.spirit);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_leather) matByName.mat_totem_leather.color.set(p.leather);
    if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
    if (matByName.mat_totem_horn) matByName.mat_totem_horn.color.set(p.horn);
    if (matByName.mat_totem_feather_a) matByName.mat_totem_feather_a.color.set(p.featherA);
    if (matByName.mat_totem_feather_b) matByName.mat_totem_feather_b.color.set(p.featherB);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_spirit) {
      matByName.mat_totem_spirit.color.set(sHex);
      setDayEmissive(matByName.mat_totem_spirit, sHex, 0.24);
      setNightEmissive(matByName.mat_totem_spirit, sHex, 1.65);
    }
  });

  // 1. Faceted Stone Plinth & Optional Altar Stones
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.96, L.plinthH * 0.42],
    [L.rPlinthTop * 1.06, L.plinthH * 0.48],
    [L.rPlinthTop, L.plinthH * 0.92],
    [L.rPlinthTop * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('totem_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.24, 0],
    [L.rPoleBot * 1.18, 0.055 * S],
    [L.rPoleBot * 1.05, 0.075 * S],
    [0, 0.075 * S]
  ], lodSeg(12, 8)));
  const plinthCollar = makeMesh('totem_base_collar', plinthCollarGeo, matWoodDark);
  plinthCollar.position.set(0, L.plinthH - 0.015 * S, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  if (L.hasAltarStones) {
    const stoneSpecs = [
      { ang: -2.45, dist: 0.43, r: 0.135, sx: 1.2, sy: 0.72, sz: 0.95 },
      { ang: -1.15, dist: 0.45, r: 0.125, sx: 1.1, sy: 0.65, sz: 1.05 },
      { ang: 1.05, dist: 0.44, r: 0.130, sx: 1.15, sy: 0.78, sz: 0.92 },
      { ang: 2.30, dist: 0.42, r: 0.145, sx: 1.25, sy: 0.68, sz: 1.00 },
      { ang: Math.PI, dist: 0.45, r: 0.120, sx: 1.05, sy: 0.82, sz: 0.88 }
    ];
    for (let i = 0; i < stoneSpecs.length; i++) {
      const sp = stoneSpecs[i];
      const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sp.r * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: 11 + i * 7
      })));
      const stMesh = makeMesh(`altar_stone_${i + 1}`, stGeo, matStone);
      stMesh.position.set(Math.sin(sp.ang) * sp.dist * S, sp.r * sp.sy * 0.62 * S, Math.cos(sp.ang) * sp.dist * S);
      stMesh.rotation.set((rand() - 0.5) * 0.08, sp.ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.08);
      animGroup.add(stMesh);
      stGeo.dispose();
    }

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.145 * S, 0.065 * S],
      [0.138 * S, 0.095 * S],
      [0.105 * S, 0.095 * S],
      [0.085 * S, 0.042 * S],
      [0, 0.042 * S]
    ], lodSeg(12, 8)));
    const bowlMesh = markNamedPart(makeMesh('altar_offering_bowl', bowlGeo, matStone));
    bowlMesh.position.set(0, 0, L.rPlinthBot + 0.06 * S);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * S, 0)));
    const emberMesh = makeMesh('altar_offering_ember', emberGeo, matSpirit, false);
    emberMesh.position.set(0, 0.068 * S, L.rPlinthBot + 0.06 * S);
    emberMesh.rotation.set(0.35, 0.6, 0.2);
    animGroup.add(emberMesh);
    emberGeo.dispose();
  }

  // 2. Carved Timber Totem Shaft & Carved Rings
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.08, 0],
    [L.rPoleBot, L.poleH * 0.08],
    [L.rPoleBot * 0.92, L.poleH * 0.22],
    [L.rPoleMid * 1.05, L.poleH * 0.36],
    [L.rPoleMid * 0.94, L.poleH * 0.44],
    [L.rPoleMid * 1.04, L.poleH * 0.56],
    [L.rPoleTop * 1.06, L.poleH * 0.72],
    [L.rPoleTop * 0.96, L.poleH * 0.92],
    [L.rPoleTop * 1.12, L.poleH * 0.96],
    [L.rPoleTop * 0.68, L.poleH],
    [0, L.poleH]
  ], lodSeg(14, 10));
  const poleMesh = markNamedPart(makeMesh('totem_timber_shaft', poleGeo, matWood));
  poleMesh.position.set(0, L.poleBaseY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const crownFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 0.72, 0],
    [L.rPoleTop * 0.85, 0.04 * S],
    [L.rPoleTop * 0.35, 0.12 * S],
    [0.012 * S, 0.18 * S],
    [0, 0.195 * S]
  ], lodSeg(10, 8)));
  const crownFinial = makeMesh('totem_crown_finial', crownFinialGeo, matBrass);
  crownFinial.position.set(0, L.poleBaseY + L.poleH - 0.02 * S, 0);
  animGroup.add(crownFinial);
  crownFinialGeo.dispose();

  const bandFracs = [0.16, 0.47, 0.68];
  for (let i = 0; i < bandFracs.length; i++) {
    const by = L.poleBaseY + L.poleH * bandFracs[i];
    const rB = evalPoleR(by);
    const ringGeo = new THREE.TorusGeometry(rB + 0.008 * S, 0.018 * S, 8, lodSeg(14, 10));
    const ring = makeMesh(`totem_brass_band_${i + 1}`, ringGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, by, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  // Leather rope lashing wrapped around mid-shaft
  const lashGeo = wrapRibbonOnSurface(evalPoleR, L.crossY - 0.12 * S, L.crossY + 0.10 * S, {
    turns: 3.5, samples: 48, thickness: 0.018 * S, width: 0.028 * S, embed: 0.004 * S, profile: 'strap'
  });
  const lashMesh = markNamedPart(makeMesh('totem_shaft_lashing', lashGeo, matLeather));
  animGroup.add(lashMesh);
  lashGeo.dispose();

  // Front Carved War-Paint Tablet + Decal + Rivets
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabletW, L.tabletH, L.tabletD, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.92
  }));
  const tabletMesh = markNamedPart(makeMesh('totem_warpaint_tablet', tabletGeo, matWoodDark));
  const rPoleAtTab = evalPoleR(L.tabletY);
  tabletMesh.position.set(0, L.tabletY, rPoleAtTab + L.tabletD * 0.28);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  mountSurfaceDecal('totem_warpaint_glyph', tabletMesh, matWarpaintDecal, [L.tabletW * 0.78, L.tabletH * 0.82], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`tablet_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.tabletW * 0.36), L.tabletY + sy * (L.tabletH * 0.39), rPoleAtTab + L.tabletD * 0.78);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Back-3/4 Polish: Carved Dorsal Spine Notches & Timber Brace
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.poleH * 0.44, 0.055 * S, 0.012 * S, 2, 2.4));
  const braceMesh = makeMesh('totem_back_brace', braceGeo, matWoodDark);
  braceMesh.position.set(0, L.poleBaseY + L.poleH * 0.36, -evalPoleR(L.tabletY) - 0.012 * S);
  animGroup.add(braceMesh);
  braceGeo.dispose();

  const notchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, -0.025 * S], [0.036 * S, -0.025 * S], [0.024 * S, 0.032 * S], [-0.024 * S, 0.032 * S]],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 3; i++) {
    const ny = L.poleBaseY + L.poleH * (0.24 + i * 0.13);
    const notch = makeMesh(`totem_back_notch_${i + 1}`, notchGeo, matBone);
    notch.position.set(0, ny, -evalPoleR(ny) - 0.038 * S);
    animGroup.add(notch);
  }
  notchGeo.dispose();

  // 3. Tilted Tribal Crossbar (Hero Asymmetry)
  const crossTiltZ = 0.055;
  const crossPts = [
    [-L.crossHalfW, -L.crossHalfW * Math.sin(crossTiltZ) + 0.02 * S, -0.02 * S],
    [-L.crossHalfW * 0.45, -L.crossHalfW * 0.45 * Math.sin(crossTiltZ) + 0.015 * S, 0.01 * S],
    [0, 0, 0.02 * S],
    [L.crossHalfW * 0.45, L.crossHalfW * 0.45 * Math.sin(crossTiltZ) + 0.015 * S, 0.01 * S],
    [L.crossHalfW, L.crossHalfW * Math.sin(crossTiltZ) - 0.01 * S, -0.02 * S]
  ];
  const crossGeo = makeTaperedTube(crossPts, [L.rCross * 0.78, L.rCross * 0.96, L.rCross * 1.12, L.rCross * 0.96, L.rCross * 0.78], lodSeg(16, 10), lodSeg(10, 8), {
    capEnds: true
  });
  const crossMesh = markNamedPart(makeMesh('totem_crossbar', crossGeo, matWood));
  crossMesh.position.set(0, L.crossY, 0);
  animGroup.add(crossMesh);
  crossGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCross * 0.88, 0],
    [L.rCross * 0.96, 0.055 * S],
    [L.rCross * 0.64, 0.085 * S],
    [0, 0.095 * S]
  ], lodSeg(10, 8)));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    const tipY = L.crossY + sx * L.crossHalfW * Math.sin(crossTiltZ) + (sx > 0 ? -0.01 * S : 0.02 * S);
    cap.position.set(sx * (L.crossHalfW - 0.02 * S), tipY, -0.02 * S);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 + crossTiltZ : Math.PI / 2 + crossTiltZ;
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Criss-cross lashing struts locking crossbar to pole
  for (const sx of [-1, 1]) {
    makeStrutBetween(`cross_lash_f_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.095 * S, L.crossY + 0.085 * S, L.rPoleMid + 0.012 * S],
      [-sx * 0.095 * S, L.crossY - 0.085 * S, L.rPoleMid + 0.012 * S],
      0.016 * S, matLeather, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 4. Hero Sculpted Tribal Skull (Cranium, Brow, Cheeks, Jaw, Teeth, Eyes, Nose Ring, Spirit Core)
  const skullHost = animGroup;
  const craniumGeo = makeSmoothBlob(L.rSkull, {
    wSeg: lodSeg(16, 12), hSeg: lodSeg(12, 8), amp: 0.065, freq: 2.2,
    scaleX: 0.96, scaleY: 1.06, scaleZ: 1.08, seed: 31
  });
  const craniumMesh = markNamedPart(makeMesh('totem_skull_cranium', craniumGeo, matBone));
  craniumMesh.position.set(0, L.skullY + 0.055 * S, L.skullZ);
  skullHost.add(craniumMesh);
  craniumGeo.dispose();

  // Heavy furrowed brow ridge
  const browGeo = makeTaperedTube([
    [-L.rSkull * 0.86, 0.01 * S, -0.02 * S],
    [-L.rSkull * 0.45, 0.042 * S, 0.045 * S],
    [0, 0.018 * S, 0.062 * S],
    [L.rSkull * 0.45, 0.042 * S, 0.045 * S],
    [L.rSkull * 0.86, 0.01 * S, -0.02 * S]
  ], [0.028 * S, 0.042 * S, 0.036 * S, 0.042 * S, 0.028 * S], 14, 8, { capEnds: true });
  const browMesh = makeMesh('totem_skull_brow', browGeo, matBone);
  browMesh.position.set(0, L.skullY + 0.095 * S, L.skullZ + L.rSkull * 0.72);
  skullHost.add(browMesh);
  browGeo.dispose();

  // Flared cheekbones (zygomatic arches)
  const cheekGeo = makeRoundedBox(0.088 * S, 0.072 * S, 0.14 * S, 0.024 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`totem_skull_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBone);
    cheek.position.set(sx * L.rSkull * 0.76, L.skullY - 0.015 * S, L.skullZ + L.rSkull * 0.42);
    cheek.rotation.set(0.12, sx * -0.32, sx * -0.18);
    skullHost.add(cheek);
  }
  cheekGeo.dispose();

  // Upper maxilla & dark mouth recess
  const maxillaGeo = makeRoundedBox(L.rSkull * 1.12, 0.095 * S, 0.145 * S, 0.026 * S, {
    segments: 2, smoothness: 2.35, taper: 1.12
  });
  const maxillaMesh = makeMesh('totem_skull_maxilla', maxillaGeo, matBone);
  maxillaMesh.position.set(0, L.skullY - 0.082 * S, L.skullZ + L.rSkull * 0.62);
  skullHost.add(maxillaMesh);
  maxillaGeo.dispose();

  const mouthRecessGeo = makeRoundedBox(L.rSkull * 0.92, 0.078 * S, 0.105 * S, 0.016 * S, 1, 2.6);
  const mouthRecess = makeMesh('totem_skull_mouth_cavity', mouthRecessGeo, matWoodDark);
  mouthRecess.position.set(0, L.skullY - 0.148 * S, L.skullZ + L.rSkull * 0.50);
  skullHost.add(mouthRecess);
  mouthRecessGeo.dispose();

  // Sculpted lower jawbone (U-curve)
  const jawGeo = makeTaperedTube([
    [-L.rSkull * 0.72, 0.06 * S, -0.05 * S],
    [-L.rSkull * 0.56, -0.015 * S, 0.04 * S],
    [0, -0.032 * S, 0.095 * S],
    [L.rSkull * 0.56, -0.015 * S, 0.04 * S],
    [L.rSkull * 0.72, 0.06 * S, -0.05 * S]
  ], [0.026 * S, 0.036 * S, 0.042 * S, 0.036 * S, 0.026 * S], 14, 8, { capEnds: true });
  const jawMesh = markNamedPart(makeMesh('totem_skull_jaw', jawGeo, matBone));
  jawMesh.position.set(0, L.skullY - 0.185 * S, L.skullZ + L.rSkull * 0.48);
  skullHost.add(jawMesh);
  jawGeo.dispose();

  // Chunky stylized teeth (upper row + twin corner fangs)
  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  const toothXs = [-0.072, -0.036, 0, 0.036, 0.072];
  for (let i = 0; i < toothXs.length; i++) {
    const tx = toothXs[i] * S;
    const tz = L.skullZ + L.rSkull * 0.92 - Math.abs(tx) * 0.24;
    const tooth = makeMesh(`totem_skull_tooth_${i + 1}`, toothGeo, matBone);
    tooth.position.set(tx, L.skullY - 0.132 * S, tz);
    tooth.scale.y = (i === 0 || i === 4) ? 1.28 : 0.92;
    skullHost.add(tooth);
  }
  toothGeo.dispose();

  // Nasal bridge recess & hammered brass septum ring
  const noseCavityGeo = makeBeveledExtrude(
    [[0, 0.042 * S], [0.034 * S, -0.032 * S], [-0.034 * S, -0.032 * S]],
    0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const noseCavity = makeMesh('totem_skull_nasal_cavity', noseCavityGeo, matWoodDark);
  noseCavity.position.set(0, L.skullY - 0.022 * S, L.skullZ + L.rSkull * 0.92);
  skullHost.add(noseCavity);
  noseCavityGeo.dispose();

  const noseRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0095 * S, 8, 16);
  const noseRing = markNamedPart(makeMesh('totem_skull_nose_ring', noseRingGeo, matBrass));
  noseRing.position.set(0, L.skullY - 0.068 * S, L.skullZ + L.rSkull * 1.03);
  noseRing.rotation.x = 0.24;
  skullHost.add(noseRing);
  noseRingGeo.dispose();

  // Recessed Eye Sockets & Glowing Spirit Eye Orbs
  const eyeRimGeo = new THREE.TorusGeometry(0.052 * S, 0.015 * S, 8, 14);
  const eyeSocketBackGeo = new THREE.SphereGeometry(0.046 * S, 10, 8);
  const eyeOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 1)));
  for (const sx of [-1, 1]) {
    const ex = sx * 0.078 * S;
    const ey = L.skullY + 0.044 * S;
    const ez = L.skullZ + L.rSkull * 0.84;

    const rim = makeMesh(`totem_eye_rim_${sx > 0 ? 'l' : 'r'}`, eyeRimGeo, matBone);
    rim.position.set(ex, ey, ez);
    rim.rotation.y = sx * 0.22;
    skullHost.add(rim);

    const sockBack = makeMesh(`totem_eye_socket_${sx > 0 ? 'l' : 'r'}`, eyeSocketBackGeo, matWoodDark);
    sockBack.position.set(ex, ey, ez - 0.012 * S);
    skullHost.add(sockBack);

    const orb = markNamedPart(makeMesh(`totem_eye_orb_${sx > 0 ? 'l' : 'r'}`, eyeOrbGeo, matSpirit, false));
    orb.position.set(ex, ey, ez + 0.008 * S);
    skullHost.add(orb);
  }
  eyeRimGeo.dispose(); eyeSocketBackGeo.dispose(); eyeOrbGeo.dispose();

  // Forehead Spirit Crystal Core (`core_pivot` standard energy core node)
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.056 * S], [0.040 * S, 0], [0, -0.056 * S], [-0.040 * S, 0]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const bezelMesh = makeMesh('totem_forehead_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.skullY + 0.145 * S, L.skullZ + L.rSkull * 0.84);
  bezelMesh.rotation.x = -0.22;
  skullHost.add(bezelMesh);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.skullY + 0.148 * S, L.skullZ + L.rSkull * 0.90], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const coreGem = makeMesh('totem_spirit_core', coreGemGeo, matSpirit, false);
  coreGem.scale.set(0.85, 1.35, 0.72);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Rear skull leather strap binding skull to timber shaft
  const bindStrapGeo = new THREE.TorusGeometry(L.rPoleTop + 0.018 * S, 0.018 * S, 8, lodSeg(14, 10));
  const bindStrap = makeMesh('totem_skull_rear_strap', bindStrapGeo, matLeather);
  bindStrap.rotation.x = Math.PI / 2;
  bindStrap.position.set(0, L.skullY + 0.03 * S, 0);
  animGroup.add(bindStrap);
  bindStrapGeo.dispose();

  const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const rearClasp = makeMesh('totem_skull_rear_clasp', rearClaspGeo, matBrass);
  rearClasp.position.set(0, L.skullY + 0.03 * S, -L.rPoleTop - 0.022 * S);
  animGroup.add(rearClasp);
  rearClaspGeo.dispose();

  // 5. Optional Curved Beast Horns, Feathered Headdress & Crossbar Charms
  if (L.hasHornsAndFeathers) {
    for (const sx of [-1, 1]) {
      const tipScale = sx > 0 ? 1.0 : 0.86; // Asymmetric horn silhouette
      const hornPts = [
        [sx * L.rSkull * 0.68, L.skullY + 0.125 * S, L.skullZ + 0.02 * S],
        [sx * (L.rSkull + 0.14 * S), L.skullY + 0.19 * S, L.skullZ + 0.05 * S],
        [sx * (L.rSkull + 0.24 * S * tipScale), L.skullY + 0.34 * S * tipScale, L.skullZ + 0.10 * S],
        [sx * (L.rSkull + 0.18 * S * tipScale), L.skullY + 0.47 * S * tipScale, L.skullZ + 0.14 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.056 * S, 0.044 * S, 0.026 * S, 0.008 * S], lodSeg(14, 10), lodSeg(10, 8), {
        capEnds: true
      });
      const hornMesh = markNamedPart(makeMesh(`totem_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matHorn));
      animGroup.add(hornMesh);
      hornGeo.dispose();

      const hornRingGeo = new THREE.TorusGeometry(0.054 * S, 0.013 * S, 8, 12);
      const hornRing = makeMesh(`totem_horn_ring_${sx > 0 ? 'l' : 'r'}`, hornRingGeo, matBrass);
      hornRing.position.set(sx * (L.rSkull * 0.86), L.skullY + 0.145 * S, L.skullZ + 0.032 * S);
      hornRing.rotation.set(0.15, sx * 0.95, sx * -0.35);
      animGroup.add(hornRing);
      hornRingGeo.dispose();
    }

    // Feathered Headdress Crown Band + 5 Fanned Stylized Feathers
    const crownBandGeo = new THREE.TorusGeometry(L.rSkull * 0.78, 0.022 * S, 8, lodSeg(16, 10));
    const crownBand = makeMesh('totem_crown_feather_band', crownBandGeo, matLeather);
    crownBand.position.set(0, L.skullY + 0.205 * S, L.skullZ - 0.03 * S);
    crownBand.rotation.x = Math.PI / 2 - 0.25;
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const fanAngles = [-0.62, -0.31, 0, 0.31, 0.62];
    for (let i = 0; i < fanAngles.length; i++) {
      const ang = fanAngles[i];
      const fLen = (0.34 - Math.abs(ang) * 0.12) * S;
      const fGeo = makeFeatherGeo(fLen, 0.072 * S, 0.014 * S, {
        segL: 5, ringPts: 6, droop: 0.035 * S, side: ang >= 0 ? 'l' : 'r', style: 'avian_organic'
      });
      const fMat = i % 2 === 0 ? matFeatherA : matFeatherB;
      const fMesh = makeMesh(`totem_crown_feather_${i + 1}`, fGeo, fMat);
      fMesh.position.set(Math.sin(ang) * 0.095 * S, L.skullY + 0.20 * S, L.skullZ - 0.055 * S);
      fMesh.rotation.set(-Math.PI / 2 - 0.22, 0, -ang);
      animGroup.add(fMesh);
      fGeo.dispose();
    }

    // Dangling Crossbar Charms (Cord + Brass Bead + Bone Disc + Paired Feathers)
    const beadGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.012 * S], [0.044 * S, -0.012 * S], [0.048 * S, 0], [0.044 * S, 0.012 * S], [0, 0.012 * S]
    ], 10));
    for (const sx of [-1, 1]) {
      const anchorX = sx * (L.crossHalfW * 0.72);
      const anchorY = L.crossY + sx * (L.crossHalfW * 0.72) * Math.sin(crossTiltZ);
      const cordLen = (sx > 0 ? 0.24 : 0.29) * S;
      const charmY = anchorY - cordLen;

      makeStrutBetween(`charm_cord_${sx > 0 ? 'l' : 'r'}`,
        [anchorX, anchorY, 0], [anchorX, charmY, 0],
        0.008 * S, matLeather, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );

      const bead = makeMesh(`charm_bead_${sx > 0 ? 'l' : 'r'}`, beadGeo, matBrass);
      bead.position.set(anchorX, charmY + 0.045 * S, 0);
      animGroup.add(bead);

      const disc = makeMesh(`charm_disc_${sx > 0 ? 'l' : 'r'}`, discGeo, matBone);
      disc.position.set(anchorX, charmY, 0);
      disc.rotation.x = Math.PI / 2;
      animGroup.add(disc);

      for (const fi of [-1, 1]) {
        const cfGeo = makeFeatherGeo(0.20 * S, 0.052 * S, 0.011 * S, {
          segL: 5, ringPts: 6, droop: 0.02 * S, side: fi > 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const cf = makeMesh(`charm_feather_${sx > 0 ? 'l' : 'r'}_${fi > 0 ? '1' : '2'}`, cfGeo, fi > 0 ? matFeatherA : matFeatherB);
        cf.position.set(anchorX + fi * 0.012 * S, charmY - 0.01 * S, 0);
        cf.rotation.set(Math.PI / 2, 0, fi * 0.18 + (rand() - 0.5) * 0.08);
        animGroup.add(cf);
        cfGeo.dispose();
      }
    }
    beadGeo.dispose();
    discGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleBaseY + L.poleH + 0.175 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.10 * S, L.rPlinthBot + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.crossHalfW * 0.88, L.crossY + L.crossHalfW * 0.88 * Math.sin(crossTiltZ) - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_3', animGroup, [-L.crossHalfW * 0.88, L.crossY - L.crossHalfW * 0.88 * Math.sin(crossTiltZ) - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, poleMesh, tabletMesh], {
    name: 'col_totem_shaft',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([crossMesh, craniumMesh, jawMesh], {
    name: 'col_totem_upper',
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