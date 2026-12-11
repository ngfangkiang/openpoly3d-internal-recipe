// Asset: desk_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Artisan Desk Globe: turned walnut plinth, recessed compass dial, brass meridian C-arc,
// 23.5-deg tilted spinning cartography sphere, optional horizon ring & celestial orbit ring.

export const meta = {
  id: 'desk_globe',
  name: 'Artisan Desk Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_prop', 'spinning_globe', 'customizable_colorway'],
  sceneTags: ['globe', 'geography', 'science', 'education', 'desk', 'vintage', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the top pole finial for floating geography tooltips or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'modern_cobalt', 'emerald_study']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.04
    },
    hasHorizonRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrbitRing: {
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
      label: 'Antique Brass Globe',
      values: { colorway: 'antique_brass', accentColor: '', globeRadius: 0.34, hasHorizonRing: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Globe',
      values: { colorway: 'modern_cobalt', accentColor: '', globeRadius: 0.26, hasHorizonRing: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Celestial Armillary',
      values: { colorway: 'emerald_study', accentColor: '', globeRadius: 0.42, hasHorizonRing: true, hasOrbitRing: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Telemetry Globe',
      values: { colorway: 'modern_cobalt', accentColor: '#00E5FF', globeRadius: 0.34, hasHorizonRing: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Orbit Study Globe',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', globeRadius: 0.38, hasHorizonRing: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_desk_telescope',
    'laboratory_microscope',
    'celestial_armillary_sphere',
    'vintage_magnifying_glass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'modern_cobalt', 'emerald_study'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.26, 0.42, 0.34);
  const hasHorizonRing = options.hasHorizonRing !== undefined ? Boolean(options.hasHorizonRing) : true;
  const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasHorizonRing, hasOrbitRing, nightMode, scale: scaleVal
  });

  const PALETTES = {
    antique_brass: {
      wood: '#7A4C2A', brass: '#D4A24C', bronze: '#4A3828', felt: '#3D2B24',
      mapTint: '#FFF6E8', oceanA: '#3B7EA1', oceanB: '#2A5D7A', land: '#D6B982', landEdge: '#9C7A46',
      glow: '#FF9E2C'
    },
    modern_cobalt: {
      wood: '#363D4A', brass: '#C4CDD8', bronze: '#2A303A', felt: '#1E232B',
      mapTint: '#F2F8FF', oceanA: '#2F6FD6', oceanB: '#1E4C9A', land: '#E2E8F0', landEdge: '#8A9BB0',
      glow: '#00E5FF'
    },
    emerald_study: {
      wood: '#5C3A22', brass: '#DFB054', bronze: '#2F4639', felt: '#1F3629',
      mapTint: '#F5FAF2', oceanA: '#2A7B76', oceanB: '#1B5754', land: '#B8C988', landEdge: '#6E8248',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const rPlinth = Math.max(0.24 * S, rGlobe * 0.74);
  const plinthH = 0.13 * S;
  const stemH = 0.18 * S;
  const stemTopY = plinthH + stemH;
  const rMeridian = rGlobe + 0.044 * S;
  const globeCenterY = stemTopY + rMeridian + 0.032 * S;
  const tiltRad = (23.5 * Math.PI) / 180;
  const rCompass = 0.046 * S;
  const rHorizonIn = rMeridian + 0.024 * S;
  const rHorizonOut = rHorizonIn + 0.048 * S;
  const rOrbit = rMeridian + (hasHorizonRing ? 0.098 : 0.058) * S;

  const L = strictLayout({
    S, rGlobe, rPlinth, plinthH, stemH, stemTopY, rMeridian, globeCenterY,
    tiltRad, rCompass, rHorizonIn, rHorizonOut, rOrbit, hasHorizonRing, hasOrbitRing
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_globe_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_globe_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_map', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, pal.oceanB);
    grad.addColorStop(0.25, pal.oceanA);
    grad.addColorStop(0.75, pal.oceanA);
    grad.addColorStop(1.0, pal.oceanB);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255, 246, 224, 0.22)';
    ctx2d.lineWidth = 1.5;
    for (let i = 1; i < 12; i++) {
      const gx = (i / 12) * w;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 0);
      ctx2d.lineTo(gx, h);
      ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      const gy = (j / 6) * h;
      ctx2d.beginPath();
      ctx2d.moveTo(0, gy);
      ctx2d.lineTo(w, gy);
      ctx2d.stroke();
    }

    const drawLandmass = (pts) => {
      ctx2d.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const px = pts[i][0] * w;
        const py = pts[i][1] * h;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fillStyle = pal.land;
      ctx2d.fill();
      ctx2d.strokeStyle = pal.landEdge;
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    };

    // North America
    drawLandmass([[0.10, 0.18], [0.22, 0.14], [0.31, 0.20], [0.28, 0.34], [0.23, 0.42], [0.19, 0.46], [0.14, 0.38], [0.09, 0.28]]);
    // Greenland
    drawLandmass([[0.33, 0.10], [0.40, 0.10], [0.39, 0.20], [0.34, 0.20]]);
    // South America
    drawLandmass([[0.23, 0.49], [0.30, 0.50], [0.34, 0.60], [0.30, 0.75], [0.26, 0.84], [0.23, 0.72], [0.21, 0.58]]);
    // Europe + Eurasia
    drawLandmass([[0.46, 0.18], [0.56, 0.14], [0.76, 0.15], [0.89, 0.21], [0.85, 0.34], [0.79, 0.44], [0.71, 0.45], [0.64, 0.42], [0.58, 0.36], [0.48, 0.34], [0.44, 0.26]]);
    // Africa
    drawLandmass([[0.46, 0.38], [0.57, 0.38], [0.62, 0.48], [0.59, 0.66], [0.54, 0.74], [0.49, 0.64], [0.44, 0.49]]);
    // Southeast Asia Islands
    drawLandmass([[0.76, 0.49], [0.81, 0.49], [0.83, 0.54], [0.77, 0.54]]);
    // Australia
    drawLandmass([[0.79, 0.62], [0.89, 0.62], [0.91, 0.72], [0.83, 0.75], [0.78, 0.70]]);
    // Polar Ice Caps
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillRect(0, 0, w, h * 0.065);
    ctx2d.fillRect(0, h * 0.92, w, h * 0.08);

    // Equator & Tropic accent lines
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.72)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.5);
    ctx2d.lineTo(w, h * 0.5);
    ctx2d.stroke();

    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeStyle = 'rgba(255, 246, 224, 0.45)';
    ctx2d.lineWidth = 1.5;
    for (const ty of [0.36, 0.64]) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * ty);
      ctx2d.lineTo(w, h * ty);
      ctx2d.stroke();
    }
    ctx2d.setLineDash([]);
  }, {
    width: 512, height: 256, roughness: 0.38, metalness: 0.05,
    transparent: false, polygonOffset: false
  });
  matGlobeMap.color.set(pal.mapTint);

  const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1712';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERRA · 23.5°', w * 0.5, h * 0.48, w - 72);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(w * 0.28, h * 0.78, w * 0.44, 8);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  const matCompass = makeCanvasDecal('mat_globe_compass_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    // Compass needle
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + 12, cy);
    ctx2d.lineTo(cx - 12, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2A303A';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + r * 0.62);
    ctx2d.lineTo(cx + 12, cy);
    ctx2d.lineTo(cx - 12, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#2B1F16';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', cx, cy - r * 0.78, 36);
    ctx2d.fillText('S', cx, cy + r * 0.80, 36);
    ctx2d.fillText('E', cx + r * 0.78, cy, 36);
    ctx2d.fillText('W', cx - r * 0.78, cy, 36);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.10,
    clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_bronze) matByName.mat_globe_bronze.color.set(p.bronze);
    if (matByName.mat_globe_felt) matByName.mat_globe_felt.color.set(p.felt);
    if (matByName.mat_globe_map) matByName.mat_globe_map.color.set(p.mapTint);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_globe_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_globe_glow, gHex, 1.45);
    }
    if (matByName.mat_globe_plaque_decal) {
      setDayEmissive(matByName.mat_globe_plaque_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_globe_plaque_decal, gHex, 0.85);
    }
    if (matByName.mat_globe_compass_decal) {
      setDayEmissive(matByName.mat_globe_compass_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_globe_compass_decal, gHex, 0.75);
    }
  });

  // 1. Turned Wooden Pedestal Plinth + Felt Pad + Brass Feet + Trim Ring
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth * 0.96, 0.014 * S],
    [0, 0.014 * S]
  ], 24);
  const padMesh = makeMesh('globe_plinth_pad', padGeo, matFelt);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rPlinth, 0.012 * S],
    [L.rPlinth, 0.042 * S],
    [L.rPlinth * 0.94, 0.056 * S],
    [L.rPlinth * 0.90, 0.082 * S],
    [L.rPlinth * 0.86, 0.105 * S],
    [L.rPlinth * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 28);
  const plinthMesh = markNamedPart(makeMesh('globe_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = new THREE.TorusGeometry(L.rPlinth * 0.915, 0.010 * S, 8, 28);
  const plinthTrim = makeMesh('globe_plinth_trim_ring', plinthTrimGeo, matBrass);
  plinthTrim.rotation.x = Math.PI * 0.5;
  plinthTrim.position.set(0, 0.072 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.064 * S, 0.010 * S, 2, roleProfile.smoothness));
  for (let fi = 0; fi < 4; fi++) {
    const fAng = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`globe_plinth_foot_${fi + 1}`, footGeo, matBronze);
    foot.position.set(Math.cos(fAng) * L.rPlinth * 0.84, 0.011 * S, Math.sin(fAng) * L.rPlinth * 0.84);
    foot.rotation.y = -fAng;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Front Spec Plaque (mountOnBounds + mountSurfaceDecal)
  const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.064 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness));
  const plaqueHousing = markNamedPart(makeMesh('globe_plaque_bezel', plaqueHousingGeo, matBrass));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.016 * S, [0, -0.022 * S, 0], animGroup);
  plaqueHousingGeo.dispose();
  mountSurfaceDecal('globe_plaque_face', plaqueHousing, matPlaque, [0.16 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Recessed Brass Compass Dial on Front Plinth Deck
  const compassGeo = makeLatheProfile([
    [0, 0],
    [L.rCompass, 0],
    [L.rCompass, 0.014 * S],
    [L.rCompass * 0.88, 0.020 * S],
    [0, 0.020 * S]
  ], 20);
  const compassBezel = markNamedPart(makeMesh('globe_compass_bezel', compassGeo, matBrass));
  compassBezel.position.set(0, L.plinthH - 0.006 * S, L.rPlinth * 0.56);
  animGroup.add(compassBezel);
  compassGeo.dispose();
  mountSurfaceDecal('globe_compass_dial', compassBezel, matCompass, [L.rCompass * 1.48, L.rCompass * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Turned Baluster Column & Brass Collars
  const stemGeo = makeLatheProfile([
    [0, L.plinthH - 0.016 * S],
    [0.068 * S, L.plinthH - 0.016 * S],
    [0.066 * S, L.plinthH + 0.018 * S],
    [0.042 * S, L.plinthH + 0.052 * S],
    [0.058 * S, L.plinthH + 0.092 * S],
    [0.036 * S, L.plinthH + 0.135 * S],
    [0.048 * S, L.stemTopY],
    [0, L.stemTopY]
  ], 24);
  const stemMesh = markNamedPart(makeMesh('globe_pedestal_stem', stemGeo, matWood));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const collarBotGeo = new THREE.TorusGeometry(0.064 * S, 0.012 * S, 8, 22);
  const collarBot = makeMesh('globe_stem_collar_bot', collarBotGeo, matBrass);
  collarBot.rotation.x = Math.PI * 0.5;
  collarBot.position.set(0, L.plinthH + 0.010 * S, 0);
  animGroup.add(collarBot);
  collarBotGeo.dispose();

  const collarTopGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 20);
  const collarTop = makeMesh('globe_stem_collar_top', collarTopGeo, matBrass);
  collarTop.rotation.x = Math.PI * 0.5;
  collarTop.position.set(0, L.stemTopY - 0.006 * S, 0);
  animGroup.add(collarTop);
  collarTopGeo.dispose();

  // 5. Brass Meridian Cradle Saddle + Clamping Knob
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.066 * S, 0.012 * S, 2, roleProfile.smoothness));
  const cradleMesh = markNamedPart(makeMesh('globe_meridian_cradle', cradleGeo, matBrass));
  cradleMesh.position.set(0, L.stemTopY + 0.022 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.018 * S],
    [0.020 * S, 0.024 * S], [0.018 * S, 0.034 * S], [0, 0.036 * S]
  ], 14);
  const clampKnob = makeMesh('globe_cradle_knob', knobGeo, matBronze);
  clampKnob.rotation.x = -Math.PI * 0.5;
  clampKnob.position.set(0, L.stemTopY + 0.022 * S, -0.026 * S);
  animGroup.add(clampKnob);
  knobGeo.dispose();

  // 6. Brass Meridian C-Arc (sweeps from North Pole around -X through South Pole to bottom cradle)
  const thetaNorth = Math.PI * 0.5 - L.tiltRad;
  const thetaEnd = Math.PI * 1.5 + 0.14;
  const arcPts = [];
  const arcSteps = 26;
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const th = thetaNorth + (thetaEnd - thetaNorth) * t;
    arcPts.push([
      Math.cos(th) * L.rMeridian,
      L.globeCenterY + Math.sin(th) * L.rMeridian,
      0
    ]);
  }
  const meridianGeo = makeTaperedTube(arcPts, 0.016 * S, 28, 8, {
    profile: 'rect',
    aspect: 1.65,
    widthHint: [0, 0, 1],
    capEnds: true
  });
  const meridianMesh = markNamedPart(makeMesh('globe_meridian_arc', meridianGeo, matBrass));
  animGroup.add(meridianMesh);
  meridianGeo.dispose();

  // Latitude degree tick studs along outer rim of meridian arc
  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let si = 0; si < 7; si++) {
    const latDeg = -60 + si * 20;
    const th = Math.PI - L.tiltRad - (latDeg * Math.PI) / 180;
    const stud = makeMesh(`globe_meridian_stud_${si + 1}`, studGeo, matBronze);
    stud.position.set(
      Math.cos(th) * (L.rMeridian + 0.012 * S),
      L.globeCenterY + Math.sin(th) * (L.rMeridian + 0.012 * S),
      0
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Pole axis pins + decorative finials
  const axisX = Math.sin(L.tiltRad);
  const axisY = Math.cos(L.tiltRad);
  const northArcPt = [axisX * L.rMeridian, L.globeCenterY + axisY * L.rMeridian, 0];
  const southArcPt = [-axisX * L.rMeridian, L.globeCenterY - axisY * L.rMeridian, 0];
  const northSpherePt = [axisX * L.rGlobe, L.globeCenterY + axisY * L.rGlobe, 0];
  const southSpherePt = [-axisX * L.rGlobe, L.globeCenterY - axisY * L.rGlobe, 0];

  makeStrutBetween('globe_axle_north', northArcPt, northSpherePt, 0.011 * S, matBrass, {
    embed: 0.022 * S, radialSeg: 10, parent: animGroup
  });
  makeStrutBetween('globe_axle_south', southArcPt, southSpherePt, 0.011 * S, matBrass, {
    embed: 0.022 * S, radialSeg: 10, parent: animGroup
  });

  const finialGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S],
    [0.012 * S, 0.030 * S], [0.018 * S, 0.044 * S], [0, 0.056 * S]
  ], 14);
  const northFinial = markNamedPart(makeMesh('globe_finial_north', finialGeo, matBrass));
  northFinial.position.set(
    axisX * (L.rMeridian + 0.008 * S),
    L.globeCenterY + axisY * (L.rMeridian + 0.008 * S),
    0
  );
  northFinial.rotation.z = -L.tiltRad;
  animGroup.add(northFinial);

  const southFinial = makeMesh('globe_finial_south', finialGeo, matBrass);
  southFinial.position.set(
    -axisX * (L.rMeridian + 0.008 * S),
    L.globeCenterY - axisY * (L.rMeridian + 0.008 * S),
    0
  );
  southFinial.rotation.z = Math.PI - L.tiltRad;
  animGroup.add(southFinial);
  finialGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const northBeacon = makeMesh('globe_north_beacon', beaconGeo, matGlow, false);
  northBeacon.position.set(
    axisX * (L.rMeridian + 0.068 * S),
    L.globeCenterY + axisY * (L.rMeridian + 0.068 * S),
    0
  );
  animGroup.add(northBeacon);
  beaconGeo.dispose();

  // 7. Tilted Frame -> Zeroed Spinning core_pivot -> Globe Sphere, Equator Band & Landmark Pins
  const globeTiltFrame = makeGroup('globe_tilt_frame');
  globeTiltFrame.position.set(0, L.globeCenterY, 0);
  globeTiltFrame.rotation.z = -L.tiltRad;
  animGroup.add(globeTiltFrame);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', globeTiltFrame, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, 32, 22);
  const globeSphere = markNamedPart(makeMesh('globe_sphere', sphereGeo, matGlobeMap));
  corePivot.add(globeSphere);
  sphereGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.003 * S, 0.007 * S, 8, 32);
  const eqBand = makeMesh('globe_equator_band', eqBandGeo, matBrass);
  eqBand.rotation.x = Math.PI * 0.5;
  corePivot.add(eqBand);
  eqBandGeo.dispose();

  const polarCapGeo = new THREE.CylinderGeometry(0.032 * S, 0.042 * S, 0.014 * S, 14);
  for (const [pTag, sy] of [['north', 1], ['south', -1]]) {
    const cap = makeMesh(`globe_polar_cap_${pTag}`, polarCapGeo, matBrass);
    cap.position.set(0, sy * (L.rGlobe - 0.002 * S), 0);
    if (sy < 0) cap.rotation.x = Math.PI;
    corePivot.add(cap);
  }
  polarCapGeo.dispose();

  // 4 localized emissive landmark pins on the globe surface
  const pinGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const landmarkCoords = [
    [1, 3.1, 101.7],   // Kuala Lumpur
    [2, 51.5, -0.1],   // London
    [3, 40.7, -74.0],  // New York
    [4, 35.7, 139.7]   // Tokyo
  ];
  for (const [pIdx, latDeg, lonDeg] of landmarkCoords) {
    const phi = ((90 - latDeg) * Math.PI) / 180;
    const theta = ((lonDeg + 180) * Math.PI) / 180;
    const rPin = L.rGlobe + 0.005 * S;
    const pin = makeMesh(`globe_landmark_pin_${pIdx}`, pinGeo, matGlow, false);
    pin.position.set(
      -rPin * Math.sin(phi) * Math.cos(theta),
      rPin * Math.cos(phi),
      rPin * Math.sin(phi) * Math.sin(theta)
    );
    corePivot.add(pin);
  }
  pinGeo.dispose();

  // 8. Optional Horizon Ring & 4 Curved Brass Support Brackets (Structure Knob #1)
  if (L.hasHorizonRing) {
    const ringH = 0.022 * S;
    const horizonGeo = makeLatheProfile([
      [L.rHorizonIn, -ringH * 0.5],
      [L.rHorizonOut, -ringH * 0.5],
      [L.rHorizonOut, ringH * 0.5],
      [L.rHorizonIn, ringH * 0.5],
      [L.rHorizonIn, -ringH * 0.5]
    ], 32);
    const horizonMesh = markNamedPart(makeMesh('globe_horizon_ring', horizonGeo, matWood));
    horizonMesh.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonMesh);
    horizonGeo.dispose();

    const horizonRimGeo = new THREE.TorusGeometry(L.rHorizonOut + 0.004 * S, 0.009 * S, 8, 32);
    const horizonRim = makeMesh('globe_horizon_rim', horizonRimGeo, matBrass);
    horizonRim.rotation.x = Math.PI * 0.5;
    horizonRim.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonRim);
    horizonRimGeo.dispose();

    const rMid = (L.rHorizonIn + L.rHorizonOut) * 0.5;
    const cardStudGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const bPts = [
        [cx * 0.042 * S, L.stemTopY - 0.014 * S, cz * 0.042 * S],
        [cx * rMid * 0.62, L.stemTopY + (L.globeCenterY - L.stemTopY) * 0.22, cz * rMid * 0.62],
        [cx * rMid * 0.96, L.globeCenterY - 0.095 * S, cz * rMid * 0.96],
        [cx * rMid, L.globeCenterY - ringH * 0.25, cz * rMid]
      ];
      const brkGeo = makeTaperedTube(bPts, [0.013 * S, 0.011 * S, 0.011 * S, 0.012 * S], 14, 8, { capEnds: true });
      const brkMesh = makeMesh(`globe_horizon_bracket_${bi + 1}`, brkGeo, matBrass);
      animGroup.add(brkMesh);
      brkGeo.dispose();

      const cAng = bi * Math.PI * 0.5;
      const cStud = makeMesh(`globe_horizon_cardinal_${bi + 1}`, cardStudGeo, matBrass);
      cStud.position.set(Math.cos(cAng) * rMid, L.globeCenterY + ringH * 0.5 + 0.004 * S, Math.sin(cAng) * rMid);
      animGroup.add(cStud);
    }
    cardStudGeo.dispose();
  }

  // 9. Optional Celestial Armillary Orbit Ring (Structure Knob #2)
  if (L.hasOrbitRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'orbit_ring_offset', { rot: [0.36, 0, -0.26] });

    const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, 32);
    const orbitMesh = makeMesh('globe_celestial_ring', orbitGeo, matBrass);
    orbitMesh.rotation.x = Math.PI * 0.5;
    ringOffset.add(orbitMesh);
    orbitGeo.dispose();

    const sunOrb = makeMesh('globe_orbit_sun', new THREE.SphereGeometry(0.032 * S, 12, 10), matGlow, false);
    sunOrb.position.set(L.rOrbit, 0, 0);
    ringOffset.add(sunOrb);

    const moonOrb = makeMesh('globe_orbit_moon', new THREE.SphereGeometry(0.022 * S, 10, 8), matBronze);
    moonOrb.position.set(-L.rOrbit, 0, 0);
    ringOffset.add(moonOrb);
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.globeCenterY + L.rMeridian + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_desk_globe',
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