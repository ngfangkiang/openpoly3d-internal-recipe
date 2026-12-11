// Asset: variable_message_road_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Portable highway solar Variable Message Sign (VMS) trailer with recessed LED matrix, telescoping mast, and flashing beacons.
// Rig: static_diorama with zeroed sign_yaw_pivot and solar_tilt_pivot | Align: bottom-only

export const meta = {
  id: 'variable_message_road_sign',
  name: 'Variable Message Road Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'customizable_colorway', 'traffic_control'],
  sceneTags: ['road', 'highway', 'sign', 'vms', 'traffic', 'construction', 'billboard', 'led', 'solar'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top sign header mount for extra beacons, radar sensors, or status markers',
    slot_1: 'Front trailer deck utility bay for traffic cones, wheel chocks, or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_orange',
      options: ['highway_orange', 'safety_yellow', 'municipal_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    messageMode: {
      type: 'select',
      group: 'style',
      default: 'caution_work',
      options: ['caution_work', 'lane_closed', 'slow_detour']
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 1.75,
      max: 2.80,
      step: 0.05
    },
    hasSolarAndBeacons: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Solar VMS',
      values: {
        colorway: 'highway_orange',
        accentColor: '',
        messageMode: 'caution_work',
        boardWidth: 2.25,
        hasSolarAndBeacons: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Urban VMS',
      values: {
        colorway: 'municipal_steel',
        accentColor: '',
        messageMode: 'slow_detour',
        boardWidth: 1.75,
        hasSolarAndBeacons: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Expressway Wide VMS',
      values: {
        colorway: 'safety_yellow',
        accentColor: '',
        messageMode: 'lane_closed',
        boardWidth: 2.80,
        hasSolarAndBeacons: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Work-Zone Alert',
      values: {
        colorway: 'highway_orange',
        accentColor: '#FF9E2C',
        messageMode: 'caution_work',
        boardWidth: 2.35,
        hasSolarAndBeacons: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Wired VMS',
      values: {
        colorway: 'safety_yellow',
        accentColor: '#00E5FF',
        messageMode: 'lane_closed',
        boardWidth: 2.50,
        hasSolarAndBeacons: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'highway_traffic_cone',
    'roadwork_barricade_gate',
    'solar_arrow_board',
    'roadside_speed_radar_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_orange', 'safety_yellow', 'municipal_steel'], 'highway_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const messageMode = pick(options.messageMode, ['caution_work', 'lane_closed', 'slow_detour'], 'caution_work');
  const boardWidth = clamp(options.boardWidth, 1.75, 2.80, 2.25);
  const hasSolarAndBeacons = options.hasSolarAndBeacons !== undefined ? Boolean(options.hasSolarAndBeacons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, messageMode, boardWidth, hasSolarAndBeacons, nightMode, scale: scaleVal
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
    highway_orange:  { primary: '#E86A17', chassis: '#2C323B', steel: '#B4C0CC', led: '#FF9E2C', stripeA: '#F5C428', stripeB: '#1E2228' },
    safety_yellow:   { primary: '#E5AE19', chassis: '#2B313A', steel: '#BCC7D2', led: '#FFB020', stripeA: '#E5AE19', stripeB: '#1D2026' },
    municipal_steel: { primary: '#5A6B7C', chassis: '#29303A', steel: '#C2CDD8', led: '#00E5FF', stripeA: '#E0483E', stripeB: '#EEF4FA' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rWheel = 0.29 * S;
  const tireW = 0.17 * S;
  const deckW = 1.32 * S;
  const deckHalfW = deckW * 0.5;
  const deckD = 1.54 * S;
  const deckHalfD = deckD * 0.5;
  const deckH = 0.11 * S;
  const deckY = 0.41 * S;
  const deckTopY = deckY + deckH * 0.5;
  const wheelX = deckHalfW + tireW * 0.5 + 0.045 * S;
  const hitchLen = 0.62 * S;
  const footH = 0.032 * S;
  const mastZ = 0.08 * S;
  const rMastOuter = 0.072 * S;
  const rMastInner = 0.052 * S;
  const boardW = boardWidth * S;
  const boardH = 1.24 * S;
  const boardD = 0.22 * S;
  const boardBotY = 1.72 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const outerMastTopY = 1.32 * S;
  const cabW = 0.88 * S;
  const cabH = 0.54 * S;
  const cabD = 0.44 * S;
  const cabZ = -0.38 * S;
  const solarW = Math.min(boardW * 0.72, 1.72 * S);
  const solarD = 0.64 * S;
  const rBeacon = 0.064 * S;

  const L = strictLayout({
    S, rWheel, tireW, deckW, deckHalfW, deckD, deckHalfD, deckH, deckY, deckTopY,
    wheelX, hitchLen, footH, mastZ, rMastOuter, rMastInner,
    boardW, boardH, boardD, boardBotY, boardCenterY, outerMastTopY,
    cabW, cabH, cabD, cabZ, solarW, solarD, rBeacon, hasSolarAndBeacons
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matPrimary = makeMat('mat_vms_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: weather
  });
  const matChassis = makeMat('mat_vms_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.72, weathering: weather
  });
  const matCabinet = makeMat('mat_vms_cabinet', 'secondary_trim', {
    color: '#1E232A', roughness: 0.62, metalness: 0.18, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_vms_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_vms_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matCaliper = makeMat('mat_vms_hub_accent', 'metal_hardware', {
    color: '#3B434F', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matSolar = makeMat('mat_vms_solar', 'glass_clear', {
    color: '#162C4E', roughness: 0.14, metalness: 0.42, hdrMetalness: 0.68
  });
  const matGlass = makeMat('mat_vms_screen_glass', 'glass_clear', {
    color: '#9ED6F2', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.18, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_vms_beacon', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_vms_status_led', 'emissive_core', {
    color: '#38E068', roughness: 0.15, metalness: 0.10,
    emissive: '#38E068', emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: '#38E068', dayEmissiveIntensity: 0.25,
    nightEmissive: '#38E068', nightEmissiveIntensity: 1.25
  });

  const MESSAGES = {
    caution_work: { line1: 'CAUTION', line2: 'ROAD WORK', line3: 'AHEAD 500M' },
    lane_closed:  { line1: 'RIGHT LANE', line2: 'CLOSED', line3: 'MERGE LEFT <<<' },
    slow_detour:  { line1: 'SLOW DOWN', line2: 'DETOUR >>>', line3: 'MAX 40 KM/H' }
  };
  const msg = MESSAGES[messageMode] || MESSAGES.caution_work;

  const matLedMatrix = makeCanvasDecal('mat_vms_led_matrix', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B0D11';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle unlit LED pixel matrix grid
    ctx2d.fillStyle = '#181C24';
    for (let gx = 12; gx < w - 10; gx += 12) {
      for (let gy = 12; gy < h - 10; gy += 12) {
        ctx2d.fillRect(gx, gy, 4, 4);
      }
    }

    // Illuminated corner hazard brackets
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Three-line high-contrast highway LED message
    ctx2d.fillStyle = ledHex;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText(msg.line1, w * 0.5, h * 0.28, w - 56);
    ctx2d.font = 'bold 58px monospace';
    ctx2d.fillText(msg.line2, w * 0.5, h * 0.55, w - 56);
    ctx2d.font = 'bold 38px monospace';
    ctx2d.fillText(msg.line3, w * 0.5, h * 0.80, w - 64);

    // Scanline/dot-matrix punch over text for authentic LED cluster look
    ctx2d.fillStyle = 'rgba(11, 13, 17, 0.34)';
    for (let sy = 0; sy < h; sy += 6) {
      ctx2d.fillRect(0, sy, w, 2);
    }
  }, {
    width: 512, height: 256, roughness: 0.28, metalness: 0.08,
    transparent: false,
    emissive: true, emissiveIntensity: nightMode ? 1.35 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.35
  });

  const matHazardDecal = makeCanvasDecal('mat_vms_hazard_stripe', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    const step = 44;
    for (let x = -h; x < w + h; x += step * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + step, h);
      ctx2d.lineTo(x + step + h * 0.75, 0);
      ctx2d.lineTo(x + h * 0.75, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#14171D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.10 });

  const matSpecPlate = makeCanvasDecal('mat_vms_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5AE19';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1B1F26';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('VMS-24V', w * 0.5, h * 0.34, w - 32);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SOLAR CTRL', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  const matSolarDecal = makeCanvasDecal('mat_vms_solar_grid', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#142B4D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6EA8E8';
    ctx2d.lineWidth = 3;
    const cols = 6;
    const rows = 4;
    for (let c = 1; c < cols; c++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w / cols) * c, 8);
      ctx2d.lineTo((w / cols) * c, h - 8);
      ctx2d.stroke();
    }
    for (let r = 1; r < rows; r++) {
      ctx2d.beginPath();
      ctx2d.moveTo(8, (h / rows) * r);
      ctx2d.lineTo(w - 8, (h / rows) * r);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#9DC3EA';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, { width: 256, height: 128, roughness: 0.14, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_orange;
    const bHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_vms_primary) matByName.mat_vms_primary.color.set(p.primary);
    if (matByName.mat_vms_chassis) matByName.mat_vms_chassis.color.set(p.chassis);
    if (matByName.mat_vms_steel) matByName.mat_vms_steel.color.set(p.steel);
    if (matByName.mat_vms_beacon) {
      matByName.mat_vms_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_vms_beacon, bHex, 0.32);
      setNightEmissive(matByName.mat_vms_beacon, bHex, 1.65);
    }
    if (matByName.mat_vms_status_led) {
      setDayEmissive(matByName.mat_vms_status_led, '#38E068', 0.25);
      setNightEmissive(matByName.mat_vms_status_led, '#38E068', 1.25);
    }
    if (matByName.mat_vms_led_matrix) {
      setDayEmissive(matByName.mat_vms_led_matrix, '#FFFFFF', 0.45);
      setNightEmissive(matByName.mat_vms_led_matrix, '#FFFFFF', 1.35);
    }
  });

  // ---- 1. Trailer Deck, Bumper Rails & Wheel Assemblies ----
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.022 * S, 2, smooth));
  const deckMesh = markNamedPart(makeMesh('trailer_deck_frame', deckGeo, matPrimary));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const treadGeo = makeRoundedBox(L.deckW - 0.12 * S, 0.026 * S, L.deckD - 0.12 * S, 0.008 * S, 1, 2.6);
  const treadMesh = makeMesh('trailer_deck_tread', treadGeo, matChassis);
  treadMesh.position.set(0, L.deckTopY + 0.009 * S, 0);
  animGroup.add(treadMesh);
  treadGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.08 * S, 0.095 * S, 0.068 * S, 0.014 * S, 2, smooth));
  const frontBumper = markNamedPart(makeMesh('trailer_bumper_front', bumperGeo, matChassis));
  frontBumper.position.set(0, L.deckY, L.deckHalfD + 0.024 * S);
  animGroup.add(frontBumper);

  const rearBumper = markNamedPart(makeMesh('trailer_bumper_rear', bumperGeo, matChassis));
  rearBumper.position.set(0, L.deckY, -L.deckHalfD - 0.024 * S);
  animGroup.add(rearBumper);
  bumperGeo.dispose();

  mountSurfaceDecal('bumper_hazard_front', frontBumper, matHazardDecal, [L.deckW * 0.88, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('bumper_hazard_rear', rearBumper, matHazardDecal, [L.deckW * 0.88, 0.068 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Solid axle beam + twin trailer wheels + protective wheel fenders
  const axleGeo = makeRoundedBox(L.wheelX * 2 + 0.02 * S, 0.072 * S, 0.072 * S, 0.014 * S, 1, 2.6);
  const axleBeam = markNamedPart(makeMesh('trailer_axle_beam', axleGeo, matChassis));
  axleBeam.position.set(0, L.rWheel, 0);
  animGroup.add(axleBeam);
  axleGeo.dispose();

  const fenderTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW + 0.06 * S, 0.036 * S, L.rWheel * 2.15, 0.012 * S, 2, smooth));
  const fenderApronGeo = makeRoundedBox(L.tireW + 0.05 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.5);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const wh = buildVehicleWheel(`trailer_wheel_${side}`, animGroup, {
      scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
    }, {
      tire: matRubber, rim: matSteel, rotor: matCaliper, caliper: matPrimary
    });
    wh.group.position.set(sx * L.wheelX, L.rWheel, 0);

    // Suspension bridge from axle to deck
    makeStrutBetween(`axle_hanger_${side}`, [sx * (L.deckHalfW - 0.12 * S), L.rWheel, 0], [sx * (L.deckHalfW - 0.12 * S), L.deckY, 0], 0.036 * S, matChassis, {
      embed: 0.025 * S, parent: animGroup
    });

    // Wheel arch fender with generous tire clearance
    const fTop = makeMesh(`wheel_fender_top_${side}`, fenderTopGeo, matPrimary);
    fTop.position.set(sx * L.wheelX, L.rWheel * 2 + 0.052 * S, 0);
    animGroup.add(fTop);

    for (const sz of [-1, 1]) {
      const fApron = makeMesh(`wheel_fender_apron_${side}_${sz > 0 ? 'f' : 'b'}`, fenderApronGeo, matPrimary);
      fApron.position.set(sx * L.wheelX, L.rWheel * 2 - 0.02 * S, sz * (L.rWheel * 1.06));
      fApron.rotation.x = sz * 0.28;
      animGroup.add(fApron);
    }
    makeStrutBetween(`fender_stay_${side}`, [sx * (L.deckHalfW - 0.02 * S), L.deckY + 0.02 * S, 0], [sx * L.wheelX, L.rWheel * 2 + 0.04 * S, 0], 0.024 * S, matChassis, {
      embed: 0.02 * S, parent: animGroup
    });
  }
  fenderTopGeo.dispose();
  fenderApronGeo.dispose();

  // ---- 2. Four Corner Outrigger Stabilizer Jacks (Grounded at y = 0) ----
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.008 * S, 1, 2.8));
  const jackSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.24 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const jackCrankGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 6, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const jx = sx * (L.deckHalfW - 0.04 * S);
      const jz = sz * (L.deckHalfD - 0.12 * S);

      const pad = makeMesh(`jack_pad_${tag}`, padGeo, matChassis);
      pad.position.set(jx, L.footH * 0.5, jz);
      animGroup.add(pad);

      makeStrutBetween(`jack_leg_${tag}`, [jx, L.footH * 0.5, jz], [jx, L.deckY + 0.10 * S, jz], 0.022 * S, matSteel, {
        embed: 0.015 * S, parent: animGroup
      });

      const sleeve = makeMesh(`jack_sleeve_${tag}`, jackSleeveGeo, matPrimary);
      sleeve.position.set(jx, L.deckY + 0.04 * S, jz);
      animGroup.add(sleeve);

      const crank = makeMesh(`jack_crank_${tag}`, jackCrankGeo, matSteel);
      crank.position.set(jx, L.deckY + 0.18 * S, jz);
      crank.rotation.x = Math.PI * 0.5;
      animGroup.add(crank);
    }
  }
  padGeo.dispose();
  jackSleeveGeo.dispose();
  jackCrankGeo.dispose();

  // ---- 3. Rear A-Frame Tow Hitch Tongue & Coupler (Back-3/4 Polish) ----
  const hitchApexZ = -L.deckHalfD - L.hitchLen;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hitch_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.deckHalfW - 0.22 * S), L.deckY, -L.deckHalfD + 0.04 * S],
      [0, L.deckY, hitchApexZ + 0.04 * S],
      0.032 * S,
      matChassis,
      { embed: 0.02 * S, parent: animGroup }
    );
  }
  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.20 * S, 0.018 * S, 2, smooth));
  const coupler = markNamedPart(makeMesh('tow_hitch_coupler', couplerGeo, matSteel));
  coupler.position.set(0, L.deckY + 0.01 * S, hitchApexZ - 0.03 * S);
  animGroup.add(coupler);
  couplerGeo.dispose();

  // Jockey jack foot at rear hitch
  const jockeyPadGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 1, 2.6);
  const jockeyPad = makeMesh('hitch_jockey_pad', jockeyPadGeo, matChassis);
  jockeyPad.position.set(0, L.footH * 0.5, hitchApexZ + 0.14 * S);
  animGroup.add(jockeyPad);
  jockeyPadGeo.dispose();

  makeStrutBetween('hitch_jockey_post', [0, L.footH * 0.5, hitchApexZ + 0.14 * S], [0, L.deckY + 0.16 * S, hitchApexZ + 0.14 * S], 0.022 * S, matSteel, {
    embed: 0.015 * S, parent: animGroup
  });

  // ---- 4. Battery & Controller Cabinet + Front Utility Tray ----
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.024 * S, 2, smooth, 0.96));
  const cabMesh = markNamedPart(makeMesh('battery_control_cabinet', cabGeo, matPrimary));
  cabMesh.position.set(0, L.deckTopY + L.cabH * 0.5, L.cabZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.042 * S, L.cabD + 0.036 * S, 0.014 * S, 2, smooth));
  const cabLid = makeMesh('cabinet_weather_lid', cabLidGeo, matChassis);
  cabLid.position.set(0, L.deckTopY + L.cabH + 0.012 * S, L.cabZ);
  animGroup.add(cabLid);
  cabLidGeo.dispose();

  const cabDoorGeo = makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.68, 0.032 * S, 0.034 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const cabDoor = makeMesh('cabinet_access_panel', cabDoorGeo, matChassis);
  cabDoor.position.set(0, L.deckTopY + L.cabH * 0.50, L.cabZ - L.cabD * 0.5 - 0.008 * S);
  animGroup.add(cabDoor);
  cabDoorGeo.dispose();

  const statusLed = makeMesh('cabinet_status_led', new THREE.SphereGeometry(0.016 * S, 8, 6), matStatusLed, false);
  statusLed.position.set(L.cabW * 0.28, L.deckTopY + L.cabH * 0.78, L.cabZ - L.cabD * 0.5 - 0.018 * S);
  animGroup.add(statusLed);

  mountSurfaceDecal('cabinet_spec_decal', cabMesh, matSpecPlate, [0.28 * S, 0.14 * S], {
    face: '-z', offsetUV: [-0.08 * S, 0.04 * S], surfaceOffset: 0.024 * S, parent: animGroup
  });

  // Front utility chock tray
  const trayGeo = makeRecessedPanel(0.76 * S, 0.095 * S, 0.34 * S, 0.032 * S, 0.068 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = makeMesh('front_utility_tray', trayGeo, matChassis);
  trayMesh.position.set(0, L.deckTopY + 0.045 * S, L.deckHalfD - 0.24 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // ---- 5. Telescoping Galvanized Mast, Diagonal Braces & Power Conduit ----
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.052 * S, 0.32 * S, 0.012 * S, 2, smooth));
  const mastFlange = markNamedPart(makeMesh('mast_base_flange', flangeGeo, matChassis));
  mastFlange.position.set(0, L.deckTopY + 0.022 * S, L.mastZ);
  animGroup.add(mastFlange);
  flangeGeo.dispose();

  const outerMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastOuter * 2, L.outerMastTopY - L.deckTopY, L.rMastOuter * 2, 0.016 * S, 2, smooth));
  const outerMast = markNamedPart(makeMesh('mast_outer_column', outerMastGeo, matSteel));
  outerMast.position.set(0, (L.deckTopY + L.outerMastTopY) * 0.5, L.mastZ);
  animGroup.add(outerMast);
  outerMastGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastOuter * 2.45, 0.085 * S, L.rMastOuter * 2.45, 0.014 * S, 2, smooth));
  const mastCollar = makeMesh('mast_lock_collar', collarGeo, matPrimary);
  mastCollar.position.set(0, L.outerMastTopY - 0.02 * S, L.mastZ);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  const innerMastH = L.boardBotY - L.outerMastTopY + 0.14 * S;
  const innerMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastInner * 2, innerMastH, L.rMastInner * 2, 0.012 * S, 2, smooth));
  const innerMast = markNamedPart(makeMesh('mast_inner_column', innerMastGeo, matSteel));
  innerMast.position.set(0, L.outerMastTopY + innerMastH * 0.5 - 0.04 * S, L.mastZ);
  animGroup.add(innerMast);
  innerMastGeo.dispose();

  // Diagonal stabilizer struts from deck corners to mast collar
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `mast_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.deckHalfW - 0.14 * S), L.deckTopY + 0.01 * S, L.mastZ + 0.24 * S],
      [sx * (L.rMastOuter + 0.01 * S), L.outerMastTopY - 0.03 * S, L.mastZ],
      0.022 * S,
      matChassis,
      { embed: 0.02 * S, parent: animGroup }
    );
  }

  // Coiled umbilical power cable from battery cabinet up to sign cabinet
  const cablePts = [
    [0.24 * S, L.deckTopY + L.cabH * 0.65, L.cabZ + L.cabD * 0.45],
    [0.18 * S, L.deckTopY + 0.55 * S, L.mastZ - 0.12 * S],
    [0.14 * S, L.outerMastTopY, L.mastZ - 0.11 * S],
    [0.12 * S, L.boardBotY + 0.06 * S, L.mastZ - 0.06 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 16, 8);
  const cableMesh = makeMesh('mast_power_conduit', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // ---- 6. Articulated Sign Board Assembly (Zeroed sign_yaw_pivot) ----
  const signYawPivot = markNamedPart(mountPivotAtLocal('sign_yaw_pivot', animGroup, [0, L.boardCenterY, L.mastZ], {
    role: 'sign_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] }
  }));

  // Mounting yoke cradle beneath LED board
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.12 * S, L.boardD + 0.06 * S, 0.016 * S, 2, smooth));
  const yokeMesh = makeMesh('sign_mast_yoke', yokeGeo, matChassis);
  yokeMesh.position.set(0, -L.boardH * 0.5 - 0.02 * S, 0);
  signYawPivot.add(yokeMesh);
  yokeGeo.dispose();

  // Main LED cabinet housing
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.032 * S, 2, smooth));
  const boardMesh = markNamedPart(makeMesh('vms_led_cabinet', boardGeo, matCabinet));
  signYawPivot.add(boardMesh);
  boardGeo.dispose();

  // Chunky high-visibility perimeter trim rails (stepped proud of cabinet to avoid Z-fighting)
  const trimThick = 0.058 * S;
  const trimDepth = L.boardD + 0.028 * S;
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.04 * S, trimThick, trimDepth, 0.014 * S, 2, smooth));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(trimThick, L.boardH - trimThick * 1.4, trimDepth, 0.014 * S, 2, smooth));
  for (const sy of [-1, 1]) {
    const hRail = makeMesh(`vms_trim_${sy > 0 ? 'top' : 'bot'}`, hRailGeo, matPrimary);
    hRail.position.set(0, sy * (L.boardH * 0.5 + 0.012 * S), 0);
    signYawPivot.add(hRail);
  }
  for (const sx of [-1, 1]) {
    const vRail = makeMesh(`vms_trim_${sx > 0 ? 'l' : 'r'}`, vRailGeo, matPrimary);
    vRail.position.set(sx * (L.boardW * 0.5 + 0.012 * S), 0, 0);
    signYawPivot.add(vRail);
  }
  hRailGeo.dispose();
  vRailGeo.dispose();

  // Front sun-visor glare hood cantilevered over the top of the display
  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.06 * S, 0.036 * S, 0.22 * S, 0.010 * S, 2, smooth));
  const visorMesh = markNamedPart(makeMesh('vms_sun_visor', visorGeo, matChassis));
  visorMesh.position.set(0, L.boardH * 0.5 - 0.03 * S, L.boardD * 0.5 + 0.095 * S);
  visorMesh.rotation.x = 0.14;
  signYawPivot.add(visorMesh);
  visorGeo.dispose();

  // Front recessed display bezel (strictly proud of cabinet +Z face)
  const bezelW = L.boardW - 0.14 * S;
  const bezelH = L.boardH - 0.14 * S;
  const bezelD = 0.064 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.048 * S, 0.042 * S, 0.010 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('vms_display_bezel', bezelGeo, matChassis));
  bezelMesh.position.set(0, 0, L.boardD * 0.5 + bezelD * 0.5 - 0.006 * S);
  signYawPivot.add(bezelMesh);
  bezelGeo.dispose();

  // Opaque inner screen backing + full-bleed LED dot-matrix decal
  const screenW = bezelW - 0.105 * S;
  const screenH = bezelH - 0.105 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.018 * S, 0.004 * S, 1, 2.5);
  const screenBack = markNamedPart(makeMesh('vms_led_screen_back', screenBackGeo, matCabinet));
  screenBack.position.set(0, 0, L.boardD * 0.5 + 0.022 * S);
  signYawPivot.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('vms_led_matrix_display', screenBack, matLedMatrix, [screenW * 0.98, screenH * 0.98], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: signYawPivot
  });

  // Subtle front anti-glare protective glass pane stepped cleanly in front of LED decal
  const glassGeo = makeRoundedBox(screenW, screenH, 0.008 * S, 0.002 * S, 1, 2.5);
  const glassMesh = makeMesh('vms_front_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, 0, L.boardD * 0.5 + 0.048 * S);
  signYawPivot.add(glassMesh);
  glassGeo.dispose();

  // Rear cabinet structural ribs, cooling louver bays & junction box (Back-3/4 Polish)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.boardH - 0.12 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`vms_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matSteel);
    rib.position.set(sx * L.boardW * 0.28, 0, -L.boardD * 0.5 - 0.016 * S);
    signYawPivot.add(rib);
  }
  rearRibGeo.dispose();

  const louverGeo = makeRecessedPanel(L.boardW * 0.26, L.boardH * 0.42, 0.038 * S, 0.032 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' });
  for (const sx of [-1, 1]) {
    const louver = makeMesh(`vms_rear_vent_${sx > 0 ? 'l' : 'r'}`, louverGeo, matChassis);
    louver.position.set(sx * L.boardW * 0.28, 0.06 * S, -L.boardD * 0.5 - 0.022 * S);
    signYawPivot.add(louver);
  }
  louverGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.082 * S, 0.014 * S, 2, smooth));
  const jBox = makeMesh('vms_rear_junction_box', jBoxGeo, matPrimary);
  jBox.position.set(0, -L.boardH * 0.22, -L.boardD * 0.5 - 0.032 * S);
  signYawPivot.add(jBox);
  jBoxGeo.dispose();

  // ---- 7. Structure Knob: Solar Panel Array & Twin Corner Warning Beacons ----
  if (L.hasSolarAndBeacons) {
    const solarPivot = markNamedPart(mountPivotAtLocal('solar_tilt_pivot', signYawPivot, [0, L.boardH * 0.5 + 0.20 * S, -0.02 * S], {
      role: 'solar_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-40, 20] }
    }));

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `solar_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.solarW * 0.34, L.boardH * 0.5 + 0.01 * S, -0.02 * S],
        [sx * L.solarW * 0.34, L.boardH * 0.5 + 0.21 * S, -0.02 * S],
        0.024 * S,
        matSteel,
        { embed: 0.02 * S, parent: signYawPivot }
      );
    }

    const solarOffset = makeOffsetGroup(solarPivot, 'solar_tilt_offset', { rot: [-0.30, 0, 0] });
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.solarW, 0.052 * S, L.solarD, 0.012 * S, 2, smooth));
    const solarFrame = markNamedPart(makeMesh('solar_panel_frame', solarFrameGeo, matSteel));
    solarOffset.add(solarFrame);
    solarFrameGeo.dispose();

    const solarPlateGeo = makeRoundedBox(L.solarW - 0.06 * S, 0.022 * S, L.solarD - 0.06 * S, 0.004 * S, 1, 2.5);
    const solarPlate = makeMesh('solar_cell_surface', solarPlateGeo, matSolar);
    solarPlate.position.set(0, 0.022 * S, 0);
    solarOffset.add(solarPlate);
    solarPlateGeo.dispose();

    mountSurfaceDecal('solar_cell_grid_decal', solarPlate, matSolarDecal, [(L.solarW - 0.08 * S) * 0.98, (L.solarD - 0.08 * S) * 0.98], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: solarOffset
    });

    // Twin flashing amber strobe beacons on top left/right corners
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.036 * S], [L.rBeacon * 0.95, 0.048 * S], [0, 0.048 * S]
    ], 14);
    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.84, 0.095 * S], [L.rBeacon * 0.56, 0.135 * S], [0, 0.145 * S]
    ], 14);
    const beaconCapGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.62, 0], [L.rBeacon * 0.52, 0.020 * S], [0, 0.022 * S]
    ], 12);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * (L.boardW * 0.5 - 0.15 * S);
      const by = L.boardH * 0.5 + 0.032 * S;
      const bBase = makeMesh(`beacon_base_${side}`, beaconBaseGeo, matChassis);
      bBase.position.set(bx, by, 0.02 * S);
      signYawPivot.add(bBase);

      const bDome = markNamedPart(makeMesh(`beacon_dome_${side}`, beaconDomeGeo, matBeacon, false));
      bDome.position.set(bx, by + 0.042 * S, 0.02 * S);
      signYawPivot.add(bDome);

      const bCap = makeMesh(`beacon_cap_${side}`, beaconCapGeo, matChassis);
      bCap.position.set(bx, by + 0.182 * S, 0.02 * S);
      signYawPivot.add(bCap);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();
    beaconCapGeo.dispose();
  } else {
    // Low-profile urban telemetry antenna & corner rain caps when solar/beacons are disabled
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.8));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`header_endcap_${side}`, capGeo, matChassis);
      cap.position.set(sx * (L.boardW * 0.5 - 0.14 * S), L.boardH * 0.5 + 0.042 * S, 0);
      signYawPivot.add(cap);
    }
    capGeo.dispose();

    makeStrutBetween(
      'telemetry_antenna_mast',
      [L.boardW * 0.34, L.boardH * 0.5 + 0.03 * S, -0.02 * S],
      [L.boardW * 0.34, L.boardH * 0.5 + 0.32 * S, -0.02 * S],
      [0.014 * S, 0.007 * S],
      matSteel,
      { embed: 0.02 * S, parent: signYawPivot }
    );
  }

  // ---- 8. Standard Sockets & Colliders ----
  addSocket('top_stack', signYawPivot, [0, L.boardH * 0.5 + (L.hasSolarAndBeacons ? 0.34 * S : 0.05 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.05 * S, L.deckHalfD - 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([deckMesh, cabMesh, axleBeam], {
    name: 'col_vms_trailer',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(signYawPivot, {
    name: 'col_vms_board',
    type: 'box',
    parentNode: signYawPivot,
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