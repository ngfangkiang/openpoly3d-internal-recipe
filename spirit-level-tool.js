// Asset: spirit_level_tool | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Box-beam precision spirit level with top-read center vial, plumb vials, optional 360° angle dial, and backlit LED mode.
export const meta = {
  id: 'spirit_level_tool',
  name: 'Spirit Level Tool',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'precision_measuring_tool', 'customizable_colorway', 'backlit_vials'],
  sceneTags: ['workshop', 'carpentry', 'tool', 'spirit_level', 'measuring', 'crafting', 'construction'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_center: 'Center body grip point for hand-held tool mounting',
    top_stack: 'Top milled reference edge for resting pencils or small markers',
    hang_hole: 'Left end-cap suspension grommet for workshop pegboard hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'workshop_red', 'anodized_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.45,
      max: 1.10,
      step: 0.05
    },
    hasGripHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAngleDial: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Yellow Box Level',
      values: { colorway: 'safety_yellow', accentColor: '', beamLength: 0.72, hasGripHandles: true, hasAngleDial: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Torpedo Level',
      values: { colorway: 'workshop_red', accentColor: '', beamLength: 0.45, hasGripHandles: false, hasAngleDial: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Mason Beam Level',
      values: { colorway: 'anodized_teal', accentColor: '', beamLength: 1.10, hasGripHandles: true, hasAngleDial: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'LED Backlit Inspection Level',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', beamLength: 0.75, hasGripHandles: true, hasAngleDial: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Contractor Dual-Plumb Level',
      values: { colorway: 'workshop_red', accentColor: '#FF9E2C', beamLength: 0.90, hasGripHandles: true, hasAngleDial: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carpenter_claw_hammer',
    'retractable_tape_measure',
    'wooden_workshop_toolbox',
    'carpenter_try_square'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'workshop_red', 'anodized_teal'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 0.45, 1.10, 0.72);
  const hasGripHandles = options.hasGripHandles !== undefined ? Boolean(options.hasGripHandles) : true;
  const hasAngleDial = options.hasAngleDial !== undefined ? Boolean(options.hasAngleDial) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, hasGripHandles, hasAngleDial, nightMode, scale: scaleVal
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
    safety_yellow: { body: '#E8B828', rubber: '#262B33', rail: '#C2CCD6', housing: '#343B46', brass: '#D4A24C', fluid: '#9BFF2E' },
    workshop_red:  { body: '#C93B44', rubber: '#242930', rail: '#C0C9D4', housing: '#323842', brass: '#D6A64E', fluid: '#A6FF3B' },
    anodized_teal: { body: '#2B8A8E', rubber: '#232830', rail: '#C5CFD8', housing: '#303742', brass: '#D9AA52', fluid: '#5CF2C8' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const fluidHex = resolveHex(accentColor, pal.fluid);

  const S = scaleVal;
  const beamL = beamLength * S;
  const beamH = 0.104 * S;
  const beamD = 0.048 * S;
  const capW = 0.046 * S;
  const capOverhang = 0.007 * S;
  const capH = beamH + capOverhang * 2;
  const capD = beamD + capOverhang * 2;
  const centerY = capH * 0.5;
  const innerL = beamL - capW * 1.62;
  const railL = beamL - capW * 1.74;
  const railH = 0.013 * S;
  const railD = beamD + 0.008 * S;
  const centerVialW = 0.098 * S;
  const centerVialH = 0.044 * S;
  const outerVialX = innerL * 0.5 - 0.054 * S;
  const rDial = 0.036 * S;
  const rVial = 0.0105 * S;
  const rFluid = 0.0082 * S;
  const rBubble = 0.0052 * S;
  const rBolt = 0.0065 * S;
  const rGrommet = 0.014 * S;
  const rMagnet = 0.012 * S;
  const gripSpanMax = Math.max(0.052 * S, (outerVialX - 0.046 * S) - (centerVialW * 0.5 + 0.014 * S));
  const gripW = Math.min(0.116 * S, gripSpanMax);
  const gripH = 0.052 * S;
  const gripX = (centerVialW * 0.5 + (outerVialX - 0.044 * S)) * 0.5;
  const rulerSideL = Math.max(0.075 * S, railL * 0.5 - centerVialW * 0.5 - 0.018 * S);
  const rulerOffX = centerVialW * 0.5 + 0.010 * S + rulerSideL * 0.5;

  const L = strictLayout({
    S, beamL, beamH, beamD, capW, capOverhang, capH, capD, centerY,
    innerL, railL, railH, railD, centerVialW, centerVialH, outerVialX,
    rDial, rVial, rFluid, rBubble, rBolt, rGrommet, rMagnet,
    gripW, gripH, gripX, rulerSideL, rulerOffX,
    hasGripHandles, hasAngleDial
  });

  const matBody = makeMat('mat_level_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.32, hdrMetalness: 0.58,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_level_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matRail = makeMat('mat_level_rail', 'metal_hardware', {
    color: pal.rail, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matHousing = makeMat('mat_level_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.46, metalness: 0.40, hdrMetalness: 0.68
  });
  const matBrass = makeMat('mat_level_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#DFF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFluid = makeMat('mat_vial_fluid', 'emissive_core', {
    color: fluidHex, roughness: 0.14, metalness: 0.06,
    emissive: fluidHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: fluidHex, dayEmissiveIntensity: 0.22,
    nightEmissive: fluidHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_vial_bubble', 'primary_surface', {
    color: '#F4FBFF', roughness: 0.09, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const fHex = rHex(applied.accentColor, p.fluid);
    if (matByName.mat_level_body) matByName.mat_level_body.color.set(p.body);
    if (matByName.mat_level_rubber) matByName.mat_level_rubber.color.set(p.rubber);
    if (matByName.mat_level_rail) matByName.mat_level_rail.color.set(p.rail);
    if (matByName.mat_level_housing) matByName.mat_level_housing.color.set(p.housing);
    if (matByName.mat_level_brass) matByName.mat_level_brass.color.set(p.brass);
    if (matByName.mat_vial_fluid) {
      matByName.mat_vial_fluid.color.set(fHex);
      setDayEmissive(matByName.mat_vial_fluid, fHex, 0.22);
      setNightEmissive(matByName.mat_vial_fluid, fHex, 1.45);
    }
  });

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.innerL, L.beamH - L.railH * 1.15, L.beamD, 0.008 * S, 2, roleProfile.smoothness
  ));
  const bodyMesh = markNamedPart(makeMesh('level_beam_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.centerY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railL, L.railH, L.railD, 0.004 * S, 2, 2.6));
  const railTop = markNamedPart(makeMesh('level_rail_top', railGeo, matRail));
  railTop.position.set(0, L.centerY + L.beamH * 0.5 - L.railH * 0.5, 0);
  animGroup.add(railTop);

  const railBot = markNamedPart(makeMesh('level_rail_bottom', railGeo, matRail));
  railBot.position.set(0, L.centerY - L.beamH * 0.5 + L.railH * 0.5, 0);
  animGroup.add(railBot);
  railGeo.dispose();

  const ribGeo = makeRoundedBox(L.railL - 0.016 * S, 0.009 * S, 0.007 * S, 0.0025 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rib = makeMesh(`level_rib_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'b'}`, ribGeo, matBody);
      rib.position.set(0, L.centerY + sy * (L.beamH * 0.30), sz * (L.beamD * 0.5 + 0.0025 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.011 * S, 2, 2.35));
  const bumperBandGeo = makeRoundedBox(0.009 * S, L.capH + 0.004 * S, L.capD + 0.004 * S, 0.003 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.008 * S, lodSeg(6, 6));
  boltGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const capX = sx * (L.beamL * 0.5 - L.capW * 0.5);
    const cap = markNamedPart(makeMesh(`level_end_cap_${sideTag}`, capGeo, matRubber));
    cap.position.set(capX, L.centerY, 0);
    animGroup.add(cap);

    for (const [bi, bOff] of [[1, -0.008 * S], [2, 0.008 * S]]) {
      const band = makeMesh(`level_cap_rib_${sideTag}_${bi}`, bumperBandGeo, matHousing);
      band.position.set(capX + sx * bOff, L.centerY, 0);
      animGroup.add(band);
    }

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`level_cap_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(capX - sx * (L.capW * 0.24), L.centerY + L.beamH * 0.26, sz * (L.capD * 0.5 + 0.001 * S));
      animGroup.add(bolt);
    }
  }
  capGeo.dispose();
  bumperBandGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0045 * S, lodSeg(8, 6), lodSeg(16, 10));
  const hangGrommet = markNamedPart(makeMesh('level_hang_grommet_l', grommetGeo, matBrass));
  hangGrommet.position.set(-(L.beamL * 0.5 - L.capW * 0.44), L.centerY - L.beamH * 0.16, 0);
  animGroup.add(hangGrommet);
  grommetGeo.dispose();

  const magPadGeo = new THREE.CylinderGeometry(L.rMagnet, L.rMagnet, 0.005 * S, lodSeg(12, 8));
  const magRingGeo = new THREE.TorusGeometry(L.rMagnet * 1.05, 0.0028 * S, lodSeg(6, 6), lodSeg(14, 10));
  magRingGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const mx = sx * Math.min(L.railL * 0.34, L.outerVialX * 0.85);
    const pad = makeMesh(`level_magnet_pad_${sx < 0 ? 'l' : 'r'}`, magPadGeo, matRail);
    pad.position.set(mx, L.centerY - L.beamH * 0.5 - 0.001 * S, 0);
    animGroup.add(pad);

    const ring = makeMesh(`level_magnet_ring_${sx < 0 ? 'l' : 'r'}`, magRingGeo, matBrass);
    ring.position.set(mx, L.centerY - L.beamH * 0.5 - 0.0015 * S, 0);
    animGroup.add(ring);
  }
  magPadGeo.dispose();
  magRingGeo.dispose();

  const buildVialAssembly = (prefix, parentNode, length, posXYZ, rotZ) => {
    const holder = makeOffsetGroup(parentNode, `${prefix}_frame`, { rot: [0, 0, rotZ], pos: posXYZ });
    const halfLen = length * 0.5;
    const glassProfile = [
      [0, -halfLen],
      [L.rVial * 0.92, -halfLen],
      [L.rVial, -halfLen * 0.72],
      [L.rVial * 1.04, 0],
      [L.rVial, halfLen * 0.72],
      [L.rVial * 0.92, halfLen],
      [0, halfLen]
    ];
    const fluidHalf = halfLen * 0.84;
    const fluidProfile = [
      [0, -fluidHalf],
      [L.rFluid, -fluidHalf],
      [L.rFluid * 1.02, 0],
      [L.rFluid, fluidHalf],
      [0, fluidHalf]
    ];
    const glassGeo = makeLatheProfile(glassProfile, lodSeg(14, 10));
    const fluidGeo = makeLatheProfile(fluidProfile, lodSeg(12, 8));
    const ringGeo = new THREE.TorusGeometry(L.rVial * 1.04, 0.0018 * S, lodSeg(6, 6), lodSeg(14, 10));
    ringGeo.rotateX(Math.PI / 2);
    const bubbleGeo = new THREE.SphereGeometry(L.rBubble, lodSeg(10, 8), lodSeg(8, 6));
    bubbleGeo.scale(0.88, 1.48, 0.88);

    const fluidMesh = makeMesh(`${prefix}_fluid`, fluidGeo, matFluid, false);
    holder.add(fluidMesh);

    const bubbleMesh = makeMesh(`${prefix}_bubble`, bubbleGeo, matBubble, false);
    bubbleMesh.position.set(0, 0, L.rFluid * 0.36);
    holder.add(bubbleMesh);

    for (const [ri, ry] of [[1, -0.0085 * S], [2, 0.0085 * S]]) {
      const calRing = makeMesh(`${prefix}_cal_ring_${ri}`, ringGeo, matHousing, false);
      calRing.position.set(0, ry, 0);
      holder.add(calRing);
    }

    const glassMesh = makeMesh(`${prefix}_glass`, glassGeo, matGlass, false);
    holder.add(glassMesh);

    glassGeo.dispose();
    fluidGeo.dispose();
    ringGeo.dispose();
    bubbleGeo.dispose();
    return holder;
  };

  const centerHousingY = L.centerY + L.beamH * 0.5 - L.centerVialH * 0.38;
  const centerBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.centerVialW, L.centerVialH, L.beamD + 0.014 * S, 0.008 * S, 2, 2.4
  ));
  const centerHousing = markNamedPart(makeMesh('vial_center_housing', centerBridgeGeo, matHousing));
  centerHousing.position.set(0, centerHousingY, 0);
  animGroup.add(centerHousing);
  centerBridgeGeo.dispose();

  const topReadRimGeo = makeRoundedBox(L.centerVialW * 0.72, 0.009 * S, L.beamD + 0.018 * S, 0.003 * S, 1, 2.4);
  const topReadRim = makeMesh('vial_center_top_bezel', topReadRimGeo, matBrass);
  topReadRim.position.set(0, centerHousingY + L.centerVialH * 0.44, 0);
  animGroup.add(topReadRim);
  topReadRimGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const screw = makeMesh(`vial_center_screw_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      screw.position.set(sx * (L.centerVialW * 0.38), centerHousingY - 0.006 * S, sz * (L.beamD * 0.5 + 0.008 * S));
      animGroup.add(screw);
    }
  }

  buildVialAssembly('vial_center', animGroup, 0.064 * S, [0, centerHousingY + 0.004 * S, 0], Math.PI / 2);

  const plumbBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.044 * S, 0.072 * S, L.beamD + 0.012 * S, 0.009 * S, 2, 2.4
  ));
  const plumbLHousing = markNamedPart(makeMesh('vial_plumb_l_housing', plumbBezelGeo, matHousing));
  plumbLHousing.position.set(-L.outerVialX, L.centerY, 0);
  animGroup.add(plumbLHousing);

  buildVialAssembly('vial_plumb_l', animGroup, 0.052 * S, [-L.outerVialX, L.centerY, 0], 0);

  if (hasAngleDial) {
    const dialCollarGeo = new THREE.CylinderGeometry(L.rDial * 1.08, L.rDial * 1.08, L.beamD + 0.012 * S, lodSeg(20, 14));
    dialCollarGeo.rotateX(Math.PI / 2);
    const dialCollar = markNamedPart(makeMesh('vial_dial_collar', dialCollarGeo, matHousing));
    dialCollar.position.set(L.outerVialX, L.centerY, 0);
    animGroup.add(dialCollar);
    dialCollarGeo.dispose();

    const dialPivot = markNamedPart(mountPivotAtLocal('vial_dial_pivot', animGroup, [L.outerVialX, L.centerY, 0], {
      role: 'angle_dial',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }));
    const dialOffset = makeOffsetGroup(dialPivot, 'vial_dial_offset', { rot: [0, 0, Math.PI / 4] });

    const cogPts = makeCogPoints(24, L.rDial, L.rDial * 0.91, 0.45);
    const dialRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, L.beamD + 0.018 * S, 0.003 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const dialRing = markNamedPart(makeMesh('vial_dial_ring', dialRingGeo, matBrass));
    dialOffset.add(dialRing);
    dialRingGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_angle_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#242A32';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let deg = 0; deg < 360; deg += 15) {
        const a = (deg * Math.PI) / 180;
        const inner = deg % 45 === 0 ? rad - 28 : rad - 18;
        ctx2d.strokeStyle = deg % 90 === 0 ? '#FF9E2C' : '#E8EEF5';
        ctx2d.lineWidth = deg % 45 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx2d.lineTo(cx + Math.cos(a) * (rad - 6), cy + Math.sin(a) * (rad - 6));
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('45°', cx, cy - rad * 0.54, 60);
      ctx2d.fillText('90°', cx, cy + rad * 0.54, 60);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25, clipCircle: true });

    const dialDecalSize = L.rDial * 1.66;
    mountSurfaceDecal('vial_dial_face_f', dialRing, matDialDecal, [dialDecalSize, dialDecalSize], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: dialOffset
    });
    mountSurfaceDecal('vial_dial_face_b', dialRing, matDialDecal, [dialDecalSize, dialDecalSize], {
      face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: dialOffset
    });

    buildVialAssembly('vial_dial', dialOffset, 0.046 * S, [0, 0, 0], 0);
  } else {
    const plumbRHousing = markNamedPart(makeMesh('vial_plumb_r_housing', plumbBezelGeo, matHousing));
    plumbRHousing.position.set(L.outerVialX, L.centerY, 0);
    animGroup.add(plumbRHousing);
    buildVialAssembly('vial_plumb_r', animGroup, 0.052 * S, [L.outerVialX, L.centerY, 0], 0);
  }
  plumbBezelGeo.dispose();

  if (hasGripHandles) {
    const gripFrameGeo = makeRecessedPanel(L.gripW, L.gripH, 0.012 * S, 0.011 * S, 0.007 * S, 0.003 * S, { face: '+z' });
    const gripBackGeo = makeRecessedPanel(L.gripW, L.gripH, 0.012 * S, 0.011 * S, 0.007 * S, 0.003 * S, { face: '-z' });
    const bolsterGeo = makeRoundedBox(L.gripW * 0.72, 0.014 * S, L.beamD + 0.014 * S, 0.0045 * S, 2, 2.3);

    for (const sx of [-1, 1]) {
      const sideTag = sx < 0 ? 'l' : 'r';
      const gx = sx * L.gripX;
      const gf = markNamedPart(makeMesh(`level_grip_frame_${sideTag}_f`, gripFrameGeo, matRubber));
      gf.position.set(gx, L.centerY, L.beamD * 0.5 + 0.002 * S);
      animGroup.add(gf);

      const gb = makeMesh(`level_grip_frame_${sideTag}_b`, gripBackGeo, matRubber);
      gb.position.set(gx, L.centerY, -(L.beamD * 0.5 + 0.002 * S));
      animGroup.add(gb);

      const bolster = makeMesh(`level_grip_bolster_${sideTag}`, bolsterGeo, matHousing);
      bolster.position.set(gx, L.centerY + L.gripH * 0.32, 0);
      animGroup.add(bolster);

      for (const sz of [-1, 1]) {
        const gBolt = makeMesh(`level_grip_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        gBolt.position.set(gx, L.centerY - L.gripH * 0.36, sz * (L.beamD * 0.5 + 0.008 * S));
        animGroup.add(gBolt);
      }
    }
    gripFrameGeo.dispose();
    gripBackGeo.dispose();
    bolsterGeo.dispose();
  }
  boltGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_level_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    const ticks = 28;
    for (let i = 0; i <= ticks; i++) {
      const x = 14 + (i / ticks) * (w - 28);
      const isMajor = i % 5 === 0;
      const tickH = isMajor ? h * 0.48 : h * 0.26;
      ctx2d.fillRect(x - (isMajor ? 2 : 1), 0, isMajor ? 4 : 2, tickH);
      ctx2d.fillRect(x - (isMajor ? 2 : 1), h - tickH * 0.72, isMajor ? 4 : 2, tickH * 0.72);
      if (isMajor && i > 0 && i < ticks) {
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${i}`, x, h * 0.54, 34);
      }
    }
  }, { width: 512, height: 64, roughness: 0.32, metalness: 0.20 });

  for (const sx of [-1, 1]) {
    mountSurfaceDecal(`level_ruler_scale_${sx < 0 ? 'l' : 'r'}`, railTop, matRulerDecal, [L.rulerSideL, L.railD * 0.76], {
      face: '+y',
      offsetUV: [sx * L.rulerOffX, 0],
      surfaceOffset: 0.0038 * S,
      parent: animGroup
    });
  }

  const matBrandDecal = makeCanvasDecal('mat_level_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-LEVEL  0.5mm/m', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });

  for (const face of ['+z', '-z']) {
    mountSurfaceDecal(`level_brand_plate_${face === '+z' ? 'f' : 'b'}`, bodyMesh, matBrandDecal, [0.092 * S, 0.022 * S], {
      face,
      offsetUV: [0, -0.024 * S],
      surfaceOffset: 0.0042 * S,
      parent: animGroup
    });
  }

  addSocket('grip_center', animGroup, [0, L.centerY, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('top_stack', animGroup, [0, L.centerY + L.beamH * 0.5 + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hang_hole', animGroup, [-(L.beamL * 0.5 - L.capW * 0.44), L.centerY - L.beamH * 0.16, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_spirit_level_body',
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