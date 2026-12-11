// Asset: beechwood_rolling_pin | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan turned beechwood rolling pin with rotating barrel, brass ferrules, pastry rings & cradle rest.
export const meta = {
  id: 'beechwood_rolling_pin',
  name: 'Beechwood Rolling Pin',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'rotary_roller', 'customizable_colorway'],
  sceneTags: ['kitchen', 'baking', 'wood', 'beechwood', 'rolling_pin', 'culinary', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of rolling pin barrel for tabletop placement or character pickup',
    grip_l: 'Left ergonomic beechwood handle grip anchor',
    grip_r: 'Right ergonomic beechwood handle grip anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_beech',
      options: ['natural_beech', 'toasted_walnut', 'bakery_cherry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasThicknessRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCradleStand: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Beechwood Set',
      values: { colorway: 'natural_beech', accentColor: '', barrelLength: 0.28, hasThicknessRings: true, hasCradleStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastry Pin',
      values: { colorway: 'natural_beech', accentColor: '', barrelLength: 0.22, hasThicknessRings: false, hasCradleStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Baker Walnut Pin',
      values: { colorway: 'toasted_walnut', accentColor: '', barrelLength: 0.36, hasThicknessRings: true, hasCradleStand: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Hearthside Cherry Pin',
      values: { colorway: 'bakery_cherry', accentColor: '#FF9E2C', barrelLength: 0.30, hasThicknessRings: true, hasCradleStand: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Cradle Display Pin',
      values: { colorway: 'toasted_walnut', accentColor: '#3B8C5A', barrelLength: 0.26, hasThicknessRings: false, hasCradleStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'ceramic_flour_jar',
    'artisan_sourdough_loaf',
    'brass_pastry_cutter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_beech', 'toasted_walnut', 'bakery_cherry'], 'natural_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.22, 0.36, 0.28);
  const hasThicknessRings = options.hasThicknessRings !== undefined ? Boolean(options.hasThicknessRings) : true;
  const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasThicknessRings, hasCradleStand, nightMode, scale: scaleVal
  });

  const PALETTES = {
    natural_beech:  { wood: '#D8B07E', woodDark: '#A67848', brass: '#D4A24C', steel: '#B8C4D0', ring: '#C93B4B', rubber: '#3A414A', glow: '#FF9E2C' },
    toasted_walnut: { wood: '#8B5A32', woodDark: '#5A3A22', brass: '#E0B25A', steel: '#AEB9C6', ring: '#3B8C5A', rubber: '#2E333B', glow: '#FF9E2C' },
    bakery_cherry:  { wood: '#B46A44', woodDark: '#784028', brass: '#D8A64E', steel: '#BDC8D4', ring: '#2F6FD6', rubber: '#353A44', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_beech;
  const ringHex = resolveHex(accentColor, pal.ring);
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const S = scaleVal;
  const barrelLen = barrelLength * S;
  const halfBarrel = barrelLen * 0.5;
  const rBarrel = 0.034 * S;
  const rAxle = 0.0065 * S;
  const handleLen = 0.092 * S;
  const rHandleNeck = 0.0125 * S;
  const rHandleMax = 0.0195 * S;
  const rRingOuter = rBarrel + 0.0095 * S;
  const handleStartX = halfBarrel + 0.018 * S;
  const footH = 0.008 * S;
  const cradleLift = hasCradleStand ? 0.034 * S : (hasThicknessRings ? 0.010 * S : 0.0);
  const axleY = rBarrel + cradleLift;
  const cradleX = halfBarrel * 0.56;
  const cheekThick = 0.020 * S;
  const cradleHalfD = 0.056 * S;

  const L = strictLayout({
    S, barrelLen, halfBarrel, rBarrel, rAxle, handleLen, rHandleNeck, rHandleMax,
    rRingOuter, handleStartX, footH, cradleLift, axleY, cradleX, cheekThick, cradleHalfD
  });

  const matWood = makeMat('mat_beech_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_beech_trim_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.68, metalness: 0.03, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_ferrule', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_axle', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRing = makeMat('mat_pastry_ring', 'cloth_accent', {
    color: ringHex, roughness: 0.42, metalness: 0.04, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_cradle_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matEmblem = makeMat('mat_cap_emblem', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_beech;
    const rCol = rHex(applied.accentColor, p.ring);
    const gCol = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beech_wood) matByName.mat_beech_wood.color.set(p.wood);
    if (matByName.mat_beech_trim_wood) matByName.mat_beech_trim_wood.color.set(p.woodDark);
    if (matByName.mat_brass_ferrule) matByName.mat_brass_ferrule.color.set(p.brass);
    if (matByName.mat_steel_axle) matByName.mat_steel_axle.color.set(p.steel);
    if (matByName.mat_pastry_ring) matByName.mat_pastry_ring.color.set(rCol);
    if (matByName.mat_cradle_rubber) matByName.mat_cradle_rubber.color.set(p.rubber);
    if (matByName.mat_cap_emblem) {
      matByName.mat_cap_emblem.color.set(gCol);
      setDayEmissive(matByName.mat_cap_emblem, gCol, 0.0);
      setNightEmissive(matByName.mat_cap_emblem, gCol, 1.15);
    }
  });

  const rollerPivot = markNamedPart(mountPivotAtLocal('roller_pivot', animGroup, [0, L.axleY, 0], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const barrelGeo = makeLatheProfile([
    [0, -L.halfBarrel],
    [L.rBarrel * 0.72, -L.halfBarrel],
    [L.rBarrel * 0.90, -L.halfBarrel + 0.005 * S],
    [L.rBarrel, -L.halfBarrel + 0.013 * S],
    [L.rBarrel * 1.015, 0],
    [L.rBarrel, L.halfBarrel - 0.013 * S],
    [L.rBarrel * 0.90, L.halfBarrel - 0.005 * S],
    [L.rBarrel * 0.72, L.halfBarrel],
    [0, L.halfBarrel]
  ], 24);
  const barrelMesh = markNamedPart(makeMesh('rolling_pin_barrel', barrelGeo, matWood));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  rollerPivot.add(barrelMesh);
  barrelGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rBarrel * 0.66, -0.012 * S],
    [L.rBarrel * 0.78, -0.006 * S],
    [L.rBarrel * 0.78, 0.004 * S],
    [L.rBarrel * 0.54, 0.007 * S],
    [0, 0.007 * S]
  ], 18));

  const grooveBandGeo = makeLatheProfile([
    [0, -0.005 * S],
    [L.rBarrel * 1.012, -0.005 * S],
    [L.rBarrel * 1.026, 0],
    [L.rBarrel * 1.012, 0.005 * S],
    [0, 0.005 * S]
  ], 24);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const collar = makeMesh(`barrel_end_collar_${sideTag}`, collarGeo, matBrass);
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(sx * L.halfBarrel, 0, 0);
    rollerPivot.add(collar);

    const band = makeMesh(`barrel_groove_band_${sideTag}`, grooveBandGeo, matWoodDark);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(sx * (L.halfBarrel - 0.026 * S), 0, 0);
    rollerPivot.add(band);
  }
  collarGeo.dispose();
  grooveBandGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_barrel_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.24);
    ctx2d.lineTo(w - 28, h * 0.24);
    ctx2d.stroke();
    const tickCount = 12;
    for (let i = 0; i <= tickCount; i++) {
      const tx = 32 + ((w - 64) * i) / tickCount;
      const major = i % 3 === 0;
      ctx2d.lineWidth = major ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.24);
      ctx2d.lineTo(tx, h * (major ? 0.48 : 0.37));
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BEECHWOOD · ARTISAN BAKE', w * 0.5, h * 0.74, w - 72);
  }, { width: 512, height: 128, roughness: 0.70, metalness: 0.02 });

  mountSurfaceDecal('barrel_ruler_decal', barrelMesh, matRulerDecal, [L.barrelLen * 0.58, L.rBarrel * 0.92], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    conformToSurface: 'auto',
    conformSegX: 12,
    conformSegY: 6,
    parent: rollerPivot
  });

  if (hasThicknessRings) {
    const pastryRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.007 * S],
      [L.rBarrel * 0.96, -0.007 * S],
      [L.rRingOuter * 0.96, -0.006 * S],
      [L.rRingOuter, -0.002 * S],
      [L.rRingOuter, 0.002 * S],
      [L.rRingOuter * 0.96, 0.006 * S],
      [L.rBarrel * 0.96, 0.007 * S],
      [0, 0.007 * S]
    ], 24));
    const lockNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.004 * S],
      [L.rBarrel * 0.62, -0.004 * S],
      [L.rBarrel * 0.62, 0.005 * S],
      [L.rBarrel * 0.44, 0.007 * S],
      [0, 0.007 * S]
    ], 8));
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.009 * S, 0.011 * S, 0.0025 * S, 1, 2.5));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const ringX = sx * (L.halfBarrel - 0.013 * S);
      const pRing = markNamedPart(makeMesh(`thickness_ring_${sideTag}`, pastryRingGeo, matRing));
      pRing.rotation.z = -Math.PI * 0.5;
      pRing.position.set(ringX, 0, 0);
      rollerPivot.add(pRing);

      const lockNut = makeMesh(`thickness_lock_nut_${sideTag}`, lockNutGeo, matBrass);
      lockNut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      lockNut.position.set(sx * (L.halfBarrel + 0.005 * S), 0, 0);
      rollerPivot.add(lockNut);

      for (const [li, sy] of [[1, 1], [2, -1]]) {
        const lug = makeMesh(`thickness_ring_lug_${sideTag}_${li}`, lugGeo, matRing);
        lug.position.set(ringX, sy * (L.rRingOuter - 0.001 * S), 0);
        rollerPivot.add(lug);
      }
    }
    pastryRingGeo.dispose();
    lockNutGeo.dispose();
    lugGeo.dispose();
  }

  const axleSpanHalf = L.handleStartX + L.handleLen * 0.80;
  const axleGeo = makeLatheProfile([
    [0, -axleSpanHalf],
    [L.rAxle, -axleSpanHalf],
    [L.rAxle, axleSpanHalf],
    [0, axleSpanHalf]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('axle_rod', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.axleY, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAxle * 2.15, 0],
    [L.rAxle * 2.15, 0.007 * S],
    [0, 0.007 * S]
  ], 14));

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandleNeck * 0.96, 0],
    [L.rHandleNeck * 1.18, 0.004 * S],
    [L.rHandleNeck * 1.18, 0.015 * S],
    [L.rHandleNeck * 1.02, 0.018 * S],
    [0, 0.018 * S]
  ], 16));

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandleNeck, 0],
    [L.rHandleNeck * 0.94, L.handleLen * 0.14],
    [L.rHandleMax * 0.88, L.handleLen * 0.36],
    [L.rHandleMax, L.handleLen * 0.58],
    [L.rHandleMax * 0.94, L.handleLen * 0.78],
    [L.rHandleMax * 0.74, L.handleLen * 0.92],
    [L.rHandleMax * 0.45, L.handleLen * 0.98],
    [0, L.handleLen]
  ], 20);

  const gripBandGeo = makeLatheProfile([
    [0, -0.0045 * S],
    [L.rHandleMax * 0.94, -0.0045 * S],
    [L.rHandleMax * 0.99, 0],
    [L.rHandleMax * 0.94, 0.0045 * S],
    [0, 0.0045 * S]
  ], 20);

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [L.rHandleMax * 0.54, -0.004 * S],
    [L.rHandleMax * 0.58, 0.002 * S],
    [L.rHandleMax * 0.42, 0.007 * S],
    [0, 0.008 * S]
  ], 14));

  const emblemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 0)));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

    const washer = makeMesh(`bearing_washer_${sideTag}`, washerGeo, matSteel);
    washer.rotation.z = rotZ;
    washer.position.set(sx * (L.halfBarrel + 0.004 * S), L.axleY, 0);
    animGroup.add(washer);

    const ferrule = makeMesh(`handle_ferrule_${sideTag}`, ferruleGeo, matBrass);
    ferrule.rotation.z = rotZ;
    ferrule.position.set(sx * (L.halfBarrel + 0.010 * S), L.axleY, 0);
    animGroup.add(ferrule);

    const handle = markNamedPart(makeMesh(`handle_grip_${sideTag}`, handleGeo, matWood));
    handle.rotation.z = rotZ;
    handle.position.set(sx * L.handleStartX, L.axleY, 0);
    animGroup.add(handle);

    const gripBand = makeMesh(`handle_grip_band_${sideTag}`, gripBandGeo, matWoodDark);
    gripBand.rotation.z = rotZ;
    gripBand.position.set(sx * (L.handleStartX + L.handleLen * 0.28), L.axleY, 0);
    animGroup.add(gripBand);

    const cap = makeMesh(`handle_cap_${sideTag}`, capGeo, matBrass);
    cap.rotation.z = rotZ;
    cap.position.set(sx * (L.handleStartX + L.handleLen - 0.002 * S), L.axleY, 0);
    animGroup.add(cap);

    const emblem = makeMesh(`handle_emblem_${sideTag}`, emblemGeo, matEmblem, false);
    emblem.position.set(sx * (L.handleStartX + L.handleLen + 0.0055 * S), L.axleY, 0);
    animGroup.add(emblem);
  }
  washerGeo.dispose();
  ferruleGeo.dispose();
  handleGeo.dispose();
  gripBandGeo.dispose();
  capGeo.dispose();
  emblemGeo.dispose();

  const cradleNodes = [];
  if (hasCradleStand) {
    const saddleR = L.rBarrel + 0.001 * S;
    const saddleTopY = L.axleY - saddleR * 0.25;
    const cheekBotY = L.footH;
    const cheekPts = [
      [-L.cradleHalfD, cheekBotY],
      [L.cradleHalfD, cheekBotY],
      [L.cradleHalfD * 0.88, saddleTopY]
    ];
    const arcSegs = 10;
    for (let i = 0; i <= arcSegs; i++) {
      const ang = (Math.PI * i) / arcSegs;
      const cz = Math.cos(ang) * saddleR;
      const cy = L.axleY - Math.sin(ang) * saddleR;
      cheekPts.push([cz, cy]);
    }
    cheekPts.push([-L.cradleHalfD * 0.88, saddleTopY]);

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.003 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }));

    const railLen = L.cradleX * 2 + L.cheekThick * 0.55;
    const railGeo = makeRoundedBox(railLen, 0.017 * S, 0.014 * S, 0.003 * S, 2, roleProfile.edgeStyle === 'crisp_faceted' ? 2.6 : 2.35);
    const footGeo = makeRoundedBox(0.022 * S, L.footH + 0.003 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const dowelGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.006 * S, 8);

    const railY = L.footH + 0.013 * S;
    const railZ = L.cradleHalfD * 0.62;

    const railFront = markNamedPart(makeMesh('cradle_rail_front', railGeo, matWoodDark));
    railFront.position.set(0, railY, railZ);
    const railRear = makeMesh('cradle_rail_rear', railGeo, matWoodDark);
    railRear.position.set(0, railY, -railZ);
    animGroup.add(railFront, railRear);
    cradleNodes.push(railFront, railRear);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const cheek = markNamedPart(makeMesh(`cradle_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * L.cradleX, 0, 0);
      animGroup.add(cheek);
      cradleNodes.push(cheek);

      for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
        const foot = makeMesh(`cradle_foot_${sideTag}_${zTag}`, footGeo, matRubber);
        foot.position.set(sx * L.cradleX, L.footH * 0.5, sz * (L.cradleHalfD * 0.72));
        animGroup.add(foot);
        cradleNodes.push(foot);

        const dowel = makeMesh(`cradle_dowel_${sideTag}_${zTag}`, dowelGeo, matBrass);
        dowel.rotation.z = Math.PI * 0.5;
        dowel.position.set(sx * (L.cradleX + L.cheekThick * 0.5 + 0.001 * S), railY, sz * railZ);
        animGroup.add(dowel);
      }
    }
    cheekGeo.dispose();
    railGeo.dispose();
    footGeo.dispose();
    dowelGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('cradle_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.6)), matBrass));
    mountOnBounds(plaqueBezel, railFront, '+z', 0.003 * S, [0, 0, 0], animGroup);
    cradleNodes.push(plaqueBezel);

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2818';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B25A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F6DFB0';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BOULANGERIE · NO. 01', w * 0.5, h * 0.52, w - 40);
    }, {
      width: 384, height: 96, roughness: 0.30, metalness: 0.25,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
      nightUseAccent: true
    });
    mountSurfaceDecal('cradle_plaque_face', plaqueBezel, matPlaqueDecal, [0.076 * S, 0.016 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.axleY, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('grip_l', animGroup, [L.handleStartX + L.handleLen * 0.5, L.axleY, 0], [0, 0, 0], { accepts: ['tool'] });
  addSocket('grip_r', animGroup, [-(L.handleStartX + L.handleLen * 0.5), L.axleY, 0], [0, 0, 0], { accepts: ['tool'] });

  addAutoCollider([rollerPivot, axleMesh], {
    name: 'col_rolling_pin_main',
    type: 'capsule',
    axis: 'x',
    parentNode: animGroup,
    layer: 'pickup'
  });
  if (hasCradleStand && cradleNodes.length > 0) {
    addAutoCollider(cradleNodes, {
      name: 'col_cradle_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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