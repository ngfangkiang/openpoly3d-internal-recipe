// Asset: iron_bound_rum_keg | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi iron-bound oak rum keg with forged hoops, brass spigot lever (hinge_mechanism), branded crest decal, and optional timber cradle + hanging tankard.
// Rig: lever_pivot (X-axis tap valve hinge) + top_stack / slot_1 sockets + col_keg_body collider.

export const meta = {
  id: 'iron_bound_rum_keg',
  name: 'Iron-Bound Rum Keg',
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
  affordances: ['placeable_floor', 'interactive_lever', 'tavern_dispenser', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tavern', 'pirate', 'keg', 'barrel', 'rum', 'prop', 'ironbound'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed top head center for stacking candles, goblets, or small props',
    slot_1: 'Pouring zone beneath front brass spigot for placing a mug or tankard'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'black_oak_pirate', 'spiced_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.12,
      step: 0.05
    },
    hasStandAndTankard: {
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
      label: 'Aged Oak Tavern Keg',
      values: { colorway: 'aged_oak', accentColor: '', kegHeight: 0.90, hasStandAndTankard: true, tapOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Cask',
      values: { colorway: 'black_oak_pirate', accentColor: '', kegHeight: 0.72, hasStandAndTankard: false, tapOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Captain Reserve',
      values: { colorway: 'spiced_mahogany', accentColor: '', kegHeight: 1.12, hasStandAndTankard: true, tapOpen: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Spiced Pour',
      values: { colorway: 'black_oak_pirate', accentColor: '#FF9E2C', kegHeight: 0.95, hasStandAndTankard: true, tapOpen: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Floor Barrel',
      values: { colorway: 'spiced_mahogany', accentColor: '#00E5FF', kegHeight: 1.02, hasStandAndTankard: false, tapOpen: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_tavern_tankard',
    'stacked_rum_crate',
    'pirate_lantern_post',
    'oak_bar_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'black_oak_pirate', 'spiced_mahogany'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegHeight = clamp(options.kegHeight, 0.72, 1.12, 0.90);
  const hasStandAndTankard = options.hasStandAndTankard !== undefined ? Boolean(options.hasStandAndTankard) : true;
  const tapOpen = clamp(options.tapOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegHeight, hasStandAndTankard, tapOpen, nightMode, scale: scaleVal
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
    aged_oak:        { wood: '#946239', woodDark: '#6A4223', iron: '#3A414A', brass: '#D4A24C', cork: '#C8A373', glow: '#FF9E2C' },
    black_oak_pirate:{ wood: '#574336', woodDark: '#3A2B22', iron: '#2D333B', brass: '#C9963F', cork: '#B38E62', glow: '#FF7B24' },
    spiced_mahogany: { wood: '#7C3E2A', woodDark: '#532518', iron: '#383C44', brass: '#E2B454', cork: '#CDA878', glow: '#FFB833' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const standH = hasStandAndTankard ? 0.088 * S : 0;
  const kegH = kegHeight * S;
  const rEnd = 0.252 * S;
  const rBelly = 0.336 * S;
  const chimeInset = 0.032 * S;
  const chimeThick = 0.024 * S;
  const kegBaseY = standH;
  const kegCenterY = kegBaseY + kegH * 0.5;
  const kegTopY = kegBaseY + kegH;
  const tapT = 0.28;
  const evalKegR = (t) => {
    const u = Math.max(0, Math.min(1, t));
    return rEnd + (rBelly - rEnd) * Math.pow(Math.sin(Math.PI * u), 0.85);
  };
  const tapY = kegBaseY + kegH * tapT;
  const tapZ = evalKegR(tapT);
  const plaqueY = kegBaseY + kegH * 0.56;
  const plaqueZ = evalKegR(0.56);

  const L = strictLayout({
    S, standH, kegH, rEnd, rBelly, chimeInset, chimeThick,
    kegBaseY, kegCenterY, kegTopY, tapT, tapY, tapZ, plaqueY, plaqueZ,
    hasStandAndTankard
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_keg_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_keg_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matRumGlow = makeMat('mat_keg_rum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_wood_dark) matByName.mat_keg_wood_dark.color.set(p.woodDark);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_keg_rum_glow) {
      matByName.mat_keg_rum_glow.color.set(gHex);
      setDayEmissive(matByName.mat_keg_rum_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_keg_rum_glow, gHex, 1.35);
    }
  });

  const bodyPts = [
    [0, L.chimeInset],
    [L.rEnd - L.chimeThick, L.chimeInset],
    [L.rEnd - L.chimeThick * 0.85, 0.004 * S],
    [L.rEnd - 0.008 * S, 0],
    [L.rEnd, 0.006 * S]
  ];
  const profileSteps = 14;
  for (let i = 1; i < profileSteps; i++) {
    const t = i / profileSteps;
    bodyPts.push([evalKegR(t), L.kegH * t]);
  }
  bodyPts.push(
    [L.rEnd, L.kegH - 0.006 * S],
    [L.rEnd - 0.008 * S, L.kegH],
    [L.rEnd - L.chimeThick * 0.85, L.kegH - 0.004 * S],
    [L.rEnd - L.chimeThick, L.kegH - L.chimeInset],
    [0, L.kegH - L.chimeInset]
  );
  const kegBodyGeo = makeLatheProfile(bodyPts, lodSeg(24, 16), null, 38);
  const kegBody = markNamedPart(makeMesh('keg_body', kegBodyGeo, matWood));
  kegBody.position.set(0, L.kegBaseY, 0);
  animGroup.add(kegBody);
  kegBodyGeo.dispose();

  const staveCount = 12;
  const stavePts = [];
  for (let i = 0; i <= 8; i++) {
    const t = 0.04 + (i / 8) * 0.92;
    stavePts.push([0, L.kegBaseY + L.kegH * t, evalKegR(t) - 0.003 * S]);
  }
  const staveSeamGeo = makeTaperedTube(stavePts, 0.0065 * S, 10, 6, { profile: 'd_trim', aspect: 0.75 });
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const seam = makeMesh(`keg_stave_seam_${i + 1}`, staveSeamGeo, matWoodDark, false);
    seam.rotation.y = ang;
    animGroup.add(seam);
  }
  staveSeamGeo.dispose();

  const hoopTs = [0.095, 0.335, 0.665, 0.905];
  const hoopH = 0.052 * S;
  const hoopThick = 0.015 * S;
  const rRivet = 0.0105 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const spliceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, hoopH + 0.008 * S, 0.018 * S, 0.004 * S, 1, 2.8));

  for (let hi = 0; hi < hoopTs.length; hi++) {
    const tMid = hoopTs[hi];
    const tBot = Math.max(0.02, tMid - (hoopH * 0.5) / L.kegH);
    const tTop = Math.min(0.98, tMid + (hoopH * 0.5) / L.kegH);
    const rBot = evalKegR(tBot) - 0.006 * S;
    const rTop = evalKegR(tTop) - 0.006 * S;
    const yBot = L.kegH * tBot;
    const yTop = L.kegH * tTop;
    const bev = 0.005 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBot, yBot],
      [rBot + hoopThick - bev, yBot],
      [rBot + hoopThick, yBot + bev],
      [rTop + hoopThick, yTop - bev],
      [rTop + hoopThick - bev, yTop],
      [rTop, yTop],
      [rBot, yBot]
    ], lodSeg(24, 16), null, 36));
    const hoop = markNamedPart(makeMesh(`keg_iron_hoop_${hi + 1}`, hoopGeo, matIron));
    hoop.position.set(0, L.kegBaseY, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    const rMid = evalKegR(tMid) + hoopThick - 0.007 * S;
    const yMid = L.kegBaseY + L.kegH * tMid;
    const rivetCount = 8;
    for (let ri = 0; ri < rivetCount; ri++) {
      const ang = (ri / rivetCount) * Math.PI * 2 + Math.PI / 8;
      const rv = makeMesh(`keg_hoop_${hi + 1}_rivet_${ri + 1}`, rivetGeo, matIron, false);
      rv.position.set(Math.sin(ang) * rMid, yMid, Math.cos(ang) * rMid);
      animGroup.add(rv);
    }

    const splice = makeMesh(`keg_hoop_splice_${hi + 1}`, spliceGeo, matIron);
    splice.position.set(0, yMid, -(evalKegR(tMid) + hoopThick * 0.72));
    animGroup.add(splice);
  }
  rivetGeo.dispose();
  spliceGeo.dispose();

  const topHeadY = L.kegTopY - L.chimeInset;
  const rTopHead = L.rEnd - L.chimeThick - 0.004 * S;
  const topDiscGeo = makeLatheProfile([
    [0, 0],
    [rTopHead, 0],
    [rTopHead, 0.010 * S],
    [rTopHead - 0.006 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(20, 14), null, 34);
  const topHeadMesh = markNamedPart(makeMesh('keg_top_head', topDiscGeo, matWoodDark));
  topHeadMesh.position.set(0, topHeadY - 0.004 * S, 0);
  animGroup.add(topHeadMesh);
  topDiscGeo.dispose();

  const topPlankStripGeo = makeRoundedBox(rTopHead * 1.82, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (const [pi, pz] of [[1, -0.078 * S], [2, 0], [3, 0.078 * S]]) {
    const strip = makeMesh(`keg_top_plank_seam_${pi}`, topPlankStripGeo, matWood, false);
    strip.position.set(0, topHeadY + 0.009 * S, pz);
    animGroup.add(strip);
  }
  topPlankStripGeo.dispose();

  const rBung = 0.044 * S;
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rBung + 0.014 * S, 0],
    [rBung + 0.014 * S, 0.016 * S],
    [rBung + 0.008 * S, 0.022 * S],
    [rBung - 0.006 * S, 0.022 * S],
    [rBung - 0.006 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 14, null, 34));
  const bungX = 0.092 * S;
  const bungZ = -0.074 * S;
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', bungCollarGeo, matIron));
  bungCollar.position.set(bungX, topHeadY + 0.004 * S, bungZ);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungPlugGeo = makeLatheProfile([
    [0, 0],
    [rBung - 0.008 * S, 0],
    [rBung - 0.002 * S, 0.032 * S],
    [rBung - 0.008 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 14, null, 34);
  const bungPlug = markNamedPart(makeMesh('keg_bung_plug', bungPlugGeo, matCork));
  bungPlug.position.set(bungX, topHeadY + 0.006 * S, bungZ);
  animGroup.add(bungPlug);
  bungPlugGeo.dispose();

  const waxSealGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.008 * S],
    [0.018 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 12, null, 30);
  const waxSeal = makeMesh('keg_bung_wax_seal', waxSealGeo, matRumGlow, false);
  waxSeal.position.set(bungX, topHeadY + 0.042 * S, bungZ);
  animGroup.add(waxSeal);
  waxSealGeo.dispose();

  const ventPegGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.026 * S],
    [0.018 * S, 0.034 * S],
    [0.014 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 10, null, 34);
  const ventPeg = makeMesh('keg_vent_peg', ventPegGeo, matBrass);
  ventPeg.position.set(-0.105 * S, topHeadY + 0.004 * S, 0.082 * S);
  animGroup.add(ventPeg);
  ventPegGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.135 * S, 0.032 * S, 0.010 * S, 2, smoothVal));
  const frontPlaque = markNamedPart(makeMesh('keg_front_plaque', plaqueGeo, matWoodDark));
  frontPlaque.position.set(0, L.plaqueY, L.plaqueZ - 0.004 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_keg_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OLD RUM', w * 0.5, h * 0.40, w - 76);
    ctx2d.fillStyle = '#E6D0A7';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('XXX · EST 1718', w * 0.5, h * 0.72, w - 84);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('keg_front_brand_decal', frontPlaque, matBrandDecal, [0.228 * S, 0.108 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const plaqueBoltGeo = new THREE.SphereGeometry(0.0085 * S, 7, 5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`keg_plaque_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, plaqueBoltGeo, matBrass, false);
      bolt.position.set(sx * 0.108 * S, L.plaqueY + sy * 0.048 * S, L.plaqueZ + 0.013 * S);
      animGroup.add(bolt);
    }
  }
  plaqueBoltGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.092 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('keg_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.plaqueY, -(L.plaqueZ - 0.004 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const rearBracket = makeMesh('keg_rear_ring_bracket', rearBracketGeo, matIron);
  rearBracket.position.set(0, L.kegBaseY + L.kegH * 0.28, -(L.tapZ - 0.002 * S));
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const rearRing = makeMesh('keg_rear_lift_ring', new THREE.TorusGeometry(0.044 * S, 0.0095 * S, 8, 16), matIron);
  rearRing.position.set(0, L.kegBaseY + L.kegH * 0.28 - 0.036 * S, -(L.tapZ + 0.018 * S));
  rearRing.rotation.x = 0.18;
  animGroup.add(rearRing);

  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.052 * S, 0.032 * S], [0, 0.058 * S], [0.052 * S, 0.032 * S],
    [0.052 * S, -0.032 * S], [0, -0.058 * S], [-0.052 * S, -0.032 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const tapFlange = markNamedPart(makeMesh('tap_flange', flangeGeo, matIron));
  tapFlange.position.set(0, L.tapY, L.tapZ - 0.006 * S);
  animGroup.add(tapFlange);
  flangeGeo.dispose();

  const tapBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.030 * S, 0.022 * S],
    [0.022 * S, 0.028 * S],
    [0.024 * S, 0.072 * S],
    [0.030 * S, 0.088 * S],
    [0.026 * S, 0.118 * S],
    [0.018 * S, 0.124 * S],
    [0, 0.124 * S]
  ], 14, null, 34));
  const tapBody = markNamedPart(makeMesh('tap_body', tapBodyGeo, matBrass));
  tapBody.rotation.x = Math.PI * 0.5;
  tapBody.position.set(0, L.tapY, L.tapZ - 0.014 * S);
  animGroup.add(tapBody);
  tapBodyGeo.dispose();

  const tapSpoutGeo = makeTaperedTube([
    [0, L.tapY, L.tapZ + 0.086 * S],
    [0, L.tapY - 0.008 * S, L.tapZ + 0.122 * S],
    [0, L.tapY - 0.036 * S, L.tapZ + 0.136 * S],
    [0, L.tapY - 0.068 * S, L.tapZ + 0.138 * S]
  ], [0.019 * S, 0.017 * S, 0.015 * S, 0.013 * S], 12, 10);
  const tapSpout = markNamedPart(makeMesh('tap_spout', tapSpoutGeo, matBrass));
  animGroup.add(tapSpout);
  tapSpoutGeo.dispose();

  const sightGlassGeo = makeLatheProfile([
    [0, 0],
    [0.0245 * S, 0],
    [0.0245 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 14, null, 30);
  const tapSightGlass = makeMesh('tap_sight_glass', sightGlassGeo, matRumGlow, false);
  tapSightGlass.rotation.x = Math.PI * 0.5;
  tapSightGlass.position.set(0, L.tapY, L.tapZ + 0.036 * S);
  animGroup.add(tapSightGlass);
  sightGlassGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tapY + 0.026 * S, L.tapZ + 0.078 * S], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: tapOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-tapOpen * (Math.PI * 0.46), 0, 0] });

  const valveStemGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.014 * S, -0.014 * S],
    [0.012 * S, 0.048 * S],
    [0.018 * S, 0.056 * S],
    [0.014 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 12, null, 34);
  const valveStem = markNamedPart(makeMesh('tap_valve_stem', valveStemGeo, matBrass));
  leverOffset.add(valveStem);
  valveStemGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.020 * S, 0.022 * S, 0.007 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('tap_lever_handle', handleBarGeo, matIron));
  handleBar.position.set(0, 0.056 * S, 0);
  leverOffset.add(handleBar);
  handleBarGeo.dispose();

  const handleKnobGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`tap_lever_knob_${sx > 0 ? 'l' : 'r'}`, handleKnobGeo, matBrass);
    knob.position.set(sx * 0.058 * S, 0.056 * S, 0);
    leverOffset.add(knob);
  }
  handleKnobGeo.dispose();

  const leverGem = makeMesh('tap_lever_gem', new THREE.OctahedronGeometry(0.013 * S, 0), matRumGlow, false);
  leverGem.position.set(0, 0.074 * S, 0);
  leverOffset.add(leverGem);

  if (tapOpen > 0.2) {
    const pourBottomY = Math.max(0.02 * S, L.standH + 0.015 * S);
    const pourTopY = L.tapY - 0.060 * S;
    const streamGeo = makeTaperedTube([
      [0, pourTopY, L.tapZ + 0.138 * S],
      [0, (pourTopY + pourBottomY) * 0.5, L.tapZ + 0.144 * S],
      [0, pourBottomY, L.tapZ + 0.146 * S]
    ], [0.0085 * S, 0.007 * S, 0.010 * S], 10, 8);
    const streamMesh = makeMesh('tap_rum_stream', streamGeo, matRumGlow, false);
    animGroup.add(streamMesh);
    streamGeo.dispose();
  }

  if (L.hasStandAndTankard) {
    const beamLen = L.rEnd * 2.28;
    const beamW = 0.115 * S;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamLen, L.standH, beamW, 0.012 * S, 2, smoothVal));
    const beamA = markNamedPart(makeMesh('keg_stand_beam_x', beamGeo, matWoodDark));
    beamA.position.set(0, L.standH * 0.5, 0);
    animGroup.add(beamA);

    const beamB = makeMesh('keg_stand_beam_z', beamGeo, matWoodDark);
    beamB.rotation.y = Math.PI * 0.5;
    beamB.position.set(0, L.standH * 0.5 + 0.003 * S, 0);
    animGroup.add(beamB);
    beamGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.088 * S, 0.010 * S, 1, 2.6));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.standH * 0.72, beamW + 0.014 * S, 0.006 * S, 1, 2.8));
    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const dist = L.rEnd + 0.010 * S;
      const chock = makeMesh(`keg_stand_chock_${ci + 1}`, chockGeo, matWood);
      chock.position.set(Math.sin(ang) * dist, L.standH + 0.016 * S, Math.cos(ang) * dist);
      chock.rotation.y = ang;
      animGroup.add(chock);

      const capAng = (ci * Math.PI) * 0.5;
      const capDist = beamLen * 0.5 - 0.028 * S;
      const cap = makeMesh(`keg_stand_cap_${ci + 1}`, bracketGeo, matIron);
      cap.position.set(Math.sin(capAng) * capDist, L.standH * 0.5, Math.cos(capAng) * capDist);
      cap.rotation.y = capAng + Math.PI * 0.5;
      animGroup.add(cap);
    }
    chockGeo.dispose();
    bracketGeo.dispose();

    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.074 * S, 0.007 * S, 1, 2.6));
    const handleTorusGeo = new THREE.TorusGeometry(0.054 * S, 0.0105 * S, 8, 16);
    const sideY = L.kegBaseY + L.kegH * 0.54;
    const sideX = evalKegR(0.54);
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const plate = makeMesh(`keg_handle_plate_${sTag}`, sidePlateGeo, matIron);
      plate.position.set(sx * (sideX - 0.004 * S), sideY, 0);
      animGroup.add(plate);

      const ring = markNamedPart(makeMesh(`keg_side_handle_${sTag}`, handleTorusGeo, matIron));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.z = sx * -0.18;
      ring.position.set(sx * (sideX + 0.018 * S), sideY - 0.036 * S, 0);
      animGroup.add(ring);
    }
    sidePlateGeo.dispose();
    handleTorusGeo.dispose();

    const hookY = L.kegBaseY + L.kegH * 0.68;
    const hookX = -(evalKegR(0.68) - 0.008 * S);
    const hookGeo = makeTaperedTube([
      [hookX + 0.012 * S, hookY, 0.042 * S],
      [hookX - 0.032 * S, hookY, 0.042 * S],
      [hookX - 0.048 * S, hookY - 0.024 * S, 0.042 * S],
      [hookX - 0.056 * S, hookY + 0.012 * S, 0.042 * S]
    ], 0.0085 * S, 12, 8);
    const mugHook = markNamedPart(makeMesh('keg_tankard_hook', hookGeo, matIron));
    animGroup.add(mugHook);
    hookGeo.dispose();

    const rTankard = 0.056 * S;
    const tankardH = 0.142 * S;
    const tankardGroup = makeOffsetGroup(animGroup, 'keg_tankard_group', {
      rot: [0, 0.22, -0.10],
      pos: [-(L.rBelly + rTankard + 0.026 * S), hookY - 0.072 * S, 0.042 * S]
    });
    const tankardGeo = makeLatheProfile([
      [0, 0],
      [rTankard * 1.05, 0],
      [rTankard * 1.12, tankardH * 0.12],
      [rTankard * 1.04, tankardH * 0.55],
      [rTankard * 0.92, tankardH],
      [rTankard * 0.78, tankardH],
      [rTankard * 0.80, tankardH * 0.18],
      [0, tankardH * 0.18]
    ], 16, null, 36);
    const tankardBody = markNamedPart(makeMesh('keg_tankard_body', tankardGeo, matWood));
    tankardGroup.add(tankardBody);
    tankardGeo.dispose();

    const mugBandGeo = makeLatheProfile([
      [rTankard * 0.94, tankardH * 0.76],
      [rTankard * 1.02, tankardH * 0.76],
      [rTankard * 1.00, tankardH * 0.90],
      [rTankard * 0.92, tankardH * 0.90],
      [rTankard * 0.94, tankardH * 0.76]
    ], 16, null, 34);
    const mugBand = makeMesh('keg_tankard_band', mugBandGeo, matBrass);
    tankardGroup.add(mugBand);
    mugBandGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [rTankard * 0.90, tankardH * 0.80, 0],
      [rTankard * 1.56, tankardH * 0.76, 0],
      [rTankard * 1.62, tankardH * 0.46, 0],
      [rTankard * 1.44, tankardH * 0.24, 0],
      [rTankard * 0.98, tankardH * 0.22, 0]
    ], 0.010 * S, 12, 8, { profile: 'strap', aspect: 0.7 });
    const mugHandle = makeMesh('keg_tankard_handle', mugHandleGeo, matIron);
    tankardGroup.add(mugHandle);
    mugHandleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, topHeadY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.standH, L.tapZ + 0.138 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_keg_body',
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