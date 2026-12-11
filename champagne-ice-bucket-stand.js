// Asset: champagne_ice_bucket_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Luxury hospitality floor-standing champagne ice bucket stand with hollow double-walled bucket,
// faceted ice bed, chilled vintage bottle, draped linen towel, optional flute shelf, and warm LED cradle ring.

export const meta = {
  id: 'champagne_ice_bucket_stand',
  name: 'Champagne Ice Bucket Stand',
  pack: 'interior',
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
  affordances: ['placeable_floor', 'surface_placement', 'hospitality_service', 'customizable_colorway'],
  sceneTags: ['interior', 'hospitality', 'lounge', 'dining', 'champagne', 'ice_bucket', 'stand', 'luxury'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Upper bucket cradle rim center for service alignment or tray accessories',
    interior_socket: 'Inside ice bucket cavity for chilled bottles or beverage pickups',
    cup_slot: 'Mid-column service shelf position for champagne flutes or small glassware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champagne_brass',
      options: ['champagne_brass', 'sterling_marble', 'midnight_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.68,
      max: 0.90,
      step: 0.04
    },
    hasBottle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLowerShelf: {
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
      label: 'Grand Brass Stand',
      values: { colorway: 'champagne_brass', accentColor: '', standHeight: 0.78, hasBottle: true, hasLowerShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Chiller',
      values: { colorway: 'sterling_marble', accentColor: '', standHeight: 0.68, hasBottle: false, hasLowerShelf: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall VIP Copper Stand',
      values: { colorway: 'midnight_copper', accentColor: '', standHeight: 0.90, hasBottle: true, hasLowerShelf: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Lounge Glow',
      values: { colorway: 'midnight_copper', accentColor: '#FF9E2C', standHeight: 0.82, hasBottle: true, hasLowerShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Bistro Stand',
      values: { colorway: 'sterling_marble', accentColor: '#00E5FF', standHeight: 0.74, hasBottle: true, hasLowerShelf: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'velvet_lounge_barstool',
    'marble_bistro_table',
    'crystal_champagne_flute_tray',
    'brass_hotel_serving_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champagne_brass', 'sterling_marble', 'midnight_copper'], 'champagne_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.68, 0.90, 0.78);
  const hasBottle = options.hasBottle !== undefined ? Boolean(options.hasBottle) : true;
  const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasBottle, hasLowerShelf, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    champagne_brass: {
      metal: '#D8AD56', trim: '#B88934', column: '#5C3A21',
      towel: '#FAF3E6', towelStripe: '#B88934', bottle: '#1E4A2E',
      foil: '#E6BD5A', liquid: '#F7D774', pad: '#2C3038', glow: '#FFAE42'
    },
    sterling_marble: {
      metal: '#CED7E0', trim: '#98A4B3', column: '#E6E4DF',
      towel: '#F4F7FA', towelStripe: '#2F6FD6', bottle: '#1B3F33',
      foil: '#D6DFE8', liquid: '#F5DF8A', pad: '#333942', glow: '#66E0FF'
    },
    midnight_copper: {
      metal: '#C97B52', trim: '#343A46', column: '#292E38',
      towel: '#F2E8DC', towelStripe: '#8C3B3B', bottle: '#1C3B28',
      foil: '#E3A45B', liquid: '#F2C963', pad: '#1E2229', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.champagne_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.068 * S;
  const rFoot = 0.175 * S;
  const rCol = 0.024 * S;
  const rimY = standHeight * S;
  const bucketH = 0.245 * S;
  const bucketBotY = rimY - bucketH + 0.022 * S;
  const cradleY = rimY - 0.062 * S;
  const hubY = bucketBotY - 0.055 * S;
  const shelfY = footH + (hubY - footH) * 0.48;
  const rBucketBot = 0.088 * S;
  const rBucketTop = 0.122 * S;
  const rCradle = 0.124 * S;
  const rShelf = 0.132 * S;
  const rBottle = 0.043 * S;
  const L = strictLayout({
    S, footH, rFoot, rCol, rimY, bucketH, bucketBotY, cradleY, hubY, shelfY,
    rBucketBot, rBucketTop, rCradle, rShelf, rBottle, hasBottle, hasLowerShelf
  });

  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matColumn = makeMat('mat_stand_column', 'wood_natural', {
    color: pal.column, roughness: 0.72, metalness: 0.04,
    microKind: colorway === 'sterling_marble' ? 'stone' : 'wood'
  });
  const matPad = makeMat('mat_stand_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTowel = makeMat('mat_service_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTowelStripe = makeMat('mat_towel_stripe', 'cloth_accent', {
    color: pal.towelStripe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIceBed = makeMat('mat_ice_bed', 'primary_surface', {
    color: '#DFF3FF', roughness: 0.32, metalness: 0.06
  });
  const matIceCube = makeMat('mat_ice_cube', 'glass_clear', {
    color: '#CBEBFF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
  });
  const matBottleGlass = makeMat('mat_bottle_glass', 'primary_surface', {
    color: pal.bottle, roughness: 0.12, metalness: 0.16, clearcoat: 0.85, clearcoatRoughness: 0.08
  });
  const matFoil = makeMat('mat_bottle_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFluteGlass = makeMat('mat_flute_glass', 'glass_clear', {
    color: '#E8F6FF', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.55, depthWrite: false, side: THREE.FrontSide
  });
  const matChampagne = makeMat('mat_champagne_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.14, metalness: 0.10
  });
  const matGlow = makeMat('mat_cradle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champagne_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_column) matByName.mat_stand_column.color.set(p.column);
    if (matByName.mat_stand_pad) matByName.mat_stand_pad.color.set(p.pad);
    if (matByName.mat_service_towel) matByName.mat_service_towel.color.set(p.towel);
    if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(p.towelStripe);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.bottle);
    if (matByName.mat_bottle_foil) matByName.mat_bottle_foil.color.set(p.foil);
    if (matByName.mat_champagne_liquid) matByName.mat_champagne_liquid.color.set(p.liquid);
    if (matByName.mat_cradle_glow) {
      matByName.mat_cradle_glow.color.set(g);
      setDayEmissive(matByName.mat_cradle_glow, g, 0.15);
      setNightEmissive(matByName.mat_cradle_glow, g, 1.45);
    }
  });

  // 1. Weighted Floor Pad & Turned Pedestal Base
  const padGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.96, 0], [L.rFoot * 0.96, 0.010 * S], [0, 0.010 * S]
  ], 20);
  const padMesh = markNamedPart(makeMesh('stand_floor_pad', padGeo, matPad));
  animGroup.add(padMesh);
  padGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rFoot, 0.008 * S],
    [L.rFoot, 0.022 * S],
    [L.rFoot * 0.88, 0.032 * S],
    [L.rFoot * 0.72, 0.044 * S],
    [L.rFoot * 0.42, 0.056 * S],
    [L.rCol * 1.65, L.footH],
    [0, L.footH]
  ], 24);
  const footMesh = markNamedPart(makeMesh('stand_pedestal_base', footGeo, matMetal));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Turned Central Column + Contrasting Accent Sleeve + Upper Hub
  const colGeo = makeLatheProfile([
    [0, L.footH - 0.008 * S],
    [L.rCol * 1.45, L.footH - 0.008 * S],
    [L.rCol * 1.15, L.footH + 0.025 * S],
    [L.rCol, L.footH + 0.06 * S],
    [L.rCol * 0.92, L.hubY - 0.04 * S],
    [L.rCol * 1.65, L.hubY - 0.012 * S],
    [L.rCol * 1.85, L.hubY + 0.014 * S],
    [L.rCol * 1.25, L.hubY + 0.036 * S],
    [0, L.hubY + 0.036 * S]
  ], 18);
  const colMesh = markNamedPart(makeMesh('stand_central_column', colGeo, matMetal));
  animGroup.add(colMesh);
  colGeo.dispose();

  const sleeveBotY = L.footH + (L.hubY - L.footH) * 0.14;
  const sleeveTopY = L.footH + (L.hubY - L.footH) * 0.84;
  const sleeveGeo = makeLatheProfile([
    [0, sleeveBotY],
    [L.rCol * 1.26, sleeveBotY],
    [L.rCol * 1.38, (sleeveBotY + sleeveTopY) * 0.5],
    [L.rCol * 1.26, sleeveTopY],
    [0, sleeveTopY]
  ], 18);
  const sleeveMesh = markNamedPart(makeMesh('stand_column_sleeve', sleeveGeo, matColumn));
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  for (const [ci, cy] of [[1, sleeveBotY], [2, sleeveTopY]]) {
    const collar = makeMesh(`stand_column_collar_${ci}`, new THREE.TorusGeometry(L.rCol * 1.32, 0.009 * S, 8, 18), matTrim);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }

  // 3. Cradle Ring, 3 Sculpted Support Arms & Localized Night LED Ring
  const cradleRing = markNamedPart(makeMesh('stand_cradle_ring', new THREE.TorusGeometry(L.rCradle, 0.013 * S, 10, 28), matMetal));
  cradleRing.rotation.x = Math.PI / 2;
  cradleRing.position.set(0, L.cradleY, 0);
  animGroup.add(cradleRing);

  const glowRing = markNamedPart(makeMesh('stand_cradle_led_ring', new THREE.TorusGeometry(L.rCradle - 0.004 * S, 0.0055 * S, 8, 28), matGlow, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.cradleY - 0.014 * S, 0);
  animGroup.add(glowRing);

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const armPts = [
      [ca * (L.rCol * 1.35), L.hubY + 0.008 * S, sa * (L.rCol * 1.35)],
      [ca * (L.rCradle * 0.68), L.hubY + (L.cradleY - L.hubY) * 0.34, sa * (L.rCradle * 0.68)],
      [ca * (L.rCradle * 1.02), L.hubY + (L.cradleY - L.hubY) * 0.72, sa * (L.rCradle * 1.02)],
      [ca * (L.rCradle * 0.99), L.cradleY, sa * (L.rCradle * 0.99)]
    ];
    const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.010 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh(`stand_cradle_arm_${i + 1}`, armGeo, matTrim));
    animGroup.add(armMesh);
    armGeo.dispose();

    const rivet = makeMesh(`stand_arm_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(ca * (L.rCradle + 0.010 * S), L.cradleY, sa * (L.rCradle + 0.010 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Hollow Double-Walled Champagne Ice Bucket + Side Ring Handles + Front Crest
  const wallT = 0.011 * S;
  const bucketGeo = makeLatheProfile([
    [0, L.bucketBotY],
    [L.rBucketBot, L.bucketBotY],
    [L.rBucketBot * 1.06, L.bucketBotY + 0.025 * S],
    [L.rBucketBot + (L.rBucketTop - L.rBucketBot) * 0.55, L.bucketBotY + L.bucketH * 0.52],
    [L.rBucketTop, L.rimY - 0.018 * S],
    [L.rBucketTop + 0.014 * S, L.rimY - 0.006 * S],
    [L.rBucketTop + 0.012 * S, L.rimY + 0.004 * S],
    [L.rBucketTop - 0.004 * S, L.rimY + 0.005 * S],
    [L.rBucketTop - wallT, L.rimY - 0.014 * S],
    [L.rBucketBot - wallT, L.bucketBotY + 0.022 * S],
    [0, L.bucketBotY + 0.022 * S]
  ], 28);
  const bucketMesh = markNamedPart(makeMesh('champagne_ice_bucket', bucketGeo, matMetal));
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  for (const [ri, frac] of [[1, 0.34], [2, 0.72]]) {
    const ry = L.bucketBotY + L.bucketH * frac;
    const rBand = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.004 * S;
    const band = makeMesh(`bucket_decor_band_${ri}`, new THREE.TorusGeometry(rBand, 0.0055 * S, 8, 28), matTrim);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, ry, 0);
    animGroup.add(band);
  }

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.007 * S, 2, 2.4));
  const ringGeo = new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 16);
  const handleY = L.bucketBotY + L.bucketH * 0.64;
  const handleR = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * 0.64;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const boss = markNamedPart(makeMesh(`bucket_handle_boss_${tag}`, bossGeo, matTrim));
    boss.position.set(sgn * (handleR + 0.004 * S), handleY, 0);
    const ring = markNamedPart(makeMesh(`bucket_handle_ring_${tag}`, ringGeo, matTrim));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.z = sgn * 0.22;
    ring.position.set(sgn * (handleR + 0.018 * S), handleY - 0.022 * S, 0);
    animGroup.add(boss, ring);
  }
  bossGeo.dispose(); ringGeo.dispose();

  const medallionGeo = makeLatheProfile([
    [0, -0.004 * S], [0.026 * S, -0.004 * S], [0.028 * S, 0.004 * S], [0.024 * S, 0.007 * S], [0, 0.007 * S]
  ], 18);
  const medallion = markNamedPart(makeMesh('bucket_front_medallion', medallionGeo, matTrim));
  medallion.rotation.x = Math.PI / 2;
  medallion.position.set(0, L.bucketBotY + L.bucketH * 0.56, L.rBucketBot + (L.rBucketTop - L.rBucketBot) * 0.56 + 0.005 * S);
  animGroup.add(medallion);
  medallionGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_bucket_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6BD5A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7DF92';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GC', w * 0.5, h * 0.46, w * 0.65);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('1928', w * 0.5, h * 0.72, w * 0.55);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('bucket_crest_decal', medallion, matCrestDecal, [0.044 * S, 0.044 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 5. Frosty Ice Bed & Faceted Ice Cubes Inside Bucket
  const iceBedY = L.bucketBotY + L.bucketH * 0.66;
  const iceBedGeo = makeSmoothBlob(L.rBucketTop * 0.76, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 11
  });
  const iceBed = markNamedPart(makeMesh('bucket_ice_bed', iceBedGeo, matIceBed));
  iceBed.position.set(0, iceBedY, 0);
  animGroup.add(iceBed);
  iceBedGeo.dispose();

  const cubeGeo = makeFaceted(makeRoundedBox(0.032 * S, 0.028 * S, 0.030 * S, 0.006 * S, 1, 2.2));
  const cubeCoords = [
    [-0.056, 0.024, 0.034], [0.058, 0.028, 0.028], [-0.024, 0.030, 0.064],
    [0.032, 0.026, -0.058], [-0.052, 0.026, -0.042], [0.064, 0.020, -0.022],
    [0.012, 0.036, 0.048], [-0.034, 0.034, -0.016], [0.044, 0.034, 0.008]
  ];
  for (let i = 0; i < cubeCoords.length; i++) {
    const [cx, cy, cz] = cubeCoords[i];
    const cube = makeMesh(`bucket_ice_cube_${i + 1}`, cubeGeo, matIceCube, false);
    cube.position.set(cx * S, iceBedY + cy * S, cz * S);
    cube.rotation.set(rand() * 1.2, rand() * 3.1, rand() * 1.2);
    animGroup.add(cube);
  }
  cubeGeo.dispose();

  // 6. Draped Linen Service Towel on Side Bar (-X Asymmetric Accent)
  const barX = -(L.rCradle + 0.036 * S);
  const barZ = 0.052 * S;
  makeStrutBetween('towel_bar_arm_f', [-L.rCradle, L.cradleY, barZ * 0.72], [barX, L.cradleY, barZ], 0.007 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('towel_bar_arm_b', [-L.rCradle, L.cradleY, -barZ * 0.72], [barX, L.cradleY, -barZ], 0.007 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('towel_bar_rail', [barX, L.cradleY, -barZ - 0.012 * S], [barX, L.cradleY, barZ + 0.012 * S], 0.0075 * S, matMetal, { parent: animGroup, embed: 0.006 * S });

  const towelRollGeo = makeLatheProfile([
    [0, -0.046 * S], [0.016 * S, -0.046 * S], [0.018 * S, 0], [0.016 * S, 0.046 * S], [0, 0.046 * S]
  ], 14);
  const towelRoll = markNamedPart(makeMesh('service_towel_fold', towelRollGeo, matTowel));
  towelRoll.rotation.x = Math.PI / 2;
  towelRoll.position.set(barX, L.cradleY + 0.004 * S, 0);
  animGroup.add(towelRoll);
  towelRollGeo.dispose();

  const towelDrapeGeo = makeSubdividedSheet(0.088 * S, 0.21 * S, 0.011 * S, {
    segX: 8, segY: 10, topWidthRatio: 0.96, bottomWidthRatio: 1.08,
    curveZ: 0.018 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
  });
  const towelDrape = markNamedPart(makeMesh('service_towel_drape', towelDrapeGeo, matTowel));
  towelDrape.rotation.y = -Math.PI / 2;
  towelDrape.position.set(barX - 0.010 * S, L.cradleY, 0);
  animGroup.add(towelDrape);
  towelDrapeGeo.dispose();

  const towelStripe = makeMesh('service_towel_stripe', makeRoundedBox(0.015 * S, 0.016 * S, 0.094 * S, 0.003 * S, 1, 2.4), matTowelStripe);
  towelStripe.position.set(barX - 0.014 * S, L.cradleY - 0.175 * S, 0);
  animGroup.add(towelStripe);

  // 7. Chilled Champagne Bottle & Artisan Ice Tongs (Structure Knob: hasBottle)
  if (L.hasBottle) {
    const bottleGroup = markNamedPart(K.makeGroup('champagne_bottle_assembly'));
    bottleGroup.position.set(0.016 * S, iceBedY - 0.055 * S, -0.008 * S);
    bottleGroup.rotation.set(0.09, 0.22, -0.27);
    animGroup.add(bottleGroup);

    const bottleH = 0.315 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle, 0],
      [L.rBottle, 0.125 * S],
      [L.rBottle * 0.94, 0.165 * S],
      [L.rBottle * 0.56, 0.215 * S],
      [L.rBottle * 0.34, 0.275 * S],
      [L.rBottle * 0.39, 0.292 * S],
      [L.rBottle * 0.34, bottleH],
      [0, bottleH]
    ], 22);
    const bottleMesh = markNamedPart(makeMesh('champagne_bottle_body', bottleGeo, matBottleGlass));
    bottleGroup.add(bottleMesh);
    bottleGeo.dispose();

    const foilGeo = makeLatheProfile([
      [0, 0.212 * S],
      [L.rBottle * 0.58, 0.212 * S],
      [L.rBottle * 0.36, 0.276 * S],
      [L.rBottle * 0.41, 0.294 * S],
      [L.rBottle * 0.37, bottleH + 0.012 * S],
      [L.rBottle * 0.32, bottleH + 0.018 * S],
      [0, bottleH + 0.018 * S]
    ], 20);
    const foilMesh = markNamedPart(makeMesh('champagne_bottle_foil', foilGeo, matFoil));
    bottleGroup.add(foilMesh);
    foilGeo.dispose();

    const labelRingGeo = makeLatheProfile([
      [0, 0.068 * S],
      [L.rBottle + 0.002 * S, 0.068 * S],
      [L.rBottle + 0.002 * S, 0.132 * S],
      [0, 0.132 * S]
    ], 20);
    const labelBand = makeMesh('champagne_bottle_label_band', labelRingGeo, matTowel);
    bottleGroup.add(labelBand);
    labelRingGeo.dispose();

    const matBottleLabel = makeCanvasDecal('mat_champagne_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF2DF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C89B3C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#2B2218';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GRAND CRU', w * 0.5, h * 0.44, w - 24);
      ctx2d.fillStyle = '#9E7424';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('BRUT RESERVE', w * 0.5, h * 0.72, w - 28);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.08 });
    mountSurfaceDecal('champagne_bottle_label', labelBand, matBottleLabel, [0.062 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: bottleGroup
    });

    const tongPts = [
      [L.rBucketTop - 0.018 * S, L.rimY - 0.045 * S, 0.022 * S],
      [L.rBucketTop - 0.006 * S, L.rimY + 0.026 * S, 0.018 * S],
      [L.rBucketTop + 0.012 * S, L.rimY + 0.032 * S, 0.018 * S],
      [L.rBucketTop + 0.022 * S, L.rimY - 0.052 * S, 0.022 * S]
    ];
    const tongGeo = makeTaperedTube(tongPts, 0.0048 * S, 16, 6, { profile: 'strap', aspect: 2.0 });
    const tongs = markNamedPart(makeMesh('ice_tongs', tongGeo, matTrim));
    animGroup.add(tongs);
    tongGeo.dispose();
  }

  // 8. Optional Mid-Column Gallery Shelf + 2 Champagne Flutes (Structure Knob: hasLowerShelf)
  if (L.hasLowerShelf) {
    const shelfGeo = makeLatheProfile([
      [0, L.shelfY - 0.012 * S],
      [L.rShelf, L.shelfY - 0.012 * S],
      [L.rShelf + 0.008 * S, L.shelfY],
      [L.rShelf + 0.006 * S, L.shelfY + 0.012 * S],
      [L.rShelf - 0.006 * S, L.shelfY + 0.012 * S],
      [L.rShelf - 0.006 * S, L.shelfY + 0.004 * S],
      [0, L.shelfY + 0.004 * S]
    ], 26);
    const shelfMesh = markNamedPart(makeMesh('stand_lower_shelf', shelfGeo, matMetal));
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const galleryRail = makeMesh('shelf_gallery_rail', new THREE.TorusGeometry(L.rShelf, 0.005 * S, 8, 26), matTrim);
    galleryRail.rotation.x = Math.PI / 2;
    galleryRail.position.set(0, L.shelfY + 0.034 * S, 0);
    animGroup.add(galleryRail);

    for (let p = 0; p < 4; p++) {
      const pa = (p * Math.PI) / 2 + Math.PI / 4;
      makeStrutBetween(`shelf_gallery_post_${p + 1}`,
        [Math.cos(pa) * L.rShelf, L.shelfY + 0.006 * S, Math.sin(pa) * L.rShelf],
        [Math.cos(pa) * L.rShelf, L.shelfY + 0.035 * S, Math.sin(pa) * L.rShelf],
        0.0045 * S, matTrim, { parent: animGroup, embed: 0.004 * S }
      );
    }

    const fluteGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.024 * S, 0.006 * S], [0.0045 * S, 0.012 * S],
      [0.004 * S, 0.072 * S], [0.022 * S, 0.092 * S], [0.024 * S, 0.168 * S],
      [0.021 * S, 0.168 * S], [0.019 * S, 0.095 * S], [0, 0.082 * S]
    ], 16);
    const liqGeo = makeLatheProfile([
      [0, 0.086 * S], [0.018 * S, 0.098 * S], [0.020 * S, 0.145 * S], [0, 0.145 * S]
    ], 14);
    for (const [fi, fx, fz] of [[1, 0.068 * S, 0.042 * S], [2, -0.056 * S, 0.062 * S]]) {
      const flute = markNamedPart(makeMesh(`champagne_flute_${fi}`, fluteGeo, matFluteGlass, false));
      flute.position.set(fx, L.shelfY + 0.004 * S, fz);
      const liq = makeMesh(`champagne_flute_liquid_${fi}`, liqGeo, matChampagne, false);
      liq.position.set(fx, L.shelfY + 0.004 * S, fz);
      animGroup.add(flute, liq);
    }
    fluteGeo.dispose(); liqGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.cradleY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, iceBedY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('cup_slot', animGroup, [0, L.hasLowerShelf ? L.shelfY + 0.005 * S : L.cradleY, L.hasLowerShelf ? -0.075 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([padMesh, footMesh], {
    name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider([colMesh, bucketMesh], {
    name: 'col_stand_upper', type: 'capsule', parentNode: animGroup, layer: 'prop'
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