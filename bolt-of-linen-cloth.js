// Asset: bolt_of_linen_cloth | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: static_diorama | Stylized Crafting Resource

export const meta = {
  id: 'bolt_of_linen_cloth',
  name: 'Bolt of Linen Cloth',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'merchant_trade_good', 'customizable_colorway'],
  sceneTags: ['crafting', 'linen', 'cloth', 'fabric', 'tailor', 'merchant', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of rolled linen bolt for stacking folded fabrics, tags, or small crafting props',
    slot_1: 'Front draped cloth apron surface for placing tailor tools or small resource pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_flax',
      options: ['natural_flax', 'royal_indigo', 'crimson_dyed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boltLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasWoodenCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTailorKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Flax Bolt',
      values: { colorway: 'natural_flax', accentColor: '', boltLength: 0.86, hasWoodenCradle: true, hasTailorKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Roll',
      values: { colorway: 'natural_flax', accentColor: '', boltLength: 0.68, hasWoodenCradle: false, hasTailorKit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Indigo Master Bolt',
      values: { colorway: 'royal_indigo', accentColor: '', boltLength: 1.12, hasWoodenCradle: true, hasTailorKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Loom Bolt',
      values: { colorway: 'royal_indigo', accentColor: '#00E5FF', boltLength: 0.90, hasWoodenCradle: true, hasTailorKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dyed Merchant Bundle',
      values: { colorway: 'crimson_dyed', accentColor: '#FF9E2C', boltLength: 0.96, hasWoodenCradle: false, hasTailorKit: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_spinning_wheel',
    'tailor_shears_and_spools',
    'merchant_fabric_crate',
    'dyed_yarn_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_flax', 'royal_indigo', 'crimson_dyed'], 'natural_flax');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boltLength = clamp(options.boltLength, 0.68, 1.12, 0.86);
  const hasWoodenCradle = options.hasWoodenCradle !== undefined ? Boolean(options.hasWoodenCradle) : true;
  const hasTailorKit = options.hasTailorKit !== undefined ? Boolean(options.hasTailorKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boltLength, hasWoodenCradle, hasTailorKit, nightMode, scale: scaleVal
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
    natural_flax: {
      linen: '#E6D6B8', linenDark: '#CBB692', selvedge: '#9C423B',
      wood: '#946239', leather: '#5E3B22', brass: '#D4A24C',
      wax: '#B8333D', spoolThread: '#3B6EA5', glow: '#FF9E2C'
    },
    royal_indigo: {
      linen: '#34588A', linenDark: '#243E63', selvedge: '#DFB660',
      wood: '#7D512D', leather: '#4B2F1B', brass: '#E2B659',
      wax: '#9A2E46', spoolThread: '#E6D6B8', glow: '#00E5FF'
    },
    crimson_dyed: {
      linen: '#A9383E', linenDark: '#7F262C', selvedge: '#E8CFA2',
      wood: '#6E4526', leather: '#472C1A', brass: '#D9A74A',
      wax: '#D4A24C', spoolThread: '#E8CFA2', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_flax;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boltLen = boltLength * S;
  const halfBoltLen = boltLen * 0.5;
  const rBolt = 0.175 * S;
  const rDowel = 0.030 * S;
  const dowelHalfLen = halfBoltLen + 0.075 * S;
  const cradleLift = hasWoodenCradle ? 0.088 * S : 0;
  const boltCenterY = cradleLift + rBolt;
  const strapX = boltLen * 0.27;
  const cradleX = boltLen * 0.34;
  const cradleThick = 0.038 * S;
  const cradleHalfD = rBolt * 1.24;
  const cradleTopHalfD = rBolt * 1.10;
  const rSaddle = rBolt - 0.004 * S;
  const apronHalfW = boltLen * 0.35;
  const apronReachZ = rBolt + 0.25 * S;

  const L = strictLayout({
    S, boltLen, halfBoltLen, rBolt, rDowel, dowelHalfLen, cradleLift,
    boltCenterY, strapX, cradleX, cradleThick, cradleHalfD, cradleTopHalfD,
    rSaddle, apronHalfW, apronReachZ, hasWoodenCradle, hasTailorKit
  });

  const matLinen = makeMat('mat_linen_main', 'primary_surface', {
    color: pal.linen, roughness: 0.87, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65,
    weathering: roleProfile.weatheringPreset
  });
  const matLinenShade = makeMat('mat_linen_shade', 'cloth_accent', {
    color: pal.linenDark, roughness: 0.89, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matSelvedge = makeMat('mat_linen_selvedge', 'cloth_accent', {
    color: pal.selvedge, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.50
  });
  const matWood = makeMat('mat_dowel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.60
  });
  const matLeather = makeMat('mat_strap_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParchment = makeMat('mat_tag_parchment', 'secondary_trim', {
    color: '#F3E7CC', roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.30
  });
  const matWax = makeMat('mat_wax_seal', 'secondary_trim', {
    color: pal.wax, roughness: 0.36, metalness: 0.06
  });
  const matSpoolThread = makeMat('mat_spool_thread', 'cloth_accent', {
    color: pal.spoolThread, roughness: 0.80, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.50
  });
  const matRuneGlow = makeMat('mat_rune_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_flax;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_linen_main) matByName.mat_linen_main.color.set(p.linen);
    if (matByName.mat_linen_shade) matByName.mat_linen_shade.color.set(p.linenDark);
    if (matByName.mat_linen_selvedge) matByName.mat_linen_selvedge.color.set(p.selvedge);
    if (matByName.mat_dowel_wood) matByName.mat_dowel_wood.color.set(p.wood);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
    if (matByName.mat_spool_thread) matByName.mat_spool_thread.color.set(p.spoolThread);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rune_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rune_glow, gHex, 1.35);
    }
  });

  // 1. Primary Sculpted Bolt of Linen Cloth (cinched under leather straps)
  const boltPairs = [[0, -L.halfBoltLen]];
  const boltSamples = 22;
  for (let i = 0; i <= boltSamples; i++) {
    const u = i / boltSamples;
    const xPos = -L.halfBoltLen + u * L.boltLen;
    const edgeDist = Math.min(xPos + L.halfBoltLen, L.halfBoltLen - xPos);
    const edgeBevel = edgeDist < 0.018 * S ? 0.88 + 0.12 * (edgeDist / (0.018 * S)) : 1.0;
    const cinch = Math.exp(-Math.pow((Math.abs(xPos) - L.strapX) / (0.044 * S), 2));
    const pillow = 1.0 + 0.028 * Math.cos((xPos / L.halfBoltLen) * Math.PI * 0.5);
    const r = (L.rBolt * pillow - 0.011 * S * cinch) * edgeBevel;
    boltPairs.push([r, xPos]);
  }
  boltPairs.push([0, L.halfBoltLen]);

  const boltGeo = makeLatheProfile(boltPairs, 28);
  const boltMesh = markNamedPart(makeMesh('linen_bolt_body', boltGeo, matLinen));
  boltMesh.rotation.z = -Math.PI * 0.5;
  boltMesh.position.set(0, L.boltCenterY, 0);
  animGroup.add(boltMesh);
  boltGeo.dispose();

  // Concentric wound cloth spiral rings on both ends
  const endRingFracs = [0.38, 0.61, 0.82];
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (let ri = 0; ri < endRingFracs.length; ri++) {
      const rRing = L.rBolt * endRingFracs[ri];
      const ringGeo = new THREE.TorusGeometry(rRing, 0.0085 * S, 6, 20);
      const ringMat = ri % 2 === 0 ? matLinenShade : matLinen;
      const ringMesh = makeMesh(`linen_end_layer_${sideTag}_${ri + 1}`, ringGeo, ringMat);
      ringMesh.rotation.y = Math.PI * 0.5;
      ringMesh.position.set(sx * (L.halfBoltLen - 0.001 * S), L.boltCenterY, 0);
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }
  }

  // Decorative woven selvedge bands near bolt ends
  const selvedgeGeo = makeLatheProfile([
    [L.rBolt * 0.992, -0.022 * S],
    [L.rBolt * 1.022, -0.016 * S],
    [L.rBolt * 1.022, 0.016 * S],
    [L.rBolt * 0.992, 0.022 * S]
  ], 26);
  for (const sx of [-1, 1]) {
    const band = makeMesh(`linen_selvedge_band_${sx > 0 ? 'l' : 'r'}`, selvedgeGeo, matSelvedge);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(sx * (L.halfBoltLen - 0.068 * S), L.boltCenterY, 0);
    animGroup.add(band);
  }
  selvedgeGeo.dispose();

  // Turned wooden core dowel + brass end ferrules
  const dowelGeo = makeLatheProfile([
    [0, -L.dowelHalfLen],
    [L.rDowel * 1.12, -L.dowelHalfLen + 0.008 * S],
    [L.rDowel * 1.18, -L.dowelHalfLen + 0.022 * S],
    [L.rDowel * 0.96, -L.dowelHalfLen + 0.036 * S],
    [L.rDowel, -L.halfBoltLen],
    [L.rDowel, L.halfBoltLen],
    [L.rDowel * 0.96, L.dowelHalfLen - 0.036 * S],
    [L.rDowel * 1.18, L.dowelHalfLen - 0.022 * S],
    [L.rDowel * 1.12, L.dowelHalfLen - 0.008 * S],
    [0, L.dowelHalfLen]
  ], 18);
  const dowelMesh = markNamedPart(makeMesh('wooden_core_dowel', dowelGeo, matWood));
  dowelMesh.rotation.z = -Math.PI * 0.5;
  dowelMesh.position.set(0, L.boltCenterY, 0);
  animGroup.add(dowelMesh);
  dowelGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDowel * 1.24, 0.004 * S],
    [L.rDowel * 1.24, 0.020 * S],
    [L.rDowel * 1.05, 0.026 * S],
    [0, 0.026 * S]
  ], 16));
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`dowel_brass_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ferrule.position.set(sx * (L.dowelHalfLen - 0.020 * S), L.boltCenterY, 0);
    animGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  // 2. Draped Unrolled Linen Apron cascading over +Z onto floor
  const apronPath = [
    [0, L.boltCenterY + L.rBolt * 0.95, L.rBolt * 0.16],
    [0, L.boltCenterY + L.rBolt * 0.86, L.rBolt * 0.56],
    [0, L.boltCenterY + L.rBolt * 0.52, L.rBolt * 0.92],
    [0, L.boltCenterY + L.rBolt * 0.06, L.rBolt * 1.06],
    [0, Math.max(0.055 * S, L.boltCenterY * 0.44), L.rBolt * 1.12],
    [0, 0.018 * S, L.rBolt + 0.075 * S],
    [0, 0.011 * S, L.rBolt + 0.155 * S],
    [0, 0.014 * S, L.rBolt + 0.215 * S],
    [0, 0.008 * S, L.apronReachZ]
  ];
  const apronStations = apronPath.map((_, idx) => {
    const t = idx / (apronPath.length - 1);
    const widthSpread = L.apronHalfW * (1.0 + 0.08 * t);
    return { t, profile: 'rect', scaleX: 0.011 * S, scaleY: widthSpread };
  });
  const apronGeo = makeLoftSurface(apronPath, apronStations, {
    tubularSeg: 24, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
  });
  const apronMesh = markNamedPart(makeMesh('linen_draped_apron', apronGeo, matLinen));
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Woven selvedge stripe along the front hem of the draped apron
  const hemPts = [];
  for (let i = 0; i <= 8; i++) {
    const u = -1 + (2 * i) / 8;
    const hx = u * L.apronHalfW * 1.07;
    const hz = L.apronReachZ - 0.028 * S + 0.005 * S * Math.cos(u * Math.PI * 1.5);
    hemPts.push([hx, 0.016 * S, hz]);
  }
  const hemGeo = makeTaperedTube(hemPts, 0.008 * S, 16, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
  const hemMesh = markNamedPart(makeMesh('apron_selvedge_hem', hemGeo, matSelvedge));
  animGroup.add(hemMesh);
  hemGeo.dispose();

  // Rear cloth fold tuck on -Z for back-3/4 visual polish
  const rearFoldPts = [];
  for (let i = 0; i <= 8; i++) {
    const u = -1 + (2 * i) / 8;
    rearFoldPts.push([u * L.halfBoltLen * 0.82, L.boltCenterY + L.rBolt * 0.22, -L.rBolt * 1.01]);
  }
  const rearFoldGeo = makeTaperedTube(rearFoldPts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, -1] });
  const rearFoldMesh = makeMesh('linen_rear_hem_fold', rearFoldGeo, matLinenShade);
  animGroup.add(rearFoldMesh);
  rearFoldGeo.dispose();

  // 3. Twin Cinched Leather Straps + Chunky Brass Buckles & Rear Keepers
  const rStrap = L.rBolt - 0.002 * S;
  const strapRingPts = [];
  const strapSegs = 24;
  for (let i = 0; i < strapSegs; i++) {
    const a = (i / strapSegs) * Math.PI * 2;
    strapRingPts.push([0, L.boltCenterY + rStrap * Math.sin(a), rStrap * Math.cos(a)]);
  }
  const strapGeo = makeTaperedTube(strapRingPts, 0.018 * S, 28, 8, {
    closed: true, profile: 'strap', aspect: 0.28, normalHint: [1, 0, 0]
  });
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const bucklePinGeo = makeRoundedBox(0.008 * S, 0.036 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  const strapTipGeo = makeRoundedBox(0.030 * S, 0.068 * S, 0.009 * S, 0.004 * S, 1, 2.4);
  const rearKeeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.8));

  const buckleAng = 0.66;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.strapX;
    const strapMesh = markNamedPart(makeMesh(`binding_strap_${tag}`, strapGeo, matLeather));
    strapMesh.position.set(xPos, 0, 0);
    animGroup.add(strapMesh);

    const bY = L.boltCenterY + (rStrap + 0.007 * S) * Math.sin(buckleAng);
    const bZ = (rStrap + 0.007 * S) * Math.cos(buckleAng);
    const buckle = makeMesh(`strap_buckle_${tag}`, buckleFrameGeo, matBrass);
    buckle.position.set(xPos, bY, bZ);
    buckle.rotation.x = -buckleAng;
    animGroup.add(buckle);

    const pin = makeMesh(`strap_buckle_pin_${tag}`, bucklePinGeo, matBrass);
    pin.position.set(xPos, bY + 0.003 * S, bZ + 0.004 * S);
    pin.rotation.x = -buckleAng;
    animGroup.add(pin);

    const tipAng = buckleAng - 0.34;
    const tip = makeMesh(`strap_tongue_${tag}`, strapTipGeo, matLeather);
    tip.position.set(xPos, L.boltCenterY + (rStrap + 0.006 * S) * Math.sin(tipAng), (rStrap + 0.006 * S) * Math.cos(tipAng));
    tip.rotation.x = -tipAng;
    animGroup.add(tip);

    const keeper = makeMesh(`strap_rear_keeper_${tag}`, rearKeeperGeo, matBrass);
    keeper.position.set(xPos, L.boltCenterY + (rStrap + 0.006 * S) * Math.sin(0.45), -(rStrap + 0.006 * S) * Math.cos(0.45));
    keeper.rotation.x = 0.45;
    animGroup.add(keeper);
  }
  strapGeo.dispose(); buckleFrameGeo.dispose(); bucklePinGeo.dispose(); strapTipGeo.dispose(); rearKeeperGeo.dispose();

  // 4. Hanging Merchant Guild Parchment Tag + Wax Seal + Rune Emblem
  const tagX = L.strapX + 0.068 * S;
  const tagY = L.boltCenterY - L.rBolt * 0.14;
  const tagZ = L.rBolt + 0.032 * S;
  const tagGeo = makeRoundedBox(0.105 * S, 0.135 * S, 0.009 * S, 0.004 * S, 1, 2.4);
  const tagMesh = markNamedPart(makeMesh('merchant_guild_tag', tagGeo, matParchment));
  tagMesh.position.set(tagX, tagY, tagZ);
  tagMesh.rotation.set(-0.22, 0.14, -0.07);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const tagCord = makeStrutBetween(
    'merchant_tag_cord',
    [L.strapX, L.boltCenterY + rStrap * Math.sin(buckleAng - 0.12), rStrap * Math.cos(buckleAng - 0.12)],
    [tagX, tagY + 0.062 * S, tagZ - 0.002 * S],
    0.0045 * S,
    matLeather,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );
  void tagCord;

  const matTagDecal = makeCanvasDecal('mat_merchant_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E7CC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4526';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#4E311B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLAX LINEN', w * 0.5, h * 0.34, w - 48);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#8C4332';
    ctx2d.fillText('GRADE I', w * 0.5, h * 0.54, w - 48);
    ctx2d.strokeStyle = '#6E4526';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.66);
    ctx2d.lineTo(w * 0.76, h * 0.66);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('merchant_tag_label', tagMesh, matTagDecal, [0.094 * S, 0.122 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const waxGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0.002 * S],
    [0.026 * S, 0.007 * S],
    [0.020 * S, 0.010 * S],
    [0, 0.009 * S]
  ], 16);
  const waxMesh = markNamedPart(makeMesh('merchant_wax_seal', waxGeo, matWax));
  waxMesh.position.set(tagX - 0.024 * S, tagY - 0.036 * S, tagZ + 0.009 * S);
  waxMesh.rotation.set(Math.PI * 0.5 - 0.22, 0.0, -0.14);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  const sealRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const sealRune = makeMesh('merchant_seal_rune', sealRuneGeo, matRuneGlow, false);
  sealRune.position.set(tagX - 0.024 * S, tagY - 0.035 * S, tagZ + 0.019 * S);
  sealRune.scale.set(1.0, 1.0, 0.45);
  animGroup.add(sealRune);
  sealRuneGeo.dispose();

  // 5. Optional Carved Artisan Wooden Display Cradle
  if (L.hasWoodenCradle) {
    const arcMax = 1.06;
    const saddleRimY = L.boltCenterY - L.rSaddle * Math.cos(arcMax);
    const cradlePts = [
      [-L.cradleHalfD, 0],
      [L.cradleHalfD, 0],
      [L.cradleTopHalfD, saddleRimY]
    ];
    const arcSteps = 10;
    for (let i = 0; i <= arcSteps; i++) {
      const a = arcMax - (2 * arcMax * i) / arcSteps;
      cradlePts.push([L.rSaddle * Math.sin(a), L.boltCenterY - L.rSaddle * Math.cos(a)]);
    }
    cradlePts.push([-L.cradleTopHalfD, saddleRimY]);

    const cradleFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      cradlePts, L.cradleThick, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ));
    const pinGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const frame = markNamedPart(makeMesh(`wooden_cradle_frame_${sideTag}`, cradleFrameGeo, matWood));
      frame.position.set(sx * L.cradleX, 0, 0);
      animGroup.add(frame);

      for (const sz of [-1, 1]) {
        const pin = makeMesh(`cradle_brass_pin_${sideTag}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
        pin.position.set(sx * (L.cradleX + L.cradleThick * 0.52), 0.042 * S, sz * (L.cradleHalfD * 0.64));
        animGroup.add(pin);
      }
    }
    cradleFrameGeo.dispose();
    pinGeo.dispose();

    const railLen = L.cradleX * 2 + L.cradleThick * 1.45;
    const railGeo = makeRoundedBox(railLen, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const rail = markNamedPart(makeMesh(`wooden_cradle_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matWood));
      rail.position.set(0, 0.042 * S, sz * (L.cradleHalfD * 0.64));
      animGroup.add(rail);
    }
    railGeo.dispose();
  }

  // 6. Optional Tailor Kit (Folded Linen Swatches, Wooden Thread Spool, Brass Shears)
  if (L.hasTailorKit) {
    const swatchX = -(L.apronHalfW + 0.14 * S);
    const swatchZ = L.rBolt + 0.11 * S;
    const swatchW = 0.19 * S;
    const swatchH = 0.040 * S;
    const swatchD = 0.145 * S;

    const swatchGeo = makeRoundedBox(swatchW, swatchH, swatchD, 0.014 * S, 2, 2.3);
    const swatchBot = markNamedPart(makeMesh('folded_linen_swatch_1', swatchGeo, matLinenShade));
    swatchBot.position.set(swatchX, swatchH * 0.5, swatchZ);
    swatchBot.rotation.y = 0.16 + (rand() - 0.5) * 0.06;
    animGroup.add(swatchBot);

    const swatchTop = makeMesh('folded_linen_swatch_2', swatchGeo, matLinen);
    swatchTop.position.set(swatchX + 0.006 * S, swatchH * 1.48, swatchZ - 0.004 * S);
    swatchTop.rotation.y = 0.28 + (rand() - 0.5) * 0.06;
    animGroup.add(swatchTop);
    swatchGeo.dispose();

    const tiePts = [
      [-swatchW * 0.51, swatchH * 0.08, 0],
      [-swatchW * 0.51, swatchH * 1.96, 0],
      [swatchW * 0.51, swatchH * 1.96, 0],
      [swatchW * 0.51, swatchH * 0.08, 0]
    ];
    const tieGeo = makeTaperedTube(tiePts, 0.0065 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
    const tieMesh = makeMesh('folded_swatch_twine', tieGeo, matLeather);
    tieMesh.position.set(swatchX + 0.003 * S, 0, swatchZ);
    tieMesh.rotation.y = 0.22;
    animGroup.add(tieMesh);
    tieGeo.dispose();

    // Wooden Thread Spool with luminous enchanted filament ring
    const spoolX = L.apronHalfW + 0.11 * S;
    const spoolZ = L.rBolt + 0.10 * S;
    const rSpool = 0.044 * S;
    const spoolH = 0.115 * S;
    const spoolWoodGeo = makeLatheProfile([
      [0, 0],
      [rSpool, 0],
      [rSpool, 0.016 * S],
      [rSpool * 0.52, 0.022 * S],
      [rSpool * 0.52, spoolH - 0.022 * S],
      [rSpool, spoolH - 0.016 * S],
      [rSpool, spoolH],
      [0, spoolH]
    ], 18);
    const spoolWood = markNamedPart(makeMesh('tailor_thread_spool', spoolWoodGeo, matWood));
    spoolWood.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolWood);
    spoolWoodGeo.dispose();

    const spoolThreadGeo = makeLatheProfile([
      [rSpool * 0.52, 0.018 * S],
      [rSpool * 0.86, 0.024 * S],
      [rSpool * 0.90, spoolH * 0.5],
      [rSpool * 0.86, spoolH - 0.024 * S],
      [rSpool * 0.52, spoolH - 0.018 * S]
    ], 18);
    const spoolThread = makeMesh('tailor_spool_thread', spoolThreadGeo, matSpoolThread);
    spoolThread.position.set(spoolX, 0, spoolZ);
    animGroup.add(spoolThread);
    spoolThreadGeo.dispose();

    const spoolGlowGeo = new THREE.TorusGeometry(rSpool * 0.91, 0.0055 * S, 6, 18);
    const spoolGlow = makeMesh('tailor_spool_glow_band', spoolGlowGeo, matRuneGlow, false);
    spoolGlow.rotation.x = Math.PI * 0.5;
    spoolGlow.position.set(spoolX, spoolH * 0.5, spoolZ);
    animGroup.add(spoolGlow);
    spoolGlowGeo.dispose();

    // Brass Tailor's Shears resting flat beside the spool
    const shearsX = spoolX + 0.095 * S;
    const shearsZ = spoolZ + 0.095 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.085 * S, -0.008 * S], [0.065 * S, -0.010 * S], [0.095 * S, 0.0], [0.065 * S, 0.010 * S], [-0.085 * S, 0.008 * S]],
      0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const loopGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 6, 14);
    for (const [bIdx, bYaw, bY] of [[1, 0.36, 0.007 * S], [2, 0.04, 0.014 * S]]) {
      const blade = makeMesh(`tailor_shears_blade_${bIdx}`, bladeGeo, matBrass);
      blade.position.set(shearsX, bY, shearsZ);
      blade.rotation.y = bYaw;
      animGroup.add(blade);

      const loop = makeMesh(`tailor_shears_loop_${bIdx}`, loopGeo, matBrass);
      loop.rotation.x = Math.PI * 0.5;
      loop.position.set(
        shearsX - Math.cos(bYaw) * 0.095 * S,
        bY,
        shearsZ + Math.sin(bYaw) * 0.095 * S
      );
      animGroup.add(loop);
    }
    const shearsPin = makeMesh('tailor_shears_pivot_stud', new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.016 * S, 8), matBrass);
    shearsPin.position.set(shearsX, 0.011 * S, shearsZ);
    animGroup.add(shearsPin);
    bladeGeo.dispose();
    loopGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.boltCenterY + L.rBolt, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.016 * S, L.rBolt + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_linen_bolt_main',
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