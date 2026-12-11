// Asset: brass_sextant | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Maritime brass sextant with graduated 60-degree sector frame, articulated index arm, optical telescope, horizon mirror, sun-shade filters, and optional museum plinth.
// Rig: handheld_showcase (anim_root + index_arm_pivot + core_pivot) | Pivot: bottom-center | Align: auto-bottom

export const meta = {
  id: 'brass_sextant',
  name: 'Brass Maritime Sextant',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['sextant', 'brass', 'nautical', 'navigation', 'science', 'astronomy', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top label anchor above the sextant apex hub for floating UI callouts or tooltips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'royal_gold', 'oxidized_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    arcRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.04
    },
    hasSunFilters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPedestal: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Museum Sextant',
      values: { colorway: 'antique_brass', accentColor: '', arcRadius: 0.48, hasSunFilters: true, hasPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Bronze Sextant',
      values: { colorway: 'oxidized_bronze', accentColor: '', arcRadius: 0.38, hasSunFilters: false, hasPedestal: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Admiralty Gold Sextant',
      values: { colorway: 'royal_gold', accentColor: '', arcRadius: 0.58, hasSunFilters: true, hasPedestal: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Watch Illuminated Sextant',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', arcRadius: 0.50, hasSunFilters: true, hasPedestal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Royal Gold Sextant',
      values: { colorway: 'royal_gold', accentColor: '#00E5FF', arcRadius: 0.46, hasSunFilters: true, hasPedestal: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_armillary_sphere',
    'antique_ship_compass',
    'nautical_spyglass_telescope',
    'celestial_star_globe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'royal_gold', 'oxidized_bronze'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const arcRadius = clamp(options.arcRadius, 0.38, 0.58, 0.48);
  const hasSunFilters = options.hasSunFilters !== undefined ? Boolean(options.hasSunFilters) : true;
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, arcRadius, hasSunFilters, hasPedestal, nightMode, scale: S
  });

  const PALETTES = {
    antique_brass:   { brass: '#D4A24C', darkBrass: '#7D5C2B', silver: '#D4DCE4', wood: '#6E3F24', velvet: '#1D334A', glow: '#FF9E2C' },
    royal_gold:      { brass: '#E6B954', darkBrass: '#8C6828', silver: '#EAEFF5', wood: '#5A2C22', velvet: '#5C1B28', glow: '#00E5FF' },
    oxidized_bronze: { brass: '#A9834D', darkBrass: '#4E4438', silver: '#B8C4CE', wood: '#4F3624', velvet: '#223B34', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rArc = arcRadius * S;
  const arcRimW = 0.072 * S;
  const frameDepth = 0.030 * S;
  const halfSpanRad = (34 * Math.PI) / 180;
  const plinthW = Math.max(0.68 * S, rArc * 1.48);
  const plinthH = hasPedestal ? 0.14 * S : 0;
  const plinthD = 0.42 * S;
  const cradleLift = hasPedestal ? 0.10 * S : 0.042 * S;
  const apexY = plinthH + cradleLift + rArc + arcRimW * 0.5;
  const rHub = 0.078 * S;

  const L = strictLayout({
    S, rArc, arcRimW, frameDepth, halfSpanRad,
    plinthW, plinthH, plinthD, cradleLift, apexY, rHub
  });

  const matBrass = makeMat('mat_sextant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matDarkBrass = makeMat('mat_sextant_dark_brass', 'secondary_trim', {
    color: pal.darkBrass, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matSilver = makeMat('mat_sextant_silver', 'primary_surface', {
    color: pal.silver, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matWood = makeMat('mat_sextant_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_sextant_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLens = makeMat('mat_sextant_lens', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matFilterAmber = makeMat('mat_sextant_filter_amber', 'glass_clear', {
    color: '#D96B27', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matFilterEmerald = makeMat('mat_sextant_filter_emerald', 'glass_clear', {
    color: '#2B8C5E', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matLampGlow = makeMat('mat_sextant_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sextant_brass) matByName.mat_sextant_brass.color.set(p.brass);
    if (matByName.mat_sextant_dark_brass) matByName.mat_sextant_dark_brass.color.set(p.darkBrass);
    if (matByName.mat_sextant_silver) matByName.mat_sextant_silver.color.set(p.silver);
    if (matByName.mat_sextant_wood) matByName.mat_sextant_wood.color.set(p.wood);
    if (matByName.mat_sextant_velvet) matByName.mat_sextant_velvet.color.set(p.velvet);
    if (matByName.mat_sextant_lamp_glow) {
      matByName.mat_sextant_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sextant_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sextant_lamp_glow, gHex, 1.45);
    }
  });

  // 1. Optional Museum Pedestal & Cradle
  if (hasPedestal) {
    const plinth = markNamedPart(makeMesh(
      'sextant_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness),
      matWood
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const velvetBed = makeMesh(
      'sextant_plinth_velvet',
      makeRecessedPanel(L.plinthW * 0.88, 0.026 * S, L.plinthD * 0.78, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }),
      matVelvet
    );
    velvetBed.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(velvetBed);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.088 * S, 0.009 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`sextant_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'sextant_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.078 * S, 0.032 * S, 0.009 * S, 2, 2.5)),
      matBrass
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_sextant_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1A1410';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F5E4BE';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MARITIME SEXTANT', w * 0.5, h * 0.38, w - 48);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('60° VERNIER ARC · EST. 1759', w * 0.5, h * 0.72, w - 56);
    }, {
      width: 512, height: 144, roughness: 0.28, metalness: 0.30,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.75,
      nightUseAccent: true
    });
    mountSurfaceDecal('sextant_plaque_face', plaqueBezel, matPlaque, [0.255 * S, 0.056 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const postProfile = [
      [0, 0], [0.026 * S, 0], [0.024 * S, 0.016 * S], [0.015 * S, 0.024 * S],
      [0.012 * S, 0.065 * S], [0.018 * S, 0.085 * S], [0.016 * S, 0.115 * S], [0, 0.115 * S]
    ];
    const postGeo = makeLatheProfile(postProfile, lodSeg(14, 10));
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.054 * S, 0.008 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
      const ang = sx * (20 * Math.PI) / 180;
      const cx = Math.sin(ang) * L.rArc;
      const arcOuterY = L.apexY - Math.cos(ang) * (L.rArc + L.arcRimW * 0.45);
      const postH = Math.max(0.04 * S, arcOuterY - L.plinthH);

      const post = makeMesh(`sextant_cradle_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matBrass);
      post.scale.set(1, postH / (0.115 * S), 1);
      post.position.set(cx, L.plinthH - 0.006 * S, 0);
      animGroup.add(post);

      const yoke = makeMesh(`sextant_cradle_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matDarkBrass);
      yoke.position.set(cx, arcOuterY + 0.004 * S, 0);
      yoke.rotation.z = -ang;
      animGroup.add(yoke);
    }
    postGeo.dispose();
    yokeGeo.dispose();
  } else {
    const standFootGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.026 * S, 0.014 * S], [0.016 * S, 0.022 * S], [0.016 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
      const ang = sx * (22 * Math.PI) / 180;
      const fx = Math.sin(ang) * (L.rArc + L.arcRimW * 0.28);
      const fy = L.apexY - Math.cos(ang) * (L.rArc + L.arcRimW * 0.42);
      const standFoot = makeMesh(`sextant_arc_foot_${sx > 0 ? 'l' : 'r'}`, standFootGeo, matDarkBrass);
      standFoot.position.set(fx, fy - 0.042 * S, 0);
      animGroup.add(standFoot);
    }
    standFootGeo.dispose();
  }

  // 2. Primary Sector Arc Limb & Silvered Inlay Scale
  const rOuter = L.rArc + L.arcRimW * 0.5;
  const rInner = L.rArc - L.arcRimW * 0.5;
  const arcSteps = lodSeg(22, 14);
  const arcPts = [];
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const a = -L.halfSpanRad + t * (2 * L.halfSpanRad);
    arcPts.push([Math.sin(a) * rOuter, -Math.cos(a) * rOuter]);
  }
  for (let i = arcSteps; i >= 0; i--) {
    const t = i / arcSteps;
    const a = -L.halfSpanRad + t * (2 * L.halfSpanRad);
    arcPts.push([Math.sin(a) * rInner, -Math.cos(a) * rInner]);
  }
  const arcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, L.frameDepth, 0.005 * S, {
    axis: 'z', bevelSegments: 2, cornerRadius: 0.004 * S
  }));
  const arcMesh = markNamedPart(makeMesh('sextant_arc_limb', arcGeo, matBrass));
  arcMesh.position.set(0, L.apexY, 0);
  animGroup.add(arcMesh);
  arcGeo.dispose();

  const scalePts = [];
  const rScaleOut = L.rArc + L.arcRimW * 0.28;
  const rScaleIn = L.rArc - L.arcRimW * 0.28;
  const scaleSpan = L.halfSpanRad * 0.90;
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const a = -scaleSpan + t * (2 * scaleSpan);
    scalePts.push([Math.sin(a) * rScaleOut, -Math.cos(a) * rScaleOut]);
  }
  for (let i = arcSteps; i >= 0; i--) {
    const t = i / arcSteps;
    const a = -scaleSpan + t * (2 * scaleSpan);
    scalePts.push([Math.sin(a) * rScaleIn, -Math.cos(a) * rScaleIn]);
  }
  const scaleGeo = makeBeveledExtrude(scalePts, 0.008 * S, 0.002 * S, {
    axis: 'z', bevelSegments: 1, cornerRadius: 0.002 * S
  });
  const scaleMesh = markNamedPart(makeMesh('sextant_silver_scale', scaleGeo, matSilver));
  scaleMesh.position.set(0, L.apexY, L.frameDepth * 0.5 + 0.003 * S);
  animGroup.add(scaleMesh);
  scaleGeo.dispose();

  const tickGeo = makeRoundedBox(0.0045 * S, 0.018 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  for (let i = -3; i <= 3; i++) {
    const a = (i / 3) * (scaleSpan * 0.85);
    const tick = makeMesh(`sextant_scale_tick_${i + 4}`, tickGeo, matDarkBrass, false);
    tick.position.set(Math.sin(a) * L.rArc, L.apexY - Math.cos(a) * L.rArc, L.frameDepth * 0.5 + 0.008 * S);
    tick.rotation.z = a;
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // 3. Radial Frame Limbs & Interior Lattice Truss
  const pApex = [0, L.apexY, 0];
  const limbAng = L.halfSpanRad * 0.88;
  const pLeftArc = [-Math.sin(limbAng) * L.rArc, L.apexY - Math.cos(limbAng) * L.rArc, 0];
  const pRightArc = [Math.sin(limbAng) * L.rArc, L.apexY - Math.cos(limbAng) * L.rArc, 0];
  const pMidArc = [0, L.apexY - L.rArc, 0];

  const leftLimb = markNamedPart(makeStrutBetween('sextant_limb_l', pApex, pLeftArc, [0.022 * S, 0.018 * S], matBrass, {
    embed: 0.016 * S, radialSeg: lodSeg(12, 8), parent: animGroup
  }));
  const rightLimb = markNamedPart(makeStrutBetween('sextant_limb_r', pApex, pRightArc, [0.022 * S, 0.018 * S], matBrass, {
    embed: 0.016 * S, radialSeg: lodSeg(12, 8), parent: animGroup
  }));
  makeStrutBetween('sextant_center_spoke', pApex, pMidArc, [0.016 * S, 0.013 * S], matDarkBrass, {
    embed: 0.014 * S, radialSeg: lodSeg(10, 8), parent: animGroup
  });

  const pMidL = [-Math.sin(limbAng) * L.rArc * 0.54, L.apexY - Math.cos(limbAng) * L.rArc * 0.54, 0];
  const pMidR = [Math.sin(limbAng) * L.rArc * 0.54, L.apexY - Math.cos(limbAng) * L.rArc * 0.54, 0];
  const pCrossCenter = [0, L.apexY - Math.cos(limbAng) * L.rArc * 0.54, 0];

  makeStrutBetween('sextant_cross_brace', pMidL, pMidR, 0.014 * S, matBrass, {
    embed: 0.014 * S, radialSeg: lodSeg(10, 8), parent: animGroup
  });
  makeStrutBetween('sextant_truss_diag_l', pMidL, pMidArc, 0.011 * S, matDarkBrass, {
    embed: 0.012 * S, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('sextant_truss_diag_r', pMidR, pMidArc, 0.011 * S, matDarkBrass, {
    embed: 0.012 * S, radialSeg: 8, parent: animGroup
  });

  const gussetGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, lodSeg(16, 12));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`sextant_truss_ring_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matBrass);
    gusset.position.set(sx * L.rArc * 0.16, L.apexY - L.rArc * 0.72, 0);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const crossBoss = makeMesh('sextant_cross_boss', makeLatheProfile([
    [0, -0.020 * S], [0.024 * S, -0.020 * S], [0.026 * S, 0], [0.024 * S, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(14, 10)), matBrass);
  crossBoss.rotation.x = Math.PI * 0.5;
  crossBoss.position.set(pCrossCenter[0], pCrossCenter[1], 0);
  animGroup.add(crossBoss);

  // 4. Apex Pivot Hub & Engraved Compass-Rose Medallion
  const hubGeo = makeLatheProfile([
    [0, -0.034 * S], [L.rHub * 0.84, -0.034 * S], [L.rHub, -0.022 * S],
    [L.rHub, 0.022 * S], [L.rHub * 0.86, 0.032 * S], [L.rHub * 0.72, 0.038 * S], [0, 0.038 * S]
  ], lodSeg(20, 14));
  const apexHub = markNamedPart(makeMesh('sextant_apex_hub', hubGeo, matBrass));
  apexHub.rotation.x = Math.PI * 0.5;
  apexHub.position.set(0, L.apexY, 0);
  animGroup.add(apexHub);
  hubGeo.dispose();

  const matCompassRose = makeCanvasDecal('mat_sextant_compass_rose', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#2A2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B954';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let k = 0; k < 8; k++) {
      const ang = (k * Math.PI) / 4;
      const len = k % 2 === 0 ? r * 0.78 : r * 0.52;
      ctx2d.fillStyle = k % 2 === 0 ? '#F2D078' : '#B5893C';
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      ctx2d.lineTo(cx + Math.cos(ang + 0.35) * r * 0.16, cy + Math.sin(ang + 0.35) * r * 0.16);
      ctx2d.lineTo(cx + Math.cos(ang - 0.35) * r * 0.16, cy + Math.sin(ang - 0.35) * r * 0.16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EAEFF5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.45 });

  mountSurfaceDecal('sextant_apex_medallion', apexHub, matCompassRose, [L.rHub * 1.18, L.rHub * 1.18], {
    face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 5. Rear Sculpted Walnut Handle & Tripod Resting Feet (Back 3/4 Polish)
  const handleLen = 0.24 * S;
  const handleGeo = makeLatheProfile([
    [0, -handleLen * 0.5], [0.022 * S, -handleLen * 0.48], [0.032 * S, -handleLen * 0.30],
    [0.027 * S, 0], [0.033 * S, handleLen * 0.30], [0.022 * S, handleLen * 0.48], [0, handleLen * 0.5]
  ], lodSeg(16, 12));
  const rearHandle = markNamedPart(makeMesh('sextant_rear_handle', handleGeo, matWood));
  const handleY = L.apexY - L.rArc * 0.52;
  const handleZ = -0.105 * S;
  rearHandle.position.set(0, handleY, handleZ);
  animGroup.add(rearHandle);
  handleGeo.dispose();

  for (const sy of [-1, 1]) {
    const cap = makeMesh(`sextant_handle_ferrule_${sy > 0 ? 't' : 'b'}`, makeLatheProfile([
      [0, -0.012 * S], [0.026 * S, -0.012 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(12, 8)), matBrass);
    cap.position.set(0, handleY + sy * (handleLen * 0.45), handleZ);
    animGroup.add(cap);

    makeStrutBetween(
      `sextant_handle_strut_${sy > 0 ? 't' : 'b'}`,
      [0, handleY + sy * (handleLen * 0.42), handleZ],
      [0, handleY + sy * (handleLen * 0.34), -0.008 * S],
      0.011 * S, matDarkBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const rearFootGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.013 * S, 0.055 * S], [0.019 * S, 0.068 * S], [0, 0.068 * S]
  ], lodSeg(12, 8));
  const rearFeetPos = [
    ['apex', 0, L.apexY, -0.022 * S],
    ['l', pLeftArc[0] * 0.92, pLeftArc[1] + 0.02 * S, -0.010 * S],
    ['r', pRightArc[0] * 0.92, pRightArc[1] + 0.02 * S, -0.010 * S]
  ];
  for (const [tag, rx, ry, rz] of rearFeetPos) {
    const rf = makeMesh(`sextant_rear_foot_${tag}`, rearFootGeo, matDarkBrass);
    rf.rotation.x = -Math.PI * 0.5;
    rf.position.set(rx, ry, rz);
    animGroup.add(rf);
  }
  rearFootGeo.dispose();

  // 6. Articulated Index Arm (Zeroed Rest Pose) + Index Mirror + Vernier & Micrometer Drum
  const indexArmPivot = markNamedPart(mountPivotAtLocal('index_arm_pivot', animGroup, [0, L.apexY, 0], {
    role: 'index_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 28] }
  }));

  const armZ = L.frameDepth * 0.5 + 0.022 * S;
  const armLen = L.rArc + 0.024 * S;
  const armPts = [
    [-0.036 * S, 0.030 * S], [0.036 * S, 0.030 * S],
    [0.024 * S, -armLen * 0.78], [0.052 * S, -armLen * 0.88],
    [0.052 * S, -armLen], [-0.052 * S, -armLen],
    [-0.052 * S, -armLen * 0.88], [-0.024 * S, -armLen * 0.78]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.016 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S
  }));
  const armMesh = markNamedPart(makeMesh('sextant_index_arm', armGeo, matBrass));
  armMesh.position.set(0, 0, armZ);
  indexArmPivot.add(armMesh);
  armGeo.dispose();

  const indexMirrorFrame = markNamedPart(makeMesh(
    'sextant_index_mirror_frame',
    makeRecessedPanel(0.088 * S, 0.064 * S, 0.026 * S, 0.010 * S, 0.014 * S, 0.004 * S),
    matDarkBrass
  ));
  indexMirrorFrame.position.set(0, 0.006 * S, armZ + 0.028 * S);
  indexMirrorFrame.rotation.y = -0.35;
  indexArmPivot.add(indexMirrorFrame);

  const indexMirrorGlass = makeMesh(
    'sextant_index_mirror_glass',
    makeRoundedBox(0.068 * S, 0.046 * S, 0.006 * S, 0.002 * S, 1, 2.2),
    matLens, false
  );
  indexMirrorGlass.position.set(0, 0.006 * S, armZ + 0.036 * S);
  indexMirrorGlass.rotation.y = -0.35;
  indexArmPivot.add(indexMirrorGlass);

  const vernierY = -L.rArc;
  const vernierBox = markNamedPart(makeMesh(
    'sextant_vernier_frame',
    makeRecessedPanel(0.098 * S, 0.056 * S, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S),
    matDarkBrass
  ));
  vernierBox.position.set(0, vernierY, armZ + 0.012 * S);
  indexArmPivot.add(vernierBox);

  const drumGeo = makeLatheProfile([
    [0, -0.044 * S], [0.020 * S, -0.044 * S], [0.024 * S, -0.036 * S],
    [0.024 * S, 0.036 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(16, 10));
  const microDrum = markNamedPart(makeMesh('sextant_micrometer_drum', drumGeo, matDarkBrass));
  microDrum.rotation.z = -Math.PI * 0.5;
  microDrum.position.set(0.082 * S, vernierY - 0.012 * S, armZ + 0.010 * S);
  indexArmPivot.add(microDrum);
  drumGeo.dispose();

  const loupePos = [-0.072 * S, vernierY + 0.038 * S, armZ + 0.042 * S];
  makeStrutBetween('sextant_loupe_arm', [-0.032 * S, vernierY + 0.018 * S, armZ + 0.006 * S], loupePos, 0.006 * S, matBrass, {
    embed: 0.008 * S, radialSeg: 8, parent: indexArmPivot
  });
  const loupeRim = makeMesh('sextant_loupe_rim', new THREE.TorusGeometry(0.028 * S, 0.006 * S, 8, lodSeg(16, 12)), matBrass);
  loupeRim.position.set(loupePos[0], loupePos[1], loupePos[2]);
  const loupeGlass = makeMesh('sextant_loupe_glass', new THREE.CylinderGeometry(0.025 * S, 0.025 * S, 0.006 * S, lodSeg(14, 10)), matLens, false);
  loupeGlass.rotation.x = Math.PI * 0.5;
  loupeGlass.position.set(loupePos[0], loupePos[1], loupePos[2]);
  indexArmPivot.add(loupeRim, loupeGlass);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', indexArmPivot, [0, vernierY + 0.044 * S, armZ + 0.026 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y']
  }));
  const lampHood = makeMesh('sextant_reading_lamp_hood', makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.018 * S, 0.016 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(12, 8)), matBrass);
  lampHood.rotation.x = Math.PI * 0.5;
  const lampBulb = makeMesh('sextant_reading_lamp_bulb', new THREE.SphereGeometry(0.013 * S, 10, 8), matLampGlow, false);
  lampBulb.position.set(0, -0.010 * S, 0.004 * S);
  corePivot.add(lampHood, lampBulb);

  // 7. Optical Sighting Telescope (Mounted on Right Limb, aiming across toward Horizon Mirror)
  const scopeY = L.apexY - L.rArc * 0.42;
  const scopeX = Math.sin(limbAng) * L.rArc * 0.44;
  const scopeZ = L.frameDepth * 0.5 + 0.056 * S;

  makeStrutBetween('sextant_scope_bracket', [scopeX, scopeY, 0], [scopeX, scopeY, scopeZ], 0.013 * S, matDarkBrass, {
    embed: 0.014 * S, radialSeg: 10, parent: animGroup
  });
  const scopeCollar = makeMesh('sextant_scope_collar', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, lodSeg(16, 12)), matBrass);
  scopeCollar.rotation.y = Math.PI * 0.5;
  scopeCollar.position.set(scopeX, scopeY, scopeZ);
  animGroup.add(scopeCollar);

  const scopeGeo = makeLatheProfile([
    [0, -0.155 * S], [0.026 * S, -0.155 * S], [0.028 * S, -0.130 * S],
    [0.021 * S, -0.122 * S], [0.021 * S, -0.055 * S], [0.031 * S, -0.048 * S],
    [0.031 * S, 0.075 * S], [0.038 * S, 0.088 * S], [0.038 * S, 0.145 * S], [0, 0.145 * S]
  ], lodSeg(18, 12));
  const scopeMesh = markNamedPart(makeMesh('sextant_telescope_barrel', scopeGeo, matBrass));
  scopeMesh.rotation.z = Math.PI * 0.5;
  scopeMesh.position.set(scopeX + 0.015 * S, scopeY, scopeZ);
  animGroup.add(scopeMesh);
  scopeGeo.dispose();

  const scopeRing = makeMesh('sextant_telescope_focus_ring', makeLatheProfile([
    [0, -0.014 * S], [0.034 * S, -0.014 * S], [0.034 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(16, 10)), matDarkBrass);
  scopeRing.rotation.z = Math.PI * 0.5;
  scopeRing.position.set(scopeX + 0.065 * S, scopeY, scopeZ);
  animGroup.add(scopeRing);

  const objLens = makeMesh('sextant_telescope_objective', new THREE.CylinderGeometry(0.033 * S, 0.033 * S, 0.008 * S, lodSeg(16, 10)), matLens, false);
  objLens.rotation.z = Math.PI * 0.5;
  objLens.position.set(scopeX - 0.130 * S, scopeY, scopeZ);
  const eyeLens = makeMesh('sextant_telescope_eyepiece', new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.008 * S, lodSeg(14, 10)), matLens, false);
  eyeLens.rotation.z = Math.PI * 0.5;
  eyeLens.position.set(scopeX + 0.170 * S, scopeY, scopeZ);
  animGroup.add(objLens, eyeLens);

  // 8. Horizon Mirror Assembly (Left Limb)
  const horizX = -Math.sin(limbAng) * L.rArc * 0.44;
  const horizY = scopeY;
  const horizZ = scopeZ;

  makeStrutBetween('sextant_horizon_post', [horizX, horizY, 0], [horizX, horizY, horizZ], 0.012 * S, matDarkBrass, {
    embed: 0.014 * S, radialSeg: 10, parent: animGroup
  });
  const horizBezel = markNamedPart(makeMesh(
    'sextant_horizon_mirror_bezel',
    new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, lodSeg(18, 12)),
    matBrass
  ));
  horizBezel.position.set(horizX, horizY, horizZ);
  horizBezel.rotation.y = 0.62;
  const horizGlass = makeMesh(
    'sextant_horizon_mirror_glass',
    new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.007 * S, lodSeg(16, 10)),
    matLens, false
  );
  horizGlass.position.set(horizX, horizY, horizZ);
  horizGlass.rotation.set(Math.PI * 0.5, 0, -0.62);
  animGroup.add(horizBezel, horizGlass);

  // 9. Optional Hinged Colored Optical Sun-Shade Filters
  if (hasSunFilters) {
    const filterRimGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, lodSeg(14, 10));
    const filterGlassGeo = new THREE.CylinderGeometry(0.023 * S, 0.023 * S, 0.005 * S, lodSeg(12, 8));

    const bankA = [
      [horizX + 0.072 * S, horizY + 0.095 * S, horizZ - 0.006 * S, matFilterAmber, 0.18],
      [horizX + 0.092 * S, horizY + 0.118 * S, horizZ + 0.004 * S, matFilterEmerald, 0.24],
      [horizX + 0.112 * S, horizY + 0.140 * S, horizZ + 0.014 * S, matFilterAmber, 0.30]
    ];
    makeStrutBetween(
      'sextant_filter_rail_index',
      [horizX + 0.056 * S, horizY + 0.078 * S, 0],
      [horizX + 0.118 * S, horizY + 0.146 * S, horizZ + 0.016 * S],
      0.008 * S, matDarkBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    bankA.forEach(([fx, fy, fz, fMat, tiltY], idx) => {
      const rim = makeMesh(`sextant_sun_filter_rim_${idx + 1}`, filterRimGeo, matBrass);
      rim.position.set(fx, fy, fz);
      rim.rotation.y = tiltY;
      const pane = makeMesh(`sextant_sun_filter_glass_${idx + 1}`, filterGlassGeo, fMat, false);
      pane.position.set(fx, fy, fz);
      pane.rotation.set(Math.PI * 0.5, 0, -tiltY);
      animGroup.add(rim, pane);
    });

    const bankB = [
      [horizX - 0.052 * S, horizY - 0.048 * S, horizZ - 0.006 * S, matFilterEmerald, 0.48],
      [horizX - 0.068 * S, horizY - 0.072 * S, horizZ + 0.006 * S, matFilterAmber, 0.55]
    ];
    makeStrutBetween(
      'sextant_filter_rail_horizon',
      [horizX - 0.036 * S, horizY - 0.028 * S, 0],
      [horizX - 0.072 * S, horizY - 0.078 * S, horizZ + 0.008 * S],
      0.008 * S, matDarkBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    bankB.forEach(([fx, fy, fz, fMat, tiltY], idx) => {
      const rim = makeMesh(`sextant_horizon_filter_rim_${idx + 1}`, filterRimGeo, matBrass);
      rim.position.set(fx, fy, fz);
      rim.rotation.y = tiltY;
      const pane = makeMesh(`sextant_horizon_filter_glass_${idx + 1}`, filterGlassGeo, fMat, false);
      pane.position.set(fx, fy, fz);
      pane.rotation.set(Math.PI * 0.5, 0, -tiltY);
      animGroup.add(rim, pane);
    });

    filterRimGeo.dispose();
    filterGlassGeo.dispose();
  }

  // 10. Standard Socket & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.apexY + L.rHub + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_sextant_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}