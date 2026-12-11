// Asset: metal_ash_bucket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'metal_ash_bucket',
  name: 'Metal Ash Bucket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'customizable_colorway', 'destructible'],
  sceneTags: ['fireplace', 'coal', 'ash', 'bucket', 'container', 'iron', 'rustic'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside the bucket cavity, nestled on the ashes for coals or small items',
    rim_socket: 'On the upper lip rim of the bucket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'antique_brass', 'charcoal_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.35,
      max: 0.60,
      step: 0.05
    },
    hasAshAndCoal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.2,
      max: 1.2,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rustic Galvanized Bucket',
      values: { colorway: 'galvanized_steel', accentColor: '', bucketHeight: 0.45, hasAshAndCoal: true, handleAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Iron Pail',
      values: { colorway: 'charcoal_iron', accentColor: '', bucketHeight: 0.35, hasAshAndCoal: false, handleAngle: 0.8, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Antique Coal Scuttle',
      values: { colorway: 'antique_brass', accentColor: '', bucketHeight: 0.55, hasAshAndCoal: true, handleAngle: -0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Ember Pail',
      values: { colorway: 'charcoal_iron', accentColor: '#FF5500', bucketHeight: 0.48, hasAshAndCoal: true, handleAngle: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Slender Ash Bucket',
      values: { colorway: 'galvanized_steel', accentColor: '#D4A24C', bucketHeight: 0.60, hasAshAndCoal: false, handleAngle: 1.1, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'fireplace_shovel',
    'rustic_log_pile',
    'iron_fireplace_grate',
    'glowing_ember_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  // 1. Parse and clamp parameters
  const colorway = pick(options.colorway, ['galvanized_steel', 'antique_brass', 'charcoal_iron'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketHeight = clamp(options.bucketHeight, 0.35, 0.60, 0.45);
  const hasAshAndCoal = options.hasAshAndCoal !== undefined ? Boolean(options.hasAshAndCoal) : true;
  const handleAngle = clamp(options.handleAngle, -1.2, 1.2, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketHeight, hasAshAndCoal, handleAngle, nightMode, scale: scaleVal
  });

  // 2. Palette definitions
  const PALETTES = {
    galvanized_steel: { metal: '#A8B4C0', trim: '#7D8A97', ash: '#69727B', coal: '#2F3337', ember: '#FF5500' },
    antique_brass:    { metal: '#CBB27A', trim: '#8E774A', ash: '#5C5446', coal: '#282521', ember: '#FFAA00' },
    charcoal_iron:    { metal: '#3C4044', trim: '#242629', ash: '#7A8086', coal: '#1E2022', ember: '#FF3300' }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const emberHex = resolveHex(accentColor, pal.ember);

  // 3. Scale and layout calculations
  const S = scaleVal;
  const hBucket = bucketHeight * S;
  const rTop = 0.22 * S;
  const rBot = 0.16 * S;
  const rLip = rTop + 0.015 * S;
  const lipH = 0.02 * S;
  const baseRimH = 0.04 * S;
  
  const L = strictLayout({ S, hBucket, rTop, rBot, rLip, lipH, baseRimH });

  // 4. Create Material Specs
  const matMetal = makeMat('mat_bucket_metal', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88 });
  const matTrim = makeMat('mat_bucket_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
  const matAsh = makeMat('mat_bucket_ash', 'stone_mineral', { color: pal.ash, roughness: 0.90, metalness: 0.02 });
  const matCoal = makeMat('mat_bucket_coal', 'stone_mineral', { color: pal.coal, roughness: 0.82, metalness: 0.10 });
  const matEmber = makeMat('mat_bucket_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.20,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matWoodGrip = makeMat('mat_bucket_wood_grip', 'wood_natural', { color: '#825C3C', roughness: 0.70, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bucket_metal) matByName.mat_bucket_metal.color.set(p.metal);
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_bucket_ash) matByName.mat_bucket_ash.color.set(p.ash);
    if (matByName.mat_bucket_coal) matByName.mat_bucket_coal.color.set(p.coal);
    if (matByName.mat_bucket_ember) {
      matByName.mat_bucket_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bucket_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_bucket_ember, eHex, 1.65);
    }
  });

  // 5. Scaffold Bucket Geometry
  // Primary container build using watertight lathe profile (closed points at Y endpoints)
  const lathePoints = [
    [0.0, 0.0],
    [L.rBot, 0.0],
    [L.rBot, L.baseRimH],
    [L.rBot - 0.008 * S, L.baseRimH + 0.004 * S],
    [L.rBot - 0.008 * S, L.baseRimH + 0.012 * S], // Hollow foot recess floor
    [L.rBot, L.baseRimH + 0.016 * S],
    [L.rTop, L.hBucket - L.lipH],
    [L.rLip, L.hBucket - L.lipH],
    [L.rLip, L.hBucket],
    [L.rTop - 0.010 * S, L.hBucket],
    [L.rTop - 0.016 * S, L.hBucket - 0.012 * S], // Inward rolled top metal lip rim
    [L.rBot - 0.018 * S, L.baseRimH + 0.024 * S], // Hollow interior bucket skin wall
    [0.0, L.baseRimH + 0.024 * S]                 // Closed bucket bottom floor
  ];
  
  const bucketGeo = bakeConvexEdgeHighlight(makeLatheProfile(lathePoints, 18));
  const bucketMesh = markNamedPart(makeMesh('bucket_body', bucketGeo, matMetal));
  bucketMesh.position.set(0, 0, 0);
  animGroup.add(bucketMesh);

  // Ash and Glowing Ember / Coal Pile logic
  if (hasAshAndCoal) {
    const ashGeo = makeSmoothBlob(L.rTop * 0.90, {
      wSeg: 12, hSeg: 8, amp: 0.04 * S, freq: 3.0, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 15
    });
    const ashMesh = markNamedPart(makeMesh('bucket_ash_bed', ashGeo, matAsh));
    ashMesh.position.set(0, L.hBucket * 0.74, 0);
    animGroup.add(ashMesh);
    ashGeo.dispose();

    // Sculpted organic coals
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
    for (let i = 0; i < 6; i++) {
      const theta = (i / 6) * Math.PI * 2 + 0.3;
      const rad = L.rTop * 0.45 * (0.8 + 0.4 * Math.sin(i * 1.7));
      const cx = Math.cos(theta) * rad;
      const cz = Math.sin(theta) * rad;
      const cy = L.hBucket * 0.74 + (0.015 + 0.012 * Math.cos(i * 2.3)) * S;

      const coal = makeMesh(`bucket_coal_${i}`, coalGeo, matCoal);
      coal.position.set(cx, cy, cz);
      coal.rotation.set(0.5 * i, 0.9 * i, 0.3 * i);
      animGroup.add(coal);
    }
    coalGeo.dispose();

    // Hot glowing embers
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.018 * S, 0)));
    for (let j = 0; j < 3; j++) {
      const theta = (j / 3) * Math.PI * 2 - 0.5;
      const rad = L.rTop * 0.28;
      const ex = Math.cos(theta) * rad;
      const ez = Math.sin(theta) * rad;
      const ey = L.hBucket * 0.75 + 0.018 * S * Math.cos(j * 3.1);

      const ember = makeMesh(`bucket_ember_${j}`, emberGeo, matEmber, false);
      ember.position.set(ex, ey, ez);
      ember.rotation.set(1.2 * j, 0.4 * j, 0.8 * j);
      animGroup.add(ember);
    }
    emberGeo.dispose();
  }

  // Bracket mounts on sides (Ear pieces that anchor handle)
  const earPoints = [
    [-0.028 * S, 0.0],
    [0.028 * S, 0.0],
    [0.02 * S, 0.05 * S],
    [0.0, 0.065 * S],
    [-0.02 * S, 0.05 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPoints, 0.012 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));

  const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.018 * S, 8, 1);
  rivetGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const ear = makeMesh(`bucket_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matTrim);
    // Align flush to tapered bucket wall
    const angleX = 0.055; // Matching bucket side slope angle
    ear.rotation.y = sx > 0 ? 0 : Math.PI;
    ear.rotation.z = sx > 0 ? -angleX : angleX;
    ear.position.set(sx * (L.rTop - 0.008 * S), L.hBucket - 0.075 * S, 0);
    animGroup.add(ear);

    // Domed rivets for secure industrial construction
    const rivetUpper = makeMesh(`bucket_rivet_u_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
    rivetUpper.position.set(sx * (L.rTop - 0.012 * S), L.hBucket - 0.065 * S, 0);
    animGroup.add(rivetUpper);

    const rivetLower = makeMesh(`bucket_rivet_b_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
    rivetLower.position.set(sx * (L.rTop - 0.012 * S), L.hBucket - 0.09 * S, 0);
    animGroup.add(rivetLower);
  }
  earGeo.dispose();
  rivetGeo.dispose();

  // 6. Hinged Handle Assembly
  const handlePivotY = L.hBucket - 0.04 * S;
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, handlePivotY, 0], {
    role: 'handle_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-68, 68] },
    defaultOpenRatio: handleAngle
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_swing_offset', { rot: [0, 0, handleAngle] });

  // Draw wire arch handle using makeTaperedTube
  const archW = L.rTop * 1.08;
  const archH = L.hBucket * 0.52;
  const handlePoints = [];
  const steps = 16;
  for (let k = 0; k <= steps; k++) {
    const t = k / steps;
    const ang = Math.PI * t;
    const hx = Math.cos(ang) * archW;
    const hy = Math.sin(ang) * archH;
    handlePoints.push([hx, hy, 0.0]);
  }

  const wireGeo = makeTaperedTube(handlePoints, 0.008 * S, 16, 6, { profile: 'round' });
  const wireMesh = makeMesh('handle_wire_arch', wireGeo, matTrim);
  handleOffset.add(wireMesh);

  // Wooden grip sleeve nestled in center top of wire arch
  const gripPoints = [];
  const gripW = 0.12 * S;
  for (let m = 0; m <= 6; m++) {
    const gt = m / 6;
    const gx = -gripW * 0.5 + gt * gripW;
    gripPoints.push([gx, archH, 0]);
  }
  const gripRadii = [0.014 * S, 0.017 * S, 0.019 * S, 0.019 * S, 0.019 * S, 0.017 * S, 0.014 * S];
  const gripGeo = bakeConvexEdgeHighlight(makeTaperedTube(gripPoints, gripRadii, 6, 8, { profile: 'round' }));
  const gripMesh = makeMesh('handle_wooden_grip', gripGeo, matWoodGrip);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // Sockets for items/vfx
  addSocket('interior_socket', animGroup, [0, L.hBucket * 0.76, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('rim_socket', animGroup, [0, L.hBucket, L.rTop], [0, 0, 0], {
    accepts: ['pickup']
  });

  // Structural colliders
  addAutoCollider(animGroup, {
    name: 'col_bucket_hull',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}