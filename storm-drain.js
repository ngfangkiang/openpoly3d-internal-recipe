// Asset: storm_drain | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Curbside cast-iron storm drain & recessed concrete catch basin with hinged grate, curb throat hood, and optional safety cone.

export const meta = {
  id: 'storm_drain',
  name: 'Curbside Storm Drain',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'urban_infrastructure', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'urban', 'drain', 'sewer', 'grate', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed concrete catch basin for dropped items, keys, or water splash VFX',
    top_stack: 'Top center of hinged cast-iron grate for placing small street props or debris',
    slot_1: 'Curb top left corner for mounting road cones, warning lamps, or street markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_cast',
      options: ['municipal_cast', 'weathered_rust', 'hazard_industrial']
    },
    drainWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    barCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasSafetyCone: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Cast Drain',
      values: { colorway: 'municipal_cast', drainWidth: 0.96, barCount: 7, hasSafetyCone: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Drain',
      values: { colorway: 'weathered_rust', drainWidth: 0.72, barCount: 5, hasSafetyCone: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Industrial Catch Basin',
      values: { colorway: 'hazard_industrial', drainWidth: 1.24, barCount: 9, hasSafetyCone: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Maintenance Beacon',
      values: { colorway: 'hazard_industrial', drainWidth: 1.00, barCount: 7, hasSafetyCone: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Rusted Inspection Grate',
      values: { colorway: 'weathered_rust', drainWidth: 1.12, barCount: 8, hasSafetyCone: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cast_iron_manhole_cover',
    'street_traffic_cone',
    'municipal_fire_hydrant',
    'curbside_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, rand,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_cast', 'weathered_rust', 'hazard_industrial'], 'municipal_cast');
  const drainWidth = clamp(options.drainWidth, 0.72, 1.24, 0.96);
  const barCount = clampInt(options.barCount, 5, 9, 7);
  const hasSafetyCone = options.hasSafetyCone !== undefined ? Boolean(options.hasSafetyCone) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, drainWidth, barCount, hasSafetyCone, openAmount, nightMode, scale: scaleVal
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
    municipal_cast:    { concrete: '#8A919B', asphalt: '#363C45', iron: '#383F48', steel: '#9AA6B4', water: '#1E3A42', cone: '#EE6C2E', beacon: '#FF9E2C', leaf: '#C87432' },
    weathered_rust:    { concrete: '#7D7B74', asphalt: '#32353B', iron: '#5B4134', steel: '#7E766E', water: '#243530', cone: '#D95A2B', beacon: '#FF6B35', leaf: '#A85B28' },
    hazard_industrial: { concrete: '#7A838F', asphalt: '#2B3038', iron: '#2F3640', steel: '#B4C0CC', water: '#1A3446', cone: '#F2B830', beacon: '#00E5FF', leaf: '#B87A35' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_cast;

  const S = scaleVal;
  const basinW = drainWidth * S;
  const basinH = 0.30 * S;
  const basinD = 0.80 * S;
  const wallThick = 0.085 * S;
  const recessDepth = 0.21 * S;
  const basinFloorY = basinH - recessDepth;
  const apronW = basinW + 0.072 * S;
  const apronH = 0.055 * S;
  const apronD = basinD + 0.072 * S;
  const curbW = basinW + 0.032 * S;
  const curbH = 0.19 * S;
  const curbD = 0.22 * S;
  const curbEmbed = 0.014 * S;
  const curbCenterZ = -basinD * 0.5 - 0.012 * S + curbD * 0.5;
  const curbFrontZ = curbCenterZ + curbD * 0.5;
  const curbBackZ = curbCenterZ - curbD * 0.5;
  const curbTopY = basinH - curbEmbed + curbH;
  const capW = curbW + 0.018 * S;
  const capH = 0.064 * S;
  const capD = curbD + 0.018 * S;
  const capTopY = curbTopY + capH - 0.008 * S;
  const frameH = 0.030 * S;
  const frameRailW = 0.046 * S;
  const frameW = basinW - 0.044 * S;
  const frameBackZ = curbFrontZ + 0.012 * S;
  const frameFrontZ = basinD * 0.5 - 0.030 * S;
  const frameD = frameFrontZ - frameBackZ;
  const frameCenterZ = (frameBackZ + frameFrontZ) * 0.5;
  const grateThick = 0.026 * S;
  const grateW = frameW - frameRailW * 1.45;
  const grateHingeZ = frameBackZ + frameRailW * 0.55;
  const grateFrontZ = frameFrontZ - frameRailW * 0.55;
  const grateD = grateFrontZ - grateHingeZ;
  const grateHingeY = basinH + frameH * 0.56;
  const rBolt = 0.012 * S;
  const rPipe = 0.078 * S;
  const rConeBot = 0.058 * S;
  const rConeTop = 0.015 * S;

  const L = strictLayout({
    S, basinW, basinH, basinD, wallThick, recessDepth, basinFloorY,
    apronW, apronH, apronD, curbW, curbH, curbD, curbEmbed,
    curbCenterZ, curbFrontZ, curbBackZ, curbTopY,
    capW, capH, capD, capTopY,
    frameH, frameRailW, frameW, frameBackZ, frameFrontZ, frameD, frameCenterZ,
    grateThick, grateW, grateHingeZ, grateFrontZ, grateD, grateHingeY,
    rBolt, rPipe, rConeBot, rConeTop, barCount
  });

  const matConcrete = makeMat('mat_drain_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsphalt = makeMat('mat_drain_asphalt', 'primary_surface', {
    color: pal.asphalt, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matIron = makeMat('mat_drain_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_drain_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matWater = makeMat('mat_drain_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.24
  });
  const matVoid = makeMat('mat_drain_void', 'stone_mineral', {
    color: '#14181E', roughness: 0.92, metalness: 0.0
  });
  const matCone = makeMat('mat_drain_cone', 'cloth_accent', {
    color: pal.cone, roughness: 0.44, metalness: 0.04, microKind: 'rubber'
  });
  const matStripe = makeMat('mat_drain_stripe', 'secondary_trim', {
    color: '#F2F5F8', roughness: 0.36, metalness: 0.08
  });
  const matLeaf = makeMat('mat_drain_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02
  });
  const matBeacon = makeMat('mat_drain_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.14,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_cast;
    if (matByName.mat_drain_concrete) matByName.mat_drain_concrete.color.set(p.concrete);
    if (matByName.mat_drain_asphalt) matByName.mat_drain_asphalt.color.set(p.asphalt);
    if (matByName.mat_drain_iron) matByName.mat_drain_iron.color.set(p.iron);
    if (matByName.mat_drain_steel) matByName.mat_drain_steel.color.set(p.steel);
    if (matByName.mat_drain_water) matByName.mat_drain_water.color.set(p.water);
    if (matByName.mat_drain_cone) matByName.mat_drain_cone.color.set(p.cone);
    if (matByName.mat_drain_leaf) matByName.mat_drain_leaf.color.set(p.leaf);
    if (matByName.mat_drain_beacon) {
      matByName.mat_drain_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_drain_beacon, p.beacon, 0.16);
      setNightEmissive(matByName.mat_drain_beacon, p.beacon, 1.45);
    }
  });

  // Primary: Asphalt apron collar & hollow concrete catch basin
  const apronGeo = makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.014 * S, { segments: 2, smoothness: 2.4, taper: 0.96 });
  const apronMesh = markNamedPart(makeMesh('drain_apron_base', apronGeo, matAsphalt));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('drain_basin_body', basinGeo, matConcrete));
  basinMesh.position.set(0, L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Interior catch basin runoff water, silt shelf & culvert outlet pipe
  const waterGeo = makeRoundedBox(L.basinW - L.wallThick * 2.08, 0.018 * S, L.basinD - L.wallThick * 2.08, 0.006 * S, 1, 2.4);
  const waterMesh = markNamedPart(makeMesh('drain_water_pool', waterGeo, matWater));
  waterMesh.position.set(0, L.basinFloorY + 0.012 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const pipeCollarGeo = makeLatheProfile([
    [0, 0], [L.rPipe * 1.24, 0], [L.rPipe * 1.24, 0.036 * S], [L.rPipe * 1.06, 0.056 * S],
    [L.rPipe * 0.86, 0.056 * S], [L.rPipe * 0.86, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const pipeCollar = markNamedPart(makeMesh('drain_culvert_collar', pipeCollarGeo, matIron));
  pipeCollar.rotation.x = Math.PI * 0.5;
  pipeCollar.position.set(0, L.basinFloorY + L.rPipe * 0.92, -L.basinD * 0.5 + L.wallThick - 0.010 * S);
  animGroup.add(pipeCollar);
  pipeCollarGeo.dispose();

  const pipeVoidGeo = makeLatheProfile([
    [0, 0], [L.rPipe * 0.82, 0], [L.rPipe * 0.82, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const pipeVoid = makeMesh('drain_culvert_void', pipeVoidGeo, matVoid, false);
  pipeVoid.rotation.x = Math.PI * 0.5;
  pipeVoid.position.set(0, L.basinFloorY + L.rPipe * 0.92, -L.basinD * 0.5 + L.wallThick - 0.002 * S);
  animGroup.add(pipeVoid);
  pipeVoidGeo.dispose();

  // Rear concrete curb block with recessed throat inlet & coping cap
  const curbGeo = makeRecessedPanel(L.curbW, L.curbH, L.curbD, 0.052 * S, 0.058 * S, 0.014 * S, { upAxis: '+z' });
  const curbMesh = markNamedPart(makeMesh('drain_curb_hood', curbGeo, matConcrete));
  curbMesh.position.set(0, L.basinH - L.curbEmbed + L.curbH * 0.5, L.curbCenterZ);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const throatVoidGeo = makeRoundedBox(L.curbW - 0.13 * S, L.curbH - 0.11 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const throatVoid = makeMesh('drain_throat_shadow', throatVoidGeo, matVoid, false);
  throatVoid.position.set(0, L.basinH - L.curbEmbed + L.curbH * 0.5, L.curbFrontZ - 0.044 * S);
  animGroup.add(throatVoid);
  throatVoidGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016 * S, { segments: 2, smoothness: 2.5, taper: 0.97 }));
  const capMesh = markNamedPart(makeMesh('drain_curb_coping', capGeo, matConcrete));
  capMesh.position.set(0, L.curbTopY + L.capH * 0.5 - 0.008 * S, L.curbCenterZ);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Curb stencil decal on unobstructed coping front face
  const matStencilDecal = makeCanvasDecal('mat_drain_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3139';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(22, 24, 34, h - 48);
    ctx2d.fillStyle = '#2B3139';
    ctx2d.beginPath();
    ctx2d.arc(39, h * 0.5, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO DUMPING · STORM', w * 0.55, h * 0.52, w * 0.72);
  }, { width: 512, height: 128, roughness: 0.55, metalness: 0.08 });
  mountSurfaceDecal('drain_curb_stencil', capMesh, matStencilDecal, [L.capW * 0.56, L.capH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Curb front roadway reflector beacon (day/night focal affordance)
  const beaconBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.036 * S, 0.030 * S, 0.008 * S, 1, 2.6));
  const beaconHousing = markNamedPart(makeMesh('drain_beacon_housing', beaconBoxGeo, matSteel));
  beaconHousing.position.set(-L.capW * 0.36, L.curbTopY + L.capH * 0.44, L.curbFrontZ + 0.012 * S);
  animGroup.add(beaconHousing);
  beaconBoxGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.2));
  const beaconLens = markNamedPart(makeMesh('drain_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(-L.capW * 0.36, L.curbTopY + L.capH * 0.44, L.curbFrontZ + 0.026 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // Back-3/4 detail: galvanized curb tie-back straps, rivets & municipal asset plate
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.085 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const backPlate = markNamedPart(makeMesh('drain_rear_id_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.basinH + L.curbH * 0.42, L.curbBackZ - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.016 * S, 6)));
  for (const [idx, sx] of [-1, 1].entries()) {
    const strapX = sx * (L.curbW * 0.34);
    makeStrutBetween(
      `drain_rear_strap_${idx + 1}`,
      [strapX, L.basinH * 0.42, L.curbBackZ - 0.014 * S],
      [strapX, L.curbTopY - 0.020 * S, L.curbBackZ - 0.014 * S],
      [0.014 * S, 0.014 * S],
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    const backBolt = makeMesh(`drain_rear_bolt_${idx + 1}`, boltGeo, matSteel);
    backBolt.rotation.x = Math.PI * 0.5;
    backBolt.position.set(sx * 0.075 * S, L.basinH + L.curbH * 0.42, L.curbBackZ - 0.015 * S);
    animGroup.add(backBolt);
  }

  // Secondary: Heavy cast-iron seating frame & anchor bolts around top basin rim
  const frameSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailW, L.frameH, L.frameD, 0.008 * S, 1, 2.8));
  const frameEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.frameRailW * 2.02, L.frameH, L.frameRailW, 0.008 * S, 1, 2.8));
  for (const [idx, sx] of [-1, 1].entries()) {
    const sideRail = markNamedPart(makeMesh(`drain_frame_side_${idx === 0 ? 'r' : 'l'}`, frameSideGeo, matIron));
    sideRail.position.set(sx * (L.frameW * 0.5 - L.frameRailW * 0.5), L.basinH + L.frameH * 0.5 - 0.004 * S, L.frameCenterZ);
    animGroup.add(sideRail);
  }
  const frameFront = markNamedPart(makeMesh('drain_frame_front', frameEndGeo, matIron));
  frameFront.position.set(0, L.basinH + L.frameH * 0.5 - 0.004 * S, L.frameFrontZ - L.frameRailW * 0.5);
  animGroup.add(frameFront);
  const frameRear = markNamedPart(makeMesh('drain_frame_rear', frameEndGeo, matIron));
  frameRear.position.set(0, L.basinH + L.frameH * 0.5 - 0.004 * S, L.frameBackZ + L.frameRailW * 0.5);
  animGroup.add(frameRear);
  frameSideGeo.dispose();
  frameEndGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`drain_frame_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(
        sx * (L.frameW * 0.5 - L.frameRailW * 0.5),
        L.basinH + L.frameH + 0.002 * S,
        sz > 0 ? L.frameFrontZ - L.frameRailW * 0.5 : L.frameBackZ + L.frameRailW * 0.5
      );
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Twin heavy cast-iron hinge knuckles bridging rear frame to lid_pivot
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [0.022 * S, -0.028 * S], [0.024 * S, -0.020 * S],
    [0.024 * S, 0.020 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 12));
  for (const [idx, sx] of [-1, 1].entries()) {
    const knuckle = markNamedPart(makeMesh(`drain_hinge_knuckle_${idx === 0 ? 'r' : 'l'}`, knuckleGeo, matSteel));
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.grateW * 0.34), L.grateHingeY, L.grateHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Articulated hinged cast-iron grate (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.grateHingeY, L.grateHingeZ], {
    role: 'grate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const grateBorderW = 0.036 * S;
  const gSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateBorderW, L.grateThick, L.grateD, 0.006 * S, 1, 2.8));
  const gEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW - grateBorderW * 2.02, L.grateThick, grateBorderW, 0.006 * S, 1, 2.8));
  for (const [idx, sx] of [-1, 1].entries()) {
    const gSide = markNamedPart(makeMesh(`grate_rail_${idx === 0 ? 'r' : 'l'}`, gSideGeo, matIron));
    gSide.position.set(sx * (L.grateW * 0.5 - grateBorderW * 0.5), 0, L.grateD * 0.5);
    lidOffset.add(gSide);
  }
  const gRear = makeMesh('grate_rail_rear', gEndGeo, matIron);
  gRear.position.set(0, 0, grateBorderW * 0.5);
  lidOffset.add(gRear);
  const gFront = makeMesh('grate_rail_front', gEndGeo, matIron);
  gFront.position.set(0, 0, L.grateD - grateBorderW * 0.5);
  lidOffset.add(gFront);
  gSideGeo.dispose();
  gEndGeo.dispose();

  // Parametric cast-iron grate bars (adds/removes meshes via barCount)
  const innerW = L.grateW - grateBorderW * 2.1;
  const innerD = L.grateD - grateBorderW * 1.85;
  const barW = clamp(innerW / (L.barCount * 2.15), 0.018 * S, 0.034 * S, 0.024 * S);
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, L.grateThick * 0.92, innerD, 0.005 * S, 1, 2.6));
  for (let i = 0; i < L.barCount; i++) {
    const frac = (i + 0.5) / L.barCount;
    const bx = -innerW * 0.5 + frac * innerW;
    const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(bx, 0, L.grateD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  // Recessed transverse cross-ribs (stepped in Y thickness for zero coplanar Z-fighting)
  const crossRibGeo = makeRoundedBox(innerW + 0.010 * S, L.grateThick * 0.56, 0.020 * S, 0.004 * S, 1, 2.4);
  for (const [idx, zFrac] of [0.34, 0.66].entries()) {
    const rib = makeMesh(`grate_cross_rib_${idx + 1}`, crossRibGeo, matSteel);
    rib.position.set(0, -0.003 * S, L.grateD * zFrac);
    lidOffset.add(rib);
  }
  crossRibGeo.dispose();

  // Front pry-bar lift lug on grate
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0], [0.034 * S, 0], [0.026 * S, 0.024 * S], [-0.026 * S, 0.024 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const liftLug = markNamedPart(makeMesh('grate_lift_lug', lugGeo, matSteel));
  liftLug.position.set(0, L.grateThick * 0.25, L.grateD - grateBorderW * 0.5);
  lidOffset.add(liftLug);
  lugGeo.dispose();

  // Circular municipal foundry badge on front concrete rim
  const matFoundryDecal = makeCanvasDecal('mat_drain_foundry_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#333A42';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DPW', cx, cy - 12, w * 0.62);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STORM', cx, cy + 16, w * 0.64);
  }, { size: 128, clipCircle: true, roughness: 0.36, metalness: 0.45 });
  mountSurfaceDecal('drain_foundry_badge', capMesh, matFoundryDecal, [L.capD * 0.44, L.capD * 0.44], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-L.capW * 0.30, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional curbside mini safety cone & autumn leaf cluster (placed strictly behind grate hinge arc)
  if (hasSafetyCone) {
    const coneGroup = makeGroup('drain_safety_cone');
    const coneBaseH = 0.024 * S;
    const coneBodyH = 0.22 * S;
    const coneX = L.capW * 0.34;
    const coneZ = L.curbCenterZ;
    coneGroup.position.set(coneX, L.capTopY - 0.004 * S, coneZ);
    animGroup.add(coneGroup);

    const coneBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, coneBaseH, 0.145 * S, 0.010 * S, 1, 2.4));
    const coneBase = markNamedPart(makeMesh('safety_cone_base', coneBaseGeo, matAsphalt));
    coneBase.position.set(0, coneBaseH * 0.5, 0);
    coneGroup.add(coneBase);
    coneBaseGeo.dispose();

    const coneBodyGeo = makeLatheProfile([
      [0, 0], [L.rConeBot, 0], [L.rConeBot * 0.88, coneBodyH * 0.18],
      [L.rConeTop * 1.15, coneBodyH * 0.94], [L.rConeTop, coneBodyH], [0, coneBodyH]
    ], 16);
    const coneBody = markNamedPart(makeMesh('safety_cone_body', coneBodyGeo, matCone));
    coneBody.position.set(0, coneBaseH - 0.004 * S, 0);
    coneGroup.add(coneBody);
    coneBodyGeo.dispose();

    const stripeGeo = makeLatheProfile([
      [0, coneBodyH * 0.52], [L.rConeBot * 0.58, coneBodyH * 0.52],
      [L.rConeBot * 0.46, coneBodyH * 0.72], [0, coneBodyH * 0.72]
    ], 16);
    const coneStripe = makeMesh('safety_cone_stripe', stripeGeo, matStripe);
    coneStripe.position.set(0, coneBaseH - 0.004 * S, 0);
    coneGroup.add(coneStripe);
    stripeGeo.dispose();

    const strobeGeo = makeLatheProfile([
      [0, 0], [L.rConeTop * 1.05, 0], [L.rConeTop * 1.12, 0.022 * S],
      [L.rConeTop * 0.80, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const coneStrobe = makeMesh('safety_cone_strobe', strobeGeo, matBeacon, false);
    coneStrobe.position.set(0, coneBaseH + coneBodyH - 0.006 * S, 0);
    coneGroup.add(coneStrobe);
    strobeGeo.dispose();

    const leafGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.16, scaleZ: 0.95, seed: 11 });
    const leafSpots = [
      [-L.frameW * 0.34, L.basinH + L.frameH * 0.25, L.frameBackZ + 0.028 * S],
      [-L.frameW * 0.28, L.basinH + L.frameH * 0.28, L.frameBackZ + 0.056 * S],
      [L.frameW * 0.26, L.basinH + L.frameH * 0.24, L.frameFrontZ - 0.026 * S]
    ];
    for (const [li, pos] of leafSpots.entries()) {
      const leaf = makeMesh(`drain_leaf_${li + 1}`, leafGeo, matLeaf);
      leaf.position.set(pos[0], pos[1], pos[2]);
      leaf.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.04 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.grateThick * 0.5, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.capW * 0.30, L.capTopY, L.curbCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([apronMesh, basinMesh, curbMesh, capMesh], {
    name: 'col_drain_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_drain_grate',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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