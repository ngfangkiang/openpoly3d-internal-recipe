// Asset: armillary_brass_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted brass armillary sphere on turned wood plinth with compass rose, ecliptic zodiac band & counter-rotating orrery rings.
// Knobs: colorway, accentColor, ringCount (3..5), hasOrreryMoons, globeRatio, nightMode, scale.

export const meta = {
  id: 'armillary_brass_globe',
  name: 'Armillary Brass Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['armillary', 'brass', 'globe', 'astronomy', 'celestial', 'science', 'observatory', 'orrery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top crown anchor above the meridian finial for floating telemetry or museum labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'royal_observatory', 'obsidian_astrolabe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOrreryMoons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    globeRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.52,
      step: 0.05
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Armillary',
      values: { colorway: 'antique_brass', accentColor: '', ringCount: 4, hasOrreryMoons: true, globeRatio: 0.42, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Desk Astrolabe',
      values: { colorway: 'obsidian_astrolabe', accentColor: '', ringCount: 3, hasOrreryMoons: false, globeRatio: 0.32, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Orrery',
      values: { colorway: 'royal_observatory', accentColor: '', ringCount: 5, hasOrreryMoons: true, globeRatio: 0.50, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlit Celestial Sphere',
      values: { colorway: 'obsidian_astrolabe', accentColor: '#00E5FF', ringCount: 5, hasOrreryMoons: true, globeRatio: 0.42, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide-Globe Navigator',
      values: { colorway: 'royal_observatory', accentColor: '#FF9E2C', ringCount: 3, hasOrreryMoons: true, globeRatio: 0.52, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_refractor_telescope',
    'celestial_orrery_clock',
    'antique_brass_sextant',
    'scholar_globe_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'royal_observatory', 'obsidian_astrolabe'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringCount = clampInt(options.ringCount, 3, 5, 4);
  const hasOrreryMoons = options.hasOrreryMoons !== undefined ? Boolean(options.hasOrreryMoons) : true;
  const globeRatio = clamp(options.globeRatio, 0.32, 0.52, 0.42);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringCount, hasOrreryMoons, globeRatio, nightMode, scale: S
  });

  const PALETTES = {
    antique_brass: {
      brass: '#D4A24C', bronze: '#9E6E36', wood: '#6E4726', pad: '#2E2622',
      globe: '#D8C094', ocean: '#2C4C66', land: '#B89558', silver: '#C8D2DC', glow: '#FF9E2C'
    },
    royal_observatory: {
      brass: '#E2B454', bronze: '#8C6438', wood: '#4E2E24', pad: '#232C44',
      globe: '#264E78', ocean: '#1F3F68', land: '#D6B06A', silver: '#DCE4EC', glow: '#FF9E2C'
    },
    obsidian_astrolabe: {
      brass: '#C9A45C', bronze: '#4A505C', wood: '#2B2F38', pad: '#1B1F28',
      globe: '#222A3A', ocean: '#1C263B', land: '#C8A660', silver: '#B8C4D0', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.032 * S;
  const baseH = 0.145 * S;
  const rBase = 0.295 * S;
  const rCompass = 0.125 * S;
  const colH = 0.245 * S;
  const rCol = 0.058 * S;
  const rOuter = 0.345 * S;
  const rInner = rOuter * 0.76;
  const rGlobe = rOuter * globeRatio;
  const rMeridian = rOuter + 0.032 * S;
  const rHorizon = rMeridian + 0.044 * S;
  const baseTopY = footH + baseH;
  const colTopY = baseTopY + colH;
  const sphereCenterY = colTopY + rMeridian + 0.015 * S;
  const finialTopY = sphereCenterY + rMeridian + 0.105 * S;
  const axialTiltRad = 23.4 * Math.PI / 180;

  const L = strictLayout({
    S, footH, baseH, rBase, rCompass, colH, rCol,
    rOuter, rInner, rGlobe, rMeridian, rHorizon,
    baseTopY, colTopY, sphereCenterY, finialTopY, axialTiltRad,
    ringCount, hasOrreryMoons
  });

  const matBrass = makeMat('mat_arm_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBronze = makeMat('mat_arm_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matWood = makeMat('mat_arm_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matPad = makeMat('mat_arm_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSilver = makeMat('mat_arm_silver', 'metal_hardware', {
    color: pal.silver, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_arm_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_arm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGlobe = makeCanvasDecal('mat_arm_globe', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ocean;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(218,186,120,0.42)';
    ctx2d.lineWidth = 3;
    for (let i = 1; i < 12; i++) {
      const gx = (w / 12) * i;
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      const gy = (h / 6) * j;
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.land;
    const continents = [
      [0.20, 0.36, 0.12, 0.16], [0.28, 0.64, 0.08, 0.15],
      [0.52, 0.32, 0.14, 0.12], [0.55, 0.56, 0.11, 0.18],
      [0.74, 0.36, 0.15, 0.16], [0.80, 0.68, 0.09, 0.10]
    ];
    for (const [cx, cy, rx, ry] of continents) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * cx, h * cy, w * rx, h * ry, 0.25, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#6E4E24';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#E6BE6A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath(); ctx2d.moveTo(0, h * 0.5); ctx2d.lineTo(w, h * 0.5); ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.38, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arm_brass) matByName.mat_arm_brass.color.set(p.brass);
    if (matByName.mat_arm_bronze) matByName.mat_arm_bronze.color.set(p.bronze);
    if (matByName.mat_arm_wood) matByName.mat_arm_wood.color.set(p.wood);
    if (matByName.mat_arm_pad) matByName.mat_arm_pad.color.set(p.pad);
    if (matByName.mat_arm_silver) matByName.mat_arm_silver.color.set(p.silver);
    if (matByName.mat_arm_glow) {
      matByName.mat_arm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arm_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_arm_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Turned Wooden Plinth & Brass Bun Feet
  const plinthProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.022 * S],
    [L.rBase * 0.98, 0.052 * S],
    [L.rBase * 0.86, 0.072 * S],
    [L.rBase * 0.82, 0.112 * S],
    [L.rBase * 0.76, L.baseH],
    [0, L.baseH]
  ];
  const plinthGeo = makeLatheProfile(plinthProfile, lodSeg(28, 16));
  const plinthMesh = markNamedPart(makeMesh('armillary_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthPadGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.72, 0], [L.rBase * 0.71, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(24, 14));
  const plinthPad = makeMesh('armillary_plinth_pad', plinthPadGeo, matPad);
  plinthPad.position.set(0, L.baseTopY - 0.002 * S, 0);
  animGroup.add(plinthPad);
  plinthPadGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.044 * S, 0.014 * S], [0.036 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`armillary_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(ang) * L.rBase * 0.74, 0, Math.sin(ang) * L.rBase * 0.74);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseTrimRing = makeMesh('armillary_base_trim_ring', new THREE.TorusGeometry(L.rBase * 0.84, 0.011 * S, 8, lodSeg(28, 16)), matBrass);
  baseTrimRing.rotation.x = Math.PI * 0.5;
  baseTrimRing.position.set(0, L.footH + 0.072 * S, 0);
  animGroup.add(baseTrimRing);

  // Front Brass Spec Plaque (mounted cleanly on +Z plinth bounds)
  const plaqueBezel = markNamedPart(makeMesh(
    'armillary_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, roleProfile.smoothness)),
    matBrass
  ));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.014 * S, [0, -0.022 * S, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_arm_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1612';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D694';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPHAERA ARMILLARIS', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LAT 23.4° · MERIDIAN', w * 0.5, h * 0.74, w - 56);
  }, {
    width: 512, height: 144, roughness: 0.30, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('armillary_plaque_face', plaqueBezel, matPlaque, [0.185 * S, 0.050 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Maker's Medallion & Winding Escutcheon (for back_34 detail)
  const rearMedallion = makeMesh(
    'armillary_rear_medallion',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.026 * S, 0.010 * S, 2, roleProfile.smoothness)),
    matBronze
  );
  mountOnBounds(rearMedallion, plinthMesh, '-z', 0.012 * S, [0, -0.018 * S, 0], animGroup);
  const rearKeyRing = makeMesh('armillary_rear_key_ring', new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14), matBrass);
  rearKeyRing.position.set(0, L.footH + 0.056 * S, -L.rBase - 0.012 * S);
  animGroup.add(rearKeyRing);

  // Recessed Compass Dial on Top Deck (front of baluster)
  const compassCenterZ = L.rBase * 0.44;
  const compassHousingGeo = makeLatheProfile([
    [0, 0], [L.rCompass * 0.74, 0], [L.rCompass * 0.78, 0.012 * S],
    [L.rCompass * 0.70, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(20, 12));
  const compassHousing = markNamedPart(makeMesh('armillary_compass_housing', compassHousingGeo, matBrass));
  compassHousing.position.set(0, L.baseTopY + 0.006 * S, compassCenterZ);
  animGroup.add(compassHousing);
  compassHousingGeo.dispose();

  const matCompass = makeCanvasDecal('mat_arm_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5; const cy = h * 0.5; const r = w * 0.46;
    ctx2d.fillStyle = '#F3E5C2';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#3B2C1A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rIn = i % 4 === 0 ? r * 0.25 : r * 0.76;
      ctx2d.strokeStyle = i % 4 === 0 ? '#8C3B2B' : '#3B2C1A';
      ctx2d.lineWidth = i % 4 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.94);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.62, 48);
    ctx2d.fillText('S', cx, cy + r * 0.64, 48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('armillary_compass_dial', compassHousing, matCompass, [L.rCompass * 1.18, L.rCompass * 1.18], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const compassCrystal = makeMesh('armillary_compass_glass', new THREE.SphereGeometry(L.rCompass * 0.66, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), matGlass, false);
  compassCrystal.position.set(0, L.baseTopY + 0.012 * S, compassCenterZ);
  animGroup.add(compassCrystal);

  // 2. Turned Brass Baluster Column & 4 Curved Horizon Support Arms
  const colGeo = makeLatheProfile([
    [0, 0],
    [L.rCol * 1.55, 0],
    [L.rCol * 1.40, 0.028 * S],
    [L.rCol * 0.88, 0.062 * S],
    [L.rCol * 1.18, 0.125 * S],
    [L.rCol * 0.72, 0.185 * S],
    [L.rCol * 1.08, L.colH - 0.022 * S],
    [L.rCol * 1.25, L.colH],
    [0, L.colH]
  ], lodSeg(20, 12));
  const colMesh = markNamedPart(makeMesh('armillary_baluster_column', colGeo, matBrass));
  colMesh.position.set(0, L.baseTopY + 0.004 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.095 * S, 0.012 * S, 2, 2.5));
  const yokeMesh = makeMesh('armillary_meridian_yoke', yokeGeo, matBronze);
  yokeMesh.position.set(0, L.colTopY + 0.018 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  // 4 Swept Brass Support Arms from Column Capital to Horizon Ring
  const armStartY = L.colTopY - 0.032 * S;
  const armEndY = L.sphereCenterY - 0.006 * S;
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const armPts = [
      [ca * L.rCol * 0.75, armStartY, sa * L.rCol * 0.75],
      [ca * L.rHorizon * 0.44, armStartY + (armEndY - armStartY) * 0.16, sa * L.rHorizon * 0.44],
      [ca * L.rHorizon * 0.84, armStartY + (armEndY - armStartY) * 0.52, sa * L.rHorizon * 0.84],
      [ca * L.rHorizon * 0.96, armEndY, sa * L.rHorizon * 0.96]
    ];
    const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.016 * S], lodSeg(14, 10), 6, {
      profile: 'strap', aspect: 0.62, normalHint: [0, 1, 0]
    });
    animGroup.add(makeMesh(`armillary_support_arm_${i + 1}`, armGeo, matBronze));
    armGeo.dispose();
  }

  // 3. Fixed Horizon Ring & Outer Meridian Cradle Ring
  const hIn = L.rHorizon - 0.032 * S;
  const hOut = L.rHorizon + 0.032 * S;
  const hHalf = 0.012 * S;
  const hBev = 0.004 * S;
  const horizonGeo = makeLatheProfile([
    [hIn, -hHalf + hBev], [hIn + hBev, -hHalf], [hOut - hBev, -hHalf], [hOut, -hHalf + hBev],
    [hOut, hHalf - hBev], [hOut - hBev, hHalf], [hIn + hBev, hHalf], [hIn, hHalf - hBev],
    [hIn, -hHalf + hBev]
  ], lodSeg(36, 20));
  const horizonMesh = markNamedPart(makeMesh('armillary_horizon_ring', horizonGeo, matBrass));
  horizonMesh.position.set(0, L.sphereCenterY, 0);
  animGroup.add(horizonMesh);
  horizonGeo.dispose();

  // Cardinal Studs & Glow Pips on Horizon Ring
  const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const isCardinal = i % 2 === 0;
    const stud = makeMesh(`armillary_horizon_stud_${i + 1}`, isCardinal ? pipGeo : studGeo, isCardinal ? matGlow : matBronze, !isCardinal);
    stud.position.set(Math.cos(ang) * L.rHorizon, L.sphereCenterY + hHalf + 0.005 * S, Math.sin(ang) * L.rHorizon);
    animGroup.add(stud);
  }
  studGeo.dispose(); pipGeo.dispose();

  // Fixed Outer Meridian Ring (YZ Plane)
  const meridianGeo = new THREE.TorusGeometry(L.rMeridian, 0.018 * S, 8, lodSeg(36, 20));
  const meridianMesh = markNamedPart(makeMesh('armillary_meridian_ring', meridianGeo, matBronze));
  meridianMesh.rotation.y = Math.PI * 0.5;
  meridianMesh.position.set(0, L.sphereCenterY, 0);
  animGroup.add(meridianMesh);
  meridianGeo.dispose();

  // Top Crown Finial on Meridian Ring
  const finialGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.022 * S, 0.025 * S], [0.034 * S, 0.052 * S],
    [0.012 * S, 0.088 * S], [0, 0.110 * S]
  ], lodSeg(14, 10));
  const finialMesh = markNamedPart(makeMesh('armillary_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.sphereCenterY + L.rMeridian - 0.005 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 4. Outer Articulated Armillary Cage (ring_1_pivot — Zeroed Rest Pose!)
  const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.sphereCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ring1Tilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0, 0, L.axialTiltRad] });

  const colureGeo = new THREE.TorusGeometry(L.rOuter, 0.013 * S, 8, lodSeg(32, 18));
  const colureXY = makeMesh('armillary_colure_equinoctial', colureGeo, matBrass);
  const colureYZ = makeMesh('armillary_colure_solstitial', colureGeo, matBrass);
  colureYZ.rotation.y = Math.PI * 0.5;
  const equatorRing = makeMesh('armillary_equatorial_ring', colureGeo, matBrass);
  equatorRing.rotation.x = Math.PI * 0.5;
  ring1Tilt.add(colureXY, colureYZ, equatorRing);
  colureGeo.dispose();

  // Wide Beveled Zodiac Ecliptic Band (tilted 23.5 deg relative to equator)
  const ecIn = L.rOuter - 0.009 * S;
  const ecOut = L.rOuter + 0.014 * S;
  const ecHalf = 0.044 * S;
  const ecBev = 0.004 * S;
  const eclipticGeo = makeLatheProfile([
    [ecIn, -ecHalf + ecBev], [ecIn + ecBev, -ecHalf], [ecOut - ecBev, -ecHalf], [ecOut, -ecHalf + ecBev],
    [ecOut, ecHalf - ecBev], [ecOut - ecBev, ecHalf], [ecIn + ecBev, ecHalf], [ecIn, ecHalf - ecBev],
    [ecIn, -ecHalf + ecBev]
  ], lodSeg(36, 20));
  const eclipticGroup = new THREE.Group();
  eclipticGroup.name = 'armillary_ecliptic_group';
  eclipticGroup.rotation.x = 0.41;
  const eclipticMesh = markNamedPart(makeMesh('armillary_ecliptic_band', eclipticGeo, matBrass));
  eclipticGroup.add(eclipticMesh);
  eclipticGeo.dispose();

  const zodiacStudGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
  for (let zIdx = 0; zIdx < 12; zIdx++) {
    const a = (zIdx / 12) * Math.PI * 2;
    const isSolstice = zIdx % 3 === 0;
    const zStud = makeMesh(`armillary_zodiac_pip_${zIdx + 1}`, zodiacStudGeo, isSolstice ? matGlow : matSilver, !isSolstice);
    zStud.position.set(Math.cos(a) * (ecOut + 0.003 * S), 0, Math.sin(a) * (ecOut + 0.003 * S));
    eclipticGroup.add(zStud);
  }
  zodiacStudGeo.dispose();
  ring1Tilt.add(eclipticGroup);

  // Structure Knob: Tropic Rings (ringCount >= 4) & Polar Circles (ringCount >= 5)
  if (L.ringCount >= 4) {
    const tropicLat = 23.5 * Math.PI / 180;
    const rTropic = L.rOuter * Math.cos(tropicLat);
    const yTropic = L.rOuter * Math.sin(tropicLat);
    const tropicGeo = new THREE.TorusGeometry(rTropic, 0.009 * S, 8, lodSeg(28, 16));
    for (const sgn of [-1, 1]) {
      const tr = makeMesh(`armillary_tropic_ring_${sgn > 0 ? 'n' : 's'}`, tropicGeo, matBronze);
      tr.rotation.x = Math.PI * 0.5;
      tr.position.y = sgn * yTropic;
      ring1Tilt.add(tr);
    }
    tropicGeo.dispose();
  }
  if (L.ringCount >= 5) {
    const polarLat = 66.5 * Math.PI / 180;
    const rPolar = L.rOuter * Math.cos(polarLat);
    const yPolar = L.rOuter * Math.sin(polarLat);
    const polarGeo = new THREE.TorusGeometry(rPolar, 0.0085 * S, 8, lodSeg(24, 14));
    for (const sgn of [-1, 1]) {
      const pr = makeMesh(`armillary_polar_ring_${sgn > 0 ? 'n' : 's'}`, polarGeo, matSilver);
      pr.rotation.x = Math.PI * 0.5;
      pr.position.y = sgn * yPolar;
      ring1Tilt.add(pr);
    }
    polarGeo.dispose();
  }

  // Polar Bearing Caps & Celestial Axis Arrow piercing North-to-South
  const arrowLen = L.rOuter * 2.28;
  const arrowShaft = makeMesh('armillary_axis_shaft', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, arrowLen, 8), matSilver);
  ring1Tilt.add(arrowShaft);

  const arrowTipGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.012 * S], [0.014 * S, 0.042 * S], [0, 0.095 * S]
  ], 10);
  const arrowTip = markNamedPart(makeMesh('armillary_axis_spearhead', arrowTipGeo, matBrass));
  arrowTip.position.y = L.rOuter * 1.12;
  ring1Tilt.add(arrowTip);
  arrowTipGeo.dispose();

  const arrowTailGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0.010 * S], [0.010 * S, 0.055 * S], [0.018 * S, 0.075 * S], [0, 0.085 * S]
  ], 10);
  const arrowTail = makeMesh('armillary_axis_tail', arrowTailGeo, matBrass);
  arrowTail.rotation.x = Math.PI;
  arrowTail.position.y = -L.rOuter * 1.12;
  ring1Tilt.add(arrowTail);
  arrowTailGeo.dispose();

  // 5. Counter-Rotating Inner Astrolabe Ring & Optional Orrery Sun/Moon (ring_2_pivot)
  const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.sphereCenterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ring2Tilt = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [0.30, 0, -0.22] });

  const innerRingGeo = new THREE.TorusGeometry(L.rInner, 0.010 * S, 8, lodSeg(28, 16));
  const innerRing = markNamedPart(makeMesh('armillary_inner_astrolabe_ring', innerRingGeo, matSilver));
  innerRing.rotation.x = Math.PI * 0.5;
  ring2Tilt.add(innerRing);
  innerRingGeo.dispose();

  if (L.hasOrreryMoons) {
    const rOrbitSun = L.rGlobe + (L.rInner - L.rGlobe) * 0.55;
    const sunArmPts = [[L.rInner, 0, 0], [rOrbitSun + 0.02 * S, 0.025 * S, 0], [rOrbitSun, 0.018 * S, 0]];
    const sunArmGeo = makeTaperedTube(sunArmPts, [0.008 * S, 0.006 * S, 0.006 * S], 10, 6);
    ring2Tilt.add(makeMesh('armillary_orrery_sun_arm', sunArmGeo, matBrass));
    sunArmGeo.dispose();

    const sunOrb = markNamedPart(makeMesh('armillary_orrery_sun', new THREE.SphereGeometry(0.026 * S, 12, 10), matGlow, false));
    sunOrb.position.set(rOrbitSun, 0.018 * S, 0);
    ring2Tilt.add(sunOrb);

    const moonArmPts = [[-L.rInner, 0, 0], [-rOrbitSun - 0.015 * S, -0.024 * S, 0], [-rOrbitSun, -0.016 * S, 0]];
    const moonArmGeo = makeTaperedTube(moonArmPts, [0.008 * S, 0.006 * S, 0.006 * S], 10, 6);
    ring2Tilt.add(makeMesh('armillary_orrery_moon_arm', moonArmGeo, matBronze));
    moonArmGeo.dispose();

    const moonOrb = makeMesh('armillary_orrery_moon', new THREE.SphereGeometry(0.020 * S, 12, 10), matSilver);
    moonOrb.position.set(-rOrbitSun, -0.016 * S, 0);
    ring2Tilt.add(moonOrb);
  }

  // 6. Central Cartographic Globe Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sphereCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreTilt = makeOffsetGroup(corePivot, 'core_tilt_offset', { rot: [0, 0, L.axialTiltRad] });

  const globeMesh = markNamedPart(makeMesh(
    'armillary_central_globe',
    new THREE.SphereGeometry(L.rGlobe, lodSeg(24, 14), lodSeg(16, 10)),
    matGlobe
  ));
  coreTilt.add(globeMesh);

  const globeBeltGeo = new THREE.TorusGeometry(L.rGlobe + 0.004 * S, 0.0065 * S, 8, lodSeg(24, 14));
  const globeBelt = makeMesh('armillary_globe_equator_band', globeBeltGeo, matBrass);
  globeBelt.rotation.x = Math.PI * 0.5;
  coreTilt.add(globeBelt);
  globeBeltGeo.dispose();

  const poleCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.018 * S, 0.014 * S], [0, 0.018 * S]], 10);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`armillary_globe_pole_cap_${sgn > 0 ? 'n' : 's'}`, poleCapGeo, matBrass);
    cap.position.y = sgn * (L.rGlobe - 0.004 * S);
    if (sgn < 0) cap.rotation.x = Math.PI;
    coreTilt.add(cap);
  }
  poleCapGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.finialTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(plinthMesh, { name: 'col_armillary_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(horizonMesh, { name: 'col_armillary_sphere', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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