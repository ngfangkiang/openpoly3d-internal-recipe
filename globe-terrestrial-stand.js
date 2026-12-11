// Asset: globe_terrestrial_stand | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Stylized terrestrial globe on a turned wooden & brass stand with 23.5 deg tilted spin axis,
// graduated meridian arc, optional equatorial horizon ring, and procedural cartography.

export const meta = {
  id: 'globe_terrestrial_stand',
  name: 'Terrestrial Globe Stand',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'rotatable_globe', 'educational_display'],
  sceneTags: ['globe', 'terrestrial', 'earth', 'geography', 'science', 'education', 'stand', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top focal anchor above the north finial for floating educational labels or telemetry callouts',
    equator_marker: 'Equatorial point on the rotating globe surface for attaching geographic pin signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_cartography',
      options: ['vintage_cartography', 'cobalt_classroom', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.36,
      step: 0.02
    },
    hasHorizonRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spinAngleDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: 0,
      max: 360,
      step: 15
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
      label: 'Vintage Cartographer Globe',
      values: { colorway: 'vintage_cartography', accentColor: '', globeRadius: 0.30, hasHorizonRing: true, spinAngleDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classroom Desk Globe',
      values: { colorway: 'cobalt_classroom', accentColor: '', globeRadius: 0.24, hasHorizonRing: false, spinAngleDeg: 30, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Library Obsidian Globe',
      values: { colorway: 'obsidian_brass', accentColor: '', globeRadius: 0.36, hasHorizonRing: true, spinAngleDeg: 60, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Observatory Globe',
      values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', globeRadius: 0.32, hasHorizonRing: true, spinAngleDeg: 45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Arc Classroom Globe',
      values: { colorway: 'cobalt_classroom', accentColor: '#FF9E2C', globeRadius: 0.30, hasHorizonRing: false, spinAngleDeg: 120, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_armillary_sphere',
    'brass_compound_microscope',
    'orbital_solar_orrery',
    'antique_brass_telescope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_cartography', 'cobalt_classroom', 'obsidian_brass'], 'vintage_cartography');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.24, 0.36, 0.30);
  const hasHorizonRing = options.hasHorizonRing !== undefined ? Boolean(options.hasHorizonRing) : true;
  const spinAngleDeg = clamp(options.spinAngleDeg, 0, 360, 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasHorizonRing, spinAngleDeg, nightMode, scale: scaleVal
  });

  const PALETTES = {
    vintage_cartography: {
      wood: '#7A4F2B', brass: '#D4A24C', darkMetal: '#3E444E', felt: '#2E5B4C',
      ocean: '#D9C8A4', oceanDeep: '#C5B084', land: '#8F9B66', landEdge: '#6E5233',
      grid: 'rgba(92, 66, 38, 0.38)', glow: '#FF9E2C'
    },
    cobalt_classroom: {
      wood: '#9C6B3F', brass: '#C8A658', darkMetal: '#38414D', felt: '#244A7C',
      ocean: '#2E78C2', oceanDeep: '#1E5A9E', land: '#59A652', landEdge: '#356E39',
      grid: 'rgba(220, 238, 255, 0.35)', glow: '#00E5FF'
    },
    obsidian_brass: {
      wood: '#2B2D34', brass: '#E0B254', darkMetal: '#22262E', felt: '#4C2836',
      ocean: '#1E2532', oceanDeep: '#141922', land: '#C69948', landEdge: '#8A6325',
      grid: 'rgba(224, 178, 84, 0.35)', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_cartography;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rGlobe = globeRadius * S;
  const rBase = Math.max(0.24 * S, rGlobe * 0.88);
  const footH = 0.024 * S;
  const plinthH = 0.135 * S;
  const stemH = 0.22 * S;
  const cradleY = footH + plinthH + stemH;
  const rMeridian = rGlobe + 0.044 * S;
  const rHorizon = rMeridian + 0.046 * S;
  const globeCenterY = cradleY + rMeridian;
  const tiltRad = (23.5 * Math.PI) / 180;
  const spinAngleRad = (spinAngleDeg * Math.PI) / 180;

  const L = strictLayout({
    S, rGlobe, rBase, footH, plinthH, stemH, cradleY,
    rMeridian, rHorizon, globeCenterY, tiltRad, spinAngleRad, hasHorizonRing
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_globe_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matFelt = makeMat('mat_globe_felt', 'secondary_trim', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_cartography', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, '#EEF5FB');
    grad.addColorStop(0.08, pal.oceanDeep);
    grad.addColorStop(0.5, pal.ocean);
    grad.addColorStop(0.92, pal.oceanDeep);
    grad.addColorStop(1.0, '#EEF5FB');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    const drawContinent = (pts) => {
      ctx2d.beginPath();
      pts.forEach(([px, py], idx) => {
        const x = px * w;
        const y = py * h;
        if (idx === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      });
      ctx2d.closePath();
      ctx2d.fillStyle = pal.land;
      ctx2d.fill();
      ctx2d.strokeStyle = pal.landEdge;
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
    };

    // North America
    drawContinent([[0.09, 0.16], [0.22, 0.14], [0.30, 0.22], [0.26, 0.36], [0.21, 0.44], [0.16, 0.42], [0.12, 0.30]]);
    // South America
    drawContinent([[0.23, 0.47], [0.31, 0.50], [0.35, 0.62], [0.30, 0.78], [0.26, 0.84], [0.24, 0.66], [0.21, 0.54]]);
    // Europe
    drawContinent([[0.46, 0.16], [0.57, 0.15], [0.60, 0.26], [0.54, 0.34], [0.47, 0.32], [0.44, 0.24]]);
    // Africa
    drawContinent([[0.45, 0.36], [0.56, 0.36], [0.62, 0.48], [0.58, 0.66], [0.53, 0.76], [0.49, 0.62], [0.44, 0.48]]);
    // Asia
    drawContinent([[0.58, 0.15], [0.78, 0.16], [0.87, 0.24], [0.84, 0.39], [0.75, 0.46], [0.66, 0.44], [0.60, 0.35]]);
    // Australia & Maritime Islands
    drawContinent([[0.77, 0.59], [0.87, 0.58], [0.89, 0.70], [0.82, 0.74], [0.76, 0.68]]);
    drawContinent([[0.72, 0.49], [0.78, 0.49], [0.79, 0.54], [0.73, 0.54]]);
    // Greenland
    drawContinent([[0.32, 0.08], [0.41, 0.08], [0.39, 0.18], [0.33, 0.17]]);

    // Graticule latitude & longitude lines
    ctx2d.strokeStyle = pal.grid;
    ctx2d.lineWidth = 2;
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
    // Equator accent line
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.5);
    ctx2d.lineTo(w, h * 0.5);
    ctx2d.stroke();
  }, { width: 1024, height: 512, roughness: 0.38, metalness: 0.04, transparent: false });

  const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C1712';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERRA · 23.5°', w * 0.5, h * 0.46, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(w * 0.24, h * 0.74, w * 0.52, 8);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.22, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_cartography;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_dark_metal) matByName.mat_globe_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_globe_felt) matByName.mat_globe_felt.color.set(p.felt);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(g);
      setDayEmissive(matByName.mat_globe_glow, g, 0.22);
      setNightEmissive(matByName.mat_globe_glow, g, 1.45);
    }
    if (matByName.mat_globe_plaque_decal) {
      setDayEmissive(matByName.mat_globe_plaque_decal, g, 0.12);
      setNightEmissive(matByName.mat_globe_plaque_decal, g, 0.90);
    }
  });

  // 1. Base Feet & Turned Plinth
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness));
  const footDist = L.rBase * 0.70;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`globe_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * footDist * 0.707, L.footH * 0.5, sz * footDist * 0.707);
      foot.rotation.y = Math.PI * 0.25;
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, L.footH * 0.65],
    [L.rBase, L.footH * 0.65],
    [L.rBase, L.footH + 0.032 * S],
    [L.rBase * 0.90, L.footH + 0.056 * S],
    [L.rBase * 0.82, L.footH + 0.088 * S],
    [L.rBase * 0.68, L.footH + 0.116 * S],
    [L.rBase * 0.56, L.footH + L.plinthH],
    [0, L.footH + L.plinthH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('globe_base_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const brassCollarGeo = makeLatheProfile([
    [0, L.footH + 0.062 * S],
    [L.rBase * 0.87, L.footH + 0.062 * S],
    [L.rBase * 0.89, L.footH + 0.074 * S],
    [L.rBase * 0.85, L.footH + 0.086 * S],
    [0, L.footH + 0.086 * S]
  ], 24);
  animGroup.add(makeMesh('globe_base_brass_collar', brassCollarGeo, matBrass));
  brassCollarGeo.dispose();

  const feltInlayGeo = makeLatheProfile([
    [0, L.footH + L.plinthH - 0.002 * S],
    [L.rBase * 0.51, L.footH + L.plinthH - 0.002 * S],
    [L.rBase * 0.51, L.footH + L.plinthH + 0.008 * S],
    [0, L.footH + L.plinthH + 0.008 * S]
  ], 20);
  animGroup.add(makeMesh('globe_base_pad', feltInlayGeo, matFelt));
  feltInlayGeo.dispose();

  // Front Brass Plaque + Decal
  const plaqueBezel = markNamedPart(makeMesh(
    'globe_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.066 * S, 0.032 * S, 0.008 * S, 2, 2.5)),
    matBrass
  ));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.016 * S, [0, -0.022 * S, 0], animGroup);
  mountSurfaceDecal('globe_plaque_face', plaqueBezel, matPlaque, [0.168 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Calibration Plate + Rivets (Back 3/4 Polish)
  const rearPlate = makeMesh(
    'globe_rear_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.056 * S, 0.024 * S, 0.006 * S, 2, 2.5)),
    matDarkMetal
  );
  mountOnBounds(rearPlate, plinthMesh, '-z', 0.014 * S, [0, -0.022 * S, 0], animGroup);
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`globe_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx * 0.052 * S, rearPlate.position.y, rearPlate.position.z - 0.013 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 2. Turned Central Pedestal Column & Meridian Saddle
  const stemGeo = makeLatheProfile([
    [0, L.footH + L.plinthH - 0.012 * S],
    [0.062 * S, L.footH + L.plinthH - 0.012 * S],
    [0.056 * S, L.footH + L.plinthH + 0.028 * S],
    [0.034 * S, L.footH + L.plinthH + 0.072 * S],
    [0.058 * S, L.footH + L.plinthH + 0.125 * S],
    [0.032 * S, L.footH + L.plinthH + 0.175 * S],
    [0.052 * S, L.cradleY - 0.006 * S],
    [0, L.cradleY - 0.006 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('globe_pedestal_stem', stemGeo, matWood)));
  stemGeo.dispose();

  const stemCollarGeo = makeLatheProfile([
    [0, L.footH + L.plinthH + 0.105 * S],
    [0.066 * S, L.footH + L.plinthH + 0.115 * S],
    [0.066 * S, L.footH + L.plinthH + 0.135 * S],
    [0, L.footH + L.plinthH + 0.145 * S]
  ], 18);
  animGroup.add(makeMesh('globe_stem_collar', stemCollarGeo, matBrass));
  stemCollarGeo.dispose();

  const saddleMesh = markNamedPart(makeMesh(
    'globe_meridian_saddle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.064 * S, 0.012 * S, 2, 2.5)),
    matBrass
  ));
  saddleMesh.position.set(0, L.cradleY, 0);
  animGroup.add(saddleMesh);

  const clampKnob = makeMesh('globe_clamp_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.4)), matDarkMetal);
  clampKnob.position.set(0, L.cradleY, 0.038 * S);
  animGroup.add(clampKnob);

  // 3. Graduated Brass Meridian Arc (XY plane, south pole -> bottom saddle -> +X -> north pole)
  const phiSouth = -Math.PI * 0.5 - L.tiltRad;
  const phiNorth = Math.PI * 0.5 - L.tiltRad;
  const arcPts = [];
  const arcSteps = 22;
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const phi = phiSouth + (phiNorth - phiSouth) * t;
    arcPts.push([
      Math.cos(phi) * L.rMeridian,
      L.globeCenterY + Math.sin(phi) * L.rMeridian,
      0
    ]);
  }
  const meridianGeo = makeTaperedTube(arcPts, 0.019 * S, 24, 8, {
    profile: 'rect', aspect: 0.65, widthHint: [0, 0, 1], capEnds: true
  });
  animGroup.add(markNamedPart(makeMesh('globe_meridian_arc', meridianGeo, matBrass)));
  meridianGeo.dispose();

  // Meridian degree tick studs + equatorial index jewel
  const tickGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const tickAnglesDeg = [-60, -30, 0, 30, 60];
  for (const [idx, deg] of tickAnglesDeg.entries()) {
    const phi = (deg * Math.PI) / 180;
    const tx = Math.cos(phi) * (L.rMeridian + 0.016 * S);
    const ty = L.globeCenterY + Math.sin(phi) * (L.rMeridian + 0.016 * S);
    if (deg === 0) {
      const gem = makeMesh('globe_meridian_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
      gem.position.set(tx + 0.004 * S, ty, 0);
      animGroup.add(gem);
    } else {
      const tick = makeMesh(`globe_meridian_tick_${idx + 1}`, tickGeo, matDarkMetal);
      tick.position.set(tx, ty, 0);
      animGroup.add(tick);
    }
  }
  tickGeo.dispose();

  // Polar pins, North Finial & North Hour Dial
  const nArcPt = [Math.cos(phiNorth) * L.rMeridian, L.globeCenterY + Math.sin(phiNorth) * L.rMeridian, 0];
  const nPolePt = [Math.cos(phiNorth) * L.rGlobe, L.globeCenterY + Math.sin(phiNorth) * L.rGlobe, 0];
  const sArcPt = [Math.cos(phiSouth) * L.rMeridian, L.globeCenterY + Math.sin(phiSouth) * L.rMeridian, 0];
  const sPolePt = [Math.cos(phiSouth) * L.rGlobe, L.globeCenterY + Math.sin(phiSouth) * L.rGlobe, 0];

  makeStrutBetween('globe_pin_n', nArcPt, nPolePt, 0.011 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S });
  makeStrutBetween('globe_pin_s', sArcPt, sPolePt, 0.011 * S, matDarkMetal, { parent: animGroup, embed: 0.016 * S });

  const finialGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.022 * S, -0.010 * S],
    [0.026 * S, 0.012 * S],
    [0.014 * S, 0.032 * S],
    [0.024 * S, 0.056 * S],
    [0.006 * S, 0.088 * S],
    [0, 0.092 * S]
  ], 14);
  const northFinial = markNamedPart(makeMesh('globe_north_finial', finialGeo, matBrass));
  northFinial.position.set(nArcPt[0], nArcPt[1], 0);
  northFinial.rotation.z = -L.tiltRad;
  animGroup.add(northFinial);
  finialGeo.dispose();

  const hourDialGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.048 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  const hourDial = makeMesh('globe_hour_dial', hourDialGeo, matBrass);
  hourDial.position.set(
    Math.cos(phiNorth) * (L.rGlobe + 0.018 * S),
    L.globeCenterY + Math.sin(phiNorth) * (L.rGlobe + 0.018 * S),
    0
  );
  hourDial.rotation.z = -L.tiltRad;
  animGroup.add(hourDial);
  hourDialGeo.dispose();

  // 4. Optional Equatorial Horizon Ring & 4 Curved Support Arms
  if (L.hasHorizonRing) {
    const hRingPts = [];
    const hSegs = 28;
    for (let i = 0; i < hSegs; i++) {
      const a = (i / hSegs) * Math.PI * 2;
      hRingPts.push([Math.cos(a) * L.rHorizon, L.globeCenterY, Math.sin(a) * L.rHorizon]);
    }
    const hWoodGeo = makeTaperedTube(hRingPts, 0.030 * S, 28, 8, {
      closed: true, profile: 'rect', aspect: 0.36, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('globe_horizon_ring', hWoodGeo, matWood)));
    hWoodGeo.dispose();

    const hRimGeo = new THREE.TorusGeometry(L.rHorizon + 0.031 * S, 0.009 * S, 8, 32);
    const hRim = makeMesh('globe_horizon_brass_rim', hRimGeo, matBrass);
    hRim.rotation.x = Math.PI * 0.5;
    hRim.position.set(0, L.globeCenterY, 0);
    animGroup.add(hRim);
    hRimGeo.dispose();

    const armAzimuths = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    const collarY = L.footH + L.plinthH + 0.125 * S;
    for (const [idx, az] of armAzimuths.entries()) {
      const ca = Math.cos(az), sa = Math.sin(az);
      const armPts = [
        [ca * 0.046 * S, collarY, sa * 0.046 * S],
        [ca * (L.rHorizon * 0.52), collarY + (L.globeCenterY - collarY) * 0.22, sa * (L.rHorizon * 0.52)],
        [ca * (L.rHorizon * 0.94), collarY + (L.globeCenterY - collarY) * 0.68, sa * (L.rHorizon * 0.94)],
        [ca * L.rHorizon, L.globeCenterY - 0.004 * S, sa * L.rHorizon]
      ];
      const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.013 * S], 12, 8, { capEnds: true });
      animGroup.add(makeMesh(`globe_horizon_arm_${idx + 1}`, armGeo, matBrass));
      armGeo.dispose();
    }

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.6));
    const cardinals = [
      ['n', 0, -L.rHorizon],
      ['s', 0, L.rHorizon],
      ['e', L.rHorizon, 0],
      ['w', -L.rHorizon, 0]
    ];
    for (const [tag, cx, cz] of cardinals) {
      const boss = makeMesh(`globe_cardinal_${tag}`, bossGeo, matBrass);
      boss.position.set(cx, L.globeCenterY + 0.014 * S, cz);
      animGroup.add(boss);
    }
    bossGeo.dispose();
  }

  // 5. Articulated Spinning Terrestrial Globe (Zeroed Rest Pose on core_pivot)
  const globeTiltOffset = makeOffsetGroup(animGroup, 'globe_tilt_offset', {
    rot: [0, 0, -L.tiltRad],
    pos: [0, L.globeCenterY, 0]
  });
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', globeTiltOffset, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const globeSpinOffset = makeOffsetGroup(corePivot, 'globe_spin_offset', {
    rot: [0, L.spinAngleRad, 0]
  });

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, 32, 20);
  const globeMesh = markNamedPart(makeMesh('globe_earth_sphere', sphereGeo, matGlobeMap));
  globeSpinOffset.add(globeMesh);
  sphereGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.004 * S, 0.0055 * S, 8, 36);
  const eqBand = makeMesh('globe_equator_band', eqBandGeo, matBrass);
  eqBand.rotation.x = Math.PI * 0.5;
  globeSpinOffset.add(eqBand);
  eqBandGeo.dispose();

  const poleCapGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.032 * S, -0.008 * S],
    [0.028 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const capN = makeMesh('globe_pole_cap_n', poleCapGeo, matBrass);
  capN.position.set(0, L.rGlobe, 0);
  const capS = makeMesh('globe_pole_cap_s', poleCapGeo, matBrass);
  capS.position.set(0, -L.rGlobe, 0);
  capS.rotation.x = Math.PI;
  globeSpinOffset.add(capN, capS);
  poleCapGeo.dispose();

  // 4 Localized Geographic Landmark Beacon Pins (<= 5% emissive accent budget)
  const pinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const landmarks = [
    [1, 38, -77],   // North America
    [2, 48, 2],     // Europe
    [3, 35, 139],   // East Asia
    [4, -33, 151]   // Oceania
  ];
  for (const [idx, latDeg, lonDeg] of landmarks) {
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180;
    const rPin = L.rGlobe + 0.006 * S;
    const pin = makeMesh(`globe_city_pin_${idx}`, pinGeo, matGlow, false);
    pin.position.set(
      rPin * Math.cos(lat) * Math.sin(lon),
      rPin * Math.sin(lat),
      rPin * Math.cos(lat) * Math.cos(lon)
    );
    globeSpinOffset.add(pin);
  }
  pinGeo.dispose();

  // 6. Sockets & Analytical Collider
  const topAnchorY = L.globeCenterY + L.rMeridian + 0.14 * S;
  addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('equator_marker', globeSpinOffset, [0, 0, L.rGlobe + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_globe_stand_main',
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