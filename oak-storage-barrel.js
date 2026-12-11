// Asset: oak_storage_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Coopered oak storage barrel with hollow cavity, forged hoops, hinged lid, optional brass spigot, and guild crest decal.
export const meta = {
  id: 'oak_storage_barrel',
  name: 'Oak Storage Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'barrel', 'oak', 'storage', 'cask', 'tavern', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel cavity for loot drops, ingredients, or status VFX',
    top_stack: 'Top center of lid for stacking mugs, lanterns, crates, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'dark_cellar', 'gilded_reserve']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTapSpigot: {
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
      label: 'Aged Oak Cask',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.96, hoopCount: 4, hasTapSpigot: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Sealed Keg',
      values: { colorway: 'dark_cellar', accentColor: '', barrelHeight: 0.74, hoopCount: 2, hasTapSpigot: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vintage Tun',
      values: { colorway: 'gilded_reserve', accentColor: '', barrelHeight: 1.22, hoopCount: 6, hasTapSpigot: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Runed Alchemist Cask',
      values: { colorway: 'dark_cellar', accentColor: '#00E5FF', barrelHeight: 1.00, hoopCount: 4, hasTapSpigot: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Provision Barrel',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', barrelHeight: 1.12, hoopCount: 3, hasTapSpigot: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_dungeon_crate',
    'tavern_ale_mug',
    'hanging_cellar_lantern',
    'stacked_oak_keg_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'dark_cellar', 'gilded_reserve'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.24, 0.96);
  const hoopCount = clampInt(options.hoopCount, 2, 6, 4);
  const hasTapSpigot = options.hasTapSpigot !== undefined ? Boolean(options.hasTapSpigot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasTapSpigot, openAmount, nightMode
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
    aged_oak:       { wood: '#9C6B3F', woodAlt: '#8B5B32', woodDark: '#5A3A20', iron: '#3A414A', brass: '#D4A24C', cork: '#C8A372', brew: '#B86A1E', rune: '#FF9E2C' },
    dark_cellar:    { wood: '#6B492D', woodAlt: '#5C3D24', woodDark: '#3E2817', iron: '#2F3540', brass: '#A98A54', cork: '#A6875E', brew: '#2A7B88', rune: '#00E5FF' },
    gilded_reserve: { wood: '#7E4728', woodAlt: '#6E3B1E', woodDark: '#482412', iron: '#443832', brass: '#E6B84C', cork: '#D2B07E', brew: '#9A2E3A', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = barrelHeight / 0.96;
  const hBody = barrelHeight;
  const rBase = 0.255 * S;
  const rBelly = 0.345 * S;
  const rTop = 0.262 * S;
  const wallThick = 0.036 * S;
  const staveProtrude = 0.011 * S;
  const hoopThick = 0.014 * S;
  const rTopOuter = rTop + staveProtrude;
  const rInnerTop = rTop - wallThick;
  const floorY = 0.055 * S;
  const interiorY = hBody * 0.72;
  const lidThick = 0.036 * S;
  const lidPlugDepth = 0.022 * S;
  const battenH = 0.024 * S;
  const lidHingeY = hBody;
  const spigotY = hBody * 0.26;
  const plaqueY = hBody * 0.62;
  const rPlaque = 0.082 * S;

  const L = strictLayout({
    S, hBody, rBase, rBelly, rTop, wallThick, staveProtrude, hoopThick,
    rTopOuter, rInnerTop, floorY, interiorY, lidThick, lidPlugDepth,
    battenH, lidHingeY, spigotY, plaqueY, rPlaque, hoopCount
  });

  const evalBarrelR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.hBody));
    const endR = L.rBase + (L.rTop - L.rBase) * t;
    const bulge = Math.sin(t * Math.PI);
    return endR + (L.rBelly - (L.rBase + L.rTop) * 0.5) * Math.pow(bulge, 0.85);
  };

  const woodRough = Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.76);
  const matWood = makeMat('mat_barrel_wood', 'wood_natural', { color: pal.wood, roughness: woodRough, metalness: 0.03 });
  const matWoodAlt = makeMat('mat_barrel_wood_alt', 'wood_natural', { color: pal.woodAlt, roughness: woodRough - 0.03, metalness: 0.03 });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.84, metalness: 0.02 });
  const matCork = makeMat('mat_barrel_cork', 'secondary_trim', { color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork' });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matBrew = makeMat('mat_barrel_brew', 'primary_surface', {
    color: pal.brew, roughness: 0.12, metalness: 0.08,
    emissive: runeHex, emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: pal.brew, dayEmissiveIntensity: 0.0,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_barrel_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_alt) matByName.mat_barrel_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_cork) matByName.mat_barrel_cork.color.set(p.cork);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_brew) {
      matByName.mat_barrel_brew.color.set(p.brew);
      setDayEmissive(matByName.mat_barrel_brew, p.brew, 0.0);
      setNightEmissive(matByName.mat_barrel_brew, rCol, 0.32);
    }
    if (matByName.mat_barrel_rune) {
      matByName.mat_barrel_rune.color.set(rCol);
      setDayEmissive(matByName.mat_barrel_rune, rCol, 0.18);
      setNightEmissive(matByName.mat_barrel_rune, rCol, 1.35);
    }
  });

  // 1. Hollow coopered barrel core (watertight open-top vessel)
  const corePts = [[0, 0], [L.rBase - 0.008 * S, 0]];
  const bodySteps = 10;
  for (let i = 0; i <= bodySteps; i++) {
    const y = (i / bodySteps) * L.hBody;
    corePts.push([evalBarrelR(y), y]);
  }
  corePts.push([L.rTop - 0.008 * S, L.hBody]);
  corePts.push([L.rInnerTop, L.hBody - 0.006 * S]);
  for (let i = bodySteps - 1; i >= 1; i--) {
    const y = L.floorY + (i / bodySteps) * (L.hBody - L.floorY - 0.012 * S);
    corePts.push([Math.max(0.06 * S, evalBarrelR(y) - L.wallThick), y]);
  }
  corePts.push([Math.max(0.06 * S, L.rBase - L.wallThick), L.floorY]);
  corePts.push([0, L.floorY]);

  const coreGeo = makeLatheProfile(corePts, lodSeg(24, 16), null, 38);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', coreGeo, matWoodDark));
  animGroup.add(bodyMesh);
  coreGeo.dispose();

  // 2. Sculpted individual oak staves (protruding cleanly proud of dark core seams)
  const staveCount = 12;
  const stavePts = [];
  const staveRadii = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const y = 0.014 * S + t * (L.hBody - 0.028 * S);
    const r = evalBarrelR(y) + L.staveProtrude * 0.35;
    stavePts.push([0, y, r]);
    staveRadii.push(0.044 * S + 0.014 * S * Math.sin(t * Math.PI));
  }
  const staveGeo = makeTaperedTube(stavePts, staveRadii, lodSeg(10, 8), 6, {
    profile: 'd_trim',
    aspect: 0.34,
    normalHint: [0, 0, 1],
    capEnds: true
  });
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const staveMat = i % 2 === 0 ? matWood : matWoodAlt;
    const stave = makeMesh(`barrel_stave_${i + 1}`, staveGeo, staveMat);
    stave.rotation.y = ang;
    stave.rotation.z = (rand() - 0.5) * 0.016;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // 3. Bottom chime protection ring
  const chimeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase - 0.004 * S, 0.002 * S],
    [L.rBase + L.staveProtrude + 0.006 * S, 0.002 * S],
    [evalBarrelR(0.042 * S) + L.staveProtrude + 0.008 * S, 0.042 * S],
    [evalBarrelR(0.042 * S) - 0.002 * S, 0.042 * S],
    [L.rBase - 0.004 * S, 0.002 * S]
  ], lodSeg(24, 16), null, 30));
  const chimeMesh = markNamedPart(makeMesh('barrel_bottom_chime', chimeGeo, matIron));
  animGroup.add(chimeMesh);
  chimeGeo.dispose();

  // 4. Forged iron hoops + rear lap joints + chunky 1.5x domed rivets
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const lapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));

  for (let h = 0; h < L.hoopCount; h++) {
    const frac = L.hoopCount === 2
      ? (h === 0 ? 0.16 : 0.84)
      : 0.13 + (h / (L.hoopCount - 1)) * 0.74;
    const yMid = L.hBody * frac;
    const bandHalfH = 0.024 * S;
    const y0 = yMid - bandHalfH;
    const y1 = yMid + bandHalfH;
    const r0 = evalBarrelR(y0) + L.staveProtrude + 0.005 * S;
    const r1 = evalBarrelR(y1) + L.staveProtrude + 0.005 * S;
    const rIn0 = evalBarrelR(y0) - 0.002 * S;
    const rIn1 = evalBarrelR(y1) - 0.002 * S;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn0, y0],
      [r0 + L.hoopThick * 0.75, y0],
      [r0 + L.hoopThick, y0 + 0.005 * S],
      [r1 + L.hoopThick, y1 - 0.005 * S],
      [r1 + L.hoopThick * 0.75, y1],
      [rIn1, y1],
      [rIn0, y0]
    ], lodSeg(24, 16), null, 30));
    const hoopMat = (h === 0 || h === L.hoopCount - 1) && colorway === 'gilded_reserve' ? matBrass : matIron;
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${h + 1}`, hoopGeo, hoopMat));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMidOuter = evalBarrelR(yMid) + L.staveProtrude + L.hoopThick + 0.005 * S;
    const lapPlate = makeMesh(`barrel_hoop_lap_${h + 1}`, lapGeo, hoopMat);
    lapPlate.position.set(0, yMid, -(rMidOuter - 0.004 * S));
    animGroup.add(lapPlate);

    const rivetAngles = [0.42, -0.42, Math.PI * 0.5, -Math.PI * 0.5, Math.PI - 0.14, Math.PI + 0.14];
    for (const [rIdx, rAng] of rivetAngles.entries()) {
      const rv = makeMesh(`barrel_rivet_${h + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(rAng) * (rMidOuter + 0.002 * S), yMid, Math.cos(rAng) * (rMidOuter + 0.002 * S));
      animGroup.add(rv);
    }
  }
  lapGeo.dispose();

  // 5. Front guild medallion plaque + crisp circular canvas decal
  const plaqueZ = evalBarrelR(L.plaqueY) + L.staveProtrude + 0.006 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlaque, 0], [L.rPlaque, 0.014 * S], [L.rPlaque - 0.008 * S, 0.020 * S], [0, 0.020 * S]
  ], 18, null, 32));
  const plaqueMesh = markNamedPart(makeMesh('barrel_front_plaque', plaqueGeo, matWoodAlt));
  plaqueMesh.rotation.x = Math.PI * 0.5;
  plaqueMesh.position.set(0, L.plaqueY, plaqueZ - 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_barrel_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2514';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8C678';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OAK', cx, cy - 22, w * 0.56);
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('RESERVE', cx, cy + 28, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('barrel_crest_decal', plaqueMesh, matCrestDecal, [L.rPlaque * 1.72, L.rPlaque * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Interior liquid surface + wooden cellar dipper ladle (visible when lid opens)
  const rBrew = Math.max(0.08 * S, evalBarrelR(L.interiorY) - L.wallThick - 0.008 * S);
  const brewGeo = makeLatheProfile([
    [0, 0], [rBrew, 0], [rBrew, 0.018 * S], [rBrew * 0.92, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(20, 14), null, 35);
  const brewMesh = markNamedPart(makeMesh('barrel_interior_brew', brewGeo, matBrew, false));
  brewMesh.position.set(0, L.interiorY, 0);
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const ladleGeo = makeTaperedTube(
    [[-0.08 * S, 0.006 * S, -0.02 * S], [0.02 * S, 0.018 * S, 0.01 * S], [0.11 * S, 0.036 * S, 0.04 * S]],
    [0.034 * S, 0.012 * S, 0.010 * S],
    8, 8, { capEnds: true }
  );
  const ladleMesh = makeMesh('barrel_interior_ladle', ladleGeo, matWood);
  ladleMesh.position.set(0, L.interiorY + 0.016 * S, 0);
  animGroup.add(ladleMesh);
  ladleGeo.dispose();

  // 7. Hinged coopered lid (lid_pivot at upper-rear rim, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rTopOuter], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, -L.lidPlugDepth],
    [L.rInnerTop - 0.010 * S, -L.lidPlugDepth],
    [L.rInnerTop - 0.006 * S, 0],
    [L.rTopOuter + 0.006 * S, 0],
    [L.rTopOuter + 0.006 * S, L.lidThick * 0.72],
    [L.rTopOuter - 0.008 * S, L.lidThick],
    [0, L.lidThick]
  ], lodSeg(24, 16), null, 34);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, L.rTopOuter);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTopOuter * 1.42, L.battenH, 0.056 * S, 0.007 * S, 1, 2.8));
  for (const [bIdx, bz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const batten = makeMesh(`barrel_lid_batten_${bIdx}`, battenGeo, matWoodAlt);
    batten.position.set(0, L.lidThick + L.battenH * 0.42, L.rTopOuter + bz);
    lidOffset.add(batten);

    for (const sx of [-1, 1]) {
      const lrv = makeMesh(`barrel_lid_rivet_${bIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      lrv.position.set(sx * L.rTopOuter * 0.54, L.lidThick + L.battenH * 0.88, L.rTopOuter + bz);
      lidOffset.add(lrv);
    }
  }
  battenGeo.dispose();

  // Asymmetric cork bung plug on lid top
  const bungGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.030 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]
  ], 12, null, 32);
  const bungMesh = markNamedPart(makeMesh('barrel_bung_cork', bungGeo, matCork));
  bungMesh.position.set(0.088 * S, L.lidThick - 0.004 * S, L.rTopOuter - 0.012 * S);
  bungMesh.rotation.set(0.04, 0, -0.05);
  lidOffset.add(bungMesh);
  bungGeo.dispose();

  // Rear forged strap hinges + hinge pin bridging lid and barrel rim
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.014 * S, 0.115 * S, 0.004 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const strap = makeMesh(`barrel_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidThick + 0.004 * S, 0.052 * S);
    lidOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.24 * S, 8);
  const hingePin = markNamedPart(makeMesh('barrel_hinge_pin', hingePinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY + 0.004 * S, -(L.rTopOuter + 0.008 * S));
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Front lid clasp + lift ring + glowing rune/wax seal affordance
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.030 * S], [0.036 * S, 0.030 * S], [0.028 * S, -0.042 * S], [0, -0.058 * S], [-0.028 * S, -0.042 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('barrel_lid_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidThick * 0.35, L.rTopOuter * 2 + 0.004 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const liftRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14);
  const liftRing = makeMesh('barrel_lid_lift_ring', liftRingGeo, matIron);
  liftRing.position.set(0, L.lidThick + 0.016 * S, L.rTopOuter * 1.82);
  liftRing.rotation.x = Math.PI * 0.35;
  lidOffset.add(liftRing);
  liftRingGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const sealGem = markNamedPart(makeMesh('barrel_rune_seal', sealGeo, matRune, false));
  sealGem.position.set(0, L.lidThick * 0.25, L.rTopOuter * 2 + 0.020 * S);
  lidOffset.add(sealGem);
  sealGeo.dispose();

  // 8. Optional front brass spigot tap + articulated valve handle + side carrying rings
  if (hasTapSpigot) {
    const tapZ = evalBarrelR(L.spigotY) + L.staveProtrude;
    const escGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.044 * S, 0.016 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 14, null, 30));
    const escMesh = markNamedPart(makeMesh('barrel_spigot_plate', escGeo, matBrass));
    escMesh.rotation.x = Math.PI * 0.5;
    escMesh.position.set(0, L.spigotY, tapZ - 0.010 * S);
    animGroup.add(escMesh);
    escGeo.dispose();

    const pipeLen = 0.105 * S;
    const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.019 * S, pipeLen * 0.68], [0.024 * S, pipeLen * 0.78], [0.018 * S, pipeLen], [0, pipeLen]
    ], 12, null, 30));
    const pipeMesh = markNamedPart(makeMesh('barrel_spigot_pipe', pipeGeo, matBrass));
    pipeMesh.rotation.x = Math.PI * 0.5;
    pipeMesh.position.set(0, L.spigotY, tapZ + 0.004 * S);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const nozzleGeo = makeTaperedTube(
      [[0, 0.006 * S, 0], [0, -0.026 * S, 0.012 * S], [0, -0.056 * S, 0.016 * S]],
      [0.016 * S, 0.014 * S, 0.011 * S],
      8, 10, { capEnds: true }
    );
    const nozzleMesh = makeMesh('barrel_spigot_nozzle', nozzleGeo, matBrass);
    nozzleMesh.position.set(0, L.spigotY, tapZ + pipeLen - 0.006 * S);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const spigotPivot = markNamedPart(mountPivotAtLocal('spigot_handle_pivot', animGroup, [0, L.spigotY + 0.022 * S, tapZ + pipeLen * 0.72], {
      role: 'valve_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-90, 0] }
    }));
    const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.044 * S, 0.028 * S], [0.044 * S, 0.028 * S], [0.032 * S, 0.006 * S], [0.012 * S, 0.006 * S],
       [0.010 * S, -0.018 * S], [-0.010 * S, -0.018 * S], [-0.012 * S, 0.006 * S], [-0.032 * S, 0.006 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const keyMesh = makeMesh('barrel_spigot_key', keyGeo, matBrass);
    keyMesh.position.set(0, 0.014 * S, 0);
    spigotPivot.add(keyMesh);
    keyGeo.dispose();

    const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.052 * S, 0.006 * S, 1, 2.8));
    const sideRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
    const sideY = L.hBody * 0.50;
    const sideR = evalBarrelR(sideY) + L.staveProtrude;
    for (const sx of [-1, 1]) {
      const bracket = makeMesh(`barrel_side_bracket_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matIron);
      bracket.position.set(sx * (sideR + 0.004 * S), sideY, 0);
      animGroup.add(bracket);

      const ring = makeMesh(`barrel_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matIron);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (sideR + 0.018 * S), sideY - 0.026 * S, 0);
      animGroup.add(ring);
    }
    handleBracketGeo.dispose();
    sideRingGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Hardware sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.interiorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.battenH, L.rTopOuter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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