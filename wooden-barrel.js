// Asset: wooden_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_barrel',
  name: 'Wooden Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'barrel', 'keg', 'cask', 'tavern', 'wooden', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed upper barrel cavity for stored loot, potions, or VFX',
    top_stack: 'Top center of the closed barrel lid for stacking mugs, candles, or crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'tavern_mahogany', 'ironbound_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.16,
      step: 0.02
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasSpigot: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Oak Tavern Barrel',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.94, hoopCount: 4, hasSpigot: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Ash Keg',
      values: { colorway: 'ironbound_ash', accentColor: '', barrelHeight: 0.74, hoopCount: 2, hasSpigot: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Mahogany Cask',
      values: { colorway: 'tavern_mahogany', accentColor: '', barrelHeight: 1.16, hoopCount: 6, hasSpigot: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Brew Cask',
      values: { colorway: 'ironbound_ash', accentColor: '#00E5FF', barrelHeight: 0.96, hoopCount: 4, hasSpigot: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Reinforced Storage Barrel',
      values: { colorway: 'tavern_mahogany', accentColor: '#FF9E2C', barrelHeight: 0.84, hoopCount: 6, hasSpigot: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_dungeon_crate',
    'tavern_ale_mug',
    'wall_mounted_torch',
    'wooden_barrel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'tavern_mahogany', 'ironbound_ash'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.74, 1.16, 0.94);
  const hoopCountRaw = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = hoopCountRaw <= 2 ? 2 : (hoopCountRaw >= 6 ? 6 : 4);
  const hasSpigot = options.hasSpigot !== undefined ? Boolean(options.hasSpigot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasSpigot, openAmount, nightMode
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
    aged_oak:        { wood: '#9C6B3F', woodDark: '#5C3A1E', iron: '#3A414A', brass: '#D4A24C', cork: '#C8A372', rune: '#FF9E2C', liquid: '#B86B24' },
    tavern_mahogany: { wood: '#7C4228', woodDark: '#472315', iron: '#343A42', brass: '#E2B24C', cork: '#BA9466', rune: '#FF3B6B', liquid: '#8E2938' },
    ironbound_ash:   { wood: '#7E7265', woodDark: '#484139', iron: '#2E343D', brass: '#B8C4D0', cork: '#A9967B', rune: '#00E5FF', liquid: '#227C9D' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = barrelHeight / 0.94;
  const barrelH = barrelHeight;
  const rEnd = 0.275 * S;
  const rBelly = 0.355 * S;
  const wallThick = 0.036 * S;
  const cavityFloorY = barrelH * 0.72;
  const lidThick = 0.034 * S;
  const rLid = rEnd - wallThick * 0.78;
  const lidHingeY = barrelH - 0.012 * S;
  const lidHingeZ = -(rEnd - 0.014 * S);
  const staveCount = 12;
  const L = strictLayout({
    S, barrelH, rEnd, rBelly, wallThick, cavityFloorY, lidThick, rLid, lidHingeY, lidHingeZ, staveCount
  });

  const evalCoreR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rEnd + (L.rBelly - L.rEnd) * Math.pow(Math.sin(t * Math.PI), 0.86);
  };
  const evalStaveOuterR = (u) => evalCoreR(u) + 0.016 * S;

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_barrel_cork', 'secondary_trim', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork'
  });
  const matLiquid = makeMat('mat_barrel_liquid', 'glass_clear', {
    color: pal.liquid,
    roughness: 0.14,
    metalness: 0.08,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 0.45 : 0.05,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_barrel_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_cork) matByName.mat_barrel_cork.color.set(p.cork);
    if (matByName.mat_barrel_liquid) {
      matByName.mat_barrel_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_barrel_liquid, rCol, 0.05);
      setNightEmissive(matByName.mat_barrel_liquid, rCol, 0.45);
    }
    if (matByName.mat_barrel_rune) {
      matByName.mat_barrel_rune.color.set(rCol);
      setDayEmissive(matByName.mat_barrel_rune, rCol, 0.18);
      setNightEmissive(matByName.mat_barrel_rune, rCol, 1.35);
    }
  });

  // 1. Watertight hollow-top barrel inner core (creates physical dark seams + recessed top cavity)
  const corePts = [
    [0, 0],
    [L.rEnd - 0.018 * S, 0],
    [L.rEnd - 0.004 * S, 0.010 * S]
  ];
  const coreSteps = 12;
  for (let i = 1; i <= coreSteps; i++) {
    const u = i / coreSteps;
    corePts.push([evalCoreR(u), u * L.barrelH]);
  }
  corePts.push(
    [L.rEnd - 0.008 * S, L.barrelH + 0.006 * S],
    [L.rEnd - L.wallThick + 0.006 * S, L.barrelH + 0.006 * S],
    [L.rEnd - L.wallThick, L.barrelH - 0.008 * S],
    [L.rEnd - L.wallThick, L.cavityFloorY + 0.010 * S],
    [L.rEnd - L.wallThick - 0.010 * S, L.cavityFloorY],
    [0, L.cavityFloorY]
  );
  const coreGeo = makeLatheProfile(corePts, lodSeg(24, 14), null, 38);
  const coreMesh = markNamedPart(makeMesh('barrel_body_core', coreGeo, matWoodDark));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. 12 sculpted vertical wooden staves around the belly
  const stavePtsCount = 9;
  for (let i = 0; i < L.staveCount; i++) {
    const theta = (i / L.staveCount) * Math.PI * 2 + Math.PI / L.staveCount;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const radialJitter = (rand() - 0.5) * 0.003 * S;
    const pts = [];
    const radii = [];
    for (let k = 0; k < stavePtsCount; k++) {
      const u = 0.012 + (k / (stavePtsCount - 1)) * 0.976;
      const rCore = evalCoreR(u);
      const rCenter = rCore + 0.004 * S + radialJitter;
      pts.push([sinT * rCenter, u * L.barrelH, cosT * rCenter]);
      const halfChord = (Math.PI * (rCore + 0.012 * S) / L.staveCount) * 0.87;
      radii.push(halfChord);
    }
    const staveGeo = makeTaperedTube(pts, radii, {
      tubularSeg: lodSeg(10, 6),
      radialSeg: 6,
      profile: 'rect',
      aspect: 0.24,
      squareness: 0.72,
      normalHint: [sinT, 0, cosT]
    });
    const staveMesh = makeMesh(`barrel_stave_${i + 1}`, staveGeo, matWood);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // 3. Forged iron hoops + lap joints + chunky 1.5x domed brass rivets
  const hoopFracs = hoopCount === 2
    ? [0.16, 0.84]
    : (hoopCount === 6 ? [0.10, 0.26, 0.42, 0.58, 0.74, 0.90] : [0.12, 0.34, 0.66, 0.88]);
  const hoopHalfH = 0.028 * S;
  const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
  const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, hoopHalfH * 2.08, 0.016 * S, 0.004 * S, 1, 2.8));

  for (let hIdx = 0; hIdx < hoopFracs.length; hIdx++) {
    const u = hoopFracs[hIdx];
    const yMid = u * L.barrelH;
    const rBotOut = evalStaveOuterR(Math.max(0.02, u - hoopHalfH / L.barrelH)) + 0.012 * S;
    const rMidOut = evalStaveOuterR(u) + 0.014 * S;
    const rTopOut = evalStaveOuterR(Math.min(0.98, u + hoopHalfH / L.barrelH)) + 0.012 * S;
    const rBotIn = rBotOut - 0.022 * S;
    const rTopIn = rTopOut - 0.022 * S;

    const hoopProfile = [
      [rBotIn, yMid - hoopHalfH],
      [rBotOut - 0.004 * S, yMid - hoopHalfH],
      [rBotOut, yMid - hoopHalfH + 0.005 * S],
      [rMidOut, yMid],
      [rTopOut, yMid + hoopHalfH - 0.005 * S],
      [rTopOut - 0.004 * S, yMid + hoopHalfH],
      [rTopIn, yMid + hoopHalfH],
      [rBotIn, yMid - hoopHalfH]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopProfile, lodSeg(24, 14), null, 34));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const lapAng = Math.PI * 0.78 + (hIdx % 2) * 0.32;
    const lapMesh = makeMesh(`barrel_hoop_lap_${hIdx + 1}`, lapGeo, matIron);
    lapMesh.position.set(Math.sin(lapAng) * (rMidOut + 0.002 * S), yMid, Math.cos(lapAng) * (rMidOut + 0.002 * S));
    lapMesh.rotation.y = lapAng;
    animGroup.add(lapMesh);

    const rivetCount = 6;
    for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
      const rAng = (rIdx / rivetCount) * Math.PI * 2 + (hIdx % 2) * (Math.PI / rivetCount);
      const rivet = makeMesh(`barrel_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * (rMidOut + 0.001 * S), yMid, Math.cos(rAng) * (rMidOut + 0.001 * S));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();
  lapGeo.dispose();

  // 4. Interior liquid surface + glowing arcane brew core (visible when lid opens)
  const rInner = L.rEnd - L.wallThick - 0.004 * S;
  const liqY = L.cavityFloorY + 0.022 * S;
  const liqGeo = makeLatheProfile([
    [0, L.cavityFloorY - 0.004 * S],
    [rInner, L.cavityFloorY - 0.004 * S],
    [rInner, liqY + 0.006 * S],
    [rInner - 0.022 * S, liqY],
    [0, liqY + 0.004 * S]
  ], lodSeg(18, 12), null, 36);
  const liqMesh = markNamedPart(makeMesh('barrel_interior_liquid', liqGeo, matLiquid));
  animGroup.add(liqMesh);
  liqGeo.dispose();

  const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const innerCrystal = makeMesh('barrel_interior_crystal', innerCrystalGeo, matRune, false);
  innerCrystal.position.set(0.035 * S, liqY + 0.018 * S, -0.020 * S);
  innerCrystal.rotation.set(0.4, 0.7, 0.25);
  animGroup.add(innerCrystal);
  innerCrystalGeo.dispose();

  // 5. Side & rear forged iron carrying lugs and rings (360-degree back_34 polish)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 14);
  const uHandle = 0.52;
  const rHandle = evalStaveOuterR(uHandle);

  for (const [sideTag, ang] of [['l', Math.PI * 0.5], ['r', -Math.PI * 0.5], ['back', Math.PI]]) {
    const lug = makeMesh(`barrel_lug_${sideTag}`, lugGeo, matIron);
    lug.position.set(Math.sin(ang) * (rHandle - 0.004 * S), uHandle * L.barrelH, Math.cos(ang) * (rHandle - 0.004 * S));
    lug.rotation.y = ang;
    animGroup.add(lug);

    const ring = makeMesh(`barrel_ring_${sideTag}`, ringGeo, matIron);
    ring.position.set(Math.sin(ang) * (rHandle + 0.012 * S), uHandle * L.barrelH - 0.034 * S, Math.cos(ang) * (rHandle + 0.012 * S));
    ring.rotation.y = ang;
    ring.rotation.x = 0.24;
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringGeo.dispose();

  // 6. Front stamped crest medallion + localized arcane rune gem (focal affordance + night_or_state)
  const uPlaque = 0.54;
  const rPlaqueZ = evalStaveOuterR(uPlaque);
  const rPlaque = 0.088 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [rPlaque, -0.014 * S],
    [rPlaque, 0.008 * S],
    [rPlaque - 0.008 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 18, null, 36));
  const plaqueMesh = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.rotation.x = Math.PI * 0.5;
  plaqueMesh.position.set(0, uPlaque * L.barrelH, rPlaqueZ + 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#3B2413';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE', cx, cy - 34, w * 0.62);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NO. 07', cx, cy + 44, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('barrel_crest_decal', plaqueMesh, matCrestDecal, [rPlaque * 1.66, rPlaque * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const runeGem = markNamedPart(makeMesh('barrel_rune_gem', runeGemGeo, matRune, false));
  runeGem.position.set(0, uPlaque * L.barrelH, rPlaqueZ + 0.022 * S);
  animGroup.add(runeGem);
  runeGemGeo.dispose();

  // 7. Optional Front Brass Tap Spigot & Side Oak Bung (structure toggle)
  if (hasSpigot) {
    const uTap = 0.24;
    const yTap = uTap * L.barrelH;
    const zTap = evalStaveOuterR(uTap);

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S],
      [0.048 * S, -0.016 * S],
      [0.048 * S, 0.006 * S],
      [0.036 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 14, null, 34));
    const flange = markNamedPart(makeMesh('barrel_spigot_flange', flangeGeo, matBrass));
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(0, yTap, zTap + 0.002 * S);
    animGroup.add(flange);
    flangeGeo.dispose();

    const spoutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.020 * S, 0.045 * S],
      [0.027 * S, 0.062 * S],
      [0.027 * S, 0.088 * S],
      [0.018 * S, 0.102 * S],
      [0.016 * S, 0.128 * S],
      [0, 0.128 * S]
    ], 14, null, 34));
    const spout = markNamedPart(makeMesh('barrel_spigot_body', spoutGeo, matBrass));
    spout.rotation.x = Math.PI * 0.5;
    spout.position.set(0, yTap, zTap + 0.006 * S);
    animGroup.add(spout);
    spoutGeo.dispose();

    const nozzleGeo = makeTaperedTube([
      [0, yTap + 0.002 * S, zTap + 0.118 * S],
      [0, yTap - 0.022 * S, zTap + 0.132 * S],
      [0, yTap - 0.056 * S, zTap + 0.134 * S]
    ], [0.015 * S, 0.014 * S, 0.011 * S], { tubularSeg: 8, radialSeg: 10 });
    const nozzle = makeMesh('barrel_spigot_nozzle', nozzleGeo, matBrass);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.011 * S, 0.052 * S],
      [0.016 * S, 0.060 * S],
      [0, 0.064 * S]
    ], 10, null, 34));
    const stem = makeMesh('barrel_spigot_stem', stemGeo, matBrass);
    stem.position.set(0, yTap + 0.012 * S, zTap + 0.080 * S);
    animGroup.add(stem);
    stemGeo.dispose();

    const tapBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.8));
    const tapBar = markNamedPart(makeMesh('barrel_spigot_handle', tapBarGeo, matBrass));
    tapBar.position.set(0, yTap + 0.066 * S, zTap + 0.080 * S);
    animGroup.add(tapBar);
    tapBarGeo.dispose();

    const sideBungGeo = makeLatheProfile([
      [0, -0.014 * S],
      [0.024 * S, -0.014 * S],
      [0.030 * S, 0.020 * S],
      [0.026 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 12, null, 36);
    const sideBung = makeMesh('barrel_side_bung', sideBungGeo, matCork);
    const bungAng = 0.62;
    const rBung = evalStaveOuterR(0.50);
    sideBung.position.set(Math.sin(bungAng) * (rBung - 0.004 * S), 0.50 * L.barrelH, Math.cos(bungAng) * (rBung - 0.004 * S));
    sideBung.rotation.set(Math.PI * 0.5, 0, -bungAng);
    animGroup.add(sideBung);
    sideBungGeo.dispose();
  }

  // 8. Rear lower hinge straps + front latch catch on barrel body
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.115 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const rRearTop = evalStaveOuterR(0.92);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const rStrap = makeMesh(`barrel_rear_hinge_base_${sTag}`, rearStrapGeo, matIron);
    rStrap.position.set(sx * 0.095 * S, L.barrelH - 0.068 * S, -(rRearTop + 0.002 * S));
    animGroup.add(rStrap);
  }
  rearStrapGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const frontCatch = makeMesh('barrel_front_latch_catch', catchGeo, matBrass);
  frontCatch.position.set(0, L.barrelH - 0.032 * S, evalStaveOuterR(0.96) + 0.004 * S);
  animGroup.add(frontCatch);
  catchGeo.dispose();

  // 9. Hinged Top Lid (Zeroed Rest Pose on lid_pivot, preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidDiscGeo = makeLatheProfile([
    [0, -L.lidThick * 0.55],
    [L.rLid - 0.006 * S, -L.lidThick * 0.55],
    [L.rLid, -L.lidThick * 0.25],
    [L.rLid, L.lidThick * 0.40],
    [L.rLid - 0.008 * S, L.lidThick * 0.55],
    [0, L.lidThick * 0.55]
  ], lodSeg(22, 14), null, 36);
  const lidDisc = markNamedPart(makeMesh('barrel_lid_head', lidDiscGeo, matWoodDark));
  lidDisc.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDisc);
  lidDiscGeo.dispose();

  for (const [pIdx, px, pLen] of [[1, -0.125, 0.34], [2, 0, 0.43], [3, 0.125, 0.34]]) {
    const plankGeo = makeRoundedBox(0.112 * S, 0.018 * S, pLen * S, 0.005 * S, 1, 2.6);
    const plank = makeMesh(`barrel_lid_plank_${pIdx}`, plankGeo, matWood);
    plank.position.set(px * S, L.lidThick * 0.52, lidCenterZ);
    lidOffset.add(plank);
    plankGeo.dispose();
  }

  const battenGeo = makeRoundedBox(L.rLid * 1.62, 0.022 * S, 0.064 * S, 0.006 * S, 1, 2.8);
  const batten = markNamedPart(makeMesh('barrel_lid_batten', battenGeo, matWood));
  batten.position.set(0, L.lidThick * 0.78, lidCenterZ);
  lidOffset.add(batten);
  battenGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.165 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.044 * S, 8);
  for (const [hTag, sx] of [['l', 1], ['r', -1]]) {
    const hStrap = makeMesh(`barrel_lid_hinge_strap_${hTag}`, hingeStrapGeo, matIron);
    hStrap.position.set(sx * 0.095 * S, L.lidThick * 0.72, 0.082 * S);
    lidOffset.add(hStrap);

    const knuckle = makeMesh(`barrel_lid_hinge_knuckle_${hTag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * 0.095 * S, 0.006 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();

  const topBungGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.022 * S],
    [0.026 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12, null, 36);
  const topBung = makeMesh('barrel_lid_bung', topBungGeo, matCork);
  topBung.position.set(0.098 * S, L.lidThick * 0.62, lidCenterZ + 0.072 * S);
  lidOffset.add(topBung);
  topBungGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 8, 14);
  const pullRing = markNamedPart(makeMesh('barrel_lid_pull_ring', pullRingGeo, matBrass));
  pullRing.rotation.x = Math.PI * 0.36;
  pullRing.position.set(0, L.lidThick * 0.94, lidCenterZ + L.rLid * 0.72);
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.068 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const lidHasp = makeMesh('barrel_lid_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, -0.012 * S, lidCenterZ + L.rEnd + 0.008 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.022 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_barrel',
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