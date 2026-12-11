// Asset: toy_rubber_duck | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl bath-toy rubber duck with lofted body, smiling bill, glossy eyes, optional sailor hat & swim ring.
// Hardware: static_diorama | bottom-only | 5 presets | day/night LED bath-sensor ring

export const meta = {
  id: 'toy_rubber_duck',
  name: 'Toy Rubber Duck',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_toy', 'buoyant_prop', 'customizable_colorway'],
  sceneTags: ['toy', 'rubber_duck', 'bath', 'casual', 'minigame', 'vinyl_chibi', 'cute'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the duck crown or hat for stacking mini props or status icons',
    slot_1: 'Front chest bow-tie anchor for badges or miniature accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'bubblegum_pink', 'royal_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyPlumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasSailorHat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSwimRing: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Captain Rubber Duck',
      values: { colorway: 'classic_yellow', accentColor: '', bodyPlumpness: 1.0, hasSailorHat: true, hasSwimRing: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classic Bath Duckling',
      values: { colorway: 'classic_yellow', accentColor: '', bodyPlumpness: 0.85, hasSailorHat: false, hasSwimRing: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Pool-Party Duck',
      values: { colorway: 'royal_mint', accentColor: '', bodyPlumpness: 1.20, hasSailorHat: true, hasSwimRing: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glow-LED Bath Duck',
      values: { colorway: 'bubblegum_pink', accentColor: '#00E5FF', bodyPlumpness: 1.05, hasSailorHat: false, hasSwimRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Chubby Pink Captain',
      values: { colorway: 'bubblegum_pink', accentColor: '#FF9E2C', bodyPlumpness: 1.15, hasSailorHat: true, hasSwimRing: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'striped_beach_ball',
    'floating_pool_ring',
    'wooden_bath_caddy',
    'squeaky_whale_toy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup,
    makeLoftSurface, makeLatheProfile, makeSmoothBlob, makeBeveledExtrude,
    makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    buildStylizedEye,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'bubblegum_pink', 'royal_mint'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.20, 1.0);
  const hasSailorHat = options.hasSailorHat !== undefined ? Boolean(options.hasSailorHat) : true;
  const hasSwimRing = options.hasSwimRing !== undefined ? Boolean(options.hasSwimRing) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyPlumpness, hasSailorHat, hasSwimRing, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_yellow: {
      body: '#FFD23F',
      bill: '#FF7B29',
      cloth: '#2F6FD6',
      hatWhite: '#FFF8EB',
      ringPrimary: '#FF5E7E',
      ringStripe: '#FFF8EB',
      blush: '#FF8A80',
      brass: '#D4A24C',
      rubber: '#3A414A',
      glow: '#00E5FF'
    },
    bubblegum_pink: {
      body: '#FF9EBB',
      bill: '#FF9E2C',
      cloth: '#5B4FCF',
      hatWhite: '#FFF6F8',
      ringPrimary: '#38C6D9',
      ringStripe: '#FFF6E5',
      blush: '#FF5E7E',
      brass: '#E2B45A',
      rubber: '#433A4A',
      glow: '#FF3B6B'
    },
    royal_mint: {
      body: '#7AE2C2',
      bill: '#FF8438',
      cloth: '#C93B4B',
      hatWhite: '#F4FBF8',
      ringPrimary: '#FFB830',
      ringStripe: '#FFF8EB',
      blush: '#FF8A80',
      brass: '#D4A24C',
      rubber: '#2E3B3E',
      glow: '#FF9E2C'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);
  const clothHex = resolveHex(accentColor, pal.cloth);

  inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const P = bodyPlumpness;
  const rHead = 0.142 * S;
  const headCenterY = 0.432 * S;
  const headCenterZ = 0.132 * S;
  const neckBaseY = 0.238 * S;
  const neckTopY = 0.345 * S;
  const neckZ = 0.128 * S;
  const bodyHalfW = 0.205 * S * P;
  const bodyBellyY = 0.135 * S;
  const rEye = 0.030 * S;
  const hatTopY = hasSailorHat ? headCenterY + rHead + 0.095 * S : headCenterY + rHead + 0.048 * S;

  const L = strictLayout({
    S, P, rHead, headCenterY, headCenterZ, neckBaseY, neckTopY, neckZ,
    bodyHalfW, bodyBellyY, rEye, hatTopY, hasSailorHat, hasSwimRing
  });

  const matVinyl = makeMat('mat_duck_vinyl', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.02, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18,
    aoMode: 'warm', aoBottom: 0.80, aoTop: 1.04
  });
  const matBill = makeMat('mat_duck_bill', 'secondary_trim', {
    color: pal.bill, roughness: 0.38, metalness: 0.02, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22,
    aoMode: 'warm'
  });
  const matCloth = makeMat('mat_duck_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matHatWhite = makeMat('mat_duck_hat_white', 'cloth_accent', {
    color: pal.hatWhite, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRingMain = makeMat('mat_duck_ring_main', 'primary_surface', {
    color: pal.ringPrimary, roughness: 0.26, metalness: 0.04, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
  });
  const matRingStripe = makeMat('mat_duck_ring_stripe', 'secondary_trim', {
    color: pal.ringStripe, roughness: 0.28, metalness: 0.04, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
  });
  const matBlush = makeMat('mat_duck_blush', 'organic_skin', {
    color: pal.blush, roughness: 0.46, metalness: 0.01
  });
  const matBrass = makeMat('mat_duck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_duck_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_duck_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    const cHex = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_duck_vinyl) matByName.mat_duck_vinyl.color.set(p.body);
    if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
    if (matByName.mat_duck_cloth) matByName.mat_duck_cloth.color.set(cHex);
    if (matByName.mat_duck_hat_white) matByName.mat_duck_hat_white.color.set(p.hatWhite);
    if (matByName.mat_duck_ring_main) matByName.mat_duck_ring_main.color.set(p.ringPrimary);
    if (matByName.mat_duck_ring_stripe) matByName.mat_duck_ring_stripe.color.set(p.ringStripe);
    if (matByName.mat_duck_blush) matByName.mat_duck_blush.color.set(p.blush);
    if (matByName.mat_duck_brass) matByName.mat_duck_brass.color.set(p.brass);
    if (matByName.mat_duck_rubber) matByName.mat_duck_rubber.color.set(p.rubber);
    if (matByName.mat_duck_glow) {
      matByName.mat_duck_glow.color.set(gHex);
      setDayEmissive(matByName.mat_duck_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_duck_glow, gHex, 1.45);
    }
  });

  // 1. Sculpted Vinyl Duck Body (lofted flat-bottomed plump torso with upturned tail)
  const duckSection = [];
  const secPts = 20;
  for (let i = 0; i < secPts; i++) {
    const a = (i / secPts) * Math.PI * 2;
    const cx = Math.cos(a);
    let cy = Math.sin(a);
    if (cy < 0) {
      cy = -Math.pow(Math.abs(cy), 0.78) * 0.88;
    } else {
      cy = Math.pow(cy, 0.96) * 1.04;
    }
    duckSection.push([cx, cy]);
  }

  const bodyPath = [
    [0, 0.258 * S, -0.338 * S],
    [0, 0.172 * S, -0.255 * S],
    [0, 0.132 * S, -0.115 * S],
    [0, 0.128 * S,  0.035 * S],
    [0, 0.156 * S,  0.172 * S],
    [0, 0.196 * S,  0.258 * S],
    [0, 0.214 * S,  0.285 * S]
  ];
  const bodyStations = [
    { t: 0.00, profile: duckSection, scaleX: 0.014 * S,         scaleY: 0.012 * S },
    { t: 0.14, profile: duckSection, scaleX: 0.095 * S * P,     scaleY: 0.072 * S },
    { t: 0.36, profile: duckSection, scaleX: 0.192 * S * P,     scaleY: 0.132 * S },
    { t: 0.56, profile: duckSection, scaleX: L.bodyHalfW,       scaleY: 0.138 * S },
    { t: 0.78, profile: duckSection, scaleX: 0.176 * S * P,     scaleY: 0.134 * S },
    { t: 0.93, profile: duckSection, scaleX: 0.098 * S * P,     scaleY: 0.084 * S },
    { t: 1.00, profile: duckSection, scaleX: 0.014 * S,         scaleY: 0.014 * S }
  ];
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 24, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true, smoothCapNormals: true
  });
  const bodyMesh = markNamedPart(makeMesh('duck_body', bodyGeo, matVinyl));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Underside rubber squeaker base + localized night LED water-sensor ring
  const basePlugGeo = makeLatheProfile([
    [0, 0.0],
    [0.095 * S * P, 0.0],
    [0.105 * S * P, 0.014 * S],
    [0.092 * S * P, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const basePlug = markNamedPart(makeMesh('duck_squeaker_base', basePlugGeo, matRubber));
  basePlug.position.set(0, 0.0, 0.015 * S);
  animGroup.add(basePlug);
  basePlugGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.104 * S * P, 0.010 * S, 8, 22);
  const ledRing = markNamedPart(makeMesh('duck_led_sensor_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, 0.016 * S, 0.015 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // 2. Sculpted Neck & Pear-Shaped Vinyl Head
  const neckGeo = makeLatheProfile([
    [0, 0.0],
    [0.098 * S * P, 0.0],
    [0.084 * S * P, 0.048 * S],
    [0.078 * S,     0.088 * S],
    [0.088 * S,     0.128 * S],
    [0, 0.128 * S]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('duck_neck', neckGeo, matVinyl));
  neckMesh.position.set(0, L.neckBaseY, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, -0.118 * S],
    [0.086 * S, -0.108 * S],
    [0.134 * S, -0.062 * S],
    [0.146 * S, -0.012 * S],
    [0.136 * S,  0.048 * S],
    [0.104 * S,  0.102 * S],
    [0.052 * S,  0.132 * S],
    [0,          0.140 * S]
  ], 24, [1.0, 1.0, 1.06]);
  const headMesh = markNamedPart(makeMesh('duck_head', headGeo, matVinyl));
  headMesh.position.set(0, L.headCenterY, L.headCenterZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Cute twin vinyl crown tufts (peek out behind/under hat or stand proud when hatless)
  const tuft1Geo = makeTaperedTube([
    [0, 0, 0],
    [0.008 * S, 0.036 * S, -0.014 * S],
    [0.012 * S, 0.056 * S, -0.044 * S]
  ], [0.022 * S, 0.015 * S, 0.004 * S], 10, 8);
  const tuft1 = makeMesh('duck_crown_tuft_main', tuft1Geo, matVinyl);
  tuft1.position.set(0.006 * S, L.headCenterY + 0.124 * S, L.headCenterZ - 0.012 * S);
  animGroup.add(tuft1);
  tuft1Geo.dispose();

  const tuft2Geo = makeTaperedTube([
    [0, 0, 0],
    [-0.014 * S, 0.026 * S, -0.016 * S],
    [-0.024 * S, 0.036 * S, -0.042 * S]
  ], [0.016 * S, 0.011 * S, 0.003 * S], 8, 8);
  const tuft2 = makeMesh('duck_crown_tuft_side', tuft2Geo, matVinyl);
  tuft2.position.set(-0.016 * S, L.headCenterY + 0.118 * S, L.headCenterZ - 0.024 * S);
  animGroup.add(tuft2);
  tuft2Geo.dispose();

  // 3. Iconic Sculpted Two-Part Smiling Duck Bill
  const billUpperGeo = makeLoftSurface([
    [0, L.headCenterY - 0.008 * S, L.headCenterZ + 0.115 * S],
    [0, L.headCenterY - 0.014 * S, L.headCenterZ + 0.175 * S],
    [0, L.headCenterY - 0.010 * S, L.headCenterZ + 0.232 * S],
    [0, L.headCenterY - 0.004 * S, L.headCenterZ + 0.258 * S]
  ], [
    { t: 0.00, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.072 * S },
    { t: 0.42, profile: 'd_trim', scaleX: 0.034 * S, scaleY: 0.080 * S },
    { t: 0.82, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.068 * S },
    { t: 1.00, profile: 'd_trim', scaleX: 0.006 * S, scaleY: 0.022 * S }
  ], { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothStep: true, smoothCapNormals: true });
  const billUpper = markNamedPart(makeMesh('duck_bill_upper', billUpperGeo, matBill));
  animGroup.add(billUpper);
  billUpperGeo.dispose();

  const billLowerGeo = makeLoftSurface([
    [0, L.headCenterY - 0.034 * S, L.headCenterZ + 0.108 * S],
    [0, L.headCenterY - 0.038 * S, L.headCenterZ + 0.168 * S],
    [0, L.headCenterY - 0.030 * S, L.headCenterZ + 0.222 * S],
    [0, L.headCenterY - 0.024 * S, L.headCenterZ + 0.242 * S]
  ], [
    { t: 0.00, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.024 * S },
    { t: 0.45, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.020 * S },
    { t: 0.85, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.014 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.014 * S, scaleY: 0.006 * S }
  ], { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true, smoothCapNormals: true });
  const billLower = markNamedPart(makeMesh('duck_bill_lower', billLowerGeo, matBill));
  animGroup.add(billLower);
  billLowerGeo.dispose();

  const nostrilGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const nostril = makeMesh(`duck_nostril_${tag}`, nostrilGeo, matRubber);
    nostril.scale.set(0.85, 0.55, 1.35);
    nostril.position.set(sx * 0.024 * S, L.headCenterY + 0.008 * S, L.headCenterZ + 0.168 * S);
    animGroup.add(nostril);
  }
  nostrilGeo.dispose();

  // 4. Glossy Stylized Eyes, Rosy Cheeks & Expressive Brows
  const cheekGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.22, scaleY: 0.72, scaleZ: 0.45, seed: 3 });
  const browGeo = makeTaperedTube([
    [-0.018 * S, 0, 0],
    [0, 0.007 * S, 0.005 * S],
    [0.018 * S, -0.002 * S, 0]
  ], [0.005 * S, 0.007 * S, 0.004 * S], 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eyeRes = buildStylizedEye(`duck_eye_${tag}`, {
      radius: L.rEye,
      irisColor: '#1E2634',
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.55,
      showLash: false,
      showEyelid: false
    });
    eyeRes.group.position.set(sx * 0.068 * S, L.headCenterY + 0.032 * S, L.headCenterZ + 0.122 * S);
    eyeRes.group.rotation.set(-0.08, sx * 0.42, 0);
    animGroup.add(eyeRes.group);

    const cheek = makeMesh(`duck_cheek_${tag}`, cheekGeo, matBlush);
    cheek.position.set(sx * 0.094 * S, L.headCenterY - 0.018 * S, L.headCenterZ + 0.098 * S);
    cheek.rotation.set(0, sx * 0.65, 0);
    animGroup.add(cheek);

    const brow = makeMesh(`duck_brow_${tag}`, browGeo, matBill);
    brow.position.set(sx * 0.068 * S, L.headCenterY + 0.070 * S, L.headCenterZ + 0.112 * S);
    brow.rotation.set(0, sx * 0.38, sx * -0.14);
    animGroup.add(brow);
  }
  cheekGeo.dispose();
  browGeo.dispose();

  // 5. Sculpted Folded Side Wings + Stepped Feather Layers
  const wingPts = [
    [ 0.125 * S,  0.020 * S],
    [ 0.072 * S,  0.068 * S],
    [-0.035 * S,  0.062 * S],
    [-0.138 * S,  0.025 * S],
    [-0.165 * S, -0.018 * S],
    [-0.105 * S, -0.056 * S],
    [ 0.018 * S, -0.064 * S],
    [ 0.108 * S, -0.038 * S]
  ];
  const wingMainGeo = makeBeveledExtrude(wingPts, 0.038 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2, smoothBevel: true
  });
  const featherTipPts = [
    [ 0.045 * S,  0.022 * S],
    [-0.055 * S,  0.018 * S],
    [-0.072 * S, -0.008 * S],
    [-0.042 * S, -0.026 * S],
    [ 0.040 * S, -0.020 * S]
  ];
  const wingFeatherGeo = makeBeveledExtrude(featherTipPts, 0.020 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wing = markNamedPart(makeMesh(`duck_wing_${tag}`, wingMainGeo, matVinyl));
    wing.position.set(sx * (L.bodyHalfW - 0.018 * S), L.bodyBellyY + 0.024 * S, -0.012 * S);
    wing.rotation.set(0.08, sx * -0.14, sx * 0.16);
    animGroup.add(wing);

    const fTop = makeMesh(`duck_wing_feather_top_${tag}`, wingFeatherGeo, matVinyl);
    fTop.position.set(sx * (L.bodyHalfW + 0.002 * S), L.bodyBellyY + 0.038 * S, -0.088 * S);
    fTop.rotation.set(0.14, sx * -0.22, sx * 0.18);
    animGroup.add(fTop);

    const fBot = makeMesh(`duck_wing_feather_bot_${tag}`, wingFeatherGeo, matVinyl);
    fBot.position.set(sx * (L.bodyHalfW - 0.002 * S), L.bodyBellyY - 0.004 * S, -0.072 * S);
    fBot.rotation.set(-0.06, sx * -0.20, sx * 0.14);
    animGroup.add(fBot);
  }
  wingMainGeo.dispose();
  wingFeatherGeo.dispose();

  // 6. Sculpted 3-Lobe Rear Tail Feathers (Back-3/4 & Top-Down Polish)
  const tailCenterGeo = makeTaperedTube([
    [0, 0.215 * S, -0.275 * S],
    [0, 0.258 * S, -0.328 * S],
    [0, 0.285 * S, -0.358 * S]
  ], [0.036 * S, 0.024 * S, 0.007 * S], 10, 10);
  const tailCenter = markNamedPart(makeMesh('duck_tail_feather_center', tailCenterGeo, matVinyl));
  animGroup.add(tailCenter);
  tailCenterGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const tailSideGeo = makeTaperedTube([
      [sx * 0.028 * S, 0.202 * S, -0.268 * S],
      [sx * 0.056 * S, 0.236 * S, -0.312 * S],
      [sx * 0.074 * S, 0.254 * S, -0.336 * S]
    ], [0.028 * S, 0.018 * S, 0.006 * S], 8, 8);
    const tailSide = makeMesh(`duck_tail_feather_${tag}`, tailSideGeo, matVinyl);
    animGroup.add(tailSide);
    tailSideGeo.dispose();
  }

  // 7. Satin Neck Collar + Chunky 3-Piece Bow Tie & Brass Center Stud
  const collarPts = [];
  const collarN = 18;
  for (let i = 0; i < collarN; i++) {
    const a = (i / collarN) * Math.PI * 2;
    collarPts.push([
      Math.cos(a) * (0.088 * S * (0.5 + 0.5 * P)),
      L.neckBaseY + 0.044 * S - Math.sin(a) * 0.006 * S,
      L.neckZ + Math.sin(a) * 0.090 * S
    ]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 24, 10, { closed: true, profile: 'strap', aspect: 1.5 });
  const collarMesh = markNamedPart(makeMesh('duck_collar_ribbon', collarGeo, matCloth));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bowWingPts = [
    [0, 0.012 * S],
    [0.052 * S, 0.032 * S],
    [0.058 * S, 0.0],
    [0.052 * S, -0.032 * S],
    [0, -0.012 * S]
  ];
  const bowWingGeo = makeBeveledExtrude(bowWingPts, 0.020 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bowLoop = makeMesh(`duck_bowtie_${tag}`, bowWingGeo, matCloth);
    bowLoop.position.set(sx * 0.006 * S, L.neckBaseY + 0.038 * S, L.neckZ + 0.095 * S);
    if (sx < 0) bowLoop.rotation.y = Math.PI;
    animGroup.add(bowLoop);
  }
  bowWingGeo.dispose();

  const bowKnotGeo = makeRoundedBox(0.028 * S, 0.030 * S, 0.026 * S, 0.008 * S, 2, 2.5);
  const bowKnot = markNamedPart(makeMesh('duck_bowtie_knot', bowKnotGeo, matCloth));
  bowKnot.position.set(0, L.neckBaseY + 0.038 * S, L.neckZ + 0.100 * S);
  animGroup.add(bowKnot);
  bowKnotGeo.dispose();

  const bowStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const bowStud = makeMesh('duck_bowtie_stud', bowStudGeo, matBrass);
  bowStud.position.set(0, L.neckBaseY + 0.038 * S, L.neckZ + 0.114 * S);
  animGroup.add(bowStud);
  bowStudGeo.dispose();

  // 8. Optional Structure 1: Jaunty Tilted Sailor Cap (Hero Asymmetry!)
  if (L.hasSailorHat) {
    const hatGroup = makeGroup('duck_sailor_hat_group');
    hatGroup.position.set(0.022 * S, L.headCenterY + 0.122 * S, L.headCenterZ - 0.006 * S);
    hatGroup.rotation.set(-0.08, 0.12, -0.22);
    animGroup.add(hatGroup);

    const hatCrownGeo = makeLatheProfile([
      [0, 0.0],
      [0.088 * S, 0.0],
      [0.096 * S, 0.024 * S],
      [0.084 * S, 0.062 * S],
      [0.048 * S, 0.082 * S],
      [0,         0.088 * S]
    ], 20);
    const hatCrown = markNamedPart(makeMesh('duck_hat_crown', hatCrownGeo, matHatWhite));
    hatGroup.add(hatCrown);
    hatCrownGeo.dispose();

    const hatBrimGeo = new THREE.TorusGeometry(0.094 * S, 0.018 * S, 10, 22);
    const hatBrim = markNamedPart(makeMesh('duck_hat_brim', hatBrimGeo, matHatWhite));
    hatBrim.rotation.x = Math.PI * 0.5;
    hatBrim.position.set(0, 0.016 * S, 0);
    hatGroup.add(hatBrim);
    hatBrimGeo.dispose();

    const hatBandGeo = new THREE.TorusGeometry(0.092 * S, 0.011 * S, 8, 22);
    const hatBand = makeMesh('duck_hat_band', hatBandGeo, matCloth);
    hatBand.rotation.x = Math.PI * 0.5;
    hatBand.position.set(0, 0.032 * S, 0);
    hatGroup.add(hatBand);
    hatBandGeo.dispose();

    const hatPomGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 11 });
    const hatPom = makeMesh('duck_hat_pom', hatPomGeo, matCloth);
    hatPom.position.set(0, 0.092 * S, 0);
    hatGroup.add(hatPom);
    hatPomGeo.dispose();

    const hatBadgeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const hatBadge = makeMesh('duck_hat_emblem', hatBadgeGeo, matBrass);
    hatBadge.scale.set(1.0, 1.15, 0.55);
    hatBadge.position.set(0, 0.042 * S, 0.096 * S);
    hatGroup.add(hatBadge);
    hatBadgeGeo.dispose();

    const hatGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    const hatGem = makeMesh('duck_hat_emblem_gem', hatGemGeo, matGlow, false);
    hatGem.position.set(0, 0.042 * S, 0.105 * S);
    hatGroup.add(hatGem);
    hatGemGeo.dispose();

    for (const [rIdx, rAng] of [[1, -0.22], [2, 0.18]]) {
      const ribGeo = makeTaperedTube([
        [rAng * 0.04 * S, 0.028 * S, -0.092 * S],
        [rAng * 0.08 * S, 0.005 * S, -0.128 * S],
        [rAng * 0.12 * S, -0.028 * S, -0.148 * S]
      ], [0.011 * S, 0.012 * S, 0.009 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
      const rib = makeMesh(`duck_hat_ribbon_${rIdx}`, ribGeo, matCloth);
      hatGroup.add(rib);
      ribGeo.dispose();
    }
  }

  // 9. Optional Structure 2: Inflatable Striped Swim Ring + Air Valve
  if (L.hasSwimRing) {
    const rRingMajor = 0.258 * S;
    const rRingTube = 0.068 * S;
    const ringGroup = makeGroup('duck_swim_ring_group');
    ringGroup.position.set(0, 0.105 * S, -0.010 * S);
    ringGroup.scale.set(P * 0.96, 1.0, 1.16);
    animGroup.add(ringGroup);

    const ringGeo = new THREE.TorusGeometry(rRingMajor, rRingTube, 14, 28);
    const ringMesh = markNamedPart(makeMesh('duck_swim_ring', ringGeo, matRingMain));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringGroup.add(ringMesh);
    ringGeo.dispose();

    const stripeGeo = new THREE.TorusGeometry(rRingMajor, rRingTube + 0.004 * S, 10, 10, Math.PI * 0.18);
    for (let si = 0; si < 4; si++) {
      const stripe = makeMesh(`duck_swim_ring_stripe_${si + 1}`, stripeGeo, matRingStripe);
      stripe.rotation.x = Math.PI * 0.5;
      stripe.rotation.z = si * (Math.PI * 0.5) + 0.25;
      ringGroup.add(stripe);
    }
    stripeGeo.dispose();

    const valveBaseGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.015 * S, 0.020 * S],
      [0.011 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 10);
    const valveBase = makeMesh('duck_swim_ring_valve', valveBaseGeo, matRingStripe);
    valveBase.position.set(-rRingMajor * 0.72, rRingTube * 0.85, -rRingMajor * 0.68);
    ringGroup.add(valveBase);
    valveBaseGeo.dispose();

    const valveCapGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4);
    const valveCap = makeMesh('duck_swim_ring_valve_cap', valveCapGeo, matBrass);
    valveCap.position.set(-rRingMajor * 0.72, rRingTube * 0.85 + 0.023 * S, -rRingMajor * 0.68);
    ringGroup.add(valveCap);
    valveCapGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.hatTopY, L.headCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'hat', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.neckBaseY + 0.038 * S, L.neckZ + 0.118 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_toy_rubber_duck',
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