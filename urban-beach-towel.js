// Asset: urban_beach_towel | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Plush terry urban beach towel with woven fringe, corner weights, rolled headrest bolster, and rooftop club gear.
// Rig: static_diorama (bottom-only floor contact, localized night LED accents, 3 top placement sockets).

export const meta = {
  id: 'urban_beach_towel',
  name: 'Urban Beach Towel',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'surface_prop_holder', 'customizable_colorway'],
  sceneTags: ['beach', 'towel', 'urban', 'holiday', 'summer', 'rooftop', 'resort', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center surface of the towel for placing bags, magazines, or small props',
    slot_1: 'Front-left towel surface slot for drinks or handheld pickups',
    slot_2: 'Front-right towel surface slot for personal accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_coral',
      options: ['sunset_coral', 'concrete_cobalt', 'mint_rooftop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.75,
      min: 1.35,
      max: 2.10,
      step: 0.05
    },
    hasBeachGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBolsterRoll: {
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
      label: 'Sunset Coral Club Set',
      values: { colorway: 'sunset_coral', accentColor: '', towelLength: 1.75, hasBeachGear: true, hasBolsterRoll: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Flat Towel',
      values: { colorway: 'concrete_cobalt', accentColor: '', towelLength: 1.35, hasBeachGear: false, hasBolsterRoll: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rooftop Lounger Mat',
      values: { colorway: 'mint_rooftop', accentColor: '', towelLength: 2.10, hasBeachGear: true, hasBolsterRoll: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pool Lounge Glow',
      values: { colorway: 'concrete_cobalt', accentColor: '#00E5FF', towelLength: 1.80, hasBeachGear: true, hasBolsterRoll: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unrolled Streetwear Towel',
      values: { colorway: 'mint_rooftop', accentColor: '#FF9E2C', towelLength: 1.60, hasBeachGear: true, hasBolsterRoll: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_beach_umbrella',
    'insulated_beach_cooler',
    'rooftop_sling_chair',
    'woven_beach_tote_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_coral', 'concrete_cobalt', 'mint_rooftop'], 'sunset_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelLength = clamp(options.towelLength, 1.35, 2.10, 1.75);
  const hasBeachGear = options.hasBeachGear !== undefined ? Boolean(options.hasBeachGear) : true;
  const hasBolsterRoll = options.hasBolsterRoll !== undefined ? Boolean(options.hasBolsterRoll) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towelLength, hasBeachGear, hasBolsterRoll, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunset_coral: {
      fabric: '#F6EADF',
      stripe: '#E25B4B',
      trim: '#2D3440',
      gear: '#F29D4B',
      leather: '#6B4429',
      metal: '#D4A24C',
      led: '#FF9E2C'
    },
    concrete_cobalt: {
      fabric: '#E6EAEE',
      stripe: '#2F6FD6',
      trim: '#2B303A',
      gear: '#3A414A',
      leather: '#5A3A22',
      metal: '#B8C4D0',
      led: '#00E5FF'
    },
    mint_rooftop: {
      fabric: '#EFF6F0',
      stripe: '#3B9C78',
      trim: '#323E48',
      gear: '#F4C6A8',
      leather: '#7A5033',
      metal: '#D4A24C',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_coral;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const towelW = 0.88 * S;
  const towelL = towelLength * S;
  const towelH = 0.028 * S;
  const rBolster = 0.086 * S;
  const bolsterLen = towelW * 0.78;
  const bolsterZ = -towelL * 0.5 + rBolster + 0.10 * S;
  const rTumbler = 0.043 * S;
  const rSunscreen = 0.030 * S;
  const rFringe = 0.0085 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, towelW, towelL, towelH, rBolster, bolsterLen, bolsterZ,
    rTumbler, rSunscreen, rFringe, smooth, hasBeachGear, hasBolsterRoll
  });

  const matFabric = makeMat('mat_towel_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_towel_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_towel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'cloth'
  });
  const matGear = makeMat('mat_gear_body', 'primary_surface', {
    color: pal.gear, roughness: 0.42, metalness: 0.06
  });
  const matLeather = makeMat('mat_strap_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#1C2530', roughness: 0.10, metalness: 0.35
  });
  const matLed = makeMat('mat_led_glow', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.4 : 0.14,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_coral;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_towel_fabric) matByName.mat_towel_fabric.color.set(p.fabric);
    if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(p.stripe);
    if (matByName.mat_towel_trim) matByName.mat_towel_trim.color.set(p.trim);
    if (matByName.mat_gear_body) matByName.mat_gear_body.color.set(p.gear);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_led_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_led_glow, gHex, 1.4);
    }
  });

  const towelGeo = makeRoundedBox(L.towelW, L.towelH, L.towelL, L.towelH * 0.42, {
    segments: 3, smoothness: L.smooth
  });
  const towelMesh = markNamedPart(makeMesh('towel_body', towelGeo, matFabric));
  towelMesh.position.set(0, L.towelH * 0.5, 0);
  animGroup.add(towelMesh);
  towelGeo.dispose();

  const hemXGeo = makeTaperedTube(
    [[-L.towelW * 0.48, 0, 0], [0, 0, 0], [L.towelW * 0.48, 0, 0]],
    0.011 * S, 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const hem = makeMesh(`towel_hem_${tag}`, hemXGeo, matStripe);
    hem.position.set(0, L.towelH * 0.62, sz * (L.towelL * 0.5 - 0.012 * S));
    animGroup.add(hem);
  }
  hemXGeo.dispose();

  const hemZGeo = makeTaperedTube(
    [[0, 0, -L.towelL * 0.48], [0, 0, 0], [0, 0, L.towelL * 0.48]],
    0.010 * S, 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }
  );
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const hem = makeMesh(`towel_hem_${tag}`, hemZGeo, matTrim);
    hem.position.set(sx * (L.towelW * 0.5 - 0.010 * S), L.towelH * 0.60, 0);
    animGroup.add(hem);
  }
  hemZGeo.dispose();

  const stripeGeo = makeRoundedBox(L.towelW * 0.92, 0.008 * S, 0.095 * S, 0.003 * S, 1, 2.4);
  for (const [idx, sz] of [[1, 1], [2, -1]]) {
    const band = makeMesh(`towel_terry_band_${idx}`, stripeGeo, matStripe);
    band.position.set(0, L.towelH + 0.001 * S, sz * (L.towelL * 0.5 - 0.14 * S));
    animGroup.add(band);
  }
  stripeGeo.dispose();

  const fringeCount = 6;
  const fringeSpan = L.towelW * 0.80;
  for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
    for (let i = 0; i < fringeCount; i++) {
      const u = fringeCount > 1 ? i / (fringeCount - 1) - 0.5 : 0;
      const fx = u * fringeSpan;
      const wobble = (rand() - 0.5) * 0.022 * S;
      const z0 = sz * (L.towelL * 0.5 - 0.014 * S);
      const z1 = sz * (L.towelL * 0.5 + 0.042 * S);
      const z2 = sz * (L.towelL * 0.5 + 0.094 * S);
      const fGeo = makeTaperedTube(
        [[fx, L.towelH * 0.45, z0], [fx + wobble * 0.5, L.rFringe * 1.15, z1], [fx + wobble, L.rFringe * 1.05, z2]],
        [L.rFringe * 0.9, L.rFringe * 1.15, L.rFringe * 0.72],
        6, 6, { capEnds: true }
      );
      const tassel = makeMesh(`towel_fringe_${endTag}_${i + 1}`, fGeo, i % 2 === 0 ? matFabric : matStripe);
      animGroup.add(tassel);
      fGeo.dispose();
    }
  }

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.5));
  const clipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.5));
  const pipGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.towelW * 0.5 - 0.048 * S);
      const cz = sz * (L.towelL * 0.5 - 0.048 * S);
      const clip = makeMesh(`towel_corner_weight_${cTag}`, clipGeo, matTrim);
      clip.position.set(cx, L.towelH + 0.006 * S, cz);
      animGroup.add(clip);

      const cap = makeMesh(`towel_weight_plate_${cTag}`, clipCapGeo, matMetal);
      cap.position.set(cx, L.towelH + 0.018 * S, cz);
      animGroup.add(cap);

      const pip = makeMesh(`towel_weight_led_${cTag}`, pipGeo, matLed, false);
      pip.position.set(cx, L.towelH + 0.023 * S, cz);
      animGroup.add(pip);
    }
  }
  clipGeo.dispose();
  clipCapGeo.dispose();
  pipGeo.dispose();

  const matPrintDecal = makeCanvasDecal('mat_towel_urban_print', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.fabric;
    ctx2d.fillRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.stripe;
    for (let i = 0; i < 4; i++) {
      const sx = 54 + i * 108;
      ctx2d.fillRect(sx, 48, 34, h - 96);
    }

    ctx2d.fillStyle = pal.fabric;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 118, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.fillStyle = pal.gear;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, 56, Math.PI, 0);
    ctx2d.fill();

    ctx2d.fillStyle = pal.stripe;
    for (let j = 0; j < 3; j++) {
      ctx2d.fillRect(w * 0.5 - 68 + j * 10, h * 0.49 + j * 16, 136 - j * 20, 9);
    }

    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('URBAN CLUB // 08', w * 0.5, h * 0.80, w * 0.72);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

  mountSurfaceDecal('towel_urban_print', towelMesh, matPrintDecal, [L.towelW * 0.82, L.towelL * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  let bolsterGroup = null;
  if (L.hasBolsterRoll) {
    bolsterGroup = markNamedPart(makeGroup('towel_bolster_group'));
    bolsterGroup.position.set(0, L.towelH + L.rBolster - 0.008 * S, L.bolsterZ);
    animGroup.add(bolsterGroup);

    const halfB = L.bolsterLen * 0.5;
    const rollGeo = makeLatheProfile([
      [0, -halfB],
      [L.rBolster * 0.84, -halfB],
      [L.rBolster * 0.98, -halfB + 0.024 * S],
      [L.rBolster, 0],
      [L.rBolster * 0.98, halfB - 0.024 * S],
      [L.rBolster * 0.84, halfB],
      [0, halfB]
    ], 18);
    const rollMesh = markNamedPart(makeMesh('towel_bolster_roll', rollGeo, matStripe));
    rollMesh.rotation.z = -Math.PI * 0.5;
    bolsterGroup.add(rollMesh);
    rollGeo.dispose();

    const spiralGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rBolster * 0.56, -0.008 * S],
      [L.rBolster * 0.60, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`towel_bolster_spiral_${sTag}`, spiralGeo, matFabric);
      cap.rotation.z = -Math.PI * 0.5;
      cap.position.set(sx * (halfB + 0.002 * S), 0, 0);
      bolsterGroup.add(cap);
    }
    spiralGeo.dispose();

    const strapPts = [];
    const segStrap = 16;
    const rStrap = L.rBolster + 0.006 * S;
    for (let k = 0; k < segStrap; k++) {
      const ang = (k / segStrap) * Math.PI * 2;
      strapPts.push([0, Math.sin(ang) * rStrap, Math.cos(ang) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 16, 6, {
      closed: true, profile: 'strap', aspect: 0.42, normalHint: [1, 0, 0]
    });
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * (L.bolsterLen * 0.28);
      const strap = makeMesh(`towel_bolster_strap_${sTag}`, strapGeo, matLeather);
      strap.position.set(bx, 0, 0);
      bolsterGroup.add(strap);

      const buckle = makeMesh(`towel_bolster_buckle_${sTag}`, buckleGeo, matMetal);
      buckle.position.set(bx, L.rBolster * 0.46, rStrap + 0.004 * S);
      buckle.rotation.x = -0.45;
      bolsterGroup.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();
  }

  if (L.hasBeachGear) {
    // 1. Insulated Urban Tumbler (right-mid)
    const tumblerGroup = markNamedPart(makeGroup('urban_tumbler_group'));
    tumblerGroup.position.set(-L.towelW * 0.28, L.towelH - 0.002 * S, -L.towelL * 0.04);
    animGroup.add(tumblerGroup);

    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rTumbler * 0.78, 0],
      [L.rTumbler * 0.84, 0.04 * S],
      [L.rTumbler, 0.165 * S],
      [L.rTumbler * 0.94, 0.185 * S],
      [0, 0.185 * S]
    ], 16);
    tumblerGroup.add(makeMesh('tumbler_body', cupGeo, matMetal));
    cupGeo.dispose();

    const sleeveGeo = makeLatheProfile([
      [0, 0.055 * S],
      [L.rTumbler * 0.96, 0.055 * S],
      [L.rTumbler * 1.04, 0.125 * S],
      [0, 0.125 * S]
    ], 16);
    tumblerGroup.add(makeMesh('tumbler_sleeve', sleeveGeo, matGear));
    sleeveGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0.182 * S],
      [L.rTumbler * 1.03, 0.182 * S],
      [L.rTumbler * 1.01, 0.204 * S],
      [0, 0.204 * S]
    ], 16);
    tumblerGroup.add(makeMesh('tumbler_lid', lidGeo, matTrim));
    lidGeo.dispose();

    const strawGeo = makeTaperedTube(
      [[0, 0.195 * S, 0], [0.008 * S, 0.255 * S, 0.010 * S]],
      0.0055 * S, 6, 6, { capEnds: true }
    );
    tumblerGroup.add(makeMesh('tumbler_straw', strawGeo, matGear));
    strawGeo.dispose();

    // 2. Mini Urban Bluetooth Speaker (left-mid, localized night LED ring)
    const speakerGroup = markNamedPart(makeGroup('urban_speaker_group'));
    speakerGroup.position.set(L.towelW * 0.27, L.towelH + 0.034 * S, -L.towelL * 0.08);
    speakerGroup.rotation.y = -0.36;
    animGroup.add(speakerGroup);

    const spkBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      0.135 * S, 0.072 * S, 0.064 * S, 0.012 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }
    ));
    speakerGroup.add(makeMesh('speaker_housing', spkBodyGeo, matTrim));
    spkBodyGeo.dispose();

    const spkGrilleGeo = makeRoundedBox(0.106 * S, 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const spkGrille = makeMesh('speaker_grille', spkGrilleGeo, matMetal);
    spkGrille.position.set(0, 0, 0.024 * S);
    speakerGroup.add(spkGrille);
    spkGrilleGeo.dispose();

    const spkLedGeo = new THREE.TorusGeometry(0.017 * S, 0.0035 * S, 6, 14);
    const spkLed = makeMesh('speaker_led_ring', spkLedGeo, matLed, false);
    spkLed.position.set(0, 0, 0.031 * S);
    speakerGroup.add(spkLed);
    spkLedGeo.dispose();

    const spkLoopGeo = makeTaperedTube(
      [[0.062 * S, 0.012 * S, 0], [0.088 * S, 0.006 * S, -0.018 * S], [0.062 * S, -0.012 * S, 0]],
      0.0045 * S, 8, 6, { capEnds: true }
    );
    speakerGroup.add(makeMesh('speaker_carry_loop', spkLoopGeo, matLeather));
    spkLoopGeo.dispose();

    // 3. Urban Polarized Sunglasses (left-front)
    const shadesGroup = markNamedPart(makeGroup('urban_sunglasses_group'));
    shadesGroup.position.set(L.towelW * 0.21, L.towelH + 0.018 * S, L.towelL * 0.16);
    shadesGroup.rotation.y = -0.44;
    animGroup.add(shadesGroup);

    const frameRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.012 * S, 0.008 * S, 2, 2.4));
    const lensGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.008 * S, 0.005 * S, 1, 2.4);
    const armGeo = makeTaperedTube(
      [[0, 0.006 * S, 0], [0, 0.004 * S, -0.098 * S], [0, -0.010 * S, -0.122 * S]],
      [0.006 * S, 0.005 * S, 0.0045 * S], 6, 6, { capEnds: true }
    );
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const rim = makeMesh(`sunglasses_rim_${sTag}`, frameRimGeo, matTrim);
      rim.position.set(sx * 0.036 * S, 0, 0);
      shadesGroup.add(rim);

      const lens = makeMesh(`sunglasses_lens_${sTag}`, lensGeo, matGlass);
      lens.position.set(sx * 0.036 * S, 0, 0.004 * S);
      shadesGroup.add(lens);

      const arm = makeMesh(`sunglasses_arm_${sTag}`, armGeo, matTrim);
      arm.position.set(sx * 0.062 * S, 0, -0.002 * S);
      shadesGroup.add(arm);
    }
    frameRimGeo.dispose();
    lensGeo.dispose();
    armGeo.dispose();

    const bridgeGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const bridge = makeMesh('sunglasses_bridge', bridgeGeo, matMetal);
    bridge.position.set(0, 0.006 * S, 0);
    shadesGroup.add(bridge);
    bridgeGeo.dispose();

    // 4. Stylized SPF-50 Sunscreen Bottle (right-front)
    const spfGroup = markNamedPart(makeGroup('urban_sunscreen_group'));
    spfGroup.position.set(-L.towelW * 0.24, L.towelH - 0.002 * S, L.towelL * 0.18);
    spfGroup.rotation.y = 0.28;
    animGroup.add(spfGroup);

    const spfBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rSunscreen * 0.88, 0],
      [L.rSunscreen * 1.02, 0.04 * S],
      [L.rSunscreen * 0.94, 0.108 * S],
      [L.rSunscreen * 0.45, 0.118 * S],
      [0, 0.118 * S]
    ], 14, [1.0, 1.0, 0.56]);
    spfGroup.add(makeMesh('sunscreen_bottle', spfBodyGeo, matGear));
    spfBodyGeo.dispose();

    const spfCapGeo = makeLatheProfile([
      [0, 0.114 * S],
      [L.rSunscreen * 0.52, 0.114 * S],
      [L.rSunscreen * 0.48, 0.140 * S],
      [0, 0.140 * S]
    ], 12, [1.0, 1.0, 0.72]);
    spfGroup.add(makeMesh('sunscreen_cap', spfCapGeo, matFabric));
    spfCapGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.towelH, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.towelW * 0.24, L.towelH, 0.26 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.towelW * 0.24, L.towelH, 0.26 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(towelMesh, {
    name: 'col_towel_mat',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bolsterGroup) {
    addAutoCollider(bolsterGroup, {
      name: 'col_towel_bolster',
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