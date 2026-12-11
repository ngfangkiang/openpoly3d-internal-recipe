// Asset: world_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Axis: +Z front, +Y up
// Stylized educational world globe with 23.5 deg tilted spin axis, brass meridian, horizon ring & compass base.

export const meta = {
  id: 'world_globe',
  name: 'World Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_model', 'rotatable_globe', 'customizable_colorway'],
  sceneTags: ['science', 'education', 'globe', 'earth', 'geography', 'cartography', 'showcase', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top polar finial for floating geography tooltip or planet name callout'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_atlas',
      options: ['classic_atlas', 'vintage_parchment', 'midnight_telemetry']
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
    hasEquatorRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCompassBase: {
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
      label: 'Classic Atlas Globe',
      values: { colorway: 'classic_atlas', accentColor: '', globeRadius: 0.34, hasEquatorRing: true, hasCompassBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Globe',
      values: { colorway: 'vintage_parchment', accentColor: '', globeRadius: 0.26, hasEquatorRing: false, hasCompassBase: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Library Globe',
      values: { colorway: 'classic_atlas', accentColor: '', globeRadius: 0.42, hasEquatorRing: true, hasCompassBase: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Midnight Telemetry Globe',
      values: { colorway: 'midnight_telemetry', accentColor: '#00E5FF', globeRadius: 0.34, hasEquatorRing: true, hasCompassBase: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Antique Navigator Globe',
      values: { colorway: 'vintage_parchment', accentColor: '#FF9E2C', globeRadius: 0.38, hasEquatorRing: false, hasCompassBase: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_armillary_sphere',
    'classroom_microscope',
    'vintage_brass_telescope',
    'solar_system_orrery'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_atlas', 'vintage_parchment', 'midnight_telemetry'], 'classic_atlas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.26, 0.42, 0.34);
  const hasEquatorRing = options.hasEquatorRing !== undefined ? Boolean(options.hasEquatorRing) : true;
  const hasCompassBase = options.hasCompassBase !== undefined ? Boolean(options.hasCompassBase) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasEquatorRing, hasCompassBase, nightMode, scale: S
  });

  const PALETTES = {
    classic_atlas: {
      wood: '#7A4B2A',
      brass: '#D4A24C',
      trim: '#2A2F38',
      ocean: '#2D6DA3',
      oceanDeep: '#1E4F7A',
      land: '#65A85A',
      landEdge: '#D8C78A',
      grid: 'rgba(255,248,230,0.34)',
      glow: '#FF9E2C',
      plaqueBg: '#1D222B',
      plaqueText: '#F6E7C8'
    },
    vintage_parchment: {
      wood: '#5E3820',
      brass: '#C9963E',
      trim: '#2B221C',
      ocean: '#D9C298',
      oceanDeep: '#C2A677',
      land: '#A87C4F',
      landEdge: '#6E4A29',
      grid: 'rgba(92,62,34,0.34)',
      glow: '#FF9E2C',
      plaqueBg: '#2A1E15',
      plaqueText: '#F3DFC1'
    },
    midnight_telemetry: {
      wood: '#2B323D',
      brass: '#9FB1C4',
      trim: '#181C24',
      ocean: '#12263F',
      oceanDeep: '#0B182B',
      land: '#2A5B7A',
      landEdge: '#4EC5E8',
      grid: 'rgba(0,229,255,0.28)',
      glow: '#00E5FF',
      plaqueBg: '#0E141E',
      plaqueText: '#D7F5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_atlas;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const tiltRad = (23.5 * Math.PI) / 180;
  const rGlobe = globeRadius * S;
  const rMeridian = rGlobe + 0.044 * S;
  const rBase = Math.max(0.28 * S, rGlobe * 0.84);
  const baseH = 0.125 * S;
  const cradleY = baseH + 0.175 * S;
  const globeCenterY = cradleY + rMeridian + 0.014 * S;
  const rHorizonIn = rMeridian + 0.022 * S;
  const rHorizonOut = rHorizonIn + 0.068 * S;
  const rHorizonMid = (rHorizonIn + rHorizonOut) * 0.5;
  const rCompass = Math.min(0.115 * S, rBase * 0.44);
  const topY = globeCenterY + rMeridian * Math.cos(tiltRad) + 0.065 * S;

  const L = strictLayout({
    S, tiltRad, rGlobe, rMeridian, rBase, baseH, cradleY, globeCenterY,
    rHorizonIn, rHorizonOut, rHorizonMid, rCompass, topY,
    hasEquatorRing, hasCompassBase
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_globe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_surface', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.oceanDeep);
    grad.addColorStop(0.25, pal.ocean);
    grad.addColorStop(0.5, pal.ocean);
    grad.addColorStop(0.75, pal.ocean);
    grad.addColorStop(1, pal.oceanDeep);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.grid;
    ctx2d.lineWidth = 1.5;
    for (let i = 1; i < 12; i++) {
      const gx = (w / 12) * i;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 0);
      ctx2d.lineTo(gx, h);
      ctx2d.stroke();
    }
    for (let j = 1; j < 6; j++) {
      const gy = (h / 6) * j;
      ctx2d.beginPath();
      ctx2d.moveTo(0, gy);
      ctx2d.lineTo(w, gy);
      ctx2d.stroke();
    }

    const drawBlobPoly = (pts) => {
      ctx2d.beginPath();
      for (let idx = 0; idx < pts.length; idx++) {
        const px = pts[idx][0] * w;
        const py = pts[idx][1] * h;
        if (idx === 0) ctx2d.moveTo(px, py);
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
    drawBlobPoly([[0.11, 0.22], [0.22, 0.18], [0.30, 0.24], [0.28, 0.36], [0.23, 0.44], [0.18, 0.42], [0.14, 0.34]]);
    // Greenland
    drawBlobPoly([[0.33, 0.12], [0.39, 0.11], [0.40, 0.19], [0.34, 0.20]]);
    // South America
    drawBlobPoly([[0.25, 0.50], [0.32, 0.53], [0.35, 0.63], [0.31, 0.77], [0.27, 0.80], [0.25, 0.68], [0.23, 0.57]]);
    // Europe
    drawBlobPoly([[0.46, 0.21], [0.54, 0.19], [0.57, 0.27], [0.52, 0.34], [0.46, 0.33], [0.45, 0.26]]);
    // Africa
    drawBlobPoly([[0.46, 0.38], [0.55, 0.38], [0.60, 0.48], [0.57, 0.65], [0.52, 0.72], [0.48, 0.63], [0.44, 0.48]]);
    // Asia
    drawBlobPoly([[0.56, 0.19], [0.74, 0.18], [0.84, 0.26], [0.81, 0.40], [0.73, 0.46], [0.65, 0.44], [0.58, 0.36]]);
    // Maritime Southeast Asia
    drawBlobPoly([[0.74, 0.50], [0.80, 0.51], [0.79, 0.55], [0.73, 0.54]]);
    // Australia
    drawBlobPoly([[0.77, 0.62], [0.86, 0.61], [0.88, 0.71], [0.81, 0.74], [0.76, 0.69]]);
    // Polar Ice Caps
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillRect(0, 0, w, h * 0.065);
    ctx2d.fillRect(0, h * 0.915, w, h * 0.085);

    // Tropics & Equator
    ctx2d.setLineDash([8, 6]);
    ctx2d.strokeStyle = pal.landEdge;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.37);
    ctx2d.lineTo(w, h * 0.37);
    ctx2d.moveTo(0, h * 0.63);
    ctx2d.lineTo(w, h * 0.63);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Stylized city telemetry hubs
    const hubs = [[0.23, 0.32], [0.30, 0.62], [0.49, 0.28], [0.54, 0.52], [0.75, 0.34], [0.77, 0.52], [0.84, 0.69]];
    ctx2d.fillStyle = glowHex;
    for (const [hx, hy] of hubs) {
      ctx2d.beginPath();
      ctx2d.arc(hx * w, hy * h, 4.2, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 256, roughness: 0.44, metalness: 0.06,
    transparent: false, polygonOffset: false,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.14,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_atlas;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_trim) matByName.mat_globe_trim.color.set(p.trim);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(g);
      setDayEmissive(matByName.mat_globe_glow, g, 0.22);
      setNightEmissive(matByName.mat_globe_glow, g, 1.45);
    }
    if (matByName.mat_globe_surface) {
      setDayEmissive(matByName.mat_globe_surface, '#000000', 0.0);
      setNightEmissive(matByName.mat_globe_surface, g, 0.14);
    }
    if (matByName.mat_globe_plaque_decal) {
      setDayEmissive(matByName.mat_globe_plaque_decal, g, 0.18);
      setNightEmissive(matByName.mat_globe_plaque_decal, g, 0.95);
    }
  });

  // 1. Turned Pedestal Plinth + Feet + Brass Collar
  const plinthGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rBase * 0.96, 0.014 * S],
    [L.rBase, 0.032 * S],
    [L.rBase * 0.98, 0.056 * S],
    [L.rBase * 0.89, 0.078 * S],
    [L.rBase * 0.85, 0.105 * S],
    [L.rBase * 0.78, L.baseH],
    [0, L.baseH]
  ], 28);
  const plinthMesh = markNamedPart(makeMesh('globe_base_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const feltPadGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase * 0.92, 0.016 * S],
    [0, 0.016 * S]
  ], 24);
  animGroup.add(makeMesh('globe_base_felt_pad', feltPadGeo, matTrim));
  feltPadGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.032 * S, 0.014 * S],
    [0.024 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`globe_foot_${i + 1}`, footGeo, matBrass);
    foot.position.set(Math.cos(ang) * L.rBase * 0.84, 0, Math.sin(ang) * L.rBase * 0.84);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBase * 0.78, 0.011 * S, 8, 28);
  const baseRing = makeMesh('globe_base_brass_collar', baseRingGeo, matBrass);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.set(0, L.baseH + 0.004 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Front Spec Plaque (mountOnBounds + mountSurfaceDecal)
  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness));
  const plaqueBezel = markNamedPart(makeMesh('globe_plaque_bezel', plaqueBezelGeo, matBrass));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.012 * S, [0, -0.014 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.plaqueText;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERRA · 23.5°', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.18,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('globe_plaque_face', plaqueBezel, matPlaque, [0.185 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Calibration Plate & Leveling Screw (Back-3/4 Polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, roleProfile.smoothness));
  const rearPlate = makeMesh('globe_rear_plate', rearPlateGeo, matBrass);
  mountOnBounds(rearPlate, plinthMesh, '-z', 0.010 * S, [0, -0.012 * S, 0], animGroup);
  rearPlateGeo.dispose();

  const rearKnobGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.018 * S],
    [0.020 * S, 0.022 * S],
    [0.020 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const rearKnob = makeMesh('globe_rear_knob', rearKnobGeo, matBrass);
  rearKnob.rotation.x = -Math.PI / 2;
  rearKnob.position.set(0, 0.048 * S, -(L.rBase - 0.004 * S));
  animGroup.add(rearKnob);
  rearKnobGeo.dispose();

  // Optional Compass Base Assembly (Structure Knob #2)
  if (L.hasCompassBase) {
    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCompass + 0.014 * S, 0],
      [L.rCompass + 0.016 * S, 0.024 * S],
      [L.rCompass + 0.006 * S, 0.032 * S],
      [L.rCompass - 0.002 * S, 0.024 * S],
      [L.rCompass - 0.002 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 24);
    const cupMesh = markNamedPart(makeMesh('globe_compass_cup', cupGeo, matBrass));
    cupMesh.position.set(0, L.baseH - 0.006 * S, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const dialCapGeo = new THREE.CylinderGeometry(L.rCompass * 0.94, L.rCompass * 0.94, 0.012 * S, 24);
    const dialCap = makeMesh('globe_compass_dial_cap', dialCapGeo, matTrim);
    dialCap.position.set(0, L.baseH + 0.009 * S, 0);
    animGroup.add(dialCap);
    dialCapGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_globe_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: pal.plaqueBg,
        primaryColor: pal.brass,
        accentColor: glowHex,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.15, clipCircle: true });
    mountSurfaceDecal('globe_compass_rose', dialCap, matCompassDecal, [L.rCompass * 1.72, L.rCompass * 1.72], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const needleGeo = makeFaceted(makeRoundedBox(0.014 * S, 0.006 * S, L.rCompass * 1.35, 0.002 * S, 1, 2.4));
    const needle = makeMesh('globe_compass_needle', needleGeo, matGlow, false);
    needle.position.set(0, L.baseH + 0.022 * S, 0);
    needle.rotation.y = 0.42;
    animGroup.add(needle);
    needleGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rCompass * 0.96, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const domeMesh = makeMesh('globe_compass_glass', domeGeo, matGlass, false);
    domeMesh.position.set(0, L.baseH + 0.012 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();
  }

  // 2. Three-Strut Arched Pedestal Cradle + Hub (Leaves Center Compass Open)
  const cradleHubGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.042 * S, -0.026 * S],
    [0.056 * S, -0.006 * S],
    [0.048 * S, 0.024 * S],
    [0.032 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 18);
  const cradleHub = markNamedPart(makeMesh('globe_cradle_hub', cradleHubGeo, matBrass));
  cradleHub.position.set(0, L.cradleY, 0);
  animGroup.add(cradleHub);
  cradleHubGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const rFoot = L.rBase * 0.62;
    const rMid = L.rBase * 0.46;
    const pts = [
      [Math.cos(ang) * rFoot, L.baseH - 0.012 * S, Math.sin(ang) * rFoot],
      [Math.cos(ang) * rMid, L.baseH + (L.cradleY - L.baseH) * 0.54, Math.sin(ang) * rMid],
      [Math.cos(ang) * 0.026 * S, L.cradleY - 0.004 * S, Math.sin(ang) * 0.026 * S]
    ];
    const legGeo = makeTaperedTube(pts, [0.022 * S, 0.017 * S, 0.015 * S], 12, 8);
    animGroup.add(makeMesh(`globe_cradle_strut_${i + 1}`, legGeo, matWood));
    legGeo.dispose();
  }

  // 3. C-Shaped Tilted Brass Meridian Arc + Polar Finials + Axle Pins
  const tNorth = Math.PI * 0.5 - L.tiltRad;
  const tSouth = Math.PI * 1.5 - L.tiltRad;
  const tCradle = Math.PI * 1.5;
  const arcPts = [];
  const arcSteps = 26;
  for (let i = 0; i <= arcSteps; i++) {
    const t = tNorth + ((tCradle - tNorth) * i) / arcSteps;
    arcPts.push([Math.cos(t) * L.rMeridian, L.globeCenterY + Math.sin(t) * L.rMeridian, 0]);
  }
  const meridianGeo = makeTaperedTube(arcPts, 0.016 * S, 28, 8, {
    profile: 'rect', aspect: 0.62, widthHint: [0, 0, 1]
  });
  const meridianMesh = markNamedPart(makeMesh('globe_meridian_arc', meridianGeo, matBrass));
  animGroup.add(meridianMesh);
  meridianGeo.dispose();

  const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 5; i++) {
    const frac = 0.16 + i * 0.16;
    const t = tNorth + (tSouth - tNorth) * frac;
    const tick = makeMesh(`globe_meridian_tick_${i + 1}`, tickGeo, matBrass);
    tick.position.set(
      Math.cos(t) * (L.rMeridian + 0.011 * S),
      L.globeCenterY + Math.sin(t) * (L.rMeridian + 0.011 * S),
      0
    );
    tick.rotation.z = t;
    animGroup.add(tick);
  }
  tickGeo.dispose();

  const nPoleArc = [Math.cos(tNorth) * L.rMeridian, L.globeCenterY + Math.sin(tNorth) * L.rMeridian, 0];
  const nPoleSurf = [Math.cos(tNorth) * (L.rGlobe - 0.012 * S), L.globeCenterY + Math.sin(tNorth) * (L.rGlobe - 0.012 * S), 0];
  const sPoleArc = [Math.cos(tSouth) * L.rMeridian, L.globeCenterY + Math.sin(tSouth) * L.rMeridian, 0];
  const sPoleSurf = [Math.cos(tSouth) * (L.rGlobe - 0.012 * S), L.globeCenterY + Math.sin(tSouth) * (L.rGlobe - 0.012 * S), 0];

  makeStrutBetween('globe_axle_pin_n', nPoleArc, nPoleSurf, 0.011 * S, matBrass, { embed: 0.010 * S, parent: animGroup });
  makeStrutBetween('globe_axle_pin_s', sPoleArc, sPoleSurf, 0.011 * S, matBrass, { embed: 0.010 * S, parent: animGroup });

  const finialGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.024 * S, -0.012 * S],
    [0.028 * S, 0.008 * S],
    [0.016 * S, 0.028 * S],
    [0.022 * S, 0.044 * S],
    [0.006 * S, 0.062 * S],
    [0, 0.064 * S]
  ], 14);
  const northFinial = markNamedPart(makeMesh('globe_north_finial', finialGeo, matBrass));
  northFinial.position.set(nPoleArc[0], nPoleArc[1], 0);
  northFinial.rotation.z = -L.tiltRad;
  animGroup.add(northFinial);
  finialGeo.dispose();

  const southCollarGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.028 * S, 12);
  const southCollar = makeMesh('globe_south_collar', southCollarGeo, matBrass);
  southCollar.position.set(sPoleArc[0], sPoleArc[1], 0);
  southCollar.rotation.z = -L.tiltRad;
  animGroup.add(southCollar);
  southCollarGeo.dispose();

  // 4. Optional Equatorial Horizon Ring & 4 Support Arms (Structure Knob #1)
  if (L.hasEquatorRing) {
    const hRingGeo = makeLatheProfile([
      [L.rHorizonIn, -0.014 * S],
      [L.rHorizonOut, -0.014 * S],
      [L.rHorizonOut + 0.006 * S, 0],
      [L.rHorizonOut, 0.014 * S],
      [L.rHorizonIn, 0.014 * S],
      [L.rHorizonIn - 0.004 * S, 0],
      [L.rHorizonIn, -0.014 * S]
    ], 36);
    const horizonRing = markNamedPart(makeMesh('globe_horizon_ring', hRingGeo, matWood));
    horizonRing.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonRing);
    hRingGeo.dispose();

    const hRimGeo = new THREE.TorusGeometry(L.rHorizonOut + 0.004 * S, 0.008 * S, 8, 36);
    const hRim = makeMesh('globe_horizon_brass_rim', hRimGeo, matBrass);
    hRim.rotation.x = Math.PI / 2;
    hRim.position.set(0, L.globeCenterY, 0);
    animGroup.add(hRim);
    hRimGeo.dispose();

    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.010 * S, 0.034 * S, 0.003 * S, 1, 2.4));
    const pipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const card = makeMesh(`globe_horizon_cardinal_${i + 1}`, cardGeo, matBrass);
      card.position.set(Math.cos(ang) * L.rHorizonMid, L.globeCenterY + 0.015 * S, Math.sin(ang) * L.rHorizonMid);
      animGroup.add(card);

      const pip = makeMesh(`globe_horizon_pip_${i + 1}`, pipGeo, matGlow, false);
      pip.position.set(Math.cos(ang) * L.rHorizonMid, L.globeCenterY + 0.022 * S, Math.sin(ang) * L.rHorizonMid);
      animGroup.add(pip);

      const armAng = ang + Math.PI / 4;
      const armPts = [
        [Math.cos(armAng) * (L.rBase * 0.72), L.baseH - 0.008 * S, Math.sin(armAng) * (L.rBase * 0.72)],
        [Math.cos(armAng) * (L.rHorizonMid * 0.96), L.baseH + (L.globeCenterY - L.baseH) * 0.56, Math.sin(armAng) * (L.rHorizonMid * 0.96)],
        [Math.cos(armAng) * L.rHorizonMid, L.globeCenterY - 0.006 * S, Math.sin(armAng) * L.rHorizonMid]
      ];
      const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.013 * S, 0.012 * S], 14, 8);
      animGroup.add(makeMesh(`globe_horizon_arm_${i + 1}`, armGeo, matBrass));
      armGeo.dispose();
    }
    cardGeo.dispose();
    pipGeo.dispose();
  }

  // 5. Spinning Globe Rig Hierarchy (Zeroed Pivots + Offset Tilt)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const tiltOffset = makeOffsetGroup(corePivot, 'globe_tilt_offset', { rot: [0, 0, -L.tiltRad] });
  const spinPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', tiltOffset, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, 32, 20);
  const sphereMesh = markNamedPart(makeMesh('globe_earth_sphere', sphereGeo, matGlobeMap));
  spinPivot.add(sphereMesh);
  sphereGeo.dispose();

  const eqBandGeo = new THREE.TorusGeometry(L.rGlobe + 0.002 * S, 0.006 * S, 8, 36);
  const eqBand = makeMesh('globe_equator_band', eqBandGeo, matBrass);
  eqBand.rotation.x = Math.PI / 2;
  spinPivot.add(eqBand);
  eqBandGeo.dispose();

  const poleCapGeo = new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.014 * S, 14);
  for (const [tag, sy] of [['n', 1], ['s', -1]]) {
    const cap = makeMesh(`globe_pole_cap_${tag}`, poleCapGeo, matBrass);
    cap.position.set(0, sy * (L.rGlobe - 0.004 * S), 0);
    if (sy < 0) cap.rotation.x = Math.PI;
    spinPivot.add(cap);
  }
  poleCapGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const northBeacon = makeMesh('globe_north_beacon', beaconGeo, matGlow, false);
  northBeacon.position.set(0, L.rGlobe + 0.012 * S, 0);
  spinPivot.add(northBeacon);
  beaconGeo.dispose();

  // 6. Standard Socket & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.topY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_world_globe',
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