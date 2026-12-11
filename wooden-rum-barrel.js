// Asset: wooden_rum_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky oak rum barrel with curved staves, forged iron hoops, articulated brass tap (lever_pivot),
// stenciled rum crest decal, and optional top storm lantern, oak tankard, and coiled hemp rope.

export const meta = {
  id: 'wooden_rum_barrel',
  name: 'Wooden Rum Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tap', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['pirate', 'tavern', 'dungeon', 'barrel', 'rum', 'keg', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of recessed barrel head for stacking candles, mugs, or small crates',
    slot_1: 'Secondary offset perch on top head for lantern or bottle placement',
    interior_socket: 'Interior cavity anchor for liquid FX or hidden loot drops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'bilge_iron', 'gilded_rum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.12,
      step: 0.02
    },
    hasTavernTopper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tapOpen: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Aged Oak Tavern Barrel',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.90, hasTavernTopper: true, tapOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bilge Keg',
      values: { colorway: 'bilge_iron', accentColor: '', barrelHeight: 0.74, hasTavernTopper: false, tapOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Captain Rum Cask',
      values: { colorway: 'gilded_rum', accentColor: '', barrelHeight: 1.08, hasTavernTopper: true, tapOpen: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Cellar Cask',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', barrelHeight: 0.94, hasTavernTopper: true, tapOpen: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Rum Cask',
      values: { colorway: 'gilded_rum', accentColor: '#00E5FF', barrelHeight: 1.02, hasTavernTopper: false, tapOpen: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_tavern_stool',
    'brass_ship_lantern',
    'wooden_dungeon_crate',
    'pirate_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'bilge_iron', 'gilded_rum'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.12, 0.90);
  const hasTavernTopper = options.hasTavernTopper !== undefined ? Boolean(options.hasTavernTopper) : true;
  const tapOpen = clamp(options.tapOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasTavernTopper, tapOpen, nightMode, scale: scaleVal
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
    aged_oak:   { wood: '#8F5B34', woodDark: '#5E391E', iron: '#3A414A', brass: '#D4A24C', wax: '#B8333A', rope: '#C8A97E', glow: '#FF9E2C' },
    bilge_iron: { wood: '#6A4C36', woodDark: '#432F22', iron: '#2E343D', brass: '#9CA6B2', wax: '#9E3A40', rope: '#A69378', glow: '#FFB84D' },
    gilded_rum: { wood: '#7A4324', woodDark: '#4D2814', iron: '#44352A', brass: '#E8B84B', wax: '#C93B4B', rope: '#D8BD92', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelH = barrelHeight * S;
  const rHead = 0.255 * S;
  const rBelly = 0.325 * S;
  const staveThick = 0.016 * S;
  const chimeH = 0.044 * S;
  const rInnerHead = rHead - 0.028 * S;
  const topHeadY = barrelH - chimeH;
  const tapY = barrelH * 0.25;
  const tapZ = rHead + (rBelly - rHead) * Math.sin((tapY / barrelH) * Math.PI) + staveThick;
  const L = strictLayout({
    S, barrelH, rHead, rBelly, staveThick, chimeH, rInnerHead, topHeadY, tapY, tapZ,
    hasTavernTopper
  });

  const evalBarrelR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.barrelH));
    return L.rHead + (L.rBelly - L.rHead) * Math.sin(t * Math.PI);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_barrel_cork', 'secondary_trim', {
    color: '#B6895B', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matWax = makeMat('mat_barrel_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.34, metalness: 0.04
  });
  const matRope = makeMat('mat_barrel_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matEmissive = makeMat('mat_barrel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRum = makeMat('mat_rum_liquid', 'primary_surface', {
    color: '#8C3B10', roughness: 0.12, metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_wax) matByName.mat_barrel_wax.color.set(p.wax);
    if (matByName.mat_barrel_rope) matByName.mat_barrel_rope.color.set(p.rope);
    if (matByName.mat_barrel_glow) {
      matByName.mat_barrel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrel_glow, gHex, 1.65);
    }
  });

  // 1. Primary Watertight Barrel Core with Recessed Top & Bottom Chimes
  const corePts = [[0, 0.014 * S], [L.rInnerHead, 0.014 * S], [L.rInnerHead, 0], [L.rHead - 0.008 * S, 0]];
  const profileSteps = 10;
  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    const y = t * L.barrelH;
    corePts.push([evalBarrelR(y), y]);
  }
  corePts.push([L.rInnerHead, L.barrelH], [L.rInnerHead, L.topHeadY], [0, L.topHeadY]);
  const coreGeo = makeLatheProfile(corePts, lodSeg(24, 16), null, 38);
  const coreMesh = markNamedPart(makeMesh('barrel_core', coreGeo, matWoodDark));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Sculpted Curved Oak Staves Around Belly (Chunky Stylized Silhouette)
  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const stavePts = [];
    const staveRadii = [];
    for (let j = 0; j <= 6; j++) {
      const t = j / 6;
      const y = 0.004 * S + t * (L.barrelH - 0.008 * S);
      const rSurf = evalBarrelR(y) + L.staveThick * 0.42;
      stavePts.push([cosA * rSurf, y, sinA * rSurf]);
      const chordHalf = (rSurf * Math.PI / staveCount) * 0.86;
      staveRadii.push(chordHalf);
    }
    const staveGeo = makeTaperedTube(stavePts, staveRadii, lodSeg(7, 5), 6, {
      profile: 'rect',
      aspect: 0.24,
      normalHint: [cosA, 0, sinA],
      capEnds: true
    });
    const staveMat = i % 3 === 0 ? matWoodDark : matWood;
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, staveMat);
    staveMesh.rotation.y = (rand() - 0.5) * 0.012;
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // 3. Top Recessed Head Planks + Cork Bung + Wax Seal (Top-Down Hero Polish)
  const plankCount = 5;
  const plankSpan = L.rInnerHead * 1.92;
  const plankD = plankSpan / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const zOff = -plankSpan * 0.5 + (p + 0.5) * plankD;
    const halfChord = Math.sqrt(Math.max(0.001, L.rInnerHead * L.rInnerHead - zOff * zOff)) * 1.94;
    const plankH = 0.016 * S;
    const plankGeo = makeRoundedBox(halfChord, plankH, plankD * 0.92, 0.004 * S, 1, 2.4);
    const plank = makeMesh(`barrel_top_plank_${p + 1}`, plankGeo, p % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(0, L.topHeadY + plankH * 0.35 + (rand() - 0.5) * 0.003 * S, zOff);
    animGroup.add(plank);
    plankGeo.dispose();
  }

  const rBung = 0.042 * S;
  const bungGeo = makeLatheProfile([
    [0, 0], [rBung * 0.86, 0], [rBung, 0.036 * S], [rBung * 0.92, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(14, 10), null, 35);
  const bungMesh = markNamedPart(makeMesh('barrel_top_bung', bungGeo, matCork));
  bungMesh.position.set(0.015 * S, L.topHeadY + 0.004 * S, 0.02 * S);
  bungMesh.rotation.set(0.03, 0, -0.02);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const waxGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.36, scaleZ: 1.15, seed: 19
  });
  const waxSeal = makeMesh('barrel_wax_seal', waxGeo, matWax);
  waxSeal.position.set(0.015 * S, L.topHeadY + 0.044 * S, 0.02 * S);
  animGroup.add(waxSeal);
  waxGeo.dispose();

  // 4. Forged Iron Hoops, Rear Clasp Plates & 1.5x Chunky Rivets
  const hoopFracs = [0.09, 0.33, 0.67, 0.91];
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (let hIdx = 0; hIdx < hoopFracs.length; hIdx++) {
    const f = hoopFracs[hIdx];
    const yMid = L.barrelH * f;
    const bandH = (hIdx === 0 || hIdx === hoopFracs.length - 1 ? 0.056 : 0.048) * S;
    const yBot = yMid - bandH * 0.5;
    const yTop = yMid + bandH * 0.5;
    const rBotIn = evalBarrelR(yBot) + L.staveThick * 0.65;
    const rTopIn = evalBarrelR(yTop) + L.staveThick * 0.65;
    const hoopThick = 0.015 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBotIn, yBot],
      [rBotIn + hoopThick, yBot + 0.004 * S],
      [rTopIn + hoopThick, yTop - 0.004 * S],
      [rTopIn, yTop],
      [rBotIn, yBot]
    ], lodSeg(24, 16), null, 36));
    const hoop = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rMidOut = evalBarrelR(yMid) + L.staveThick * 0.65 + hoopThick;
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, bandH + 0.008 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    const clasp = makeMesh(`barrel_hoop_clasp_${hIdx + 1}`, claspGeo, matIron);
    clasp.position.set(0, yMid, -(rMidOut + 0.002 * S));
    animGroup.add(clasp);
    claspGeo.dispose();

    const rivetCount = 6;
    for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
      const rAng = (rIdx / rivetCount) * Math.PI * 2 + Math.PI / 6;
      const rivet = makeMesh(`barrel_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * (rMidOut + 0.003 * S), yMid, Math.cos(rAng) * (rMidOut + 0.003 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 5. Side Forged Lifting Rings (+X / -X) & Rear Drain Plug (-Z)
  const rRing = 0.048 * S;
  const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.072 * S, 0.006 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(rRing, 0.010 * S, 8, 14);
  const sideY = L.barrelH * 0.50;
  const rSide = evalBarrelR(sideY) + L.staveThick * 0.72;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`barrel_handle_plate_${tag}`, ringPlateGeo, matIron);
    plate.position.set(sx * (rSide + 0.004 * S), sideY, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`barrel_handle_ring_${tag}`, ringGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (rSide + 0.022 * S), sideY - 0.032 * S, 0);
    animGroup.add(ring);
  }
  ringPlateGeo.dispose();
  ringGeo.dispose();

  const backPlugGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.028 * S], [0, 0.032 * S]
  ], 10, null, 35);
  const backPlug = makeMesh('barrel_rear_plug', backPlugGeo, matCork);
  backPlug.rotation.x = -Math.PI * 0.5;
  backPlug.position.set(0, L.barrelH * 0.50, -(rSide - 0.008 * S));
  animGroup.add(backPlug);
  backPlugGeo.dispose();

  // 6. Front Brass Rum Spigot & Articulated Tap Valve (`lever_pivot`)
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.056 * S], [0.048 * S, 0.056 * S], [0.056 * S, 0], [0.038 * S, -0.058 * S], [0, -0.072 * S], [-0.038 * S, -0.058 * S], [-0.056 * S, 0]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const escutcheon = markNamedPart(makeMesh('tap_escutcheon', escutcheonGeo, matBrass));
  escutcheon.position.set(0, L.tapY, L.tapZ - 0.004 * S);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const tapBodyGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.024 * S, 0.026 * S], [0.020 * S, 0.078 * S], [0.025 * S, 0.095 * S], [0.017 * S, 0.118 * S], [0, 0.118 * S]
  ], lodSeg(14, 10), null, 36);
  const tapBody = markNamedPart(makeMesh('tap_spigot_body', tapBodyGeo, matBrass));
  tapBody.rotation.x = Math.PI * 0.5;
  tapBody.position.set(0, L.tapY, L.tapZ - 0.008 * S);
  animGroup.add(tapBody);
  tapBodyGeo.dispose();

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.016 * S, 0.046 * S], [0, 0.048 * S]
  ], 10, null, 36);
  const spout = makeMesh('tap_spout_nozzle', spoutGeo, matBrass);
  spout.position.set(0, L.tapY - 0.044 * S, L.tapZ + 0.092 * S);
  animGroup.add(spout);
  spoutGeo.dispose();

  const tapGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const tapGem = makeMesh('tap_indicator_gem', tapGemGeo, matEmissive, false);
  tapGem.position.set(0, L.tapY + 0.038 * S, L.tapZ + 0.014 * S);
  animGroup.add(tapGem);
  tapGemGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tapY + 0.020 * S, L.tapZ + 0.056 * S], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 90] },
    defaultOpenRatio: tapOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, tapOpen * Math.PI * 0.5, 0] });

  const stemGeo = makeLatheProfile([
    [0, -0.008 * S], [0.012 * S, -0.008 * S], [0.010 * S, 0.042 * S], [0.015 * S, 0.052 * S], [0, 0.056 * S]
  ], 10, null, 35);
  const stemMesh = makeMesh('tap_lever_stem', stemGeo, matBrass);
  leverOffset.add(stemMesh);
  stemGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const handleBar = markNamedPart(makeMesh('tap_lever_handle', handleBarGeo, matWax));
  handleBar.position.set(0, 0.044 * S, 0);
  leverOffset.add(handleBar);
  handleBarGeo.dispose();

  if (tapOpen > 0.25) {
    const dropGeo = makeSmoothBlob(0.013 * S, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 0.8, scaleY: 1.45, scaleZ: 0.8, seed: 5
    });
    const rumDrop = makeMesh('tap_rum_drop', dropGeo, matRum, false);
    rumDrop.position.set(0, L.tapY - 0.052 * S, L.tapZ + 0.092 * S);
    animGroup.add(rumDrop);
    dropGeo.dispose();
  }

  // 7. Front Stenciled Rum Crest Decal (Between Middle Hoops on +Z)
  const matRumDecal = makeCanvasDecal('mat_rum_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#3B2312';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 56px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RUM', cx, cy - 22, w * 0.66);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('X X X', cx, cy + 36, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.10 });

  mountSurfaceDecal('barrel_front_rum_stencil', coreMesh, matRumDecal, [0.21 * S, 0.21 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: L.staveThick + 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Optional Tavern Topper Structure (Coiled Hemp Rope + Brass Storm Lantern + Oak Rum Tankard)
  if (hasTavernTopper) {
    const ropeGeo = wrapRibbonOnSurface(
      (y) => evalBarrelR(y) + L.staveThick * 0.85,
      L.barrelH * 0.39,
      L.barrelH * 0.45,
      { turns: 2.5, samples: 48, thickness: 0.014 * S, width: 0.016 * S, embed: 0.003 * S, profile: 'round' }
    );
    const ropeCoil = markNamedPart(makeMesh('barrel_hemp_rope', ropeGeo, matRope));
    animGroup.add(ropeCoil);
    ropeGeo.dispose();

    // Brass Storm Lantern (Seated cleanly on -X, -Z quadrant of top head)
    const lanX = -0.095 * S;
    const lanZ = -0.072 * S;
    const lanBaseY = L.topHeadY + 0.008 * S;
    const rLan = 0.068 * S;
    const lanH = 0.165 * S;

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [rLan, 0], [rLan * 0.94, 0.028 * S], [rLan * 0.78, 0.038 * S], [0, 0.038 * S]
    ], 12, null, 36);
    const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [rLan * 0.64, 0.034 * S], [rLan * 0.72, 0.088 * S], [rLan * 0.64, 0.132 * S]
    ], 12, null, 36);
    const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 0.78, scaleY: 1.55, scaleZ: 0.78, seed: 31
    });
    const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matEmissive, false));
    lanFlame.position.set(lanX, lanBaseY + 0.082 * S, lanZ);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0.128 * S], [rLan * 0.95, 0.128 * S], [rLan * 0.74, 0.155 * S], [rLan * 0.34, lanH + 0.018 * S], [0, lanH + 0.026 * S]
    ], 12, null, 36);
    const lanCap = makeMesh('lantern_cap', lanCapGeo, matIron);
    lanCap.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matBrass);
    lanRing.position.set(lanX, lanBaseY + lanH + 0.040 * S, lanZ);
    animGroup.add(lanRing);

    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const sAng = (sIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = lanX + Math.cos(sAng) * rLan * 0.76;
      const sz = lanZ + Math.sin(sAng) * rLan * 0.76;
      makeStrutBetween(`lantern_strut_${sIdx + 1}`, [sx, lanBaseY + 0.028 * S, sz], [sx, lanBaseY + 0.132 * S, sz], 0.005 * S, matIron, {
        embed: 0.006 * S, radialSeg: 6, parent: animGroup
      });
    }

    // Chunky Oak Rum Tankard (Seated cleanly on +X, +Z quadrant with sum-of-radii clearance)
    const mugX = 0.096 * S;
    const mugZ = 0.068 * S;
    const rMug = 0.052 * S;
    const mugH = 0.122 * S;

    const mugGeo = makeLatheProfile([
      [0, 0], [rMug, 0], [rMug * 0.92, mugH], [rMug * 0.76, mugH], [rMug * 0.76, mugH - 0.022 * S], [0, mugH - 0.022 * S]
    ], 14, null, 36);
    const mugMesh = markNamedPart(makeMesh('rum_tankard_body', mugGeo, matWood));
    mugMesh.position.set(mugX, lanBaseY, mugZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugRumGeo = makeLatheProfile([[0, 0], [rMug * 0.75, 0], [rMug * 0.75, 0.008 * S], [0, 0.008 * S]], 12, null, 36);
    const mugRum = makeMesh('rum_tankard_liquid', mugRumGeo, matRum, false);
    mugRum.position.set(mugX, lanBaseY + mugH - 0.024 * S, mugZ);
    animGroup.add(mugRum);
    mugRumGeo.dispose();

    for (const [mIdx, mf] of [[1, 0.24], [2, 0.76]]) {
      const my = lanBaseY + mugH * mf;
      const mr = rMug * (1.0 - 0.08 * mf);
      const mBandGeo = makeLatheProfile([
        [mr - 0.002 * S, -0.007 * S], [mr + 0.005 * S, -0.007 * S], [mr + 0.005 * S, 0.007 * S], [mr - 0.002 * S, 0.007 * S], [mr - 0.002 * S, -0.007 * S]
      ], 14, null, 36);
      const mBand = makeMesh(`rum_tankard_band_${mIdx}`, mBandGeo, matBrass);
      mBand.position.set(mugX, my, mugZ);
      animGroup.add(mBand);
      mBandGeo.dispose();
    }

    const mugHandleGeo = makeTaperedTube([
      [mugX + rMug * 0.82, lanBaseY + mugH * 0.78, mugZ],
      [mugX + rMug * 1.48, lanBaseY + mugH * 0.72, mugZ],
      [mugX + rMug * 1.48, lanBaseY + mugH * 0.28, mugZ],
      [mugX + rMug * 0.86, lanBaseY + mugH * 0.22, mugZ]
    ], 0.009 * S, 10, 6, { profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1] });
    const mugHandle = makeMesh('rum_tankard_handle', mugHandleGeo, matIron);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topHeadY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rInnerHead * 0.38, L.topHeadY + 0.008 * S, -L.rInnerHead * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.barrelH * 0.50, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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