// Asset: gym_jump_rope | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Stylized pro speed jump rope with knurled ergonomic handles, ball-bearing swivels,
// stacked coiled cable loops, Velcro cinch strap, and optional digital LED counter.

export const meta = {
  id: 'gym_jump_rope',
  name: 'Gym Speed Jump Rope',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'jump_rope', 'cardio', 'training', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left ergonomic handle grip center for character hand pickup or rack hanging',
    grip_r: 'Right ergonomic handle grip center for character hand pickup or rack hanging',
    top_stack: 'Center of coiled cable loop for resting small gym accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_volt',
      options: ['pro_volt', 'carbon_crimson', 'studio_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.185,
      min: 0.16,
      max: 0.22,
      step: 0.01
    },
    coilLoops: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCounterModule: {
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
      min: 0.85,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Volt Speed Rope',
      values: { colorway: 'pro_volt', accentColor: '', handleLength: 0.185, coilLoops: 3, hasCounterModule: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Rope',
      values: { colorway: 'studio_cobalt', accentColor: '', handleLength: 0.16, coilLoops: 2, hasCounterModule: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Pro Crimson',
      values: { colorway: 'carbon_crimson', accentColor: '', handleLength: 0.22, coilLoops: 4, hasCounterModule: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cardio LED',
      values: { colorway: 'pro_volt', accentColor: '#00E5FF', handleLength: 0.19, coilLoops: 3, hasCounterModule: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Analog Weighted',
      values: { colorway: 'carbon_crimson', accentColor: '#FF9E2C', handleLength: 0.20, coilLoops: 4, hasCounterModule: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_kettlebell_set',
    'gym_hex_dumbbell_pair',
    'gym_yoga_mat_rolled',
    'gym_foam_roller'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_volt', 'carbon_crimson', 'studio_cobalt'], 'pro_volt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.16, 0.22, 0.185);
  const coilLoops = clampInt(options.coilLoops, 2, 4, 3);
  const hasCounterModule = options.hasCounterModule !== undefined ? Boolean(options.hasCounterModule) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, coilLoops, hasCounterModule, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pro_volt:       { body: '#2B313B', grip: '#1E232B', cable: '#A8E030', metal: '#B8C4D0', trim: '#D4A24C', strap: '#3A414A', glow: '#A8E030' },
    carbon_crimson: { body: '#262930', grip: '#1B1E24', cable: '#D93B4B', metal: '#C2CDD8', trim: '#D93B4B', strap: '#353A44', glow: '#FF3B6B' },
    studio_cobalt:  { body: '#2E3A4D', grip: '#1F2633', cable: '#2F88E8', metal: '#C4D0DC', trim: '#52A8FF', strap: '#3A4558', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_volt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    hLen: handleLength * S,
    rHandle: 0.020 * S,
    rGrip: 0.0235 * S,
    rFlange: 0.0245 * S,
    rSwivel: 0.014 * S,
    swivelLen: 0.032 * S,
    rCable: 0.0082 * S,
    coilRx: 0.21 * S,
    coilRz: 0.165 * S,
    coilCenterZ: -0.075 * S,
    handleX: 0.112 * S,
    handleZ: 0.188 * S,
    handleYaw: 0.28,
    coilLoops
  });

  const matBody = makeMat('mat_rope_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.48, weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_rope_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matCable = makeMat('mat_rope_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.56, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rope_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_rope_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matStrap = makeMat('mat_rope_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_rope_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCounterScreen = makeCanvasDecal('mat_rope_counter_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0482', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#9FB4C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('JUMPS · 68 CAL', w * 0.5, h * 0.76, w - 36);
  }, {
    width: 256, height: 160, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_volt;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rope_body) matByName.mat_rope_body.color.set(p.body);
    if (matByName.mat_rope_grip) matByName.mat_rope_grip.color.set(p.grip);
    if (matByName.mat_rope_cable) matByName.mat_rope_cable.color.set(p.cable);
    if (matByName.mat_rope_metal) matByName.mat_rope_metal.color.set(p.metal);
    if (matByName.mat_rope_trim) matByName.mat_rope_trim.color.set(p.trim);
    if (matByName.mat_rope_strap) matByName.mat_rope_strap.color.set(p.strap);
    if (matByName.mat_rope_led) {
      matByName.mat_rope_led.color.set(g);
      setDayEmissive(matByName.mat_rope_led, g, 0.24);
      setNightEmissive(matByName.mat_rope_led, g, 1.45);
    }
    if (matByName.mat_rope_counter_screen) {
      setDayEmissive(matByName.mat_rope_counter_screen, g, 0.22);
      setNightEmissive(matByName.mat_rope_counter_screen, g, 1.15);
    }
  });

  // ---- Primary: Coiled Speed Cable Stack ----
  const coilStackTopY = L.rCable + (L.coilLoops - 1) * (L.rCable * 1.92) + L.rCable;
  for (let ci = 0; ci < L.coilLoops; ci++) {
    const yBase = L.rCable + ci * (L.rCable * 1.92);
    const dr = (ci - (L.coilLoops - 1) * 0.5) * (L.rCable * 0.72);
    const rx = L.coilRx + dr;
    const rz = L.coilRz + dr;
    const pts = [];
    const nPts = 24;
    for (let k = 0; k < nPts; k++) {
      const th = (k / nPts) * Math.PI * 2;
      const waveY = 0.0016 * S * Math.sin(th * 2 + ci * 1.1);
      pts.push([rx * Math.cos(th), Math.max(L.rCable, yBase + waveY), L.coilCenterZ + rz * Math.sin(th)]);
    }
    const coilGeo = makeTaperedTube(pts, L.rCable, 30, 8, { closed: true, profile: 'round' });
    const coilMesh = markNamedPart(makeMesh(`rope_cable_coil_${ci + 1}`, coilGeo, matCable));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  // Protective PVC floor-wear sleeve on right-outer arc of base coil
  const sleevePts = [];
  for (let k = 0; k <= 10; k++) {
    const th = -0.22 * Math.PI + (k / 10) * 0.44 * Math.PI;
    const dr0 = -(L.coilLoops - 1) * 0.5 * (L.rCable * 0.72);
    sleevePts.push([(L.coilRx + dr0) * Math.cos(th), L.rCable + 0.002 * S, L.coilCenterZ + (L.coilRz + dr0) * Math.sin(th)]);
  }
  const sleeveGeo = makeTaperedTube(sleevePts, L.rCable * 1.38, 16, 10, { profile: 'round' });
  const sleeveMesh = markNamedPart(makeMesh('rope_wear_sleeve', sleeveGeo, matGrip));
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  // ---- Secondary: Rear Velcro Cinch Strap & Anodized Buckle (-Z Back Detail) ----
  const strapZ = L.coilCenterZ - L.coilRz;
  const strapHalfD = L.rCable * (1.2 + L.coilLoops * 0.42);
  const strapMidY = (L.rCable * 0.8 + coilStackTopY) * 0.5;
  const strapHalfH = (coilStackTopY - L.rCable * 0.4) * 0.5 + 0.006 * S;
  const strapPts = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    strapPts.push([0, Math.max(0.004 * S, strapMidY + strapHalfH * Math.sin(a)), strapZ + strapHalfD * Math.cos(a)]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 20, 6, { closed: true, profile: 'strap', aspect: 2.8, widthHint: [1, 0, 0] });
  const strapMesh = markNamedPart(makeMesh('rope_cinch_strap', strapGeo, matStrap));
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.044 * S, 0.011 * S, 0.028 * S, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' }));
  const buckleMesh = markNamedPart(makeMesh('rope_cinch_buckle', buckleGeo, matMetal));
  buckleMesh.position.set(0, coilStackTopY + 0.006 * S, strapZ);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  const strapTabGeo = makeRoundedBox(0.030 * S, 0.007 * S, 0.026 * S, 0.003 * S, 1, 2.4);
  const strapTab = makeMesh('rope_cinch_tab', strapTabGeo, matTrim);
  strapTab.position.set(0, strapMidY + 0.004 * S, strapZ - strapHalfD - 0.008 * S);
  strapTab.rotation.x = 0.25;
  animGroup.add(strapTab);
  strapTabGeo.dispose();

  // Side cable keeper clip on -X arc for top-down balance
  const clipX = -(L.coilRx - (L.coilLoops - 1) * 0.2 * L.rCable);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, coilStackTopY + 0.004 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  const clipMesh = makeMesh('rope_side_keeper', clipGeo, matStrap);
  clipMesh.position.set(clipX, coilStackTopY * 0.5 + 0.002 * S, L.coilCenterZ);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  // ---- Primary + Secondary: Left & Right Ergonomic Handles & Swivel Assemblies ----
  const halfH = L.hLen * 0.5;
  const handleBodyGeo = makeLatheProfile([
    [0, -halfH],
    [L.rHandle * 0.88, -halfH],
    [L.rFlange, -halfH + 0.014 * S],
    [L.rHandle * 0.96, -halfH + 0.032 * S],
    [L.rHandle * 0.92, halfH - 0.036 * S],
    [L.rFlange, halfH - 0.016 * S],
    [L.rHandle * 0.86, halfH],
    [0, halfH]
  ], 16);

  const gripGeo = makeLatheProfile([
    [0, -halfH + 0.026 * S],
    [L.rGrip * 0.94, -halfH + 0.028 * S],
    [L.rGrip, -halfH + 0.048 * S],
    [L.rGrip * 0.92, 0.005 * S],
    [L.rGrip * 0.98, halfH - 0.048 * S],
    [L.rGrip * 0.92, halfH - 0.028 * S],
    [0, halfH - 0.026 * S]
  ], 16);

  const pommelGeo = makeLatheProfile([
    [0, halfH - 0.004 * S],
    [L.rHandle * 0.88, halfH - 0.004 * S],
    [L.rHandle * 0.86, halfH + 0.012 * S],
    [L.rHandle * 0.66, halfH + 0.020 * S],
    [0, halfH + 0.021 * S]
  ], 14);

  const swivelNeckGeo = makeLatheProfile([
    [0, -halfH - L.swivelLen],
    [L.rSwivel * 0.58, -halfH - L.swivelLen],
    [L.rSwivel * 0.72, -halfH - L.swivelLen * 0.62],
    [L.rSwivel, -halfH - L.swivelLen * 0.42],
    [L.rSwivel * 1.06, -halfH - 0.006 * S],
    [L.rHandle * 0.82, -halfH + 0.006 * S],
    [0, -halfH + 0.006 * S]
  ], 14);

  const trimBandGeo = makeLatheProfile([
    [0, -0.0055 * S],
    [L.rFlange * 1.04, -0.0055 * S],
    [L.rFlange * 1.06, 0],
    [L.rFlange * 1.04, 0.0055 * S],
    [0, 0.0055 * S]
  ], 16);

  const weightCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rFlange * 1.03, -0.012 * S],
    [L.rFlange * 1.07, -0.006 * S],
    [L.rFlange * 1.07, 0.006 * S],
    [L.rFlange * 1.03, 0.012 * S],
    [0, 0.012 * S]
  ], 16));

  const ferruleGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCable * 1.35, -0.014 * S],
    [L.rCable * 1.55, 0.004 * S],
    [0, 0.004 * S]
  ], 10);

  const ledRingGeo = new THREE.TorusGeometry(L.rSwivel * 1.04, 0.0032 * S, 8, 16);
  const stopperGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.014 * S, 8);
  const lanyardGeo = new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 8, 14);

  const handleY = L.rFlange * 1.07;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * L.handleX;
    const yaw = -sgn * L.handleYaw;
    const hGroup = makeGroup(`rope_handle_${tag}_group`);
    hGroup.position.set(hx, handleY, L.handleZ);
    hGroup.rotation.y = yaw;
    animGroup.add(hGroup);

    const body = markNamedPart(makeMesh(`rope_handle_body_${tag}`, handleBodyGeo, matBody));
    body.rotation.x = Math.PI * 0.5;
    const grip = markNamedPart(makeMesh(`rope_handle_grip_${tag}`, gripGeo, matGrip));
    grip.rotation.x = Math.PI * 0.5;
    const pommel = markNamedPart(makeMesh(`rope_handle_pommel_${tag}`, pommelGeo, matMetal));
    pommel.rotation.x = Math.PI * 0.5;
    const swivel = markNamedPart(makeMesh(`rope_swivel_head_${tag}`, swivelNeckGeo, matMetal));
    swivel.rotation.x = Math.PI * 0.5;

    const bandFront = makeMesh(`rope_trim_band_f_${tag}`, trimBandGeo, matTrim);
    bandFront.rotation.x = Math.PI * 0.5;
    bandFront.position.z = halfH - 0.016 * S;

    const bandRear = makeMesh(`rope_trim_band_b_${tag}`, trimBandGeo, matTrim);
    bandRear.rotation.x = Math.PI * 0.5;
    bandRear.position.z = -halfH + 0.015 * S;

    const collar = makeMesh(`rope_weight_collar_${tag}`, weightCollarGeo, matMetal);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.z = -halfH + 0.032 * S;

    const ferrule = makeMesh(`rope_cable_ferrule_${tag}`, ferruleGeo, matTrim);
    ferrule.rotation.x = Math.PI * 0.5;
    ferrule.position.z = -halfH - L.swivelLen - 0.004 * S;

    const stopper = makeMesh(`rope_adjust_stopper_${tag}`, stopperGeo, matMetal);
    stopper.rotation.z = Math.PI * 0.5;
    stopper.position.set(0, 0, -halfH - L.swivelLen * 0.65);

    const lanyard = makeMesh(`rope_pommel_loop_${tag}`, lanyardGeo, matTrim);
    lanyard.rotation.x = Math.PI * 0.5;
    lanyard.position.set(0, 0, halfH + 0.022 * S);

    hGroup.add(body, grip, pommel, swivel, bandFront, bandRear, collar, ferrule, stopper, lanyard);

    if (hasCounterModule) {
      const ledRing = makeMesh(`rope_cadence_led_${tag}`, ledRingGeo, matLed, false);
      ledRing.position.set(0, 0, -halfH - 0.010 * S);
      hGroup.add(ledRing);
    }

    // Smooth lead-in cable from swivel ferrule directly into the outer coil
    const tipDist = halfH + L.swivelLen + 0.006 * S;
    const tipX = hx - tipDist * Math.sin(yaw);
    const tipZ = L.handleZ - tipDist * Math.cos(yaw);
    const outDirX = -Math.sin(yaw);
    const outDirZ = -Math.cos(yaw);
    const dr0 = -(L.coilLoops - 1) * 0.5 * (L.rCable * 0.72);
    const joinAngle = sgn > 0 ? 0.24 * Math.PI : 0.76 * Math.PI;
    const joinX = (L.coilRx + dr0) * Math.cos(joinAngle);
    const joinZ = L.coilCenterZ + (L.coilRz + dr0) * Math.sin(joinAngle);

    const leadPts = [
      [tipX - outDirX * 0.014 * S, handleY, tipZ - outDirZ * 0.014 * S],
      [tipX + outDirX * 0.022 * S, handleY * 0.88, tipZ + outDirZ * 0.022 * S],
      [(tipX + joinX) * 0.5 + sgn * 0.018 * S, (handleY + L.rCable) * 0.48, (tipZ + joinZ) * 0.5 + 0.010 * S],
      [joinX, L.rCable + 0.002 * S, joinZ]
    ];
    const leadGeo = makeTaperedTube(leadPts, L.rCable, 14, 8, { profile: 'round' });
    const leadMesh = markNamedPart(makeMesh(`rope_lead_cable_${tag}`, leadGeo, matCable));
    animGroup.add(leadMesh);
    leadGeo.dispose();

    // Digital LED Jump Counter Module on Right Handle (-X)
    if (hasCounterModule && sgn < 0) {
      const podGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.036 * S, 0.013 * S, 0.066 * S, 0.005 * S, 0.004 * S, 0.003 * S, { upAxis: '+y' }));
      const podMesh = markNamedPart(makeMesh('rope_counter_pod', podGeo, matBody));
      podMesh.position.set(0, L.rGrip + 0.003 * S, -0.006 * S);
      hGroup.add(podMesh);
      podGeo.dispose();

      mountSurfaceDecal('rope_counter_lcd', podMesh, matCounterScreen, [0.024 * S, 0.040 * S], {
        face: '+y',
        offsetUV: [0, 0.006 * S],
        surfaceOffset: 0.0035 * S,
        parent: hGroup
      });

      const btnGeo = makeRoundedBox(0.008 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4);
      const btnMode = makeMesh('rope_counter_btn_mode', btnGeo, matTrim);
      btnMode.position.set(-0.008 * S, L.rGrip + 0.010 * S, 0.018 * S);
      const btnReset = makeMesh('rope_counter_btn_reset', btnGeo, matLed, false);
      btnReset.position.set(0.008 * S, L.rGrip + 0.010 * S, 0.018 * S);
      hGroup.add(btnMode, btnReset);
      btnGeo.dispose();
    }
  }

  handleBodyGeo.dispose();
  gripGeo.dispose();
  pommelGeo.dispose();
  swivelNeckGeo.dispose();
  trimBandGeo.dispose();
  weightCollarGeo.dispose();
  ferruleGeo.dispose();
  ledRingGeo.dispose();
  stopperGeo.dispose();
  lanyardGeo.dispose();

  addSocket('grip_l', animGroup, [L.handleX, handleY, L.handleZ], [0, -L.handleYaw, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('grip_r', animGroup, [-L.handleX, handleY, L.handleZ], [0, L.handleYaw, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, coilStackTopY, L.coilCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_jump_rope_main',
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