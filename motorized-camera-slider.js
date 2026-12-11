// Asset: motorized_camera_slider | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Motorized carbon-fiber cinema camera slider with prismatic carriage, pan/tilt fluid head, outrigger feet, and OLED drive pod.

export const meta = {
  id: 'motorized_camera_slider',
  name: 'Motorized Camera Slider',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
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
  affordances: ['workstation_rig', 'sliding_carriage', 'camera_mount', 'customizable_colorway'],
  sceneTags: ['camera', 'slider', 'cinema', 'studio', 'creator', 'video', 'rig', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Arca-Swiss quick-release plate on the sliding fluid head for mounting cameras or monitors',
    slot_1: 'Right end-block cold-shoe accessory mount for LED lights, microphones, or wireless transmitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cinema_carbon',
      options: ['cinema_carbon', 'studio_silver', 'broadcast_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.40,
      step: 0.10
    },
    hasMotorUnit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slidePosition: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cinema Carbon Motorized',
      values: { colorway: 'cinema_carbon', accentColor: '', railLength: 1.05, hasMotorUnit: true, slidePosition: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Manual Travel Rail',
      values: { colorway: 'studio_silver', accentColor: '', railLength: 0.80, hasMotorUnit: false, slidePosition: -0.4, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Broadcast Long-Track Rig',
      values: { colorway: 'broadcast_cobalt', accentColor: '', railLength: 1.40, hasMotorUnit: true, slidePosition: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Darkroom Studio Timelapse',
      values: { colorway: 'cinema_carbon', accentColor: '#00E5FF', railLength: 1.10, hasMotorUnit: true, slidePosition: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Manual Studio Slider',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', railLength: 1.20, hasMotorUnit: false, slidePosition: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cinema_box_camera',
    'studio_key_light_softbox',
    'boom_mic_stand',
    'director_field_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cinema_carbon', 'studio_silver', 'broadcast_cobalt'], 'cinema_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railLength = clamp(options.railLength, 0.80, 1.40, 1.05);
  const hasMotorUnit = options.hasMotorUnit !== undefined ? Boolean(options.hasMotorUnit) : true;
  const slidePosition = clamp(options.slidePosition, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, railLength, hasMotorUnit, slidePosition, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cinema_carbon:    { carbon: '#2A2F38', body: '#3A414C', steel: '#B8C4D0', accent: '#D63D4A', rubber: '#22262D', glow: '#00E5FF' },
    studio_silver:    { carbon: '#363C46', body: '#B8C3CF', steel: '#D8E0E8', accent: '#E58A2B', rubber: '#282C33', glow: '#FF9E2C' },
    broadcast_cobalt: { carbon: '#252D3B', body: '#2E5894', steel: '#C2CDD8', accent: '#F2B83B', rubber: '#1F242C', glow: '#39FF88' }
  };
  const pal = PALETTES[colorway] || PALETTES.cinema_carbon;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const railSpan = railLength * S;
  const endBlockW = 0.072 * S;
  const endBlockH = 0.078 * S;
  const endBlockD = 0.168 * S;
  const endBlockX = railSpan * 0.5 - endBlockW * 0.5;
  const railY = 0.145 * S;
  const railSpreadZ = 0.052 * S;
  const rRail = 0.0155 * S;
  const carriageW = 0.165 * S;
  const carriageH = 0.038 * S;
  const carriageD = 0.158 * S;
  const halfTravel = Math.max(0.12 * S, endBlockX - endBlockW * 0.5 - carriageW * 0.5 - 0.032 * S);
  const footSpreadZ = 0.155 * S;
  const footOutX = 0.045 * S;
  const rFoot = 0.022 * S;
  const headBaseLocalY = carriageH * 0.5 + 0.014 * S;
  const panBaseH = 0.032 * S;
  const yokeH = 0.068 * S;
  const tiltAxisLocalY = panBaseH + yokeH * 0.62;
  const plateTopLocalY = 0.044 * S;
  const rFlywheel = 0.054 * S;
  const flywheelZ = endBlockD * 0.5 + 0.022 * S;

  const L = strictLayout({
    S, railSpan, endBlockW, endBlockH, endBlockD, endBlockX,
    railY, railSpreadZ, rRail, carriageW, carriageH, carriageD,
    halfTravel, footSpreadZ, footOutX, rFoot,
    headBaseLocalY, panBaseH, yokeH, tiltAxisLocalY, plateTopLocalY,
    rFlywheel, flywheelZ, hasMotorUnit
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matCarbon = makeMat('mat_slider_carbon', 'primary_surface', {
    color: pal.carbon, roughness: 0.44, metalness: 0.14, microKind: 'carbon_weave'
  });
  const matBody = makeMat('mat_slider_body', 'metal_hardware', {
    color: pal.body, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_slider_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_slider_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_slider_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_slider_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_slider_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOled = makeCanvasDecal('mat_slider_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B111A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('A-B AUTO LOOP', 24, 54, w - 48);
    ctx2d.fillStyle = '#E8F2FF';
    ctx2d.font = 'bold 48px monospace';
    ctx2d.fillText('24.0 mm/s', 24, 122, w - 140);
    ctx2d.fillStyle = '#39FF88';
    ctx2d.fillRect(w - 108, 28, 76, 30);
    ctx2d.fillStyle = '#0B111A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('94%', w - 96, 50, 56);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 210);
    ctx2d.quadraticCurveTo(w * 0.25, 150, w * 0.5, 175);
    ctx2d.quadraticCurveTo(w * 0.75, 200, w - 28, 152);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('EASE: SMOOTH  |  REC', 24, 236, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  const matScaleDecal = makeCanvasDecal('mat_slider_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E0E8';
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 20; i++) {
      const x = 18 + (i / 20) * (w - 36);
      const tall = i % 5 === 0 ? 28 : 14;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, tall);
      ctx2d.stroke();
      if (i % 5 === 0) {
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText(`${i * 5}`, x - 12, 52, 36);
      }
    }
  }, { width: 512, height: 64, roughness: 0.36, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cinema_carbon;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slider_carbon) matByName.mat_slider_carbon.color.set(p.carbon);
    if (matByName.mat_slider_body) matByName.mat_slider_body.color.set(p.body);
    if (matByName.mat_slider_steel) matByName.mat_slider_steel.color.set(p.steel);
    if (matByName.mat_slider_accent) matByName.mat_slider_accent.color.set(aHex);
    if (matByName.mat_slider_rubber) matByName.mat_slider_rubber.color.set(p.rubber);
    if (matByName.mat_slider_glow) {
      matByName.mat_slider_glow.color.set(gHex);
      setDayEmissive(matByName.mat_slider_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_slider_glow, gHex, 1.45);
    }
    if (matByName.mat_slider_oled) {
      setDayEmissive(matByName.mat_slider_oled, '#38BDF8', 0.35);
      setNightEmissive(matByName.mat_slider_oled, gHex, 1.15);
    }
  });

  // 1. Twin Carbon-Fiber Rails & Timing Belt
  const railTubeLen = L.endBlockX * 2 + 0.02 * S;
  const railGeo = makeLatheProfile([
    [0, -railTubeLen * 0.5], [L.rRail, -railTubeLen * 0.5],
    [L.rRail, railTubeLen * 0.5], [0, railTubeLen * 0.5]
  ], 16);
  for (const [idx, sz] of [[-1, -L.railSpreadZ], [1, L.railSpreadZ]]) {
    const rail = markNamedPart(makeMesh(`slider_rail_${idx > 0 ? 'front' : 'rear'}`, railGeo, matCarbon));
    rail.rotation.z = -Math.PI * 0.5;
    rail.position.set(0, L.railY, sz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Center Tripod Cheese-Plate & Ruler Beam
  const centerBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, L.endBlockD * 0.88, 0.008 * S, 2, smoothVal));
  const centerBridge = markNamedPart(makeMesh('slider_tripod_bridge', centerBridgeGeo, matBody));
  centerBridge.position.set(0, L.railY - L.rRail - 0.012 * S, 0);
  animGroup.add(centerBridge);
  centerBridgeGeo.dispose();

  const tripodCollarGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.014 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const tripodCollar = makeMesh('slider_tripod_bushing', tripodCollarGeo, matSteel);
  tripodCollar.position.set(0, L.railY - L.rRail - 0.036 * S, 0);
  animGroup.add(tripodCollar);
  tripodCollarGeo.dispose();

  // Front Millimeter Scale Bar (under front rail, unobstructed +Z face)
  const scaleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpan * 0.72, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const scaleBar = makeMesh('slider_scale_bar', scaleBarGeo, matBody);
  scaleBar.position.set(0, L.railY - L.rRail - 0.012 * S, L.railSpreadZ + 0.018 * S);
  animGroup.add(scaleBar);
  scaleBarGeo.dispose();

  mountSurfaceDecal('slider_ruler_decal', scaleBar, matScaleDecal, [L.railSpan * 0.68, 0.014 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // Rear Cable Routing Clips (back_34 detail)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const [ci, cx] of [[1, -L.railSpan * 0.24], [2, 0], [3, L.railSpan * 0.24]]) {
    const clip = makeMesh(`slider_rear_clip_${ci}`, clipGeo, matRubber);
    clip.position.set(cx, L.railY - L.rRail - 0.012 * S, -L.railSpreadZ - 0.014 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // Timing Belt Loop (runs under rails between end-block pulleys)
  const beltY = L.railY - 0.004 * S;
  const beltHalfX = L.endBlockX - 0.012 * S;
  const beltLoopGeo = makeTaperedTube([
    [-beltHalfX, beltY, 0.018 * S], [0, beltY, 0.018 * S], [beltHalfX, beltY, 0.018 * S],
    [beltHalfX, beltY, -0.018 * S], [0, beltY, -0.018 * S], [-beltHalfX, beltY, -0.018 * S]
  ], 0.006 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
  const beltMesh = markNamedPart(makeMesh('slider_timing_belt', beltLoopGeo, matRubber));
  animGroup.add(beltMesh);
  beltLoopGeo.dispose();

  // 2. Left (-X) & Right (+X) CNC End-Blocks + 4 Splayed Leveling Outrigger Legs
  const endBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endBlockW, L.endBlockH, L.endBlockD, 0.014 * S, 2, smoothVal));
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rRail + 0.009 * S, 0], [L.rRail + 0.009 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.05, 0.012 * S], [L.rFoot * 0.72, 0.028 * S],
    [0.012 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const legCollarGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const tensionKnobGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const bx = sx * L.endBlockX;
    const block = markNamedPart(makeMesh(`slider_endblock_${sideTag}`, endBlockGeo, matBody));
    block.position.set(bx, L.railY, 0);
    animGroup.add(block);

    // Rail clamp collars on inner face
    for (const sz of [-L.railSpreadZ, L.railSpreadZ]) {
      const col = makeMesh(`slider_rail_collar_${sideTag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matSteel);
      col.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      col.position.set(bx - sx * (L.endBlockW * 0.44), L.railY, sz);
      animGroup.add(col);
    }

    // Rear belt-tensioner thumbscrew (back_34 detail)
    const tKnob = makeMesh(`slider_tension_knob_${sideTag}`, tensionKnobGeo, matAccent);
    tKnob.rotation.x = -Math.PI * 0.5;
    tKnob.position.set(bx, L.railY, -L.endBlockD * 0.5 - 0.004 * S);
    animGroup.add(tKnob);

    // Splayed outrigger legs & rubber leveling feet planted at y = 0
    for (const sz of [-1, 1]) {
      const fTag = `${sideTag}_${sz > 0 ? 'f' : 'b'}`;
      const hipPos = [bx, L.railY - L.endBlockH * 0.34, sz * (L.endBlockD * 0.42)];
      const footPos = [bx + sx * L.footOutX, 0.026 * S, sz * L.footSpreadZ];

      const knuckle = makeMesh(`slider_leg_knuckle_${fTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.032 * S, 0.008 * S, 1, 2.6)), matSteel);
      knuckle.position.set(hipPos[0], hipPos[1], hipPos[2]);
      animGroup.add(knuckle);

      makeStrutBetween(`slider_leg_${fTag}`, hipPos, footPos, [0.011 * S, 0.009 * S], matCarbon, {
        parent: animGroup, embed: 0.012 * S, radialSeg: 10
      });

      const foot = markNamedPart(makeMesh(`slider_foot_${fTag}`, footGeo, matRubber));
      foot.position.set(footPos[0], 0, footPos[2]);
      animGroup.add(foot);

      const lockCol = makeMesh(`slider_foot_collar_${fTag}`, legCollarGeo, matAccent);
      lockCol.position.set(footPos[0], 0.028 * S, footPos[2]);
      animGroup.add(lockCol);
    }
  }
  endBlockGeo.dispose(); collarGeo.dispose(); footGeo.dispose(); legCollarGeo.dispose(); tensionKnobGeo.dispose();

  // Right (+X) End-Block Cold-Shoe Mount (slot_1)
  const coldShoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.011 * S, 0.014 * S], [0.011 * S, 0.007 * S],
     [-0.011 * S, 0.007 * S], [-0.011 * S, 0.014 * S], [-0.018 * S, 0.014 * S]],
    0.036 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const coldShoe = markNamedPart(makeMesh('slider_cold_shoe', coldShoeGeo, matSteel));
  coldShoe.position.set(L.endBlockX, L.railY + L.endBlockH * 0.5 - 0.002 * S, 0);
  animGroup.add(coldShoe);
  coldShoeGeo.dispose();

  // Right (+X) Weighted Inertia Flywheel (flywheel_pivot)
  const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [L.endBlockX, L.railY, L.flywheelZ], {
    role: 'flywheel_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
  }));
  makeStrutBetween('slider_flywheel_axle', [L.endBlockX, L.railY, L.endBlockD * 0.42], [L.endBlockX, L.railY, L.flywheelZ + 0.006 * S], 0.011 * S, matSteel, { parent: animGroup });
  const fwGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rFlywheel, -0.014 * S], [L.rFlywheel, 0.014 * S],
    [L.rFlywheel * 0.80, 0.014 * S], [L.rFlywheel * 0.76, 0.005 * S],
    [0.018 * S, 0.005 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
  ], 20);
  const fwMesh = markNamedPart(makeMesh('slider_flywheel_disc', fwGeo, matBody));
  fwMesh.rotation.x = Math.PI * 0.5;
  flywheelPivot.add(fwMesh);
  fwGeo.dispose();

  const fwRimGeo = new THREE.TorusGeometry(L.rFlywheel * 0.92, 0.0055 * S, 8, 20);
  const fwRim = makeMesh('slider_flywheel_rim', fwRimGeo, matAccent);
  fwRim.position.set(0, 0, 0.012 * S);
  flywheelPivot.add(fwRim);
  fwRimGeo.dispose();

  const fwCrankGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.009 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const fwCrank = makeMesh('slider_flywheel_crank', fwCrankGeo, matSteel);
  fwCrank.rotation.x = Math.PI * 0.5;
  fwCrank.position.set(L.rFlywheel * 0.58, 0, 0.008 * S);
  flywheelPivot.add(fwCrank);
  fwCrankGeo.dispose();

  // 3. Conditional Motorized Drive Unit & OLED Controller (-X End-Block)
  if (L.hasMotorUnit) {
    const motorX = -L.endBlockX - L.endBlockW * 0.5 - 0.044 * S;
    const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.096 * S, 0.118 * S, 0.014 * S, 2, smoothVal));
    const motorBox = markNamedPart(makeMesh('slider_motor_housing', motorGeo, matBody));
    motorBox.position.set(motorX, L.railY + 0.008 * S, -0.014 * S);
    animGroup.add(motorBox);
    motorGeo.dispose();

    // Rear heatsink fins on motor housing (back_34 polish)
    const finGeo = makeRoundedBox(0.072 * S, 0.007 * S, 0.016 * S, 0.002 * S, 1, 2.8);
    for (let fi = 0; fi < 4; fi++) {
      const fin = makeMesh(`slider_motor_fin_${fi + 1}`, finGeo, matSteel);
      fin.position.set(motorX, L.railY - 0.020 * S + fi * 0.018 * S, -0.014 * S - 0.062 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    // Tally LED Ring on outer -X face of motor
    const tallyRing = makeMesh('slider_motor_tally', new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 8, 16), matGlow, false);
    tallyRing.rotation.y = Math.PI * 0.5;
    tallyRing.position.set(motorX - 0.048 * S, L.railY + 0.008 * S, -0.014 * S);
    animGroup.add(tallyRing);

    // Angled OLED Smart Controller Pod on +Z front of -X End-Block
    const podGroup = K.makeGroup('slider_controller_group');
    podGroup.position.set(-L.endBlockX + 0.010 * S, L.railY + 0.024 * S, L.endBlockD * 0.5 + 0.030 * S);
    podGroup.rotation.x = -0.34;
    animGroup.add(podGroup);

    const podBodyGeo = makeRecessedPanel(0.118 * S, 0.072 * S, 0.032 * S, 0.010 * S, 0.010 * S, 0.008 * S, { upAxis: '+z' });
    const podBody = markNamedPart(makeMesh('slider_oled_controller', podBodyGeo, matBody));
    podGroup.add(podBody);
    podBodyGeo.dispose();

    mountSurfaceDecal('slider_oled_screen', podBody, matOled, [0.092 * S, 0.046 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: podGroup
    });

    const lensMesh = makeMesh('slider_oled_glass', makeRoundedBox(0.096 * S, 0.050 * S, 0.004 * S, 0.002 * S, 1, 2.8), matGlass, false);
    lensMesh.position.set(0, 0, 0.014 * S);
    podGroup.add(lensMesh);

    const btnGeo = makeRoundedBox(0.014 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.6);
    for (const [bi, bx] of [[1, -0.034 * S], [2, -0.014 * S], [3, 0.006 * S]]) {
      const btn = makeMesh(`slider_ctrl_btn_${bi}`, btnGeo, bi === 3 ? matAccent : matRubber);
      btn.position.set(bx, -0.040 * S, 0.004 * S);
      podGroup.add(btn);
    }
    btnGeo.dispose();

    const dialGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0, 0.014 * S]], 12);
    const dial = makeMesh('slider_ctrl_dial', dialGeo, matSteel);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(0.038 * S, -0.038 * S, 0.004 * S);
    podGroup.add(dial);
    dialGeo.dispose();

    // NP-F Studio Battery Pack docked on top of motor housing
    const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, 0.044 * S, 0.008 * S, 2, 2.6));
    const bat = markNamedPart(makeMesh('slider_battery_pack', batGeo, matRubber));
    bat.position.set(motorX, L.railY + 0.080 * S, -0.022 * S);
    animGroup.add(bat);
    batGeo.dispose();

    const ledGeo = makeRoundedBox(0.008 * S, 0.005 * S, 0.004 * S, 0.001 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
      const pip = makeMesh(`slider_bat_led_${li + 1}`, ledGeo, matGlow, false);
      pip.position.set(motorX - 0.018 * S + li * 0.012 * S, L.railY + 0.094 * S, -0.022 * S + 0.023 * S);
      animGroup.add(pip);
    }
    ledGeo.dispose();

    // Coiled Sync Cable bridging motor housing to OLED controller
    const cableGeo = makeTaperedTube([
      [motorX + 0.025 * S, L.railY + 0.015 * S, 0.042 * S],
      [motorX + 0.035 * S, L.railY + 0.005 * S, 0.088 * S],
      [-L.endBlockX - 0.022 * S, L.railY + 0.018 * S, L.endBlockD * 0.5 + 0.025 * S]
    ], 0.0055 * S, 14, 8);
    const cable = makeMesh('slider_sync_cable', cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  } else {
    // Manual Mode: Sleek anodized idler cap on -X end-block
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.062 * S, 0.132 * S, 0.008 * S, 2, smoothVal));
    const cap = markNamedPart(makeMesh('slider_manual_endcap', capGeo, matSteel));
    cap.position.set(-L.endBlockX - L.endBlockW * 0.5 - 0.010 * S, L.railY, 0);
    animGroup.add(cap);
    capGeo.dispose();
  }

  // 4. Sliding Camera Carriage (prismatic_slide along X)
  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_slide_pivot', animGroup, [0, L.railY, 0], {
    role: 'carriage_slide', kind: 'prismatic_slide', axes: ['x'],
    limitsMeters: { x: [-L.halfTravel, L.halfTravel] },
    defaultOpenRatio: (slidePosition + 1) * 0.5
  }));
  const carriageOff = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', { pos: [slidePosition * L.halfTravel, 0, 0] });

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW, L.carriageH, L.carriageD, 0.010 * S, 2, smoothVal));
  const saddle = markNamedPart(makeMesh('slider_carriage_saddle', saddleGeo, matBody));
  saddle.position.set(0, 0.016 * S, 0);
  carriageOff.add(saddle);
  saddleGeo.dispose();

  // 4 Linear Bearing Sleeves wrapping around twin rails
  const sleeveGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rRail + 0.008 * S, -0.028 * S],
    [L.rRail + 0.008 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const slv = makeMesh(`slider_bearing_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, sleeveGeo, matSteel);
      slv.rotation.z = -Math.PI * 0.5;
      slv.position.set(sx * (L.carriageW * 0.36), 0, sz * L.railSpreadZ);
      carriageOff.add(slv);
    }
  }
  sleeveGeo.dispose();

  // Carriage Friction Brake Knob (+Z) & Rear Belt Clamp (-Z)
  const brakeKnobGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.016 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 14);
  const brakeKnob = makeMesh('slider_carriage_brake', brakeKnobGeo, matAccent);
  brakeKnob.rotation.x = Math.PI * 0.5;
  brakeKnob.position.set(0, 0.016 * S, L.carriageD * 0.5 - 0.002 * S);
  carriageOff.add(brakeKnob);
  brakeKnobGeo.dispose();

  const beltClamp = makeMesh('slider_belt_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.6)), matSteel);
  beltClamp.position.set(0, -0.004 * S, -L.carriageD * 0.5 + 0.004 * S);
  carriageOff.add(beltClamp);

  // 5. Cinema Pan & Tilt Fluid Head (head_pan_pivot -> head_tilt_pivot)
  const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', carriageOff, [0, L.headBaseLocalY, 0], {
    role: 'pan_head', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
  }));

  const panBaseGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.012 * S], [0.042 * S, 0.016 * S],
    [0.042 * S, L.panBaseH], [0, L.panBaseH]
  ], 18);
  const panBase = markNamedPart(makeMesh('fluid_head_pan_base', panBaseGeo, matBody));
  headPanPivot.add(panBase);
  panBaseGeo.dispose();

  const panRing = makeMesh('fluid_head_pan_ring', new THREE.TorusGeometry(0.044 * S, 0.004 * S, 8, 20), matAccent);
  panRing.rotation.x = Math.PI * 0.5;
  panRing.position.set(0, 0.016 * S, 0);
  headPanPivot.add(panRing);

  // Fluid Head Yoke & Trunnion Cheeks
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, L.yokeH, 0.072 * S, 0.012 * S, 2, smoothVal));
  const yoke = markNamedPart(makeMesh('fluid_head_yoke', yokeGeo, matBody));
  yoke.position.set(0, L.panBaseH + L.yokeH * 0.44, 0);
  headPanPivot.add(yoke);
  yokeGeo.dispose();

  // Tilt Drag Dial on +X side of yoke
  const dragDialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 14);
  const dragDial = makeMesh('fluid_head_drag_dial', dragDialGeo, matAccent);
  dragDial.rotation.z = -Math.PI * 0.5;
  dragDial.position.set(0.034 * S, L.tiltAxisLocalY, 0);
  headPanPivot.add(dragDial);
  dragDialGeo.dispose();

  // Tilt Cradle & Arca-Swiss Quick-Release Plate (head_tilt_pivot)
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, L.tiltAxisLocalY, 0], {
    role: 'tilt_head', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 75] }
  }));

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.026 * S, 0.098 * S, 0.008 * S, 2, smoothVal));
  const cradle = markNamedPart(makeMesh('fluid_head_qr_clamp', cradleGeo, matBody));
  cradle.position.set(0, 0.022 * S, 0);
  headTiltPivot.add(cradle);
  cradleGeo.dispose();

  const qrPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.8));
  const qrPlate = markNamedPart(makeMesh('fluid_head_qr_plate', qrPlateGeo, matSteel));
  qrPlate.position.set(0, 0.038 * S, 0);
  headTiltPivot.add(qrPlate);
  qrPlateGeo.dispose();

  const qrPadGeo = makeRoundedBox(0.058 * S, 0.005 * S, 0.068 * S, 0.002 * S, 1, 2.8);
  const qrPad = makeMesh('fluid_head_qr_pad', qrPadGeo, matRubber);
  qrPad.position.set(0, 0.045 * S, 0);
  headTiltPivot.add(qrPad);
  qrPadGeo.dispose();

  // QR Lock Lever & Top Spirit Bubble Level (top_down polish)
  const qrLever = makeMesh('fluid_head_qr_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.6)), matAccent);
  qrLever.position.set(-0.052 * S, 0.022 * S, 0.012 * S);
  headTiltPivot.add(qrLever);

  const bubbleVial = makeMesh('fluid_head_bubble_level', new THREE.SphereGeometry(0.008 * S, 10, 8), matGlow, false);
  bubbleVial.scale.set(1, 0.45, 1);
  bubbleVial.position.set(0.034 * S, 0.035 * S, -0.034 * S);
  headTiltPivot.add(bubbleVial);

  // Asymmetric Cinema Pan-Bar Handle extending aft-left (-Z, -X)
  const panHub = makeMesh('fluid_head_pan_hub', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.020 * S, 12), matSteel);
  panHub.rotation.z = Math.PI * 0.5;
  panHub.position.set(-0.042 * S, 0.004 * S, -0.012 * S);
  headTiltPivot.add(panHub);

  makeStrutBetween('fluid_head_pan_bar', [-0.048 * S, 0.004 * S, -0.012 * S], [-0.068 * S, -0.038 * S, -0.215 * S], 0.008 * S, matSteel, {
    parent: headTiltPivot, embed: 0.010 * S, radialSeg: 10
  });
  makeStrutBetween('fluid_head_pan_grip', [-0.063 * S, -0.028 * S, -0.165 * S], [-0.072 * S, -0.046 * S, -0.255 * S], [0.013 * S, 0.014 * S], matRubber, {
    parent: headTiltPivot, embed: 0.008 * S, radialSeg: 12
  });

  // 6. Standard Sockets & Colliders
  addSocket('top_stack', headTiltPivot, [0, L.plateTopLocalY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.endBlockX, L.railY + L.endBlockH * 0.5 + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_slider_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(carriageOff, {
    name: 'col_slider_carriage',
    type: 'box',
    parentNode: carriageOff,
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