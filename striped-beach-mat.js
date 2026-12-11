// Asset: striped_beach_mat | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Quilted 7-stripe resort beach mat with woven backing, corner pegs, tassels, bolster pillow & solar lantern kit.

export const meta = {
  id: 'striped_beach_mat',
  name: 'Striped Beach Mat',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lounge_surface', 'customizable_colorway', 'night_lantern'],
  sceneTags: ['beach', 'mat', 'towel', 'summer', 'camping', 'outdoor', 'striped', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center surface of the beach mat for placing picnic baskets, books, or drinks',
    slot_1: 'Upper-left lounge corner slot for small beachside accessories or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastal_coral',
      options: ['coastal_coral', 'nautical_navy', 'tropical_lagoon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.20,
      step: 0.05
    },
    hasRolledPillow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeachKit: {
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
      label: 'Coastal Coral Lounge',
      values: {
        colorway: 'coastal_coral',
        accentColor: '',
        matLength: 1.85,
        hasRolledPillow: true,
        hasBeachKit: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Nautical Mat',
      values: {
        colorway: 'nautical_navy',
        accentColor: '',
        matLength: 1.45,
        hasRolledPillow: false,
        hasBeachKit: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Lagoon Lounger',
      values: {
        colorway: 'tropical_lagoon',
        accentColor: '',
        matLength: 2.20,
        hasRolledPillow: true,
        hasBeachKit: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Twilight Lantern Mat',
      values: {
        colorway: 'nautical_navy',
        accentColor: '#FF9E2C',
        matLength: 1.90,
        hasRolledPillow: true,
        hasBeachKit: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Lagoon Pillow Mat',
      values: {
        colorway: 'tropical_lagoon',
        accentColor: '#00E5FF',
        matLength: 1.70,
        hasRolledPillow: true,
        hasBeachKit: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'striped_beach_umbrella',
    'wicker_picnic_basket',
    'wooden_beach_lounger',
    'insulated_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastal_coral', 'nautical_navy', 'tropical_lagoon'], 'coastal_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 1.45, 2.20, 1.85);
  const hasRolledPillow = options.hasRolledPillow !== undefined ? Boolean(options.hasRolledPillow) : true;
  const hasBeachKit = options.hasBeachKit !== undefined ? Boolean(options.hasBeachKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, matLength, hasRolledPillow, hasBeachKit, nightMode, scale: scaleVal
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
    coastal_coral:   { stripeA: '#E85D4A', stripeB: '#FFF6E5', woven: '#D9BC8C', leather: '#7A4B2A', brass: '#D4A24C', bottle: '#FFB830', frame: '#E85D4A', glow: '#FF9E2C' },
    nautical_navy:   { stripeA: '#244C82', stripeB: '#F7F4EC', woven: '#CBB187', leather: '#5E3A22', brass: '#D8AB54', bottle: '#E85D4A', frame: '#244C82', glow: '#FF9E2C' },
    tropical_lagoon: { stripeA: '#1E8E8E', stripeB: '#FFF8EB', woven: '#DFC596', leather: '#8A5630', brass: '#D4A24C', bottle: '#FF785A', frame: '#1E8E8E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.coastal_coral;
  const glowHex = resolveHex(accentColor, pal.glow);
  const frameHex = resolveHex(accentColor, pal.frame);

  const S = scaleVal;
  const matW = 0.98 * S;
  const matL = matLength * S;
  const baseThick = 0.024 * S;
  const stripeThick = 0.022 * S;
  const stripeOverlap = 0.006 * S;
  const matTopY = baseThick + stripeThick - stripeOverlap;
  const borderPad = 0.036 * S;
  const stripeCount = 7;
  const stripeGap = 0.006 * S;
  const innerW = matW - borderPad * 2;
  const innerL = matL - borderPad * 2;
  const stripeW = (innerW - stripeGap * (stripeCount - 1)) / stripeCount;
  const rBolster = 0.095 * S;
  const bolsterLen = innerW * 0.86;
  const bolsterZ = -matL * 0.5 + borderPad + rBolster + 0.06 * S;
  const bolsterY = matTopY + rBolster * 0.88;
  const rGrommet = 0.020 * S;
  const rPeg = 0.011 * S;
  const rLantern = 0.068 * S;
  const lanternH = 0.22 * S;

  const L = strictLayout({
    S, matW, matL, baseThick, stripeThick, stripeOverlap, matTopY,
    borderPad, stripeCount, stripeGap, innerW, innerL, stripeW,
    rBolster, bolsterLen, bolsterZ, bolsterY, rGrommet, rPeg,
    rLantern, lanternH, hasRolledPillow, hasBeachKit
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStripeA = makeMat('mat_mat_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matStripeB = makeMat('mat_mat_stripe_b', 'primary_surface', {
    color: pal.stripeB, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matWoven = makeMat('mat_mat_woven', 'wood_natural', {
    color: pal.woven, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.65
  });
  const matLeather = makeMat('mat_mat_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.50
  });
  const matBrass = makeMat('mat_mat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBottle = makeMat('mat_beach_bottle', 'secondary_trim', {
    color: pal.bottle, roughness: 0.40, metalness: 0.04
  });
  const matFrame = makeMat('mat_glasses_frame', 'cloth_accent', {
    color: frameHex, roughness: 0.38, metalness: 0.06
  });
  const matLens = makeMat('mat_glasses_lens', 'glass_clear', {
    color: '#1C2430', roughness: 0.10, metalness: 0.30
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastal_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.frame);
    if (matByName.mat_mat_stripe_a) matByName.mat_mat_stripe_a.color.set(p.stripeA);
    if (matByName.mat_mat_stripe_b) matByName.mat_mat_stripe_b.color.set(p.stripeB);
    if (matByName.mat_mat_woven) matByName.mat_mat_woven.color.set(p.woven);
    if (matByName.mat_mat_leather) matByName.mat_mat_leather.color.set(p.leather);
    if (matByName.mat_mat_brass) matByName.mat_mat_brass.color.set(p.brass);
    if (matByName.mat_beach_bottle) matByName.mat_beach_bottle.color.set(p.bottle);
    if (matByName.mat_glasses_frame) matByName.mat_glasses_frame.color.set(fHex);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const backingGeo = makeRoundedBox(L.matW, L.baseThick, L.matL, L.baseThick * 0.42, 2, smoothVal);
  const backingMesh = markNamedPart(makeMesh('mat_woven_backing', backingGeo, matWoven));
  backingMesh.position.set(0, L.baseThick * 0.5, 0);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const stripeGeo = makeRoundedBox(L.stripeW, L.stripeThick, L.innerL, L.stripeThick * 0.44, 2, smoothVal);
  const startX = -L.innerW * 0.5 + L.stripeW * 0.5;
  for (let i = 0; i < L.stripeCount; i++) {
    const isPrimary = i % 2 === 0;
    const stripe = makeMesh(`mat_stripe_${i + 1}`, stripeGeo, isPrimary ? matStripeA : matStripeB);
    stripe.position.set(
      startX + i * (L.stripeW + L.stripeGap),
      L.baseThick - L.stripeOverlap + L.stripeThick * 0.5,
      0
    );
    if (i === 0 || i === 3) markNamedPart(stripe);
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  const rPipe = 0.014 * S;
  const pipeY = L.baseThick + 0.002 * S;
  const sidePipePtsL = [[-L.matW * 0.5, pipeY, -L.matL * 0.5 + 0.015 * S], [-L.matW * 0.5, pipeY, L.matL * 0.5 - 0.015 * S]];
  const sidePipePtsR = [[L.matW * 0.5, pipeY, -L.matL * 0.5 + 0.015 * S], [L.matW * 0.5, pipeY, L.matL * 0.5 - 0.015 * S]];
  const endPipePtsF = [[-L.matW * 0.5 + 0.015 * S, pipeY, L.matL * 0.5], [L.matW * 0.5 - 0.015 * S, pipeY, L.matL * 0.5]];
  const endPipePtsB = [[-L.matW * 0.5 + 0.015 * S, pipeY, -L.matL * 0.5], [L.matW * 0.5 - 0.015 * S, pipeY, -L.matL * 0.5]];
  for (const [pName, pts] of [
    ['mat_piping_l', sidePipePtsL],
    ['mat_piping_r', sidePipePtsR],
    ['mat_piping_f', endPipePtsF],
    ['mat_piping_b', endPipePtsB]
  ]) {
    const pGeo = makeTaperedTube(pts, rPipe, lodSeg(8, 4), lodSeg(8, 6));
    const pMesh = makeMesh(pName, pGeo, matStripeA);
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  const patchGeo = makeRoundedBox(0.088 * S, 0.014 * S, 0.088 * S, 0.005 * S, 1, 2.5);
  const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGrommet, 0.006 * S, 8, lodSeg(14, 8)));
  const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.003 * S, 0.008 * S], [L.rPeg * 0.85, 0.068 * S],
    [L.rPeg * 1.45, 0.074 * S], [L.rPeg * 1.45, 0.088 * S], [0, 0.094 * S]
  ], lodSeg(10, 6)));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.matW * 0.5 - 0.056 * S);
      const cz = sz * (L.matL * 0.5 - 0.056 * S);

      const patch = makeMesh(`mat_corner_patch_${tag}`, patchGeo, matLeather);
      patch.position.set(cx, L.matTopY + 0.003 * S, cz);
      animGroup.add(patch);

      const grom = makeMesh(`mat_corner_grommet_${tag}`, grommetGeo, matBrass);
      grom.rotation.x = Math.PI * 0.5;
      grom.position.set(cx, L.matTopY + 0.011 * S, cz);
      animGroup.add(grom);

      const peg = makeMesh(`mat_anchor_peg_${tag}`, pegGeo, matBrass);
      peg.position.set(cx + sx * 0.008 * S, 0.004 * S, cz + sz * 0.008 * S);
      peg.rotation.set(sz * 0.14, 0, -sx * 0.14);
      animGroup.add(peg);
    }
  }
  patchGeo.dispose();
  grommetGeo.dispose();
  pegGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0.012 * S], [0.016 * S, 0.036 * S],
    [0.010 * S, 0.068 * S], [0.013 * S, 0.078 * S], [0, 0.084 * S]
  ], lodSeg(8, 6));
  const tasselPerEnd = 6;
  const tasselSpanX = L.innerW * 0.86;
  for (const sz of [-1, 1]) {
    const endTag = sz > 0 ? 'f' : 'b';
    for (let t = 0; t < tasselPerEnd; t++) {
      const u = tasselPerEnd > 1 ? t / (tasselPerEnd - 1) - 0.5 : 0;
      const tx = u * tasselSpanX;
      const tassel = makeMesh(`mat_tassel_${endTag}_${t + 1}`, tasselGeo, t % 2 === 0 ? matStripeB : matStripeA);
      tassel.position.set(tx, L.baseThick * 0.56, sz * (L.matL * 0.5 + 0.074 * S));
      tassel.rotation.set(sz * (-Math.PI * 0.5), (rand() - 0.5) * 0.16, 0);
      animGroup.add(tassel);
    }
  }
  tasselGeo.dispose();

  const labelPatchGeo = makeRoundedBox(0.16 * S, 0.010 * S, 0.072 * S, 0.003 * S, 1, 2.6);
  const labelPatch = markNamedPart(makeMesh('mat_resort_label_patch', labelPatchGeo, matLeather));
  labelPatch.position.set(0, L.matTopY + 0.002 * S, L.matL * 0.5 - 0.088 * S);
  animGroup.add(labelPatch);
  labelPatchGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_resort_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripeA;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLARIS CLUB', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 112, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('mat_resort_label', labelPatch, matLabelDecal, [0.142 * S, 0.056 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasRolledPillow) {
    const halfBL = L.bolsterLen * 0.5;
    const bolsterGeo = makeLatheProfile([
      [0, -halfBL],
      [L.rBolster * 0.72, -halfBL + 0.012 * S],
      [L.rBolster * 0.96, -halfBL + 0.055 * S],
      [L.rBolster * 1.03, 0],
      [L.rBolster * 0.96, halfBL - 0.055 * S],
      [L.rBolster * 0.72, halfBL - 0.012 * S],
      [0, halfBL]
    ], lodSeg(18, 12));
    const bolsterMesh = markNamedPart(makeMesh('mat_bolster_pillow', bolsterGeo, matStripeB));
    bolsterMesh.rotation.z = Math.PI * 0.5;
    bolsterMesh.position.set(0, L.bolsterY, L.bolsterZ);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const bandGeo = makeLatheProfile([
      [L.rBolster * 0.96, -0.052 * S],
      [L.rBolster * 1.055, -0.044 * S],
      [L.rBolster * 1.055, 0.044 * S],
      [L.rBolster * 0.96, 0.052 * S]
    ], lodSeg(18, 12));
    const btnGeo = makeLatheProfile([
      [0, -0.014 * S], [0.024 * S, -0.008 * S], [0.024 * S, 0.008 * S], [0, 0.014 * S]
    ], lodSeg(12, 8));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.8));

    for (const [bIdx, bx] of [[1, -L.bolsterLen * 0.27], [2, L.bolsterLen * 0.27]]) {
      const band = makeMesh(`mat_pillow_band_${bIdx}`, bandGeo, matStripeA);
      band.rotation.z = Math.PI * 0.5;
      band.position.set(bx, L.bolsterY, L.bolsterZ);
      animGroup.add(band);

      const strapPts = [];
      const strapR = L.rBolster * 1.08;
      for (let s = 0; s <= 10; s++) {
        const ang = -Math.PI * 0.55 + (s / 10) * Math.PI * 1.1;
        strapPts.push([bx, L.bolsterY + Math.cos(ang) * strapR, L.bolsterZ + Math.sin(ang) * strapR]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.014 * S, lodSeg(14, 8), lodSeg(8, 6), {
        profile: 'strap', aspect: 0.35, widthHint: [1, 0, 0]
      });
      const strap = markNamedPart(makeMesh(`mat_pillow_strap_${bIdx}`, strapGeo, matLeather));
      animGroup.add(strap);
      strapGeo.dispose();

      const buckle = makeMesh(`mat_strap_buckle_${bIdx}`, buckleGeo, matBrass);
      buckle.position.set(bx, L.bolsterY + strapR * 0.78, L.bolsterZ + strapR * 0.72);
      buckle.rotation.x = Math.PI * 0.24;
      animGroup.add(buckle);
    }

    for (const sx of [-1, 1]) {
      const btn = makeMesh(`mat_pillow_button_${sx > 0 ? 'l' : 'r'}`, btnGeo, matStripeA);
      btn.rotation.z = Math.PI * 0.5;
      btn.position.set(sx * (halfBL + 0.004 * S), L.bolsterY, L.bolsterZ);
      animGroup.add(btn);
    }
    bandGeo.dispose();
    btnGeo.dispose();
    buckleGeo.dispose();
  }

  if (L.hasBeachKit) {
    const lx = -L.matW * 0.26;
    const lz = L.matL * 0.24;
    const ly = L.matTopY - 0.006 * S;

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.08, 0.018 * S],
      [L.rLantern * 0.92, 0.044 * S], [0, 0.048 * S]
    ], lodSeg(16, 10)));
    const lBase = markNamedPart(makeMesh('beach_lantern_base', lBaseGeo, matBrass));
    lBase.position.set(lx, ly, lz);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lCoreGeo = makeLatheProfile([
      [0, 0.042 * S], [0.022 * S, 0.056 * S], [0.028 * S, 0.098 * S],
      [0.018 * S, 0.132 * S], [0, 0.142 * S]
    ], lodSeg(12, 8));
    const lCore = markNamedPart(makeMesh('beach_lantern_core', lCoreGeo, matLanternCore, false));
    lCore.position.set(lx, ly, lz);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0.042 * S], [L.rLantern * 0.78, 0.044 * S], [L.rLantern * 0.88, 0.105 * S],
      [L.rLantern * 0.74, 0.158 * S], [0, 0.160 * S]
    ], lodSeg(16, 10));
    const lGlass = makeMesh('beach_lantern_glass', lGlassGeo, matLanternGlass, false);
    lGlass.position.set(lx, ly, lz);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.154 * S], [L.rLantern * 1.12, 0.158 * S], [L.rLantern * 0.78, 0.194 * S],
      [0.024 * S, L.lanternH], [0, L.lanternH + 0.008 * S]
    ], lodSeg(16, 10)));
    const lCap = makeMesh('beach_lantern_cap', lCapGeo, matBrass);
    lCap.position.set(lx, ly, lz);
    animGroup.add(lCap);
    lCapGeo.dispose();

    for (const sx of [-1, 1]) {
      const guard = makeStrutBetween(
        `beach_lantern_guard_${sx > 0 ? 'l' : 'r'}`,
        [lx + sx * L.rLantern * 0.94, ly + 0.036 * S, lz],
        [lx + sx * L.rLantern * 0.96, ly + 0.162 * S, lz],
        0.0055 * S, matBrass, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
      if (sx > 0) markNamedPart(guard);
    }

    const bailPts = [];
    for (let b = 0; b <= 8; b++) {
      const ang = -Math.PI * 0.5 + (b / 8) * Math.PI;
      bailPts.push([lx + Math.sin(ang) * L.rLantern * 0.85, ly + 0.175 * S + Math.cos(ang) * 0.072 * S, lz]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, lodSeg(12, 8), 6);
    const bail = makeMesh('beach_lantern_handle', bailGeo, matBrass);
    animGroup.add(bail);
    bailGeo.dispose();

    const bx = L.matW * 0.24;
    const bz = L.matL * 0.26;
    const bottleH = 0.155 * S;
    const bottleGeo = makeRoundedBox(0.068 * S, bottleH, 0.042 * S, 0.014 * S, 2, 2.4, 0.88);
    const bottleMesh = markNamedPart(makeMesh('beach_sunscreen_bottle', bottleGeo, matBottle));
    bottleMesh.position.set(bx, ly + bottleH * 0.5, bz);
    bottleMesh.rotation.y = -0.32;
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.026 * S], [0.015 * S, 0.030 * S], [0, 0.030 * S]
    ], lodSeg(10, 6));
    const capMesh = makeMesh('beach_sunscreen_cap', capGeo, matStripeB);
    capMesh.position.set(bx, ly + bottleH - 0.004 * S, bz);
    animGroup.add(capMesh);
    capGeo.dispose();

    const matSpfDecal = makeCanvasDecal('mat_spf_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E85D4A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.34, 20, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#244C82';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SPF 50+', w * 0.5, h * 0.72, w - 16);
    }, { width: 128, height: 128, roughness: 0.45, metalness: 0.02 });
    mountSurfaceDecal('beach_sunscreen_label', bottleMesh, matSpfDecal, [0.044 * S, 0.062 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const gx = L.matW * 0.14;
    const gz = L.matL * 0.08;
    const gGroup = K.makeGroup('beach_sunglasses_group');
    gGroup.position.set(gx, L.matTopY + 0.014 * S, gz);
    gGroup.rotation.y = 0.38;
    animGroup.add(gGroup);

    const rimGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.010 * S, 0.008 * S, 1, 2.5);
    const lensGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.012 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const rim = makeMesh(`beach_glasses_rim_${sx > 0 ? 'l' : 'r'}`, rimGeo, matFrame);
      rim.position.set(sx * 0.036 * S, 0, 0);
      gGroup.add(rim);

      const lens = makeMesh(`beach_glasses_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matLens);
      lens.position.set(sx * 0.036 * S, 0, 0.001 * S);
      gGroup.add(lens);

      const armPts = [[sx * 0.062 * S, 0.004 * S, -0.002 * S], [sx * 0.066 * S, 0.002 * S, -0.095 * S], [sx * 0.056 * S, -0.010 * S, -0.118 * S]];
      const armGeo = makeTaperedTube(armPts, 0.0045 * S, 6, 6);
      const arm = makeMesh(`beach_glasses_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matFrame);
      gGroup.add(arm);
      armGeo.dispose();
    }
    const bridgeGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.009 * S, 0.003 * S, 1, 2.4);
    const bridge = markNamedPart(makeMesh('beach_glasses_bridge', bridgeGeo, matFrame));
    bridge.position.set(0, 0.006 * S, 0);
    gGroup.add(bridge);
    rimGeo.dispose();
    lensGeo.dispose();
    bridgeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.matTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.matW * 0.24, L.matTopY, -L.matL * 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_striped_beach_mat',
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