// Asset: oak_keg | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lever_pivot brass spigot)
// Silhouette: Coopered oak ale keg, 4 iron hoops, front brass tap, crest medallion, optional tankard set

export const meta = {
  id: 'oak_keg',
  name: 'Oak Keg',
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
  affordances: ['placeable_floor', 'interactive_tap', 'tavern_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'keg', 'barrel', 'oak', 'ale', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed top head of the oak keg for stacking candles, mugs, or small crates',
    interior_socket: 'Interior cavity center for liquid VFX or hidden loot pickups',
    slot_1: 'Front pour station beneath the brass spigot nozzle for tankards or catch basins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tavern_oak',
      options: ['tavern_oak', 'aged_cellar', 'royal_mead']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    hasTankardSet: {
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
      label: 'Tavern Oak Keg',
      values: { colorway: 'tavern_oak', accentColor: '', kegHeight: 0.88, hasTankardSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Cellar Cask',
      values: { colorway: 'aged_cellar', accentColor: '', kegHeight: 0.72, hasTankardSet: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Mead Keg',
      values: { colorway: 'royal_mead', accentColor: '', kegHeight: 1.06, hasTankardSet: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pouring Keg',
      values: { colorway: 'aged_cellar', accentColor: '#FF9E2C', kegHeight: 0.90, hasTankardSet: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Mead Barrel',
      values: { colorway: 'royal_mead', accentColor: '#00E5FF', kegHeight: 0.98, hasTankardSet: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pewter_ale_tankard',
    'wooden_tavern_stool',
    'ironbound_supply_crate',
    'hanging_tavern_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tavern_oak', 'aged_cellar', 'royal_mead'], 'tavern_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegHeight = clamp(options.kegHeight, 0.72, 1.08, 0.88);
  const hasTankardSet = options.hasTankardSet !== undefined ? Boolean(options.hasTankardSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegHeight, hasTankardSet, openAmount, nightMode, scale: scaleVal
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
    tavern_oak:  { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cork: '#C49A6C', ale: '#FF9E2C', foam: '#FFF6E5', leather: '#5A3A22', gem: '#FF9E2C', wax: '#C93B4B' },
    aged_cellar: { wood: '#6A4B34', woodDark: '#4A3323', iron: '#2E343D', brass: '#B88A44', cork: '#A9845B', ale: '#E87A24', foam: '#F5E9D3', leather: '#472E1C', gem: '#00E5FF', wax: '#9E3240' },
    royal_mead:  { wood: '#B57C44', woodDark: '#7D4A24', iron: '#525964', brass: '#E6B84C', cork: '#D2AA77', ale: '#FFB830', foam: '#FFF8EA', leather: '#6B3E26', gem: '#FF3B6B', wax: '#D43F5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.tavern_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const kegH = kegHeight * S;
  const rEnd = 0.235 * S;
  const rBelly = 0.298 * S;
  const hoopThick = 0.011 * S;
  const topHeadY = kegH - 0.036 * S;
  const tapU = 0.29;
  const tapY = kegH * tapU;
  const rTap = rEnd + (rBelly - rEnd) * Math.sin(tapU * Math.PI);
  const zSpoutEnd = rTap + 0.128 * S;
  const zNozzle = zSpoutEnd - 0.020 * S;
  const zValve = zSpoutEnd - 0.048 * S;
  const trayH = 0.042 * S;
  const rMug = 0.064 * S;
  const mugH = 0.148 * S;
  const rPlaque = 0.098 * S;
  const plaqueY = kegH * 0.54;
  const rAtPlaque = rEnd + (rBelly - rEnd) * Math.sin(0.54 * Math.PI);

  const L = strictLayout({
    S, kegH, rEnd, rBelly, hoopThick, topHeadY,
    tapU, tapY, rTap, zSpoutEnd, zNozzle, zValve,
    trayH, rMug, mugH, rPlaque, plaqueY, rAtPlaque,
    hasTankardSet
  });

  const evalKegR = (u) => L.rEnd + (L.rBelly - L.rEnd) * Math.sin(Math.max(0, Math.min(1, u)) * Math.PI);

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_keg_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_keg_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matLeather = makeMat('mat_keg_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matWax = makeMat('mat_keg_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.42, metalness: 0.04
  });
  const matFoam = makeMat('mat_keg_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.86, metalness: 0.0
  });
  const matAle = makeMat('mat_keg_ale', 'glass_clear', {
    color: pal.ale, roughness: 0.14, metalness: 0.12,
    emissive: pal.ale, emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: pal.ale, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.ale, nightEmissiveIntensity: 0.65
  });
  const matGem = makeMat('mat_keg_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_keg_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#4B2E16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    for (let i = -2; i <= 2; i++) {
      ctx2d.beginPath();
      ctx2d.ellipse(cx + i * 14, cy - 30 + Math.abs(i) * 5, 7, 15, i * 0.22, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OAK ALE', cx, cy + 16, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('EST. 1482', cx, cy + 52, w * 0.54);
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.38, metalness: 0.18,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tavern_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_wood_dark) matByName.mat_keg_wood_dark.color.set(p.woodDark);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_keg_leather) matByName.mat_keg_leather.color.set(p.leather);
    if (matByName.mat_keg_wax) matByName.mat_keg_wax.color.set(p.wax);
    if (matByName.mat_keg_foam) matByName.mat_keg_foam.color.set(p.foam);
    if (matByName.mat_keg_ale) {
      matByName.mat_keg_ale.color.set(p.ale);
      setDayEmissive(matByName.mat_keg_ale, p.ale, 0.08);
      setNightEmissive(matByName.mat_keg_ale, p.ale, 0.65);
    }
    if (matByName.mat_keg_gem) {
      matByName.mat_keg_gem.color.set(gHex);
      setDayEmissive(matByName.mat_keg_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_keg_gem, gHex, 1.35);
    }
    if (matByName.mat_keg_crest_decal) {
      setDayEmissive(matByName.mat_keg_crest_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_keg_crest_decal, gHex, 0.28);
    }
  });

  // 1. Primary Oak Keg Barrel Body (Watertight Recessed-Head Lathe)
  const kegPairs = [
    [0, 0.022 * S],
    [L.rEnd - 0.030 * S, 0.022 * S],
    [L.rEnd - 0.024 * S, 0],
    [L.rEnd, 0]
  ];
  const bodySteps = 12;
  for (let i = 1; i < bodySteps; i++) {
    const u = i / bodySteps;
    kegPairs.push([evalKegR(u), u * L.kegH]);
  }
  kegPairs.push(
    [L.rEnd, L.kegH],
    [L.rEnd - 0.024 * S, L.kegH],
    [L.rEnd - 0.030 * S, L.topHeadY],
    [0, L.topHeadY]
  );
  const kegBodyGeo = makeLatheProfile(kegPairs, lodSeg(28, 18), null, 38);
  const kegBody = markNamedPart(makeMesh('keg_body', kegBodyGeo, matWood));
  animGroup.add(kegBody);
  kegBodyGeo.dispose();

  // 2. Sculpted Vertical Coopered Stave Ribs (12 staves around barrel)
  const staveCount = 12;
  const stavePts = [];
  for (let i = 0; i <= 8; i++) {
    const u = 0.02 + (i / 8) * 0.96;
    stavePts.push([0, u * L.kegH, evalKegR(u) + 0.002 * S]);
  }
  const staveGeo = makeTaperedTube(stavePts, 0.014 * S, 8, 6, {
    profile: 'd_trim', aspect: 0.45, normalHint: [0, 0, 1], capEnds: true
  });
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + (Math.PI / staveCount);
    const staveMat = i % 3 === 0 ? matWoodDark : matWood;
    const stave = makeMesh(`keg_stave_${i + 1}`, staveGeo, staveMat);
    stave.rotation.y = ang + (rand() - 0.5) * 0.015;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // 3. Forged Iron Barrel Hoops (4) + 1.5x Brass Rivets + Rear Seam Clasps
  const hoopUs = [0.10, 0.30, 0.70, 0.90];
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.8));

  for (let hIdx = 0; hIdx < hoopUs.length; hIdx++) {
    const hu = hoopUs[hIdx];
    const hoopHalfH = (hIdx === 0 || hIdx === 3 ? 0.028 : 0.024) * S;
    const yBot = hu * L.kegH - hoopHalfH;
    const yTop = hu * L.kegH + hoopHalfH;
    const rBot = evalKegR(Math.max(0.02, hu - hoopHalfH / L.kegH));
    const rTop = evalKegR(Math.min(0.98, hu + hoopHalfH / L.kegH));
    const rInBot = rBot - 0.009 * S;
    const rInTop = rTop - 0.009 * S;
    const rOutBot = rBot + L.hoopThick;
    const rOutTop = rTop + L.hoopThick;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rInBot, yBot],
      [rOutBot - 0.003 * S, yBot],
      [rOutBot, yBot + 0.004 * S],
      [rOutTop, yTop - 0.004 * S],
      [rOutTop - 0.003 * S, yTop],
      [rInTop, yTop],
      [rInBot, yBot]
    ], lodSeg(28, 18), null, 35));
    const hoop = markNamedPart(makeMesh(`keg_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rMid = (rOutBot + rOutTop) * 0.5;
    const yMid = hu * L.kegH;
    for (let rIdx = 0; rIdx < 8; rIdx++) {
      const rAng = (rIdx / 8) * Math.PI * 2 + Math.PI / 8;
      const riv = makeMesh(`keg_hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(rAng) * (rMid - 0.002 * S), yMid, Math.cos(rAng) * (rMid - 0.002 * S));
      animGroup.add(riv);
    }

    const clasp = makeMesh(`keg_hoop_${hIdx + 1}_rear_clasp`, claspGeo, matIron);
    clasp.position.set(0, yMid, -(rMid + 0.003 * S));
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  // 4. Top Recessed Head Detail: Cross Battens + Asymmetric Cork Bung & Wax Seal
  const battenGeo = makeRoundedBox(L.rEnd * 1.62, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.6);
  for (const [bIdx, bz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
    const batten = makeMesh(`keg_top_batten_${bIdx}`, battenGeo, matWoodDark);
    batten.position.set(0, L.topHeadY + 0.004 * S, bz);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const bungX = 0.082 * S;
  const bungZ = -0.042 * S;
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.022 * S, 0],
    [0.046 * S, 0],
    [0.046 * S, 0.010 * S],
    [0.036 * S, 0.018 * S],
    [0.024 * S, 0.018 * S],
    [0.022 * S, 0]
  ], 16, null, 35));
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', bungCollarGeo, matBrass));
  bungCollar.position.set(bungX, L.topHeadY - 0.004 * S, bungZ);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.027 * S, 0.036 * S],
    [0.023 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 14, null, 35);
  const corkPlug = markNamedPart(makeMesh('keg_bung_cork', corkGeo, matCork));
  corkPlug.position.set(bungX, L.topHeadY, bungZ);
  animGroup.add(corkPlug);
  corkGeo.dispose();

  const waxSealGeo = makeSmoothBlob(0.026 * S, {
    wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.5, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0, seed: 19
  });
  const waxSeal = makeMesh('keg_wax_seal', waxSealGeo, matWax);
  waxSeal.position.set(bungX - 0.024 * S, L.topHeadY + 0.014 * S, bungZ + 0.026 * S);
  animGroup.add(waxSeal);
  waxSealGeo.dispose();

  // 5. Side Forged Iron Carry Handles (Left +X / Right -X)
  const handleY = L.kegH * 0.56;
  const rAtHandle = evalKegR(0.56);
  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.072 * S, 0.006 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 16);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.032 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const esc = makeMesh(`keg_handle_plate_${tag}`, escGeo, matBrass);
    esc.position.set(sx * (rAtHandle - 0.002 * S), handleY, 0);
    animGroup.add(esc);

    const strap = makeMesh(`keg_handle_clamp_${tag}`, strapGeo, matIron);
    strap.position.set(sx * (rAtHandle + 0.010 * S), handleY + 0.018 * S, 0);
    animGroup.add(strap);

    const ring = markNamedPart(makeMesh(`keg_handle_ring_${tag}`, ringGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.14;
    ring.position.set(sx * (rAtHandle + 0.022 * S), handleY - 0.022 * S, 0);
    animGroup.add(ring);
  }
  escGeo.dispose(); ringGeo.dispose(); strapGeo.dispose();

  // 6. Front Wooden Tavern Emblem Plaque + Circular Crest Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlaque, 0],
    [L.rPlaque, 0.014 * S],
    [L.rPlaque - 0.008 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 24, null, 35));
  const plaqueMesh = markNamedPart(makeMesh('keg_emblem_plaque', plaqueGeo, matBrass));
  plaqueMesh.rotation.x = Math.PI / 2;
  plaqueMesh.position.set(0, L.plaqueY, L.rAtPlaque - 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('keg_front_emblem', plaqueMesh, matCrestDecal, [L.rPlaque * 1.72, L.rPlaque * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Front Brass Spigot Assembly + Articulated lever_pivot (hinge_mechanism)
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.058 * S, 0.052 * S], [0.058 * S, 0.052 * S],
    [0.068 * S, 0], [0.048 * S, -0.058 * S],
    [0, -0.072 * S], [-0.048 * S, -0.058 * S], [-0.068 * S, 0]
  ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rosette = markNamedPart(makeMesh('keg_tap_rosette', rosetteGeo, matBrass));
  rosette.position.set(0, L.tapY, L.rTap - 0.006 * S);
  animGroup.add(rosette);
  rosetteGeo.dispose();

  for (const [rx, ry] of [[-0.042, 0.036], [0.042, 0.036], [-0.036, -0.040], [0.036, -0.040]]) {
    const r = makeMesh(`keg_tap_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
    r.position.set(rx * S, L.tapY + ry * S, L.rTap + 0.008 * S);
    animGroup.add(r);
  }
  rivetGeo.dispose();

  const pipeLen = L.zSpoutEnd - (L.rTap - 0.016 * S);
  const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.032 * S, 0.018 * S],
    [0.024 * S, 0.026 * S],
    [0.020 * S, pipeLen - 0.024 * S],
    [0.024 * S, pipeLen - 0.014 * S],
    [0.018 * S, pipeLen],
    [0, pipeLen]
  ], 16, null, 35));
  const spigotPipe = markNamedPart(makeMesh('keg_spigot_pipe', pipeGeo, matBrass));
  spigotPipe.rotation.x = Math.PI / 2;
  spigotPipe.position.set(0, L.tapY, L.rTap - 0.016 * S);
  animGroup.add(spigotPipe);
  pipeGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.019 * S, 0.008 * S],
    [0.016 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 14, null, 35));
  const nozzle = markNamedPart(makeMesh('keg_spigot_nozzle', nozzleGeo, matBrass));
  nozzle.position.set(0, L.tapY - 0.048 * S, L.zNozzle);
  animGroup.add(nozzle);
  nozzleGeo.dispose();

  const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.024 * S],
    [0.018 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 14, null, 35));
  const turret = makeMesh('keg_valve_turret', turretGeo, matBrass);
  turret.position.set(0, L.tapY + 0.010 * S, L.zValve);
  animGroup.add(turret);
  turretGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tapY + 0.042 * S, L.zValve], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * (Math.PI / 3), 0, 0] });

  const leverShaftGeo = makeTaperedTube([
    [0, -0.006 * S, 0],
    [0, 0.036 * S, 0.004 * S],
    [0, 0.076 * S, 0.012 * S]
  ], [0.010 * S, 0.009 * S, 0.008 * S], 8, 10, { capEnds: true });
  const leverShaft = markNamedPart(makeMesh('keg_tap_lever_shaft', leverShaftGeo, matBrass));
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0.004 * S],
    [0.022 * S, 0.024 * S],
    [0.018 * S, 0.048 * S],
    [0.012 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 14, null, 35);
  const leverKnob = markNamedPart(makeMesh('keg_tap_lever_knob', leverKnobGeo, matWoodDark));
  leverKnob.position.set(0, 0.070 * S, 0.012 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const leverGem = markNamedPart(makeMesh('keg_tap_affordance_gem', leverGemGeo, matGem, false));
  leverGem.position.set(0, 0.132 * S, 0.012 * S);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  // 8. Optional Front Timber Drip Stand + Sculpted Oak & Brass Tankard + Foam Crown
  let dripStandMesh = null;
  if (L.hasTankardSet) {
    const trayGeo = makeRecessedPanel(0.20 * S, L.trayH, 0.17 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' });
    dripStandMesh = markNamedPart(makeMesh('keg_drip_stand', trayGeo, matWoodDark));
    dripStandMesh.position.set(0, L.trayH * 0.5, L.zNozzle + 0.012 * S);
    animGroup.add(dripStandMesh);
    trayGeo.dispose();

    const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.008 * S, 0.112 * S, 0.003 * S, 1, 2.8));
    const grate = makeMesh('keg_drip_grate', grateGeo, matBrass);
    grate.position.set(0, L.trayH - 0.008 * S, L.zNozzle + 0.012 * S);
    animGroup.add(grate);
    grateGeo.dispose();

    const mugBaseY = L.trayH - 0.004 * S;
    const mugGeo = makeLatheProfile([
      [0, 0],
      [L.rMug, 0],
      [L.rMug * 0.94, L.mugH * 0.5],
      [L.rMug * 0.86, L.mugH],
      [L.rMug * 0.72, L.mugH],
      [L.rMug * 0.72, L.mugH - 0.018 * S],
      [0, L.mugH - 0.018 * S]
    ], 18, null, 35);
    const mugMesh = markNamedPart(makeMesh('keg_tankard_body', mugGeo, matWood));
    mugMesh.position.set(0, mugBaseY, L.zNozzle);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rMug * 0.85, 0],
      [L.rMug * 1.03, 0],
      [L.rMug * 1.02, 0.018 * S],
      [L.rMug * 0.85, 0.018 * S],
      [L.rMug * 0.85, 0]
    ], 18, null, 35));
    for (const [mIdx, my] of [[1, 0.022 * S], [2, L.mugH - 0.038 * S]]) {
      const mb = makeMesh(`keg_tankard_band_${mIdx}`, mugBandGeo, matBrass);
      mb.position.set(0, mugBaseY + my, L.zNozzle);
      animGroup.add(mb);
    }
    mugBandGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [L.rMug * 0.82, mugBaseY + L.mugH * 0.78, L.zNozzle],
      [L.rMug + 0.042 * S, mugBaseY + L.mugH * 0.72, L.zNozzle],
      [L.rMug + 0.046 * S, mugBaseY + L.mugH * 0.36, L.zNozzle],
      [L.rMug * 0.90, mugBaseY + L.mugH * 0.22, L.zNozzle]
    ], 0.011 * S, 10, 8, { profile: 'strap', aspect: 0.72, capEnds: true });
    const mugHandle = makeMesh('keg_tankard_handle', mugHandleGeo, matLeather);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    const alePoolGeo = makeLatheProfile([
      [0, 0],
      [L.rMug * 0.74, 0],
      [L.rMug * 0.74, 0.012 * S],
      [0, 0.012 * S]
    ], 14, null, 35);
    const alePool = makeMesh('keg_tankard_ale', alePoolGeo, matAle, false);
    alePool.position.set(0, mugBaseY + L.mugH - 0.016 * S, L.zNozzle);
    animGroup.add(alePool);
    alePoolGeo.dispose();

    const foamGeo = makeSmoothBlob(L.rMug * 0.62, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.02, seed: 31
    });
    const foamMesh = markNamedPart(makeMesh('keg_tankard_foam', foamGeo, matFoam));
    foamMesh.position.set(0, mugBaseY + L.mugH + 0.004 * S, L.zNozzle);
    animGroup.add(foamMesh);
    foamGeo.dispose();
  }

  // 9. Active Pouring Ale Stream (visible when tap openAmount > 0.15)
  if (openAmount > 0.15) {
    const streamTopY = L.tapY - 0.044 * S;
    const streamBotY = L.hasTankardSet ? (L.trayH + L.mugH - 0.012 * S) : 0.006 * S;
    if (streamTopY > streamBotY + 0.015 * S) {
      const rStream = (0.005 + 0.006 * openAmount) * S;
      const streamGeo = makeTaperedTube([
        [0, streamTopY, L.zNozzle],
        [0, (streamTopY + streamBotY) * 0.5, L.zNozzle + 0.004 * S],
        [0, streamBotY, L.zNozzle]
      ], [rStream * 0.85, rStream, rStream * 1.15], 8, 8, { capEnds: true });
      const streamMesh = markNamedPart(makeMesh('keg_ale_stream', streamGeo, matAle, false));
      animGroup.add(streamMesh);
      streamGeo.dispose();
    }
    if (!L.hasTankardSet) {
      const puddleGeo = makeSmoothBlob(0.068 * S, {
        wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.1, scaleY: 0.14, scaleZ: 1.0, seed: 42
      });
      const puddle = makeMesh('keg_ale_puddle', puddleGeo, matAle, false);
      puddle.position.set(0, 0.006 * S, L.zNozzle);
      animGroup.add(puddle);
      puddleGeo.dispose();
    }
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topHeadY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.kegH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hasTankardSet ? L.trayH : 0, L.zNozzle], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(kegBody, {
    name: 'col_oak_keg_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (dripStandMesh) {
    addAutoCollider(dripStandMesh, {
      name: 'col_keg_drip_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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