// Asset: large_drainage_pipe | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2.0m concrete stormwater drainage outfall with hollow bell-and-spigot barrel,
// hinged iron security grate (door_l_pivot), scrolling caustic outflow, and optional safety beacon.

export const meta = {
  id: 'large_drainage_pipe',
  name: 'Large Drainage Pipe',
  pack: 'water_river',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'water_outfall', 'customizable_colorway'],
  sceneTags: ['water', 'river', 'drainage', 'pipe', 'culvert', 'sewer', 'modular', 'concrete'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular retaining-wall mating seam',
    snap_right: 'Right 2.0m modular retaining-wall mating seam',
    pipe_port: 'Rear drainage conduit coupling port at pipe centerline',
    top_stack: 'Top concrete headwall deck for props, pumps, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'storm_concrete',
      options: ['storm_concrete', 'mossy_culvert', 'industrial_oxide']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.2,
      min: 1.0,
      max: 1.4,
      step: 0.1
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.2,
      max: 2.8,
      step: 0.2
    },
    hasCatwalkAndBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Stormwater Outfall',
      values: {
        colorway: 'storm_concrete',
        accentColor: '',
        pipeDiameter: 1.2,
        wallHeight: 2.4,
        hasCatwalkAndBeacon: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Bare Culvert',
      values: {
        colorway: 'storm_concrete',
        accentColor: '',
        pipeDiameter: 1.0,
        wallHeight: 2.2,
        hasCatwalkAndBeacon: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Open Industrial Outfall',
      values: {
        colorway: 'industrial_oxide',
        accentColor: '',
        pipeDiameter: 1.4,
        wallHeight: 2.8,
        hasCatwalkAndBeacon: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Beacon Discharge',
      values: {
        colorway: 'storm_concrete',
        accentColor: '#FF9E2C',
        pipeDiameter: 1.2,
        wallHeight: 2.6,
        hasCatwalkAndBeacon: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mossy River Culvert',
      values: {
        colorway: 'mossy_culvert',
        accentColor: '#00E5FF',
        pipeDiameter: 1.3,
        wallHeight: 2.4,
        hasCatwalkAndBeacon: false,
        openAmount: 0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'concrete_river_channel',
    'industrial_sluice_gate',
    'cast_iron_manhole_riser',
    'stormwater_retention_basin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['storm_concrete', 'mossy_culvert', 'industrial_oxide'], 'storm_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeDiameter = clamp(options.pipeDiameter, 1.0, 1.4, 1.2);
  const wallHeight = clamp(options.wallHeight, 2.2, 2.8, 2.4);
  const hasCatwalkAndBeacon = options.hasCatwalkAndBeacon !== undefined ? Boolean(options.hasCatwalkAndBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pipeDiameter, wallHeight, hasCatwalkAndBeacon, openAmount, nightMode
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
    storm_concrete: {
      concrete: '#8A9199',
      trim: '#68707A',
      bore: '#4E5660',
      iron: '#3A414A',
      brass: '#D4A24C',
      water: '#4EA8C8',
      moss: '#4F7A48',
      beacon: '#FF9E2C'
    },
    mossy_culvert: {
      concrete: '#77827A',
      trim: '#58645B',
      bore: '#3F4A44',
      iron: '#323A3E',
      brass: '#C69748',
      water: '#3E9AA8',
      moss: '#467D42',
      beacon: '#00E5FF'
    },
    industrial_oxide: {
      concrete: '#7E7A74',
      trim: '#5E5750',
      bore: '#453F3A',
      iron: '#4C362E',
      brass: '#D99B38',
      water: '#4B8FA6',
      moss: '#5C6B42',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.storm_concrete;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const rInner = pipeDiameter * 0.5;
  const pipeWallThick = 0.11;
  const rOuter = rInner + pipeWallThick;
  const rBell = rOuter + 0.072;
  const apronH = 0.18;
  const corniceH = 0.20;
  const wallD = 0.44;
  const apronD = 1.62;
  const pipeCenterY = apronH + rOuter + 0.06;
  const zFront = 0.58;
  const zRear = -1.06;
  const rGrate = rInner - 0.025;

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    wallD,
    apronH,
    apronD,
    corniceH,
    rInner,
    pipeWallThick,
    rOuter,
    rBell,
    pipeCenterY,
    zFront,
    zRear,
    rGrate,
    hasCatwalkAndBeacon
  });

  const matConcrete = makeMat('mat_drain_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matTrim = makeMat('mat_drain_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.03,
    microKind: 'stone',
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matPipe = makeMat('mat_drain_pipe', 'stone_mineral', {
    color: pal.bore,
    roughness: 0.76,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_drain_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_drain_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_drain_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone'
  });

  const causticTex = makeVfxAlphaGradient('voronoi_caustics', {
    size: 128,
    wrap: 'repeat',
    seed: 19,
    colorRamp: ['#1F5F78', pal.water, '#8FE3F4', '#E6FBFF']
  });
  const matWater = makeMat('mat_drain_water', 'glass_clear', {
    color: pal.water,
    map: causticTex,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.84,
    depthWrite: false
  });
  registerMaterialEffect(matWater, { scrollUV: [0, 0.38] });

  const matBeacon = makeMat('mat_drain_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.storm_concrete;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_drain_concrete) matByName.mat_drain_concrete.color.set(p.concrete);
    if (matByName.mat_drain_trim) matByName.mat_drain_trim.color.set(p.trim);
    if (matByName.mat_drain_pipe) matByName.mat_drain_pipe.color.set(p.bore);
    if (matByName.mat_drain_iron) matByName.mat_drain_iron.color.set(p.iron);
    if (matByName.mat_drain_brass) matByName.mat_drain_brass.color.set(p.brass);
    if (matByName.mat_drain_moss) matByName.mat_drain_moss.color.set(p.moss);
    if (matByName.mat_drain_water) matByName.mat_drain_water.color.set(p.water);
    if (matByName.mat_drain_beacon) {
      matByName.mat_drain_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_drain_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_drain_beacon, bHex, 1.65);
    }
  });

  // 1. Concrete Spillway Apron Slab (exact 2.000m mating width along X)
  const apronGeo = makeRoundedBox(L.wallW, L.apronH, L.apronD, 0.012, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  });
  const apronMesh = markNamedPart(makeMesh('wall_apron_slab', apronGeo, matTrim));
  apronMesh.position.set(0, L.apronH * 0.5, 0.16);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.12, 0.78, 0.014, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const curb = makeMesh(`wall_apron_curb_${tag}`, curbGeo, matTrim);
    curb.position.set(sgn * 0.89, L.apronH + 0.052, 0.56);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  // 2. Concrete Retaining Headwall with True Circular Pipe Cutout (flat x = +-1.000m)
  const headwallH = L.wallH - L.apronH - L.corniceH;
  const holeSegs = 28;
  const holePts = [];
  const rHole = L.rInner + 0.03;
  const holeCenterLocalY = L.pipeCenterY - L.apronH;
  for (let i = 0; i < holeSegs; i++) {
    const ang = (i / holeSegs) * Math.PI * 2;
    holePts.push([Math.cos(ang) * rHole, holeCenterLocalY + Math.sin(ang) * rHole]);
  }
  const headwallGeo = makeBeveledExtrude(
    [[-1.0, 0], [1.0, 0], [1.0, headwallH], [-1.0, headwallH]],
    L.wallD,
    0,
    { axis: 'z', holes: [holePts] }
  );
  const headwallMesh = markNamedPart(makeMesh('wall_headwall_main', headwallGeo, matConcrete));
  headwallMesh.position.set(0, L.apronH, 0);
  headwallMesh.userData.aoOccluder = false;
  animGroup.add(headwallMesh);
  headwallGeo.dispose();

  // Top Coping Cap (exact 2.000m flat mating faces on X)
  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice_cap', corniceGeo, matTrim));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  // Flank Buttress Pilasters (strictly inboard of |x| <= 0.985m)
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, headwallH - 0.02, L.wallD + 0.09, 0.014, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const buttress = makeMesh(`wall_buttress_${tag}`, buttressGeo, matTrim);
    buttress.position.set(sgn * 0.89, L.apronH + headwallH * 0.5, 0.015);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // 3. Hero Hollow Thick-Walled Precast Drainage Pipe Barrel (Lathe around +Y rotated to +Z)
  const pipeProfile = [
    [L.rInner, L.zRear],
    [L.rOuter + 0.045, L.zRear],
    [L.rOuter + 0.045, L.zRear + 0.11],
    [L.rOuter, L.zRear + 0.13],
    [L.rOuter, -0.74],
    [L.rOuter + 0.036, -0.72],
    [L.rOuter + 0.036, -0.62],
    [L.rOuter, -0.60],
    [L.rOuter, -0.34],
    [L.rOuter + 0.036, -0.32],
    [L.rOuter + 0.036, -0.22],
    [L.rOuter, -0.20],
    [L.rOuter, 0.24],
    [L.rBell, 0.30],
    [L.rBell, L.zFront - 0.025],
    [L.rBell - 0.022, L.zFront],
    [L.rInner + 0.018, L.zFront],
    [L.rInner, L.zFront - 0.02],
    [L.rInner, L.zRear]
  ];
  const pipeGeo = makeLatheProfile(pipeProfile, 28, null, 38);
  const pipeMesh = markNamedPart(makeMesh('pipe_barrel_main', pipeGeo, matPipe));
  pipeMesh.rotation.x = Math.PI * 0.5;
  pipeMesh.position.set(0, L.pipeCenterY, 0);
  pipeMesh.userData.aoOccluder = false;
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  // Rear Concrete Pipe Cradle Saddles (Back-3/4 structural grounding)
  const cradleW = Math.min(L.rOuter * 1.92, 1.72);
  const cradleTopY = L.pipeCenterY - L.rOuter * 0.32;
  const cradlePts = [
    [-cradleW * 0.5, 0],
    [cradleW * 0.5, 0],
    [cradleW * 0.44, cradleTopY]
  ];
  const arcSteps = 10;
  for (let i = 0; i <= arcSteps; i++) {
    const a = -0.22 + (i / arcSteps) * (Math.PI + 0.44);
    const px = Math.cos(a) * (L.rOuter - 0.015);
    const py = L.pipeCenterY - Math.sin(a) * (L.rOuter - 0.015);
    if (py <= cradleTopY + 0.04) {
      cradlePts.push([px, Math.max(0.08, py)]);
    }
  }
  cradlePts.push([-cradleW * 0.44, cradleTopY]);
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.16, 0.012, {
    axis: 'z', cornerRadius: 0.012, bevelSegments: 1
  }));
  for (const [ci, cz] of [[1, -0.48], [2, -0.88]]) {
    const cradle = markNamedPart(makeMesh(`pipe_cradle_${ci}`, cradleGeo, matTrim));
    cradle.position.set(0, 0, cz);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // Heavy Iron Lifting Lugs on Front Pipe Bell Collar
  const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.032, 0.11, 0.008, 1, 2.8));
  const lugRingGeo = new THREE.TorusGeometry(0.042, 0.012, 8, 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ang = sgn * 0.52;
    const lx = Math.sin(ang) * (L.rBell - 0.012);
    const ly = L.pipeCenterY + Math.cos(ang) * (L.rBell - 0.012);
    const lugBase = makeMesh(`pipe_lug_base_${tag}`, lugBaseGeo, matIron);
    lugBase.position.set(lx, ly, 0.44);
    lugBase.rotation.z = -ang;
    animGroup.add(lugBase);

    const lugRing = makeMesh(`pipe_lug_ring_${tag}`, lugRingGeo, matIron);
    lugRing.position.set(Math.sin(ang) * (L.rBell + 0.025), L.pipeCenterY + Math.cos(ang) * (L.rBell + 0.025), 0.44);
    lugRing.rotation.y = Math.PI * 0.5;
    lugRing.rotation.x = -ang;
    animGroup.add(lugRing);
  }
  lugBaseGeo.dispose();
  lugRingGeo.dispose();

  // 4. Stylized Scrolling Water Outfall Stream & Spillway Cobbles
  const waterInvertY = L.pipeCenterY - L.rInner + 0.055;
  const waterW = L.rInner * 1.18;
  const waterInvertGeo = makeRoundedBox(waterW, 0.045, 1.56, 0.012, 1, 2.4);
  const waterInvert = markNamedPart(makeMesh('pipe_water_invert', waterInvertGeo, matWater, false));
  waterInvert.position.set(0, waterInvertY, -0.18);
  animGroup.add(waterInvert);
  waterInvertGeo.dispose();

  const waterCascadeH = Math.max(0.06, waterInvertY - (L.apronH + 0.02));
  const waterCascadeGeo = makeRoundedBox(waterW * 0.96, waterCascadeH + 0.03, 0.11, 0.022, 2, 2.3);
  const waterCascade = makeMesh('pipe_water_cascade', waterCascadeGeo, matWater, false);
  waterCascade.position.set(0, L.apronH + 0.02 + waterCascadeH * 0.5, L.zFront + 0.02);
  waterCascade.rotation.x = 0.28;
  animGroup.add(waterCascade);
  waterCascadeGeo.dispose();

  const waterApronGeo = makeRoundedBox(Math.min(waterW * 1.24, 1.52), 0.028, 0.44, 0.010, 1, 2.4);
  const waterApron = markNamedPart(makeMesh('pipe_water_apron', waterApronGeo, matWater, false));
  waterApron.position.set(0, L.apronH + 0.014, L.zFront + 0.20);
  animGroup.add(waterApron);
  waterApronGeo.dispose();

  const rockCoords = [
    [-0.72, L.apronH + 0.035, 0.72, 0.095, 1.3, 0.65, 1.1],
    [0.68, L.apronH + 0.032, 0.64, 0.085, 1.2, 0.60, 1.25],
    [-0.62, L.apronH + 0.026, 0.84, 0.068, 1.15, 0.58, 0.95]
  ];
  for (let i = 0; i < rockCoords.length; i++) {
    const [rx, ry, rz, rr, sx, sy, sz] = rockCoords[i];
    const rGeo = makeSmoothBlob(rr, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 });
    const rock = makeMesh(`spillway_rock_${i + 1}`, rGeo, i === 0 ? matMoss : matTrim);
    rock.position.set(rx, ry, rz);
    rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(rock);
    rGeo.dispose();
  }

  // 5. Hinged Heavy-Iron Security Grate (Zeroed door_l_pivot + door_open_offset)
  const hingeX = -L.rInner - 0.035;
  const hingeZ = L.zFront + 0.028;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.085, 0.075, 0.012, 1, 2.8));
  for (const [ki, ky] of [[1, L.pipeCenterY + L.rGrate * 0.44], [2, L.pipeCenterY - L.rGrate * 0.44]]) {
    const knuckle = makeMesh(`grate_hinge_knuckle_${ki}`, knuckleGeo, matIron);
    knuckle.position.set(hingeX - 0.015, ky, hingeZ - 0.02);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.pipeCenterY, hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });
  const grateCenterX = -hingeX;

  const grateRingGeo = new THREE.TorusGeometry(L.rGrate, 0.024, 8, 28);
  const grateRing = markNamedPart(makeMesh('grate_outer_ring', grateRingGeo, matIron));
  grateRing.position.set(grateCenterX, 0, 0);
  doorOff.add(grateRing);
  grateRingGeo.dispose();

  const barOffsets = [-0.66, -0.33, 0, 0.33, 0.66];
  for (let i = 0; i < barOffsets.length; i++) {
    const dx = barOffsets[i] * L.rGrate;
    const barLen = 2 * Math.sqrt(Math.max(0.02, L.rGrate * L.rGrate - dx * dx)) + 0.012;
    const barGeo = new THREE.CylinderGeometry(0.015, 0.015, barLen, 8);
    const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(grateCenterX + dx, 0, 0);
    doorOff.add(bar);
    barGeo.dispose();
  }

  for (const [bi, byFrac] of [[1, 0.36], [2, -0.36]]) {
    const dy = byFrac * L.rGrate;
    const spanLen = 2 * Math.sqrt(Math.max(0.02, L.rGrate * L.rGrate - dy * dy)) + 0.01;
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanLen, 0.032, 0.018, 0.005, 1, 2.8));
    const brace = makeMesh(`grate_cross_brace_${bi}`, braceGeo, matIron);
    brace.position.set(grateCenterX, dy, 0.020);
    doorOff.add(brace);
    braceGeo.dispose();
  }

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.095, 0.042, 0.010, 1, 2.8));
  const latch = markNamedPart(makeMesh('grate_latch_handle', latchGeo, matBrass));
  latch.position.set(grateCenterX + L.rGrate + 0.015, 0, 0.024);
  doorOff.add(latch);
  latchGeo.dispose();

  // 6. Optional Safety Catwalk Rail, Warning Beacon & Maintenance Ladder
  if (hasCatwalkAndBeacon) {
    const railBaseY = L.wallH;
    const railH = 0.72;
    const postGeo = new THREE.CylinderGeometry(0.022, 0.024, railH, 8);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.024, 0.09, 0.006, 1, 2.8));
    const postXs = [-0.88, 0.0, 0.88];
    for (let i = 0; i < postXs.length; i++) {
      const px = postXs[i];
      const flange = makeMesh(`rail_flange_${i + 1}`, flangeGeo, matIron);
      flange.position.set(px, railBaseY + 0.006, 0.14);
      animGroup.add(flange);

      const post = makeMesh(`rail_post_${i + 1}`, postGeo, matIron);
      post.position.set(px, railBaseY + railH * 0.5, 0.14);
      animGroup.add(post);
    }
    postGeo.dispose();
    flangeGeo.dispose();

    const railBarGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.80, 8);
    for (const [ri, ry] of [[1, railBaseY + railH - 0.03], [2, railBaseY + railH * 0.48]]) {
      const railBar = markNamedPart(makeMesh(`rail_bar_${ri}`, railBarGeo, matIron));
      railBar.rotation.z = Math.PI * 0.5;
      railBar.position.set(0, ry, 0.14);
      animGroup.add(railBar);
    }
    railBarGeo.dispose();

    // Asymmetric Warning Beacon on +X Post
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.055, 0.11, 0.012, 1, 2.8));
    const beaconBase = markNamedPart(makeMesh('beacon_housing', beaconBaseGeo, matIron));
    beaconBase.position.set(0.88, railBaseY + railH + 0.02, 0.14);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = new THREE.CylinderGeometry(0.038, 0.044, 0.095, 14);
    const beaconLens = markNamedPart(makeMesh('beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(0.88, railBaseY + railH + 0.088, 0.14);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCapGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.020, 14);
    const beaconCap = makeMesh('beacon_cap', beaconCapGeo, matBrass);
    beaconCap.position.set(0.88, railBaseY + railH + 0.140, 0.14);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    // Side Maintenance Ladder Rungs on Left (-X) Headwall Face
    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.024, 0.075, 0.008, 1, 2.6));
    for (let i = 0; i < 4; i++) {
      const ry = L.apronH + 0.38 + i * 0.38;
      if (ry < L.wallH - L.corniceH - 0.12) {
        const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matIron);
        rung.position.set(-0.82, ry, L.wallD * 0.5 + 0.055);
        animGroup.add(rung);
      }
    }
    rungGeo.dispose();
  }

  // 7. Industrial Stencil Decals (Front & Rear Headwall Polish)
  const matFrontDecal = makeCanvasDecal('mat_drain_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3138';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 10, 22);
      ctx2d.lineTo(x - 24, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OUTFALL 04', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.24, 0.022, 0.006, 1, 2.8));
  const signPlateY = Math.min(L.wallH - L.corniceH - 0.16, L.pipeCenterY + L.rBell + 0.16);
  const signPlate = markNamedPart(makeMesh('headwall_sign_plate', signPlateGeo, matIron));
  signPlate.position.set(0, signPlateY, L.wallD * 0.5 + 0.012);
  animGroup.add(signPlate);
  signPlateGeo.dispose();

  mountSurfaceDecal('headwall_front_decal', signPlate, matFrontDecal, [0.50, 0.21], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_drain_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#343B44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DN1200 STORM', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.18 });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.17, 0.020, 0.005, 1, 2.8));
  const rearPlate = makeMesh('headwall_rear_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, signPlateY, -L.wallD * 0.5 - 0.011);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('headwall_rear_decal', rearPlate, matRearDecal, [0.42, 0.14], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 8. Standard Modular Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('pipe_port', animGroup, [0, L.pipeCenterY, L.zRear], [0, Math.PI, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(headwallMesh, {
    name: 'col_headwall_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(pipeMesh, {
    name: 'col_pipe_barrel',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(apronMesh, {
    name: 'col_apron_slab',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}