// Asset: gym_kettlebell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Sculpted competition cast-iron kettlebell with flared arch handle, knurled steel grip,
// embossed front/rear weight medallions, ribbed rubber bumper boot, and optional interlocking gym dock mat.

export const meta = {
  id: 'gym_kettlebell',
  name: 'Gym Kettlebell',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'fitness_weight', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'kettlebell', 'weight', 'workout', 'industrial', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Center of the knurled top handle bar for character hand attachment or pickup interaction',
    top_stack: 'Apex of the handle arch for small status indicators or floating workout markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_iron',
      options: ['pro_iron', 'competition_blue', 'crimson_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.090,
      max: 0.145,
      step: 0.005
    },
    hasFloorMat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRubberBoot: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Iron 24KG',
      values: { colorway: 'pro_iron', accentColor: '', bellRadius: 0.115, hasFloorMat: true, hasRubberBoot: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 12KG Raw',
      values: { colorway: 'competition_blue', accentColor: '', bellRadius: 0.090, hasFloorMat: false, hasRubberBoot: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 32KG Pro Dock',
      values: { colorway: 'crimson_steel', accentColor: '', bellRadius: 0.145, hasFloorMat: true, hasRubberBoot: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Smart LED Night Gym',
      values: { colorway: 'pro_iron', accentColor: '#00E5FF', bellRadius: 0.120, hasFloorMat: true, hasRubberBoot: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Competition Blue 28KG',
      values: { colorway: 'competition_blue', accentColor: '#FF9E2C', bellRadius: 0.130, hasFloorMat: false, hasRubberBoot: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_weight_bench',
    'gym_barbell_stand',
    'gym_medicine_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_iron', 'competition_blue', 'crimson_steel'], 'pro_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellRadius = clamp(options.bellRadius, 0.090, 0.145, 0.115);
  const hasFloorMat = options.hasFloorMat !== undefined ? Boolean(options.hasFloorMat) : true;
  const hasRubberBoot = options.hasRubberBoot !== undefined ? Boolean(options.hasRubberBoot) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellRadius, hasFloorMat, hasRubberBoot, nightMode, scale: scaleVal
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
    pro_iron:         { iron: '#343B46', band: '#FF9E2C', rubber: '#23272F', steel: '#BCC7D4', brass: '#D4A24C', matTile: '#2A303A', led: '#00E5FF' },
    competition_blue: { iron: '#2A5FA8', band: '#F2C94C', rubber: '#222832', steel: '#C8D2DE', brass: '#D8AB52', matTile: '#28303B', led: '#00E5FF' },
    crimson_steel:    { iron: '#A83242', band: '#F0F4F8', rubber: '#24272E', steel: '#C2CCD8', brass: '#D6A44A', matTile: '#2B2D35', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_iron;
  const ledHex = resolveHex(accentColor, pal.led);
  const weightKg = Math.round((12 + ((bellRadius - 0.090) / 0.055) * 20) / 2) * 2;

  const S = scaleVal;
  const rBell = bellRadius * S;
  const bellH = rBell * 1.92;
  const rBase = rBell * 0.68;
  const rHandle = Math.max(0.017 * S, rBell * 0.155);
  const rHornBase = rHandle * 1.24;
  const hornHalfW = rBell * 0.62;
  const handleSpanHalfW = rBell * 0.86;
  const handleArchH = rBell * 0.94;
  const rBadge = rBell * 0.44;
  const badgeDepth = 0.014 * S;
  const rCrown = rBell * 0.24;
  const matH = 0.032 * S;
  const matRecess = 0.012 * S;
  const matW = rBell * 3.15;
  const matD = rBell * 3.15;
  const bellBaseY = hasFloorMat ? (matH - matRecess - 0.003 * S) : 0;
  const bellCenterY = bellBaseY + bellH * 0.50;
  const bellTopY = bellBaseY + bellH;
  const handleTopY = bellTopY + handleArchH;

  const L = strictLayout({
    S, rBell, bellH, rBase, rHandle, rHornBase, hornHalfW, handleSpanHalfW,
    handleArchH, rBadge, badgeDepth, rCrown, matH, matRecess, matW, matD,
    bellBaseY, bellCenterY, bellTopY, handleTopY,
    hasFloorMat, hasRubberBoot
  });

  const matIron = makeMat('mat_kb_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.48,
    metalness: 0.44,
    hdrMetalness: 0.72,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_kb_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matTile = makeMat('mat_kb_tile', 'stone_mineral', {
    color: pal.matTile,
    roughness: 0.86,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_kb_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_kb_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_kb_band', 'cloth_accent', {
    color: pal.band,
    roughness: 0.42,
    metalness: 0.06
  });
  const matLed = makeMat('mat_kb_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_iron;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kb_iron) matByName.mat_kb_iron.color.set(p.iron);
    if (matByName.mat_kb_band) matByName.mat_kb_band.color.set(p.band);
    if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.rubber);
    if (matByName.mat_kb_tile) matByName.mat_kb_tile.color.set(p.matTile);
    if (matByName.mat_kb_steel) matByName.mat_kb_steel.color.set(p.steel);
    if (matByName.mat_kb_brass) matByName.mat_kb_brass.color.set(p.brass);
    if (matByName.mat_kb_led) {
      matByName.mat_kb_led.color.set(gHex);
      setDayEmissive(matByName.mat_kb_led, gHex, 0.20);
      setNightEmissive(matByName.mat_kb_led, gHex, 1.45);
    }
  });

  const bellProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.02, L.bellH * 0.04],
    [L.rBell * 0.86, L.bellH * 0.16],
    [L.rBell * 0.98, L.bellH * 0.34],
    [L.rBell * 1.00, L.bellH * 0.52],
    [L.rBell * 0.95, L.bellH * 0.70],
    [L.rBell * 0.82, L.bellH * 0.86],
    [L.rBell * 0.62, L.bellH * 0.96],
    [L.rBell * 0.44, L.bellH],
    [0, L.bellH]
  ];
  const bellGeo = makeLatheProfile(bellProfile, 24);
  const bellMesh = markNamedPart(makeMesh('kettlebell_body', bellGeo, matIron));
  bellMesh.position.set(0, L.bellBaseY, 0);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const handlePts = [
    [-L.hornHalfW, L.bellTopY - 0.022 * S, 0],
    [-L.hornHalfW * 1.14, L.bellTopY + L.handleArchH * 0.24, 0],
    [-L.handleSpanHalfW, L.bellTopY + L.handleArchH * 0.62, 0],
    [-L.handleSpanHalfW * 0.82, L.handleTopY - 0.008 * S, 0],
    [-L.handleSpanHalfW * 0.36, L.handleTopY, 0],
    [0, L.handleTopY + 0.004 * S, 0],
    [L.handleSpanHalfW * 0.36, L.handleTopY, 0],
    [L.handleSpanHalfW * 0.82, L.handleTopY - 0.008 * S, 0],
    [L.handleSpanHalfW, L.bellTopY + L.handleArchH * 0.62, 0],
    [L.hornHalfW * 1.14, L.bellTopY + L.handleArchH * 0.24, 0],
    [L.hornHalfW, L.bellTopY - 0.022 * S, 0]
  ];
  const handleRadii = [
    L.rHornBase * 1.12, L.rHornBase, L.rHandle * 1.05, L.rHandle, L.rHandle,
    L.rHandle, L.rHandle, L.rHandle, L.rHandle * 1.05, L.rHornBase, L.rHornBase * 1.12
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 28, 12, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('kettlebell_handle_arch', handleGeo, matIron));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripHalfW = L.handleSpanHalfW * 0.56;
  const gripPts = [
    [-gripHalfW, L.handleTopY - 0.002 * S, 0],
    [-gripHalfW * 0.5, L.handleTopY + 0.002 * S, 0],
    [0, L.handleTopY + 0.004 * S, 0],
    [gripHalfW * 0.5, L.handleTopY + 0.002 * S, 0],
    [gripHalfW, L.handleTopY - 0.002 * S, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, L.rHandle * 1.16, 14, 12, { capEnds: true });
  const gripMesh = markNamedPart(makeMesh('kettlebell_grip_sleeve', gripGeo, matSteel));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rHandle * 1.28, 0], [L.rHandle * 1.32, 0.006 * S],
    [L.rHandle * 1.32, 0.012 * S], [L.rHandle * 1.24, 0.018 * S], [0, 0.018 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const ferrule = makeMesh(`kettlebell_grip_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.rotation.z = sgn < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    ferrule.position.set(sgn * (gripHalfW + 0.002 * S), L.handleTopY - 0.002 * S, 0);
    animGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rHandle * 1.18, 0.0038 * S, 8, 18);
  const ledRing = markNamedPart(makeMesh('kettlebell_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.y = Math.PI * 0.5;
  ledRing.position.set(0, L.handleTopY + 0.004 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rHornBase * 1.18, 0], [L.rHornBase * 1.24, 0.007 * S],
    [L.rHornBase * 1.22, 0.020 * S], [L.rHornBase * 1.14, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const gussetGeo = makeLatheProfile([
    [0, 0], [L.rHornBase * 1.48, 0], [L.rHornBase * 1.38, 0.014 * S],
    [L.rHornBase * 1.16, 0.030 * S], [0, 0.030 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const tiltZ = -sgn * 0.30;
    const gusset = makeMesh(`kettlebell_horn_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(sgn * (L.hornHalfW * 1.02), L.bellTopY - 0.018 * S, 0);
    gusset.rotation.z = tiltZ;
    animGroup.add(gusset);

    const collar = markNamedPart(makeMesh(`kettlebell_horn_collar_${tag}`, collarGeo, matBand));
    collar.position.set(sgn * (L.hornHalfW * 1.10), L.bellTopY + L.handleArchH * 0.14, 0);
    collar.rotation.z = tiltZ;
    animGroup.add(collar);
  }
  collarGeo.dispose();
  gussetGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bellH * 0.34, 0.028 * S, 0.006 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const sideRib = makeMesh(`kettlebell_side_rib_${sgn < 0 ? 'l' : 'r'}`, sideRibGeo, matIron);
    sideRib.position.set(sgn * (L.rBell * 0.95), L.bellCenterY + 0.006 * S, 0);
    animGroup.add(sideRib);
  }
  sideRibGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0], [L.rCrown, 0], [L.rCrown * 0.96, 0.010 * S],
    [L.rCrown * 0.84, 0.015 * S], [0, 0.015 * S]
  ], 14);
  const crownMesh = markNamedPart(makeMesh('kettlebell_crown_cap', crownGeo, matSteel));
  crownMesh.position.set(0, L.bellTopY - 0.004 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const b = makeMesh(`kettlebell_crown_bolt_${i + 1}`, boltGeo, matBrass);
    b.position.set(Math.cos(ang) * L.rCrown * 0.62, L.bellTopY + 0.011 * S, Math.sin(ang) * L.rCrown * 0.62);
    animGroup.add(b);
  }

  const badgeGeo = makeLatheProfile([
    [0, 0], [L.rBadge, 0], [L.rBadge, L.badgeDepth * 0.68],
    [L.rBadge * 0.90, L.badgeDepth], [0, L.badgeDepth]
  ], 20);
  const badgeZ = L.rBell * 0.92;
  const badgeFront = markNamedPart(makeMesh('kettlebell_badge_front', badgeGeo, matSteel));
  badgeFront.rotation.x = Math.PI * 0.5;
  badgeFront.position.set(0, L.bellCenterY + 0.008 * S, badgeZ);
  animGroup.add(badgeFront);

  const badgeBack = markNamedPart(makeMesh('kettlebell_badge_back', badgeGeo, matSteel));
  badgeBack.rotation.x = -Math.PI * 0.5;
  badgeBack.position.set(0, L.bellCenterY + 0.008 * S, -badgeZ);
  animGroup.add(badgeBack);
  badgeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [idx, sx] of [[1, -1], [2, 1]]) {
      const rv = makeMesh(`kettlebell_badge_rivet_${faceTag}_${idx}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.rBadge * 1.12), L.bellCenterY + 0.008 * S, sz * (L.rBell * 0.93));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_kb_front_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.band;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${weightKg}`, cx, cy - 12, w * 0.68);
    ctx2d.fillStyle = pal.band;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('KG', cx, cy + 54, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });

  const matBackDecal = makeCanvasDecal('mat_kb_back_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#222730';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#BCC7D4';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(cx - 56, cy - 8, 112, 16);
    ctx2d.fillRect(cx - 66, cy - 26, 18, 52);
    ctx2d.fillRect(cx + 48, cy - 26, 18, 52);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO CAST', cx, cy - 54, w * 0.66);
    ctx2d.fillText(`${Math.round(weightKg * 2.205)} LB`, cx, cy + 56, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });

  const decalDiam = L.rBadge * 1.56;
  mountSurfaceDecal('kettlebell_decal_front', badgeFront, matFrontDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    conformToSurface: false,
    parent: animGroup
  });
  mountSurfaceDecal('kettlebell_decal_back', badgeBack, matBackDecal, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    conformToSurface: false,
    parent: animGroup
  });

  if (hasRubberBoot) {
    const bootGeo = makeLatheProfile([
      [0, 0],
      [L.rBase * 1.04, 0],
      [L.rBase * 1.08, L.bellH * 0.05],
      [L.rBell * 0.94, L.bellH * 0.18],
      [L.rBell * 0.99, L.bellH * 0.25],
      [L.rBell * 0.94, L.bellH * 0.27],
      [0, L.bellH * 0.27]
    ], 24);
    const bootMesh = markNamedPart(makeMesh('kettlebell_rubber_boot', bootGeo, matRubber));
    bootMesh.position.set(0, L.bellBaseY, 0);
    animGroup.add(bootMesh);
    bootGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bellH * 0.18, 0.018 * S, 0.004 * S, 1, 2.6));
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
      const rib = makeMesh(`kettlebell_boot_rib_${i + 1}`, ribGeo, matRubber);
      const rRib = L.rBell * 0.91;
      rib.position.set(Math.cos(ang) * rRib, L.bellBaseY + L.bellH * 0.14, Math.sin(ang) * rRib);
      rib.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(rib);
    }
    ribGeo.dispose();
  } else {
    const wearRingGeo = makeLatheProfile([
      [0, 0], [L.rBase * 1.02, 0], [L.rBase * 1.04, 0.012 * S],
      [L.rBase * 0.96, 0.016 * S], [0, 0.016 * S]
    ], 20);
    const wearRing = markNamedPart(makeMesh('kettlebell_base_ring', wearRingGeo, matSteel));
    wearRing.position.set(0, L.bellBaseY, 0);
    animGroup.add(wearRing);
    wearRingGeo.dispose();
  }

  let matMesh = null;
  if (hasFloorMat) {
    const matGeo = makeRecessedPanel(L.matW, L.matH, L.matD, 0.055 * S, L.matRecess, 0.008 * S, { upAxis: '+y' });
    matMesh = markNamedPart(makeMesh('gym_mat_base', matGeo, matTile));
    matMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(matMesh);
    matGeo.dispose();

    const dockRingGeo = new THREE.TorusGeometry(L.rBase * 1.18, 0.009 * S, 8, 24);
    const dockRing = makeMesh('gym_mat_dock_ring', dockRingGeo, matRubber);
    dockRing.rotation.x = Math.PI * 0.5;
    dockRing.position.set(0, L.matH - L.matRecess + 0.003 * S, 0);
    animGroup.add(dockRing);
    dockRingGeo.dispose();

    const stripGeo = makeRoundedBox(L.matW * 0.54, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
      const strip = makeMesh(`gym_mat_led_strip_${sTag}`, stripGeo, matLed, false);
      strip.position.set(0, L.matH + 0.001 * S, sz * (L.matD * 0.5 - 0.024 * S));
      animGroup.add(strip);
    }
    stripGeo.dispose();

    const tabGeo = makeRoundedBox(0.056 * S, L.matH * 0.82, 0.028 * S, 0.006 * S, 1, 2.5);
    const tabOffsets = [
      [1, 0, L.matD * 0.5 + 0.008 * S, 0],
      [2, 0, -L.matD * 0.5 - 0.008 * S, 0],
      [3, L.matW * 0.5 + 0.008 * S, 0, Math.PI * 0.5],
      [4, -L.matW * 0.5 - 0.008 * S, 0, Math.PI * 0.5]
    ];
    for (const [ti, tx, tz, ry] of tabOffsets) {
      const tab = makeMesh(`gym_mat_tab_${ti}`, tabGeo, matTile);
      tab.position.set(tx, L.matH * 0.41, tz);
      tab.rotation.y = ry;
      animGroup.add(tab);
    }
    tabGeo.dispose();

    let cornerIdx = 1;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const mb = makeMesh(`gym_mat_bolt_${cornerIdx++}`, boltGeo, matSteel);
        mb.position.set(sx * (L.matW * 0.5 - 0.032 * S), L.matH + 0.002 * S, sz * (L.matD * 0.5 - 0.032 * S));
        animGroup.add(mb);
      }
    }
  }
  boltGeo.dispose();

  addSocket('grip', animGroup, [0, L.handleTopY + 0.004 * S, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.handleTopY + L.rHandle + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bellMesh, { name: 'col_kettlebell_bell', type: 'sphere', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(handleMesh, { name: 'col_kettlebell_handle', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (matMesh) {
    addAutoCollider(matMesh, { name: 'col_gym_mat', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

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