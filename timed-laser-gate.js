// Asset: timed_laser_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated emitter shutters, override lever, dynamic beam array, and overhead countdown gantry

export const meta = {
  id: 'timed_laser_gate',
  name: 'Timed Laser Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'timed_hazard', 'laser_barrier', 'toggleable_state', 'customizable_colorway'],
  sceneTags: ['laser', 'gate', 'trap', 'trigger', 'hazard', 'scifi', 'timed', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center threshold passage between emitter pylons for hazard VFX or trigger volumes',
    top_stack: 'Top gantry crest mount for status beacons, cameras, or small props',
    slot_1: 'Control console tray on left pylon for keycards or override modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'crimson_vault', 'cyber_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 3.0,
      step: 0.2
    },
    beamCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasOverheadGantry: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Amber Laser Gate',
      values: { colorway: 'hazard_amber', accentColor: '', gateWidth: 2.2, beamCount: 3, hasOverheadGantry: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Twin-Pillar Barrier',
      values: { colorway: 'cyber_cyan', accentColor: '', gateWidth: 1.6, beamCount: 2, hasOverheadGantry: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Crimson Security Gate',
      values: { colorway: 'crimson_vault', accentColor: '', gateWidth: 3.0, beamCount: 5, hasOverheadGantry: true, openAmount: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Override Mode',
      values: { colorway: 'crimson_vault', accentColor: '#00E5FF', gateWidth: 2.4, beamCount: 4, hasOverheadGantry: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Disarmed Open-Top Gate',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', gateWidth: 2.6, beamCount: 3, hasOverheadGantry: false, openAmount: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'security_keycard_terminal',
    'wall_mounted_laser_turret',
    'hazard_countdown_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'crimson_vault', 'cyber_cyan'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 1.6, 3.0, 2.2);
  const beamCount = clampInt(options.beamCount, 2, 5, 3);
  const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateWidth, beamCount, hasOverheadGantry, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hazard_amber:  { body: '#4A525E', trim: '#2E343D', metal: '#B8C4D0', plinth: '#68707C', accent: '#E69F28', laser: '#FF3B4E', status: '#FF9E2C' },
    crimson_vault: { body: '#3B3F4A', trim: '#232730', metal: '#C0C8D4', plinth: '#585F6B', accent: '#C93B4B', laser: '#FF2A55', status: '#FF5E7E' },
    cyber_cyan:    { body: '#3D4858', trim: '#252D38', metal: '#B5C8DC', plinth: '#5C6776', accent: '#2F6FD6', laser: '#00E5FF', status: '#4DFFEA' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const laserHex = resolveHex(accentColor, pal.laser);
  const statusHex = openAmount >= 0.85 ? '#3FB950' : resolveHex(accentColor, pal.status);

  const pylonW = 0.36;
  const pylonD = 0.44;
  const pylonH = 2.18;
  const plinthW = 0.50;
  const plinthD = 0.62;
  const plinthH = 0.14;
  const pylonX = gateWidth * 0.5;
  const innerFaceX = pylonX - pylonW * 0.5;
  const beamSpan = innerFaceX * 2.0 + 0.04;
  const chDepth = 0.08;
  const chHeight = 1.48;
  const chWidth = 0.24;
  const chMidY = plinthH + 1.02;
  const beamBotY = chMidY - chHeight * 0.38;
  const beamTopY = chMidY + chHeight * 0.38;
  const gantryH = 0.28;
  const gantryD = 0.38;
  const gantryY = plinthH + pylonH + gantryH * 0.5 - 0.04;
  const shutterW = pylonW * 0.72;
  const shutterH = chHeight + 0.08;
  const shutterT = 0.024;
  const rBeam = 0.014;
  const rBolt = 0.016;
  const rHinge = 0.018;
  const rCap = 0.068;
  const rBeacon = 0.062;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    gateWidth, beamCount, hasOverheadGantry, openAmount,
    pylonW, pylonD, pylonH, plinthW, plinthD, plinthH,
    pylonX, innerFaceX, beamSpan, chDepth, chHeight, chWidth, chMidY,
    beamBotY, beamTopY, gantryH, gantryD, gantryY,
    shutterW, shutterH, shutterT, rBeam, rBolt, rHinge, rCap, rBeacon, smooth
  });

  const matPlinth = makeMat('mat_gate_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.24, microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_gate_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.12
  });
  const matMetal = makeMat('mat_gate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matLaser = makeMat('mat_gate_laser', 'emissive_core', {
    color: laserHex, roughness: 0.12, metalness: 0.10,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.75,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_gate_status', 'emissive_core', {
    color: statusHex, roughness: 0.16, metalness: 0.12,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.30 : 0.35,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.35,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const lHex = rHex(applied.accentColor, p.laser);
    const sHex = Number(applied.openAmount) >= 0.85 ? '#3FB950' : rHex(applied.accentColor, p.status);
    if (matByName.mat_gate_plinth) matByName.mat_gate_plinth.color.set(p.plinth);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_accent) matByName.mat_gate_accent.color.set(p.accent);
    if (matByName.mat_gate_metal) matByName.mat_gate_metal.color.set(p.metal);
    if (matByName.mat_gate_laser) {
      matByName.mat_gate_laser.color.set(lHex);
      setDayEmissive(matByName.mat_gate_laser, lHex, 0.75);
      setNightEmissive(matByName.mat_gate_laser, lHex, 1.55);
    }
    if (matByName.mat_gate_status) {
      matByName.mat_gate_status.color.set(sHex);
      setDayEmissive(matByName.mat_gate_status, sHex, 0.35);
      setNightEmissive(matByName.mat_gate_status, sHex, 1.30);
    }
  });

  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateWidth - L.plinthW + 0.08, 0.036, 0.34, 0.010, { segments: 2, smoothness: L.smooth }));
  const threshMesh = markNamedPart(makeMesh('gate_threshold_plate', threshGeo, matTrim));
  threshMesh.position.set(0, 0.018, 0);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  const treadGeo = makeRoundedBox(L.gateWidth - L.plinthW - 0.14, 0.014, 0.052, 0.004, 1, L.smooth);
  for (const [ti, tz] of [[-0.085], [0.085]].map((v, i) => [i + 1, v[0]])) {
    const tread = makeMesh(`threshold_strip_${ti}`, treadGeo, matAccent);
    tread.position.set(0, 0.036, tz);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, { segments: 2, smoothness: L.smooth, taper: 0.94 }));
  const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.028, { segments: 2, smoothness: L.smooth, taper: 0.92 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.044, 0.085, L.pylonD + 0.044, 0.016, { segments: 2, smoothness: L.smooth }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.026, 6);
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045, -0.14], [0.045, -0.11], [0.045, 0.11], [-0.045, 0.14]],
    0.028, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const capGeo = makeLatheProfile([
    [0, 0], [L.rCap * 0.85, 0], [L.rCap, 0.03], [L.rCap, 0.38], [L.rCap * 0.78, 0.42], [L.rCap * 0.60, 0.44], [0, 0.44]
  ], 14);
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.056, 0.018], [0.042, 0.048], [0.034, 0.072], [0.026, 0.082], [0, 0.082]
  ], 12);
  const lensGeo = new THREE.SphereGeometry(0.025, 10, 8);
  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.12, 10);
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, L.shutterT, 0.008, { segments: 1, smoothness: L.smooth }));
  const capTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.pylonW * 0.52, 0], [L.pylonW * 0.52, 0], [L.pylonW * 0.36, 0.13], [-L.pylonW * 0.36, 0.13]],
    L.pylonD * 0.94, 0.014, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
  ));
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.032], [L.rBeacon * 0.92, 0.048], [0, 0.048]
  ], 12);
  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon * 0.82, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.42, L.rBeacon * 0.42, 0.055, 10);

  const matHazardDecal = makeCanvasDecal('mat_gate_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E69F28';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 18 - h * 0.45, h);
      ctx2d.lineTo(sx - h * 0.45, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(14, h * 0.28, w - 28, h * 0.44);
    ctx2d.strokeStyle = '#E69F28';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, h * 0.28, w - 28, h * 0.44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LASER GATE', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  const matShutterDecal = makeCanvasDecal('mat_gate_shutter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E69F28';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E69F28';
    for (let sy = 28; sy < h - 28; sy += 42) {
      ctx2d.fillRect(22, sy, w - 44, 14);
    }
  }, { width: 128, height: 256, roughness: 0.45, metalness: 0.18 });

  const pylonGroups = { l: makeGroup('pylon_l_group'), r: makeGroup('pylon_r_group') };
  animGroup.add(pylonGroups.l);
  animGroup.add(pylonGroups.r);

  const pylonBodies = {};
  for (const [side, sgn] of [['l', -1], ['r', 1]]) {
    const px = sgn * L.pylonX;
    const pGrp = pylonGroups[side];

    const plinth = markNamedPart(makeMesh(`pylon_plinth_${side}`, plinthGeo, matPlinth));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    pGrp.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`plinth_bolt_${side}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.plinthW * 0.39), L.plinthH + 0.006, bz * (L.plinthD * 0.40));
        pGrp.add(bolt);
      }
    }

    const body = markNamedPart(makeMesh(`pylon_body_${side}`, pylonBodyGeo, matBody));
    body.position.set(px, L.plinthH + L.pylonH * 0.5 - 0.015, 0);
    pGrp.add(body);
    pylonBodies[side] = body;

    for (const [ci, cy] of [[1, L.plinthH + 0.14], [2, L.plinthH + L.pylonH - 0.14]]) {
      const collar = makeMesh(`pylon_collar_${side}_${ci}`, collarGeo, matTrim);
      collar.position.set(px, cy, 0);
      pGrp.add(collar);
    }

    const chGeo = makeRecessedPanel(L.chDepth, L.chHeight, L.chWidth, 0.032, 0.046, 0.008, {
      upAxis: sgn < 0 ? '+x' : '-x'
    });
    const chMesh = makeMesh(`emitter_channel_${side}`, chGeo, matTrim);
    chMesh.position.set(px - sgn * (L.pylonW * 0.5 - L.chDepth * 0.5 + 0.014), L.chMidY, 0);
    pGrp.add(chMesh);
    chGeo.dispose();

    for (let bi = 0; bi < L.beamCount; bi++) {
      const t = L.beamCount === 1 ? 0.5 : bi / (L.beamCount - 1);
      const by = L.beamBotY + t * (L.beamTopY - L.beamBotY);
      const nozzle = makeMesh(`emitter_nozzle_${side}_${bi + 1}`, nozzleGeo, matMetal);
      nozzle.rotation.z = sgn < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      nozzle.position.set(px - sgn * (L.pylonW * 0.5 - 0.025), by, 0);
      pGrp.add(nozzle);

      const diode = makeMesh(`emitter_diode_${side}_${bi + 1}`, lensGeo, matLaser, false);
      diode.position.set(px - sgn * (L.pylonW * 0.5 + 0.038), by, 0);
      pGrp.add(diode);

      const lens = makeMesh(`emitter_lens_${side}_${bi + 1}`, lensGeo, matGlass, false);
      lens.scale.set(1.22, 1.22, 1.22);
      lens.position.set(px - sgn * (L.pylonW * 0.5 + 0.044), by, 0);
      pGrp.add(lens);
    }

    for (const [fi, fy] of [[1, L.plinthH + 0.65], [2, L.plinthH + 1.15], [3, L.plinthH + 1.65]]) {
      const fin = makeMesh(`pylon_fin_${side}_${fi}`, finGeo, matAccent);
      fin.position.set(px + sgn * (L.pylonW * 0.5 + 0.014), fy, 0);
      pGrp.add(fin);
    }

    const cap = makeMesh(`rear_capacitor_${side}`, capGeo, matMetal);
    cap.position.set(px, L.plinthH + 0.36, -L.pylonD * 0.5 - L.rCap * 0.72);
    pGrp.add(cap);

    const cableGeo = makeTaperedTube([
      [px, L.plinthH + 0.04, -L.plinthD * 0.42],
      [px, L.plinthH + 0.16, -L.pylonD * 0.5 - L.rCap * 0.95],
      [px, L.plinthH + 0.38, -L.pylonD * 0.5 - L.rCap * 0.75]
    ], 0.022, 10, 8);
    pGrp.add(makeMesh(`rear_conduit_${side}`, cableGeo, matRubber));
    cableGeo.dispose();

    const cableTopGeo = makeTaperedTube([
      [px, L.plinthH + 0.78, -L.pylonD * 0.5 - L.rCap * 0.68],
      [px, L.plinthH + 1.02, -L.pylonD * 0.5 - L.rCap * 0.82],
      [px, L.plinthH + 1.16, -L.pylonD * 0.42]
    ], 0.020, 10, 8);
    pGrp.add(makeMesh(`rear_conduit_top_${side}`, cableTopGeo, matRubber));
    cableTopGeo.dispose();

    const hingeX = px - sgn * (L.pylonW * 0.5 + 0.024);
    const hingeZ = L.pylonD * 0.5 + 0.024;
    for (const [hi, hy] of [[1, L.chMidY - L.shutterH * 0.36], [2, L.chMidY + L.shutterH * 0.36]]) {
      const knuckle = makeMesh(`shutter_hinge_${side}_${hi}`, hingeGeo, matMetal);
      knuckle.position.set(hingeX, hy, hingeZ);
      pGrp.add(knuckle);
      makeStrutBetween(
        `shutter_bracket_${side}_${hi}`,
        [px - sgn * (L.pylonW * 0.42), hy, L.pylonD * 0.44],
        [hingeX, hy, hingeZ],
        0.015, matTrim, { embed: 0.01, parent: pGrp }
      );
    }

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.chMidY, hingeZ], {
      role: 'emitter_shutter',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [-92, 0] } : { y: [0, 92] },
      defaultOpenRatio: L.openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
      rot: [0, (side === 'l' ? -1 : 1) * L.openAmount * (Math.PI * 0.5), 0]
    });
    const shutterMesh = makeMesh(`emitter_shutter_${side}`, shutterGeo, matTrim);
    shutterMesh.position.set(sgn * (L.shutterW * 0.5), 0, 0);
    doorOffset.add(shutterMesh);

    mountSurfaceDecal(`shutter_stripe_${side}`, shutterMesh, matShutterDecal, [L.shutterW * 0.78, L.shutterH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: doorOffset
    });

    if (!L.hasOverheadGantry) {
      const topCap = makeMesh(`pylon_cap_${side}`, capTopGeo, matTrim);
      topCap.position.set(px, L.plinthH + L.pylonH - 0.025, 0);
      pGrp.add(topCap);

      const bBase = makeMesh(`pillar_beacon_base_${side}`, beaconBaseGeo, matMetal);
      bBase.position.set(px, L.plinthH + L.pylonH + 0.095, 0);
      pGrp.add(bBase);

      const bCore = makeMesh(`pillar_beacon_core_${side}`, beaconCoreGeo, matStatus, false);
      bCore.position.set(px, L.plinthH + L.pylonH + 0.148, 0);
      pGrp.add(bCore);

      const bDome = makeMesh(`pillar_beacon_dome_${side}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(px, L.plinthH + L.pylonH + 0.142, 0);
      pGrp.add(bDome);
    }
  }

  mountSurfaceDecal('pylon_r_warning_plate', pylonBodies.r, matHazardDecal, [L.pylonW * 0.80, 0.14], {
    face: '+z',
    offsetUV: [0, 0.78],
    surfaceOffset: 0.0045,
    parent: pylonGroups.r
  });

  const consoleX = -L.pylonX - L.pylonW * 0.5 - 0.14;
  const consoleY = L.plinthH + 1.06;
  const consoleZ = 0.08;
  makeStrutBetween('console_arm_top', [-L.pylonX - L.pylonW * 0.42, consoleY + 0.08, consoleZ], [consoleX + 0.06, consoleY + 0.08, consoleZ], 0.024, matMetal, { embed: 0.015, parent: pylonGroups.l });
  makeStrutBetween('console_arm_bot', [-L.pylonX - L.pylonW * 0.42, consoleY - 0.08, consoleZ], [consoleX + 0.06, consoleY - 0.08, consoleZ], 0.024, matMetal, { embed: 0.015, parent: pylonGroups.l });

  const consoleGeo = makeRecessedPanel(0.24, 0.34, 0.14, 0.024, 0.026, 0.010, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('override_console', consoleGeo, matBody));
  consoleMesh.position.set(consoleX, consoleY, consoleZ);
  pylonGroups.l.add(consoleMesh);
  consoleGeo.dispose();

  const matKeypadDecal = makeCanvasDecal('mat_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = statusHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = statusHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(L.openAmount >= 0.85 ? 'SAFE' : 'LOCK', w * 0.5, h * 0.30, w - 36);
    ctx2d.fillStyle = '#2A3A4A';
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        ctx2d.fillRect(36 + c * 64, 128 + r * 48, 48, 34);
      }
    }
  }, { width: 256, height: 256, roughness: 0.18, metalness: 0.08, transparent: false });

  mountSurfaceDecal('console_screen_decal', consoleMesh, matKeypadDecal, [0.18, 0.24], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022,
    surfaceOffset: 0.004,
    parent: pylonGroups.l
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [consoleX - 0.125, consoleY, consoleZ + 0.01], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: L.openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(L.openAmount - 0.5) * 1.4, 0, 0] });
  const leverShaftGeo = new THREE.CylinderGeometry(0.012, 0.014, 0.18, 8);
  const leverShaft = makeMesh('override_lever_shaft', leverShaftGeo, matMetal);
  leverShaft.position.set(-0.022, 0.08, 0);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverHubGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.044, 10);
  const leverHub = makeMesh('override_lever_hub', leverHubGeo, matTrim);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(-0.010, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.032, 10, 8);
  const leverKnob = makeMesh('override_lever_knob', leverKnobGeo, matStatus);
  leverKnob.position.set(-0.022, 0.175, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 0] }
  }));

  if (L.openAmount < 0.88) {
    const beamRadius = L.rBeam * (1.0 - L.openAmount * 0.45);
    const beamGeo = new THREE.CylinderGeometry(beamRadius, beamRadius, L.beamSpan, 8);
    for (let bi = 0; bi < L.beamCount; bi++) {
      const t = L.beamCount === 1 ? 0.5 : bi / (L.beamCount - 1);
      const by = L.beamBotY + t * (L.beamTopY - L.beamBotY) - L.chMidY;
      const beam = makeMesh(`laser_beam_${bi + 1}`, beamGeo, matLaser, false);
      beam.rotation.z = Math.PI * 0.5;
      beam.position.set(0, by, 0);
      corePivot.add(beam);
    }
    beamGeo.dispose();
  }

  let gantryGroup = null;
  if (L.hasOverheadGantry) {
    gantryGroup = makeGroup('gantry_top_group');
    animGroup.add(gantryGroup);

    const beamW = L.gateWidth + L.pylonW + 0.08;
    const gantryGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamW, L.gantryH, L.gantryD, 0.024, { segments: 2, smoothness: L.smooth }));
    const gantryMesh = markNamedPart(makeMesh('overhead_gantry_beam', gantryGeo, matBody));
    gantryMesh.position.set(0, L.gantryY, 0);
    gantryGroup.add(gantryMesh);
    gantryGeo.dispose();

    const trimBandGeo = makeRoundedBox(beamW + 0.02, 0.044, L.gantryD + 0.024, 0.008, 1, L.smooth);
    const topBand = makeMesh('gantry_top_trim', trimBandGeo, matAccent);
    topBand.position.set(0, L.gantryY + L.gantryH * 0.5 - 0.03, 0);
    gantryGroup.add(topBand);
    trimBandGeo.dispose();

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
      makeStrutBetween(
        `gantry_gusset_${side}`,
        [sgn * (L.pylonX - L.pylonW * 0.42), L.gantryY - 0.44, 0],
        [sgn * (L.pylonX - L.pylonW * 0.42 - 0.34), L.gantryY - L.gantryH * 0.42, 0],
        0.026, matTrim, { embed: 0.02, parent: gantryGroup }
      );
    }

    const timerBoxGeo = makeRecessedPanel(0.76, 0.34, 0.14, 0.032, 0.032, 0.012, { upAxis: '+z' });
    const timerBox = markNamedPart(makeMesh('timer_display_housing', timerBoxGeo, matTrim));
    timerBox.position.set(0, L.gantryY + 0.04, L.gantryD * 0.5 + 0.035);
    gantryGroup.add(timerBox);
    timerBoxGeo.dispose();

    const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.24, 0.09, 0.014, 1, L.smooth));
    const rearBox = makeMesh('gantry_rear_module', rearBoxGeo, matTrim);
    rearBox.position.set(0, L.gantryY + 0.02, -L.gantryD * 0.5 - 0.032);
    gantryGroup.add(rearBox);
    rearBoxGeo.dispose();

    const matTimerDecal = makeCanvasDecal('mat_timer_display', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1018';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = statusHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = statusHex;
      ctx2d.font = 'bold 96px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      const labelText = L.openAmount >= 0.85 ? 'OPEN' : `0${Math.max(1, Math.round((1 - L.openAmount) * 5))}.0s`;
      ctx2d.fillText(labelText, w * 0.5, h * 0.44, w - 56);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText(L.openAmount >= 0.85 ? 'PASSAGE CLEAR' : 'TIMED LASER ACTIVE', w * 0.5, h * 0.80, w - 56);
    }, { width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false });

    mountSurfaceDecal('timer_screen_decal', timerBox, matTimerDecal, [0.66, 0.24], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.028,
      surfaceOffset: 0.004,
      parent: gantryGroup
    });

    for (const [bi, bx] of [[1, -L.pylonX * 0.72], [2, 0], [3, L.pylonX * 0.72]]) {
      const bY = L.gantryY + L.gantryH * 0.5 - 0.005;
      const bBase = makeMesh(`gantry_beacon_base_${bi}`, beaconBaseGeo, matMetal);
      bBase.position.set(bx, bY, 0);
      gantryGroup.add(bBase);

      const bCore = makeMesh(`gantry_beacon_core_${bi}`, beaconCoreGeo, bi === 2 ? matLaser : matStatus, false);
      bCore.position.set(bx, bY + 0.052, 0);
      gantryGroup.add(bCore);

      const bDome = makeMesh(`gantry_beacon_dome_${bi}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bx, bY + 0.046, 0);
      gantryGroup.add(bDome);
    }
  }

  plinthGeo.dispose(); pylonBodyGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();
  finGeo.dispose(); capGeo.dispose(); nozzleGeo.dispose(); lensGeo.dispose();
  hingeGeo.dispose(); shutterGeo.dispose(); capTopGeo.dispose();
  beaconBaseGeo.dispose(); beaconDomeGeo.dispose(); beaconCoreGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.chMidY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, L.hasOverheadGantry
    ? [0, L.gantryY + L.gantryH * 0.5 + 0.10, 0]
    : [-L.pylonX, L.plinthH + L.pylonH + 0.20, 0],
    [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  addSocket('slot_1', animGroup, [consoleX, consoleY + 0.175, consoleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(pylonGroups.l, { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pylonGroups.r, { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(threshMesh, { name: 'col_threshold', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (gantryGroup) {
    addAutoCollider(gantryGroup, { name: 'col_gantry_top', type: 'box', parentNode: animGroup, layer: 'prop' });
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