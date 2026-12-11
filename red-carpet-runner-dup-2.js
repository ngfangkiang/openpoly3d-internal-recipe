// Asset: red_carpet_runner | Pack: interior | OpenPoly3D V1.0 Recipe
// Ceremonial VIP red carpet runner with gold embroidered trim, brass end rods, velvet stanchions & floor uplights.
export const meta = {
  id: 'red_carpet_runner',
  name: 'Red Carpet Runner',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ceremonial_walkway', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['carpet', 'red_carpet', 'gala', 'vip', 'interior', 'stanchion', 'ceremony', 'luxury'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front entry threshold on the carpet walkway for arriving characters or welcome signs',
    tabletop_center: 'Center carpet runner surface for placing trophies, podiums, or ceremonial props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'emerald_gala', 'midnight_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    runnerLength: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.2,
      max: 4.6,
      step: 0.2
    },
    hasStanchions: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloorLights: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Gala',
      values: { colorway: 'royal_crimson', accentColor: '', runnerLength: 3.2, hasStanchions: true, hasFloorLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lobby Runner',
      values: { colorway: 'emerald_gala', accentColor: '', runnerLength: 2.2, hasStanchions: false, hasFloorLights: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Premiere Walk',
      values: { colorway: 'royal_crimson', accentColor: '', runnerLength: 4.6, hasStanchions: true, hasFloorLights: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Premiere Night Glow',
      values: { colorway: 'midnight_vip', accentColor: '#FF9E2C', runnerLength: 3.4, hasStanchions: true, hasFloorLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Corridor Carpet',
      values: { colorway: 'emerald_gala', accentColor: '#FFCA3A', runnerLength: 3.8, hasStanchions: false, hasFloorLights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vip_velvet_stanchion',
    'gala_spotlight_stand',
    'champagne_reception_table',
    'brass_welcome_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'emerald_gala', 'midnight_vip'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const runnerLength = clamp(options.runnerLength, 2.2, 4.6, 3.2);
  const hasStanchions = options.hasStanchions !== undefined ? Boolean(options.hasStanchions) : true;
  const hasFloorLights = options.hasFloorLights !== undefined ? Boolean(options.hasFloorLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, runnerLength, hasStanchions, hasFloorLights, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_crimson: { carpet: '#B81D33', rope: '#9E172B', trimGold: '#DFB14B', brass: '#D4A24C', darkMetal: '#323740', underlay: '#2A2C32', glow: '#FFAE42' },
    emerald_gala:  { carpet: '#1F6B4C', rope: '#18543B', trimGold: '#E0BA5C', brass: '#CFA049', darkMetal: '#2E343B', underlay: '#24292E', glow: '#FFE08A' },
    midnight_vip:  { carpet: '#23346B', rope: '#8C1F3B', trimGold: '#D8C27A', brass: '#C8A458', darkMetal: '#242832', underlay: '#1D2028', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const carpetW = 1.18 * S;
  const carpetLen = runnerLength * S;
  const underlayH = 0.008 * S;
  const carpetH = 0.024 * S;
  const carpetTopY = underlayH + carpetH;
  const trimW = 0.052 * S;
  const trimH = 0.012 * S;
  const pinstripeW = 0.018 * S;
  const stanchionOffsetX = 0.25 * S;
  const stanchionH = 0.88 * S;
  const rStanchionBase = 0.135 * S;
  const rPole = 0.022 * S;
  const rFinial = 0.044 * S;
  const rRope = 0.024 * S;
  const rRod = 0.014 * S;
  const rLightBase = 0.068 * S;
  const rLens = 0.036 * S;
  const postCountPerSide = runnerLength >= 3.8 ? 3 : 2;
  const L = strictLayout({
    S, carpetW, carpetLen, underlayH, carpetH, carpetTopY, trimW, trimH, pinstripeW,
    stanchionOffsetX, stanchionH, rStanchionBase, rPole, rFinial, rRope, rRod, rLightBase, rLens,
    postCountPerSide
  });

  const matCarpet = makeMat('mat_carpet_velvet', 'cloth_accent', {
    color: pal.carpet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_velvet_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTrimGold = makeMat('mat_carpet_gold_trim', 'secondary_trim', {
    color: pal.trimGold, roughness: 0.58, metalness: 0.20, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_gala_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_gala_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matUnderlay = makeMat('mat_carpet_underlay', 'secondary_trim', {
    color: pal.underlay, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_uplight_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_uplight_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carpet_velvet) matByName.mat_carpet_velvet.color.set(p.carpet);
    if (matByName.mat_velvet_rope) matByName.mat_velvet_rope.color.set(p.rope);
    if (matByName.mat_carpet_gold_trim) matByName.mat_carpet_gold_trim.color.set(p.trimGold);
    if (matByName.mat_gala_brass) matByName.mat_gala_brass.color.set(p.brass);
    if (matByName.mat_gala_dark_metal) matByName.mat_gala_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_carpet_underlay) matByName.mat_carpet_underlay.color.set(p.underlay);
    if (matByName.mat_uplight_glow) {
      matByName.mat_uplight_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uplight_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_uplight_glow, gHex, 1.65);
    }
  });

  // 1. Primary Runner Underlay & Plush Velvet Carpet Body
  const underlayGeo = makeRoundedBox(L.carpetW - 0.036 * S, L.underlayH, L.carpetLen - 0.036 * S, 0.003 * S, 1, 2.4);
  const underlayMesh = markNamedPart(makeMesh('carpet_underlay', underlayGeo, matUnderlay));
  underlayMesh.position.set(0, L.underlayH * 0.5, 0);
  animGroup.add(underlayMesh);
  underlayGeo.dispose();

  const carpetGeo = makeRoundedBox(L.carpetW, L.carpetH, L.carpetLen, 0.010 * S, 2, 2.3);
  const carpetMesh = markNamedPart(makeMesh('carpet_body', carpetGeo, matCarpet));
  carpetMesh.position.set(0, L.underlayH + L.carpetH * 0.5, 0);
  animGroup.add(carpetMesh);
  carpetGeo.dispose();

  // 2. Woven Gold Side Borders & Inner Pinstripes (stepped proud of carpet top by 6mm / 4mm)
  const sideTrimGeo = makeRoundedBox(L.trimW, L.trimH, L.carpetLen - 0.08 * S, 0.004 * S, 1, 2.4);
  const pinstripeGeo = makeRoundedBox(L.pinstripeW, 0.010 * S, L.carpetLen - 0.14 * S, 0.003 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideTrim = markNamedPart(makeMesh(`carpet_trim_${tag}`, sideTrimGeo, matTrimGold));
    sideTrim.position.set(sgn * (L.carpetW * 0.5 - 0.095 * S), L.carpetTopY, 0);
    animGroup.add(sideTrim);

    const pinstripe = makeMesh(`carpet_pinstripe_${tag}`, pinstripeGeo, matTrimGold);
    pinstripe.position.set(sgn * (L.carpetW * 0.5 - 0.165 * S), L.carpetTopY - 0.001 * S, 0);
    animGroup.add(pinstripe);
  }
  sideTrimGeo.dispose();
  pinstripeGeo.dispose();

  // 3. Front (+Z) & Rear (-Z) Brass Threshold Clamps, Turned Carpet Rods, Finials, Brackets & Woven Fringe
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carpetW + 0.016 * S, 0.016 * S, 0.056 * S, 0.006 * S, 2, 2.5));
  const rodHalfW = L.carpetW * 0.5 + 0.025 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodHalfW], [L.rRod, -rodHalfW], [L.rRod, rodHalfW], [0, rodHalfW]
  ], lodSeg(12, 8));
  const endFinialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.004 * S], [0.024 * S, 0.018 * S], [0.022 * S, 0.036 * S],
    [0.011 * S, 0.048 * S], [0, 0.054 * S]
  ], lodSeg(12, 8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  const fringeGeo = makeRoundedBox(0.14 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.3);

  for (const sz of [-1, 1]) {
    const endTag = sz > 0 ? 'front' : 'rear';
    const endZ = sz * (L.carpetLen * 0.5 - 0.035 * S);

    const clampBar = markNamedPart(makeMesh(`end_clamp_${endTag}`, clampGeo, matBrass));
    clampBar.position.set(0, L.carpetTopY, endZ);
    animGroup.add(clampBar);

    const rod = markNamedPart(makeMesh(`end_rod_${endTag}`, rodGeo, matBrass));
    rod.rotation.z = Math.PI * 0.5;
    rod.position.set(0, L.carpetTopY + L.rRod * 0.72, endZ - sz * 0.036 * S);
    animGroup.add(rod);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const finial = makeMesh(`end_finial_${endTag}_${sideTag}`, endFinialGeo, matBrass);
      finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      finial.position.set(sx * rodHalfW, L.carpetTopY + L.rRod * 0.72, endZ - sz * 0.036 * S);
      animGroup.add(finial);

      const bracket = makeMesh(`end_bracket_${endTag}_${sideTag}`, bracketGeo, matDarkMetal);
      bracket.position.set(sx * (L.carpetW * 0.36), L.carpetTopY + 0.008 * S, endZ - sz * 0.036 * S);
      animGroup.add(bracket);
    }

    const fringeCount = 5;
    for (let i = 0; i < fringeCount; i++) {
      const fx = -L.carpetW * 0.38 + (i / (fringeCount - 1)) * (L.carpetW * 0.76);
      const fringe = makeMesh(`fringe_${endTag}_${i + 1}`, fringeGeo, matTrimGold);
      fringe.position.set(fx, 0.009 * S, sz * (L.carpetLen * 0.5 + 0.024 * S));
      fringe.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(fringe);
    }
  }
  clampGeo.dispose();
  rodGeo.dispose();
  endFinialGeo.dispose();
  bracketGeo.dispose();
  fringeGeo.dispose();

  // 4. Woven Gold Ceremonial Crest & Entry Star Decals on Carpet Top (+Y)
  const matCenterCrest = makeCanvasDecal('mat_carpet_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#E6BE5A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, 24);
    ctx2d.lineTo(w - 24, cy);
    ctx2d.lineTo(cx, h - 24);
    ctx2d.lineTo(24, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F5D882';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6BE5A';
    ctx2d.beginPath();
    for (let i = 0; i < 16; i++) {
      const ang = (i * Math.PI) / 8 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? w * 0.17 : w * 0.075;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.18 });

  mountSurfaceDecal('carpet_crest_center', carpetMesh, matCenterCrest, [0.56 * S, 0.56 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matStarMedallion = makeCanvasDecal('mat_carpet_star_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#E6BE5A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F0CA68';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? w * 0.30 : w * 0.13;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 192, height: 192, roughness: 0.62, metalness: 0.18, clipCircle: true });

  const endStarOffset = L.carpetLen * 0.34;
  mountSurfaceDecal('carpet_crest_front', carpetMesh, matStarMedallion, [0.32 * S, 0.32 * S], {
    face: '+y', shape: 'circle', offsetUV: [0, -endStarOffset], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('carpet_crest_rear', carpetMesh, matStarMedallion, [0.32 * S, 0.32 * S], {
    face: '+y', shape: 'circle', offsetUV: [0, endStarOffset], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Brass Velvet Stanchions & Draped Velvet Ropes (Structure Knob 1)
  const stanchionX = L.carpetW * 0.5 + L.stanchionOffsetX;
  const stanchionSpanZ = L.carpetLen * 0.5 - 0.42 * S;
  const ropeHookY = L.stanchionH - 0.105 * S;

  if (hasStanchions) {
    const baseRubberGeo = makeLatheProfile([
      [0, 0], [L.rStanchionBase, 0], [L.rStanchionBase, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(16, 10));
    const baseDomeGeo = makeLatheProfile([
      [0, 0.010 * S], [L.rStanchionBase * 0.96, 0.010 * S], [L.rStanchionBase * 0.92, 0.032 * S],
      [L.rStanchionBase * 0.68, 0.056 * S], [L.rPole * 1.65, 0.072 * S], [L.rPole * 1.45, 0.092 * S],
      [0, 0.092 * S]
    ], lodSeg(18, 12));
    const poleGeo = makeLatheProfile([
      [0, 0.080 * S], [L.rPole * 1.15, 0.080 * S], [L.rPole, 0.14 * S],
      [L.rPole, L.stanchionH * 0.50], [L.rPole * 1.32, L.stanchionH * 0.53], [L.rPole, L.stanchionH * 0.56],
      [L.rPole, ropeHookY - 0.035 * S], [L.rPole * 1.55, ropeHookY - 0.018 * S],
      [L.rPole * 1.55, ropeHookY + 0.018 * S], [L.rPole * 0.95, ropeHookY + 0.042 * S],
      [L.rFinial, ropeHookY + 0.082 * S], [L.rFinial * 0.86, ropeHookY + 0.112 * S],
      [L.rFinial * 0.35, ropeHookY + 0.128 * S], [0, ropeHookY + 0.132 * S]
    ], lodSeg(16, 10));
    const hookRingGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 6, 12);
    const claspGeo = makeLatheProfile([
      [0, 0], [0.027 * S, 0.004 * S], [0.028 * S, 0.042 * S], [0.016 * S, 0.058 * S], [0, 0.064 * S]
    ], lodSeg(10, 8));

    const postZs = [];
    for (let i = 0; i < L.postCountPerSide; i++) {
      const t = L.postCountPerSide === 1 ? 0.5 : i / (L.postCountPerSide - 1);
      postZs.push(-stanchionSpanZ + t * (stanchionSpanZ * 2));
    }

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const px = sx * stanchionX;
      const sideNodes = [];

      for (let i = 0; i < postZs.length; i++) {
        const pz = postZs[i];
        const rub = makeMesh(`stanchion_pad_${sideTag}_${i + 1}`, baseRubberGeo, matUnderlay);
        rub.position.set(px, 0, pz);
        const base = markNamedPart(makeMesh(`stanchion_base_${sideTag}_${i + 1}`, baseDomeGeo, matBrass));
        base.position.set(px, 0, pz);
        const pole = markNamedPart(makeMesh(`stanchion_pole_${sideTag}_${i + 1}`, poleGeo, matBrass));
        pole.position.set(px, 0, pz);
        const collar = makeMesh(`stanchion_ring_${sideTag}_${i + 1}`, hookRingGeo, matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(px, ropeHookY, pz);
        animGroup.add(rub, base, pole, collar);
        sideNodes.push(base, pole);
      }

      for (let i = 0; i < postZs.length - 1; i++) {
        const z0 = postZs[i] + 0.032 * S;
        const z1 = postZs[i + 1] - 0.032 * S;
        const span = z1 - z0;
        const sag = Math.min(0.28 * S, span * 0.14);
        const pts = [];
        const rads = [];
        const steps = 10;
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          const z = z0 + u * span;
          const y = ropeHookY - Math.sin(u * Math.PI) * sag;
          pts.push([px, y, z]);
          rads.push(L.rRope * (0.92 + 0.16 * Math.sin(u * Math.PI)));
        }
        const ropeGeo = makeTaperedTube(pts, rads, lodSeg(14, 10), lodSeg(10, 6), { capEnds: true });
        const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${sideTag}_${i + 1}`, ropeGeo, matRope));
        animGroup.add(ropeMesh);
        ropeGeo.dispose();

        const claspA = makeMesh(`rope_clasp_${sideTag}_${i + 1}_a`, claspGeo, matBrass);
        claspA.position.set(px, ropeHookY, z0 - 0.008 * S);
        claspA.rotation.x = Math.PI * 0.5 + 0.36;
        const claspB = makeMesh(`rope_clasp_${sideTag}_${i + 1}_b`, claspGeo, matBrass);
        claspB.position.set(px, ropeHookY, z1 + 0.008 * S);
        claspB.rotation.x = -Math.PI * 0.5 - 0.36;
        animGroup.add(claspA, claspB);
      }

      addAutoCollider(sideNodes, {
        name: `col_stanchions_${sideTag}`,
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
      });
    }

    baseRubberGeo.dispose();
    baseDomeGeo.dispose();
    poleGeo.dispose();
    hookRingGeo.dispose();
    claspGeo.dispose();
  }

  // 6. Corner Gala Floor Uplights (Structure Knob 2, spaced cleanly clear of stanchion bases)
  if (hasFloorLights) {
    const housingGeo = makeLatheProfile([
      [0, 0], [L.rLightBase, 0], [L.rLightBase * 0.94, 0.022 * S],
      [L.rLightBase * 0.72, 0.068 * S], [L.rLightBase * 0.78, 0.088 * S], [0, 0.088 * S]
    ], lodSeg(14, 10));
    const cowlGeo = makeLatheProfile([
      [0, 0.078 * S], [L.rLightBase * 0.80, 0.078 * S], [L.rLightBase * 0.86, 0.112 * S],
      [L.rLightBase * 0.68, 0.112 * S], [L.rLightBase * 0.64, 0.084 * S], [0, 0.084 * S]
    ], lodSeg(14, 10));
    const lensGeo = new THREE.SphereGeometry(L.rLens, lodSeg(10, 8), lodSeg(8, 6));
    const domeGeo = new THREE.SphereGeometry(L.rLens * 1.18, lodSeg(10, 8), lodSeg(8, 6), 0, Math.PI * 2, 0, Math.PI * 0.55);

    const lightX = L.carpetW * 0.5 + 0.15 * S;
    const lightZ = L.carpetLen * 0.5 - 0.07 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const lx = sx * lightX;
        const lz = sz * lightZ;

        const housing = markNamedPart(makeMesh(`floor_uplight_body_${tag}`, housingGeo, matDarkMetal));
        housing.position.set(lx, 0, lz);
        const cowl = makeMesh(`floor_uplight_cowl_${tag}`, cowlGeo, matBrass);
        cowl.position.set(lx, 0, lz);
        const lens = makeMesh(`floor_uplight_lens_${tag}`, lensGeo, matGlow, false);
        lens.scale.set(1.0, 0.45, 1.0);
        lens.position.set(lx, 0.090 * S, lz);
        const dome = makeMesh(`floor_uplight_glass_${tag}`, domeGeo, matGlass, false);
        dome.position.set(lx, 0.092 * S, lz);
        animGroup.add(housing, cowl, lens, dome);
      }
    }
    housingGeo.dispose();
    cowlGeo.dispose();
    lensGeo.dispose();
    domeGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.carpetTopY, L.carpetLen * 0.5 - 0.18 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [0, L.carpetTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider([underlayMesh, carpetMesh], {
    name: 'col_carpet_runner',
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