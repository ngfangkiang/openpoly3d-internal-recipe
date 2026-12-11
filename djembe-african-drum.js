// Asset: djembe_african_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted West African goblet djembe with rope-tuning lattice, carved stem, kessing rattles & optional stage stand.

export const meta = {
  id: 'djembe_african_drum',
  name: 'Djembe African Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'stage_prop', 'customizable_colorway'],
  sceneTags: ['djembe', 'african', 'drum', 'percussion', 'music', 'stage', 'wood', 'vinyl_chibi'],
  region: ['west_africa'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the taut goatskin drumhead for resting mallets or small stage props',
    front_entry: 'Front player-facing stage anchor at floor level'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lenke_savanna',
      options: ['lenke_savanna', 'ebony_griot', 'painted_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.78,
      step: 0.02
    },
    hasKessings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStageStand: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Lenke Savanna Djembe',
      values: { colorway: 'lenke_savanna', accentColor: '', drumHeight: 0.64, hasKessings: true, hasStageStand: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Djembe',
      values: { colorway: 'ebony_griot', accentColor: '', drumHeight: 0.52, hasKessings: false, hasStageStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Festival Stage Djembe',
      values: { colorway: 'painted_festival', accentColor: '', drumHeight: 0.78, hasKessings: true, hasStageStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Stage Mic Night Session',
      values: { colorway: 'ebony_griot', accentColor: '#FF9E2C', drumHeight: 0.66, hasKessings: true, hasStageStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stand-Mounted Studio Djembe',
      values: { colorway: 'painted_festival', accentColor: '#00E5FF', drumHeight: 0.60, hasKessings: false, hasStageStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'african_balafon_xylophone',
    'talking_drum_tama',
    'stage_percussion_stool',
    'acoustic_stage_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeStrutBetween, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lenke_savanna', 'ebony_griot', 'painted_festival'], 'lenke_savanna');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.52, 0.78, 0.64);
  const hasKessings = options.hasKessings !== undefined ? Boolean(options.hasKessings) : true;
  const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasKessings, hasStageStand, nightMode, scale: S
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
    lenke_savanna: {
      wood: '#8C542B',
      woodDark: '#5A341A',
      skin: '#E6CFA8',
      rope: '#C99B58',
      cloth: '#B8392E',
      brass: '#D4A24C',
      iron: '#3A414A',
      rubber: '#2B3038',
      glow: '#FF9E2C'
    },
    ebony_griot: {
      wood: '#463226',
      woodDark: '#2B1E17',
      skin: '#DEC298',
      rope: '#D8C49E',
      cloth: '#2F6FD6',
      brass: '#E2B454',
      iron: '#323842',
      rubber: '#23272E',
      glow: '#FF9E2C'
    },
    painted_festival: {
      wood: '#9A5B30',
      woodDark: '#6A3A1C',
      skin: '#ECD8B6',
      rope: '#E05A3A',
      cloth: '#2E8B57',
      brass: '#E8B84B',
      iron: '#3D4450',
      rubber: '#2C313A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.lenke_savanna;
  const glowHex = resolveHex(accentColor, pal.glow);

  const drumH = drumHeight * S;
  const rHead = drumH * 0.285;
  const rBowl = rHead * 1.03;
  const rWaist = rHead * 0.39;
  const rFoot = rHead * 0.56;
  const bootH = 0.022 * S;
  const rRope = 0.0052 * S;
  const rRingTube = 0.0085 * S;
  const ropeCount = 12;

  const L = strictLayout({
    S,
    drumH,
    rHead,
    rBowl,
    rWaist,
    rFoot,
    bootH,
    rRope,
    rRingTube,
    ropeCount,
    hasKessings,
    hasStageStand
  });

  const evalShellRadius = (u) => {
    const t = Math.max(0, Math.min(1, u));
    if (t < 0.08) {
      const k = t / 0.08;
      return L.rFoot * (1.0 - 0.06 * k);
    }
    if (t < 0.40) {
      const k = (t - 0.08) / 0.32;
      const s = k * k * (3 - 2 * k);
      return L.rFoot * 0.94 + (L.rWaist - L.rFoot * 0.94) * s;
    }
    if (t < 0.78) {
      const k = (t - 0.40) / 0.38;
      const s = Math.sin(k * Math.PI * 0.5);
      return L.rWaist + (L.rBowl - L.rWaist) * Math.pow(s, 0.85);
    }
    const k = (t - 0.78) / 0.22;
    return L.rBowl + (L.rHead * 0.96 - L.rBowl) * (k * k);
  };

  const matWood = makeMat('mat_djembe_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_djembe_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.75,
    metalness: 0.02
  });
  const matSkin = makeMat('mat_djembe_skin', 'organic_skin', {
    color: pal.skin,
    roughness: 0.78,
    metalness: 0.01,
    microKind: 'leather'
  });
  const matRope = makeMat('mat_djembe_rope', 'secondary_trim', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_djembe_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_djembe_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_djembe_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_djembe_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_djembe_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lenke_savanna;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_djembe_wood) matByName.mat_djembe_wood.color.set(p.wood);
    if (matByName.mat_djembe_wood_dark) matByName.mat_djembe_wood_dark.color.set(p.woodDark);
    if (matByName.mat_djembe_skin) matByName.mat_djembe_skin.color.set(p.skin);
    if (matByName.mat_djembe_rope) matByName.mat_djembe_rope.color.set(p.rope);
    if (matByName.mat_djembe_cloth) matByName.mat_djembe_cloth.color.set(p.cloth);
    if (matByName.mat_djembe_brass) matByName.mat_djembe_brass.color.set(p.brass);
    if (matByName.mat_djembe_iron) matByName.mat_djembe_iron.color.set(p.iron);
    if (matByName.mat_djembe_rubber) matByName.mat_djembe_rubber.color.set(p.rubber);
    if (matByName.mat_djembe_led) {
      matByName.mat_djembe_led.color.set(gHex);
      setDayEmissive(matByName.mat_djembe_led, gHex, 0.20);
      setNightEmissive(matByName.mat_djembe_led, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(26, 18);

  // 1. Primary Sculpted Goblet Shell (watertight closed lathe)
  const shellPts = [[0, L.bootH * 0.65]];
  const shellSamples = 18;
  for (let i = 0; i <= shellSamples; i++) {
    const u = 0.03 + (i / shellSamples) * 0.91;
    shellPts.push([evalShellRadius(u), u * L.drumH]);
  }
  shellPts.push([L.rHead * 0.90, L.drumH * 0.965]);
  shellPts.push([0, L.drumH * 0.965]);
  const shellGeo = makeLatheProfile(shellPts, radialSeg);
  const shellMesh = markNamedPart(makeMesh('djembe_shell', shellGeo, matWood));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Protective Rubber Base Boot at y = 0
  const rBootOut = L.rFoot + 0.008 * S;
  const bootGeo = makeLatheProfile([
    [0, 0],
    [rBootOut * 0.95, 0],
    [rBootOut, L.bootH * 0.35],
    [rBootOut * 0.99, L.bootH],
    [L.rFoot * 0.92, L.bootH * 1.15],
    [0, L.bootH * 1.15]
  ], radialSeg);
  const bootMesh = markNamedPart(makeMesh('djembe_base_boot', bootGeo, matRubber));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  // Taut Goatskin Drumhead with Rolled Collar Lip
  const skinYTop = L.drumH;
  const skinYDrop = L.drumH * 0.885;
  const rSkinOut = L.rHead + 0.005 * S;
  const skinGeo = makeLatheProfile([
    [0, skinYDrop],
    [rSkinOut * 0.98, skinYDrop],
    [rSkinOut * 1.01, L.drumH * 0.935],
    [rSkinOut * 0.99, L.drumH * 0.978],
    [L.rHead * 0.92, skinYTop - 0.002 * S],
    [L.rHead * 0.50, skinYTop + 0.002 * S],
    [0, skinYTop + 0.003 * S]
  ], radialSeg);
  const skinMesh = markNamedPart(makeMesh('djembe_skin_head', skinGeo, matSkin));
  animGroup.add(skinMesh);
  skinGeo.dispose();

  // Goatskin Natural Patina & Geometric Rhythm Decal on Top Drumhead
  const matSkinDecal = makeCanvasDecal('mat_djembe_skin_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.05, cx, cy, rMax);
    grad.addColorStop(0.0, '#D9B684');
    grad.addColorStop(0.45, '#E4C79B');
    grad.addColorStop(0.82, '#CFA874');
    grad.addColorStop(1.0, '#B58954');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle concentric palm-strike wear ring
    ctx2d.strokeStyle = 'rgba(110, 68, 32, 0.28)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    // Traditional geometric diamond border ring
    ctx2d.strokeStyle = 'rgba(92, 46, 20, 0.45)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.80, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(130, 62, 26, 0.42)';
    const motifCount = 16;
    for (let i = 0; i < motifCount; i++) {
      const a = (i / motifCount) * Math.PI * 2;
      const mx = cx + Math.cos(a) * rMax * 0.72;
      const my = cy + Math.sin(a) * rMax * 0.72;
      ctx2d.save();
      ctx2d.translate(mx, my);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(8, 0);
      ctx2d.lineTo(0, 5);
      ctx2d.lineTo(-8, 0);
      ctx2d.lineTo(0, -5);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.01, clipCircle: true });

  mountSurfaceDecal('djembe_skin_decal', skinMesh, matSkinDecal, [L.rHead * 1.66, L.rHead * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Secondary Hardware: 3 Wrapped Metal Flesh & Tuning Rings
  const uCrown = 0.915;
  const uCollar = 0.865;
  const uWaistRing = 0.475;
  const ringDefs = [
    ['djembe_ring_crown', uCrown, evalShellRadius(uCrown) + 0.009 * S, matIron],
    ['djembe_ring_collar', uCollar, evalShellRadius(uCollar) + 0.012 * S, matBrass],
    ['djembe_ring_waist', uWaistRing, evalShellRadius(uWaistRing) + 0.011 * S, matIron]
  ];
  for (const [rName, uPos, rRing, rMat] of ringDefs) {
    const rGeo = new THREE.TorusGeometry(rRing, L.rRingTube, 8, radialSeg);
    const rMesh = markNamedPart(makeMesh(rName, rGeo, rMat));
    rMesh.rotation.x = Math.PI * 0.5;
    rMesh.position.set(0, uPos * L.drumH, 0);
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  // Vertical Rope-Tuning Lattice (12 cords hugging the goblet bowl)
  const ropeSegT = lodSeg(10, 6);
  const ropeSegR = 6;
  for (let i = 0; i < L.ropeCount; i++) {
    const ang = (i / L.ropeCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [];
    const steps = 6;
    for (let k = 0; k <= steps; k++) {
      const f = k / steps;
      const u = uWaistRing + (uCollar - uWaistRing) * f;
      const rCord = evalShellRadius(u) + 0.011 * S;
      const twist = (i % 2 === 0 ? 1 : -1) * 0.045 * Math.sin(f * Math.PI);
      const aTw = ang + twist;
      pts.push([Math.cos(aTw) * rCord, u * L.drumH, Math.sin(aTw) * rCord]);
    }
    const cordGeo = makeTaperedTube(pts, L.rRope, ropeSegT, ropeSegR);
    const cordMesh = makeMesh(`djembe_rope_vert_${i + 1}`, cordGeo, matRope);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // Horizontal Mali-Weave Tuning Bands around Bowl Mid-Section
  const weaveUpperGeo = wrapRibbonOnSurface(
    (y) => evalShellRadius(y / L.drumH) + 0.013 * S,
    L.drumH * 0.65,
    L.drumH * 0.71,
    { turns: 2.0, samples: 40, thickness: 0.008 * S, width: 0.014 * S, profile: 'round' }
  );
  const weaveUpper = markNamedPart(makeMesh('djembe_weave_upper', weaveUpperGeo, matRope));
  animGroup.add(weaveUpper);
  weaveUpperGeo.dispose();

  const weaveLowerGeo = wrapRibbonOnSurface(
    (y) => evalShellRadius(y / L.drumH) + 0.013 * S,
    L.drumH * 0.56,
    L.drumH * 0.62,
    { turns: 2.0, samples: 40, thickness: 0.008 * S, width: 0.014 * S, startDeg: 180, profile: 'round' }
  );
  const weaveLower = markNamedPart(makeMesh('djembe_weave_lower', weaveLowerGeo, matRope));
  animGroup.add(weaveLower);
  weaveLowerGeo.dispose();

  // Carved Dark-Timber Relief Rings & Artisanal Woven Cloth Skirt on Stem
  const stemCarveDefs = [
    ['djembe_stem_carving_low', 0.11, 0.17, 0.009 * S],
    ['djembe_stem_carving_mid', 0.34, 0.41, 0.009 * S]
  ];
  for (const [cName, u0, u1, ridgeOut] of stemCarveDefs) {
    const uMid = (u0 + u1) * 0.5;
    const r0 = evalShellRadius(u0) - 0.004 * S;
    const rMid = evalShellRadius(uMid) + ridgeOut;
    const r1 = evalShellRadius(u1) - 0.004 * S;
    const cGeo = makeLatheProfile([
      [0, u0 * L.drumH],
      [r0, u0 * L.drumH],
      [rMid, (u0 + (u1 - u0) * 0.32) * L.drumH],
      [rMid * 1.02, uMid * L.drumH],
      [rMid, (u0 + (u1 - u0) * 0.68) * L.drumH],
      [r1, u1 * L.drumH],
      [0, u1 * L.drumH]
    ], lodSeg(20, 14));
    const cMesh = markNamedPart(makeMesh(cName, cGeo, matWoodDark));
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  // Woven Tribal Cloth Band Wrapping the Stem Waist
  const uCloth0 = 0.20;
  const uCloth1 = 0.32;
  const clothGeo = makeLatheProfile([
    [0, uCloth0 * L.drumH],
    [evalShellRadius(uCloth0) + 0.007 * S, uCloth0 * L.drumH],
    [evalShellRadius((uCloth0 + uCloth1) * 0.5) + 0.011 * S, ((uCloth0 + uCloth1) * 0.5) * L.drumH],
    [evalShellRadius(uCloth1) + 0.007 * S, uCloth1 * L.drumH],
    [0, uCloth1 * L.drumH]
  ], lodSeg(22, 16));
  const clothMesh = markNamedPart(makeMesh('djembe_cloth_skirt', clothGeo, matCloth));
  animGroup.add(clothMesh);
  clothGeo.dispose();

  // Asymmetric Side Carry Handle Loop (+X side) with Dual Leather Keeper Cuffs
  const handlePts = [
    [evalShellRadius(0.54) + 0.006 * S, 0.54 * L.drumH, 0],
    [evalShellRadius(0.60) + 0.044 * S, 0.60 * L.drumH, 0],
    [evalShellRadius(0.70) + 0.046 * S, 0.70 * L.drumH, 0],
    [evalShellRadius(0.76) + 0.006 * S, 0.76 * L.drumH, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0095 * S, 10, 8);
  const handleMesh = markNamedPart(makeMesh('djembe_carry_handle', handleGeo, matCloth));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const cuffGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.4);
  for (const [idx, uCuff] of [[1, 0.54], [2, 0.76]]) {
    const cuff = makeMesh(`djembe_handle_cuff_${idx}`, cuffGeo, matWoodDark);
    cuff.position.set(evalShellRadius(uCuff) + 0.010 * S, uCuff * L.drumH, 0);
    animGroup.add(cuff);
  }
  cuffGeo.dispose();

  // Stage Clip-On Percussion Mic Pod (-Z / back-left rim, provides back_34 detail + localized nightMode LED)
  const micAng = Math.PI * 1.15;
  const rMicRing = evalShellRadius(uCollar) + 0.014 * S;
  const micX = Math.cos(micAng) * rMicRing;
  const micZ = Math.sin(micAng) * rMicRing;
  const micClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const micClip = markNamedPart(makeMesh('djembe_stage_mic_clip', micClipGeo, matIron));
  micClip.position.set(micX, uCollar * L.drumH, micZ);
  micClip.rotation.y = -micAng + Math.PI * 0.5;
  animGroup.add(micClip);
  micClipGeo.dispose();

  const micPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const micPod = makeMesh('djembe_stage_mic_pod', micPodGeo, matRubber);
  micPod.position.set(micX * 1.07, (uCollar + 0.032) * L.drumH, micZ * 1.07);
  micPod.rotation.y = -micAng + Math.PI * 0.5;
  animGroup.add(micPod);
  micPodGeo.dispose();

  const micLedGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const micLed = makeMesh('djembe_stage_mic_led', micLedGeo, matLed, false);
  micLed.position.set(micX * 1.12, (uCollar + 0.036) * L.drumH, micZ * 1.12);
  animGroup.add(micLed);
  micLedGeo.dispose();

  // 3. Toggleable Structure A: Traditional West African Kessing / Sese Rattle Ears
  if (L.hasKessings) {
    const kessingShape = [
      [-0.016 * S, 0.0],
      [-0.048 * S, 0.038 * S],
      [-0.056 * S, 0.095 * S],
      [-0.034 * S, 0.145 * S],
      [0.0, 0.168 * S],
      [0.034 * S, 0.145 * S],
      [0.056 * S, 0.095 * S],
      [0.048 * S, 0.038 * S],
      [0.016 * S, 0.0]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kessingShape, 0.007 * S, 0.0022 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const tangGeo = makeRoundedBox(0.018 * S, 0.052 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const jingleGeo = new THREE.TorusGeometry(0.010 * S, 0.0026 * S, 6, 10);

    const kessingAngles = [Math.PI * 0.5, Math.PI * 0.5 + (Math.PI * 2) / 3, Math.PI * 0.5 + (Math.PI * 4) / 3];
    for (let ki = 0; ki < kessingAngles.length; ki++) {
      const ka = kessingAngles[ki];
      const rAnchor = evalShellRadius(uCrown) + 0.010 * S;
      const kx = Math.cos(ka) * rAnchor;
      const kz = Math.sin(ka) * rAnchor;
      const yaw = -ka + Math.PI * 0.5;

      const tang = makeMesh(`djembe_kessing_tang_${ki + 1}`, tangGeo, matIron);
      tang.position.set(kx, uCrown * L.drumH + 0.010 * S, kz);
      tang.rotation.y = yaw;
      animGroup.add(tang);

      const leaf = markNamedPart(makeMesh(`djembe_kessing_leaf_${ki + 1}`, leafGeo, matBrass));
      leaf.position.set(kx + Math.cos(ka) * 0.008 * S, uCrown * L.drumH + 0.020 * S, kz + Math.sin(ka) * 0.008 * S);
      leaf.rotation.set(0, yaw, 0);
      leaf.rotateX(-0.34);
      animGroup.add(leaf);

      const jingleOffsets = [[-0.048 * S, 0.088 * S], [0, 0.165 * S], [0.048 * S, 0.088 * S]];
      for (let ji = 0; ji < jingleOffsets.length; ji++) {
        const [jx, jy] = jingleOffsets[ji];
        const jingle = makeMesh(`djembe_kessing_jingle_${ki + 1}_${ji + 1}`, jingleGeo, matIron);
        const cosT = Math.cos(-0.34);
        const sinT = Math.sin(-0.34);
        const localY = jy * cosT;
        const localZ = -jy * sinT;
        const wx = kx + Math.cos(ka) * (0.012 * S + localZ) - Math.sin(ka) * jx;
        const wz = kz + Math.sin(ka) * (0.012 * S + localZ) + Math.cos(ka) * jx;
        jingle.position.set(wx, uCrown * L.drumH + 0.020 * S + localY, wz);
        jingle.rotation.y = yaw;
        animGroup.add(jingle);
      }
    }
    leafGeo.dispose();
    tangGeo.dispose();
    jingleGeo.dispose();
  }

  // 4. Toggleable Structure B: Collapsible Stage Floor Stand + Resting Rhythm Mallet
  if (L.hasStageStand) {
    const rStandUpper = evalShellRadius(0.18) + 0.026 * S;
    const standUpperY = 0.18 * L.drumH;
    const rStandBase = L.rFoot + 0.085 * S;
    const standRingGeo = new THREE.TorusGeometry(rStandUpper, 0.011 * S, 8, radialSeg);
    const standRing = markNamedPart(makeMesh('djembe_stand_collar', standRingGeo, matIron));
    standRing.rotation.x = Math.PI * 0.5;
    standRing.position.set(0, standUpperY, 0);
    animGroup.add(standRing);
    standRingGeo.dispose();

    const footPadGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.022 * S, 0.016 * S],
      [0.015 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 12);
    const standLedGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    for (let li = 0; li < 3; li++) {
      const la = (li / 3) * Math.PI * 2 + Math.PI * 0.16;
      const topPt = [Math.cos(la) * rStandUpper, standUpperY, Math.sin(la) * rStandUpper];
      const botPt = [Math.cos(la) * rStandBase, 0.016 * S, Math.sin(la) * rStandBase];
      makeStrutBetween(`djembe_stand_leg_${li + 1}`, topPt, botPt, 0.011 * S, matIron, {
        parent: animGroup, embed: 0.012 * S
      });
      const pad = makeMesh(`djembe_stand_foot_${li + 1}`, footPadGeo, matRubber);
      pad.position.set(botPt[0], 0, botPt[2]);
      animGroup.add(pad);

      const led = makeMesh(`djembe_stand_led_${li + 1}`, standLedGeo, matLed, false);
      led.position.set(Math.cos(la) * (rStandBase + 0.010 * S), 0.018 * S, Math.sin(la) * (rStandBase + 0.010 * S));
      animGroup.add(led);
    }
    footPadGeo.dispose();
    standLedGeo.dispose();

    // Resting Wooden Percussion Beater leaned cleanly against the stand collar
    const beaterBot = [-rStandBase * 0.78, 0.012 * S, rStandBase * 0.72];
    const beaterTop = [-rStandUpper * 0.92, standUpperY + 0.14 * S, rStandUpper * 0.72];
    makeStrutBetween('djembe_beater_shaft', beaterBot, beaterTop, [0.008 * S, 0.007 * S], matWoodDark, {
      parent: animGroup, embed: 0.006 * S
    });
    const beaterHeadGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const beaterHead = markNamedPart(makeMesh('djembe_beater_head', beaterHeadGeo, matCloth));
    beaterHead.position.set(beaterTop[0], beaterTop[1], beaterTop[2]);
    animGroup.add(beaterHead);
    beaterHeadGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.drumH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rHead + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_djembe_body',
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