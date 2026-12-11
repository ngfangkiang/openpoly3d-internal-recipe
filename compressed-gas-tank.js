// Asset: compressed_gas_tank | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial pressurized gas cylinder with sculpted dome, rubber bumper rings, protective collar/cage,
// circular pressure gauge, articulated shutoff lever & handwheel valve, and twin-manifold option.

export const meta = {
  id: 'compressed_gas_tank',
  name: 'Compressed Gas Tank',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['industrial', 'gas', 'tank', 'cylinder', 'hazard', 'pressure', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hose_port: 'Side brass quick-connect regulator outlet for attaching flexible gas hoses or pipes',
    valve_fx: 'Top vent nozzle anchor for hiss steam, gas leak, or ignition VFX',
    top_stack: 'Top center clearance point on valve guard or cage for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'oxygen_teal', 'industrial_yellow', 'cryo_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    tankConfig: {
      type: 'select',
      group: 'structure',
      default: 'single_cage',
      options: ['single_bare', 'single_cage', 'twin_manifold']
    },
    valveOpen: {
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
      label: 'Hazard Red Caged Tank',
      values: { colorway: 'hazard_red', accentColor: '', tankHeight: 1.28, tankConfig: 'single_cage', valveOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oxygen Cylinder',
      values: { colorway: 'oxygen_teal', accentColor: '', tankHeight: 0.95, tankConfig: 'single_bare', valveOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Twin Industrial Manifold',
      values: { colorway: 'industrial_yellow', accentColor: '', tankHeight: 1.50, tankConfig: 'twin_manifold', valveOpen: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Cryo Night Venting Tank',
      values: { colorway: 'cryo_slate', accentColor: '#00E5FF', tankHeight: 1.32, tankConfig: 'single_cage', valveOpen: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Open Workshop Rig',
      values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', tankHeight: 1.15, tankConfig: 'twin_manifold', valveOpen: 1.0, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'industrial_hazard_barrel',
    'welding_torch_cart',
    'steel_pipe_manifold',
    'hazard_warning_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'oxygen_teal', 'industrial_yellow', 'cryo_slate'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.95, 1.55, 1.28);
  const tankConfig = pick(options.tankConfig, ['single_bare', 'single_cage', 'twin_manifold'], 'single_cage');
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, tankConfig, valveOpen, nightMode, scale: scaleVal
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
    hazard_red:        { body: '#C93B4B', shoulder: '#E5A93B', steel: '#3A414A', brass: '#D4A24C', wheel: '#D94336', led: '#FF9E2C', label: 'FLAMMABLE', code: 'UN 1075' },
    oxygen_teal:       { body: '#2E8B7A', shoulder: '#EEF5FB', steel: '#414A54', brass: '#D4A24C', wheel: '#2F6FD6', led: '#3FB950', label: 'OXYGEN O2', code: 'UN 1072' },
    industrial_yellow: { body: '#DDA12A', shoulder: '#3A414A', steel: '#363C44', brass: '#CFA049', wheel: '#C93B4B', led: '#FF9E2C', label: 'HIGH PRESS', code: 'UN 1001' },
    cryo_slate:        { body: '#4A5B6E', shoulder: '#8FD3F4', steel: '#2F3540', brass: '#B8C4D0', wheel: '#00B8D4', led: '#00E5FF', label: 'CRYO N2', code: 'UN 1977' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const isTwin = tankConfig === 'twin_manifold';
  const hasCage = tankConfig === 'single_cage';
  const plinthH = (hasCage || isTwin) ? 0.052 * S : 0.024 * S;
  const bodyTotalH = tankHeight * S;
  const rTank = (isTwin ? 0.145 : 0.165) * S;
  const rNeck = 0.044 * S;
  const domeH = rTank * 0.92;
  const neckH = 0.068 * S;
  const cylBaseY = plinthH;
  const cylStraightTopY = cylBaseY + Math.max(0.46 * S, bodyTotalH - domeH - neckH - plinthH);
  const domeTopY = cylStraightTopY + domeH;
  const neckTopY = domeTopY + neckH;
  const tankOffsetX = isTwin ? (rTank + 0.042 * S) : 0;
  const rBumper = rTank + 0.014 * S;
  const rGauge = 0.056 * S;
  const rWheel = 0.072 * S;
  const valveStemTopY = neckTopY + 0.135 * S;
  const cageHalfW = rTank + 0.068 * S;
  const cageTopY = valveStemTopY + 0.085 * S;
  const regY = neckTopY + 0.062 * S;
  const regZ = isTwin ? 0.065 * S : 0.095 * S;

  const L = strictLayout({
    S, isTwin, hasCage, plinthH, bodyTotalH, rTank, rNeck, domeH, neckH,
    cylBaseY, cylStraightTopY, domeTopY, neckTopY, tankOffsetX, rBumper,
    rGauge, rWheel, valveStemTopY, cageHalfW, cageTopY, regY, regZ
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBody = makeMat('mat_tank_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.36,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matShoulder = makeMat('mat_tank_shoulder', 'secondary_trim', {
    color: pal.shoulder, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.30,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_tank_rubber', 'stone_mineral', {
    color: '#2A2F36', roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWheel = makeMat('mat_tank_wheel', 'cloth_accent', {
    color: pal.wheel, roughness: 0.44, metalness: 0.12,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_tank_hazard_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(8, 12, w - 16, h - 24);
    ctx2d.strokeStyle = '#E8B838';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 16, w - 24, h - 32);

    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.40);
    ctx2d.rotate(Math.PI / 4);
    ctx2d.fillStyle = pal.body === '#DDA12A' ? '#D94336' : '#E8B838';
    ctx2d.fillRect(-38, -38, 76, 76);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(-34, -34, 68, 68);
    ctx2d.restore();

    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, h * 0.41, 44);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.72, w - 44);
    ctx2d.fillStyle = '#E8B838';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText(pal.code, w * 0.5, h * 0.85, w - 44);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });

  const matGaugeDial = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.75, Math.PI * 1.45);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.45, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D94336';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#252B33';
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (0.75 + (i / 10) * 1.5);
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#252B33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + rad * 0.45, rad * 0.9);

    const needleAng = Math.PI * (0.95 + valveOpen * 0.95);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleAng) * rad * 0.18, cy - Math.sin(needleAng) * rad * 0.18);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.72, cy + Math.sin(needleAng) * rad * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#252B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.04,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFF0C8', nightEmissiveIntensity: 0.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.body);
    if (matByName.mat_tank_shoulder) matByName.mat_tank_shoulder.color.set(p.shoulder);
    if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_wheel) matByName.mat_tank_wheel.color.set(p.wheel);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.20);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, '#FFF6E5', 0.04);
      setNightEmissive(matByName.mat_gauge_dial_decal, '#FFF0C8', 0.45);
    }
  });

  const cylH = L.cylStraightTopY - L.cylBaseY;
  const tankBodyPairs = [
    [0, 0],
    [L.rTank * 0.90, 0],
    [L.rTank * 0.98, 0.018 * S],
    [L.rTank * 1.00, 0.048 * S],
    [L.rTank * 1.012, 0.056 * S],
    [L.rTank * 1.00, 0.068 * S],
    [L.rTank * 1.00, cylH - 0.040 * S],
    [L.rTank * 1.012, cylH - 0.028 * S],
    [L.rTank * 0.996, cylH],
    [L.rTank * 0.92, cylH + L.domeH * 0.34],
    [L.rTank * 0.74, cylH + L.domeH * 0.68],
    [L.rTank * 0.46, cylH + L.domeH * 0.92],
    [L.rNeck * 1.15, cylH + L.domeH],
    [0, cylH + L.domeH]
  ];
  const tankBodyGeo = makeLatheProfile(tankBodyPairs, 28);

  const shoulderBandPairs = [
    [0, cylH + L.domeH * 0.16],
    [L.rTank * 0.968, cylH + L.domeH * 0.16],
    [L.rTank * 0.936, cylH + L.domeH * 0.34],
    [L.rTank * 0.760, cylH + L.domeH * 0.68],
    [L.rTank * 0.490, cylH + L.domeH * 0.91],
    [0, cylH + L.domeH * 0.91]
  ];
  const shoulderBandGeo = makeLatheProfile(shoulderBandPairs, 28);

  const neckBossPairs = [
    [0, 0],
    [L.rNeck * 1.24, 0],
    [L.rNeck * 1.24, 0.018 * S],
    [L.rNeck * 1.02, 0.024 * S],
    [L.rNeck * 1.02, L.neckH * 0.72],
    [L.rNeck * 1.12, L.neckH * 0.78],
    [L.rNeck * 1.12, L.neckH],
    [0, L.neckH]
  ];
  const neckBossGeo = makeLatheProfile(neckBossPairs, 20);

  const bumperPairs = [
    [0, -0.022 * S],
    [L.rTank * 0.95, -0.022 * S],
    [L.rBumper, -0.016 * S],
    [L.rBumper + 0.004 * S, 0],
    [L.rBumper, 0.016 * S],
    [L.rTank * 0.95, 0.022 * S],
    [0, 0.022 * S]
  ];
  const bumperGeo = makeLatheProfile(bumperPairs, 24);

  const footRingPairs = [
    [0, 0],
    [L.rTank * 1.06, 0],
    [L.rTank * 1.06, 0.014 * S],
    [L.rTank * 0.99, 0.026 * S],
    [L.rTank * 0.98, 0.044 * S],
    [0, 0.044 * S]
  ];
  const footRingGeo = makeLatheProfile(footRingPairs, 24);

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rNeck * 0.88, Math.sin(a) * L.rNeck * 0.88]);
  }
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.028 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));

  const tankXs = L.isTwin ? [-L.tankOffsetX, L.tankOffsetX] : [0];
  let primaryTankMesh = null;

  for (const [idx, tx] of tankXs.entries()) {
    const suffix = L.isTwin ? (idx === 0 ? '_r' : '_l') : '';
    const tankMesh = markNamedPart(makeMesh(`gas_tank_body${suffix}`, tankBodyGeo, matBody));
    tankMesh.position.set(tx, L.cylBaseY, 0);
    animGroup.add(tankMesh);
    if (idx === 0) primaryTankMesh = tankMesh;

    const shoulderMesh = makeMesh(`gas_tank_shoulder${suffix}`, shoulderBandGeo, matShoulder);
    shoulderMesh.position.set(tx, L.cylBaseY, 0);
    animGroup.add(shoulderMesh);

    const neckMesh = makeMesh(`gas_tank_neck${suffix}`, neckBossGeo, matSteel);
    neckMesh.position.set(tx, L.domeTopY - 0.008 * S, 0);
    animGroup.add(neckMesh);

    const glandNut = makeMesh(`gas_tank_gland_nut${suffix}`, hexNutGeo, matBrass);
    glandNut.position.set(tx, L.neckTopY + 0.008 * S, 0);
    animGroup.add(glandNut);

    for (const [bIdx, by] of [[1, L.cylBaseY + cylH * 0.22], [2, L.cylBaseY + cylH * 0.80]]) {
      const bumper = makeMesh(`gas_tank_bumper_${bIdx}${suffix}`, bumperGeo, matRubber);
      bumper.position.set(tx, by, 0);
      animGroup.add(bumper);
    }

    if (!L.hasCage && !L.isTwin) {
      const footRing = markNamedPart(makeMesh('gas_tank_foot_ring', footRingGeo, matSteel));
      footRing.position.set(tx, 0, 0);
      animGroup.add(footRing);

      const padGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.056 * S, 0.006 * S, 1, smoothVal);
      for (let pi = 0; pi < 4; pi++) {
        const pa = (pi / 4) * Math.PI * 2 + Math.PI / 4;
        const pad = makeMesh(`gas_tank_foot_pad_${pi + 1}`, padGeo, matRubber);
        pad.position.set(tx + Math.cos(pa) * L.rTank * 0.86, 0.009 * S, Math.sin(pa) * L.rTank * 0.86);
        animGroup.add(pad);
      }
      padGeo.dispose();
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.016 * S, 0.004 * S, 1, smoothVal));
    const serialPlate = makeMesh(`gas_tank_serial_plate${suffix}`, plateGeo, matSteel);
    serialPlate.position.set(tx, L.cylBaseY + cylH * 0.56, -(L.rTank + 0.004 * S));
    animGroup.add(serialPlate);
    plateGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const rv = makeMesh(`serial_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}${suffix}`, rivetGeo, matBrass);
        rv.position.set(tx + sx * 0.042 * S, L.cylBaseY + cylH * 0.56 + sy * 0.022 * S, -(L.rTank + 0.011 * S));
        animGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    mountSurfaceDecal(`tank_hazard_stencil${suffix}`, tankMesh, matHazardDecal, [L.rTank * 1.18, L.rTank * 1.18], {
      face: '+z',
      offsetUV: [0, -0.04 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }
  tankBodyGeo.dispose(); shoulderBandGeo.dispose(); neckBossGeo.dispose();
  bumperGeo.dispose(); footRingGeo.dispose(); hexNutGeo.dispose();

  if (L.hasCage) {
    const plinthW = L.cageHalfW * 2.08;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, plinthW, 0.014 * S, 2, smoothVal));
    const plinthMesh = markNamedPart(makeMesh('safety_cage_plinth', plinthGeo, matSteel));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cornerR = 0.014 * S;
    const postOffset = L.cageHalfW * 0.88;
    const midY = L.cylBaseY + cylH * 0.54;
    const topRingY = L.cageTopY - 0.026 * S;
    for (const [ci, cx, cz] of [[1, -postOffset, -postOffset], [2, postOffset, -postOffset], [3, -postOffset, postOffset], [4, postOffset, postOffset]]) {
      makeStrutBetween(`cage_post_${ci}`, [cx, L.plinthH * 0.7, cz], [cx, topRingY, cz], cornerR, matSteel, { embed: 0.012 * S, parent: animGroup });
    }

    const railPairs = [
      [[-postOffset, topRingY, -postOffset], [postOffset, topRingY, -postOffset]],
      [[-postOffset, topRingY, postOffset], [postOffset, topRingY, postOffset]],
      [[-postOffset, topRingY, -postOffset], [-postOffset, topRingY, postOffset]],
      [[postOffset, topRingY, -postOffset], [postOffset, topRingY, postOffset]],
      [[-postOffset, midY, -postOffset], [postOffset, midY, -postOffset]],
      [[-postOffset, midY, -postOffset], [-postOffset, midY, postOffset]],
      [[postOffset, midY, -postOffset], [postOffset, midY, postOffset]]
    ];
    for (const [ri, [pA, pB]] of railPairs.entries()) {
      makeStrutBetween(`cage_rail_${ri + 1}`, pA, pB, 0.012 * S, matSteel, { embed: 0.010 * S, parent: animGroup });
    }

    const lugPts = [[-0.036 * S, 0], [0.036 * S, 0], [0.026 * S, 0.048 * S], [-0.026 * S, 0.048 * S]];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`cage_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * postOffset, topRingY + 0.006 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const clampStrapPts = [];
    for (let i = 0; i <= 12; i++) {
      const a = -Math.PI * 0.25 + (i / 12) * Math.PI * 1.5;
      clampStrapPts.push([Math.cos(a) * (L.rTank + 0.012 * S), midY, Math.sin(a) * (L.rTank + 0.012 * S)]);
    }
    const clampGeo = makeTaperedTube(clampStrapPts, 0.016 * S, 20, 8, { profile: 'strap', aspect: 0.45 });
    const clampMesh = makeMesh('cage_tank_clamp', clampGeo, matBrass);
    animGroup.add(clampMesh);
    clampGeo.dispose();
  } else if (L.isTwin) {
    const skidW = (L.tankOffsetX + L.rTank + 0.068 * S) * 2;
    const skidD = (L.rTank + 0.068 * S) * 2;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.plinthH, skidD, 0.014 * S, 2, smoothVal));
    const skidMesh = markNamedPart(makeMesh('twin_skid_plinth', skidGeo, matSteel));
    skidMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(skidMesh);
    skidGeo.dispose();

    const backZ = -(L.rTank + 0.036 * S);
    const rackTopY = L.domeTopY + 0.04 * S;
    const rackMidY = L.cylBaseY + cylH * 0.62;
    for (const sx of [-1, 1]) {
      const px = sx * (L.tankOffsetX + L.rTank * 0.65);
      makeStrutBetween(`twin_rack_post_${sx > 0 ? 'l' : 'r'}`, [px, L.plinthH * 0.7, backZ], [px, rackTopY, backZ], 0.016 * S, matSteel, { embed: 0.012 * S, parent: animGroup });
    }
    makeStrutBetween('twin_rack_cross_top', [-(L.tankOffsetX + L.rTank * 0.65), rackTopY, backZ], [L.tankOffsetX + L.rTank * 0.65, rackTopY, backZ], 0.015 * S, matSteel, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween('twin_rack_cross_mid', [-(L.tankOffsetX + L.rTank * 0.65), rackMidY, backZ], [L.tankOffsetX + L.rTank * 0.65, rackMidY, backZ], 0.015 * S, matSteel, { embed: 0.012 * S, parent: animGroup });

    const lockBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW * 0.88, 0.036 * S, 0.022 * S, 0.006 * S, 1, smoothVal));
    const lockBar = markNamedPart(makeMesh('twin_front_clamp_bar', lockBarGeo, matBrass));
    lockBar.position.set(0, rackMidY, L.rTank + 0.018 * S);
    animGroup.add(lockBar);
    lockBarGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideX = sx * (L.tankOffsetX + L.rTank * 0.92);
      makeStrutBetween(`twin_side_tie_${sx > 0 ? 'l' : 'r'}`, [sideX, rackMidY, backZ], [sideX, rackMidY, L.rTank + 0.018 * S], 0.010 * S, matSteel, { embed: 0.010 * S, parent: animGroup });
    }

    const manifoldPts = [
      [-L.tankOffsetX, L.neckTopY + 0.024 * S, 0],
      [-L.tankOffsetX, L.regY, 0],
      [0, L.regY, 0],
      [L.tankOffsetX, L.regY, 0],
      [L.tankOffsetX, L.neckTopY + 0.024 * S, 0]
    ];
    const manifoldGeo = makeTaperedTube(manifoldPts, 0.017 * S, 24, 10, { profile: 'round' });
    const manifoldMesh = markNamedPart(makeMesh('twin_brass_manifold', manifoldGeo, matBrass));
    animGroup.add(manifoldMesh);
    manifoldGeo.dispose();
  } else {
    const guardArcPts = [];
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI * 0.16 + (i / 14) * Math.PI * 0.68;
      guardArcPts.push([Math.cos(a) * (L.rTank * 0.68), L.domeTopY + 0.075 * S, -Math.sin(a) * (L.rTank * 0.68)]);
    }
    const guardArcGeo = makeTaperedTube(guardArcPts, 0.016 * S, 20, 10, { profile: 'strap', aspect: 1.8 });
    const guardArc = markNamedPart(makeMesh('valve_guard_collar', guardArcGeo, matSteel));
    animGroup.add(guardArc);
    guardArcGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`guard_leg_${sx > 0 ? 'l' : 'r'}`, [sx * L.rTank * 0.56, L.domeTopY - 0.032 * S, -0.02 * S], [sx * L.rTank * 0.59, L.domeTopY + 0.075 * S, -L.rTank * 0.34], 0.014 * S, matSteel, { embed: 0.014 * S, parent: animGroup });
    }
  }

  const regHostZ = L.regZ;
  makeStrutBetween('valve_spindle_stem', [0, L.isTwin ? L.regY - 0.015 * S : L.neckTopY, 0], [0, L.valveStemTopY, 0], 0.018 * S, matBrass, { embed: 0.014 * S, parent: animGroup });
  makeStrutBetween('regulator_feed_stem', [0, L.regY, 0], [0, L.regY, regHostZ], 0.018 * S, matBrass, { embed: 0.014 * S, parent: animGroup });

  const regBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.072 * S, 0.012 * S, 2, smoothVal));
  const regBlock = markNamedPart(makeMesh('brass_regulator_block', regBlockGeo, matBrass));
  regBlock.position.set(0, L.regY, regHostZ);
  animGroup.add(regBlock);
  regBlockGeo.dispose();

  const ledHousingGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, smoothVal);
  const ledHousing = makeMesh('pressure_sensor_pod', ledHousingGeo, matSteel);
  ledHousing.position.set(0.036 * S, L.regY + 0.034 * S, regHostZ);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(0.011 * S, 12, 8);
  const ledDome = markNamedPart(makeMesh('pressure_status_led', ledDomeGeo, matLed, false));
  ledDome.position.set(0.036 * S, L.regY + 0.046 * S, regHostZ);
  animGroup.add(ledDome);
  ledDomeGeo.dispose();

  const gaugeGroup = makeGroup('pressure_gauge_assembly');
  gaugeGroup.position.set(0, L.regY + 0.008 * S, regHostZ + 0.048 * S);
  gaugeGroup.rotation.x = Math.PI * 0.40;
  animGroup.add(gaugeGroup);

  const bezelPairs = [
    [0, -0.016 * S],
    [L.rGauge * 0.96, -0.016 * S],
    [L.rGauge * 1.04, -0.006 * S],
    [L.rGauge * 1.04, 0.014 * S],
    [L.rGauge * 0.92, 0.018 * S],
    [L.rGauge * 0.88, 0.008 * S],
    [0, 0.008 * S]
  ];
  const bezelGeo = makeLatheProfile(bezelPairs, 24);
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', bezelGeo, matBrass));
  gaugeGroup.add(gaugeBezel);
  bezelGeo.dispose();

  const dialDiskGeo = new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.006 * S, 24);
  const dialDisk = makeMesh('pressure_gauge_backing', dialDiskGeo, matSteel);
  dialDisk.position.set(0, 0.006 * S, 0);
  gaugeGroup.add(dialDisk);
  dialDiskGeo.dispose();

  mountSurfaceDecal('pressure_gauge_face', dialDisk, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: gaugeGroup
  });

  const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.004 * S, 24);
  const gaugeLens = makeMesh('pressure_gauge_glass', lensGeo, matGlass, false);
  gaugeLens.position.set(0, 0.014 * S, 0);
  gaugeGroup.add(gaugeLens);
  lensGeo.dispose();

  const couplerPairs = [
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.022 * S],
    [0.017 * S, 0.026 * S],
    [0.017 * S, 0.056 * S],
    [0.021 * S, 0.062 * S],
    [0.015 * S, 0.072 * S],
    [0, 0.072 * S]
  ];
  const couplerGeo = makeLatheProfile(couplerPairs, 16);
  const hoseCoupler = markNamedPart(makeMesh('hose_quick_coupler', couplerGeo, matBrass));
  hoseCoupler.rotation.z = Math.PI * 0.5;
  hoseCoupler.position.set(-0.040 * S, L.regY, regHostZ);
  animGroup.add(hoseCoupler);
  couplerGeo.dispose();

  const dustChainPts = [
    [-0.088 * S, L.regY, regHostZ],
    [-0.105 * S, L.regY - 0.048 * S, regHostZ + 0.010 * S],
    [-0.082 * S, L.regY - 0.095 * S, regHostZ + 0.004 * S]
  ];
  const dustChainGeo = makeTaperedTube(dustChainPts, 0.0045 * S, 10, 6, { profile: 'round' });
  const dustChain = makeMesh('coupler_cap_tether', dustChainGeo, matSteel);
  animGroup.add(dustChain);
  dustChainGeo.dispose();

  const dustCapGeo = makeRoundedBox(0.026 * S, 0.030 * S, 0.026 * S, 0.006 * S, 1, smoothVal);
  const dustCap = makeMesh('coupler_dust_cap', dustCapGeo, matRubber);
  dustCap.position.set(-0.082 * S, L.regY - 0.105 * S, regHostZ + 0.004 * S);
  animGroup.add(dustCap);
  dustCapGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.048 * S, L.regY, regHostZ], {
    role: 'shutoff_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -valveOpen * 1.35] });

  const leverHubGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 12);
  const leverHub = makeMesh('shutoff_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(0.006 * S, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.125 * S, 0.014 * S, 0.004 * S, 1, smoothVal));
  const leverArm = markNamedPart(makeMesh('shutoff_lever_arm', leverArmGeo, matSteel));
  leverArm.position.set(0.016 * S, 0.056 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = makeRoundedBox(0.028 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, smoothVal);
  const leverGrip = makeMesh('shutoff_lever_grip', leverGripGeo, matWheel);
  leverGrip.position.set(0.016 * S, 0.096 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveStemTopY, 0], {
    role: 'valve_handwheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: valveOpen
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'valve_wheel_offset', { rot: [0, valveOpen * Math.PI * 1.5, 0] });

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.013 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matWheel));
  wheelRim.rotation.x = Math.PI * 0.5;
  wheelOffset.add(wheelRim);
  rimGeo.dispose();

  const wheelCapGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.024 * S, 12);
  const wheelCap = makeMesh('valve_wheel_hub', wheelCapGeo, matBrass);
  wheelOffset.add(wheelCap);
  wheelCapGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const sa = (si / 4) * Math.PI * 2;
    makeStrutBetween(`valve_wheel_spoke_${si + 1}`, [0, 0, 0], [Math.cos(sa) * L.rWheel, 0, Math.sin(sa) * L.rWheel], 0.008 * S, matWheel, { embed: 0.008 * S, parent: wheelOffset });
  }

  addSocket('hose_port', animGroup, [-0.112 * S, L.regY, regHostZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('valve_fx', animGroup, [0, L.valveStemTopY + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasCage ? L.cageTopY : (L.valveStemTopY + 0.030 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_gas_tank_body',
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