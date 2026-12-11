// Asset: metal_shaker | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized 3-piece Cobbler metal cocktail shaker with removable twist cap, grip sleeve & bar coaster set
export const meta = {
  id: 'metal_shaker',
  name: 'Metal Cocktail Shaker',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'barware_prop', 'customizable_colorway'],
  sceneTags: ['shaker', 'cocktail', 'metal', 'barware', 'kitchen', 'drink', 'food_pack', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor on the metal shaker tin for character hand pickup or bar counter placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_craft', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shakerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasGripBand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoasterAndJigger: {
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
      label: 'Classic Steel Shaker',
      values: { colorway: 'brushed_steel', accentColor: '', shakerHeight: 0.36, hasGripBand: true, hasCoasterAndJigger: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Travel Shaker',
      values: { colorway: 'matte_obsidian', accentColor: '', shakerHeight: 0.28, hasGripBand: false, hasCoasterAndJigger: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Mixologist Set',
      values: { colorway: 'copper_craft', accentColor: '', shakerHeight: 0.44, hasGripBand: true, hasCoasterAndJigger: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Lounge Shaker',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', shakerHeight: 0.38, hasGripBand: true, hasCoasterAndJigger: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Copper Tin',
      values: { colorway: 'copper_craft', accentColor: '#FF9E2C', shakerHeight: 0.40, hasGripBand: false, hasCoasterAndJigger: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'crystal_martini_glass',
    'wooden_bar_tray',
    'ice_bucket_tongs',
    'artisan_syrup_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_craft', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shakerHeight = clamp(options.shakerHeight, 0.28, 0.44, 0.36);
  const hasGripBand = options.hasGripBand !== undefined ? Boolean(options.hasGripBand) : true;
  const hasCoasterAndJigger = options.hasCoasterAndJigger !== undefined ? Boolean(options.hasCoasterAndJigger) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shakerHeight, hasGripBand, hasCoasterAndJigger, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C2CDD8', trim: '#D4A24C', grip: '#3A414A', coaster: '#8B5A32', glow: '#00E5FF', badgeBg: '#1E2530'
    },
    copper_craft: {
      metal: '#D0835A', trim: '#E6B84C', grip: '#5A3A22', coaster: '#6E4726', glow: '#FF9E2C', badgeBg: '#2C1B12'
    },
    matte_obsidian: {
      metal: '#464F5B', trim: '#B8C4D0', grip: '#2B3038', coaster: '#7A5434', glow: '#00E5FF', badgeBg: '#161B22'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const coasterH = hasCoasterAndJigger ? 0.018 * S : 0;
  const baseY = hasCoasterAndJigger ? coasterH - 0.002 * S : 0;
  const shakerX = hasCoasterAndJigger ? -0.028 * S : 0;
  const totalH = shakerHeight * S;
  const bodyH = totalH * 0.62;
  const shoulderH = totalH * 0.21;
  const capH = totalH * 0.17;
  const rBase = 0.044 * S;
  const rBelly = 0.064 * S;
  const rShoulder = 0.066 * S;
  const rNeck = 0.032 * S;
  const rCapTop = 0.028 * S;
  const rCoaster = 0.148 * S;
  const rJigger = 0.028 * S;
  const jiggerH = 0.108 * S;
  const jiggerX = 0.094 * S;
  const jiggerZ = 0.022 * S;
  const capPivotY = bodyH + shoulderH;

  const L = strictLayout({
    S, coasterH, baseY, shakerX, totalH, bodyH, shoulderH, capH,
    rBase, rBelly, rShoulder, rNeck, rCapTop, rCoaster, rJigger, jiggerH, jiggerX, jiggerZ, capPivotY
  });

  const matMetal = makeMat('mat_shaker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matTrim = makeMat('mat_shaker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_shaker_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matCoaster = makeMat('mat_shaker_coaster', 'wood_natural', {
    color: pal.coaster, roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matGlow = makeMat('mat_shaker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shaker_metal) matByName.mat_shaker_metal.color.set(p.metal);
    if (matByName.mat_shaker_trim) matByName.mat_shaker_trim.color.set(p.trim);
    if (matByName.mat_shaker_grip) matByName.mat_shaker_grip.color.set(p.grip);
    if (matByName.mat_shaker_coaster) matByName.mat_shaker_coaster.color.set(p.coaster);
    if (matByName.mat_shaker_glow) {
      matByName.mat_shaker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shaker_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_shaker_glow, gHex, 1.35);
    }
  });

  const evalBodyR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.bodyH));
    return L.rBase + (L.rBelly - L.rBase) * Math.pow(u, 0.82);
  };

  if (hasCoasterAndJigger) {
    const coasterGeo = makeLatheProfile([
      [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, L.coasterH * 0.35],
      [L.rCoaster, L.coasterH * 0.88], [L.rCoaster * 0.92, L.coasterH],
      [L.rCoaster * 0.86, L.coasterH * 0.86], [0, L.coasterH * 0.86]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('shaker_bar_coaster', coasterGeo, matCoaster)));
    coasterGeo.dispose();

    const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCoaster * 0.95, L.coasterH * 0.20], [L.rCoaster + 0.005 * S, L.coasterH * 0.25],
      [L.rCoaster + 0.005 * S, L.coasterH * 0.82], [L.rCoaster * 0.95, L.coasterH * 0.88]
    ], 24));
    animGroup.add(makeMesh('shaker_coaster_rim', coasterRimGeo, matTrim));
    coasterRimGeo.dispose();

    const glowRingGeo = makeLatheProfile([
      [L.rCoaster * 0.87, L.coasterH * 0.88], [L.rCoaster * 0.91, L.coasterH * 0.88],
      [L.rCoaster * 0.91, L.coasterH * 1.03], [L.rCoaster * 0.87, L.coasterH * 1.03]
    ], 24);
    animGroup.add(makeMesh('shaker_coaster_glow_ring', glowRingGeo, matGlow, false));
    glowRingGeo.dispose();

    const jiggerGeo = makeLatheProfile([
      [0, 0], [L.rJigger * 0.80, 0], [L.rJigger * 0.84, L.jiggerH * 0.06],
      [L.rJigger * 0.42, L.jiggerH * 0.42], [L.rJigger * 0.42, L.jiggerH * 0.50],
      [L.rJigger, L.jiggerH * 0.96], [L.rJigger * 1.05, L.jiggerH],
      [L.rJigger * 0.88, L.jiggerH], [L.rJigger * 0.72, L.jiggerH * 0.80], [0, L.jiggerH * 0.76]
    ], 18);
    const jiggerMesh = markNamedPart(makeMesh('shaker_jigger_body', jiggerGeo, matMetal));
    jiggerMesh.position.set(L.jiggerX, L.baseY, L.jiggerZ);
    animGroup.add(jiggerMesh);
    jiggerGeo.dispose();

    const jiggerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rJigger * 0.40, L.jiggerH * 0.41], [L.rJigger * 0.54, L.jiggerH * 0.43],
      [L.rJigger * 0.54, L.jiggerH * 0.51], [L.rJigger * 0.40, L.jiggerH * 0.53]
    ], 16));
    const jiggerBand = makeMesh('shaker_jigger_waist_ring', jiggerBandGeo, matTrim);
    jiggerBand.position.set(L.jiggerX, L.baseY, L.jiggerZ);
    animGroup.add(jiggerBand);
    jiggerBandGeo.dispose();

    const jiggerCupGeo = makeLatheProfile([
      [0, L.jiggerH * 0.78], [L.rJigger * 0.74, L.jiggerH * 0.80],
      [L.rJigger * 0.74, L.jiggerH * 0.84], [0, L.jiggerH * 0.82]
    ], 16);
    const jiggerCup = makeMesh('shaker_jigger_inner_cap', jiggerCupGeo, matGrip);
    jiggerCup.position.set(L.jiggerX, L.baseY, L.jiggerZ);
    animGroup.add(jiggerCup);
    jiggerCupGeo.dispose();
  }

  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.90, 0], [L.rBase * 0.94, 0.009 * S], [0, 0.009 * S]
  ], 20);
  const padMesh = makeMesh('shaker_bottom_pad', padGeo, matGrip);
  padMesh.position.set(L.shakerX, L.baseY, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.007 * S], [L.rBase * 0.98, 0.007 * S], [L.rBase * 1.04, 0.022 * S],
    [L.rBase * 1.01, 0.032 * S], [0, 0.032 * S]
  ], 22));
  const skirtMesh = makeMesh('shaker_base_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(L.shakerX, L.baseY, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const tinPts = [[0, 0.018 * S], [L.rBase, 0.018 * S]];
  for (let i = 1; i <= 8; i++) {
    const y = 0.018 * S + (i / 8) * (L.bodyH - 0.018 * S);
    tinPts.push([evalBodyR(y), y]);
  }
  tinPts.push([L.rBelly * 1.02, L.bodyH], [0, L.bodyH]);
  const tinGeo = makeLatheProfile(tinPts, 24);
  const tinMesh = markNamedPart(makeMesh('shaker_body_tin', tinGeo, matMetal));
  tinMesh.position.set(L.shakerX, L.baseY, 0);
  animGroup.add(tinMesh);
  tinGeo.dispose();

  const lowBeadY = L.bodyH * 0.22;
  const lowBeadR = evalBodyR(lowBeadY);
  const lowBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [lowBeadR - 0.002 * S, lowBeadY - 0.006 * S], [lowBeadR + 0.005 * S, lowBeadY - 0.004 * S],
    [lowBeadR + 0.005 * S, lowBeadY + 0.004 * S], [lowBeadR - 0.002 * S, lowBeadY + 0.006 * S]
  ], 22));
  const lowBead = makeMesh('shaker_waist_bead_low', lowBeadGeo, matTrim);
  lowBead.position.set(L.shakerX, L.baseY, 0);
  animGroup.add(lowBead);
  lowBeadGeo.dispose();

  const highBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.96, L.bodyH - 0.012 * S], [L.rShoulder + 0.006 * S, L.bodyH - 0.006 * S],
    [L.rShoulder + 0.006 * S, L.bodyH + 0.008 * S], [L.rShoulder * 0.95, L.bodyH + 0.012 * S]
  ], 24));
  const highBead = makeMesh('shaker_waist_bead_high', highBeadGeo, matTrim);
  highBead.position.set(L.shakerX, L.baseY, 0);
  animGroup.add(highBead);
  highBeadGeo.dispose();

  const shoulderGeo = makeLatheProfile([
    [0, L.bodyH - 0.004 * S], [L.rShoulder, L.bodyH - 0.004 * S],
    [L.rShoulder * 0.99, L.bodyH + L.shoulderH * 0.22],
    [L.rShoulder * 0.84, L.bodyH + L.shoulderH * 0.54],
    [L.rShoulder * 0.62, L.bodyH + L.shoulderH * 0.82],
    [L.rNeck * 1.08, L.bodyH + L.shoulderH * 0.96],
    [L.rNeck, L.bodyH + L.shoulderH], [0, L.bodyH + L.shoulderH]
  ], 24);
  const shoulderMesh = markNamedPart(makeMesh('shaker_shoulder_dome', shoulderGeo, matMetal));
  shoulderMesh.position.set(L.shakerX, L.baseY, 0);
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNeck * 0.94, L.bodyH + L.shoulderH - 0.010 * S],
    [L.rNeck * 1.18, L.bodyH + L.shoulderH - 0.006 * S],
    [L.rNeck * 1.18, L.bodyH + L.shoulderH + 0.006 * S],
    [L.rNeck * 0.94, L.bodyH + L.shoulderH + 0.008 * S]
  ], 20));
  const neckCollar = makeMesh('shaker_strainer_neck', neckCollarGeo, matTrim);
  neckCollar.position.set(L.shakerX, L.baseY, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [L.shakerX, L.baseY + L.capPivotY, 0], {
    role: 'cap_twist',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const capBodyGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rNeck * 1.04, -0.014 * S], [L.rNeck * 1.06, 0.004 * S],
    [L.rCapTop * 1.04, L.capH * 0.84], [L.rCapTop * 0.92, L.capH], [0, L.capH]
  ], 22);
  capPivot.add(markNamedPart(makeMesh('shaker_cap_body', capBodyGeo, matMetal)));
  capBodyGeo.dispose();

  const capLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCapTop * 0.88, L.capH - 0.008 * S], [L.rCapTop * 1.10, L.capH - 0.005 * S],
    [L.rCapTop * 1.10, L.capH + 0.003 * S], [L.rCapTop * 0.86, L.capH + 0.005 * S]
  ], 20));
  capPivot.add(makeMesh('shaker_cap_lip', capLipGeo, matTrim));
  capLipGeo.dispose();

  const capFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.capH - 0.002 * S], [L.rCapTop * 0.68, L.capH - 0.002 * S],
    [L.rCapTop * 0.58, L.capH + 0.008 * S], [0, L.capH + 0.011 * S]
  ], 16));
  capPivot.add(makeMesh('shaker_cap_finial', capFinialGeo, matTrim));
  capFinialGeo.dispose();

  const fluteGeo = makeRoundedBox(0.007 * S, L.capH * 0.68, 0.007 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rFlute = (L.rNeck + L.rCapTop) * 0.50;
    const flute = makeMesh(`shaker_cap_flute_${i + 1}`, fluteGeo, matTrim);
    flute.position.set(Math.sin(ang) * rFlute, L.capH * 0.45, Math.cos(ang) * rFlute);
    flute.rotation.y = ang;
    capPivot.add(flute);
  }
  fluteGeo.dispose();

  if (hasGripBand) {
    const gY0 = L.bodyH * 0.30;
    const gY1 = L.bodyH * 0.78;
    const gripPts = [];
    for (let i = 0; i <= 6; i++) {
      const y = gY0 + (i / 6) * (gY1 - gY0);
      gripPts.push([evalBodyR(y) + 0.005 * S, y]);
    }
    gripPts.unshift([evalBodyR(gY0) - 0.002 * S, gY0]);
    gripPts.push([evalBodyR(gY1) - 0.002 * S, gY1]);
    const gripGeo = makeLatheProfile(gripPts, 24);
    const gripMesh = markNamedPart(makeMesh('shaker_grip_sleeve', gripGeo, matGrip));
    gripMesh.position.set(L.shakerX, L.baseY, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const rBot = evalBodyR(gY0);
    const botTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBot - 0.001 * S, gY0 - 0.005 * S], [rBot + 0.008 * S, gY0 - 0.003 * S],
      [rBot + 0.008 * S, gY0 + 0.007 * S], [rBot - 0.001 * S, gY0 + 0.008 * S]
    ], 22));
    const botTrim = makeMesh('shaker_grip_trim_bot', botTrimGeo, matTrim);
    botTrim.position.set(L.shakerX, L.baseY, 0);
    animGroup.add(botTrim);
    botTrimGeo.dispose();

    const rTop = evalBodyR(gY1);
    const topTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rTop - 0.001 * S, gY1 - 0.007 * S], [rTop + 0.008 * S, gY1 - 0.006 * S],
      [rTop + 0.008 * S, gY1 + 0.004 * S], [rTop - 0.001 * S, gY1 + 0.006 * S]
    ], 22));
    const topTrim = makeMesh('shaker_grip_trim_top', topTrimGeo, matTrim);
    topTrim.position.set(L.shakerX, L.baseY, 0);
    animGroup.add(topTrim);
    topTrimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const rivetY = (gY0 + gY1) * 0.5;
    const rivetR = evalBodyR(rivetY) + 0.0055 * S;
    for (const [idx, deg] of [[1, 65], [2, -65], [3, 130], [4, -130]]) {
      const rad = (deg * Math.PI) / 180;
      const rivet = makeMesh(`shaker_grip_rivet_${idx}`, rivetGeo, matTrim);
      rivet.position.set(L.shakerX + Math.sin(rad) * rivetR, L.baseY + rivetY, Math.cos(rad) * rivetR);
      animGroup.add(rivet);
    }
    rivetGeo.dispose();
  }

  const badgeY = L.bodyH * 0.56;
  const badgeR = evalBodyR(badgeY) + (hasGripBand ? 0.006 * S : 0.002 * S);
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.014 * S, 0.016 * S, 2, 2.4));
  const badgeMesh = markNamedPart(makeMesh('shaker_front_emblem_frame', badgeGeo, matTrim));
  badgeMesh.position.set(L.shakerX, L.baseY + badgeY, badgeR - 0.003 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_shaker_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24oz', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CRAFT', w * 0.5, h * 0.70, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('shaker_front_emblem_decal', badgeMesh, matBadgeDecal, [0.036 * S, 0.036 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const backBarY = L.bodyH * 0.54;
  const backBarR = evalBodyR(backBarY) + (hasGripBand ? 0.005 * S : 0.002 * S);
  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.42, 0.010 * S, 0.003 * S, 1, 2.5));
  const backBar = makeMesh('shaker_back_scale_bar', backBarGeo, matTrim);
  backBar.position.set(L.shakerX, L.baseY + backBarY, -(backBarR - 0.002 * S));
  animGroup.add(backBar);
  backBarGeo.dispose();

  const tickGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.008 * S, 0.0015 * S, 1, 2.4);
  for (const [ti, frac] of [[1, 0.40], [2, 0.54], [3, 0.68]]) {
    const ty = L.bodyH * frac;
    const tr = evalBodyR(ty) + (hasGripBand ? 0.006 * S : 0.003 * S);
    const tick = makeMesh(`shaker_back_tick_${ti}`, tickGeo, matMetal);
    tick.position.set(L.shakerX, L.baseY + ty, -(tr - 0.001 * S));
    animGroup.add(tick);
  }
  tickGeo.dispose();

  addSocket('pickup_center', animGroup, [L.shakerX, L.baseY + L.bodyH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_shaker_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}