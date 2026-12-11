// Asset: engraved_armillary_sphere | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Engraved Renaissance brass armillary sphere with rotating concentric rings, tilted ecliptic zodiac band, polar arrow, and compass plinth.

export const meta = {
  id: 'engraved_armillary_sphere',
  name: 'Engraved Armillary Sphere',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'scientific_instrument', 'customizable_colorway'],
  sceneTags: ['astronomy', 'armillary', 'sphere', 'brass', 'engraved', 'science', 'observatory', 'celestial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top finial spire for floating astronomical telemetry or museum exhibit labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'verdigris_observatory', 'obsidian_celestial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sphereRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.03
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasCompassPlinth: {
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
      label: 'Royal Brass Observatory',
      values: { colorway: 'royal_brass', accentColor: '', sphereRadius: 0.42, ringCount: 4, hasCompassPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Armillary',
      values: { colorway: 'verdigris_observatory', accentColor: '', sphereRadius: 0.34, ringCount: 2, hasCompassPlinth: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Royal Orrery Sphere',
      values: { colorway: 'royal_brass', accentColor: '', sphereRadius: 0.52, ringCount: 5, hasCompassPlinth: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Celestial Night Astrolabe',
      values: { colorway: 'obsidian_celestial', accentColor: '#00E5FF', sphereRadius: 0.45, ringCount: 4, hasCompassPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Verdigris Tripod Sphere',
      values: { colorway: 'verdigris_observatory', accentColor: '#FF9E2C', sphereRadius: 0.48, ringCount: 3, hasCompassPlinth: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_astrolabe_stand',
    'celestial_orrery_clock',
    'antique_refract_telescope',
    'observatory_star_globe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'verdigris_observatory', 'obsidian_celestial'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sphereRadius = clamp(options.sphereRadius, 0.34, 0.52, 0.42);
  const ringCount = clampInt(options.ringCount, 2, 5, 4);
  const hasCompassPlinth = options.hasCompassPlinth !== undefined ? Boolean(options.hasCompassPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, sphereRadius, ringCount, hasCompassPlinth, nightMode, scale: S
  });

  const PALETTES = {
    royal_brass:           { brass: '#D4A24C', bronze: '#6E4E2E', steel: '#C8D2DC', wood: '#5C3820', velvet: '#6B1F2B', glow: '#FF9E2C' },
    verdigris_observatory: { brass: '#C6A355', bronze: '#3E6E64', steel: '#B8C4D0', wood: '#4A3628', velvet: '#223A46', glow: '#3FB950' },
    obsidian_celestial:    { brass: '#E0B45A', bronze: '#343A46', steel: '#DCE4EC', wood: '#23262E', velvet: '#1C2848', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rOuter = sphereRadius * S;
  const rHorizonIn = rOuter + 0.020 * S;
  const rHorizonOut = rOuter + 0.088 * S;
  const footH = 0.032 * S;
  const plinthH = hasCompassPlinth ? 0.135 * S : 0.065 * S;
  const plinthW = hasCompassPlinth ? Math.max(0.68 * S, rOuter * 1.48) : rOuter * 1.12;
  const plinthD = plinthW;
  const cradleBaseY = footH + plinthH + (hasCompassPlinth ? 0.24 * S : 0.21 * S);
  const centerY = cradleBaseY + rOuter + 0.055 * S;
  const rCore = Math.max(0.062 * S, rOuter * 0.165);
  const rCompass = Math.min(0.145 * S, plinthW * 0.23);
  const axialTilt = 23.4 * Math.PI / 180;

  const L = strictLayout({
    S, rOuter, rHorizonIn, rHorizonOut, footH, plinthH, plinthW, plinthD,
    cradleBaseY, centerY, rCore, rCompass, axialTilt, ringCount, hasCompassPlinth
  });

  const matWood = makeMat('mat_armillary_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matVelvet = makeMat('mat_armillary_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_armillary_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBronze = makeMat('mat_armillary_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_armillary_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_armillary_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_armillary_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.22,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_armillary_wood) matByName.mat_armillary_wood.color.set(p.wood);
    if (matByName.mat_armillary_velvet) matByName.mat_armillary_velvet.color.set(p.velvet);
    if (matByName.mat_armillary_brass) matByName.mat_armillary_brass.color.set(p.brass);
    if (matByName.mat_armillary_bronze) matByName.mat_armillary_bronze.color.set(p.bronze);
    if (matByName.mat_armillary_steel) matByName.mat_armillary_steel.color.set(p.steel);
    if (matByName.mat_armillary_core) {
      matByName.mat_armillary_core.color.set(gHex);
      setDayEmissive(matByName.mat_armillary_core, gHex, 0.28);
      setNightEmissive(matByName.mat_armillary_core, gHex, 1.48);
    }
  });

  const makeRingGeo = (rIn, rOut, depth, bevel, axis, segs = 36) => {
    const outerPts = [];
    const holePts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      outerPts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
      const ah = -a;
      holePts.push([Math.cos(ah) * rIn, Math.sin(ah) * rIn]);
    }
    return bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, depth, bevel, {
      axis, bevelSegments: 1, holes: [holePts], smoothBevel: true
    }));
  };

  // --- 1. Pedestal & Base ---
  if (L.hasCompassPlinth) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('arm_wood_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimLipGeo = makeRoundedBox(L.plinthW * 0.90, 0.022 * S, L.plinthD * 0.90, 0.012 * S, 2, 2.5);
    const trimLip = makeMesh('arm_plinth_trim_lip', trimLipGeo, matBronze);
    trimLip.position.set(0, L.footH + L.plinthH + 0.008 * S, 0);
    animGroup.add(trimLip);
    trimLipGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.062 * S, 0.012 * S], [0.044 * S, L.footH], [0, L.footH]
    ], 12));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`arm_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.39));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const velvetPadGeo = makeLatheProfile([
      [0, 0], [L.rCompass * 1.48, 0], [L.rCompass * 1.48, 0.014 * S], [L.rCompass * 1.38, 0.018 * S], [0, 0.018 * S]
    ], 24);
    const velvetPad = makeMesh('arm_plinth_velvet_pad', velvetPadGeo, matVelvet);
    velvetPad.position.set(0, L.footH + L.plinthH + 0.014 * S, 0);
    animGroup.add(velvetPad);
    velvetPadGeo.dispose();

    const compassTopY = L.footH + L.plinthH + 0.044 * S;
    const compassWellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCompass * 1.18, 0], [L.rCompass * 1.22, 0.018 * S],
      [L.rCompass * 1.06, 0.030 * S], [L.rCompass * 0.94, 0.030 * S],
      [L.rCompass * 0.92, 0.018 * S], [0, 0.018 * S]
    ], 28));
    const compassWell = markNamedPart(makeMesh('arm_compass_well', compassWellGeo, matBrass));
    compassWell.position.set(0, L.footH + L.plinthH + 0.022 * S, 0);
    animGroup.add(compassWell);
    compassWellGeo.dispose();

    const compassCapGeo = new THREE.CylinderGeometry(L.rCompass * 0.92, L.rCompass * 0.92, 0.012 * S, 24);
    const compassCap = makeMesh('arm_compass_dial_bed', compassCapGeo, matBronze);
    compassCap.position.set(0, compassTopY - 0.006 * S, 0);
    animGroup.add(compassCap);
    compassCapGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_arm_compass_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F5ECD6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3B2816';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.lineWidth = 3;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.82, 0, Math.PI * 2); ctx2d.stroke();
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const inner = i % 3 === 0 ? r * 0.76 : r * 0.84;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.96, cy + Math.sin(a) * r * 0.96);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#8C2D2D';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - r * 0.68);
      ctx2d.lineTo(cx + r * 0.14, cy);
      ctx2d.lineTo(cx, cy + r * 0.68);
      ctx2d.lineTo(cx - r * 0.14, cy);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#261D15';
      ctx2d.beginPath();
      ctx2d.moveTo(cx - r * 0.62, cy);
      ctx2d.lineTo(cx, cy - r * 0.11);
      ctx2d.lineTo(cx + r * 0.62, cy);
      ctx2d.lineTo(cx, cy + r * 0.11);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#2B1B10';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('N', cx, cy - r * 0.66, 48);
      ctx2d.fillText('S', cx, cy + r * 0.68, 48);
      ctx2d.fillText('E', cx + r * 0.66, cy, 48);
      ctx2d.fillText('W', cx - r * 0.66, cy, 48);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('arm_compass_rose_face', compassCap, matCompassDecal, [L.rCompass * 1.66, L.rCompass * 1.66], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const domeGeo = new THREE.SphereGeometry(L.rCompass * 0.94, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.36);
    const compassDome = makeMesh('arm_compass_crystal_dome', domeGeo, matGlass, false);
    compassDome.position.set(0, compassTopY - L.rCompass * 0.50, 0);
    animGroup.add(compassDome);
    domeGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('arm_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_arm_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#241A10';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#F5DEB0';
      ctx2d.font = 'bold 38px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SPHAERA ARMILLARIS', w * 0.5, h * 0.38, w - 56);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 26px serif';
      ctx2d.fillText('ANNO MDCXXIV · 23.4°', w * 0.5, h * 0.70, w - 56);
    }, {
      width: 512, height: 150, roughness: 0.34, metalness: 0.25,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('arm_plaque_engraving', plaqueBezel, matPlaqueDecal, [0.238 * S, 0.060 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4 curved scroll legs arching cleanly around the open compass well
    const legRBase = L.plinthW * 0.34;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const y0 = L.footH + L.plinthH + 0.008 * S;
      const y1 = L.cradleBaseY + 0.010 * S;
      const pts = [
        [ca * legRBase, y0, sa * legRBase],
        [ca * (legRBase * 0.96), y0 + (y1 - y0) * 0.36, sa * (legRBase * 0.96)],
        [ca * (legRBase * 0.52), y0 + (y1 - y0) * 0.72, sa * (legRBase * 0.52)],
        [ca * (0.048 * S), y1, sa * (0.048 * S)]
      ];
      const legGeo = makeTaperedTube(pts, [0.024 * S, 0.020 * S, 0.018 * S, 0.022 * S], 14, 8, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
      });
      animGroup.add(makeMesh(`arm_scroll_leg_${i + 1}`, legGeo, matBronze));
      legGeo.dispose();
    }
  } else {
    const compactBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.plinthW * 0.44, 0], [L.plinthW * 0.46, 0.022 * S],
      [L.plinthW * 0.38, 0.048 * S], [L.plinthW * 0.26, L.plinthH + L.footH],
      [0.088 * S, L.plinthH + L.footH + 0.03 * S], [0.056 * S, L.cradleBaseY - 0.06 * S],
      [0.072 * S, L.cradleBaseY], [0, L.cradleBaseY]
    ], 24));
    const compactBase = markNamedPart(makeMesh('arm_tripod_pedestal', compactBaseGeo, matBronze));
    animGroup.add(compactBase);
    compactBaseGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const clawPts = [
        [ca * (L.plinthW * 0.22), L.footH + L.plinthH, sa * (L.plinthW * 0.22)],
        [ca * (L.plinthW * 0.44), L.footH + 0.030 * S, sa * (L.plinthW * 0.44)],
        [ca * (L.plinthW * 0.50), 0.016 * S, sa * (L.plinthW * 0.50)]
      ];
      const clawGeo = makeTaperedTube(clawPts, [0.024 * S, 0.022 * S, 0.018 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
      animGroup.add(makeMesh(`arm_claw_foot_${i + 1}`, clawGeo, matBrass));
      clawGeo.dispose();
    }
  }

  // --- 2. Cradle Collar, Outer Meridian Ring & Horizon Ring ---
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S], [0.078 * S, -0.024 * S], [0.088 * S, 0],
    [0.068 * S, 0.036 * S], [0.054 * S, 0.056 * S], [0, 0.056 * S]
  ], 18));
  const cradleCollar = markNamedPart(makeMesh('arm_cradle_collar', collarGeo, matBrass));
  cradleCollar.position.set(0, L.cradleBaseY, 0);
  animGroup.add(cradleCollar);
  collarGeo.dispose();

  const meridianGeo = makeRingGeo(L.rOuter - 0.030 * S, L.rOuter, 0.026 * S, 0.005 * S, 'x', 40);
  const meridianRing = markNamedPart(makeMesh('arm_outer_meridian', meridianGeo, matBrass));
  meridianRing.position.set(0, L.centerY, 0);
  animGroup.add(meridianRing);
  meridianGeo.dispose();

  const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.088 * S, 0.010 * S, 2, 2.5));
  const clampBlock = makeMesh('arm_meridian_clamp', clampBlockGeo, matBronze);
  clampBlock.position.set(0, L.cradleBaseY + 0.052 * S, 0);
  animGroup.add(clampBlock);
  clampBlockGeo.dispose();

  const horizonGeo = makeRingGeo(L.rHorizonIn, L.rHorizonOut, 0.024 * S, 0.005 * S, 'y', 44);
  const horizonRing = markNamedPart(makeMesh('arm_horizon_ring', horizonGeo, matBronze));
  horizonRing.position.set(0, L.centerY, 0);
  animGroup.add(horizonRing);
  horizonGeo.dispose();

  const hMidR = (L.rHorizonIn + L.rHorizonOut) * 0.5;
  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const stud = makeMesh(`arm_horizon_stud_${i + 1}`, studGeo, i % 3 === 0 ? matSteel : matBrass);
    stud.position.set(Math.cos(a) * hMidR, L.centerY + 0.015 * S, Math.sin(a) * hMidR);
    animGroup.add(stud);
  }

  const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.014 * S, 0.054 * S, 0.004 * S, 1, 2.6));
  const cardDirs = [['n', 0, -1], ['s', 0, 1], ['e', 1, 0], ['w', -1, 0]];
  for (const [tag, dx, dz] of cardDirs) {
    const card = makeMesh(`arm_cardinal_tab_${tag}`, cardGeo, matBrass);
    card.position.set(dx * hMidR, L.centerY + 0.014 * S, dz * hMidR);
    animGroup.add(card);
  }
  cardGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const armPts = [
      [ca * (0.056 * S), L.cradleBaseY + 0.022 * S, sa * (0.056 * S)],
      [ca * (L.rHorizonOut * 0.62), L.cradleBaseY + (L.centerY - L.cradleBaseY) * 0.24, sa * (L.rHorizonOut * 0.62)],
      [ca * (L.rHorizonOut * 0.94), L.cradleBaseY + (L.centerY - L.cradleBaseY) * 0.66, sa * (L.rHorizonOut * 0.94)],
      [ca * hMidR, L.centerY - 0.008 * S, sa * hMidR]
    ];
    const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.015 * S, 0.014 * S, 0.017 * S], 14, 8, {
      profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0]
    });
    animGroup.add(makeMesh(`arm_horizon_arm_${i + 1}`, armGeo, matBrass));
    armGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.016 * S], [0.022 * S, 0.036 * S],
    [0.034 * S, 0.068 * S], [0.018 * S, 0.098 * S], [0.008 * S, 0.145 * S], [0, 0.165 * S]
  ], 16));
  const finial = markNamedPart(makeMesh('arm_top_finial', finialGeo, matBrass));
  finial.position.set(0, L.centerY + L.rOuter - 0.008 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  // --- 3. Rotating Outer Celestial Assembly (ring_1_pivot) ---
  const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const eclipticTiltOffset = makeOffsetGroup(ring1Pivot, 'ecliptic_tilt_offset', { rot: [0, 0, L.axialTilt] });

  const rColure = L.rOuter - 0.042 * S;
  const colureGeo = makeRingGeo(rColure - 0.022 * S, rColure, 0.020 * S, 0.004 * S, 'z', 36);
  eclipticTiltOffset.add(markNamedPart(makeMesh('arm_colure_ring', colureGeo, matBrass)));
  colureGeo.dispose();

  const rEquat = L.rOuter - 0.056 * S;
  const equatGeo = makeRingGeo(rEquat - 0.020 * S, rEquat, 0.018 * S, 0.004 * S, 'y', 36);
  eclipticTiltOffset.add(markNamedPart(makeMesh('arm_equatorial_ring', equatGeo, matSteel)));
  equatGeo.dispose();

  const rEcliptic = L.rOuter - 0.072 * S;
  const eclipticGeo = makeRingGeo(rEcliptic - 0.018 * S, rEcliptic, 0.058 * S, 0.005 * S, 'y', 40);
  const eclipticBand = markNamedPart(makeMesh('arm_ecliptic_zodiac_band', eclipticGeo, matBrass));
  eclipticBand.rotation.x = L.axialTilt;
  eclipticTiltOffset.add(eclipticBand);
  eclipticGeo.dispose();

  const zodiacNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const isSolstice = i % 3 === 0;
    const zNode = makeMesh(`arm_zodiac_node_${i + 1}`, isSolstice ? zodiacNodeGeo : studGeo, isSolstice ? matCore : matSteel, !isSolstice);
    zNode.position.set(Math.cos(a) * (rEcliptic + 0.004 * S), 0, Math.sin(a) * (rEcliptic + 0.004 * S));
    eclipticBand.add(zNode);
  }
  zodiacNodeGeo.dispose();

  // Polar axis trunnion pins bridging outer meridian to tilted colure
  const pSin = Math.sin(L.axialTilt);
  const pCos = Math.cos(L.axialTilt);
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `arm_polar_trunnion_${sgn > 0 ? 'n' : 's'}`,
      [-sgn * pSin * (rColure - 0.015 * S), sgn * pCos * (rColure - 0.015 * S), 0],
      [-sgn * pSin * (L.rOuter + 0.004 * S), sgn * pCos * (L.rOuter + 0.004 * S), 0],
      0.011 * S, matSteel, { embed: 0.008 * S, parent: ring1Pivot }
    );
  }

  // Polar axis arrow piercing through the celestial center
  const arrowLen = L.rOuter * 1.24;
  makeStrutBetween('arm_polar_shaft', [0, -arrowLen, 0], [0, arrowLen, 0], 0.009 * S, matSteel, {
    embed: 0.0, parent: eclipticTiltOffset
  });

  const spearGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.042 * S], [0, 0.105 * S]
  ], 8));
  const spearHead = markNamedPart(makeMesh('arm_polar_spearhead', spearGeo, matBrass));
  spearHead.position.set(0, arrowLen - 0.012 * S, 0);
  eclipticTiltOffset.add(spearHead);
  spearGeo.dispose();

  const fletchPts = [
    [-0.036 * S, -0.085 * S], [0, -0.055 * S], [0.036 * S, -0.085 * S],
    [0.024 * S, 0.018 * S], [0, 0.035 * S], [-0.024 * S, 0.018 * S]
  ];
  const fletchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fletchPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const fletch1 = makeMesh('arm_polar_fletch_1', fletchGeo, matBrass);
  fletch1.position.set(0, -arrowLen + 0.025 * S, 0);
  const fletch2 = makeMesh('arm_polar_fletch_2', fletchGeo, matBrass);
  fletch2.position.set(0, -arrowLen + 0.025 * S, 0);
  fletch2.rotation.y = Math.PI * 0.5;
  eclipticTiltOffset.add(fletch1, fletch2);
  fletchGeo.dispose();

  // --- 4. Inner Rotating Gimbal Rings (ring_2_pivot, driven by ringCount) ---
  const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', eclipticTiltOffset, [0, 0, 0], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const innerCount = Math.max(1, L.ringCount - 1);
  const innerRingStep = 0.034 * S;
  const rInnerStart = Math.max(L.rCore + 0.075 * S + (innerCount - 1) * innerRingStep, rEcliptic - 0.036 * S);

  for (let idx = 0; idx < innerCount; idx++) {
    const rRing = Math.max(L.rCore + 0.045 * S, rInnerStart - idx * innerRingStep);
    const axisChoice = idx % 2 === 0 ? 'x' : 'z';
    const rGeo = makeRingGeo(rRing - 0.015 * S, rRing, 0.015 * S, 0.003 * S, axisChoice, 32);
    const rMat = idx % 2 === 0 ? matBronze : matBrass;
    const innerRing = makeMesh(`arm_inner_ring_${idx + 1}`, rGeo, rMat);
    if (idx === 1) innerRing.rotation.y = Math.PI * 0.25;
    if (idx === 2) innerRing.rotation.z = Math.PI * 0.32;
    if (idx === 3) innerRing.rotation.y = -Math.PI * 0.30;
    ring2Pivot.add(innerRing);
    rGeo.dispose();

    if (idx === 0 && L.ringCount >= 4) {
      const moonGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
      const moonOrb = makeMesh('arm_lunar_node', moonGeo, matSteel);
      moonOrb.position.set(0, rRing - 0.008 * S, 0);
      innerRing.add(moonOrb);
      moonGeo.dispose();
    }
    if (idx === 1 && L.ringCount >= 5) {
      const planetGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
      const planetOrb = makeMesh('arm_planetary_node', planetGeo, matBrass);
      planetOrb.position.set(rRing - 0.008 * S, 0, 0);
      innerRing.add(planetOrb);
      planetGeo.dispose();
    }
  }
  studGeo.dispose();

  // --- 5. Central Celestial Core (core_pivot) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', eclipticTiltOffset, [0, 0, 0], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreGlobeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
  corePivot.add(markNamedPart(makeMesh('arm_core_globe', coreGlobeGeo, matCore, false)));
  coreGlobeGeo.dispose();

  const coreBeltGeo = makeRingGeo(L.rCore * 1.06, L.rCore * 1.24, 0.014 * S, 0.003 * S, 'y', 24);
  corePivot.add(makeMesh('arm_core_equator_belt', coreBeltGeo, matBrass));
  coreBeltGeo.dispose();

  const rayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.004 * S, 0.028 * S], [0, 0.036 * S]
  ], 6));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const ray = makeMesh(`arm_core_sunray_${i + 1}`, rayGeo, matBrass);
    ray.position.set(Math.cos(a) * L.rCore * 1.18, 0, Math.sin(a) * L.rCore * 1.18);
    ray.rotation.z = -Math.PI * 0.5;
    ray.rotation.y = -a;
    corePivot.add(ray);
  }
  rayGeo.dispose();

  // --- 6. Socket & Collider ---
  addSocket('label_anchor', animGroup, [0, L.centerY + L.rOuter + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_armillary_sphere',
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