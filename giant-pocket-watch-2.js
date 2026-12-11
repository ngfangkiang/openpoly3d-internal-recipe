// Asset: giant_pocket_watch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Standing oversized mechanical hunter-case pocket watch on a sculpted cradle plinth
// Rig: hinge_mechanism (door_l_pivot hunter lid + articulated hands & winding crown)

export const meta = {
  id: 'giant_pocket_watch',
  name: 'Giant Pocket Watch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'timepiece_display', 'customizable_colorway'],
  sceneTags: ['pocket_watch', 'clock', 'retro', 'brass', 'horology', 'giant_prop', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed clock face for arcane time VFX or glowing pickups',
    top_stack: 'Apex of the giant bow ring for hanging lanterns, ribbons, or status icons',
    slot_1: 'Front-left plinth deck for placing a winding key, monocle, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'midnight_silver', 'antique_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    watchRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.74,
      step: 0.04
    },
    hasFobChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Chronometer',
      values: { colorway: 'royal_brass', accentColor: '', watchRadius: 0.62, hasFobChain: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Silver Pocketpiece',
      values: { colorway: 'midnight_silver', accentColor: '', watchRadius: 0.50, hasFobChain: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Copper Monument',
      values: { colorway: 'antique_copper', accentColor: '', watchRadius: 0.74, hasFobChain: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Midnight Watch',
      values: { colorway: 'midnight_silver', accentColor: '#00E5FF', watchRadius: 0.62, hasFobChain: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Open Desk Watch',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', watchRadius: 0.68, hasFobChain: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_brass_winding_key',
    'antique_hourglass_pillar',
    'clockwork_gear_pedestal',
    'vintage_magnifying_lens'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'midnight_silver', 'antique_copper'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const watchRadius = clamp(options.watchRadius, 0.50, 0.74, 0.62);
  const hasFobChain = options.hasFobChain !== undefined ? Boolean(options.hasFobChain) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, watchRadius, hasFobChain, openAmount, nightMode, scale: scaleVal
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
    royal_brass:     { metal: '#D4A24C', trim: '#8B6224', steel: '#2C3A4E', wood: '#6E4226', enamel: '#FFF6E5', gem: '#FF3B6B' },
    midnight_silver: { metal: '#B8C4D0', trim: '#525E6E', steel: '#232B38', wood: '#3F3530', enamel: '#EEF3FA', gem: '#00E5FF' },
    antique_copper:  { metal: '#C4754B', trim: '#6B3E26', steel: '#2E343B', wood: '#5A3520', enamel: '#FAF0DC', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rCase = watchRadius * S;
  const caseDepth = 0.28 * S;
  const plinthH = 0.18 * S;
  const plinthW = rCase * 1.56;
  const plinthD = caseDepth * 1.90;
  const caseCenterY = plinthH + rCase * 0.90;
  const rDial = rCase * 0.835;
  const dialZ = caseDepth * 0.295;
  const bezelFrontZ = caseDepth * 0.50;
  const hingeX = -(rCase + 0.018 * S);
  const hingeZ = bezelFrontZ + 0.008 * S;
  const lidCenterX = -hingeX;
  const rBackMedallion = rCase * 0.56;
  const pendantTopY = caseCenterY + rCase + 0.14 * S;
  const crownY = pendantTopY + 0.055 * S;
  const rCrown = 0.088 * S;
  const rBow = 0.19 * S;
  const bowCenterY = pendantTopY + 0.095 * S;
  const bowTopY = bowCenterY + rBow + 0.028 * S;

  const L = strictLayout({
    S, rCase, caseDepth, plinthH, plinthW, plinthD, caseCenterY,
    rDial, dialZ, bezelFrontZ, hingeX, hingeZ, lidCenterX,
    rBackMedallion, pendantTopY, crownY, rCrown, rBow, bowCenterY, bowTopY,
    hasFobChain
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matCase = makeMat('mat_watch_case', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matTrim = makeMat('mat_watch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_watch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_watch_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matEnamel = makeMat('mat_watch_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_watch_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matGem = makeMat('mat_watch_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.metal);
    if (matByName.mat_watch_trim) matByName.mat_watch_trim.color.set(p.trim);
    if (matByName.mat_watch_steel) matByName.mat_watch_steel.color.set(p.steel);
    if (matByName.mat_watch_wood) matByName.mat_watch_wood.color.set(p.wood);
    if (matByName.mat_watch_enamel) matByName.mat_watch_enamel.color.set(p.enamel);
    if (matByName.mat_watch_gem) {
      matByName.mat_watch_gem.color.set(gHex);
      setDayEmissive(matByName.mat_watch_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_watch_gem, gHex, 1.35);
    }
  });

  // 1. Stepped Cradle Plinth & Feet (y = 0)
  const footH = 0.036 * S;
  const lowerTierH = L.plinthH * 0.46;
  const upperTierH = L.plinthH * 0.42;

  const lowerPlinthGeo = makeRoundedBox(L.plinthW, lowerTierH, L.plinthD, 0.020 * S, 2, smoothVal, 0.95);
  const lowerPlinth = markNamedPart(makeMesh('plinth_base', lowerPlinthGeo, matWood));
  lowerPlinth.position.set(0, footH + lowerTierH * 0.5, 0);
  animGroup.add(lowerPlinth);
  lowerPlinthGeo.dispose();

  const upperPlinthGeo = makeRoundedBox(L.plinthW * 0.84, upperTierH, L.plinthD * 0.78, 0.016 * S, 2, smoothVal, 0.94);
  const upperPlinth = markNamedPart(makeMesh('plinth_upper', upperPlinthGeo, matWood));
  upperPlinth.position.set(0, footH + lowerTierH + upperTierH * 0.5 - 0.008 * S, 0);
  animGroup.add(upperPlinth);
  upperPlinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, footH + 0.012 * S, 0.11 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), (footH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Twin curved brass cradle arms hugging lower watch case
  for (const sx of [-1, 1]) {
    const armPts = [
      [sx * L.rCase * 0.24, footH + lowerTierH + upperTierH * 0.55, 0],
      [sx * L.rCase * 0.44, L.caseCenterY - L.rCase * 0.88, 0],
      [sx * L.rCase * 0.68, L.caseCenterY - L.rCase * 0.72, 0],
      [sx * L.rCase * 0.84, L.caseCenterY - L.rCase * 0.52, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.048 * S, 0.042 * S, 0.036 * S, 0.026 * S], lodSeg(12, 8), lodSeg(10, 6), {
      profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1]
    });
    const armMesh = markNamedPart(makeMesh(`cradle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matCase));
    animGroup.add(armMesh);
    armGeo.dispose();
  }

  // Front brass engraved nameplate on lower plinth
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCase * 0.72, lowerTierH * 0.66, 0.024 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matCase));
  plaqueMesh.position.set(0, footH + lowerTierH * 0.52, L.plinthD * 0.5 + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONOS · 1889', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [L.rCase * 0.62, lowerTierH * 0.52], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Main Watch Case Drum (Watertight Recessed Lathe)
  const caseSeg = lodSeg(36, 20);
  const caseProfile = [
    [0, -0.52 * L.caseDepth],
    [0.38 * L.rCase, -0.50 * L.caseDepth],
    [0.76 * L.rCase, -0.44 * L.caseDepth],
    [0.95 * L.rCase, -0.32 * L.caseDepth],
    [1.02 * L.rCase, -0.14 * L.caseDepth],
    [1.035 * L.rCase, 0],
    [1.02 * L.rCase, 0.16 * L.caseDepth],
    [0.98 * L.rCase, 0.38 * L.caseDepth],
    [0.94 * L.rCase, 0.50 * L.caseDepth],
    [0.85 * L.rCase, 0.50 * L.caseDepth],
    [0.835 * L.rCase, 0.28 * L.caseDepth],
    [0, 0.28 * L.caseDepth]
  ];
  const caseGeo = makeLatheProfile(caseProfile, caseSeg, null, 28);
  const caseMesh = markNamedPart(makeMesh('watch_case_body', caseGeo, matCase));
  caseMesh.rotation.x = Math.PI * 0.5;
  caseMesh.position.set(0, L.caseCenterY, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Outer coin-edge trim band + 12 chunky perimeter bezel studs
  const beltRingGeo = new THREE.TorusGeometry(L.rCase * 1.03, 0.018 * S, lodSeg(8, 6), caseSeg);
  const beltRing = makeMesh('watch_case_belt_ring', beltRingGeo, matTrim);
  beltRing.position.set(0, L.caseCenterY, 0);
  animGroup.add(beltRing);
  beltRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const stud = makeMesh(`bezel_stud_${i + 1}`, studGeo, matTrim);
    stud.position.set(
      Math.cos(ang) * L.rCase * 0.905,
      L.caseCenterY + Math.sin(ang) * L.rCase * 0.905,
      L.bezelFrontZ + 0.002 * S
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Right-side spring latch catch
  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const latchCatch = makeMesh('watch_case_latch_catch', latchCatchGeo, matTrim);
  latchCatch.position.set(L.rCase + 0.012 * S, L.caseCenterY, L.bezelFrontZ - 0.018 * S);
  animGroup.add(latchCatch);
  latchCatchGeo.dispose();

  // 3. Back-3/4 Polish: Sculpted Guilloche Ring, Back Medallion Decal & Wind Keyhole
  const backRingGeo = new THREE.TorusGeometry(L.rBackMedallion * 1.04, 0.018 * S, lodSeg(8, 6), lodSeg(28, 16));
  const backRing = makeMesh('watch_back_ring', backRingGeo, matTrim);
  backRing.position.set(0, L.caseCenterY, -L.caseDepth * 0.49);
  animGroup.add(backRing);
  backRingGeo.dispose();

  const backDiscGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rBackMedallion, -0.014 * S],
    [L.rBackMedallion, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(28, 16), null, 35);
  const backMedallion = markNamedPart(makeMesh('watch_back_medallion', backDiscGeo, matCase));
  backMedallion.rotation.x = Math.PI * 0.5;
  backMedallion.position.set(0, L.caseCenterY, -L.caseDepth * 0.515);
  animGroup.add(backMedallion);
  backDiscGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_watch_back_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#5E421B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.24, cy + Math.sin(a) * rad * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 512, clipCircle: true, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('watch_back_crest', backMedallion, matBackDecal, [L.rBackMedallion * 1.76, L.rBackMedallion * 1.76], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back keyhole escutcheon
  const keyholeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.044 * S], [0.036 * S, 0.044 * S], [0.026 * S, -0.052 * S], [-0.026 * S, -0.052 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const keyhole = makeMesh('watch_back_keyhole', keyholeGeo, matSteel);
  keyhole.position.set(0, L.caseCenterY - L.rCase * 0.72, -L.caseDepth * 0.44);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  // 4. Recessed Dial Disc, 512px Roman Numeral Decal, Gears, Hands & Crystal
  const dialDiscGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rDial, -0.008 * S],
    [L.rDial, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(32, 18), null, 35);
  const dialMesh = markNamedPart(makeMesh('watch_dial_disc', dialDiscGeo, matEnamel));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0, L.caseCenterY, L.dialZ);
  animGroup.add(dialMesh);
  dialDiscGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer railway minute track
    ctx2d.strokeStyle = '#2A2218';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * (isHour ? 0.84 : 0.87), cy + Math.sin(a) * rad * (isHour ? 0.84 : 0.87));
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.94, cy + Math.sin(a) * rad * 0.94);
      ctx2d.stroke();
    }

    // Roman numerals
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#1E1A16';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const nx = cx + Math.cos(a) * rad * 0.72;
      const ny = cy + Math.sin(a) * rad * 0.72;
      ctx2d.fillText(numerals[i], nx, ny, 56);
    }

    // Inner filigree ring & sub-seconds dial
    ctx2d.strokeStyle = '#C9963B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.54, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3A3228';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + rad * 0.30, rad * 0.16, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#4A3A28';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('CHRONOS', cx, cy - rad * 0.24, 150);
  }, { size: 512, clipCircle: true, roughness: 0.38, metalness: 0.08 });
  mountSurfaceDecal('watch_dial_face', dialMesh, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4 cardinal glowing gem markers (day/night focal affordance <= 10% accent)
  const cardinalGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const gemMarker = makeMesh(`dial_cardinal_gem_${i + 1}`, cardinalGemGeo, matGem, false);
    gemMarker.position.set(
      Math.cos(a) * L.rDial * 0.80,
      L.caseCenterY + Math.sin(a) * L.rDial * 0.80,
      L.dialZ + 0.016 * S
    );
    gemMarker.scale.set(1.0, 1.0, 0.55);
    animGroup.add(gemMarker);
  }
  cardinalGemGeo.dispose();

  // Exposed mechanical brass gears recessed in the lower dial
  const gearSpecs = [
    { name: 'dial_gear_main', teeth: 14, rOut: L.rDial * 0.20, rIn: L.rDial * 0.15, x: -L.rDial * 0.16, y: -L.rDial * 0.12, z: L.dialZ + 0.015 * S },
    { name: 'dial_gear_escape', teeth: 10, rOut: L.rDial * 0.14, rIn: L.rDial * 0.10, x: L.rDial * 0.14, y: -L.rDial * 0.18, z: L.dialZ + 0.017 * S }
  ];
  for (const gs of gearSpecs) {
    const gPts = makeCogPoints(gs.teeth, gs.rOut, gs.rIn, 0.48);
    const gGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
    const gMesh = makeMesh(gs.name, gGeo, matCase);
    gMesh.position.set(gs.x, L.caseCenterY + gs.y, gs.z);
    animGroup.add(gMesh);
    gGeo.dispose();
  }

  // Articulated Hour Hand Pivot (10:10 hero pose in offset group)
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.caseCenterY, L.dialZ + 0.028 * S], {
    role: 'clock_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 0.52] });
  const hourHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.06 * S], [0.018 * S, -0.06 * S],
    [0.016 * S, L.rDial * 0.34], [0.036 * S, L.rDial * 0.42],
    [0, L.rDial * 0.54],
    [-0.036 * S, L.rDial * 0.42], [-0.016 * S, L.rDial * 0.34]
  ], 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const hourHand = makeMesh('watch_hour_hand', hourHandGeo, matSteel);
  hourOffset.add(hourHand);
  hourHandGeo.dispose();

  // Articulated Minute Hand Pivot
  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.caseCenterY, L.dialZ + 0.042 * S], {
    role: 'clock_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.5, spinAxis: 'z' }
  }));
  const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -0.58] });
  const minuteHandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.013 * S, -0.08 * S], [0.013 * S, -0.08 * S],
    [0.011 * S, L.rDial * 0.58], [0.024 * S, L.rDial * 0.66],
    [0, L.rDial * 0.78],
    [-0.024 * S, L.rDial * 0.66], [-0.011 * S, L.rDial * 0.58]
  ], 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const minuteHand = makeMesh('watch_minute_hand', minuteHandGeo, matSteel);
  minuteOffset.add(minuteHand);
  minuteHandGeo.dispose();

  // Central brass arbor cap + glowing center jewel
  const arborGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.040 * S, 0.016 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(16, 10), null, 30);
  const arborMesh = makeMesh('watch_center_arbor', arborGeo, matCase);
  arborMesh.rotation.x = Math.PI * 0.5;
  arborMesh.position.set(0, L.caseCenterY, L.dialZ + 0.046 * S);
  animGroup.add(arborMesh);
  arborGeo.dispose();

  const centerGem = makeMesh('watch_center_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGem, false);
  centerGem.position.set(0, L.caseCenterY, L.dialZ + 0.072 * S);
  animGroup.add(centerGem);

  // Domed Crystal Glass Cover (Seated Inside Bezel, Clear of Hands)
  const crystalGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rDial * 0.45, 0.019 * S],
    [L.rDial * 0.85, 0.009 * S],
    [L.rDial * 1.00, 0],
    [L.rDial * 1.00, -0.005 * S],
    [L.rDial * 0.85, 0.004 * S],
    [L.rDial * 0.45, 0.014 * S],
    [0, 0.017 * S]
  ], lodSeg(28, 16), null, 60);
  const crystalMesh = markNamedPart(makeMesh('watch_crystal_glass', crystalGeo, matGlass, false));
  crystalMesh.rotation.x = Math.PI * 0.5;
  crystalMesh.position.set(0, L.caseCenterY, L.bezelFrontZ - 0.018 * S);
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  // 5. Top Pendant Neck, Articulated Winding Crown & Giant Bow Ring
  const pendantGeo = makeLatheProfile([
    [0, -0.04 * S],
    [0.095 * S, -0.04 * S],
    [0.078 * S, 0.02 * S],
    [0.062 * S, 0.07 * S],
    [0.074 * S, 0.12 * S],
    [0.060 * S, 0.15 * S],
    [0, 0.15 * S]
  ], lodSeg(20, 12), null, 30);
  const pendantMesh = markNamedPart(makeMesh('watch_pendant_neck', pendantGeo, matCase));
  pendantMesh.position.set(0, L.caseCenterY + L.rCase - 0.01 * S, 0);
  animGroup.add(pendantMesh);
  pendantGeo.dispose();

  const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [0, L.crownY, 0], {
    role: 'winding_crown',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const crownGeo = makeLatheProfile([
    [0, -0.042 * S],
    [L.rCrown * 0.72, -0.042 * S],
    [L.rCrown * 1.02, -0.014 * S],
    [L.rCrown * 1.04, 0.016 * S],
    [L.rCrown * 0.86, 0.044 * S],
    [0.042 * S, 0.056 * S],
    [0, 0.056 * S]
  ], lodSeg(20, 12), null, 28);
  const crownMesh = makeMesh('watch_winding_crown', crownGeo, matCase);
  crownPivot.add(crownMesh);
  crownGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, 0.064 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rib = makeMesh(`crown_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(a) * L.rCrown * 0.98, 0.002 * S, Math.sin(a) * L.rCrown * 0.98);
    rib.rotation.y = -a;
    crownPivot.add(rib);
  }
  ribGeo.dispose();

  const crownCabochon = makeMesh('crown_top_gem', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matGem, false);
  crownCabochon.position.set(0, 0.068 * S, 0);
  crownCabochon.scale.set(1.0, 0.65, 1.0);
  crownPivot.add(crownCabochon);

  // Giant Bow Ring anchored into twin pendant side bosses
  const bowGeo = new THREE.TorusGeometry(L.rBow, 0.026 * S, lodSeg(10, 6), lodSeg(28, 16));
  const bowMesh = markNamedPart(makeMesh('watch_bow_ring', bowGeo, matCase));
  bowMesh.position.set(0, L.bowCenterY, 0);
  bowMesh.scale.set(1.06, 0.96, 1.0);
  animGroup.add(bowMesh);
  bowGeo.dispose();

  const bossGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.048 * S, 0.010 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`pendant_bow_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
    boss.position.set(sx * 0.068 * S, L.pendantTopY - 0.032 * S, 0);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // 6. Articulated Hunter-Case Front Lid (door_l_pivot — Mandatory hinge_mechanism)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.095 * S], [0.028 * S, -0.095 * S], [0.028 * S, 0.095 * S], [0, 0.095 * S]
  ], lodSeg(14, 8), null, 30);
  const hingeBarrel = markNamedPart(makeMesh('watch_hinge_barrel', hingeBarrelGeo, matTrim));
  hingeBarrel.position.set(L.hingeX, L.caseCenterY, L.hingeZ);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.caseCenterY, L.hingeZ], {
    role: 'hunter_lid',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-125, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(doorLPivot, 'lid_open_offset', { rot: [0, -openAmount * 1.92, 0] });

  // Watertight hollow domed hunter cover (normals verified: inner cavity + outer dome)
  const lidDomeProfile = [
    [0, 0.084 * S],
    [0.32 * L.rCase, 0.078 * S],
    [0.66 * L.rCase, 0.054 * S],
    [0.88 * L.rCase, 0.014 * S],
    [0.90 * L.rCase, 0],
    [0.97 * L.rCase, 0],
    [0.97 * L.rCase, 0.020 * S],
    [0.88 * L.rCase, 0.048 * S],
    [0.64 * L.rCase, 0.084 * S],
    [0.30 * L.rCase, 0.104 * S],
    [0, 0.110 * S]
  ];
  const lidShellGeo = makeLatheProfile(lidDomeProfile, caseSeg, null, 30);
  const lidShell = markNamedPart(makeMesh('hunter_lid_shell', lidShellGeo, matCase));
  lidShell.rotation.x = Math.PI * 0.5;
  lidShell.position.set(L.lidCenterX, 0, 0);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Outer sunburst decorative ring & central crest shield on hunter lid
  const lidFrontRingGeo = new THREE.TorusGeometry(L.rCase * 0.62, 0.016 * S, lodSeg(8, 6), lodSeg(24, 14));
  const lidFrontRing = makeMesh('hunter_lid_outer_ring', lidFrontRingGeo, matTrim);
  lidFrontRing.position.set(L.lidCenterX, 0, 0.082 * S);
  lidOffset.add(lidFrontRing);
  lidFrontRingGeo.dispose();

  const lidCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.12 * S, 0.13 * S], [0.12 * S, 0.13 * S],
    [0.14 * S, -0.02 * S], [0, -0.16 * S], [-0.14 * S, -0.02 * S]
  ], 0.020 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1 }));
  const lidCrest = makeMesh('hunter_lid_crest', lidCrestGeo, matTrim);
  lidCrest.position.set(L.lidCenterX, 0, 0.104 * S);
  lidOffset.add(lidCrest);
  lidCrestGeo.dispose();

  const lidCrestGem = makeMesh('hunter_lid_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGem, false);
  lidCrestGem.position.set(L.lidCenterX, 0, 0.124 * S);
  lidCrestGem.scale.set(1.0, 1.25, 0.6);
  lidOffset.add(lidCrestGem);

  // Inner enamel lining disc visible when hunter lid swings open
  const lidLiningGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rCase * 0.72, -0.006 * S], [L.rCase * 0.72, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(24, 14), null, 35);
  const lidLining = makeMesh('hunter_lid_inner_lining', lidLiningGeo, matEnamel);
  lidLining.rotation.x = Math.PI * 0.5;
  lidLining.position.set(L.lidCenterX, 0, 0.032 * S);
  lidOffset.add(lidLining);
  lidLiningGeo.dispose();

  // Lid lip tab engaging the right-side latch
  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const lidTab = makeMesh('hunter_lid_latch_tab', lidTabGeo, matTrim);
  lidTab.position.set(L.lidCenterX + L.rCase * 0.96, 0, 0.008 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 7. Asymmetric Focal Accent: Draped Brass Fob Chain & Compass Charm (Structure Knob)
  if (L.hasFobChain) {
    const chainPts = [
      [L.rBow * 0.92, L.bowCenterY + 0.02 * S, 0.01 * S],
      [L.rCase * 0.88, L.caseCenterY + L.rCase * 0.68, 0.04 * S],
      [L.rCase * 1.12, L.caseCenterY + L.rCase * 0.14, 0.06 * S],
      [L.rCase * 1.06, L.caseCenterY - L.rCase * 0.42, 0.08 * S],
      [L.plinthW * 0.44, footH + lowerTierH + 0.032 * S, L.plinthD * 0.28]
    ];
    const curve = new THREE.CatmullRomCurve3(chainPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const linkCount = 18;
    const linkGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 6, 12);
    for (let i = 0; i <= linkCount; i++) {
      const t = i / linkCount;
      const pt = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const link = makeMesh(`fob_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matCase : matTrim);
      link.position.copy(pt);
      link.lookAt(pt.clone().add(tan));
      if (i % 2 === 1) link.rotateZ(Math.PI * 0.5);
      animGroup.add(link);
    }
    linkGeo.dispose();

    // T-bar toggle & glowing compass fob charm resting on right plinth deck
    const charmY = footH + lowerTierH + 0.022 * S;
    const charmX = L.plinthW * 0.42;
    const charmZ = L.plinthD * 0.34;
    const tBarGeo = makeLatheProfile([
      [0, -0.075 * S], [0.016 * S, -0.075 * S], [0.018 * S, 0], [0.016 * S, 0.075 * S], [0, 0.075 * S]
    ], 10, null, 30);
    const tBar = markNamedPart(makeMesh('fob_tbar_toggle', tBarGeo, matCase));
    tBar.rotation.z = Math.PI * 0.5;
    tBar.rotation.y = 0.38;
    tBar.position.set(charmX, charmY, charmZ);
    animGroup.add(tBar);
    tBarGeo.dispose();

    const charmGem = makeMesh('fob_charm_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matGem, false);
    charmGem.position.set(charmX - 0.03 * S, charmY + 0.016 * S, charmZ + 0.055 * S);
    charmGem.scale.set(1.0, 0.65, 1.0);
    animGroup.add(charmGem);
  }

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.caseCenterY, L.dialZ + 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bowTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.34, footH + lowerTierH + 0.008 * S, L.plinthD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerPlinth, upperPlinth, caseMesh, bowMesh], {
    name: 'col_watch_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidShell, {
    name: 'col_watch_lid',
    type: 'box',
    parentNode: lidOffset,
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