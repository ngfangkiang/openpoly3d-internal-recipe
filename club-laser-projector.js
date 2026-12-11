// Asset: club_laser_projector | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized moving-head club laser projector with DMX OLED base, pan yoke, and multi-aperture RGB optical head.

export const meta = {
  id: 'club_laser_projector',
  name: 'Club Laser Projector',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_light_source', 'stage_fixture', 'customizable_colorway'],
  sceneTags: ['club', 'laser', 'projector', 'stage', 'lighting', 'nightlife', 'dmx', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front optical aperture center for volumetric laser beam VFX',
    top_stack: 'Top center of projector head for status beacons or compact accessories',
    slot_1: 'Rear DMX/power cable port on the base plinth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_neon',
      options: ['midnight_neon', 'cyber_magenta', 'studio_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.02
    },
    apertureCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasTrussClamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Midnight Neon Tri-Beam',
      values: {
        colorway: 'midnight_neon',
        accentColor: '',
        housingWidth: 0.42,
        apertureCount: 3,
        hasTrussClamp: true,
        tiltAngle: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Single-Diode Spot',
      values: {
        colorway: 'studio_titanium',
        accentColor: '',
        housingWidth: 0.32,
        apertureCount: 1,
        hasTrussClamp: false,
        tiltAngle: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Penta-Array Rig',
      values: {
        colorway: 'cyber_magenta',
        accentColor: '',
        housingWidth: 0.56,
        apertureCount: 5,
        hasTrussClamp: true,
        tiltAngle: 0.45,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Afterhours Active Show',
      values: {
        colorway: 'midnight_neon',
        accentColor: '#00E5FF',
        housingWidth: 0.44,
        apertureCount: 3,
        hasTrussClamp: true,
        tiltAngle: 0.35,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Dual-Lens Floor Uplight',
      values: {
        colorway: 'studio_titanium',
        accentColor: '#FF9E2C',
        housingWidth: 0.50,
        apertureCount: 2,
        hasTrussClamp: false,
        tiltAngle: 0.65,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'stage_fog_machine',
    'dmx_lighting_console',
    'truss_spotlight_bar',
    'club_mirror_disco_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_neon', 'cyber_magenta', 'studio_titanium'], 'midnight_neon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.32, 0.56, 0.42);
  const apertureCount = clampInt(options.apertureCount, 1, 5, 3);
  const hasTrussClamp = options.hasTrussClamp !== undefined ? Boolean(options.hasTrussClamp) : true;
  const tiltAngle = clamp(options.tiltAngle, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    housingWidth,
    apertureCount,
    hasTrussClamp,
    tiltAngle,
    nightMode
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
    midnight_neon: {
      chassis: '#2C323D',
      yoke: '#3F4858',
      trim: '#B8C4D0',
      rubber: '#23272E',
      laser: '#00E5FF',
      secondaryLaser: '#FF3B6B',
      status: '#3FB950'
    },
    cyber_magenta: {
      chassis: '#2A2438',
      yoke: '#4A385C',
      trim: '#D4A24C',
      rubber: '#201C29',
      laser: '#FF3B6B',
      secondaryLaser: '#00E5FF',
      status: '#FF9E2C'
    },
    studio_titanium: {
      chassis: '#4C5563',
      yoke: '#6E7A8A',
      trim: '#D8E0E8',
      rubber: '#2A2E35',
      laser: '#3FB950',
      secondaryLaser: '#FF9E2C',
      status: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_neon;
  const laserHex = resolveHex(accentColor, pal.laser);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const footH = 0.026;
  const rFoot = 0.032;
  const baseW = Math.max(0.38, housingWidth * 0.94);
  const baseH = 0.125;
  const baseD = 0.30;
  const collarH = 0.038;
  const rCollar = 0.088;
  const yokeBaseY = footH + baseH + collarH;
  const yokeBarH = 0.036;
  const yokeBarD = 0.095;
  const yokeArmThick = 0.032;
  const headW = housingWidth;
  const headH = 0.195;
  const headD = 0.255;
  const yokeHalfSpan = headW * 0.5 + 0.036 + yokeArmThick * 0.5;
  const trunnionLocalY = yokeBarH + Math.hypot(headH * 0.5, headD * 0.5) + 0.032;
  const apertureZ = headD * 0.5 + 0.016;
  const rKnob = 0.028;
  const rLens = Math.min(0.030, (headW * 0.68) / Math.max(2.6, apertureCount * 2.15));
  const rDiode = rLens * 0.54;
  const rFan = 0.056;
  const rXlr = 0.014;
  const tiltRad = tiltAngle * (Math.PI * 0.30);

  const L = strictLayout({
    footH,
    rFoot,
    baseW,
    baseH,
    baseD,
    collarH,
    rCollar,
    yokeBaseY,
    yokeBarH,
    yokeBarD,
    yokeArmThick,
    headW,
    headH,
    headD,
    yokeHalfSpan,
    trunnionLocalY,
    apertureZ,
    rKnob,
    rLens,
    rDiode,
    rFan,
    rXlr,
    tiltRad,
    apertureCount,
    hasTrussClamp
  });

  const matChassis = makeMat('mat_projector_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.56,
    metalness: 0.24,
    hdrMetalness: 0.42,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matYoke = makeMat('mat_projector_yoke', 'secondary_trim', {
    color: pal.yoke,
    roughness: 0.34,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_projector_metal', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_projector_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_projector_lens', 'glass_clear', {
    color: '#A8E6FF',
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLaserCore = makeMat('mat_laser_core', 'emissive_core', {
    color: laserHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: laserHex,
    emissiveIntensity: nightMode ? 1.85 : 0.26,
    dayEmissive: laserHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: laserHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLaserAlt = makeMat('mat_laser_alt', 'emissive_core', {
    color: pal.secondaryLaser,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.secondaryLaser,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.secondaryLaser,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.secondaryLaser,
    nightEmissiveIntensity: 1.65
  });
  const matStatus = makeMat('mat_status_led', 'emissive_core', {
    color: pal.status,
    roughness: 0.18,
    metalness: 0.10,
    emissive: pal.status,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: pal.status,
    dayEmissiveIntensity: 0.20,
    nightEmissive: pal.status,
    nightEmissiveIntensity: 1.35
  });
  const matSwitchRed = makeMat('mat_power_switch', 'cloth_accent', {
    color: '#D9383A',
    roughness: 0.42,
    metalness: 0.05
  });

  const matOledDecal = makeCanvasDecal('mat_dmx_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('DMX 512  CH:001', 26, 68, w - 52);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ILDA PRO · 30KPPS', 26, 114, w - 52);
    const barColors = ['#00E5FF', '#3FB950', '#FF9E2C', '#FF3B6B'];
    for (let i = 0; i < 8; i += 1) {
      const bh = 28 + ((i * 23) % 56);
      ctx2d.fillStyle = barColors[i % barColors.length];
      ctx2d.fillRect(28 + i * 56, h - 26 - bh, 38, bh);
    }
  }, {
    width: 512,
    height: 256,
    roughness: 0.20,
    metalness: 0.06,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_laser_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAB308';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#111827';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.moveTo(76, 36);
    ctx2d.lineTo(126, 124);
    ctx2d.lineTo(26, 124);
    ctx2d.closePath();
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#111827';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CLASS 3B LASER', 148, 72, w - 170);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('AVOID DIRECT EYE EXPOSURE', 148, 112, w - 170);
  }, {
    width: 512,
    height: 160,
    roughness: 0.44,
    metalness: 0.04,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_neon;
    const lHex = rHex(applied.accentColor, p.laser);
    if (matByName.mat_projector_chassis) matByName.mat_projector_chassis.color.set(p.chassis);
    if (matByName.mat_projector_yoke) matByName.mat_projector_yoke.color.set(p.yoke);
    if (matByName.mat_projector_metal) matByName.mat_projector_metal.color.set(p.trim);
    if (matByName.mat_projector_rubber) matByName.mat_projector_rubber.color.set(p.rubber);
    if (matByName.mat_laser_core) {
      matByName.mat_laser_core.color.set(lHex);
      setDayEmissive(matByName.mat_laser_core, lHex, 0.26);
      setNightEmissive(matByName.mat_laser_core, lHex, 1.85);
    }
    if (matByName.mat_laser_alt) {
      matByName.mat_laser_alt.color.set(p.secondaryLaser);
      setDayEmissive(matByName.mat_laser_alt, p.secondaryLaser, 0.22);
      setNightEmissive(matByName.mat_laser_alt, p.secondaryLaser, 1.65);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(p.status);
      setDayEmissive(matByName.mat_status_led, p.status, 0.20);
      setNightEmissive(matByName.mat_status_led, p.status, 1.35);
    }
    if (matByName.mat_dmx_oled_decal) {
      setDayEmissive(matByName.mat_dmx_oled_decal, lHex, 0.22);
      setNightEmissive(matByName.mat_dmx_oled_decal, lHex, 1.15);
    }
  });

  // ---- 1. DMX Base Plinth & Isolation Feet (animGroup) ----
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.84, L.footH + 0.008],
    [0, L.footH + 0.008]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052), 0, sz * (L.baseD * 0.5 - 0.048));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018, 2, smoothVal, 0.94));
  const baseMesh = markNamedPart(makeMesh('dmx_base_housing', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Front Recessed DMX OLED Bay + Buttons
  const oledBayW = Math.min(0.22, L.baseW * 0.56);
  const oledBayH = L.baseH * 0.62;
  const oledBayD = 0.022;
  const oledBayGeo = makeRecessedPanel(oledBayW, oledBayH, oledBayD, 0.012, 0.014, 0.004, { face: '+z' });
  const oledBay = markNamedPart(makeMesh('dmx_oled_bay', oledBayGeo, matYoke));
  oledBay.position.set(-L.baseW * 0.11, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.006);
  animGroup.add(oledBay);
  oledBayGeo.dispose();

  mountSurfaceDecal('dmx_oled_screen', oledBay, matOledDecal, [oledBayW - 0.028, oledBayH - 0.024], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014,
    surfaceOffset: 0.003,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.018, 0.014, 0.004, 1, 2.8));
  for (let bi = 0; bi < 4; bi += 1) {
    const bx = L.baseW * 0.24 + (bi % 2) * 0.030;
    const by = L.footH + L.baseH * (bi < 2 ? 0.64 : 0.38);
    const btn = makeMesh(`dmx_btn_${bi + 1}`, btnGeo, bi === 0 ? matStatus : matMetal);
    btn.position.set(bx, by, L.baseD * 0.5 + 0.005);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Side Recessed Carry Handles on Base
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.5 + 0.016);
    const hy = L.footH + L.baseH * 0.52;
    makeStrutBetween(`base_handle_bar_${tag}`, [hx, hy, -0.068], [hx, hy, 0.068], 0.009, matMetal, { embed: 0.004, parent: animGroup });
    makeStrutBetween(`base_handle_post_f_${tag}`, [sx * (L.baseW * 0.5 - 0.012), hy, 0.062], [hx, hy, 0.062], 0.008, matYoke, { embed: 0.008, parent: animGroup });
    makeStrutBetween(`base_handle_post_b_${tag}`, [sx * (L.baseW * 0.5 - 0.012), hy, -0.062], [hx, hy, -0.062], 0.008, matYoke, { embed: 0.008, parent: animGroup });
  }

  // Rear Base DMX XLR & Power I/O Panel (Back-3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.76, L.baseH * 0.64, 0.022, 0.012, 0.014, 0.004, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matYoke));
  rearBay.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.006);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const xlrGeo = makeLatheProfile([
    [0, 0],
    [L.rXlr, 0],
    [L.rXlr, 0.014],
    [L.rXlr * 0.65, 0.014],
    [L.rXlr * 0.65, 0.006],
    [0, 0.006]
  ], 12);
  for (const [xi, xOff] of [[1, -L.baseW * 0.22], [2, -L.baseW * 0.10]]) {
    const xlr = makeMesh(`dmx_xlr_port_${xi}`, xlrGeo, matMetal);
    xlr.rotation.x = -Math.PI / 2;
    xlr.position.set(xOff, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.004);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const powerSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.032, 0.018, 0.004, 1, 2.8));
  const powerSwitch = markNamedPart(makeMesh('rear_power_switch', powerSwitchGeo, matSwitchRed));
  powerSwitch.position.set(L.baseW * 0.16, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.010);
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  const iecPortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.028, 0.016, 0.004, 1, 2.8));
  const iecPort = makeMesh('rear_iec_inlet', iecPortGeo, matRubber);
  iecPort.position.set(L.baseW * 0.04, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.008);
  animGroup.add(iecPort);
  iecPortGeo.dispose();

  // Turntable Collar on Top of Base
  const collarGeo = makeLatheProfile([
    [0, -0.012],
    [L.rCollar * 1.08, -0.012],
    [L.rCollar * 1.08, L.collarH * 0.45],
    [L.rCollar * 0.92, L.collarH * 0.60],
    [L.rCollar * 0.88, L.collarH + 0.010],
    [0, L.collarH + 0.010]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('pan_turntable_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.footH + L.baseH, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // ---- 2. Pan Yoke Assembly (yoke_yaw_pivot) ----
  const yokeYawPivot = markNamedPart(mountPivotAtLocal('yoke_yaw_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-270, 270] }
  }));

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfSpan * 2 + L.yokeArmThick, L.yokeBarH, L.yokeBarD, 0.012, 2, smoothVal));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matYoke));
  yokeBar.position.set(0, L.yokeBarH * 0.5 - 0.004, 0);
  yokeYawPivot.add(yokeBar);
  yokeBarGeo.dispose();

  const armPts = [
    [-L.yokeBarD * 0.44, 0],
    [L.yokeBarD * 0.44, 0],
    [L.yokeBarD * 0.34, L.trunnionLocalY + 0.032],
    [-L.yokeBarD * 0.34, L.trunnionLocalY + 0.032]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.yokeArmThick, 0.006, {
    axis: 'x',
    cornerRadius: 0.012,
    bevelSegments: 2
  }));
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.65, 0],
    [L.rKnob * 0.65, 0.014],
    [L.rKnob, 0.018],
    [L.rKnob, 0.038],
    [L.rKnob * 0.86, 0.044],
    [0, 0.044]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matYoke));
    arm.position.set(sx * L.yokeHalfSpan, L.yokeBarH * 0.45, 0);
    yokeYawPivot.add(arm);

    const knob = makeMesh(`yoke_tension_knob_${tag}`, knobGeo, matMetal);
    knob.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    knob.position.set(sx * (L.yokeHalfSpan + L.yokeArmThick * 0.5 - 0.004), L.trunnionLocalY, 0);
    yokeYawPivot.add(knob);

    makeStrutBetween(
      `yoke_trunnion_axle_${tag}`,
      [sx * (L.yokeHalfSpan + 0.004), L.trunnionLocalY, 0],
      [sx * (L.headW * 0.5 - 0.018), L.trunnionLocalY, 0],
      0.015,
      matMetal,
      { embed: 0.008, parent: yokeYawPivot }
    );
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();

  // Optional Rear Truss C-Clamp Rigging Kit (Structure Knob)
  if (L.hasTrussClamp) {
    const clampZ = -L.yokeBarD * 0.5 - 0.038;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.030, 0.072, 0.006, 1, 2.8));
    const bracket = markNamedPart(makeMesh('truss_clamp_bracket', bracketGeo, matMetal));
    bracket.position.set(0, L.yokeBarH * 0.52, clampZ + 0.014);
    yokeYawPivot.add(bracket);
    bracketGeo.dispose();

    const clampHookPts = [
      [-0.036, -0.022],
      [0.036, -0.022],
      [0.044, 0.036],
      [0.018, 0.056],
      [-0.018, 0.056],
      [-0.044, 0.036]
    ];
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampHookPts, 0.034, 0.005, {
      axis: 'z',
      cornerRadius: 0.008,
      bevelSegments: 2
    }));
    const clampMesh = markNamedPart(makeMesh('truss_c_clamp', clampGeo, matMetal));
    clampMesh.position.set(0, L.yokeBarH * 0.55, clampZ - 0.024);
    yokeYawPivot.add(clampMesh);
    clampGeo.dispose();

    makeStrutBetween(
      'truss_clamp_t_bolt',
      [0.026, L.yokeBarH * 0.55 + 0.022, clampZ - 0.024],
      [0.068, L.yokeBarH * 0.55 + 0.022, clampZ - 0.024],
      0.007,
      matRubber,
      { embed: 0.006, parent: yokeYawPivot }
    );
  }

  // ---- 3. Tilting Laser Projector Head (head_tilt_pivot -> head_tilt_offset) ----
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', yokeYawPivot, [0, L.trunnionLocalY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 35] },
    defaultOpenRatio: tiltAngle
  }));
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.022, 2, smoothVal, 0.96));
  const headMesh = markNamedPart(makeMesh('projector_head_chassis', headGeo, matChassis));
  headTiltOffset.add(headMesh);
  headGeo.dispose();

  // Top & Side Heatsink Cooling Fins (Top-Down & 3/4 Polish)
  const finCount = 6;
  const finSpanW = L.headW * 0.78;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.020, L.headD * 0.62, 0.004, 1, 2.8));
  for (let fi = 0; fi < finCount; fi += 1) {
    const fx = -finSpanW * 0.5 + (finSpanW * fi) / (finCount - 1);
    const fin = makeMesh(`head_heatsink_fin_${fi + 1}`, finGeo, matYoke);
    fin.position.set(fx, L.headH * 0.5 + 0.004, -0.028);
    headTiltOffset.add(fin);
  }
  finGeo.dispose();

  // Top Laser Safety Hazard Stencil Decal
  mountSurfaceDecal('head_top_hazard_decal', headMesh, matHazardDecal, [L.headW * 0.54, 0.062], {
    face: '+y',
    offsetUV: [0, -0.068],
    surfaceOffset: 0.0045,
    parent: headTiltOffset
  });

  // Optional Top Roll-Cage Guard Rails when Truss Rigging Active
  if (L.hasTrussClamp) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rx = sx * (L.headW * 0.5 - 0.036);
      const ry = L.headH * 0.5 + 0.032;
      makeStrutBetween(`head_guard_rail_${tag}`, [rx, ry, -0.075], [rx, ry, 0.075], 0.008, matMetal, { embed: 0.004, parent: headTiltOffset });
      makeStrutBetween(`head_guard_post_f_${tag}`, [rx, L.headH * 0.5 - 0.010, 0.068], [rx, ry, 0.068], 0.007, matYoke, { embed: 0.008, parent: headTiltOffset });
      makeStrutBetween(`head_guard_post_b_${tag}`, [rx, L.headH * 0.5 - 0.010, -0.068], [rx, ry, -0.068], 0.007, matYoke, { embed: 0.008, parent: headTiltOffset });
    }
  }

  // Front Recessed Optical Aperture Bay + Visor Brow
  const bayW = L.headW * 0.84;
  const bayH = L.headH * 0.64;
  const bayD = 0.038;
  const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.018, 0.028, 0.006, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('optical_aperture_bay', bayGeo, matYoke));
  bayMesh.position.set(0, 0.004, L.headD * 0.5 + 0.008);
  headTiltOffset.add(bayMesh);
  bayGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.88, 0.018, 0.056, 0.006, 1, 2.8));
  const visorMesh = markNamedPart(makeMesh('optical_hood_visor', visorGeo, matChassis));
  visorMesh.position.set(0, L.headH * 0.5 - 0.012, L.headD * 0.5 + 0.022);
  headTiltOffset.add(visorMesh);
  visorGeo.dispose();

  // Corner Hex Bolts on Front Face
  const boltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.012, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`head_front_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(sx * (L.headW * 0.5 - 0.022), sy * (L.headH * 0.5 - 0.022), L.headD * 0.5 + 0.004);
      headTiltOffset.add(bolt);
    }
  }
  boltGeo.dispose();

  // ---- 4. Core Energy Pivot & Parametric Multi-Aperture Laser Emitters ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headTiltOffset, [0, 0.004, L.apertureZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 24, spinAxis: 'z' }
  }));

  const prismRingGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(L.rLens * 0.78, 0.005, 6, 8)));
  const prismRing = markNamedPart(makeMesh('galvo_scanner_ring', prismRingGeo, matMetal, false));
  corePivot.add(prismRing);
  prismRingGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, -0.018],
    [L.rLens * 1.18, -0.018],
    [L.rLens * 1.18, 0.010],
    [L.rLens * 1.04, 0.016],
    [L.rLens * 0.84, 0.016],
    [L.rLens * 0.84, 0.004],
    [0, 0.004]
  ], 16);
  const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDiode, 1)));
  const lensGeo = new THREE.SphereGeometry(L.rLens * 0.82, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);

  const emitterSpan = L.apertureCount > 1 ? bayW - L.rLens * 3.4 : 0;
  for (let ei = 0; ei < L.apertureCount; ei += 1) {
    const frac = L.apertureCount > 1 ? ei / (L.apertureCount - 1) - 0.5 : 0;
    const ex = frac * emitterSpan;
    const isCenter = ei === Math.floor(L.apertureCount * 0.5);
    const emitterMat = ei % 2 === 0 ? matLaserCore : matLaserAlt;

    const bezel = makeMesh(`laser_bezel_${ei + 1}`, bezelGeo, matMetal);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(ex, 0.004, L.apertureZ - 0.006);
    headTiltOffset.add(bezel);

    const diode = makeMesh(`laser_diode_${ei + 1}`, diodeGeo, emitterMat, false);
    diode.scale.set(1, 1, 0.55);
    if (isCenter) {
      diode.position.set(0, 0, 0.002);
      corePivot.add(diode);
    } else {
      diode.position.set(ex, 0.004, L.apertureZ + 0.002);
      headTiltOffset.add(diode);
    }

    const lens = makeMesh(`laser_lens_${ei + 1}`, lensGeo, matGlass, false);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(ex, 0.004, L.apertureZ + 0.005);
    headTiltOffset.add(lens);
  }
  bezelGeo.dispose();
  diodeGeo.dispose();
  lensGeo.dispose();

  // Rear Projector Exhaust Fan Shroud & Emission Status LED (Back-3/4 Polish)
  const fanShroudGeo = makeLatheProfile([
    [0, -0.008],
    [L.rFan, -0.008],
    [L.rFan, 0.012],
    [L.rFan * 0.84, 0.014],
    [L.rFan * 0.84, 0.004],
    [0, 0.004]
  ], 18);
  const fanShroud = markNamedPart(makeMesh('rear_cooling_fan_shroud', fanShroudGeo, matYoke));
  fanShroud.rotation.x = -Math.PI / 2;
  fanShroud.position.set(-L.headW * 0.14, 0, -L.headD * 0.5 - 0.004);
  headTiltOffset.add(fanShroud);
  fanShroudGeo.dispose();

  const fanHubGeo = makeLatheProfile([
    [0, 0],
    [L.rFan * 0.28, 0],
    [L.rFan * 0.24, 0.012],
    [0, 0.012]
  ], 12);
  const fanHub = makeMesh('rear_cooling_fan_hub', fanHubGeo, matMetal);
  fanHub.rotation.x = -Math.PI / 2;
  fanHub.position.set(-L.headW * 0.14, 0, -L.headD * 0.5 - 0.008);
  headTiltOffset.add(fanHub);
  fanHubGeo.dispose();

  const rearLedGeo = new THREE.SphereGeometry(0.011, 10, 8);
  const rearLed = makeMesh('rear_emission_led', rearLedGeo, matStatus, false);
  rearLed.position.set(L.headW * 0.26, L.headH * 0.18, -L.headD * 0.5 - 0.005);
  headTiltOffset.add(rearLed);
  rearLedGeo.dispose();

  const keyLockGeo = makeLatheProfile([
    [0, 0],
    [0.014, 0],
    [0.014, 0.016],
    [0, 0.016]
  ], 12);
  const keyLock = makeMesh('rear_safety_keyswitch', keyLockGeo, matMetal);
  keyLock.rotation.x = -Math.PI / 2;
  keyLock.position.set(L.headW * 0.26, -L.headH * 0.16, -L.headD * 0.5 - 0.004);
  headTiltOffset.add(keyLock);
  keyLockGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('vfx_emitter', corePivot, [0, 0, 0.020], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });
  addSocket('top_stack', headTiltOffset, [0, L.headH * 0.5 + 0.022, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.16, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.016], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([baseMesh, collarMesh], {
    name: 'col_projector_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headMesh, bayMesh], {
    name: 'col_projector_head',
    type: 'box',
    parentNode: headTiltOffset,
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