// Asset: gym_yoga_mat | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Sculpted dual-layer studio yoga mat with alignment decal, rolled bolster harness & cork/bottle kit

export const meta = {
  id: 'gym_yoga_mat',
  name: 'Gym Yoga Mat',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'surface_placement', 'fitness_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'yoga', 'mat', 'wellness', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center practice surface of the yoga mat for props or character placement',
    top_stack: 'Front practice zone on the mat surface for small fitness accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_studio',
      options: ['sage_studio', 'terracotta_zen', 'midnight_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.55,
      max: 2.05,
      step: 0.05
    },
    hasBolsterRoll: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasYogaAccessories: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Studio Mat Set',
      values: { colorway: 'sage_studio', accentColor: '', matLength: 1.80, hasBolsterRoll: true, hasYogaAccessories: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Travel Mat',
      values: { colorway: 'terracotta_zen', accentColor: '', matLength: 1.55, hasBolsterRoll: false, hasYogaAccessories: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro XL Studio Kit',
      values: { colorway: 'midnight_pro', accentColor: '', matLength: 2.05, hasBolsterRoll: true, hasYogaAccessories: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Flow Session',
      values: { colorway: 'midnight_pro', accentColor: '#00E5FF', matLength: 1.85, hasBolsterRoll: true, hasYogaAccessories: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bolster Practice Mat',
      values: { colorway: 'terracotta_zen', accentColor: '#FF9E2C', matLength: 1.75, hasBolsterRoll: true, hasYogaAccessories: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_kettlebell_set',
    'gym_foam_roller',
    'gym_weight_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_studio', 'terracotta_zen', 'midnight_pro'], 'sage_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 1.55, 2.05, 1.80);
  const hasBolsterRoll = options.hasBolsterRoll !== undefined ? Boolean(options.hasBolsterRoll) : true;
  const hasYogaAccessories = options.hasYogaAccessories !== undefined ? Boolean(options.hasYogaAccessories) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, matLength, hasBolsterRoll, hasYogaAccessories, nightMode, scale: S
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
    sage_studio:    { top: '#5D8A72', base: '#344940', trim: '#E6DEC8', strap: '#43524B', metal: '#D4A24C', cork: '#C69963', towel: '#F0E6D2', bottle: '#4D7C8A', glow: '#7CFFCB' },
    terracotta_zen: { top: '#C4684B', base: '#5E352A', trim: '#F2E5D5', strap: '#4E3B33', metal: '#D4A24C', cork: '#CFA36E', towel: '#E8D5B7', bottle: '#D9825B', glow: '#FF9E2C' },
    midnight_pro:   { top: '#31445E', base: '#1E2736', trim: '#9AB0C8', strap: '#2A3342', metal: '#B8C4D0', cork: '#B88D5A', towel: '#5C6F87', bottle: '#2E3A4D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const matW = 0.68 * S;
  const matL = matLength * S;
  const baseThick = 0.010 * S;
  const topThick = 0.012 * S;
  const matThick = baseThick + topThick;
  const rRoll = 0.072 * S;
  const rollW = matW * 0.94;
  const rollZ = -matL * 0.5 + rRoll * 1.08;
  const rollY = matThick + rRoll - 0.008 * S;
  const rBottle = 0.044 * S;
  const bottleH = 0.25 * S;
  const blockW = 0.23 * S;
  const blockH = 0.10 * S;
  const blockD = 0.15 * S;
  const rPuck = 0.026 * S;
  const rGrommet = 0.015 * S;

  const L = strictLayout({
    S, matW, matL, baseThick, topThick, matThick,
    rRoll, rollW, rollZ, rollY,
    rBottle, bottleH, blockW, blockH, blockD,
    rPuck, rGrommet, hasBolsterRoll, hasYogaAccessories
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matMatBase = makeMat('mat_yoga_base', 'secondary_trim', {
    color: pal.base, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMatTop = makeMat('mat_yoga_top', 'primary_surface', {
    color: pal.top, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_yoga_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_yoga_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_yoga_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_yoga_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.80, metalness: 0.02, microKind: 'cork'
  });
  const matTowel = makeMat('mat_yoga_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBottle = makeMat('mat_yoga_bottle', 'metal_hardware', {
    color: pal.bottle, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
  });
  const matPuckBody = makeMat('mat_yoga_puck', 'secondary_trim', {
    color: '#2B313B', roughness: 0.42, metalness: 0.08
  });
  const matGlow = makeMat('mat_yoga_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_yoga_base) matByName.mat_yoga_base.color.set(p.base);
    if (matByName.mat_yoga_top) matByName.mat_yoga_top.color.set(p.top);
    if (matByName.mat_yoga_trim) matByName.mat_yoga_trim.color.set(p.trim);
    if (matByName.mat_yoga_strap) matByName.mat_yoga_strap.color.set(p.strap);
    if (matByName.mat_yoga_metal) matByName.mat_yoga_metal.color.set(p.metal);
    if (matByName.mat_yoga_cork) matByName.mat_yoga_cork.color.set(p.cork);
    if (matByName.mat_yoga_towel) matByName.mat_yoga_towel.color.set(p.towel);
    if (matByName.mat_yoga_bottle) matByName.mat_yoga_bottle.color.set(p.bottle);
    if (matByName.mat_yoga_glow) {
      matByName.mat_yoga_glow.color.set(gHex);
      setDayEmissive(matByName.mat_yoga_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_yoga_glow, gHex, 1.45);
    }
  });

  // 1. Primary Dual-Layer Unrolled Yoga Mat
  const baseGeo = makeRoundedBox(L.matW, L.baseThick, L.matL, 0.004 * S, 2, smoothVal);
  const matBaseMesh = markNamedPart(makeMesh('yoga_mat_base', baseGeo, matMatBase));
  matBaseMesh.position.set(0, L.baseThick * 0.5, 0);
  animGroup.add(matBaseMesh);
  baseGeo.dispose();

  const topGeo = makeRoundedBox(L.matW - 0.012 * S, L.topThick, L.matL - 0.012 * S, 0.005 * S, 2, smoothVal);
  const matTopMesh = markNamedPart(makeMesh('yoga_mat_top', topGeo, matMatTop));
  matTopMesh.position.set(0, L.baseThick + L.topThick * 0.5, 0);
  animGroup.add(matTopMesh);
  topGeo.dispose();

  // Alignment guide graphic decal on mat top surface
  const matAlignDecal = makeCanvasDecal('mat_yoga_align_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(246, 240, 224, 0.82)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 20, w - 36, h - 40);
    // Center meridian
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.stroke();
    // Lotus centerpiece
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18, 12, 6, a, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    // 45-degree foot & hand alignment ticks
    for (const fy of [h * 0.22, h * 0.78]) {
      ctx2d.beginPath();
      ctx2d.moveTo(34, fy);
      ctx2d.lineTo(w - 34, fy);
      ctx2d.stroke();
      for (const sx of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.moveTo(cx + sx * 24, fy);
        ctx2d.lineTo(cx + sx * 64, fy + (fy < cy ? -32 : 32));
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = 'rgba(246, 240, 224, 0.85)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ALIGN', cx, h - 54, w - 72);
  }, { width: 256, height: 512, roughness: 0.74, metalness: 0.02, transparent: true });

  mountSurfaceDecal('yoga_mat_alignment_decal', matTopMesh, matAlignDecal, [L.matW * 0.82, L.matL * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Perimeter stitched edge bindings (stepped outward to prevent coplanar overlap)
  const endTrimGeo = makeRoundedBox(L.matW + 0.008 * S, L.matThick + 0.004 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const trim = makeMesh(`yoga_mat_trim_${tag}`, endTrimGeo, matTrim);
    trim.position.set(0, L.matThick * 0.5 + 0.001 * S, sz * (L.matL * 0.5 - 0.004 * S));
    animGroup.add(trim);
  }
  endTrimGeo.dispose();

  const sideTrimGeo = makeRoundedBox(0.014 * S, L.matThick + 0.002 * S, L.matL - 0.024 * S, 0.004 * S, 1, 2.5);
  for (const [tag, sx] of [['left', 1], ['right', -1]]) {
    const trim = makeMesh(`yoga_mat_trim_${tag}`, sideTrimGeo, matTrim);
    trim.position.set(sx * (L.matW * 0.5 - 0.002 * S), L.matThick * 0.5, 0);
    animGroup.add(trim);
  }
  sideTrimGeo.dispose();

  // Four anti-curl corner reinforcement pads
  const cornerPadGeo = makeRoundedBox(0.052 * S, 0.006 * S, 0.052 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`yoga_mat_corner_pad_${tag}`, cornerPadGeo, matMatBase);
      pad.position.set(sx * (L.matW * 0.5 - 0.042 * S), L.matThick + 0.0015 * S, sz * (L.matL * 0.5 - 0.042 * S));
      animGroup.add(pad);
    }
  }
  cornerPadGeo.dispose();

  // Four tactile foot-zone traction ribs (clear of alignment decal zone)
  const gripRibGeo = makeRoundedBox(L.matW * 0.52, 0.004 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const ribZList = [L.matL * 0.435, L.matL * 0.455, -L.matL * 0.435, -L.matL * 0.455];
  for (const [idx, rz] of ribZList.entries()) {
    const rib = makeMesh(`yoga_grip_rib_${idx + 1}`, gripRibGeo, matMatBase);
    rib.position.set(0, L.matThick + 0.001 * S, rz);
    animGroup.add(rib);
  }
  gripRibGeo.dispose();

  // Twin rear studio hanging grommets (-Z edge)
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0045 * S, 8, 14);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const grom = makeMesh(`yoga_mat_grommet_${tag}`, grommetGeo, matMetal);
    grom.rotation.x = Math.PI * 0.5;
    grom.position.set(sx * (L.matW * 0.24), L.matThick + 0.002 * S, -L.matL * 0.5 + 0.045 * S);
    animGroup.add(grom);
  }
  grommetGeo.dispose();

  // Woven front-right brand patch + brass emblem rivet
  const brandTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.005 * S, 0.036 * S, 0.003 * S, 1, 2.6));
  const brandTag = markNamedPart(makeMesh('yoga_mat_brand_tag', brandTagGeo, matStrap));
  brandTag.position.set(-L.matW * 0.34, L.matThick + 0.002 * S, L.matL * 0.42);
  animGroup.add(brandTag);
  brandTagGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const brandRivet = makeMesh('yoga_mat_brand_rivet', rivetGeo, matMetal);
  brandRivet.position.set(-L.matW * 0.34 + 0.026 * S, L.matThick + 0.005 * S, L.matL * 0.42);
  animGroup.add(brandRivet);
  rivetGeo.dispose();

  // Clip-on smart breath/timer LED puck at front-left corner
  const puckX = L.matW * 0.35;
  const puckZ = L.matL * 0.42;
  const puckGeo = makeLatheProfile([
    [0, 0], [L.rPuck, 0], [L.rPuck * 1.04, 0.006 * S], [L.rPuck * 0.92, 0.015 * S], [0, 0.015 * S]
  ], 14);
  const puckBase = markNamedPart(makeMesh('yoga_smart_puck_base', puckGeo, matPuckBody));
  puckBase.position.set(puckX, L.matThick - 0.002 * S, puckZ);
  animGroup.add(puckBase);
  puckGeo.dispose();

  const puckBezelGeo = new THREE.TorusGeometry(L.rPuck * 0.86, 0.0032 * S, 8, 16);
  const puckBezel = makeMesh('yoga_smart_puck_bezel', puckBezelGeo, matMetal);
  puckBezel.rotation.x = Math.PI * 0.5;
  puckBezel.position.set(puckX, L.matThick + 0.012 * S, puckZ);
  animGroup.add(puckBezel);
  puckBezelGeo.dispose();

  const puckLedGeo = new THREE.TorusGeometry(L.rPuck * 0.60, 0.0030 * S, 8, 16);
  const puckLed = makeMesh('yoga_smart_puck_led', puckLedGeo, matGlow, false);
  puckLed.rotation.x = Math.PI * 0.5;
  puckLed.position.set(puckX, L.matThick + 0.0135 * S, puckZ);
  animGroup.add(puckLed);
  puckLedGeo.dispose();

  // 2. Rolled Bolster & Carry-Strap Harness (Structure Knob 1)
  const bolsterParts = [];
  if (L.hasBolsterRoll) {
    const halfRW = L.rollW * 0.5;
    const rollGeo = makeLatheProfile([
      [0, -halfRW],
      [L.rRoll * 0.88, -halfRW],
      [L.rRoll, -halfRW + 0.014 * S],
      [L.rRoll * 0.985, 0],
      [L.rRoll, halfRW - 0.014 * S],
      [L.rRoll * 0.88, halfRW],
      [0, halfRW]
    ], 18);
    const bolsterMesh = markNamedPart(makeMesh('yoga_bolster_roll', rollGeo, matMatTop));
    bolsterMesh.rotation.z = -Math.PI * 0.5;
    bolsterMesh.position.set(0, L.rollY, L.rollZ);
    animGroup.add(bolsterMesh);
    bolsterParts.push(bolsterMesh);
    rollGeo.dispose();

    // Sculpted spiral core relief rings on both ends of the bolster
    const spiralOuterGeo = new THREE.TorusGeometry(L.rRoll * 0.62, 0.007 * S, 8, 16);
    const spiralInnerGeo = new THREE.TorusGeometry(L.rRoll * 0.30, 0.006 * S, 8, 14);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const outerRing = makeMesh(`yoga_bolster_spiral_out_${tag}`, spiralOuterGeo, matMatBase);
      outerRing.rotation.y = Math.PI * 0.5;
      outerRing.position.set(sx * (halfRW + 0.001 * S), L.rollY, L.rollZ);
      const innerRing = makeMesh(`yoga_bolster_spiral_in_${tag}`, spiralInnerGeo, matTrim);
      innerRing.rotation.y = Math.PI * 0.5;
      innerRing.position.set(sx * (halfRW + 0.002 * S), L.rollY, L.rollZ);
      animGroup.add(outerRing, innerRing);
    }
    spiralOuterGeo.dispose();
    spiralInnerGeo.dispose();

    // Twin wrapped carry straps + metallic D-ring buckles
    const strapX = L.rollW * 0.28;
    const strapCollarGeo = makeLatheProfile([
      [L.rRoll * 0.96, -0.018 * S],
      [L.rRoll + 0.008 * S, -0.016 * S],
      [L.rRoll + 0.008 * S, 0.016 * S],
      [L.rRoll * 0.96, 0.018 * S]
    ], 16);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.036 * S, 0.004 * S, 1, 2.8));

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const strapCollar = markNamedPart(makeMesh(`yoga_bolster_strap_${tag}`, strapCollarGeo, matStrap));
      strapCollar.rotation.z = -Math.PI * 0.5;
      strapCollar.position.set(sx * strapX, L.rollY, L.rollZ);
      animGroup.add(strapCollar);
      bolsterParts.push(strapCollar);

      const topBuckle = makeMesh(`yoga_bolster_buckle_top_${tag}`, buckleGeo, matMetal);
      topBuckle.position.set(sx * strapX, L.rollY + L.rRoll + 0.008 * S, L.rollZ);
      const fwdBuckle = makeMesh(`yoga_bolster_buckle_fwd_${tag}`, buckleGeo, matMetal);
      fwdBuckle.rotation.x = Math.PI * 0.5;
      fwdBuckle.position.set(sx * strapX, L.rollY, L.rollZ + L.rRoll + 0.008 * S);
      animGroup.add(topBuckle, fwdBuckle);
    }
    strapCollarGeo.dispose();
    buckleGeo.dispose();

    // Arched carry handle strap bridging the twin collar straps
    const handlePts = [
      [-strapX, L.rollY + L.rRoll + 0.006 * S, L.rollZ],
      [-strapX * 0.55, L.rollY + L.rRoll + 0.056 * S, L.rollZ + 0.008 * S],
      [0, L.rollY + L.rRoll + 0.072 * S, L.rollZ + 0.010 * S],
      [strapX * 0.55, L.rollY + L.rRoll + 0.056 * S, L.rollZ + 0.008 * S],
      [strapX, L.rollY + L.rRoll + 0.006 * S, L.rollZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 12, 8, {
      profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0], capEnds: true
    });
    const carryHandle = markNamedPart(makeMesh('yoga_bolster_handle', handleGeo, matStrap));
    animGroup.add(carryHandle);
    bolsterParts.push(carryHandle);
    handleGeo.dispose();
  }

  // 3. Curated Yoga Accessories Kit (Structure Knob 2)
  const blockParts = [];
  const bottleParts = [];
  if (L.hasYogaAccessories) {
    // Stacked Cork Yoga Blocks beside left edge (+X)
    const blkX = L.matW * 0.5 + L.blockW * 0.5 + 0.048 * S;
    const blkZ = -L.matL * 0.22;
    const blockGeo = makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.016 * S, 2, 2.3);

    const blockBot = markNamedPart(makeMesh('yoga_cork_block_bot', blockGeo, matCork));
    blockBot.position.set(blkX, L.blockH * 0.5, blkZ);
    animGroup.add(blockBot);
    blockParts.push(blockBot);

    const blockTop = markNamedPart(makeMesh('yoga_cork_block_top', blockGeo, matCork));
    blockTop.position.set(blkX - 0.008 * S, L.blockH * 1.5 - 0.002 * S, blkZ + 0.006 * S);
    blockTop.rotation.y = 0.14;
    animGroup.add(blockTop);
    blockParts.push(blockTop);
    blockGeo.dispose();

    const matCorkDecal = makeCanvasDecal('mat_cork_stamp_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(72, 46, 24, 0.72)';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = 'rgba(72, 46, 24, 0.78)';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ZEN', w * 0.5, h * 0.5 + 7, w - 32);
    }, { width: 128, height: 128, roughness: 0.82, metalness: 0.0, transparent: true, clipCircle: true });

    mountSurfaceDecal('yoga_cork_block_stamp', blockTop, matCorkDecal, [0.09 * S, 0.09 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Folded Microfiber Gym Towel on front-left zone of mat
    const twX = L.matW * 0.22;
    const twZ = L.matL * 0.26;
    const towelBotGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.16 * S, 0.010 * S, 2, 2.2);
    const towelTopGeo = makeRoundedBox(0.226 * S, 0.020 * S, 0.148 * S, 0.009 * S, 2, 2.2);
    const towelHemGeo = makeRoundedBox(0.232 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.4);

    const towelBot = markNamedPart(makeMesh('yoga_towel_layer_bot', towelBotGeo, matTowel));
    towelBot.position.set(twX, L.matThick + 0.010 * S, twZ);
    towelBot.rotation.y = -0.09;
    const towelTop = makeMesh('yoga_towel_layer_top', towelTopGeo, matTowel);
    towelTop.position.set(twX, L.matThick + 0.029 * S, twZ);
    towelTop.rotation.y = -0.09;
    const towelHem = makeMesh('yoga_towel_hem_band', towelHemGeo, matTrim);
    towelHem.position.set(twX, L.matThick + 0.038 * S, twZ + 0.044 * S);
    towelHem.rotation.y = -0.09;
    animGroup.add(towelBot, towelTop, towelHem);
    towelBotGeo.dispose();
    towelTopGeo.dispose();
    towelHemGeo.dispose();

    // Insulated Smart Studio Water Bottle beside right edge (-X)
    const btX = -L.matW * 0.5 - L.rBottle - 0.056 * S;
    const btZ = -L.matL * 0.16;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle * 0.88, 0],
      [L.rBottle, 0.014 * S],
      [L.rBottle, L.bottleH * 0.72],
      [L.rBottle * 0.74, L.bottleH * 0.84],
      [L.rBottle * 0.72, L.bottleH * 0.90],
      [0, L.bottleH * 0.90]
    ], 16);
    const bottleBody = markNamedPart(makeMesh('yoga_water_bottle_body', bottleGeo, matBottle));
    bottleBody.position.set(btX, 0, btZ);
    animGroup.add(bottleBody);
    bottleParts.push(bottleBody);
    bottleGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.76, 0], [L.rBottle * 0.76, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const bottleCollar = makeMesh('yoga_water_bottle_collar', collarGeo, matMetal);
    bottleCollar.position.set(btX, L.bottleH * 0.86, btZ);
    animGroup.add(bottleCollar);
    bottleParts.push(bottleCollar);
    collarGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.73, 0], [L.rBottle * 0.73, 0.032 * S], [L.rBottle * 0.62, 0.038 * S], [0, 0.038 * S]
    ], 14);
    const bottleCap = markNamedPart(makeMesh('yoga_water_bottle_cap', capGeo, matPuckBody));
    bottleCap.position.set(btX, L.bottleH * 0.92, btZ);
    animGroup.add(bottleCap);
    bottleParts.push(bottleCap);
    capGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(L.rBottle * 0.44, 0.0055 * S, 8, 14);
    const bottleLoop = makeMesh('yoga_water_bottle_loop', loopGeo, matPuckBody);
    bottleLoop.position.set(btX, L.bottleH * 1.08, btZ);
    bottleLoop.rotation.y = 0.45;
    animGroup.add(bottleLoop);
    bottleParts.push(bottleLoop);
    loopGeo.dispose();

    const hydLedGeo = new THREE.TorusGeometry(L.rBottle * 0.77, 0.0032 * S, 8, 16);
    const hydLed = makeMesh('yoga_water_bottle_led', hydLedGeo, matGlow, false);
    hydLed.rotation.x = Math.PI * 0.5;
    hydLed.position.set(btX, L.bottleH * 0.87, btZ);
    animGroup.add(hydLed);
    hydLedGeo.dispose();
  }

  // 4. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.matThick, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.matThick, L.matL * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([matBaseMesh, matTopMesh], {
    name: 'col_yoga_mat_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bolsterParts.length > 0) {
    addAutoCollider(bolsterParts, {
      name: 'col_yoga_bolster',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (blockParts.length > 0) {
    addAutoCollider(blockParts, {
      name: 'col_yoga_blocks',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (bottleParts.length > 0) {
    addAutoCollider(bottleParts, {
      name: 'col_water_bottle',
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