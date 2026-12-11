// Asset: educational_desk_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'educational_desk_globe',
  name: 'Educational Desk Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_prop', 'spinning_globe', 'customizable_colorway'],
  sceneTags: ['science', 'education', 'globe', 'geography', 'desk', 'classroom', 'astronomy', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the north pole finial for floating educational callouts or geographic info badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cartography',
      options: ['classic_cartography', 'antique_parchment', 'night_cosmos']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.04
    },
    hasHorizonRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMagnifierArm: {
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
      label: 'Classic Classroom Globe',
      values: { colorway: 'classic_cartography', accentColor: '', globeRadius: 0.36, hasHorizonRing: true, hasMagnifierArm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Desk Globe',
      values: { colorway: 'classic_cartography', accentColor: '', globeRadius: 0.28, hasHorizonRing: false, hasMagnifierArm: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Library Cartography Globe',
      values: { colorway: 'antique_parchment', accentColor: '', globeRadius: 0.44, hasHorizonRing: true, hasMagnifierArm: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Night Cosmos Globe',
      values: { colorway: 'night_cosmos', accentColor: '#00E5FF', globeRadius: 0.36, hasHorizonRing: true, hasMagnifierArm: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Antique Explorer Loupe Globe',
      values: { colorway: 'antique_parchment', accentColor: '#FF9E2C', globeRadius: 0.40, hasHorizonRing: false, hasMagnifierArm: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_desk_orrery',
    'classroom_microscope',
    'molecular_model_stand',
    'antique_armillary_sphere'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cartography', 'antique_parchment', 'night_cosmos'], 'classic_cartography');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.28, 0.44, 0.36);
  const hasHorizonRing = options.hasHorizonRing !== undefined ? Boolean(options.hasHorizonRing) : true;
  const hasMagnifierArm = options.hasMagnifierArm !== undefined ? Boolean(options.hasMagnifierArm) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasHorizonRing, hasMagnifierArm, nightMode, scale: S
  });

  const PALETTES = {
    classic_cartography: {
      wood: '#7D4F2D',
      inlay: '#A67244',
      pad: '#2A2F38',
      brass: '#D4A24C',
      steel: '#B4C0CC',
      ocean: '#2B79B8',
      oceanDeep: '#1E5B8E',
      land: '#68AD58',
      landAlt: '#D8B978',
      grid: 'rgba(255, 248, 225, 0.42)',
      glow: '#FF9E2C'
    },
    antique_parchment: {
      wood: '#5C3720',
      inlay: '#8F5E34',
      pad: '#26211E',
      brass: '#C9963E',
      steel: '#9EA7B0',
      ocean: '#D9C398',
      oceanDeep: '#C4AA7B',
      land: '#B68A52',
      landAlt: '#9C6B3F',
      grid: 'rgba(92, 55, 32, 0.40)',
      glow: '#FF9E2C'
    },
    night_cosmos: {
      wood: '#2F3644',
      inlay: '#465064',
      pad: '#1C2029',
      brass: '#D8B05C',
      steel: '#C4D0DC',
      ocean: '#152542',
      oceanDeep: '#0E1930',
      land: '#2D588A',
      landAlt: '#3F78A8',
      grid: 'rgba(0, 229, 255, 0.38)',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cartography;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rGlobe = globeRadius * S;
  const tiltRad = 23.4 * Math.PI / 180;
  const footH = 0.024 * S;
  const baseLiftY = footH * 0.65;
  const baseH = 0.135 * S;
  const rBase = Math.max(0.25 * S, rGlobe * 0.78);
  const baseDeckY = baseLiftY + 0.052 * S;
  const baseTopY = baseLiftY + baseH;
  const stemH = 0.195 * S;
  const cradleY = baseTopY + stemH;
  const rMeridian = rGlobe + 0.052 * S;
  const globeCenterY = cradleY + rMeridian + 0.012 * S;
  const rHorizonIn = rMeridian + 0.024 * S;
  const rHorizonOut = rMeridian + 0.088 * S;
  const horizonThick = 0.026 * S;
  const rCompass = 0.040 * S;
  const rLens = 0.072 * S;

  const L = strictLayout({
    S, rGlobe, tiltRad, footH, baseLiftY, baseH, rBase, baseDeckY, baseTopY,
    stemH, cradleY, rMeridian, globeCenterY, rHorizonIn, rHorizonOut,
    horizonThick, rCompass, rLens, hasHorizonRing, hasMagnifierArm
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matInlay = makeMat('mat_globe_inlay', 'primary_surface', {
    color: pal.inlay, roughness: 0.46, metalness: 0.05, microKind: 'wood'
  });
  const matPad = makeMat('mat_globe_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_globe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_globe_lens_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_cartography', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.oceanDeep);
    grad.addColorStop(0.5, pal.ocean);
    grad.addColorStop(1, pal.oceanDeep);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle polar ice caps
    ctx2d.fillStyle = colorway === 'night_cosmos' ? '#24416E' : '#EEF5FB';
    ctx2d.fillRect(0, 0, w, h * 0.08);
    ctx2d.fillRect(0, h * 0.90, w, h * 0.10);

    // Stylized continents (equirectangular layout)
    const drawPoly = (pts, fill) => {
      ctx2d.fillStyle = fill;
      ctx2d.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const px = pts[i][0] * w;
        const py = pts[i][1] * h;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = colorway === 'night_cosmos' ? glowHex : 'rgba(42, 34, 24, 0.35)';
      ctx2d.lineWidth = colorway === 'night_cosmos' ? 2.2 : 1.5;
      ctx2d.stroke();
    };

    // North America
    drawPoly([[0.10, 0.16], [0.24, 0.14], [0.29, 0.24], [0.24, 0.38], [0.19, 0.45], [0.15, 0.39], [0.09, 0.27]], pal.land);
    // Greenland
    drawPoly([[0.31, 0.11], [0.38, 0.10], [0.39, 0.18], [0.33, 0.21]], pal.landAlt);
    // South America
    drawPoly([[0.23, 0.48], [0.30, 0.52], [0.34, 0.62], [0.29, 0.77], [0.25, 0.83], [0.22, 0.66]], pal.landAlt);
    // Europe
    drawPoly([[0.45, 0.16], [0.56, 0.14], [0.59, 0.26], [0.52, 0.31], [0.44, 0.29]], pal.land);
    // Africa
    drawPoly([[0.44, 0.34], [0.55, 0.33], [0.61, 0.45], [0.57, 0.67], [0.51, 0.74], [0.46, 0.56], [0.42, 0.44]], pal.landAlt);
    // Asia
    drawPoly([[0.58, 0.14], [0.82, 0.15], [0.86, 0.28], [0.80, 0.42], [0.71, 0.47], [0.63, 0.40], [0.57, 0.28]], pal.land);
    // Southeast Asia Archipelago
    drawPoly([[0.74, 0.49], [0.80, 0.51], [0.79, 0.56], [0.73, 0.54]], pal.landAlt);
    // Australia
    drawPoly([[0.77, 0.62], [0.87, 0.61], [0.89, 0.72], [0.81, 0.75], [0.76, 0.69]], pal.landAlt);

    // Latitude & longitude graticule
    ctx2d.strokeStyle = pal.grid;
    ctx2d.lineWidth = 1.2;
    for (let i = 1; i < 6; i++) {
      const y = (h * i) / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    for (let j = 0; j < 12; j++) {
      const x = (w * j) / 12;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    // Equator accent line
    ctx2d.strokeStyle = colorway === 'night_cosmos' ? glowHex : '#D4A24C';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.5);
    ctx2d.lineTo(w, h * 0.5);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, fallbackColor: pal.ocean,
    roughness: 0.36, metalness: 0.04, transparent: false, polygonOffset: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cartography;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_inlay) matByName.mat_globe_inlay.color.set(p.inlay);
    if (matByName.mat_globe_pad) matByName.mat_globe_pad.color.set(p.pad);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_steel) matByName.mat_globe_steel.color.set(p.steel);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_globe_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_globe_glow, gHex, 1.45);
    }
    if (matByName.mat_globe_plaque_decal) {
      setDayEmissive(matByName.mat_globe_plaque_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_globe_plaque_decal, gHex, 1.10);
    }
  });

  // 1. Stepped Turned Hardwood Plinth & Non-Slip Base
  const segLathe = lodSeg(24, 14);
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.014 * S],
    [L.rBase, 0.044 * S],
    [L.rBase * 0.94, 0.052 * S],
    [L.rBase * 0.50, 0.052 * S],
    [L.rBase * 0.46, 0.072 * S],
    [L.rBase * 0.42, 0.105 * S],
    [L.rBase * 0.34, L.baseH],
    [0, L.baseH]
  ], segLathe);
  const plinthMesh = markNamedPart(makeMesh('globe_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.baseLiftY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.88, 0], [L.rBase * 0.90, 0.014 * S], [0, 0.014 * S]
  ], segLathe);
  const padMesh = makeMesh('globe_base_pad', padGeo, matPad);
  padMesh.position.set(0, L.baseLiftY - 0.008 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.030 * S, L.footH * 0.45], [0.024 * S, L.footH], [0, L.footH]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`globe_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(a) * L.rBase * 0.78, 0, Math.sin(a) * L.rBase * 0.78);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rBase * 0.98, 0.008 * S, 8, segLathe);
  const trimRing = makeMesh('globe_base_trim_ring', trimRingGeo, matBrass);
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.set(0, L.baseLiftY + 0.046 * S, 0);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  // Front Nameplate Plaque (mountOnBounds + mountSurfaceDecal)
  const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.036 * S, 0.009 * S, 2, roleProfile.smoothness));
  const plaqueHousing = markNamedPart(makeMesh('globe_plaque_bezel', plaqueHousingGeo, matBrass));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.014 * S, [0, -0.026 * S, 0], animGroup);
  plaqueHousingGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERRA · 23.4°', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GEOGRAPHIC GLOBE', w * 0.5, h * 0.75, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });
  mountSurfaceDecal('globe_plaque_face', plaqueHousing, matPlaque, [0.185 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric Inset Brass Compass Rose on Plinth Terrace (Top-Down Focal Detail)
  const compassGeo = makeLatheProfile([
    [0, 0], [L.rCompass, 0], [L.rCompass * 0.96, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const compassBezel = markNamedPart(makeMesh('globe_compass_bezel', compassGeo, matBrass));
  compassBezel.position.set(L.rBase * 0.64, L.baseDeckY - 0.003 * S, L.rBase * 0.34);
  animGroup.add(compassBezel);
  compassGeo.dispose();

  const matCompass = makeCanvasDecal('mat_globe_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    // 4-point compass star
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.78);
    ctx2d.lineTo(cx + r * 0.18, cy);
    ctx2d.lineTo(cx - r * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2F3644';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.78);
    ctx2d.lineTo(cx + r * 0.18, cy);
    ctx2d.lineTo(cx - r * 0.18, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.72, cy);
    ctx2d.lineTo(cx + r * 0.72, cy);
    ctx2d.strokeStyle = '#2F3644';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10 });
  mountSurfaceDecal('globe_compass_dial', compassBezel, matCompass, [L.rCompass * 1.68, L.rCompass * 1.68], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Turned Pedestal Stem & Meridian Cradle
  const stemGeo = makeLatheProfile([
    [0, -0.015 * S],
    [0.068 * S, -0.015 * S],
    [0.064 * S, 0.020 * S],
    [0.044 * S, 0.065 * S],
    [0.056 * S, L.stemH * 0.52],
    [0.036 * S, L.stemH * 0.80],
    [0.052 * S, L.stemH + 0.015 * S],
    [0, L.stemH + 0.015 * S]
  ], 18);
  const stemMesh = markNamedPart(makeMesh('globe_pedestal_stem', stemGeo, matWood));
  stemMesh.position.set(0, L.baseTopY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const collarBotGeo = makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.072 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const collarBot = makeMesh('globe_stem_collar_bot', collarBotGeo, matBrass);
  collarBot.position.set(0, L.baseTopY - 0.004 * S, 0);
  animGroup.add(collarBot);
  collarBotGeo.dispose();

  const collarTopGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.068 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const collarTop = makeMesh('globe_stem_collar_top', collarTopGeo, matBrass);
  collarTop.position.set(0, L.cradleY - 0.024 * S, 0);
  animGroup.add(collarTop);
  collarTopGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.058 * S, 0.012 * S, 2, roleProfile.smoothness));
  const cradleMesh = markNamedPart(makeMesh('globe_meridian_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.cradleY + 0.008 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);
  for (const sz of [-1, 1]) {
    const bolt = makeMesh(`globe_cradle_bolt_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
    bolt.rotation.x = sz * (Math.PI / 2);
    bolt.position.set(0, L.cradleY + 0.010 * S, sz * 0.024 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 3. Calibrated 360° Brass Meridian Ring & Tilted Polar Axis
  const meridianPts = [];
  const segM = lodSeg(36, 20);
  for (let i = 0; i < segM; i++) {
    const a = (i / segM) * Math.PI * 2;
    meridianPts.push([Math.cos(a) * L.rMeridian, L.globeCenterY + Math.sin(a) * L.rMeridian, 0]);
  }
  const meridianGeo = bakeConvexEdgeHighlight(makeTaperedTube(meridianPts, 0.016 * S, segM, 8, {
    profile: 'strap', aspect: 0.48, closed: true, widthHint: [0, 0, 1]
  }));
  const meridianMesh = markNamedPart(makeMesh('globe_meridian_ring', meridianGeo, matBrass));
  animGroup.add(meridianMesh);
  meridianGeo.dispose();

  const sinT = Math.sin(L.tiltRad);
  const cosT = Math.cos(L.tiltRad);
  const pNorthMeridian = [sinT * L.rMeridian, L.globeCenterY + cosT * L.rMeridian, 0];
  const pSouthMeridian = [-sinT * L.rMeridian, L.globeCenterY - cosT * L.rMeridian, 0];

  makeStrutBetween('globe_polar_axle', pSouthMeridian, pNorthMeridian, 0.011 * S, matSteel, {
    embed: 0.014 * S, radialSeg: 10, parent: animGroup
  });

  const bossGeo = makeLatheProfile([
    [0, -0.018 * S], [0.024 * S, -0.018 * S], [0.028 * S, 0], [0.022 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const northBoss = makeMesh('globe_north_boss', bossGeo, matBrass);
  northBoss.position.set(pNorthMeridian[0], pNorthMeridian[1], 0);
  northBoss.rotation.z = -L.tiltRad;
  animGroup.add(northBoss);

  const southBoss = makeMesh('globe_south_boss', bossGeo, matBrass);
  southBoss.position.set(pSouthMeridian[0], pSouthMeridian[1], 0);
  southBoss.rotation.z = -L.tiltRad + Math.PI;
  animGroup.add(southBoss);
  bossGeo.dispose();

  // North Pole Hour-Circle Time Dial & Finial
  const timeDialGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const timeDial = markNamedPart(makeMesh('globe_time_dial', timeDialGeo, matBrass));
  timeDial.position.set(
    sinT * (L.rMeridian - 0.022 * S),
    L.globeCenterY + cosT * (L.rMeridian - 0.022 * S),
    0
  );
  timeDial.rotation.z = -L.tiltRad;
  animGroup.add(timeDial);
  timeDialGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.012 * S, 0.028 * S], [0.022 * S, 0.052 * S], [0.010 * S, 0.072 * S], [0, 0.078 * S]
  ], 12);
  const finialMesh = markNamedPart(makeMesh('globe_finial_stem', finialGeo, matBrass));
  finialMesh.position.set(
    sinT * (L.rMeridian + 0.010 * S),
    L.globeCenterY + cosT * (L.rMeridian + 0.010 * S),
    0
  );
  finialMesh.rotation.z = -L.tiltRad;
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const finialGem = makeMesh('globe_finial_gem', finialGemGeo, matGlow, false);
  finialGem.position.set(
    sinT * (L.rMeridian + 0.095 * S),
    L.globeCenterY + cosT * (L.rMeridian + 0.095 * S),
    0
  );
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // 4. Spinning Tilted Globe Assembly (Zeroed Rest Pose core_pivot under non-pivot tilt frame)
  const globeTiltFrame = makeGroup('globe_tilt_frame');
  globeTiltFrame.position.set(0, L.globeCenterY, 0);
  globeTiltFrame.rotation.set(0, 0, -L.tiltRad);
  animGroup.add(globeTiltFrame);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', globeTiltFrame, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, lodSeg(32, 18), lodSeg(22, 14));
  const globeMesh = markNamedPart(makeMesh('globe_sphere', sphereGeo, matGlobeMap));
  corePivot.add(globeMesh);
  sphereGeo.dispose();

  const poleCapGeo = makeLatheProfile([
    [0, -0.010 * S], [0.036 * S, -0.010 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const poleCapN = makeMesh('globe_pole_cap_n', poleCapGeo, matBrass);
  poleCapN.position.set(0, L.rGlobe - 0.004 * S, 0);
  corePivot.add(poleCapN);

  const poleCapS = makeMesh('globe_pole_cap_s', poleCapGeo, matBrass);
  poleCapS.position.set(0, -L.rGlobe + 0.004 * S, 0);
  poleCapS.rotation.x = Math.PI;
  corePivot.add(poleCapS);
  poleCapGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.003 * S, 0.007 * S, 8, lodSeg(32, 18));
  const eqBand = makeMesh('globe_equator_band', eqBandGeo, matBrass);
  eqBand.rotation.x = Math.PI / 2;
  corePivot.add(eqBand);
  eqBandGeo.dispose();

  const eqGlowGeo = new THREE.TorusGeometry(L.rGlobe + 0.009 * S, 0.0035 * S, 6, lodSeg(32, 18));
  const eqGlow = makeMesh('globe_equator_glow', eqGlowGeo, matGlow, false);
  eqGlow.rotation.x = Math.PI / 2;
  corePivot.add(eqGlow);
  eqGlowGeo.dispose();

  // 3 Tactile Geographic Marker Pins embedded on Continents
  const pinStemGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.032 * S, 8);
  const pinGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const pinCoords = [
    [1, 3.1, 101.7],   // Southeast Asia
    [2, 48.8, 2.3],    // Europe
    [3, 40.7, -74.0]   // North America
  ];
  for (const [idx, latDeg, lonDeg] of pinCoords) {
    const phi = (90 - latDeg) * Math.PI / 180;
    const theta = (lonDeg + 180) * Math.PI / 180;
    const nx = -Math.sin(phi) * Math.cos(theta);
    const ny = Math.cos(phi);
    const nz = Math.sin(phi) * Math.sin(theta);
    const dir = new THREE.Vector3(nx, ny, nz).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    const stem = makeMesh(`globe_pin_stem_${idx}`, pinStemGeo, matBrass);
    stem.position.copy(dir).multiplyScalar(L.rGlobe + 0.008 * S);
    stem.quaternion.copy(quat);
    corePivot.add(stem);

    const gem = makeMesh(`globe_pin_gem_${idx}`, pinGemGeo, matGlow, false);
    gem.position.copy(dir).multiplyScalar(L.rGlobe + 0.028 * S);
    gem.quaternion.copy(quat);
    corePivot.add(gem);
  }
  pinStemGeo.dispose();
  pinGemGeo.dispose();

  // 5. Optional Structure 1: Engraved Horizon Ring & 4 Bowed Quadrant Struts
  if (L.hasHorizonRing) {
    const hHalf = L.horizonThick * 0.5;
    const horizonGeo = makeLatheProfile([
      [L.rHorizonIn, -hHalf],
      [L.rHorizonOut, -hHalf],
      [L.rHorizonOut + 0.005 * S, 0],
      [L.rHorizonOut, hHalf],
      [L.rHorizonIn, hHalf],
      [L.rHorizonIn - 0.004 * S, 0],
      [L.rHorizonIn, -hHalf]
    ], lodSeg(32, 18));
    const horizonRing = markNamedPart(makeMesh('globe_horizon_ring', horizonGeo, matInlay));
    horizonRing.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonRing);
    horizonGeo.dispose();

    const horizonRimGeo = new THREE.TorusGeometry(L.rHorizonOut + 0.004 * S, 0.008 * S, 8, lodSeg(32, 18));
    const horizonRim = makeMesh('globe_horizon_rim_outer', horizonRimGeo, matBrass);
    horizonRim.rotation.x = Math.PI / 2;
    horizonRim.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonRim);
    horizonRimGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    const rMid = (L.rHorizonIn + L.rHorizonOut) * 0.5;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const strutPts = [
        [ca * 0.038 * S, L.baseTopY + L.stemH * 0.44, sa * 0.038 * S],
        [ca * (L.rHorizonIn * 0.58), L.cradleY - 0.03 * S, sa * (L.rHorizonIn * 0.58)],
        [ca * (L.rHorizonIn * 0.94), L.cradleY + (L.globeCenterY - L.cradleY) * 0.42, sa * (L.rHorizonIn * 0.94)],
        [ca * (rMid + 0.006 * S), L.globeCenterY - L.horizonThick * 0.35, sa * (rMid + 0.006 * S)]
      ];
      const strutGeo = makeTaperedTube(strutPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 14, 8, {
        profile: 'round', capEnds: true
      });
      animGroup.add(makeMesh(`globe_horizon_strut_${i + 1}`, strutGeo, matBrass));
      strutGeo.dispose();

      const brk = makeMesh(`globe_horizon_bracket_${i + 1}`, bracketGeo, matBrass);
      brk.position.set(ca * rMid, L.globeCenterY - L.horizonThick * 0.62, sa * rMid);
      brk.rotation.y = -a;
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.042 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`globe_horizon_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.rMeridian + 0.016 * S), L.globeCenterY, 0);
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.009 * S, 0.032 * S, 0.003 * S, 1, 2.5));
    const cardinals = [['n', 0, -1], ['s', 0, 1], ['e', 1, 0], ['w', -1, 0]];
    for (const [tag, cx, cz] of cardinals) {
      const tab = makeMesh(`globe_cardinal_tab_${tag}`, tabGeo, matBrass);
      tab.position.set(cx * rMid, L.globeCenterY + L.horizonThick * 0.5 + 0.004 * S, cz * rMid);
      animGroup.add(tab);
    }
    tabGeo.dispose();
  }

  // 6. Optional Structure 2: Articulated Brass Magnifier Loupe Arm (Hero Asymmetry)
  if (L.hasMagnifierArm) {
    const angMag = 36 * Math.PI / 180;
    const pClamp = [Math.cos(angMag) * L.rMeridian, L.globeCenterY + Math.sin(angMag) * L.rMeridian, 0];
    const pKnuckle = [
      Math.cos(angMag) * (L.rMeridian + 0.068 * S),
      L.globeCenterY + Math.sin(angMag) * (L.rMeridian + 0.048 * S),
      0.16 * S
    ];

    const dirLens = new THREE.Vector3(0.42, 0.30, 0.86).normalize();
    const rLensOrbit = L.rGlobe + 0.088 * S;
    const pLens = [
      dirLens.x * rLensOrbit,
      L.globeCenterY + dirLens.y * rLensOrbit,
      dirLens.z * rLensOrbit
    ];

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.5));
    const magClamp = markNamedPart(makeMesh('globe_mag_clamp', clampGeo, matBrass));
    magClamp.position.set(pClamp[0], pClamp[1], pClamp[2]);
    magClamp.rotation.z = angMag;
    animGroup.add(magClamp);
    clampGeo.dispose();

    const knuckleGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    const magKnuckle = makeMesh('globe_mag_knuckle', knuckleGeo, matBrass);
    magKnuckle.position.set(pKnuckle[0], pKnuckle[1], pKnuckle[2]);
    animGroup.add(magKnuckle);
    knuckleGeo.dispose();

    makeStrutBetween('globe_mag_arm_1', pClamp, pKnuckle, 0.009 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    // Rim point on lens bezel facing knuckle
    const vToKnuckle = new THREE.Vector3(pKnuckle[0] - pLens[0], pKnuckle[1] - pLens[1], pKnuckle[2] - pLens[2]);
    const tangentDir = vToKnuckle.clone().addScaledVector(dirLens, -vToKnuckle.dot(dirLens)).normalize();
    const pLensRim = [
      pLens[0] + tangentDir.x * L.rLens,
      pLens[1] + tangentDir.y * L.rLens,
      pLens[2] + tangentDir.z * L.rLens
    ];
    makeStrutBetween('globe_mag_arm_2', pKnuckle, pLensRim, 0.008 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    const lensBezelGeo = new THREE.TorusGeometry(L.rLens, 0.011 * S, 10, 22);
    const magBezel = markNamedPart(makeMesh('globe_mag_bezel', lensBezelGeo, matBrass));
    magBezel.position.set(pLens[0], pLens[1], pLens[2]);
    magBezel.lookAt(0, L.globeCenterY, 0);
    animGroup.add(magBezel);
    lensBezelGeo.dispose();

    const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.94, 16, 12);
    lensGlassGeo.scale(1, 1, 0.24);
    const magLens = makeMesh('globe_mag_lens', lensGlassGeo, matGlass, false);
    magLens.position.set(pLens[0], pLens[1], pLens[2]);
    magLens.lookAt(0, L.globeCenterY, 0);
    animGroup.add(magLens);
    lensGlassGeo.dispose();
  }

  // 7. Standard Socket & Analytical Collider
  const finialTopY = L.globeCenterY + cosT * (L.rMeridian + 0.14 * S);
  addSocket('label_anchor', animGroup, [sinT * (L.rMeridian + 0.14 * S), finialTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_globe_main',
    type: 'capsule',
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