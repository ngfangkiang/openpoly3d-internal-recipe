// Asset: yellow_rubber_cable_ramp | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Heavy-duty hinged safety-yellow rubber cable protector ramp with interlocking dog-bone connectors,
// multi-channel cable bay, cat-eye reflectors, and articulated lid_pivot (hinge_mechanism).

export const meta = {
  id: 'yellow_rubber_cable_ramp',
  name: 'Yellow Rubber Cable Ramp',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'drive_over_ramp', 'modular_chainable', 'customizable_colorway'],
  sceneTags: ['construction', 'safety', 'industrial', 'cable', 'ramp', 'hazard', 'stage', 'roadwork'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the cable channel bay for laying power lines or utility pickups',
    top_stack: 'Top deck center of the hinged safety lid for small props or cones',
    slot_1: 'Left female interlocking dog-bone port for chaining adjacent cable ramps',
    slot_2: 'Right male interlocking dog-bone port for chaining adjacent cable ramps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hi_vis_orange', 'hazard_lime']
    },
    rampWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.80,
      max: 1.40,
      step: 0.05
    },
    channelCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasCables: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '3-Channel Safety Yellow',
      values: { colorway: 'safety_yellow', rampWidth: 1.00, channelCount: 3, hasCables: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Channel Empty',
      values: { colorway: 'safety_yellow', rampWidth: 0.80, channelCount: 2, hasCables: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 5-Channel Stage Feeder',
      values: { colorway: 'hi_vis_orange', rampWidth: 1.35, channelCount: 5, hasCables: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Roadwork Inspection',
      values: { colorway: 'safety_yellow', rampWidth: 1.05, channelCount: 3, hasCables: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 4-Channel Empty Lid',
      values: { colorway: 'hazard_lime', rampWidth: 1.20, channelCount: 4, hasCables: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'striped_road_barricade',
    'heavy_power_distro_box',
    'retractable_belt_stanchion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hi_vis_orange', 'hazard_lime'], 'safety_yellow');
  const rampWidth = clamp(options.rampWidth, 0.80, 1.40, 1.00);
  const channelCount = clampInt(options.channelCount, 2, 5, 3);
  const hasCables = options.hasCables !== undefined ? Boolean(options.hasCables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, rampWidth, channelCount, hasCables, openAmount, nightMode, scale: scaleVal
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
    safety_yellow: { lid: '#F4C41A', rubber: '#262A30', rubberTrim: '#343A42', steel: '#B8C4D0', reflector: '#FF9E2C', cableA: '#1E2228', cableB: '#E05A2B', cableC: '#2F6FD6' },
    hi_vis_orange: { lid: '#F06A1A', rubber: '#24282E', rubberTrim: '#363C44', steel: '#B8C4D0', reflector: '#FFD23F', cableA: '#1E2228', cableB: '#2F6FD6', cableC: '#3B8C5A' },
    hazard_lime:   { lid: '#B7E028', rubber: '#23282E', rubberTrim: '#323942', steel: '#B8C4D0', reflector: '#FF5A36', cableA: '#1E2228', cableB: '#F4C41A', cableC: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;

  const S = scaleVal;
  const baseW = rampWidth * S;
  const bayD = (0.14 + channelCount * 0.044) * S;
  const bayHalfD = bayD * 0.5;
  const flankRunD = 0.165 * S;
  const shoulderD = 0.028 * S;
  const rampD = bayD + flankRunD * 2;
  const halfD = rampD * 0.5;
  const baseH = 0.072 * S;
  const toeH = 0.016 * S;
  const floorThick = 0.016 * S;
  const lidH = 0.020 * S;
  const lidW = baseW - 0.014 * S;
  const lidD = bayD - 0.008 * S;
  const lidHingeY = baseH;
  const lidHingeZ = -bayHalfD;
  const slopeAngle = Math.atan2(baseH - toeH, flankRunD - shoulderD);
  const slopeLen = Math.hypot(flankRunD - shoulderD, baseH - toeH);
  const rKnuckle = 0.013 * S;
  const rPin = 0.006 * S;
  const L = strictLayout({
    S, baseW, bayD, bayHalfD, flankRunD, shoulderD, rampD, halfD,
    baseH, toeH, floorThick, lidH, lidW, lidD, lidHingeY, lidHingeZ,
    slopeAngle, slopeLen, rKnuckle, rPin, channelCount, hasCables: hasCables ? 1 : 0
  });

  const matRubber = makeMat('mat_ramp_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubberTrim = makeMat('mat_ramp_rubber_trim', 'secondary_trim', {
    color: pal.rubberTrim,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLidYellow = makeMat('mat_ramp_lid', 'cloth_accent', {
    color: pal.lid,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matReflector = makeMat('mat_ramp_reflector', 'emissive_core', {
    color: pal.reflector,
    roughness: 0.12,
    metalness: 0.15,
    emissive: pal.reflector,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: pal.reflector,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.reflector,
    nightEmissiveIntensity: 1.40
  });
  const matCableA = makeMat('mat_cable_jacket_a', 'secondary_trim', {
    color: pal.cableA, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matCableB = makeMat('mat_cable_jacket_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.48, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matCableC = makeMat('mat_cable_jacket_c', 'cloth_accent', {
    color: pal.cableC, roughness: 0.48, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    if (matByName.mat_ramp_lid) matByName.mat_ramp_lid.color.set(p.lid);
    if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
    if (matByName.mat_ramp_rubber_trim) matByName.mat_ramp_rubber_trim.color.set(p.rubberTrim);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
    if (matByName.mat_cable_jacket_a) matByName.mat_cable_jacket_a.color.set(p.cableA);
    if (matByName.mat_cable_jacket_b) matByName.mat_cable_jacket_b.color.set(p.cableB);
    if (matByName.mat_cable_jacket_c) matByName.mat_cable_jacket_c.color.set(p.cableC);
    if (matByName.mat_ramp_reflector) {
      matByName.mat_ramp_reflector.color.set(p.reflector);
      setDayEmissive(matByName.mat_ramp_reflector, p.reflector, 0.16);
      setNightEmissive(matByName.mat_ramp_reflector, p.reflector, 1.40);
    }
  });

  // Sloped front (+Z) and rear (-Z) heavy rubber flanks framing the hollow cable bay
  const frontFlankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [L.bayHalfD, 0],
      [L.halfD, 0],
      [L.halfD, L.toeH],
      [L.bayHalfD + L.shoulderD, L.baseH],
      [L.bayHalfD, L.baseH]
    ],
    L.baseW, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const frontFlank = markNamedPart(makeMesh('ramp_flank_front', frontFlankGeo, matRubber));
  animGroup.add(frontFlank);
  frontFlankGeo.dispose();

  const rearFlankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.halfD, 0],
      [-L.bayHalfD, 0],
      [-L.bayHalfD, L.baseH],
      [-L.bayHalfD - L.shoulderD, L.baseH],
      [-L.halfD, L.toeH]
    ],
    L.baseW, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const rearFlank = markNamedPart(makeMesh('ramp_flank_rear', rearFlankGeo, matRubber));
  animGroup.add(rearFlank);
  rearFlankGeo.dispose();

  // Channel bay floor tray (inset slightly on X to prevent end-face Z-fighting, embedded into flanks in Z)
  const floorGeo = makeRoundedBox(L.baseW - 0.016 * S, L.floorThick, L.bayD + 0.024 * S, 0.005 * S, 1, 2.5);
  const floorMesh = markNamedPart(makeMesh('ramp_channel_floor', floorGeo, matRubber));
  floorMesh.position.set(0, L.floorThick * 0.5 + 0.003 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // Internal rubber cable channel divider walls
  const divThick = 0.012 * S;
  const divH = L.baseH - L.floorThick - 0.008 * S;
  const slotPitchZ = (L.bayD - divThick * (L.channelCount - 1)) / L.channelCount;
  const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.020 * S, divH, divThick, 0.004 * S, 1, 2.6));
  for (let i = 1; i < L.channelCount; i++) {
    const zDiv = -L.bayHalfD + i * slotPitchZ + (i - 0.5) * divThick;
    const divMesh = makeMesh(`ramp_divider_${i}`, divGeo, matRubberTrim);
    divMesh.position.set(0, L.floorThick + divH * 0.5 + 0.002 * S, zDiv);
    animGroup.add(divMesh);
  }
  divGeo.dispose();

  // Interlocking dog-bone connectors (+X male lugs, -X female receiver blocks)
  const dogBoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.018 * S, -0.016 * S],
      [0.032 * S, -0.016 * S],
      [0.036 * S, -0.030 * S],
      [0.062 * S, -0.030 * S],
      [0.062 * S, 0.030 * S],
      [0.036 * S, 0.030 * S],
      [0.032 * S, 0.016 * S],
      [-0.018 * S, 0.016 * S]
    ],
    L.baseH * 0.58, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const femalePocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.62, 0.072 * S, 0.006 * S, 1, 2.6));
  for (const [ci, cz] of [[1, -L.bayHalfD - L.flankRunD * 0.36], [2, L.bayHalfD + L.flankRunD * 0.36]]) {
    const maleLug = markNamedPart(makeMesh(`connector_male_${ci}`, dogBoneGeo, matRubberTrim));
    maleLug.position.set(L.baseW * 0.5 - 0.006 * S, L.baseH * 0.32, cz);
    animGroup.add(maleLug);

    const femaleHousing = markNamedPart(makeMesh(`connector_female_${ci}`, femalePocketGeo, matRubberTrim));
    femaleHousing.position.set(-L.baseW * 0.5 + 0.010 * S, L.baseH * 0.34, cz);
    animGroup.add(femaleHousing);
  }
  dogBoneGeo.dispose();
  femalePocketGeo.dispose();

  // Anti-slip raised rubber tread bars + recessed cat-eye safety reflectors on both sloped flanks
  const slopeMidZ = L.bayHalfD + L.shoulderD + (L.flankRunD - L.shoulderD) * 0.5;
  const slopeMidY = (L.baseH + L.toeH) * 0.5;
  const treadStripW = Math.min(0.11 * S, L.baseW * 0.12);
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadStripW, 0.009 * S, L.slopeLen * 0.72, 0.003 * S, 1, 2.8));
  const reflFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.011 * S, 0.034 * S, 0.003 * S, 1, 2.8));
  const reflLensGeo = makeRoundedBox(0.058 * S, 0.008 * S, 0.020 * S, 0.002 * S, 1, 2.4);

  const treadXs = [-0.36, -0.12, 0.12, 0.36].map((f) => f * L.baseW);
  const reflXs = [-0.24, 0.24].map((f) => f * L.baseW);

  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    const rotX = sz * L.slopeAngle;
    const nY = Math.cos(L.slopeAngle);
    const nZ = sz * Math.sin(L.slopeAngle);

    for (const [ti, tx] of treadXs.entries()) {
      const tread = makeMesh(`ramp_tread_${sideTag}_${ti + 1}`, treadGeo, matRubberTrim);
      tread.position.set(tx, slopeMidY + nY * 0.0035 * S, sz * slopeMidZ + nZ * 0.0035 * S);
      tread.rotation.x = rotX;
      animGroup.add(tread);
    }

    for (const [ri, rx] of reflXs.entries()) {
      const housing = markNamedPart(makeMesh(`reflector_housing_${sideTag}_${ri + 1}`, reflFrameGeo, matSteel));
      housing.position.set(rx, slopeMidY + nY * 0.0035 * S, sz * slopeMidZ + nZ * 0.0035 * S);
      housing.rotation.x = rotX;
      animGroup.add(housing);

      const lens = makeMesh(`reflector_lens_${sideTag}_${ri + 1}`, reflLensGeo, matReflector, false);
      lens.position.set(rx, slopeMidY + nY * 0.0072 * S, sz * slopeMidZ + nZ * 0.0072 * S);
      lens.rotation.x = rotX;
      animGroup.add(lens);
    }
  }
  treadGeo.dispose();
  reflFrameGeo.dispose();
  reflLensGeo.dispose();

  // Molded underside side carry grip bars on rear flank shoulders
  const gripBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const [gi, gx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const grip = makeMesh(`carry_handle_${gi}`, gripBarGeo, matSteel);
    grip.position.set(gx, L.baseH - 0.012 * S, -L.bayHalfD - L.shoulderD * 0.55);
    animGroup.add(grip);
  }
  gripBarGeo.dispose();

  // Optional thick industrial power/stage cables running cleanly through each channel trough
  if (hasCables) {
    const cableMats = [matCableA, matCableB, matCableC, matCableA, matCableB];
    const rCable = Math.min(slotPitchZ * 0.34, (L.baseH - L.floorThick) * 0.36);
    const cableY = L.floorThick + 0.004 * S + rCable;
    const halfSpan = L.baseW * 0.5;
    const ferruleGeo = new THREE.CylinderGeometry(rCable * 1.18, rCable * 1.18, 0.026 * S, 10);
    ferruleGeo.rotateZ(Math.PI * 0.5);

    for (let i = 0; i < L.channelCount; i++) {
      const cz = -L.bayHalfD + (i + 0.5) * slotPitchZ + i * divThick;
      const outDropY = Math.max(rCable + 0.003 * S, cableY - 0.012 * S);
      const pts = [
        [-halfSpan - 0.11 * S, outDropY, cz + (i % 2 === 0 ? 0.006 : -0.006) * S],
        [-halfSpan - 0.03 * S, cableY, cz],
        [0, cableY, cz],
        [halfSpan + 0.03 * S, cableY, cz],
        [halfSpan + 0.11 * S, outDropY, cz + (i % 2 === 0 ? -0.006 : 0.006) * S]
      ];
      const cGeo = makeTaperedTube(pts, rCable, 16, 8, { profile: 'round', capEnds: true });
      const cableMesh = markNamedPart(makeMesh(`ramp_cable_${i + 1}`, cGeo, cableMats[i % cableMats.length]));
      animGroup.add(cableMesh);
      cGeo.dispose();

      for (const sx of [-1, 1]) {
        const ferrule = makeMesh(`cable_ferrule_${i + 1}_${sx > 0 ? 'r' : 'l'}`, ferruleGeo, matSteel);
        ferrule.position.set(sx * (halfSpan + 0.016 * S), cableY, cz);
        animGroup.add(ferrule);
      }
    }
    ferruleGeo.dispose();
  }

  // Hinged Safety-Yellow Lid (Zeroed Rest Pose on lid_pivot, preview angle sunk in lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.007 * S, 2, 2.4));
  const lidMesh = markNamedPart(makeMesh('ramp_lid', lidGeo, matLidYellow));
  lidMesh.position.set(0, L.lidH * 0.5, L.bayHalfD);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rear T-hinge knuckles + continuous steel hinge pin bridging lid to rear flank with zero gap
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.058 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const knuckleXs = [-0.36, -0.12, 0.12, 0.36].map((f) => f * L.lidW);
  for (const [ki, kx] of knuckleXs.entries()) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${ki + 1}`, knuckleGeo, matLidYellow);
    knuckle.position.set(kx, 0.002 * S, 0.004 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.lidW * 0.88, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('lid_hinge_pin', pinGeo, matSteel));
  hingePin.position.set(0, 0.002 * S, 0.004 * S);
  lidOffset.add(hingePin);
  pinGeo.dispose();

  // Raised longitudinal anti-slip traction rails along front & rear lid borders (leaves center clear for decal)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.42, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.6));
  for (const [rzIdx, rz] of [[1, L.bayHalfD - L.lidD * 0.39], [2, L.bayHalfD + L.lidD * 0.39]]) {
    for (const [rxIdx, rx] of [[1, -L.lidW * 0.24], [2, L.lidW * 0.24]]) {
      const rail = makeMesh(`lid_tread_${rzIdx}_${rxIdx}`, railGeo, matLidYellow);
      rail.position.set(rx, L.lidH + 0.002 * S, rz);
      lidOffset.add(rail);
    }
  }
  railGeo.dispose();

  // Front snap-latch tabs & central steel finger-pull affordance
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  for (const [li, lx] of [[1, -L.lidW * 0.28], [2, L.lidW * 0.28]]) {
    const latch = markNamedPart(makeMesh(`lid_latch_${li === 1 ? 'l' : 'r'}`, latchGeo, matRubberTrim));
    latch.position.set(lx, L.lidH * 0.5, L.bayD + 0.004 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.8));
  const fingerPull = markNamedPart(makeMesh('lid_finger_pull', pullGeo, matSteel));
  fingerPull.position.set(0, L.lidH * 0.52, L.bayD + 0.006 * S);
  lidOffset.add(fingerPull);
  pullGeo.dispose();

  // Crisp 512x128 top-deck hazard warning decal on unobstructed center of lidMesh
  const matWarningDecal = makeCanvasDecal('mat_lid_warning_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(4, 4, w - 8, h - 8);

    // Hazard diagonal chevron stripes on left and right margins
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(8, 8, 86, h - 16);
    ctx2d.rect(w - 94, 8, 86, h - 16);
    ctx2d.clip();
    ctx2d.fillStyle = '#F4C41A';
    for (let x = -h; x < w + h; x += 26) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 13, 0);
      ctx2d.lineTo(x - h * 0.65 + 13, h);
      ctx2d.lineTo(x - h * 0.65, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    // Inner yellow border frame
    ctx2d.strokeStyle = '#F4C41A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(102, 10, w - 204, h - 20);

    // High-voltage warning triangle + bolt icon
    const triX = 140;
    ctx2d.fillStyle = '#F4C41A';
    ctx2d.beginPath();
    ctx2d.moveTo(triX, 24);
    ctx2d.lineTo(triX + 26, h - 24);
    ctx2d.lineTo(triX - 26, h - 24);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.moveTo(triX + 3, 40);
    ctx2d.lineTo(triX - 8, 68);
    ctx2d.lineTo(triX + 1, 68);
    ctx2d.lineTo(triX - 5, 94);
    ctx2d.lineTo(triX + 10, 62);
    ctx2d.lineTo(triX + 1, 62);
    ctx2d.closePath();
    ctx2d.fill();

    // Bold safety text with explicit maxWidth
    ctx2d.fillStyle = '#F4C41A';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION • CABLES', w * 0.5 + 24, h * 0.42, w - 280);

    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX LOAD 12T  •  WATCH STEP', w * 0.5 + 24, h * 0.74, w - 280);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('lid_warning_decal', lidMesh, matWarningDecal, [L.lidW * 0.80, L.lidD * 0.54], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    alignToNormal: true,
    parent: lidOffset
  });

  // Strongly-bound sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.floorThick + (L.baseH - L.floorThick) * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.bayHalfD], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5, L.baseH * 0.34, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.5, L.baseH * 0.34, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider([frontFlank, rearFlank, floorMesh], {
    name: 'col_ramp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_ramp_lid',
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