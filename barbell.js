// Asset: barbell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Olympic 20kg competition barbell with spinning sleeves, bumper plates, quick-lock collars, and optional floor cradle.

export const meta = {
  id: 'barbell',
  name: 'Olympic Gym Barbell',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'rotary_sleeves', 'customizable_colorway'],
  sceneTags: ['barbell', 'gym', 'fitness', 'weights', 'olympic', 'strength', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left hand knurled grip zone on the barbell shaft',
    grip_r: 'Right hand knurled grip zone on the barbell shaft',
    top_stack: 'Center shaft balance point for chalk bag, towel, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'competition_red',
      options: ['competition_red', 'stealth_carbon', 'gold_edition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barLength: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.80,
      max: 2.30,
      step: 0.10
    },
    platePairs: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasFloorCradle: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Competition Red Barbell',
      values: { colorway: 'competition_red', accentColor: '', barLength: 2.20, platePairs: 2, hasFloorCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Trainer',
      values: { colorway: 'stealth_carbon', accentColor: '', barLength: 1.80, platePairs: 1, hasFloorCradle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Gold Competition Stack',
      values: { colorway: 'gold_edition', accentColor: '', barLength: 2.30, platePairs: 3, hasFloorCradle: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Gym Night Rack',
      values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', barLength: 2.20, platePairs: 2, hasFloorCradle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Free-Floor Heavy PR Set',
      values: { colorway: 'gold_edition', accentColor: '#FF9E2C', barLength: 2.00, platePairs: 3, hasFloorCradle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'hex_rubber_dumbbell_rack',
    'competition_kettlebell_set',
    'power_squat_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox,
    makeLatheProfile, makeRecessedPanel, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['competition_red', 'stealth_carbon', 'gold_edition'], 'competition_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barLength = clamp(options.barLength, 1.80, 2.30, 2.20);
  const platePairs = clampInt(options.platePairs, 1, 3, 2);
  const hasFloorCradle = options.hasFloorCradle !== undefined ? Boolean(options.hasFloorCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, barLength, platePairs, hasFloorCradle, nightMode, scale: S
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
    competition_red: {
      rubber: '#262A30',
      plateA: '#C93B4B',
      plateB: '#2F6FD6',
      plateC: '#3B8C5A',
      chrome: '#C4CFD9',
      knurl: '#3A414A',
      brass: '#D4A24C',
      steel: '#2E343E',
      glow: '#FF5E3A'
    },
    stealth_carbon: {
      rubber: '#1F2329',
      plateA: '#3A424E',
      plateB: '#4B5563',
      plateC: '#2D343E',
      chrome: '#9AA6B4',
      knurl: '#262B32',
      brass: '#8E99A8',
      steel: '#22262E',
      glow: '#00E5FF'
    },
    gold_edition: {
      rubber: '#23262C',
      plateA: '#D4A24C',
      plateB: '#C93B4B',
      plateC: '#2E343E',
      chrome: '#E2C37A',
      knurl: '#32363E',
      brass: '#E6B84C',
      steel: '#2A2D34',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.competition_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfBar = barLength * 0.5 * S;
  const sleeveLen = clamp(barLength * 0.188, 0.33, 0.43, 0.415) * S;
  const shoulderLen = 0.032 * S;
  const shaftHalfL = halfBar - sleeveLen - shoulderLen;
  const rShaft = 0.0155 * S;
  const rSleeve = 0.0255 * S;
  const rShoulder = 0.039 * S;
  const rPlate0 = 0.225 * S;
  const rPlate1 = 0.208 * S;
  const rPlate2 = 0.190 * S;
  const matH = hasFloorCradle ? 0.022 * S : 0;
  const barCenterY = matH + rPlate0;
  const collarW = 0.048 * S;
  const rCollarOuter = 0.044 * S;

  const L = strictLayout({
    S, halfBar, sleeveLen, shoulderLen, shaftHalfL,
    rShaft, rSleeve, rShoulder, rPlate0, rPlate1, rPlate2,
    matH, barCenterY, collarW, rCollarOuter,
    platePairs, hasFloorCradle: hasFloorCradle ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matRubber = makeMat('mat_barbell_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matMatBase = makeMat('mat_cradle_rubber', 'secondary_trim', {
    color: '#20242A', roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matPlateA = makeMat('mat_plate_accent_a', 'cloth_accent', {
    color: pal.plateA, roughness: 0.46, metalness: 0.04,
    microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matPlateB = makeMat('mat_plate_accent_b', 'secondary_trim', {
    color: pal.plateB, roughness: 0.46, metalness: 0.04,
    microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matPlateC = makeMat('mat_plate_accent_c', 'secondary_trim', {
    color: pal.plateC, roughness: 0.46, metalness: 0.04,
    microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matChrome = makeMat('mat_barbell_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', aoAxis: 'uniform'
  });
  const matKnurl = makeMat('mat_barbell_knurl', 'metal_hardware', {
    color: pal.knurl, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82,
    microKind: 'knurled_grip', aoAxis: 'uniform'
  });
  const matBrass = makeMat('mat_barbell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', aoAxis: 'uniform'
  });
  const matSteel = makeMat('mat_barbell_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matGlow = makeMat('mat_barbell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.competition_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barbell_rubber) matByName.mat_barbell_rubber.color.set(p.rubber);
    if (matByName.mat_plate_accent_a) matByName.mat_plate_accent_a.color.set(p.plateA);
    if (matByName.mat_plate_accent_b) matByName.mat_plate_accent_b.color.set(p.plateB);
    if (matByName.mat_plate_accent_c) matByName.mat_plate_accent_c.color.set(p.plateC);
    if (matByName.mat_barbell_chrome) matByName.mat_barbell_chrome.color.set(p.chrome);
    if (matByName.mat_barbell_knurl) matByName.mat_barbell_knurl.color.set(p.knurl);
    if (matByName.mat_barbell_brass) matByName.mat_barbell_brass.color.set(p.brass);
    if (matByName.mat_barbell_steel) matByName.mat_barbell_steel.color.set(p.steel);
    if (matByName.mat_barbell_glow) {
      matByName.mat_barbell_glow.color.set(g);
      setDayEmissive(matByName.mat_barbell_glow, g, 0.16);
      setNightEmissive(matByName.mat_barbell_glow, g, 1.35);
    }
  });

  const radialSeg = lodSeg(18, 12);
  const plateSeg = lodSeg(28, 16);

  // Center Olympic shaft
  const shaftGeo = makeLatheProfile([
    [0, -L.shaftHalfL],
    [L.rShaft, -L.shaftHalfL],
    [L.rShaft, L.shaftHalfL],
    [0, L.shaftHalfL]
  ], radialSeg);
  const shaftMesh = markNamedPart(makeMesh('barbell_shaft_core', shaftGeo, matChrome));
  shaftMesh.rotation.z = -Math.PI * 0.5;
  shaftMesh.position.set(0, L.barCenterY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Center knurl band
  const centerKnurlGeo = makeLatheProfile([
    [0, -0.062 * S],
    [L.rShaft + 0.0014 * S, -0.060 * S],
    [L.rShaft + 0.0014 * S, 0.060 * S],
    [0, 0.062 * S]
  ], radialSeg);
  const centerKnurl = markNamedPart(makeMesh('barbell_knurl_center', centerKnurlGeo, matKnurl));
  centerKnurl.rotation.z = -Math.PI * 0.5;
  centerKnurl.position.set(0, L.barCenterY, 0);
  animGroup.add(centerKnurl);
  centerKnurlGeo.dispose();

  // Knurled grip zones, IPF/IWF dual grip rings, bronze bushings & shoulders
  const knurlStart = 0.175 * S;
  const knurlEnd = Math.max(knurlStart + 0.16 * S, L.shaftHalfL - 0.055 * S);
  const knurlLen = knurlEnd - knurlStart;
  const knurlGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft + 0.0015 * S, 0.003 * S],
    [L.rShaft + 0.0015 * S, knurlLen - 0.003 * S],
    [0, knurlLen]
  ], radialSeg);
  const ringGeo = makeLatheProfile([
    [0, -0.0035 * S],
    [L.rShaft + 0.0024 * S, -0.0025 * S],
    [L.rShaft + 0.0024 * S, 0.0025 * S],
    [0, 0.0035 * S]
  ], radialSeg);
  const bushingGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft + 0.006 * S, 0.002 * S],
    [L.rShaft + 0.006 * S, 0.014 * S],
    [0, 0.016 * S]
  ], radialSeg);
  const shoulderGeo = makeLatheProfile([
    [0, 0],
    [L.rShoulder - 0.004 * S, 0.003 * S],
    [L.rShoulder, 0.008 * S],
    [L.rShoulder, L.shoulderLen - 0.006 * S],
    [L.rShoulder - 0.003 * S, L.shoulderLen],
    [0, L.shoulderLen]
  ], radialSeg);
  const shockRingGeo = makeLatheProfile([
    [0, 0],
    [L.rShoulder + 0.002 * S, 0.002 * S],
    [L.rShoulder + 0.002 * S, 0.009 * S],
    [0, 0.010 * S]
  ], radialSeg);

  const sleeveGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rSleeve, -0.008 * S],
    [L.rSleeve, L.sleeveLen - 0.012 * S],
    [L.rSleeve - 0.003 * S, L.sleeveLen],
    [0, L.sleeveLen]
  ], radialSeg);
  const endcapGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve + 0.001 * S, 0.002 * S],
    [L.rSleeve - 0.001 * S, 0.010 * S],
    [0, 0.010 * S]
  ], radialSeg);

  const matEndcapDecal = makeCanvasDecal('mat_barbell_endcap_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('20KG', cx, cy - 12, w * 0.64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('OLYMPIC', cx, cy + 36, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });

  const PLATE_SPECS = [
    { rOuter: L.rPlate0, thick: 0.056 * S, rHub: 0.068 * S, matAccent: matPlateA, tag: '20kg' },
    { rOuter: L.rPlate1, thick: 0.048 * S, rHub: 0.064 * S, matAccent: matPlateB, tag: '15kg' },
    { rOuter: L.rPlate2, thick: 0.040 * S, rHub: 0.060 * S, matAccent: matPlateC, tag: '10kg' }
  ];

  const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
  const collarBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.collarW * 0.5],
    [L.rCollarOuter - 0.004 * S, -L.collarW * 0.5],
    [L.rCollarOuter, -L.collarW * 0.36],
    [L.rCollarOuter, L.collarW * 0.36],
    [L.rCollarOuter - 0.004 * S, L.collarW * 0.5],
    [0, L.collarW * 0.5]
  ], radialSeg));
  const collarLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW * 0.72, 0.024 * S, 0.054 * S, 0.006 * S, 2, L.smoothness));
  const collarPinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, L.collarW * 0.86, 8);
  const collarLedGeo = makeRoundedBox(L.collarW * 0.42, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const rotZ = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

    const knurl = markNamedPart(makeMesh(`barbell_knurl_${side}`, knurlGeo, matKnurl));
    knurl.rotation.z = rotZ;
    knurl.position.set(sgn * knurlStart, L.barCenterY, 0);
    animGroup.add(knurl);

    for (const [rIdx, rFrac] of [[1, 0.48], [2, 0.72]]) {
      const ring = makeMesh(`barbell_grip_ring_${side}${rIdx}`, ringGeo, matBrass);
      ring.rotation.z = rotZ;
      ring.position.set(sgn * (knurlStart + knurlLen * rFrac), L.barCenterY, 0);
      animGroup.add(ring);
    }

    const bushing = makeMesh(`barbell_bushing_${side}`, bushingGeo, matBrass);
    bushing.rotation.z = rotZ;
    bushing.position.set(sgn * (L.shaftHalfL - 0.016 * S), L.barCenterY, 0);
    animGroup.add(bushing);

    const shoulder = markNamedPart(makeMesh(`barbell_shoulder_${side}`, shoulderGeo, matChrome));
    shoulder.rotation.z = rotZ;
    shoulder.position.set(sgn * L.shaftHalfL, L.barCenterY, 0);
    animGroup.add(shoulder);

    const shockRing = makeMesh(`barbell_shock_ring_${side}`, shockRingGeo, matRubber);
    shockRing.rotation.z = rotZ;
    shockRing.position.set(sgn * (L.shaftHalfL + L.shoulderLen - 0.003 * S), L.barCenterY, 0);
    animGroup.add(shockRing);

    const sleevePivot = markNamedPart(mountPivotAtLocal(`sleeve_${side}_pivot`, animGroup, [sgn * (L.shaftHalfL + L.shoulderLen), L.barCenterY, 0], {
      role: 'sleeve_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const sleeve = markNamedPart(makeMesh(`barbell_sleeve_${side}`, sleeveGeo, matChrome));
    sleeve.rotation.z = rotZ;
    sleevePivot.add(sleeve);

    const endcap = markNamedPart(makeMesh(`barbell_endcap_${side}`, endcapGeo, matBrass));
    endcap.rotation.z = rotZ;
    endcap.position.set(sgn * (L.sleeveLen - 0.002 * S), 0, 0);
    sleevePivot.add(endcap);

    mountSurfaceDecal(`barbell_endcap_badge_${side}`, endcap, matEndcapDecal, [L.rSleeve * 1.72, L.rSleeve * 1.72], {
      face: sgn > 0 ? '+x' : '-x',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: sleevePivot
    });

    // Stack bumper plates along rotating sleeve
    let cursorX = 0.008 * S;
    for (let pi = 0; pi < platePairs; pi++) {
      const spec = PLATE_SPECS[pi];
      const halfT = spec.thick * 0.5;
      const rRimInner = spec.rOuter - 0.026 * S;
      const rRecess = halfT * 0.72;
      const pCenterX = cursorX + halfT;

      const plateGeo = makeLatheProfile([
        [0, -rRecess],
        [spec.rHub + 0.006 * S, -rRecess],
        [rRimInner, -rRecess],
        [rRimInner + 0.008 * S, -halfT],
        [spec.rOuter - 0.010 * S, -halfT],
        [spec.rOuter, -halfT + 0.010 * S],
        [spec.rOuter, halfT - 0.010 * S],
        [spec.rOuter - 0.010 * S, halfT],
        [rRimInner + 0.008 * S, halfT],
        [rRimInner, rRecess],
        [spec.rHub + 0.006 * S, rRecess],
        [0, rRecess]
      ], plateSeg);
      const plateMesh = markNamedPart(makeMesh(`barbell_plate_${side}_${pi + 1}`, plateGeo, matRubber));
      plateMesh.rotation.z = rotZ;
      plateMesh.position.set(sgn * pCenterX, 0, 0);
      sleevePivot.add(plateMesh);
      plateGeo.dispose();

      // Color-coded urethane accent ring recessed cleanly around outer perimeter
      const trimBandGeo = makeLatheProfile([
        [0, -halfT * 0.56],
        [spec.rOuter + 0.0025 * S, -halfT * 0.48],
        [spec.rOuter + 0.0025 * S, halfT * 0.48],
        [0, halfT * 0.56]
      ], plateSeg);
      const trimBand = makeMesh(`barbell_plate_band_${side}_${pi + 1}`, trimBandGeo, spec.matAccent);
      trimBand.rotation.z = rotZ;
      trimBand.position.set(sgn * pCenterX, 0, 0);
      sleevePivot.add(trimBand);
      trimBandGeo.dispose();

      // Color-coded raised face ring on inner & outer faces
      const faceRingGeo = makeLatheProfile([
        [0, -rRecess - 0.004 * S],
        [rRimInner - 0.016 * S, -rRecess - 0.004 * S],
        [rRimInner - 0.012 * S, -rRecess + 0.002 * S],
        [rRimInner - 0.012 * S, rRecess - 0.002 * S],
        [rRimInner - 0.016 * S, rRecess + 0.004 * S],
        [0, rRecess + 0.004 * S]
      ], plateSeg);
      const faceRing = makeMesh(`barbell_plate_ring_${side}_${pi + 1}`, faceRingGeo, spec.matAccent);
      faceRing.rotation.z = rotZ;
      faceRing.position.set(sgn * pCenterX, 0, 0);
      sleevePivot.add(faceRing);
      faceRingGeo.dispose();

      // Machined steel center hub with 4 hex bolts on outer face
      const hubGeo = makeLatheProfile([
        [0, -rRecess - 0.006 * S],
        [spec.rHub, -rRecess - 0.006 * S],
        [spec.rHub, rRecess + 0.006 * S],
        [0, rRecess + 0.006 * S]
      ], radialSeg);
      const hubMesh = makeMesh(`barbell_plate_hub_${side}_${pi + 1}`, hubGeo, matChrome);
      hubMesh.rotation.z = rotZ;
      hubMesh.position.set(sgn * pCenterX, 0, 0);
      sleevePivot.add(hubMesh);
      hubGeo.dispose();

      if (pi === platePairs - 1) {
        const boltR = spec.rHub * 0.72;
        for (let bi = 0; bi < 4; bi++) {
          const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
          const bolt = makeMesh(`barbell_hub_bolt_${side}_${bi + 1}`, boltGeo, matSteel);
          bolt.rotation.z = rotZ;
          bolt.position.set(sgn * (pCenterX + rRecess + 0.007 * S), Math.sin(ang) * boltR, Math.cos(ang) * boltR);
          sleevePivot.add(bolt);
        }
      }

      cursorX += spec.thick + 0.006 * S;
    }

    // Quick-release locking jaw collar seated flush outside outermost plate
    const collarX = cursorX + L.collarW * 0.5;
    const collarBody = markNamedPart(makeMesh(`barbell_collar_${side}`, collarBodyGeo, matSteel));
    collarBody.rotation.z = rotZ;
    collarBody.position.set(sgn * collarX, 0, 0);
    sleevePivot.add(collarBody);

    const collarLatch = makeMesh(`barbell_collar_latch_${side}`, collarLatchGeo, matPlateA);
    collarLatch.position.set(sgn * collarX, L.rCollarOuter + 0.006 * S, 0.012 * S);
    collarLatch.rotation.x = 0.28;
    sleevePivot.add(collarLatch);

    const collarPin = makeMesh(`barbell_collar_pin_${side}`, collarPinGeo, matBrass);
    collarPin.rotation.z = rotZ;
    collarPin.position.set(sgn * collarX, L.rCollarOuter - 0.002 * S, -0.010 * S);
    sleevePivot.add(collarPin);

    const collarLed = makeMesh(`barbell_collar_led_${side}`, collarLedGeo, matGlow, false);
    collarLed.position.set(sgn * collarX, L.rCollarOuter + 0.008 * S, 0.036 * S);
    sleevePivot.add(collarLed);
  }

  knurlGeo.dispose();
  ringGeo.dispose();
  bushingGeo.dispose();
  shoulderGeo.dispose();
  shockRingGeo.dispose();
  sleeveGeo.dispose();
  endcapGeo.dispose();
  boltGeo.dispose();
  collarBodyGeo.dispose();
  collarLatchGeo.dispose();
  collarPinGeo.dispose();
  collarLedGeo.dispose();

  // Optional heavy rubber gym platform mat & bolted steel plate-stop cradle
  if (hasFloorCradle) {
    const chockX = L.shaftHalfL + L.shoulderLen + 0.036 * S;
    const matW = (chockX + 0.24 * S) * 2;
    const matD = 0.62 * S;
    const matBaseMesh = markNamedPart(makeMesh(
      'barbell_floor_mat',
      makeRoundedBox(matW, L.matH, matD, 0.008 * S, 2, L.smoothness),
      matMatBase
    ));
    matBaseMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(matBaseMesh);

    const chockW = 0.13 * S;
    const chockH = 0.056 * S;
    const chockD = 0.072 * S;
    const chockZ = 0.178 * S;
    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(chockW, chockH, chockD, 0.010 * S, 2, L.smoothness, 0.84));
    const padGeo = makeRoundedBox(chockW * 0.84, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const chockBoltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      for (const sz of [-1, 1]) {
        const fb = sz > 0 ? 'f' : 'b';
        const chock = markNamedPart(makeMesh(`barbell_chock_${side}_${fb}`, chockGeo, matSteel));
        chock.position.set(sx * chockX, L.matH + chockH * 0.5 - 0.005 * S, sz * chockZ);
        animGroup.add(chock);

        const pad = makeMesh(`barbell_chock_pad_${side}_${fb}`, padGeo, matPlateA);
        pad.position.set(sx * chockX, L.matH + chockH * 0.56, sz * (chockZ - chockD * 0.44));
        animGroup.add(pad);

        const bolt = makeMesh(`barbell_chock_bolt_${side}_${fb}`, chockBoltGeo, matBrass);
        bolt.position.set(sx * chockX, L.matH + chockH - 0.002 * S, sz * (chockZ + 0.010 * S));
        animGroup.add(bolt);
      }
      makeStrutBetween(
        `barbell_cradle_cross_${side}`,
        [sx * chockX, L.matH + 0.014 * S, -chockZ],
        [sx * chockX, L.matH + 0.014 * S, chockZ],
        0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
      );
    }
    chockGeo.dispose();
    padGeo.dispose();
    chockBoltGeo.dispose();

    // Front and rear longitudinal steel tie rails
    const railLen = chockX * 2 - chockW * 0.5;
    const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(railLen, 0.036 * S, 0.044 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }));
    const frontRail = markNamedPart(makeMesh('barbell_cradle_rail_front', railGeo, matSteel));
    frontRail.position.set(0, L.matH + 0.018 * S - 0.003 * S, chockZ + 0.012 * S);
    animGroup.add(frontRail);

    const rearRail = markNamedPart(makeMesh('barbell_cradle_rail_rear', railGeo, matSteel));
    rearRail.rotation.y = Math.PI;
    rearRail.position.set(0, L.matH + 0.018 * S - 0.003 * S, -(chockZ + 0.012 * S));
    animGroup.add(rearRail);
    railGeo.dispose();

    // Front brass spec plaque mounted proud of front tie rail + unobstructed decal
    const plaqueFrame = markNamedPart(makeMesh(
      'barbell_cradle_plaque',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
      matBrass
    ));
    mountOnBounds(plaqueFrame, frontRail, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_barbell_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OLYMPIC 20KG', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('barbell_plaque_face', plaqueFrame, matPlaqueDecal, [0.25 * S, 0.034 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    // Subtle localized status LED strips on front and rear rails
    const stripGeo = makeRoundedBox(0.16 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (const [tag, sz, zPos] of [['front_l', -1, chockZ + 0.036 * S], ['front_r', 1, chockZ + 0.036 * S], ['rear_c', 0, -(chockZ + 0.036 * S)]]) {
      const strip = makeMesh(`barbell_cradle_led_${tag}`, stripGeo, matGlow, false);
      strip.position.set(sz * 0.34 * S, L.matH + 0.018 * S, zPos);
      animGroup.add(strip);
    }
    stripGeo.dispose();
  }

  addSocket('grip_l', animGroup, [0.34 * S, L.barCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('grip_r', animGroup, [-0.34 * S, L.barCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.barCenterY + L.rShaft, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barbell_main',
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