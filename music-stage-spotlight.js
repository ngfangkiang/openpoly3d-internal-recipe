// Asset: music_stage_spotlight | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (yoke_pan_pivot -> head_tilt_pivot -> door_l/r + barndoor_top/bot + lever_pivot)
// Features: Tripod or Floor DMX plinth, stepped Fresnel barrel, heatsink fins, 4-leaf barn doors, 512px DMX OLED

export const meta = {
  id: 'music_stage_spotlight',
  name: 'Music Stage Spotlight',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_lighting', 'articulated_aim', 'openable_barndoors', 'customizable_colorway'],
  sceneTags: ['music_stage', 'spotlight', 'concert', 'lighting', 'fresnel', 'dmx', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_muzzle: 'Front Fresnel lens emitter origin for volumetric stage beam cones and lens flares',
    top_stack: 'Top barrel accessory shoe for truss clamp, gel holder, or wireless DMX antenna',
    pipe_port: 'Rear DMX512 and power cable connector port on the control housing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_black',
      options: ['tour_black', 'chrome_retro', 'neon_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.80,
      max: 1.50,
      step: 0.10
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTripodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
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
      label: 'Tour Black Stage Spot',
      values: { colorway: 'tour_black', accentColor: '', standHeight: 1.15, hasBarnDoors: true, hasTripodStand: true, openAmount: 0.4, nightMode: false }
    },
    compact_min: {
      label: 'Compact Floor Wash',
      values: { colorway: 'tour_black', accentColor: '', standHeight: 0.80, hasBarnDoors: false, hasTripodStand: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Chrome Follow-Spot',
      values: { colorway: 'chrome_retro', accentColor: '', standHeight: 1.50, hasBarnDoors: true, hasTripodStand: true, openAmount: 0.9, nightMode: false }
    },
    night_or_state: {
      label: 'Live Neon Concert Beam',
      values: { colorway: 'neon_festival', accentColor: '#00E5FF', standHeight: 1.20, hasBarnDoors: true, hasTripodStand: true, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Floor Theater Fresnel',
      values: { colorway: 'chrome_retro', accentColor: '#FF9E2C', standHeight: 0.95, hasBarnDoors: true, hasTripodStand: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_truss_arch',
    'concert_speaker_stack',
    'stage_mixing_console',
    'wireless_stage_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_black', 'chrome_retro', 'neon_festival'], 'tour_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.80, 1.50, 1.15);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const hasTripodStand = options.hasTripodStand !== undefined ? Boolean(options.hasTripodStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasBarnDoors, hasTripodStand, openAmount, nightMode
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
    tour_black:    { body: '#2B3038', trim: '#C93B4B', metal: '#B8C4D0', rubber: '#1F2329', beam: '#FF9E2C', screen: '#00E5FF' },
    chrome_retro:  { body: '#8D99A8', trim: '#D4A24C', metal: '#DCE4EC', rubber: '#2C313A', beam: '#FFE08A', screen: '#FF9E2C' },
    neon_festival: { body: '#27243A', trim: '#FF3B6B', metal: '#A9B6C8', rubber: '#1B1926', beam: '#00E5FF', screen: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_black;
  const beamHex = resolveHex(accentColor, pal.beam);
  const screenHex = resolveHex(accentColor, pal.screen);

  const dmxBoxW = hasTripodStand ? 0.24 : 0.36;
  const dmxBoxH = hasTripodStand ? 0.13 : 0.15;
  const dmxBoxD = hasTripodStand ? 0.22 : 0.32;
  const footH = 0.028;
  const tripodR = 0.36 + (standHeight - 0.80) * 0.14;
  const hubY = Math.min(0.46, standHeight * 0.42);
  const braceY = hubY * 0.44;
  const dmxBoxBottomY = hasTripodStand ? (standHeight - 0.36) : footH;
  const dmxBoxCenterY = dmxBoxBottomY + dmxBoxH * 0.5;
  const yokeBaseY = dmxBoxBottomY + dmxBoxH;
  const yokeHalfW = 0.205;
  const trunnionY = 0.265;
  const rBarrel = 0.132;
  const rBezel = 0.152;
  const rLens = 0.118;
  const rRearCap = 0.095;
  const barrelHalfL = 0.215;
  const lensFrontZ = barrelHalfL + 0.012;
  const doorHingeZ = barrelHalfL + 0.032;
  const rDoorHinge = rBezel - 0.008;
  const previewTiltRad = 0.12 + openAmount * 0.32;
  const doorOpenRad = 0.14 + openAmount * 0.82;

  const L = strictLayout({
    standHeight, dmxBoxW, dmxBoxH, dmxBoxD, footH, tripodR, hubY, braceY,
    dmxBoxBottomY, dmxBoxCenterY, yokeBaseY, yokeHalfW, trunnionY,
    rBarrel, rBezel, rLens, rRearCap, barrelHalfL, lensFrontZ,
    doorHingeZ, rDoorHinge, previewTiltRad, doorOpenRad
  });

  const matBody = makeMat('mat_spot_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_spot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.78
  });
  const matMetal = makeMat('mat_spot_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_spot_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLens = makeMat('mat_spot_lens', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.44, depthWrite: false,
    renderOrder: 6
  });
  const matBeam = makeMat('mat_spot_beam', 'emissive_core', {
    color: beamHex, roughness: 0.12, metalness: 0.05,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.26,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.26,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matDmxScreen = makeCanvasDecal('mat_dmx_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#314459';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = screenHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('DMX-512', 26, 54, w - 52);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('CH 014', 26, 122, w - 52);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(26, 146, Math.round((w - 52) * 0.72), 18);
    ctx2d.strokeStyle = '#52657A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 146, w - 52, 18);
  }, {
    width: 256, height: 192, roughness: 0.18, metalness: 0.10,
    transparent: false,
    emissive: screenHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.18,
    nightEmissive: screenHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matVentDecal = makeCanvasDecal('mat_vent_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#1C2026';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6C7888';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#38414D';
    ctx2d.lineWidth = 7;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.80, cy + Math.sin(a) * r * 0.80);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.35, clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_black;
    const bHex = rHex(applied.accentColor, p.beam);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_spot_body) matByName.mat_spot_body.color.set(p.body);
    if (matByName.mat_spot_trim) matByName.mat_spot_trim.color.set(p.trim);
    if (matByName.mat_spot_metal) matByName.mat_spot_metal.color.set(p.metal);
    if (matByName.mat_spot_rubber) matByName.mat_spot_rubber.color.set(p.rubber);
    if (matByName.mat_spot_beam) {
      matByName.mat_spot_beam.color.set(bHex);
      setDayEmissive(matByName.mat_spot_beam, bHex, 0.26);
      setNightEmissive(matByName.mat_spot_beam, bHex, 1.85);
    }
    if (matByName.mat_dmx_screen) {
      setDayEmissive(matByName.mat_dmx_screen, sHex, 0.18);
      setNightEmissive(matByName.mat_dmx_screen, sHex, 0.95);
    }
  });

  // ---- 1. BASE / TRIPOD STAND OR FLOOR DMX PLINTH ----
  const standNodes = [];
  if (hasTripodStand) {
    const rMastLow = 0.026;
    const rMastUp = 0.019;
    const lowMastTopY = L.hubY + (L.dmxBoxBottomY - L.hubY) * 0.56;
    const lowMastGeo = makeLatheProfile([
      [0, L.braceY - 0.03], [rMastLow, L.braceY - 0.03], [rMastLow, lowMastTopY], [0, lowMastTopY]
    ], 12);
    const lowMast = markNamedPart(makeMesh('stand_mast_lower', lowMastGeo, matBody));
    animGroup.add(lowMast);
    standNodes.push(lowMast);
    lowMastGeo.dispose();

    const upMastGeo = makeLatheProfile([
      [0, lowMastTopY - 0.02], [rMastUp, lowMastTopY - 0.02], [rMastUp, L.dmxBoxBottomY + 0.025], [0, L.dmxBoxBottomY + 0.025]
    ], 12);
    const upMast = markNamedPart(makeMesh('stand_mast_upper', upMastGeo, matMetal));
    animGroup.add(upMast);
    standNodes.push(upMast);
    upMastGeo.dispose();

    const clutchGeo = makeLatheProfile([
      [0, lowMastTopY - 0.04], [0.036, lowMastTopY - 0.036], [0.038, lowMastTopY + 0.032], [0.030, lowMastTopY + 0.042], [0, lowMastTopY + 0.042]
    ], 12);
    const clutch = makeMesh('stand_height_clutch', clutchGeo, matRubber);
    animGroup.add(clutch);
    standNodes.push(clutch);
    clutchGeo.dispose();

    const clutchKnob = makeMesh('stand_clutch_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.024, 0.024, 0.007, 1, 2.6)), matTrim);
    clutchKnob.position.set(0.044, lowMastTopY, 0);
    animGroup.add(clutchKnob);

    const hubGeo = makeLatheProfile([
      [0, L.hubY - 0.045], [0.044, L.hubY - 0.04], [0.048, L.hubY + 0.035], [0.036, L.hubY + 0.05], [0, L.hubY + 0.05]
    ], 12);
    const hub = markNamedPart(makeMesh('stand_tripod_hub', hubGeo, matBody));
    animGroup.add(hub);
    standNodes.push(hub);
    hubGeo.dispose();

    const sliderGeo = makeLatheProfile([
      [0, L.braceY - 0.028], [0.038, L.braceY - 0.024], [0.038, L.braceY + 0.024], [0, L.braceY + 0.028]
    ], 12);
    const slider = makeMesh('stand_brace_collar', sliderGeo, matMetal);
    animGroup.add(slider);
    sliderGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.032, 0], [0.030, 0.018], [0.020, 0.034], [0, 0.034]
    ], 10);
    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const fx = Math.cos(ang) * L.tripodR;
      const fz = Math.sin(ang) * L.tripodR;
      const leg = makeStrutBetween(`stand_tripod_leg_${i + 1}`, [0, L.hubY, 0], [fx, 0.016, fz], 0.016, matBody, {
        parent: animGroup, embed: 0.016, radialSeg: 10
      });
      const mx = fx * 0.54, my = L.hubY * 0.46 + 0.016 * 0.54, mz = fz * 0.54;
      makeStrutBetween(`stand_tripod_brace_${i + 1}`, [0, L.braceY, 0], [mx, my, mz], 0.010, matMetal, {
        parent: animGroup, embed: 0.012, radialSeg: 8
      });
      const foot = makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      standNodes.push(leg, foot);
    }
    footGeo.dispose();
  } else {
    const padGeo = makeLatheProfile([[0, 0], [0.032, 0], [0.028, L.footH], [0, L.footH]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pad = makeMesh(`plinth_foot_${tag}`, padGeo, matRubber);
        pad.position.set(sx * (L.dmxBoxW * 0.39), 0, sz * (L.dmxBoxD * 0.39));
        animGroup.add(pad);
        standNodes.push(pad);
      }
      const hx = sx * (L.dmxBoxW * 0.5 + 0.022);
      makeStrutBetween(`plinth_handle_${sx > 0 ? 'l' : 'r'}`, [hx, L.dmxBoxCenterY, -0.065], [hx, L.dmxBoxCenterY, 0.065], 0.011, matMetal, {
        parent: animGroup, embed: 0.008, radialSeg: 8
      });
      for (const sz of [-1, 1]) {
        makeStrutBetween(`plinth_handle_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * (L.dmxBoxW * 0.48), L.dmxBoxCenterY, sz * 0.058], [hx, L.dmxBoxCenterY, sz * 0.058], 0.010, matMetal, {
          parent: animGroup, embed: 0.012, radialSeg: 8
        });
      }
    }
    padGeo.dispose();
  }

  // DMX Controller Housing (shared by both tripod & floor configurations)
  const dmxBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dmxBoxW, L.dmxBoxH, L.dmxBoxD, 0.018, 2, 2.45, 0.94));
  const dmxBox = markNamedPart(makeMesh('dmx_control_box', dmxBoxGeo, matBody));
  dmxBox.position.set(0, L.dmxBoxCenterY, 0);
  animGroup.add(dmxBox);
  standNodes.push(dmxBox);
  dmxBoxGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.dmxBoxW * 0.56, L.dmxBoxH * 0.58, 0.022, 0.010, 0.010, 0.004, { upAxis: '+z' });
  const screenBezel = makeMesh('dmx_screen_bezel', screenBezelGeo, matRubber);
  screenBezel.position.set(-L.dmxBoxW * 0.14, L.dmxBoxCenterY + 0.004, L.dmxBoxD * 0.5 + 0.004);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('dmx_oled_display', screenBezel, matDmxScreen, [L.dmxBoxW * 0.44, L.dmxBoxH * 0.38], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // DMX Status LED + Power/Dimmer Lever Pivot (guarantees hinge_mechanism contract in all presets)
  const statusLed = makeMesh('dmx_status_led', new THREE.SphereGeometry(0.010, 8, 6), matBeam, false);
  statusLed.position.set(L.dmxBoxW * 0.34, L.dmxBoxCenterY + 0.024, L.dmxBoxD * 0.5 + 0.006);
  animGroup.add(statusLed);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.dmxBoxW * 0.28, L.dmxBoxCenterY - 0.016, L.dmxBoxD * 0.5 + 0.004], {
    role: 'power_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [nightMode ? -0.45 : 0.35, 0, 0] });
  const leverCollar = makeMesh('dmx_lever_collar', makeLatheProfile([[0, 0], [0.013, 0], [0.011, 0.010], [0, 0.010]], 8), matMetal);
  leverCollar.rotation.x = Math.PI / 2;
  const leverStem = makeStrutBetween('dmx_lever_stem', [0, 0, 0], [0, 0, 0.028], 0.0045, matMetal, { parent: leverOff, embed: 0.005, radialSeg: 8 });
  const leverTip = makeMesh('dmx_lever_tip', new THREE.SphereGeometry(0.009, 8, 6), matTrim);
  leverTip.position.set(0, 0, 0.030);
  leverOff.add(leverCollar, leverTip);

  // Rear DMX I/O Bay (-Z back-3/4 detail)
  const rearBayGeo = makeRecessedPanel(L.dmxBoxW * 0.72, L.dmxBoxH * 0.56, 0.020, 0.010, 0.010, 0.004, { upAxis: '-z' });
  const rearBay = makeMesh('dmx_rear_io_bay', rearBayGeo, matRubber);
  rearBay.position.set(0, L.dmxBoxCenterY, -L.dmxBoxD * 0.5 - 0.002);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const xlrGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.014], [0.012, 0.016], [0, 0.016]], 10);
  for (const [xi, xOff] of [[1, -0.042], [2, 0.0], [3, 0.042]]) {
    const xlr = makeMesh(`dmx_rear_port_${xi}`, xlrGeo, xi === 3 ? matTrim : matMetal);
    xlr.rotation.x = -Math.PI / 2;
    xlr.position.set(xOff, L.dmxBoxCenterY, -L.dmxBoxD * 0.5 - 0.004);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  // ---- 2. PAN YOKE ASSEMBLY (yoke_pan_pivot) ----
  const yokePanPivot = markNamedPart(mountPivotAtLocal('yoke_pan_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'pan_turret',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-170, 170] }
  }));

  const panBearingGeo = makeLatheProfile([
    [0, -0.014], [0.068, -0.014], [0.072, 0.012], [0.058, 0.032], [0, 0.032]
  ], 14);
  const panBearing = markNamedPart(makeMesh('yoke_pan_bearing', panBearingGeo, matMetal));
  yokePanPivot.add(panBearing);
  panBearingGeo.dispose();

  const yokeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.052, 0.038, 0.064, 0.010, 2, 2.5));
  const yokeCross = markNamedPart(makeMesh('yoke_crossbar', yokeCrossGeo, matBody));
  yokeCross.position.set(0, 0.044, 0);
  yokePanPivot.add(yokeCross);
  yokeCrossGeo.dispose();

  const yokeArmPts = [
    [-0.028, 0], [0.028, 0], [0.024, L.trunnionY - 0.01], [0.018, L.trunnionY + 0.028],
    [-0.018, L.trunnionY + 0.028], [-0.024, L.trunnionY - 0.01]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeArmPts, 0.026, 0.005, {
    axis: 'x', cornerRadius: 0.008, bevelSegments: 1
  }));
  const wheelGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.040, 0.010], [0.038, 0.024], [0.026, 0.030], [0, 0.030]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matBody));
    arm.position.set(sgn * L.yokeHalfW, 0.036, 0);
    yokePanPivot.add(arm);

    const trunnionBoss = makeMesh(`yoke_trunnion_${tag}`, makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.068], [0, 0.068]], 10), matMetal);
    trunnionBoss.rotation.z = sgn > 0 ? Math.PI / 2 : -Math.PI / 2;
    trunnionBoss.position.set(sgn * (L.yokeHalfW + 0.004), L.trunnionY, 0);
    yokePanPivot.add(trunnionBoss);

    const knobWheel = makeMesh(`yoke_lock_wheel_${tag}`, wheelGeo, matTrim);
    knobWheel.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    knobWheel.position.set(sgn * (L.yokeHalfW + 0.016), L.trunnionY, 0);
    yokePanPivot.add(knobWheel);
  }
  yokeArmGeo.dispose();
  wheelGeo.dispose();

  // Braided power umbilical curving from yoke base up toward rear housing
  const cableGeo = makeTaperedTube(
    [
      [-0.045, 0.015, -0.045],
      [-0.125, 0.075, -0.105],
      [-0.165, 0.165, -0.115],
      [-0.135, 0.245, -0.075]
    ],
    [0.010, 0.009, 0.009, 0.009],
    14, 8
  );
  const umbilicalCable = makeMesh('yoke_power_umbilical', cableGeo, matRubber);
  yokePanPivot.add(umbilicalCable);
  cableGeo.dispose();

  // ---- 3. TILT LAMP HEAD ASSEMBLY (head_tilt_pivot -> head_tilt_offset) ----
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', yokePanPivot, [0, L.trunnionY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: openAmount
  }));
  const headTiltOff = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-L.previewTiltRad, 0, 0] });

  // Stepped theatrical Fresnel barrel (revolved around +Y, rotated +90 deg X so +Y -> +Z)
  const barrelGeo = makeLatheProfile([
    [0, -L.barrelHalfL - 0.025],
    [0.085, -L.barrelHalfL - 0.020],
    [0.118, -L.barrelHalfL + 0.012],
    [L.rBarrel, -L.barrelHalfL + 0.045],
    [L.rBarrel, L.barrelHalfL - 0.068],
    [L.rBarrel + 0.012, L.barrelHalfL - 0.056],
    [L.rBarrel + 0.012, L.barrelHalfL - 0.022],
    [L.rBezel, L.barrelHalfL - 0.012],
    [L.rBezel, L.barrelHalfL + 0.016],
    [L.rLens + 0.012, L.barrelHalfL + 0.016],
    [L.rLens, L.barrelHalfL - 0.028],
    [0.052, L.barrelHalfL - 0.072],
    [0, L.barrelHalfL - 0.072]
  ], 20);
  const barrelMesh = markNamedPart(makeMesh('spotlight_barrel', barrelGeo, matBody));
  barrelMesh.rotation.x = Math.PI / 2;
  headTiltOff.add(barrelMesh);
  barrelGeo.dispose();

  // Accent trim collar ring around barrel waist
  const collarGeo = makeLatheProfile([
    [L.rBarrel + 0.002, -0.032], [L.rBarrel + 0.014, -0.026],
    [L.rBarrel + 0.014, 0.026], [L.rBarrel + 0.002, 0.032]
  ], 20);
  const collarMesh = makeMesh('spotlight_accent_collar', collarGeo, matTrim);
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, 0, 0.042);
  headTiltOff.add(collarMesh);
  collarGeo.dispose();

  // Top & side heatsink cooling fins (rich top-down and back-3/4 silhouette)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.034, 0.24, 0.004, 1, 2.8));
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`barrel_heatsink_fin_${i + 3}`, finGeo, matMetal);
    const fx = i * 0.032;
    const fy = Math.sqrt(Math.max(0.001, L.rBarrel * L.rBarrel - fx * fx)) + 0.008;
    fin.position.set(fx, fy, -0.025);
    headTiltOff.add(fin);
  }
  finGeo.dispose();

  // Top accessory shoe & safety ring
  const topShoe = makeMesh('barrel_accessory_shoe', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.022, 0.072, 0.005, 1, 2.8)), matTrim);
  topShoe.position.set(0, L.rBarrel + 0.020, 0.055);
  headTiltOff.add(topShoe);

  // Rear exhaust cap + circular vent decal + insulated aiming grab handle (-Z)
  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRearCap * 1.9, L.rRearCap * 1.9, 0.026, 0.012, 2, 2.6));
  const rearCap = markNamedPart(makeMesh('barrel_rear_cap', rearCapGeo, matBody));
  rearCap.position.set(0, 0, -L.barrelHalfL - 0.022);
  headTiltOff.add(rearCap);
  rearCapGeo.dispose();

  mountSurfaceDecal('barrel_rear_vent_decal', rearCap, matVentDecal, [L.rRearCap * 1.56, L.rRearCap * 1.56], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: headTiltOff
  });

  const grabHandleGeo = makeTaperedTube(
    [
      [-0.078, -0.048, -L.barrelHalfL - 0.018],
      [-0.082, -0.056, -L.barrelHalfL - 0.088],
      [0.0, -0.062, -L.barrelHalfL - 0.098],
      [0.082, -0.056, -L.barrelHalfL - 0.088],
      [0.078, -0.048, -L.barrelHalfL - 0.018]
    ],
    0.011, 14, 8
  );
  const grabHandle = markNamedPart(makeMesh('barrel_rear_aim_handle', grabHandleGeo, matRubber));
  headTiltOff.add(grabHandle);
  grabHandleGeo.dispose();

  // Internal emitter core + Stepped Fresnel Glass Lens (+Z)
  const emitterCore = markNamedPart(makeMesh('spotlight_emitter_core', new THREE.SphereGeometry(0.056, 12, 10), matBeam, false));
  emitterCore.scale.set(1.0, 1.0, 0.55);
  emitterCore.position.set(0, 0, L.barrelHalfL - 0.048);
  headTiltOff.add(emitterCore);

  const lensGeo = makeLatheProfile([
    [0, 0.022], [0.038, 0.018], [0.042, 0.012], [0.072, 0.015],
    [0.076, 0.008], [0.104, 0.010], [L.rLens, 0.004], [L.rLens, -0.006], [0, -0.006]
  ], 20);
  const fresnelLens = markNamedPart(makeMesh('spotlight_fresnel_lens', lensGeo, matLens, false));
  fresnelLens.rotation.x = Math.PI / 2;
  fresnelLens.position.set(0, 0, L.barrelHalfL - 0.008);
  headTiltOff.add(fresnelLens);
  lensGeo.dispose();

  // 4 chunky gel-frame bezel latches
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.024, 0.032, 0.005, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const latch = makeMesh(`bezel_gel_latch_${i + 1}`, latchGeo, matMetal);
    latch.position.set(Math.cos(a) * (L.rBezel + 0.004), Math.sin(a) * (L.rBezel + 0.004), L.barrelHalfL + 0.004);
    latch.rotation.z = a;
    headTiltOff.add(latch);
  }
  latchGeo.dispose();

  // ---- 4. 4-LEAF ARTICULATED BARN DOORS (Structure Knob) ----
  if (hasBarnDoors) {
    const bdCollarGeo = makeLatheProfile([
      [L.rBezel - 0.016, 0], [L.rBezel + 0.008, 0],
      [L.rBezel + 0.008, 0.022], [L.rBezel - 0.016, 0.022]
    ], 20);
    const bdCollar = markNamedPart(makeMesh('barndoor_mount_ring', bdCollarGeo, matRubber));
    bdCollar.rotation.x = Math.PI / 2;
    bdCollar.position.set(0, 0, L.barrelHalfL + 0.012);
    headTiltOff.add(bdCollar);
    bdCollarGeo.dispose();

    const leafLen = 0.145;
    const sideLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0.0, -0.095], [leafLen, -0.135], [leafLen, 0.135], [0.0, 0.095]],
      0.010, 0.003, { axis: 'x', cornerRadius: 0.012, bevelSegments: 1 }
    ));
    const tbLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0.0, -0.088], [leafLen * 0.94, -0.125], [leafLen * 0.94, 0.125], [0.0, 0.088]],
      0.010, 0.003, { axis: 'x', cornerRadius: 0.012, bevelSegments: 1 }
    ));
    const knuckleGeo = makeLatheProfile([[0, -0.036], [0.009, -0.036], [0.009, 0.036], [0, 0.036]], 8);

    // Left & Right Barn Doors (standard hinge_mechanism door_l_pivot / door_r_pivot)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', headTiltOff, [L.rDoorHinge, 0, L.doorHingeZ], {
      role: 'barndoor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: [-20, 80] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, L.doorOpenRad, 0] });
    const doorLMesh = markNamedPart(makeMesh('barndoor_leaf_l', sideLeafGeo, matBody));
    const knuckleL = makeMesh('barndoor_hinge_l', knuckleGeo, matMetal);
    doorLOff.add(doorLMesh, knuckleL);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', headTiltOff, [-L.rDoorHinge, 0, L.doorHingeZ], {
      role: 'barndoor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: [-80, 20] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -L.doorOpenRad, 0] });
    const doorRMesh = markNamedPart(makeMesh('barndoor_leaf_r', sideLeafGeo, matBody));
    const knuckleR = makeMesh('barndoor_hinge_r', knuckleGeo, matMetal);
    doorROff.add(doorRMesh, knuckleR);

    // Top & Bottom Barn Doors
    const bdTopPivot = markNamedPart(mountPivotAtLocal('barndoor_top_pivot', headTiltOff, [0, L.rDoorHinge, L.doorHingeZ], {
      role: 'barndoor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-80, 20] }, defaultOpenRatio: openAmount
    }));
    const bdTopOff = makeOffsetGroup(bdTopPivot, 'barndoor_top_offset', { rot: [-L.doorOpenRad, 0, 0] });
    const bdTopMesh = makeMesh('barndoor_leaf_top', tbLeafGeo, matBody);
    bdTopMesh.rotation.z = Math.PI / 2;
    const knuckleTop = makeMesh('barndoor_hinge_top', knuckleGeo, matMetal);
    knuckleTop.rotation.z = Math.PI / 2;
    bdTopOff.add(bdTopMesh, knuckleTop);

    const bdBotPivot = markNamedPart(mountPivotAtLocal('barndoor_bot_pivot', headTiltOff, [0, -L.rDoorHinge, L.doorHingeZ], {
      role: 'barndoor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-20, 80] }, defaultOpenRatio: openAmount
    }));
    const bdBotOff = makeOffsetGroup(bdBotPivot, 'barndoor_bot_offset', { rot: [L.doorOpenRad, 0, 0] });
    const bdBotMesh = makeMesh('barndoor_leaf_bot', tbLeafGeo, matBody);
    bdBotMesh.rotation.z = Math.PI / 2;
    const knuckleBot = makeMesh('barndoor_hinge_bot', knuckleGeo, matMetal);
    knuckleBot.rotation.z = Math.PI / 2;
    bdBotOff.add(bdBotMesh, knuckleBot);

    sideLeafGeo.dispose();
    tbLeafGeo.dispose();
    knuckleGeo.dispose();
  }

  // ---- 5. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('vfx_muzzle', headTiltOff, [0, 0, L.lensFrontZ + 0.015], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', headTiltOff, [0, L.rBarrel + 0.032, 0.055], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pipe_port', animGroup, [0, L.dmxBoxCenterY, -L.dmxBoxD * 0.5 - 0.015], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(standNodes, {
    name: 'col_spotlight_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headTiltOff, {
    name: 'col_spotlight_head',
    type: 'box',
    parentNode: headTiltOff,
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