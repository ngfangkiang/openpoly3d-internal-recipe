// Asset: seismometer_tripod | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Field seismometer on a 3-legged leveling tripod with hollow vaulted dust hood, rotating chart drum, and oscillating stylus.
// Rig: hinge_mechanism (lid_pivot + drum_pivot + stylus_pivot) | Alignment: bottom-only

export const meta = {
  id: 'seismometer_tripod',
  name: 'Field Seismometer Tripod',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['seismometer', 'tripod', 'science', 'geology', 'retro_tech', 'instrument', 'survey'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed instrument deck beside the seismograph drum for calibration weights or sensor cartridges',
    top_stack: 'Top center of the hinged protective dust hood for mounting a compact beacon or GPS puck',
    slot_1: 'Left instrument deck utility rail for attaching field probes or auxiliary telemetry modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'survey_yellow',
      options: ['survey_yellow', 'lab_ivory', 'volcano_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasTelemetryMast: {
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
      label: 'Survey Yellow Field Unit',
      values: { colorway: 'survey_yellow', accentColor: '', tripodHeight: 1.05, hasTelemetryMast: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Bench Unit',
      values: { colorway: 'lab_ivory', accentColor: '', tripodHeight: 0.80, hasTelemetryMast: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Volcano Observatory Rig',
      values: { colorway: 'volcano_orange', accentColor: '', tripodHeight: 1.35, hasTelemetryMast: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Alert Mode',
      values: { colorway: 'volcano_orange', accentColor: '#00E5FF', tripodHeight: 1.10, hasTelemetryMast: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Calibration Ivory Rig',
      values: { colorway: 'lab_ivory', accentColor: '#FF9E2C', tripodHeight: 1.20, hasTelemetryMast: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'geophone_ground_spike',
    'field_survey_theodolite',
    'rugged_instrument_case',
    'portable_solar_telemetry_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['survey_yellow', 'lab_ivory', 'volcano_orange'], 'survey_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.80, 1.35, 1.05);
  const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasTelemetryMast, openAmount, nightMode, scale: scaleVal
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
    survey_yellow:  { body: '#E0A82E', frame: '#3A424D', brass: '#D4A24C', rubber: '#262B32', led: '#00E5FF', solar: '#1E3A5F' },
    lab_ivory:      { body: '#EAE4D7', frame: '#47525E', brass: '#C99B45', rubber: '#2B3038', led: '#3FB950', solar: '#23446B' },
    volcano_orange: { body: '#D95D2B', frame: '#323842', brass: '#DEB052', rubber: '#22262C', led: '#FF9E2C', solar: '#1B3454' }
  };
  const pal = PALETTES[colorway] || PALETTES.survey_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const tripodH = tripodHeight * S;
  const footH = 0.042 * S;
  const rFoot = 0.044 * S;
  const footSpread = (0.34 + (tripodHeight - 0.80) * 0.24) * S;
  const rHub = 0.135 * S;
  const tribrachH = 0.072 * S;
  const deckW = 0.46 * S;
  const deckH = 0.135 * S;
  const deckD = 0.34 * S;
  const hubY = tripodH - deckH - tribrachH * 0.5;
  const deckBotY = hubY + tribrachH * 0.5 - 0.008 * S;
  const deckTopY = deckBotY + deckH;
  const cavityFloorY = deckTopY - deckH * 0.62;
  const hoodW = deckW * 0.96;
  const hoodD = deckD * 0.94;
  const hoodH = 0.115 * S;
  const hoodArchH = 0.088 * S;
  const lidHingeY = deckTopY;
  const lidHingeZ = -deckD * 0.5;
  const rDrum = 0.068 * S;
  const drumLen = 0.21 * S;
  const drumCenterX = -0.048 * S;
  const drumCenterY = deckTopY + 0.036 * S;
  const drumCenterZ = -0.012 * S;
  const rLegUpper = 0.015 * S;
  const rLegLower = 0.013 * S;
  const rKnob = 0.022 * S;
  const rProbe = 0.042 * S;
  const rWeight = 0.028 * S;
  const rBeacon = 0.018 * S;
  const midFrac = 0.46;

  const L = strictLayout({
    S, tripodH, footH, rFoot, footSpread, rHub, tribrachH,
    deckW, deckH, deckD, hubY, deckBotY, deckTopY, cavityFloorY,
    hoodW, hoodD, hoodH, hoodArchH, lidHingeY, lidHingeZ,
    rDrum, drumLen, drumCenterX, drumCenterY, drumCenterZ,
    rLegUpper, rLegLower, rKnob, rProbe, rWeight, rBeacon, midFrac,
    hasTelemetryMast
  });

  const matBody = makeMat('mat_seismo_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_seismo_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_seismo_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_seismo_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_seismo_glass', 'glass_clear', {
    color: '#AEE3FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_seismo_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matChartPaper = makeCanvasDecal('mat_seismo_chart_paper', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(210, 120, 95, 0.35)';
    ctx2d.lineWidth = 2;
    for (let x = 16; x < w; x += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let y = 16; y < h; y += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    const rows = [h * 0.24, h * 0.50, h * 0.76];
    ctx2d.strokeStyle = '#1E2A3A';
    ctx2d.lineWidth = 3;
    for (let r = 0; r < rows.length; r++) {
      const cy = rows[r];
      ctx2d.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const u = x / w;
        const burst = Math.exp(-Math.pow((u - (0.34 + r * 0.14)) / 0.08, 2));
        const amp = (4 + 26 * burst) * Math.sin(u * 95 + r * 2.1);
        if (x === 0) ctx2d.moveTo(x, cy + amp);
        else ctx2d.lineTo(x, cy + amp);
      }
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#8C2D2D';
    ctx2d.fillRect(0, 0, w, 10);
    ctx2d.fillRect(0, h - 10, w, 10);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });

  const matConsoleScreen = makeCanvasDecal('mat_seismo_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F4B5C';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 12);
      ctx2d.lineTo(x, h - 12);
      ctx2d.stroke();
    }
    for (let y = 24; y < h; y += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(12, y);
      ctx2d.lineTo(w - 12, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let x = 18; x <= w - 18; x += 6) {
      const u = (x - 18) / (w - 36);
      const env = Math.exp(-Math.pow((u - 0.55) / 0.12, 2));
      const py = h * 0.56 + (5 + 42 * env) * Math.sin(u * 58);
      if (x === 18) ctx2d.moveTo(x, py);
      else ctx2d.lineTo(x, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FEFFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SEISMO-3X  4.2M', 22, 42, w - 44);
    ctx2d.fillStyle = '#FFB347';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('FREQ 12.4Hz  GAIN 4x', 22, h - 20, w - 44);
  }, {
    width: 512,
    height: 256,
    roughness: 0.18,
    metalness: 0.05,
    transparent: false,
    dayEmissive: '#0C4A5E',
    dayEmissiveIntensity: 0.35,
    nightEmissive: '#00C8E8',
    nightEmissiveIntensity: 1.15
  });

  const matBubbleLevel = makeCanvasDecal('mat_seismo_bubble_level', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, '#B9FF66');
    grad.addColorStop(0.75, '#4CAF50');
    grad.addColorStop(1, '#1E5B24');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#142616';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rad * 0.85, cy);
    ctx2d.lineTo(cx + rad * 0.85, cy);
    ctx2d.moveTo(cx, cy - rad * 0.85);
    ctx2d.lineTo(cx, cy + rad * 0.85);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(245, 255, 230, 0.85)';
    ctx2d.beginPath();
    ctx2d.arc(cx + rad * 0.08, cy - rad * 0.06, rad * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.14, metalness: 0.05, clipCircle: true });

  const matSolarDecal = makeCanvasDecal('mat_seismo_solar_panel', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.solar;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FB7E0';
    ctx2d.lineWidth = 4;
    for (let x = 0; x <= w; x += w / 4) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let y = 0; y <= h; y += h / 6) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#DCE9F7';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 256, roughness: 0.16, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.survey_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_seismo_body) matByName.mat_seismo_body.color.set(p.body);
    if (matByName.mat_seismo_frame) matByName.mat_seismo_frame.color.set(p.frame);
    if (matByName.mat_seismo_brass) matByName.mat_seismo_brass.color.set(p.brass);
    if (matByName.mat_seismo_rubber) matByName.mat_seismo_rubber.color.set(p.rubber);
    if (matByName.mat_seismo_led) {
      matByName.mat_seismo_led.color.set(lHex);
      setDayEmissive(matByName.mat_seismo_led, lHex, 0.22);
      setNightEmissive(matByName.mat_seismo_led, lHex, 1.55);
    }
    if (matByName.mat_seismo_console_screen) {
      setDayEmissive(matByName.mat_seismo_console_screen, '#0C4A5E', 0.35);
      setNightEmissive(matByName.mat_seismo_console_screen, '#00C8E8', 1.15);
    }
  });

  // 1. Central Tribrach Head & Leveling Thumbscrews
  const tribrachGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHub * 0.88, 0],
    [L.rHub * 0.96, L.tribrachH * 0.18],
    [L.rHub * 0.96, L.tribrachH * 0.48],
    [L.rHub * 0.78, L.tribrachH * 0.56],
    [L.rHub * 1.04, L.tribrachH * 0.74],
    [L.rHub * 1.04, L.tribrachH],
    [0, L.tribrachH]
  ], 18));
  const tribrachMesh = markNamedPart(makeMesh('tripod_tribrach_head', tribrachGeo, matFrame));
  tribrachMesh.position.set(0, L.hubY - L.tribrachH * 0.5, 0);
  animGroup.add(tribrachMesh);
  tribrachGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.55, 0],
    [L.rKnob * 0.55, 0.012 * S],
    [L.rKnob, 0.016 * S],
    [L.rKnob, 0.036 * S],
    [L.rKnob * 0.60, 0.044 * S],
    [0, 0.044 * S]
  ], 12));
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.42],
    [L.rFoot * 0.62, L.footH * 0.78],
    [L.rFoot * 0.46, L.footH],
    [0, L.footH]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.064 * S, 0.008 * S, 2, 2.4));

  // 2. Three Telescoping Tripod Legs, Foot Pads & Central Spreader Spider
  const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, -Math.PI / 2];
  const legNames = ['fl', 'fr', 'rear'];
  const midY = L.footH * 0.85 + (L.hubY - L.footH * 0.85) * L.midFrac;

  const spreaderHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.056 * S, 0.018 * S],
    [0.056 * S, 0.048 * S],
    [0.044 * S, 0.058 * S],
    [0, 0.058 * S]
  ], 14));
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matFrame));
  spreaderHub.position.set(0, midY - 0.029 * S, 0);
  animGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const tag = legNames[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const tx = -sa;
    const tz = ca;

    const fx = ca * L.footSpread;
    const fz = sa * L.footSpread;
    const ux = ca * (L.rHub * 0.92);
    const uz = sa * (L.rHub * 0.92);
    const mx = fx + (ux - fx) * L.midFrac;
    const mz = fz + (uz - fz) * L.midFrac;

    const foot = markNamedPart(makeMesh(`tripod_foot_${tag}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const lug = makeMesh(`tripod_lug_${tag}`, lugGeo, matBody);
    lug.position.set(ux, L.hubY - 0.008 * S, uz);
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);

    const railOff = 0.018 * S;
    makeStrutBetween(`tripod_leg_upper_a_${tag}`, [ux + tx * railOff, L.hubY - 0.006 * S, uz + tz * railOff], [mx + tx * railOff * 0.65, midY, mz + tz * railOff * 0.65], [L.rLegUpper, L.rLegUpper * 0.9], matBody, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween(`tripod_leg_upper_b_${tag}`, [ux - tx * railOff, L.hubY - 0.006 * S, uz - tz * railOff], [mx - tx * railOff * 0.65, midY, mz - tz * railOff * 0.65], [L.rLegUpper, L.rLegUpper * 0.9], matBody, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });

    const clampMesh = markNamedPart(makeMesh(`tripod_clamp_${tag}`, clampGeo, matFrame));
    clampMesh.position.set(mx, midY, mz);
    clampMesh.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clampMesh);

    const clampKnob = makeMesh(`tripod_clamp_knob_${tag}`, knobGeo, matBrass);
    clampKnob.position.set(mx + ca * 0.024 * S, midY, mz + sa * 0.024 * S);
    clampKnob.rotation.set(0, -ang, -Math.PI * 0.5);
    animGroup.add(clampKnob);

    makeStrutBetween(`tripod_leg_lower_${tag}`, [mx, midY, mz], [fx, L.footH * 0.85, fz], [L.rLegLower, L.rLegLower * 0.85], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween(`tripod_spreader_arm_${tag}`, [0, midY, 0], [mx, midY, mz], 0.010 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const lvlAng = ang + Math.PI / 3;
    const lvlKnob = makeMesh(`tribrach_level_screw_${tag}`, knobGeo, matBrass);
    lvlKnob.position.set(Math.cos(lvlAng) * L.rHub * 0.86, L.hubY - L.tribrachH * 0.14, Math.sin(lvlAng) * L.rHub * 0.86);
    animGroup.add(lvlKnob);
  }
  knobGeo.dispose();
  footGeo.dispose();
  clampGeo.dispose();
  lugGeo.dispose();

  // 3. Central Ground-Coupling Geophone Sensor Probe
  makeStrutBetween('geophone_umbilical_column', [0, L.hubY - L.tribrachH * 0.35, 0], [0, 0.16 * S, 0], 0.016 * S, matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });
  const probeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.018 * S],
    [L.rProbe * 1.15, 0.036 * S],
    [L.rProbe * 1.15, 0.056 * S],
    [L.rProbe * 0.92, 0.068 * S],
    [L.rProbe * 0.92, 0.155 * S],
    [L.rProbe * 0.65, 0.175 * S],
    [0, 0.175 * S]
  ], 16));
  const probeMesh = markNamedPart(makeMesh('geophone_ground_probe', probeGeo, matBrass));
  probeMesh.position.set(0, 0, 0);
  animGroup.add(probeMesh);
  probeGeo.dispose();

  // 4. Main Recessed Instrument Deck, Front Console, Rear Vents & Bubble Level
  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.030 * S, L.deckH * 0.62, 0.012 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('seismometer_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.deckH + 0.008 * S, 0.038 * S, 0.009 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`deck_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.deckW * 0.5 - 0.006 * S), L.deckBotY + L.deckH * 0.5, sz * (L.deckD * 0.5 - 0.006 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const consoleW = L.deckW * 0.56;
  const consoleH = L.deckH * 0.68;
  const consoleD = 0.034 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.013 * S, 0.013 * S, 0.005 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('front_telemetry_console', consoleGeo, matFrame));
  consoleMesh.position.set(-0.032 * S, L.deckBotY + L.deckH * 0.50, L.deckD * 0.5 + 0.011 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('console_waveform_screen', consoleMesh, matConsoleScreen, [consoleW * 0.78, consoleH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.013 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const statusLed = markNamedPart(makeMesh('front_status_led', new THREE.SphereGeometry(0.012 * S, 10, 8), matLed, false));
  statusLed.position.set(L.deckW * 0.30, L.deckBotY + L.deckH * 0.64, L.deckD * 0.5 + 0.008 * S);
  animGroup.add(statusLed);

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.016 * S],
    [0.014 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 12));
  const gainDial = makeMesh('front_gain_dial', dialGeo, matBrass);
  gainDial.rotation.x = Math.PI * 0.5;
  gainDial.position.set(L.deckW * 0.30, L.deckBotY + L.deckH * 0.34, L.deckD * 0.5 + 0.004 * S);
  animGroup.add(gainDial);
  dialGeo.dispose();

  // Rear Recessed Calibration Bay & Hinges (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.deckW * 0.52, L.deckH * 0.58, 0.028 * S, 0.012 * S, 0.011 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_calibration_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.deckBotY + L.deckH * 0.48, -L.deckD * 0.5 - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  for (const [hIdx, hx] of [[1, -L.deckW * 0.30], [2, L.deckW * 0.30]]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Circular Spirit Bubble Level on Front-Right Top Rim
  const bubbleBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.014 * S],
    [0.022 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 16));
  const bubbleBezel = markNamedPart(makeMesh('deck_bubble_level_bezel', bubbleBezelGeo, matBrass));
  bubbleBezel.position.set(L.deckW * 0.34, L.deckTopY - 0.004 * S, L.deckD * 0.32);
  animGroup.add(bubbleBezel);
  bubbleBezelGeo.dispose();

  mountSurfaceDecal('deck_bubble_level_face', bubbleBezel, matBubbleLevel, [0.038 * S, 0.038 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rotating Seismograph Chart Drum (drum_pivot) & Pillow Blocks
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0],
    [0.028 * S, 0],
    [0.018 * S, L.drumCenterY - L.cavityFloorY + 0.018 * S],
    [-0.018 * S, L.drumCenterY - L.cavityFloorY + 0.018 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [sTag, sx] of [['l', L.drumCenterX + L.drumLen * 0.5 + 0.014 * S], ['r', L.drumCenterX - L.drumLen * 0.5 - 0.014 * S]]) {
    const stanchion = makeMesh(`drum_stanchion_${sTag}`, stanchionGeo, matBrass);
    stanchion.position.set(sx, L.cavityFloorY - 0.006 * S, L.drumCenterZ);
    animGroup.add(stanchion);
  }
  stanchionGeo.dispose();

  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [L.drumCenterX, L.drumCenterY, L.drumCenterZ], {
    role: 'chart_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'x' }
  }));

  const drumPaperGeo = makeLatheProfile([
    [0, -L.drumLen * 0.48],
    [L.rDrum, -L.drumLen * 0.48],
    [L.rDrum, L.drumLen * 0.48],
    [0, L.drumLen * 0.48]
  ], 24);
  const drumPaper = markNamedPart(makeMesh('seismograph_chart_drum', drumPaperGeo, matChartPaper));
  drumPaper.rotation.z = -Math.PI * 0.5;
  drumPivot.add(drumPaper);
  drumPaperGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDrum * 1.07, 0],
    [L.rDrum * 1.07, 0.012 * S],
    [L.rDrum * 0.45, 0.016 * S],
    [0, 0.016 * S]
  ], 18));
  for (const [fTag, fx, rotZ] of [['l', L.drumLen * 0.48, -Math.PI * 0.5], ['r', -L.drumLen * 0.48, Math.PI * 0.5]]) {
    const flange = makeMesh(`drum_flange_${fTag}`, flangeGeo, matBrass);
    flange.position.set(fx, 0, 0);
    flange.rotation.z = rotZ;
    drumPivot.add(flange);
  }
  flangeGeo.dispose();

  const cogPts = makeCogPoints(12, 0.036 * S, 0.027 * S, 0.48);
  const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.012 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }));
  const driveGear = makeMesh('drum_drive_gear', driveGearGeo, matBrass);
  driveGear.position.set(-L.drumLen * 0.5 - 0.028 * S, 0, 0);
  drumPivot.add(driveGear);
  driveGearGeo.dispose();

  // 6. Oscillating Seismic Pendulum & Stylus Arm (stylus_pivot)
  const stylusPostX = L.deckW * 0.30;
  const stylusPostZ = -0.012 * S;
  const stylusBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.014 * S, 0.024 * S],
    [0.014 * S, L.drumCenterY + L.rDrum - L.cavityFloorY + 0.014 * S],
    [0, L.drumCenterY + L.rDrum - L.cavityFloorY + 0.014 * S]
  ], 12));
  const stylusBase = markNamedPart(makeMesh('stylus_pivot_post', stylusBaseGeo, matFrame));
  stylusBase.position.set(stylusPostX, L.cavityFloorY - 0.006 * S, stylusPostZ);
  animGroup.add(stylusBase);
  stylusBaseGeo.dispose();

  const stylusPivot = markNamedPart(mountPivotAtLocal('stylus_pivot', animGroup, [stylusPostX, L.drumCenterY + L.rDrum + 0.012 * S, stylusPostZ], {
    role: 'stylus_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-18, 18] },
    idleMotion: { swayAmpDeg: 6, swayHz: 2.4 }
  }));

  const weightGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [L.rWeight, -0.022 * S],
    [L.rWeight, 0.022 * S],
    [0, 0.026 * S]
  ], 14));
  const seismicMass = markNamedPart(makeMesh('seismic_inertial_mass', weightGeo, matBrass));
  seismicMass.position.set(0.018 * S, -0.022 * S, 0);
  stylusPivot.add(seismicMass);
  weightGeo.dispose();

  const armSpanX = L.drumCenterX - stylusPostX;
  const stylusArmGeo = makeTaperedTube([
    [0.018 * S, 0, 0],
    [armSpanX * 0.45, 0.004 * S, 0],
    [armSpanX, -0.008 * S, 0]
  ], [0.007 * S, 0.005 * S, 0.0025 * S], 12, 8);
  const stylusArm = markNamedPart(makeMesh('seismic_stylus_arm', stylusArmGeo, matBrass));
  stylusPivot.add(stylusArm);
  stylusArmGeo.dispose();

  // 7. Hinged Hollow Vaulted Protective Dust Hood (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hoodGlassGeo = makeVaultedChestBox(L.hoodW, L.hoodW * 0.96, L.hoodH, L.hoodD, L.hoodD * 0.96, L.hoodArchH, {
    hollow: true,
    wallThickness: 0.016 * S
  });
  const hoodGlass = markNamedPart(makeMesh('protective_dust_hood', hoodGlassGeo, matGlass, false));
  hoodGlass.position.set(0, L.hoodH * 0.5, L.deckD * 0.5);
  lidOffset.add(hoodGlass);
  hoodGlassGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.026 * S, 0.028 * S, L.hoodH + 0.008 * S, L.hoodD + 0.014 * S, L.hoodD + 0.016 * S, L.hoodArchH + 0.008 * S, {
    hollow: true,
    wallThickness: 0.018 * S
  }));
  for (const [rIdx, rx] of [[1, -L.hoodW * 0.45], [2, L.hoodW * 0.45]]) {
    const rib = makeMesh(`hood_frame_rib_${rIdx}`, ribGeo, matFrame);
    rib.position.set(rx, L.hoodH * 0.5, L.deckD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-0.072 * S, L.hoodH + L.hoodArchH - 0.006 * S, L.deckD * 0.5],
    [-0.056 * S, L.hoodH + L.hoodArchH + 0.036 * S, L.deckD * 0.5],
    [0.056 * S, L.hoodH + L.hoodArchH + 0.036 * S, L.deckD * 0.5],
    [0.072 * S, L.hoodH + L.hoodArchH - 0.006 * S, L.deckD * 0.5]
  ], 0.009 * S, 14, 8, { profile: 'strap', widthHint: [0, 0, 1] });
  const handleMesh = markNamedPart(makeMesh('hood_carry_handle', handleGeo, matBrass));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const latch = makeMesh('hood_front_latch', latchGeo, matBrass);
  latch.position.set(0, 0.008 * S, L.deckD * 0.5 + L.hoodD * 0.5 + 0.006 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 8. Optional Side Telemetry Mast, Solar Panel & Field Battery Pack (outside hood sweep arc)
  if (L.hasTelemetryMast) {
    const packX = L.deckW * 0.5 + 0.068 * S;
    const packY = L.deckBotY + L.deckH * 0.48;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.165 * S, 0.014 * S, 2, 2.5));
    const packMesh = markNamedPart(makeMesh('telemetry_battery_pack', packGeo, matFrame));
    packMesh.position.set(packX, packY, -0.02 * S);
    animGroup.add(packMesh);
    packGeo.dispose();

    makeStrutBetween('telemetry_mount_upper', [L.deckW * 0.5 - 0.01 * S, packY + 0.036 * S, -0.02 * S], [packX - 0.03 * S, packY + 0.036 * S, -0.02 * S], 0.011 * S, matBrass, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('telemetry_mount_lower', [L.deckW * 0.5 - 0.01 * S, packY - 0.036 * S, -0.02 * S], [packX - 0.03 * S, packY - 0.036 * S, -0.02 * S], 0.011 * S, matBrass, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });

    const cableGeo = makeTaperedTube([
      [packX - 0.032 * S, packY - 0.052 * S, 0.035 * S],
      [packX - 0.052 * S, packY - 0.088 * S, 0.065 * S],
      [L.deckW * 0.46, packY - 0.028 * S, 0.062 * S]
    ], 0.007 * S, 12, 8);
    const cableMesh = makeMesh('telemetry_power_cable', cableGeo, matRubber);
    animGroup.add(cableMesh);
    cableGeo.dispose();

    const mastTopY = packY + 0.42 * S;
    makeStrutBetween('telemetry_antenna_mast', [packX, packY + 0.06 * S, -0.045 * S], [packX, mastTopY, -0.045 * S], [0.011 * S, 0.007 * S], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });

    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.1, 0],
      [L.rBeacon * 1.1, 0.016 * S],
      [0, 0.016 * S]
    ], 12);
    const beaconBase = makeMesh('telemetry_beacon_collar', beaconBaseGeo, matBrass);
    beaconBase.position.set(packX, mastTopY - 0.006 * S, -0.045 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconOrb = markNamedPart(makeMesh('telemetry_night_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matLed, false));
    beaconOrb.position.set(packX, mastTopY + L.rBeacon * 0.9, -0.045 * S);
    animGroup.add(beaconOrb);

    const solarW = 0.145 * S;
    const solarH = 0.165 * S;
    const solarPanelGeo = makeRecessedPanel(solarW, solarH, 0.020 * S, 0.010 * S, 0.007 * S, 0.004 * S, { upAxis: '+z' });
    const solarGroup = makeOffsetGroup(animGroup, 'solar_panel_mount', {
      rot: [-0.46, 0.22, 0],
      pos: [packX + 0.012 * S, packY + 0.25 * S, 0.005 * S]
    });
    const solarMesh = markNamedPart(makeMesh('telemetry_solar_panel', solarPanelGeo, matFrame));
    solarGroup.add(solarMesh);
    solarPanelGeo.dispose();

    mountSurfaceDecal('telemetry_solar_cells', solarMesh, matSolarDecal, [solarW * 0.84, solarH * 0.84], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.007 * S,
      surfaceOffset: 0.0045 * S,
      parent: solarGroup
    });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.06 * S, L.cavityFloorY + 0.012 * S, 0.075 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + L.hoodArchH + 0.036 * S, L.deckD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.deckW * 0.5 - 0.016 * S, L.deckBotY + L.deckH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_seismometer_tripod',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(deckMesh, {
    name: 'col_seismometer_deck',
    type: 'box',
    parentNode: animGroup,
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