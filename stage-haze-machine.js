// Asset: stage_haze_machine | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pro-touring stage haze machine with hinged top fluid service bay, DMX OLED panel, and articulated exhaust baffle.
// Rig: hinge_mechanism (lid_pivot, baffle_pivot) | Align: bottom-only | 4-view detailed chassis.

export const meta = {
  id: 'stage_haze_machine',
  name: 'Stage Haze Machine',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['stage_equipment', 'openable_service_bay', 'vfx_emitter_host', 'customizable_colorway'],
  sceneTags: ['music_stage', 'concert', 'hazer', 'fog_machine', 'dmx', 'pro_audio', 'stage_equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_exhaust: 'Front articulated exhaust baffle nozzle for attaching atmospheric haze plumes',
    interior_socket: 'Inside top service bay for fluid canister pickups or maintenance props',
    top_stack: 'Top center of closed service lid for stacking light stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'stage_cobalt', 'studio_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasTourCage: {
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
      label: 'Tour Obsidian Hazer',
      values: { colorway: 'tour_obsidian', accentColor: '', chassisWidth: 0.56, hasTourCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Club Hazer',
      values: { colorway: 'studio_silver', accentColor: '', chassisWidth: 0.44, hasTourCage: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Arena Tour Hazer Open',
      values: { colorway: 'stage_cobalt', accentColor: '', chassisWidth: 0.72, hasTourCage: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Showtime Active DMX',
      values: { colorway: 'tour_obsidian', accentColor: '#00E5FF', chassisWidth: 0.60, hasTourCage: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio Rack Hazer',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', chassisWidth: 0.64, hasTourCage: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dmx_lighting_console',
    'stage_moving_head_light',
    'flight_case_cable_trunk',
    'stage_wedge_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'stage_cobalt', 'studio_silver'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.44, 0.72, 0.56);
  const hasTourCage = options.hasTourCage !== undefined ? Boolean(options.hasTourCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasTourCage, openAmount, nightMode, scale: scaleVal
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
    tour_obsidian: { body: '#2E333C', steel: '#B8C4D0', dark: '#1F242B', brass: '#D4A24C', rubber: '#22262C', fluid: '#38B6FF', glow: '#00E5FF' },
    stage_cobalt:  { body: '#284B7A', steel: '#C2CDD8', dark: '#1D2838', brass: '#E0AE52', rubber: '#23272E', fluid: '#4CC9F0', glow: '#FF9E2C' },
    studio_silver: { body: '#9AA4B0', steel: '#D2DBE4', dark: '#2F3640', brass: '#CFA049', rubber: '#262A30', fluid: '#56CFE1', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.036 * S;
  const rFoot = 0.032 * S;
  const basePlateH = 0.032 * S;
  const bodyW = chassisWidth * S;
  const bodyH = 0.30 * S;
  const bodyD = 0.50 * S;
  const bodyBotY = footH + basePlateH;
  const bodyTopY = bodyBotY + bodyH;
  const lidThick = 0.036 * S;
  const lidW = bodyW - 0.068 * S;
  const lidD = bodyD - 0.072 * S;
  const lidHingeZ = -lidD * 0.5;
  const exhaustW = bodyW * 0.44;
  const exhaustH = bodyH * 0.62;
  const exhaustX = -bodyW * 0.21;
  const exhaustY = bodyBotY + bodyH * 0.50;
  const ctrlW = bodyW * 0.38;
  const ctrlH = bodyH * 0.62;
  const ctrlX = bodyW * 0.24;
  const rNozzle = Math.min(exhaustW, exhaustH) * 0.32;
  const rGauge = 0.028 * S;
  const rFan = 0.078 * S;
  const rRail = 0.011 * S;

  const L = strictLayout({
    S, footH, rFoot, basePlateH, bodyW, bodyH, bodyD, bodyBotY, bodyTopY,
    lidThick, lidW, lidD, lidHingeZ,
    exhaustW, exhaustH, exhaustX, exhaustY,
    ctrlW, ctrlH, ctrlX, rNozzle, rGauge, rFan, rRail,
    hasTourCage
  });

  const matBody = makeMat('mat_haze_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.14,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteel = makeMat('mat_haze_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_haze_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
  });
  const matBrass = makeMat('mat_haze_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_haze_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTankGlass = makeMat('mat_haze_tank_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matFluid = makeMat('mat_haze_fluid', 'cloth_accent', {
    color: pal.fluid, roughness: 0.12, metalness: 0.05
  });
  const matGlow = makeMat('mat_haze_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHeaterGlow = makeMat('mat_haze_heater_glow', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.16, metalness: 0.10,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25
  });

  const matDmxScreen = makeCanvasDecal('mat_haze_dmx_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A6E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('DMX CH: 001', 28, 66, w - 56);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('HAZE 75%  FAN 60%', 28, 122, w - 56);
    ctx2d.fillStyle = '#183248';
    ctx2d.fillRect(28, 148, w - 56, 26);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(28, 148, (w - 56) * 0.75, 26);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('HEATER: READY 210C', 28, 218, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    dayEmissive: '#227799', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  const matGaugeDecal = makeCanvasDecal('mat_haze_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B323C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1D232A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + 54, w * 0.5);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#22262C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.18, metalness: 0.05, clipCircle: true
  });

  const matBrandDecal = makeCanvasDecal('mat_haze_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('TOUR HAZER PRO-2', 20, 48, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ATMOSPHERIC SERIES', 20, 76, w - 40);
  }, { width: 320, height: 96, roughness: 0.32, metalness: 0.22 });

  const matRearSpecDecal = makeCanvasDecal('mat_haze_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(8, 8, w - 16, 28);
    ctx2d.fillStyle = '#14171C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AC 100-240V 50/60Hz 1200W', 16, 29, w - 32);
    ctx2d.fillStyle = '#CFD8E2';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('DMX512-A  3-PIN / 5-PIN', 16, 66, w - 32);
    ctx2d.fillText('USE WATER-BASED FLUID ONLY', 16, 98, w - 32);
  }, { width: 320, height: 120, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_haze_body) matByName.mat_haze_body.color.set(p.body);
    if (matByName.mat_haze_steel) matByName.mat_haze_steel.color.set(p.steel);
    if (matByName.mat_haze_dark) matByName.mat_haze_dark.color.set(p.dark);
    if (matByName.mat_haze_brass) matByName.mat_haze_brass.color.set(p.brass);
    if (matByName.mat_haze_fluid) matByName.mat_haze_fluid.color.set(p.fluid);
    if (matByName.mat_haze_glow) {
      matByName.mat_haze_glow.color.set(gHex);
      setDayEmissive(matByName.mat_haze_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_haze_glow, gHex, 1.45);
    }
    if (matByName.mat_haze_heater_glow) {
      setDayEmissive(matByName.mat_haze_heater_glow, '#FF9E2C', 0.12);
      setNightEmissive(matByName.mat_haze_heater_glow, '#FF9E2C', 1.25);
    }
    if (matByName.mat_haze_dmx_screen) {
      setDayEmissive(matByName.mat_haze_dmx_screen, '#227799', 0.25);
      setNightEmissive(matByName.mat_haze_dmx_screen, gHex, 1.15);
    }
  });

  // 1. Feet & Base Skid Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.28],
    [L.rFoot * 0.86, L.footH], [0, L.footH]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.68], [L.rFoot * 0.96, L.footH * 0.68],
    [L.rFoot * 0.96, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.068 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.068 * S);
      const foot = makeMesh(`haze_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`haze_foot_collar_${tag}`, footCollarGeo, matSteel);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const basePlinth = markNamedPart(makeMesh(
    'haze_base_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, L.basePlateH, L.bodyD + 0.016 * S, 0.010 * S, 2, 2.5)),
    matDark
  ));
  basePlinth.position.set(0, L.footH + L.basePlateH * 0.5, 0);
  animGroup.add(basePlinth);

  // 2. Main Hollow Chassis Enclosure (upward-opening top service bay)
  const mainBodyGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD,
    0.036 * S, L.bodyH * 0.72, 0.014 * S,
    { upAxis: '+y' }
  );
  const mainBody = markNamedPart(makeMesh('haze_main_chassis', mainBodyGeo, matBody));
  mainBody.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(mainBody);
  mainBodyGeo.dispose();

  // Aluminum extrusion corner rails
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH + 0.010 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.006 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.006 * S);
      const post = makeMesh(`haze_corner_rail_${tag}`, cornerPostGeo, matSteel);
      post.position.set(cx, L.bodyBotY + L.bodyH * 0.5, cz);
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.18], [2, 0.82]]) {
        const rv = makeMesh(`haze_corner_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rv.position.set(cx + sx * 0.014 * S, L.bodyBotY + L.bodyH * ryFrac, cz + sz * 0.004 * S);
        animGroup.add(rv);
      }
    }
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Exhaust Blower Bay (+Z Left) & Articulated Deflector Baffle
  const exhaustBay = markNamedPart(makeMesh(
    'haze_exhaust_bay',
    makeRecessedPanel(L.exhaustW, L.exhaustH, 0.044 * S, 0.020 * S, 0.030 * S, 0.006 * S, { upAxis: '+z' }),
    matDark
  ));
  exhaustBay.position.set(L.exhaustX, L.exhaustY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(exhaustBay);

  const nozzleShroudGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 0.82, 0], [L.rNozzle, 0.014 * S],
    [L.rNozzle * 0.92, 0.042 * S], [L.rNozzle * 0.68, 0.042 * S],
    [L.rNozzle * 0.58, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const nozzleShroud = markNamedPart(makeMesh('haze_nozzle_shroud', nozzleShroudGeo, matSteel));
  nozzleShroud.rotation.x = Math.PI * 0.5;
  nozzleShroud.position.set(L.exhaustX, L.exhaustY, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(nozzleShroud);
  nozzleShroudGeo.dispose();

  const innerTipGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 0.36, 0], [L.rNozzle * 0.28, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const innerTip = makeMesh('haze_brass_jet_tip', innerTipGeo, matBrass);
  innerTip.rotation.x = Math.PI * 0.5;
  innerTip.position.set(L.exhaustX, L.exhaustY, L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(innerTip);
  innerTipGeo.dispose();

  const heaterRing = makeMesh(
    'haze_heater_core_ring',
    new THREE.TorusGeometry(L.rNozzle * 0.54, 0.007 * S, 8, 16),
    matHeaterGlow,
    false
  );
  heaterRing.position.set(L.exhaustX, L.exhaustY, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(heaterRing);

  // Articulated directional deflector baffle on front exhaust
  const bafflePivot = markNamedPart(mountPivotAtLocal(
    'baffle_pivot',
    animGroup,
    [L.exhaustX, L.exhaustY + L.exhaustH * 0.36, L.bodyD * 0.5 + 0.026 * S],
    {
      role: 'exhaust_deflector',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 20] },
      defaultOpenRatio: openAmount
    }
  ));
  const baffleOffset = makeOffsetGroup(bafflePivot, 'baffle_open_offset', { rot: [-0.22 - openAmount * 0.52, 0, 0] });
  const bafflePlate = makeMesh(
    'haze_baffle_vane',
    bakeConvexEdgeHighlight(makeRoundedBox(L.exhaustW * 0.84, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.6)),
    matSteel
  );
  bafflePlate.position.set(0, -0.004 * S, 0.030 * S);
  const baffleCheekGeo = makeBeveledExtrude(
    [[0, 0], [0.062 * S, 0], [0.050 * S, -0.026 * S], [0, -0.018 * S]],
    0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`haze_baffle_cheek_${sx > 0 ? 'l' : 'r'}`, baffleCheekGeo, matDark);
    cheek.position.set(sx * (L.exhaustW * 0.40), -0.004 * S, 0.0);
    baffleOffset.add(cheek);
  }
  baffleCheekGeo.dispose();
  baffleOffset.add(bafflePlate);

  // 4. Front DMX Control Panel (+Z Right)
  const ctrlBay = markNamedPart(makeMesh(
    'haze_dmx_control_bay',
    makeRecessedPanel(L.ctrlW, L.ctrlH, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }),
    matDark
  ));
  ctrlBay.position.set(L.ctrlX, L.exhaustY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(ctrlBay);

  const screenBezel = makeMesh(
    'haze_dmx_screen_plate',
    makeRoundedBox(L.ctrlW * 0.78, L.ctrlH * 0.42, 0.010 * S, 0.003 * S, 1, 2.5),
    matDark
  );
  screenBezel.position.set(L.ctrlX, L.exhaustY + L.ctrlH * 0.16, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(screenBezel);

  mountSurfaceDecal('haze_dmx_oled_decal', screenBezel, matDmxScreen, [L.ctrlW * 0.72, L.ctrlH * 0.36], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Tactile buttons & rotary encoders
  const btnGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (const [bi, bxOff] of [[1, -0.045], [2, -0.015], [3, 0.015], [4, 0.045]]) {
    const btn = makeMesh(`haze_dmx_btn_${bi}`, btnGeo, bi === 4 ? matGlow : matSteel, bi !== 4);
    btn.position.set(L.ctrlX + bxOff * S, L.exhaustY - L.ctrlH * 0.12, L.bodyD * 0.5 + 0.010 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  for (const [ki, kxOff] of [[1, -0.034], [2, 0.034]]) {
    const knob = makeMesh(`haze_encoder_knob_${ki}`, knobGeo, matSteel);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(L.ctrlX + kxOff * S, L.exhaustY - L.ctrlH * 0.30, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // Status LED strip
  const ledStrip = makeMesh(
    'haze_status_led_bar',
    makeRoundedBox(L.bodyW * 0.18, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  ledStrip.position.set(L.ctrlX, L.bodyBotY + L.bodyH * 0.90, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ledStrip);

  // Front brand nameplate decal on lower front bezel
  mountSurfaceDecal('haze_front_brand_plate', mainBody, matBrandDecal, [L.bodyW * 0.38, 0.046 * S], {
    face: '+z',
    offsetUV: [L.exhaustX * 0.45, -L.bodyH * 0.38],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Top Service Bay (Fluid Tank, Heater Block, Intake Tube & Pressure Gauge)
  const bayFloorY = L.bodyBotY + L.bodyH * 0.30;
  const tankW = L.lidW * 0.42;
  const tankH = L.bodyH * 0.56;
  const tankD = L.lidD * 0.58;
  const tankX = -L.lidW * 0.22;
  const tankZ = -0.02 * S;

  const fluidTank = markNamedPart(makeMesh(
    'haze_fluid_tank',
    makeRoundedBox(tankW, tankH, tankD, 0.018 * S, 2, 2.4),
    matTankGlass,
    false
  ));
  fluidTank.position.set(tankX, bayFloorY + tankH * 0.5, tankZ);
  animGroup.add(fluidTank);

  const fluidCore = makeMesh(
    'haze_fluid_liquid',
    makeRoundedBox(tankW - 0.016 * S, tankH * 0.68, tankD - 0.016 * S, 0.012 * S, 2, 2.4),
    matFluid
  );
  fluidCore.position.set(tankX, bayFloorY + tankH * 0.36, tankZ);
  animGroup.add(fluidCore);

  const tankCapGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.024 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const tankCap = makeMesh('haze_fluid_tank_cap', tankCapGeo, matBrass);
  tankCap.position.set(tankX, bayFloorY + tankH - 0.004 * S, tankZ + tankD * 0.14);
  animGroup.add(tankCap);
  tankCapGeo.dispose();

  // Heat-exchanger manifold & pressure gauge on right side of service bay
  const heaterBlock = markNamedPart(makeMesh(
    'haze_heat_exchanger',
    bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.36, tankH * 0.72, tankD * 0.76, 0.010 * S, 2, 2.5)),
    matSteel
  ));
  heaterBlock.position.set(L.lidW * 0.22, bayFloorY + tankH * 0.38, tankZ);
  animGroup.add(heaterBlock);

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 0.32, 0], [L.rGauge * 0.32, 0.016 * S],
    [L.rGauge, 0.018 * S], [L.rGauge, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const gaugeBody = markNamedPart(makeMesh('haze_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.position.set(L.lidW * 0.22, bayFloorY + tankH * 0.72, tankZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('haze_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Silicone fluid intake tube connecting tank cap to heat exchanger
  const tubeGeo = makeTaperedTube([
    [tankX, bayFloorY + tankH + 0.018 * S, tankZ + tankD * 0.14],
    [tankX + 0.04 * S, bayFloorY + tankH + 0.042 * S, tankZ + tankD * 0.06],
    [L.lidW * 0.08, bayFloorY + tankH * 0.78, tankZ - 0.02 * S],
    [L.lidW * 0.18, bayFloorY + tankH * 0.62, tankZ - 0.04 * S]
  ], 0.007 * S, 14, 8, { profile: 'round' });
  const intakeTube = makeMesh('haze_fluid_intake_tube', tubeGeo, matRubber);
  animGroup.add(intakeTube);
  tubeGeo.dispose();

  // 6. Hinged Top Service Lid (lid_pivot at upper-rear rim Z <= 0, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot',
    animGroup,
    [0, L.bodyTopY, L.lidHingeZ],
    {
      role: 'service_lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidPanel = markNamedPart(makeMesh(
    'haze_service_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.010 * S, 2, 2.5)),
    matBody
  ));
  lidPanel.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidPanel);

  const lidTrim = makeMesh(
    'haze_lid_trim_frame',
    makeRecessedPanel(L.lidW - 0.024 * S, 0.014 * S, L.lidD - 0.024 * S, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
    matSteel
  );
  lidTrim.position.set(0, L.lidThick + 0.005 * S, L.lidD * 0.5);
  lidOffset.add(lidTrim);

  // Rear hinge knuckles
  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 8);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`haze_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.lidW * 0.30), 0.004 * S, 0);
    lidOffset.add(pin);
  }
  hingePinGeo.dispose();

  // Front butterfly latch clasp on lid
  const latchPlate = makeMesh(
    'haze_lid_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  latchPlate.position.set(0, L.lidThick * 0.35, L.lidD + 0.008 * S);
  lidOffset.add(latchPlate);

  // Recessed top carry handle bar
  const topHandleGeo = makeTaperedTube([
    [-0.085 * S, L.lidThick + 0.006 * S, L.lidD * 0.5],
    [-0.075 * S, L.lidThick + 0.044 * S, L.lidD * 0.5],
    [0.075 * S, L.lidThick + 0.044 * S, L.lidD * 0.5],
    [0.085 * S, L.lidThick + 0.006 * S, L.lidD * 0.5]
  ], 0.010 * S, 16, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('haze_top_carry_handle', topHandleGeo, matRubber));
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  // 7. Side Intake Louver Bays & Recessed Tour Handles (±X)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideVent = makeMesh(
      `haze_side_vent_${tag}`,
      makeRecessedPanel(0.028 * S, L.bodyH * 0.44, L.bodyD * 0.48, 0.016 * S, 0.016 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
      matDark
    );
    sideVent.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyBotY + L.bodyH * 0.46, -0.02 * S);
    animGroup.add(sideVent);

    for (const [si, syOff] of [[1, -0.032], [2, 0], [3, 0.032]]) {
      const slat = makeMesh(
        `haze_side_slat_${tag}_${si}`,
        makeRoundedBox(0.014 * S, 0.009 * S, L.bodyD * 0.38, 0.002 * S, 1, 2.5),
        matSteel
      );
      slat.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyBotY + L.bodyH * 0.46 + syOff * S, -0.02 * S);
      slat.rotation.z = sx * 0.28;
      animGroup.add(slat);
    }

    const sideGrip = makeMesh(
      `haze_side_handle_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.12 * S, 0.006 * S, 1, 2.5)),
      matSteel
    );
    sideGrip.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.bodyBotY + L.bodyH * 0.80, 0);
    animGroup.add(sideGrip);
  }

  // 8. Rear I/O Service Panel (-Z) — DMX XLR, PowerCON, Cooling Fan & Spec Plate
  const rearBay = markNamedPart(makeMesh(
    'haze_rear_io_bay',
    makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.72, 0.030 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }),
    matDark
  ));
  rearBay.position.set(0, L.bodyBotY + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(rearBay);

  // Rear cooling fan bezel & grille (left side of rear panel)
  const fanX = L.bodyW * 0.21;
  const fanY = L.bodyBotY + L.bodyH * 0.50;
  const fanRingGeo = makeLatheProfile([
    [0, 0], [L.rFan * 0.28, 0], [L.rFan * 0.28, 0.016 * S],
    [L.rFan, 0.016 * S], [L.rFan, 0.024 * S], [L.rFan * 0.86, 0.024 * S],
    [L.rFan * 0.86, 0.008 * S], [0, 0.008 * S]
  ], 16);
  const rearFan = markNamedPart(makeMesh('haze_rear_cooling_fan', fanRingGeo, matSteel));
  rearFan.rotation.x = -Math.PI * 0.5;
  rearFan.position.set(fanX, fanY, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearFan);
  fanRingGeo.dispose();

  for (const ang of [0, Math.PI * 0.5]) {
    const bar = makeMesh(
      `haze_fan_guard_${ang === 0 ? 'h' : 'v'}`,
      makeRoundedBox(L.rFan * 1.72, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5),
      matSteel
    );
    bar.position.set(fanX, fanY, -L.bodyD * 0.5 - 0.018 * S);
    bar.rotation.z = ang;
    animGroup.add(bar);
  }

  // DMX XLR ports & PowerCON AC inlet (right side of rear panel)
  const portGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  for (const [pi, pxOff, pyOff, pMat] of [
    [1, -0.06, 0.048, matSteel],
    [2, -0.01, 0.048, matSteel],
    [3, -0.06, -0.018, matBrass]
  ]) {
    const port = makeMesh(`haze_rear_port_${pi}`, portGeo, pMat);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(-L.bodyW * 0.18 + pxOff * S, L.bodyBotY + L.bodyH * 0.50 + pyOff * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const powerSwitch = makeMesh(
    'haze_rear_breaker_switch',
    makeRoundedBox(0.026 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  powerSwitch.position.set(-L.bodyW * 0.18 - 0.01 * S, L.bodyBotY + L.bodyH * 0.50 - 0.018 * S, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(powerSwitch);

  mountSurfaceDecal('haze_rear_spec_decal', mainBody, matRearSpecDecal, [L.bodyW * 0.36, 0.056 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.18, -L.bodyH * 0.28],
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // 9. Optional Heavy-Duty Tour Roll-Cage & Corner Bumpers (structure knob)
  if (L.hasTourCage) {
    const bumperGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const railX = L.bodyW * 0.5 + 0.028 * S;
    const railYLow = L.bodyBotY + 0.028 * S;
    const railYHigh = L.bodyTopY - 0.012 * S;
    const railZFront = L.bodyD * 0.5 + 0.020 * S;
    const railZBack = -L.bodyD * 0.5 - 0.020 * S;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      // Side longitudinal upper & lower guard rails (strictly outside lidW for 0..95 deg hinge clearance)
      makeStrutBetween(`haze_cage_top_${tag}`, [sx * railX, railYHigh, railZBack], [sx * railX, railYHigh, railZFront], L.rRail, matSteel, { parent: animGroup, embed: 0.010 * S });
      makeStrutBetween(`haze_cage_bot_${tag}`, [sx * railX, railYLow, railZBack], [sx * railX, railYLow, railZFront], L.rRail, matSteel, { parent: animGroup, embed: 0.010 * S });
      makeStrutBetween(`haze_cage_post_f_${tag}`, [sx * railX, railYLow, railZFront], [sx * railX, railYHigh, railZFront], L.rRail, matSteel, { parent: animGroup, embed: 0.010 * S });
      makeStrutBetween(`haze_cage_post_b_${tag}`, [sx * railX, railYLow, railZBack], [sx * railX, railYHigh, railZBack], L.rRail, matSteel, { parent: animGroup, embed: 0.010 * S });

      // Standoff brackets anchoring cage into chassis corners
      for (const [bi, by, bz] of [[1, railYLow, railZFront], [2, railYHigh, railZFront], [3, railYLow, railZBack], [4, railYHigh, railZBack]]) {
        makeStrutBetween(
          `haze_cage_standoff_${tag}_${bi}`,
          [sx * (L.bodyW * 0.5 - 0.012 * S), by, bz * 0.88],
          [sx * railX, by, bz],
          0.008 * S, matDark, { parent: animGroup, embed: 0.008 * S }
        );
      }

      // Corner ball bumpers on upper corners
      for (const sz of [-1, 1]) {
        const bTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
        const bumper = makeMesh(`haze_corner_bumper_${bTag}`, bumperGeo, matSteel);
        bumper.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyTopY - 0.004 * S, sz * (L.bodyD * 0.5 + 0.004 * S));
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();

    // Lower front crash bar protecting exhaust bay & DMX panel
    makeStrutBetween(
      'haze_front_crash_bar',
      [-railX, railYLow, railZFront],
      [railX, railYLow, railZFront],
      L.rRail, matSteel, { parent: animGroup, embed: 0.012 * S }
    );
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('vfx_exhaust', baffleOffset, [0, -0.024 * S, 0.068 * S], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_trail', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, bayFloorY + tankH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stage_haze_machine',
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