// Asset: djembe | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted West African goblet drum with Mali-weave tension ropes, goatskin head,
// carved stem flutes, optional kente carry strap, and optional ksing-ksing jingle ears.

export const meta = {
  id: 'djembe',
  name: 'Carved West African Djembe',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'percussion_prop', 'customizable_colorway'],
  sceneTags: ['djembe', 'drum', 'percussion', 'music', 'stage', 'wood', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the goatskin drumhead for resting mallets or stage pickups',
    vfx_impact: 'Center strike zone on the drumhead for percussion shockwave or rhythm VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_carved',
      options: ['mahogany_carved', 'ebony_tribal', 'savanna_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.76,
      step: 0.04
    },
    hasCarryStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasJingleEars: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Stage Djembe',
      values: { colorway: 'mahogany_carved', accentColor: '', drumHeight: 0.62, hasCarryStrap: true, hasJingleEars: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terracotta Djembe',
      values: { colorway: 'savanna_terracotta', accentColor: '', drumHeight: 0.48, hasCarryStrap: false, hasJingleEars: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Ebony Ceremonial',
      values: { colorway: 'ebony_tribal', accentColor: '', drumHeight: 0.76, hasCarryStrap: true, hasJingleEars: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Stage Spotlight',
      values: { colorway: 'ebony_tribal', accentColor: '#FF9E2C', drumHeight: 0.64, hasCarryStrap: true, hasJingleEars: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Jingle-Ear Studio Djembe',
      values: { colorway: 'savanna_terracotta', accentColor: '#00E5FF', drumHeight: 0.56, hasCarryStrap: false, hasJingleEars: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'acoustic_stage_stool',
    'brass_conga_pair',
    'wooden_marimba_stand',
    'stage_condenser_mic'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_carved', 'ebony_tribal', 'savanna_terracotta'], 'mahogany_carved');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.48, 0.76, 0.62);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const hasJingleEars = options.hasJingleEars !== undefined ? Boolean(options.hasJingleEars) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, drumHeight, hasCarryStrap, hasJingleEars, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mahogany_carved: {
      wood: '#7C4326', woodDark: '#522A16', skin: '#EFE0C4',
      rope: '#C93B4B', sash: '#D98E2B', iron: '#363D47', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C'
    },
    ebony_tribal: {
      wood: '#3A2C27', woodDark: '#231A17', skin: '#E6D6B8',
      rope: '#D4A24C', sash: '#2F6FD6', iron: '#2C323B', brass: '#E2B454', rubber: '#1F2227', glow: '#FF9E2C'
    },
    savanna_terracotta: {
      wood: '#A65E38', woodDark: '#733D21', skin: '#F4E7CE',
      rope: '#2E6F40', sash: '#C93B4B', iron: '#3E4652', brass: '#CFA049', rubber: '#2A2E35', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_carved;
  const glowHex = resolveHex(accentColor, pal.glow);

  const drumH = drumHeight * S;
  const rScale = (0.86 + 0.22 * ((drumHeight - 0.48) / 0.28)) * S;
  const L = strictLayout({
    S,
    drumH,
    footPadH: 0.022 * S,
    rFoot: 0.118 * rScale,
    rWaist: 0.082 * rScale,
    rLowerBowl: 0.122 * rScale,
    rBelly: 0.172 * rScale,
    rRim: 0.164 * rScale,
    yWaist: drumH * 0.34,
    yLowerRing: drumH * 0.50,
    yBelly: drumH * 0.78,
    yUpperRing: drumH * 0.915,
    yFleshHoop: drumH * 0.962,
    headCrownY: drumH + 0.008 * S,
    ropeCount: 16,
    fluteCount: 12,
    hasCarryStrap,
    hasJingleEars
  });

  const matWood = makeMat('mat_djembe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_djembe_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.03
  });
  const matSkin = makeMat('mat_djembe_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.78, metalness: 0.02, microKind: 'leather', normalScale: 0.35
  });
  const matRope = makeMat('mat_djembe_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSash = makeMat('mat_djembe_sash', 'secondary_trim', {
    color: pal.sash, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_djembe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_djembe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_djembe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_djembe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_carved;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_djembe_wood) matByName.mat_djembe_wood.color.set(p.wood);
    if (matByName.mat_djembe_wood_dark) matByName.mat_djembe_wood_dark.color.set(p.woodDark);
    if (matByName.mat_djembe_skin) matByName.mat_djembe_skin.color.set(p.skin);
    if (matByName.mat_djembe_rope) matByName.mat_djembe_rope.color.set(p.rope);
    if (matByName.mat_djembe_sash) matByName.mat_djembe_sash.color.set(p.sash);
    if (matByName.mat_djembe_iron) matByName.mat_djembe_iron.color.set(p.iron);
    if (matByName.mat_djembe_brass) matByName.mat_djembe_brass.color.set(p.brass);
    if (matByName.mat_djembe_rubber) matByName.mat_djembe_rubber.color.set(p.rubber);
    if (matByName.mat_djembe_glow) {
      matByName.mat_djembe_glow.color.set(g);
      setDayEmissive(matByName.mat_djembe_glow, g, 0.16);
      setNightEmissive(matByName.mat_djembe_glow, g, 1.35);
    }
  });

  // 1. Protective Rubber Base Bumper Ring (flat at y = 0)
  const rubberProfile = [
    [0, 0],
    [L.rFoot + 0.008 * S, 0],
    [L.rFoot + 0.011 * S, L.footPadH * 0.45],
    [L.rFoot + 0.006 * S, L.footPadH],
    [0, L.footPadH]
  ];
  const baseRingGeo = makeLatheProfile(rubberProfile, lodSeg(24, 14), null, 38);
  const baseRingMesh = markNamedPart(makeMesh('djembe_base_rubber_ring', baseRingGeo, matRubber));
  animGroup.add(baseRingMesh);
  baseRingGeo.dispose();

  // 2. Sculpted Goblet Hardwood Shell (watertight lathe from footPadH to drumH)
  const shellProfile = [
    [0, L.footPadH * 0.8],
    [L.rFoot, L.footPadH * 0.8],
    [L.rFoot * 1.02, L.drumH * 0.09],
    [L.rFoot * 0.94, L.drumH * 0.18],
    [L.rWaist * 1.08, L.drumH * 0.27],
    [L.rWaist, L.yWaist],
    [L.rWaist * 1.07, L.drumH * 0.41],
    [L.rLowerBowl, L.yLowerRing],
    [L.rBelly * 0.86, L.drumH * 0.60],
    [L.rBelly * 0.97, L.drumH * 0.70],
    [L.rBelly, L.yBelly],
    [L.rBelly * 0.985, L.drumH * 0.86],
    [L.rRim * 1.015, L.yUpperRing],
    [L.rRim, L.drumH * 0.975],
    [L.rRim * 0.95, L.drumH * 0.988],
    [0, L.drumH * 0.988]
  ];
  const shellGeo = makeLatheProfile(shellProfile, lodSeg(24, 14), null, 45);
  const shellMesh = markNamedPart(makeMesh('djembe_goblet_shell', shellGeo, matWood));
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // 3. Carved Waist Collar & 12 Stem Relief Flutes (360° back & front detail)
  const collarGeo = makeLatheProfile([
    [0, L.yWaist - 0.018 * S],
    [L.rWaist + 0.008 * S, L.yWaist - 0.014 * S],
    [L.rWaist + 0.012 * S, L.yWaist],
    [L.rWaist + 0.008 * S, L.yWaist + 0.014 * S],
    [0, L.yWaist + 0.018 * S]
  ], lodSeg(20, 12), null, 35);
  const waistCollar = markNamedPart(makeMesh('djembe_waist_collar', collarGeo, matWoodDark));
  animGroup.add(waistCollar);
  collarGeo.dispose();

  const fluteH = L.drumH * 0.22;
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, fluteH, 0.016 * S, 0.005 * S, 1, 2.5));
  for (let i = 0; i < L.fluteCount; i++) {
    const ang = (i / L.fluteCount) * Math.PI * 2;
    const rFlute = L.rFoot * 0.93;
    const flute = makeMesh(`djembe_stem_flute_${i + 1}`, fluteGeo, matWoodDark);
    flute.position.set(Math.sin(ang) * rFlute, L.drumH * 0.175, Math.cos(ang) * rFlute);
    flute.rotation.set(0.11 * Math.cos(ang), ang, -0.11 * Math.sin(ang));
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  // 4. Front & Back Brass Resonance Medallions (localized nightEmissive accent)
  const medBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const medCoreGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
  for (const [mTag, sz] of [['front', 1], ['back', -1]]) {
    const rMed = L.rFoot * 0.985;
    const medBase = markNamedPart(makeMesh(`djembe_medallion_${mTag}`, medBaseGeo, matBrass));
    medBase.position.set(0, L.drumH * 0.135, sz * rMed);
    medBase.rotation.x = sz * (Math.PI * 0.5);
    const medCore = makeMesh(`djembe_medallion_core_${mTag}`, medCoreGeo, matGlow, false);
    medCore.position.set(0, L.drumH * 0.135, sz * (rMed + 0.008 * S));
    medCore.scale.set(1.0, 1.0, 0.55);
    animGroup.add(medBase, medCore);
  }
  medBaseGeo.dispose();
  medCoreGeo.dispose();

  // 5. Goatskin Drumhead + Circular Canvas Decal
  const headProfile = [
    [0, L.drumH * 0.972],
    [L.rRim + 0.006 * S, L.drumH * 0.972],
    [L.rRim + 0.008 * S, L.drumH * 0.992],
    [L.rRim * 0.96, L.headCrownY],
    [0, L.headCrownY]
  ];
  const headGeo = makeLatheProfile(headProfile, lodSeg(24, 14), null, 40);
  const headMesh = markNamedPart(makeMesh('djembe_drumhead', headGeo, matSkin));
  animGroup.add(headMesh);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_djembe_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#DFC8A2');
    grad.addColorStop(0.55, '#EFE0C4');
    grad.addColorStop(0.85, '#E4CFA9');
    grad.addColorStop(1, '#CBB086');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(110, 71, 38, 0.22)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(110, 71, 38, 0.34)';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 10]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = 'rgba(140, 88, 44, 0.14)';
    ctx2d.lineWidth = 2;
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.18, cy + Math.sin(a) * rad * 0.18);
      ctx2d.lineTo(cx + Math.cos(a + 0.15) * rad * 0.92, cy + Math.sin(a + 0.15) * rad * 0.92);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, clipCircle: true });

  const decalDiam = L.rRim * 1.72;
  mountSurfaceDecal('djembe_head_skin_decal', headMesh, matHeadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 6. Flesh Hoop, Upper Crown Tension Ring & Lower Waist Anchor Ring
  const rTubeRing = 0.010 * S;
  const fleshHoop = markNamedPart(makeMesh('djembe_flesh_hoop', new THREE.TorusGeometry(L.rRim + 0.005 * S, 0.011 * S, 8, lodSeg(24, 14)), matRope));
  fleshHoop.rotation.x = Math.PI * 0.5;
  fleshHoop.position.set(0, L.yFleshHoop, 0);

  const upperRing = markNamedPart(makeMesh('djembe_upper_crown_ring', new THREE.TorusGeometry(L.rRim + 0.009 * S, rTubeRing, 8, lodSeg(24, 14)), matIron));
  upperRing.rotation.x = Math.PI * 0.5;
  upperRing.position.set(0, L.yUpperRing, 0);

  const lowerRing = markNamedPart(makeMesh('djembe_lower_anchor_ring', new THREE.TorusGeometry(L.rLowerBowl + 0.008 * S, rTubeRing, 8, lodSeg(24, 14)), matIron));
  lowerRing.rotation.x = Math.PI * 0.5;
  lowerRing.position.set(0, L.yLowerRing, 0);
  animGroup.add(fleshHoop, upperRing, lowerRing);

  // 7. Vertical Mali-Weave Tension Ropes & Horizontal Braided Diamond Bands
  const rRope = 0.0046 * S;
  const rTopAttach = L.rRim + 0.008 * S;
  const rMidBowl = L.rBelly + 0.007 * S;
  const rBotAttach = L.rLowerBowl + 0.007 * S;

  for (let i = 0; i < L.ropeCount; i++) {
    const a0 = (i / L.ropeCount) * Math.PI * 2;
    const aMid = a0 + ((i % 2 === 0 ? 1 : -1) * 0.065);
    const pts = [
      [Math.sin(a0) * rBotAttach, L.yLowerRing, Math.cos(a0) * rBotAttach],
      [Math.sin(aMid) * (L.rBelly * 0.955 + 0.006 * S), L.drumH * 0.67, Math.cos(aMid) * (L.rBelly * 0.955 + 0.006 * S)],
      [Math.sin(aMid) * rMidBowl, L.yBelly, Math.cos(aMid) * rMidBowl],
      [Math.sin(a0) * rTopAttach, L.yUpperRing + 0.006 * S, Math.cos(a0) * rTopAttach]
    ];
    const ropeGeo = makeTaperedTube(pts, rRope, 6, 5, { profile: 'round' });
    const ropeMesh = makeMesh(`djembe_tension_rope_${i + 1}`, ropeGeo, matRope);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  for (const [bIdx, yBand, rBand] of [[1, L.drumH * 0.665, L.rBelly * 0.958 + 0.009 * S], [2, L.drumH * 0.725, L.rBelly * 0.992 + 0.009 * S]]) {
    const bandPts = [];
    const segs = 32;
    for (let k = 0; k < segs; k++) {
      const a = (k / segs) * Math.PI * 2;
      const wave = Math.sin(k * Math.PI * 0.5) * 0.006 * S;
      bandPts.push([Math.sin(a) * rBand, yBand + wave, Math.cos(a) * rBand]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.0062 * S, 32, 6, { closed: true, profile: 'round' });
    const bandMesh = markNamedPart(makeMesh(`djembe_mali_weave_${bIdx}`, bandGeo, matRope));
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  const knotGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    const rKnot = L.rBelly * 0.995 + 0.011 * S;
    const knot = makeMesh(`djembe_brass_knot_${k + 1}`, knotGeo, matBrass);
    knot.position.set(Math.sin(a) * rKnot, L.drumH * 0.725, Math.cos(a) * rKnot);
    animGroup.add(knot);
  }
  knotGeo.dispose();

  // 8. Optional Woven Kente Sash & Asymmetric Side Carry Strap (+X side)
  if (L.hasCarryStrap) {
    const sashPts = [];
    const rSash = L.rLowerBowl + 0.015 * S;
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      sashPts.push([Math.sin(a) * rSash, L.yLowerRing + 0.022 * S, Math.cos(a) * rSash]);
    }
    const sashGeo = makeTaperedTube(sashPts, 0.013 * S, 28, 6, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
    const sashMesh = markNamedPart(makeMesh('djembe_kente_sash', sashGeo, matSash));
    animGroup.add(sashMesh);
    sashGeo.dispose();

    const handlePts = [
      [rTopAttach - 0.004 * S, L.yUpperRing - 0.008 * S, 0],
      [L.rBelly + 0.042 * S, L.yBelly + 0.025 * S, 0.014 * S],
      [L.rBelly + 0.046 * S, L.drumH * 0.65, 0.016 * S],
      [rBotAttach - 0.004 * S, L.yLowerRing + 0.010 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.012 * S, 0.015 * S, 0.015 * S, 0.012 * S], 14, 6, {
      profile: 'strap', aspect: 0.55, normalHint: [1, 0, 0]
    });
    const handleMesh = markNamedPart(makeMesh('djembe_carry_handle', handleGeo, matSash));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const claspGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const claspTop = makeMesh('djembe_strap_clasp_top', claspGeo, matBrass);
    claspTop.position.set(rTopAttach + 0.006 * S, L.yUpperRing - 0.008 * S, 0);
    claspTop.rotation.y = Math.PI * 0.5;
    const claspBot = makeMesh('djembe_strap_clasp_bot', claspGeo, matBrass);
    claspBot.position.set(rBotAttach + 0.006 * S, L.yLowerRing + 0.010 * S, 0);
    claspBot.rotation.y = Math.PI * 0.5;
    animGroup.add(claspTop, claspBot);
    claspGeo.dispose();
  }

  // 9. Optional Traditional Ksing-Ksing Hammered Brass Jingle Ears
  if (L.hasJingleEars) {
    const earShape = [
      [-0.014 * S, 0],
      [-0.042 * S, 0.045 * S],
      [-0.036 * S, 0.115 * S],
      [0, 0.155 * S],
      [0.036 * S, 0.115 * S],
      [0.042 * S, 0.045 * S],
      [0.014 * S, 0]
    ];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, 0.006 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const jingleGeo = new THREE.TorusGeometry(0.009 * S, 0.0024 * S, 6, 8);
    const earAngles = [-Math.PI * 0.25, Math.PI * 0.55, Math.PI * 1.18];

    earAngles.forEach((ang, idx) => {
      const earGroup = new THREE.Group();
      earGroup.name = `djembe_jingle_ear_group_${idx + 1}`;
      const rMount = L.rRim + 0.006 * S;
      const mx = Math.sin(ang) * rMount;
      const mz = Math.cos(ang) * rMount;
      earGroup.position.set(mx, L.yUpperRing, mz);
      earGroup.rotation.set(0, ang, 0);

      const earPlate = markNamedPart(makeMesh(`djembe_jingle_ear_${idx + 1}`, earGeo, matBrass));
      earPlate.position.set(0, 0.018 * S, 0.022 * S);
      earPlate.rotation.x = 0.28;
      earGroup.add(earPlate);

      makeStrutBetween(
        `djembe_jingle_tang_${idx + 1}`,
        [0, -0.004 * S, -0.014 * S],
        [0, 0.028 * S, 0.024 * S],
        0.0045 * S,
        matIron,
        { parent: earGroup, embed: 0.006 * S }
      );

      const ringOffsets = [
        [-0.038 * S, 0.068 * S], [-0.030 * S, 0.118 * S], [0, 0.152 * S],
        [0.030 * S, 0.118 * S], [0.038 * S, 0.068 * S]
      ];
      ringOffsets.forEach(([rx, ry], rIdx) => {
        const jRing = makeMesh(`djembe_jingle_ring_${idx + 1}_${rIdx + 1}`, jingleGeo, matIron);
        jRing.position.set(rx, 0.018 * S + ry * Math.cos(0.28), 0.022 * S + ry * Math.sin(0.28) + 0.005 * S);
        jRing.rotation.y = (rIdx % 2 === 0 ? 0.35 : -0.35);
        earGroup.add(jRing);
      });

      animGroup.add(earGroup);
    });
    earGeo.dispose();
    jingleGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.headCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_impact', animGroup, [0, L.headCrownY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_djembe_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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