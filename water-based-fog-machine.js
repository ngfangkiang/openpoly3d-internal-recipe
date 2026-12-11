// Asset: water_based_fog_machine | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Water-based low-lying stage fog machine with hollow ultrasonic water chamber, hinged inspection lid,
// DMX rear control bay, analog pressure gauge, sight glass, and toggleable floor diffuser duct.

export const meta = {
  id: 'water_based_fog_machine',
  name: 'Water-Based Fog Machine',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'openable_container', 'vfx_emitter', 'customizable_colorway'],
  sceneTags: ['stage', 'fog_machine', 'water_fog', 'lighting', 'atmospheric', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside distilled water and ultrasonic transducer chamber for mist refills or VFX core',
    top_stack: 'Top center of closed inspection lid for stacking DMX controllers or stage props',
    fog_output_fx: 'Front fog output port or floor diffuser mouth for low-lying mist plume VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_matte',
      options: ['stage_matte', 'studio_titanium', 'hazard_tour']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.04
    },
    hasDiffuserDuct: {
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
      label: 'Stage Matte Pro Fogger',
      values: { colorway: 'stage_matte', accentColor: '', bodyWidth: 0.78, hasDiffuserDuct: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Unit',
      values: { colorway: 'studio_titanium', accentColor: '', bodyWidth: 0.62, hasDiffuserDuct: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Tour Heavy Fogger',
      values: { colorway: 'hazard_tour', accentColor: '', bodyWidth: 1.04, hasDiffuserDuct: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Showtime Active Glow',
      values: { colorway: 'stage_matte', accentColor: '#00E5FF', bodyWidth: 0.82, hasDiffuserDuct: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Direct-Nozzle Wide Rig',
      values: { colorway: 'studio_titanium', accentColor: '#FF9E2C', bodyWidth: 0.94, hasDiffuserDuct: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_par_can_light',
    'dmx_lighting_console',
    'rolling_flight_case',
    'truss_spotlight_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_matte', 'studio_titanium', 'hazard_tour'], 'stage_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.62, 1.04, 0.78);
  const hasDiffuserDuct = options.hasDiffuserDuct !== undefined ? Boolean(options.hasDiffuserDuct) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasDiffuserDuct, openAmount, nightMode, scale: scaleVal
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
    stage_matte:     { chassis: '#343A44', trim: '#9AA6B5', rubber: '#22262E', steel: '#BCC6D2', brass: '#D4A24C', water: '#2FAEE0', accent: '#00E5FF' },
    studio_titanium: { chassis: '#5A6370', trim: '#C8D2DC', rubber: '#2B3038', steel: '#D0D8E2', brass: '#C99B4E', water: '#38C2E8', accent: '#3B9EFF' },
    hazard_tour:     { chassis: '#434A54', trim: '#E0A628', rubber: '#23272E', steel: '#B4BECA', brass: '#D48A36', water: '#28B8C8', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_matte;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.64 * S;
  const footH = 0.056 * S;
  const wallT = 0.048 * S;
  const lidH = 0.068 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5 + 0.022 * S;
  const nozzleY = footH + baseH * 0.46;
  const nozzleZ = baseD * 0.5;
  const rNozzle = 0.088 * S;
  const rHose = 0.064 * S;
  const rGauge = 0.046 * S;
  const rFan = 0.092 * S;
  const rCaster = 0.026 * S;
  const rValve = 0.018 * S;
  const rKnob = 0.016 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, lidH, lidHingeY, lidHingeZ,
    nozzleY, nozzleZ, rNozzle, rHose, rGauge, rFan, rCaster, rValve, rKnob,
    hasDiffuserDuct
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_fog_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.52, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_fog_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_fog_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_fog_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_fog_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCavity = makeMat('mat_fog_cavity', 'stone_mineral', {
    color: '#252B34', roughness: 0.82, metalness: 0.04
  });
  const matWater = makeMat('mat_fog_water', 'emissive_core', {
    color: pal.water, roughness: 0.12, metalness: 0.08,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.65
  });
  const matGlass = makeMat('mat_fog_glass', 'glass_clear', {
    color: '#AEE6FA', roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_fog_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSwitchRed = makeMat('mat_fog_switch_red', 'cloth_accent', {
    color: '#D93B48', roughness: 0.36, metalness: 0.08,
    emissive: '#D93B48', emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: '#D93B48', dayEmissiveIntensity: 0.08,
    nightEmissive: '#D93B48', nightEmissiveIntensity: 0.55
  });

  const matLcdDecal = makeCanvasDecal('mat_fog_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1D28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('H2O: 88%  READY', 18, 46, w - 36);
    ctx2d.fillStyle = '#9FE8FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DMX CH: 001  FAN: 75%', 18, 80, w - 36);
    ctx2d.fillStyle = '#38D996';
    ctx2d.fillRect(18, 94, 152, 14);
    ctx2d.strokeStyle = '#4A7A8C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 94, w - 36, 14);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.05,
    transparent: false,
    emissive: '#00B8D4', emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  const matFrontBadge = makeCanvasDecal('mat_fog_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#38C2E8';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 22);
    ctx2d.quadraticCurveTo(64, 52, 42, 62);
    ctx2d.quadraticCurveTo(20, 52, 42, 22);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('AQUA-FOG H2O', 74, 44, w - 92);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('ULTRASONIC LOW-LYING', 74, 66, w - 92);
  }, { width: 256, height: 84, roughness: 0.34, metalness: 0.22 });

  const matGaugeDecal = makeCanvasDecal('mat_fog_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2FAEE0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B48';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.65, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.52, rad * 0.9);
  }, { width: 192, height: 192, roughness: 0.18, metalness: 0.06, clipCircle: true });

  const matSightDecal = makeCanvasDecal('mat_fog_sight_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MAX', 8, 28, w - 16);
    ctx2d.fillText('50%', 8, h * 0.52, w - 16);
    ctx2d.fillText('MIN', 8, h - 14, w - 16);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      const yy = 24 + i * ((h - 44) / 6);
      ctx2d.beginPath();
      ctx2d.moveTo(w - 28, yy);
      ctx2d.lineTo(w - 6, yy);
      ctx2d.stroke();
    }
  }, { width: 96, height: 192, roughness: 0.36, metalness: 0.12 });

  const matLidStencil = makeCanvasDecal('mat_fog_lid_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0A628';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DISTILLED H2O ONLY', w * 0.5, 34, w - 24);
  }, { width: 256, height: 52, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_matte;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_fog_chassis) matByName.mat_fog_chassis.color.set(p.chassis);
    if (matByName.mat_fog_trim) matByName.mat_fog_trim.color.set(p.trim);
    if (matByName.mat_fog_rubber) matByName.mat_fog_rubber.color.set(p.rubber);
    if (matByName.mat_fog_steel) matByName.mat_fog_steel.color.set(p.steel);
    if (matByName.mat_fog_brass) matByName.mat_fog_brass.color.set(p.brass);
    if (matByName.mat_fog_water) {
      matByName.mat_fog_water.color.set(p.water);
      setDayEmissive(matByName.mat_fog_water, p.water, 0.12);
      setNightEmissive(matByName.mat_fog_water, p.water, 0.65);
    }
    if (matByName.mat_fog_led) {
      matByName.mat_fog_led.color.set(gHex);
      setDayEmissive(matByName.mat_fog_led, gHex, 0.22);
      setNightEmissive(matByName.mat_fog_led, gHex, 1.45);
    }
    if (matByName.mat_fog_switch_red) {
      setDayEmissive(matByName.mat_fog_switch_red, '#D93B48', 0.08);
      setNightEmissive(matByName.mat_fog_switch_red, '#D93B48', 0.55);
    }
    if (matByName.mat_fog_lcd_decal) {
      setDayEmissive(matByName.mat_fog_lcd_decal, gHex, 0.25);
      setNightEmissive(matByName.mat_fog_lcd_decal, gHex, 0.95);
    }
  });

  // 1. Primary Hollow Chassis & Flight-Case Corner Hardware
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.74, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('fog_chassis_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, 0.026 * S, L.baseD + 0.018 * S, 0.008 * S, 2, smoothVal));
  const skidMesh = makeMesh('fog_base_skid', skidGeo, matRubber);
  skidMesh.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const footBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH * 0.56, 0.088 * S, 0.010 * S, 2, smoothVal));
  const casterWheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rCaster * 0.85, -0.016 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.85, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.008 * S, 0.044 * S, 0.010 * S, 2, smoothVal));
  const cornerBallGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.068 * S);
      const fz = sz * (L.baseD * 0.5 - 0.068 * S);
      const footMount = makeMesh(`fog_foot_mount_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footBlockGeo, matTrim);
      footMount.position.set(fx, L.footH - L.footH * 0.28, fz);
      animGroup.add(footMount);

      const wheel = makeMesh(`fog_caster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, casterWheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(fx, L.rCaster, fz);
      animGroup.add(wheel);

      const post = makeMesh(`fog_corner_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(post);

      const ballBot = makeMesh(`fog_bumper_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBallGeo, matSteel);
      ballBot.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + 0.016 * S, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(ballBot);

      const rivet = makeMesh(`fog_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footBlockGeo.dispose(); casterWheelGeo.dispose(); cornerPostGeo.dispose(); cornerBallGeo.dispose(); rivetGeo.dispose();

  // 2. Interior Distilled Water Reservoir & Ultrasonic Mist Chamber
  const innerW = L.baseW - L.wallT * 2.15;
  const innerD = L.baseD - L.wallT * 2.15;
  const cavityFloorY = L.footH + L.baseH * 0.28;

  const linerGeo = makeRoundedBox(innerW, 0.022 * S, innerD, 0.006 * S, 1, 2.2);
  const linerMesh = makeMesh('fog_chamber_floor', linerGeo, matCavity);
  linerMesh.position.set(0, cavityFloorY, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.96, L.baseH * 0.44, 0.020 * S, 0.005 * S, 1, 2.4));
  const baffleMesh = markNamedPart(makeMesh('fog_chamber_baffle', baffleGeo, matTrim));
  baffleMesh.position.set(0, cavityFloorY + L.baseH * 0.22, -innerD * 0.08);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  const waterGeo = makeSmoothBlob(0.16 * S, {
    wSeg: 14, hSeg: 8, amp: 0.05, freq: 3.4,
    scaleX: (innerW * 0.45) / (0.16 * S),
    scaleY: 0.14,
    scaleZ: (innerD * 0.38) / (0.16 * S),
    seed: 19
  });
  const waterSurface = markNamedPart(makeMesh('fog_water_surface', waterGeo, matWater, false));
  waterSurface.position.set(0, cavityFloorY + L.baseH * 0.24, -innerD * 0.28);
  animGroup.add(waterSurface);
  waterGeo.dispose();

  const fillNeckGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.052 * S], [0.052 * S, 0.062 * S],
    [0.052 * S, 0.082 * S], [0.044 * S, 0.090 * S], [0, 0.090 * S]
  ], 16);
  const fillCap = makeMesh('fog_water_fill_cap', fillNeckGeo, matBrass);
  fillCap.position.set(-innerW * 0.26, cavityFloorY + L.baseH * 0.26, -innerD * 0.26);
  animGroup.add(fillCap);
  fillNeckGeo.dispose();

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.72, 0.032 * S, 0.072 * S, 0.008 * S, 1, 2.4));
  const manifold = markNamedPart(makeMesh('fog_ultrasonic_manifold', manifoldGeo, matSteel));
  manifold.position.set(0, cavityFloorY + 0.028 * S, innerD * 0.22);
  animGroup.add(manifold);
  manifoldGeo.dispose();

  const discGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.012 * S], [0.026 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  for (const dx of [-innerW * 0.22, 0, innerW * 0.22]) {
    const disc = makeMesh(`fog_piezo_disc_${dx < 0 ? 'r' : dx > 0 ? 'l' : 'c'}`, discGeo, matLed, false);
    disc.position.set(dx, cavityFloorY + 0.040 * S, innerD * 0.22);
    animGroup.add(disc);
  }
  discGeo.dispose();

  const coilPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const x = -innerW * 0.28 + t * innerW * 0.56;
    const z = innerD * 0.06 + Math.sin(t * Math.PI * 3) * 0.032 * S;
    coilPts.push([x, cavityFloorY + 0.088 * S, z]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 24, 8, { capEnds: true });
  const coilMesh = makeMesh('fog_chiller_coil', coilGeo, matBrass);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 3. Front Hero Facade (+Z): Output Nozzle, LED Status Ring, Sight Glass & Brand Badge
  const nozzleBezelGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 1.24, 0], [L.rNozzle * 1.20, 0.028 * S],
    [L.rNozzle * 1.06, 0.048 * S], [L.rNozzle * 1.02, 0.095 * S],
    [L.rNozzle * 0.84, 0.095 * S], [L.rNozzle * 0.80, 0.036 * S], [0, 0.036 * S]
  ], 20);
  const nozzleMesh = markNamedPart(makeMesh('fog_output_nozzle', nozzleBezelGeo, matSteel));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0.055 * S, L.nozzleY, L.nozzleZ - 0.008 * S);
  animGroup.add(nozzleMesh);
  nozzleBezelGeo.dispose();

  const throatGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 0.78, 0], [L.rNozzle * 0.78, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const throatMesh = makeMesh('fog_nozzle_throat', throatGeo, matCavity);
  throatMesh.rotation.x = Math.PI * 0.5;
  throatMesh.position.set(0.055 * S, L.nozzleY, L.nozzleZ + 0.028 * S);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rNozzle * 1.12, 0.012 * S, 10, 24);
  const ledRing = markNamedPart(makeMesh('fog_led_status_ring', ledRingGeo, matLed, false));
  ledRing.position.set(0.055 * S, L.nozzleY, L.nozzleZ + 0.024 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // Water-Level Sight Glass (Asymmetric Front-Left on -X)
  const sightX = -L.baseW * 0.30;
  const sightY = L.footH + L.baseH * 0.50;
  const sightFrameGeo = makeRecessedPanel(0.072 * S, 0.21 * S, 0.026 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const sightFrame = markNamedPart(makeMesh('fog_sight_glass_frame', sightFrameGeo, matTrim));
  sightFrame.position.set(sightX, sightY, L.nozzleZ + 0.008 * S);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const sightWaterGeo = makeRoundedBox(0.036 * S, 0.145 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const sightWater = makeMesh('fog_sight_water_column', sightWaterGeo, matWater, false);
  sightWater.position.set(sightX, sightY - 0.016 * S, L.nozzleZ + 0.012 * S);
  animGroup.add(sightWater);
  sightWaterGeo.dispose();

  const sightGlassGeo = makeRoundedBox(0.044 * S, 0.180 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const sightGlass = makeMesh('fog_sight_glass_pane', sightGlassGeo, matGlass, false);
  sightGlass.position.set(sightX, sightY, L.nozzleZ + 0.021 * S);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  mountSurfaceDecal('fog_sight_ticks_decal', baseMesh, matSightDecal, [0.068 * S, 0.175 * S], {
    face: '+z',
    offsetUV: [sightX - 0.064 * S, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('fog_front_brand_decal', baseMesh, matFrontBadge, [0.22 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0.055 * S, L.baseH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Conditional Structure: Corrugated Low-Fog Diffuser Duct & Floor Spreader Nozzle
  let fogOutputSocketPos = [0.055 * S, L.nozzleY, L.nozzleZ + 0.11 * S];
  const ductMeshes = [];

  if (L.hasDiffuserDuct) {
    const hoseStart = [0.055 * S, L.nozzleY, L.nozzleZ + 0.068 * S];
    const hosePts = [
      hoseStart,
      [0.055 * S, L.nozzleY - 0.01 * S, L.nozzleZ + 0.17 * S],
      [0.055 * S, L.nozzleY * 0.62, L.nozzleZ + 0.25 * S],
      [0.055 * S, 0.072 * S, L.nozzleZ + 0.31 * S],
      [0.055 * S, 0.058 * S, L.nozzleZ + 0.40 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, [L.rHose, L.rHose * 0.96, L.rHose * 0.94, L.rHose * 0.96, L.rHose * 1.02], 24, 14, { capEnds: true });
    const hoseMesh = markNamedPart(makeMesh('fog_diffuser_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    ductMeshes.push(hoseMesh);
    hoseGeo.dispose();

    const clampRingGeo = new THREE.TorusGeometry(L.rHose * 1.04, 0.0085 * S, 8, 16);
    for (let i = 1; i <= 4; i++) {
      const p = hosePts[i];
      const prev = hosePts[i - 1];
      const ring = makeMesh(`fog_hose_rib_${i}`, clampRingGeo, i === 1 ? matSteel : matTrim);
      ring.position.set(p[0], p[1], p[2]);
      ring.lookAt(prev[0], prev[1], prev[2]);
      animGroup.add(ring);
      ductMeshes.push(ring);
    }
    clampRingGeo.dispose();

    const spreaderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.17 * S, -0.048 * S], [0.17 * S, -0.048 * S], [0.12 * S, 0.048 * S], [-0.12 * S, 0.048 * S]],
      0.13 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const spreaderMesh = markNamedPart(makeMesh('fog_floor_spreader', spreaderGeo, matChassis));
    spreaderMesh.position.set(0.055 * S, 0.056 * S, L.nozzleZ + 0.45 * S);
    animGroup.add(spreaderMesh);
    ductMeshes.push(spreaderMesh);
    spreaderGeo.dispose();

    const lipGeo = makeRoundedBox(0.30 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.2);
    const lipMesh = makeMesh('fog_spreader_mouth', lipGeo, matCavity);
    lipMesh.position.set(0.055 * S, 0.046 * S, L.nozzleZ + 0.514 * S);
    animGroup.add(lipMesh);
    ductMeshes.push(lipMesh);
    lipGeo.dispose();

    fogOutputSocketPos = [0.055 * S, 0.052 * S, L.nozzleZ + 0.54 * S];
  } else {
    const grilleBarGeo = makeRoundedBox(L.rNozzle * 1.48, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    for (const gy of [-0.032 * S, 0, 0.032 * S]) {
      const bar = makeMesh(`fog_nozzle_louver_${gy < 0 ? 'b' : gy > 0 ? 't' : 'm'}`, grilleBarGeo, matTrim);
      bar.position.set(0.055 * S, L.nozzleY + gy, L.nozzleZ + 0.072 * S);
      animGroup.add(bar);
    }
    grilleBarGeo.dispose();
  }

  // 4. Side Details (±X): Recessed Carry Handles, Brass Drain Valve & Analog Pressure Gauge
  const handleRecessGeoL = makeRecessedPanel(0.032 * S, 0.115 * S, 0.185 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '+x' });
  const handleRecessL = markNamedPart(makeMesh('fog_handle_recess_l', handleRecessGeoL, matTrim));
  handleRecessL.position.set(L.baseW * 0.5 + 0.004 * S, L.footH + L.baseH * 0.56, 0.02 * S);
  animGroup.add(handleRecessL);
  handleRecessGeoL.dispose();

  const handleRecessGeoR = makeRecessedPanel(0.032 * S, 0.115 * S, 0.185 * S, 0.018 * S, 0.020 * S, 0.006 * S, { upAxis: '-x' });
  const handleRecessR = markNamedPart(makeMesh('fog_handle_recess_r', handleRecessGeoR, matTrim));
  handleRecessR.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.56, 0.02 * S);
  animGroup.add(handleRecessR);
  handleRecessGeoR.dispose();

  for (const sx of [-1, 1]) {
    const barPts = [
      [sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.56, -0.048 * S],
      [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.56, -0.040 * S],
      [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.56, 0.080 * S],
      [sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.56, 0.088 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.010 * S, 14, 8, { capEnds: true });
    const barMesh = makeMesh(`fog_carry_handle_${sx > 0 ? 'l' : 'r'}`, barGeo, matRubber);
    animGroup.add(barMesh);
    barGeo.dispose();
  }

  // Left (+X) Lower-Front Brass Quick-Drain Valve
  const valveGeo = makeLatheProfile([
    [0, 0], [L.rValve * 1.15, 0], [L.rValve * 1.15, 0.020 * S],
    [L.rValve * 0.80, 0.024 * S], [L.rValve * 0.80, 0.056 * S],
    [L.rValve * 0.58, 0.062 * S], [0, 0.062 * S]
  ], 12);
  const valveMesh = markNamedPart(makeMesh('fog_drain_valve', valveGeo, matBrass));
  valveMesh.rotation.z = -Math.PI * 0.5;
  valveMesh.position.set(L.baseW * 0.5 - 0.006 * S, L.footH + 0.085 * S, L.baseD * 0.24);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const valveLeverGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.064 * S, 0.004 * S, 1, 2.2);
  const valveLever = makeMesh('fog_drain_lever', valveLeverGeo, matSwitchRed);
  valveLever.position.set(L.baseW * 0.5 + 0.034 * S, L.footH + 0.106 * S, L.baseD * 0.26);
  animGroup.add(valveLever);
  valveLeverGeo.dispose();

  // Right (-X) Analog Pressure Gauge + Circular Decal
  const gaugeGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.10, 0], [L.rGauge * 1.10, 0.022 * S],
    [L.rGauge * 0.98, 0.030 * S], [0, 0.030 * S]
  ], 18);
  const gaugeMesh = markNamedPart(makeMesh('fog_pressure_gauge', gaugeGeo, matSteel));
  gaugeMesh.rotation.z = Math.PI * 0.5;
  gaugeMesh.position.set(-L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.28, L.baseD * 0.22);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const gaugeDialDiam = L.rGauge * 1.76;
  mountSurfaceDecal('fog_pressure_gauge_dial', gaugeMesh, matGaugeDecal, [gaugeDialDiam, gaugeDialDiam], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear DMX512 Control Bay & Cooling Fan (-Z Back-3/4 Polish)
  const panelW = L.baseW * 0.44;
  const panelH = L.baseH * 0.54;
  const dmxBayGeo = makeRecessedPanel(panelW, panelH, 0.032 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const dmxBay = markNamedPart(makeMesh('fog_dmx_control_bay', dmxBayGeo, matCavity));
  dmxBay.position.set(L.baseW * 0.16, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(dmxBay);
  dmxBayGeo.dispose();

  const lcdPlateGeo = makeRoundedBox(panelW * 0.72, panelH * 0.36, 0.012 * S, 0.003 * S, 1, 2.0);
  const lcdPlate = makeMesh('fog_dmx_lcd_bezel', lcdPlateGeo, matRubber);
  lcdPlate.position.set(L.baseW * 0.16, L.footH + L.baseH * 0.65, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(lcdPlate);
  lcdPlateGeo.dispose();

  mountSurfaceDecal('fog_dmx_lcd_screen', lcdPlate, matLcdDecal, [panelW * 0.66, panelH * 0.31], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.1, 0], [L.rKnob * 1.0, 0.022 * S], [L.rKnob * 0.85, 0.026 * S], [0, 0.026 * S]
  ], 12);
  for (const [kIdx, kx] of [[1, L.baseW * 0.08], [2, L.baseW * 0.20]]) {
    const knob = makeMesh(`fog_dmx_knob_${kIdx}`, knobGeo, matSteel);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(kx, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const pwrSwitchGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.020 * S, 0.004 * S, 1, 2.2);
  const pwrSwitch = makeMesh('fog_power_switch', pwrSwitchGeo, matSwitchRed);
  pwrSwitch.position.set(L.baseW * 0.30, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(pwrSwitch);
  pwrSwitchGeo.dispose();

  // Rear Cooling Intake Fan Grille (-X side of rear panel)
  const fanX = -L.baseW * 0.24;
  const fanY = L.footH + L.baseH * 0.50;
  const fanHousingGeo = makeLatheProfile([
    [0, 0], [L.rFan * 1.12, 0], [L.rFan * 1.12, 0.024 * S],
    [L.rFan * 0.94, 0.024 * S], [L.rFan * 0.92, 0.008 * S], [0, 0.008 * S]
  ], 18);
  const fanHousing = markNamedPart(makeMesh('fog_cooling_fan_shroud', fanHousingGeo, matTrim));
  fanHousing.rotation.x = -Math.PI * 0.5;
  fanHousing.position.set(fanX, fanY, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(fanHousing);
  fanHousingGeo.dispose();

  for (const rf of [L.rFan * 0.38, L.rFan * 0.70]) {
    const guardRing = makeMesh(`fog_fan_ring_${rf > L.rFan * 0.5 ? 'outer' : 'inner'}`, new THREE.TorusGeometry(rf, 0.005 * S, 6, 18), matSteel);
    guardRing.position.set(fanX, fanY, -L.baseD * 0.5 - 0.016 * S);
    animGroup.add(guardRing);
  }

  // 6. Hinged Top Inspection Lid (lid_pivot -> lid_open_offset, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = L.baseD * 0.5 - 0.022 * S;
  const lidFrameGeo = makeRecessedPanel(L.baseW + 0.008 * S, L.lidH, L.baseD + 0.008 * S, 0.088 * S, L.lidH * 0.58, 0.014 * S, { upAxis: '+y' });
  const lidMesh = markNamedPart(makeMesh('fog_chamber_lid', lidFrameGeo, matChassis));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.baseW - 0.165 * S, 0.010 * S, L.baseD - 0.165 * S, 0.003 * S, 1, 2.0);
  const lidGlass = makeMesh('fog_lid_window', lidGlassGeo, matGlass, false);
  lidGlass.position.set(0, L.lidH * 0.72, lidCenterZ);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, L.baseD - 0.04 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`fog_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matTrim);
    rib.position.set(sx * (L.baseW * 0.5 - 0.038 * S), L.lidH + 0.005 * S, lidCenterZ);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`fog_lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matSteel);
    latch.position.set(sx * (L.baseW * 0.24), 0.004 * S, L.baseD - 0.012 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.032 * S], [0.016 * S, -0.032 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`fog_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matSteel);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.baseW * 0.28), L.lidHingeY, L.lidHingeZ - 0.022 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  mountSurfaceDecal('fog_lid_top_stencil', lidMesh, matLidStencil, [0.24 * S, 0.048 * S], {
    face: '+y',
    offsetUV: [0, -(L.baseD * 0.5 - 0.044 * S)],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('fog_output_fx', animGroup, fogOutputSocketPos, [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_breath', 'pipe_port']
  });

  addAutoCollider([baseMesh, lidMesh], {
    name: 'col_fog_machine_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasDiffuserDuct && ductMeshes.length > 0) {
    addAutoCollider(ductMeshes, {
      name: 'col_fog_diffuser_duct',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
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