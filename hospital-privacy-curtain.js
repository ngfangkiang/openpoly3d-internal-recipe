// Asset: hospital_privacy_curtain | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Rolling tri-fold clinical privacy curtain screen with articulated hinged wings, pleated antibacterial drape,
// upper ventilation mesh, locking swivel casters, clip-on chart caddy, and day/night privacy status beacon.

export const meta = {
  id: 'hospital_privacy_curtain',
  name: 'Hospital Privacy Curtain',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'folding_privacy_screen', 'rolling_medical_partition', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'curtain', 'privacy', 'partition', 'screen', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front accessory rail mount on center stanchion for clip-on chart clipboards or sanitizer dispensers',
    top_stack: 'Top center stanchion cap for privacy status indicators or room call beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinic_mint',
      options: ['clinic_mint', 'ward_sky', 'warm_linen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.82,
      step: 0.04
    },
    hasMedicalCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinic Mint Tri-Fold',
      values: { colorway: 'clinic_mint', accentColor: '', panelWidth: 0.68, hasMedicalCaddy: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ward Partition',
      values: { colorway: 'ward_sky', accentColor: '', panelWidth: 0.56, hasMedicalCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Alcove Screen',
      values: { colorway: 'warm_linen', accentColor: '', panelWidth: 0.82, hasMedicalCaddy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Privacy Mode',
      values: { colorway: 'ward_sky', accentColor: '#00E5FF', panelWidth: 0.72, hasMedicalCaddy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deep U-Fold Linen Screen',
      values: { colorway: 'warm_linen', accentColor: '#FF9E2C', panelWidth: 0.76, hasMedicalCaddy: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'hospital_bedside_cabinet',
    'hospital_patient_bed',
    'medical_crash_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_mint', 'ward_sky', 'warm_linen'], 'clinic_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.56, 0.82, 0.68);
  const hasMedicalCaddy = options.hasMedicalCaddy !== undefined ? Boolean(options.hasMedicalCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasMedicalCaddy, openAmount, nightMode, scale: scaleVal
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
    clinic_mint: {
      curtain: '#8EC5B6',
      meshTop: '#DCEEE8',
      enamel: '#EFF4F7',
      steel: '#BCC8D4',
      rubber: '#343B44',
      caddy: '#4E8F85',
      glow: '#00E5FF'
    },
    ward_sky: {
      curtain: '#7CAAD6',
      meshTop: '#DCE9F5',
      enamel: '#EEF3F8',
      steel: '#B8C4D0',
      rubber: '#323942',
      caddy: '#3D6FA6',
      glow: '#00E5FF'
    },
    warm_linen: {
      curtain: '#D9C7A8',
      meshTop: '#F2EAE0',
      enamel: '#F5F2EC',
      steel: '#C4C2BA',
      rubber: '#3D3A36',
      caddy: '#9C7B56',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_mint;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const panelW = panelWidth * S;
  const frameH = 1.82 * S;
  const rTube = 0.015 * S;
  const rRod = 0.012 * S;
  const rWheel = 0.032 * S;
  const wheelW = 0.022 * S;
  const baseBarY = rWheel * 2.0 + 0.032 * S;
  const bottomRailY = 0.25 * S;
  const topRodY = frameH - 0.022 * S;
  const footHalfD = 0.195 * S;
  const hingeGap = rTube * 2.0 + 0.014 * S;
  const hingeX = panelW * 0.5 + hingeGap * 0.5;
  const curtainTopY = topRodY - 0.028 * S;
  const meshHeaderH = 0.27 * S;
  const curtainSplitY = curtainTopY - meshHeaderH;
  const curtainBotY = bottomRailY + 0.032 * S;
  const curtainDrapeH = curtainSplitY - curtainBotY;
  const curtainW = panelW - rTube * 3.4;
  const foldRad = openAmount * (Math.PI * 0.46);

  const L = strictLayout({
    S, panelW, frameH, rTube, rRod, rWheel, wheelW,
    baseBarY, bottomRailY, topRodY, footHalfD,
    hingeGap, hingeX, curtainTopY, meshHeaderH,
    curtainSplitY, curtainBotY, curtainDrapeH, curtainW, foldRad
  });

  const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;
  const matCurtain = makeMat('mat_curtain_fabric', 'cloth_accent', {
    color: pal.curtain, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMeshTop = makeMat('mat_curtain_mesh', 'cloth_accent', {
    color: pal.meshTop, roughness: 0.80, metalness: 0.0, microKind: 'woven_basket'
  });
  const matEnamel = makeMat('mat_frame_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.38, metalness: 0.08
  });
  const matSteel = makeMat('mat_frame_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_caster_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCaddy = makeMat('mat_medical_caddy', 'secondary_trim', {
    color: pal.caddy, roughness: 0.44, metalness: 0.06
  });
  const matGlow = makeMat('mat_curtain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_mint;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_curtain_fabric) matByName.mat_curtain_fabric.color.set(p.curtain);
    if (matByName.mat_curtain_mesh) matByName.mat_curtain_mesh.color.set(p.meshTop);
    if (matByName.mat_frame_enamel) matByName.mat_frame_enamel.color.set(p.enamel);
    if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.steel);
    if (matByName.mat_caster_rubber) matByName.mat_caster_rubber.color.set(p.rubber);
    if (matByName.mat_medical_caddy) matByName.mat_medical_caddy.color.set(p.caddy);
    if (matByName.mat_curtain_glow) {
      matByName.mat_curtain_glow.color.set(g);
      setDayEmissive(matByName.mat_curtain_glow, g, 0.16);
      setNightEmissive(matByName.mat_curtain_glow, g, 1.40);
    }
  });

  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.86, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.28],
    [L.rWheel, L.wheelW * 0.28],
    [L.rWheel * 0.86, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);

  const hubCapGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.45, -L.wheelW * 0.56],
    [L.rWheel * 0.45, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 10);
  hubCapGeo.rotateZ(Math.PI * 0.5);

  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.016 * S, L.rWheel * 1.15, L.rWheel * 1.45, 0.006 * S, 1, smoothVal));
  const brakePedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.6));
  const elbowGeo = new THREE.SphereGeometry(L.rTube * 1.18, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.021 * S, 0.0045 * S, 6, 10);
  const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, L.footHalfD * 2.0, 0.010 * S, 2, smoothVal));
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.038 * S, 0.052 * S, 0.010 * S, 1, smoothVal));
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hingeGap + 0.022 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, smoothVal));
  const hingePinGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.011 * S, -0.028 * S],
    [0.011 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 10);

  const meshHeaderGeo = makeSubdividedSheet(L.curtainW, L.meshHeaderH, 0.010 * S, {
    segX: 14, segY: 2, pleatAmp: 0.013 * S, pleatCount: 6, centered: true
  });
  const drapeGeo = makeSubdividedSheet(L.curtainW, L.curtainDrapeH, 0.015 * S, {
    segX: 16, segY: 4, pleatAmp: 0.019 * S, pleatCount: 6, centered: true
  });
  const seamBandGeo = makeRoundedBox(L.curtainW + 0.004 * S, 0.018 * S, 0.046 * S, 0.005 * S, 1, 2.5);

  const addCasterAssembly = (parent, prefix, cx, cz, hasBrake) => {
    const wheel = makeMesh(`${prefix}_wheel`, wheelGeo, matRubber);
    wheel.position.set(cx, L.rWheel, cz);
    const hub = makeMesh(`${prefix}_hub`, hubCapGeo, matSteel);
    hub.position.set(cx, L.rWheel, cz);
    const fork = makeMesh(`${prefix}_fork`, forkGeo, matEnamel);
    fork.position.set(cx, L.rWheel * 1.68, cz);
    parent.add(wheel, hub, fork);
    makeStrutBetween(`${prefix}_stem`, [cx, L.rWheel * 1.9, cz], [cx, L.baseBarY + 0.005 * S, cz], 0.008 * S, matSteel, { parent, embed: 0.008 * S });
    if (hasBrake) {
      const pedal = makeMesh(`${prefix}_brake`, brakePedalGeo, matCaddy);
      pedal.position.set(cx, L.rWheel * 1.48, cz + (cz >= 0 ? 0.028 * S : -0.028 * S));
      parent.add(pedal);
    }
  };

  const addFootWithCasters = (parent, prefix, fx) => {
    const bar = makeMesh(`${prefix}_foot_bar`, footBarGeo, matEnamel);
    bar.position.set(fx, L.baseBarY, 0);
    const collar = makeMesh(`${prefix}_foot_collar`, footCapGeo, matSteel);
    collar.position.set(fx, L.baseBarY + 0.012 * S, 0);
    parent.add(bar, collar);
    addCasterAssembly(parent, `${prefix}_caster_f`, fx, L.footHalfD - 0.036 * S, true);
    addCasterAssembly(parent, `${prefix}_caster_b`, fx, -L.footHalfD + 0.036 * S, false);
  };

  const buildCurtainPanel = (parent, prefix, xCenter, footMode) => {
    const xL = xCenter + L.panelW * 0.5 - L.rTube;
    const xR = xCenter - L.panelW * 0.5 + L.rTube;
    const botY = footMode === 'none' ? L.bottomRailY : L.baseBarY;

    makeStrutBetween(`${prefix}_post_l`, [xL, botY, 0], [xL, L.topRodY, 0], L.rTube, matSteel, { parent, embed: 0.012 * S });
    makeStrutBetween(`${prefix}_post_r`, [xR, botY, 0], [xR, L.topRodY, 0], L.rTube, matSteel, { parent, embed: 0.012 * S });
    makeStrutBetween(`${prefix}_top_rod`, [xR, L.topRodY, 0], [xL, L.topRodY, 0], L.rRod, matSteel, { parent, embed: 0.012 * S });
    makeStrutBetween(`${prefix}_bot_rail`, [xR, L.bottomRailY, 0], [xL, L.bottomRailY, 0], L.rTube * 0.85, matEnamel, { parent, embed: 0.012 * S });

    const elbL = makeMesh(`${prefix}_elbow_l`, elbowGeo, matEnamel);
    elbL.position.set(xL, L.topRodY, 0);
    const elbR = makeMesh(`${prefix}_elbow_r`, elbowGeo, matEnamel);
    elbR.position.set(xR, L.topRodY, 0);
    parent.add(elbL, elbR);

    if (footMode === 'both') {
      addFootWithCasters(parent, `${prefix}_l`, xL);
      addFootWithCasters(parent, `${prefix}_r`, xR);
    } else if (footMode === 'outer_l') {
      addFootWithCasters(parent, `${prefix}_outer`, xL);
    } else if (footMode === 'outer_r') {
      addFootWithCasters(parent, `${prefix}_outer`, xR);
    }

    const meshSheet = markNamedPart(makeMesh(`${prefix}_mesh_header`, meshHeaderGeo, matMeshTop));
    meshSheet.position.set(xCenter, L.curtainSplitY + L.meshHeaderH * 0.5, 0);
    const drapeSheet = markNamedPart(makeMesh(`${prefix}_curtain_drape`, drapeGeo, matCurtain));
    drapeSheet.position.set(xCenter, L.curtainBotY + L.curtainDrapeH * 0.5, 0);
    const seamBand = makeMesh(`${prefix}_seam_hem`, seamBandGeo, matEnamel);
    seamBand.position.set(xCenter, L.curtainSplitY, 0);
    parent.add(meshSheet, drapeSheet, seamBand);

    const ringCount = 5;
    for (let i = 0; i < ringCount; i++) {
      const t = (i + 0.5) / ringCount;
      const rx = xCenter + (t - 0.5) * (L.curtainW - 0.06 * S);
      const ring = makeMesh(`${prefix}_ring_${i + 1}`, ringGeo, matSteel);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx, L.topRodY - 0.008 * S, 0);
      parent.add(ring);
    }
  };

  const centerGroup = makeGroup('curtain_center_panel');
  animGroup.add(centerGroup);
  buildCurtainPanel(centerGroup, 'center', 0, 'both');

  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, smoothVal));
  const signPlate = markNamedPart(makeMesh('center_privacy_badge', signPlateGeo, matEnamel));
  signPlate.position.set(0, L.topRodY, 0.016 * S);
  centerGroup.add(signPlate);
  signPlateGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_privacy_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C7A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D9434E';
    ctx2d.fillRect(24, h * 0.5 - 14, 10, 28);
    ctx2d.fillRect(15, h * 0.5 - 5, 28, 10);
    ctx2d.fillStyle = '#253847';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRIVACY CARE', 58, h * 0.5 + 1, w - 74);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('center_privacy_badge_decal', signPlate, matSignDecal, [0.21 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: centerGroup
  });

  for (const sgn of [1, -1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    for (const [hIdx, hy] of [[1, 0.44 * S], [2, 1.46 * S]]) {
      const leaf = makeMesh(`hinge_leaf_${sideTag}_${hIdx}`, hingeLeafGeo, matEnamel);
      leaf.position.set(sgn * L.hingeX, hy, 0);
      const pin = makeMesh(`hinge_pin_${sideTag}_${hIdx}`, hingePinGeo, matSteel);
      pin.position.set(sgn * L.hingeX, hy, 0);
      centerGroup.add(leaf, pin);
    }
  }

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, 0], {
    role: 'curtain_wing_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -L.foldRad, 0] });
  buildCurtainPanel(doorLOff, 'wing_l', L.panelW * 0.5 + L.hingeGap * 0.5, 'outer_l');

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, 0, 0], {
    role: 'curtain_wing_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, L.foldRad, 0] });
  buildCurtainPanel(doorROff, 'wing_r', -(L.panelW * 0.5 + L.hingeGap * 0.5), 'outer_r');

  if (hasMedicalCaddy) {
    const caddyPostX = L.panelW * 0.5 - L.rTube;
    const caddyY = 1.06 * S;
    const caddyZ = 0.072 * S;
    const caddyW = 0.20 * S;
    const caddyH = 0.24 * S;
    const caddyD = 0.068 * S;

    for (const [bIdx, by] of [[1, caddyY + 0.07 * S], [2, caddyY - 0.07 * S]]) {
      makeStrutBetween(`caddy_clamp_${bIdx}`, [caddyPostX, by, 0], [caddyPostX - 0.04 * S, by, caddyZ - 0.02 * S], 0.009 * S, matSteel, { parent: centerGroup, embed: 0.010 * S });
    }
    const pocketGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.014 * S, caddyH * 0.80, 0.007 * S, { upAxis: '+y' });
    const pocket = markNamedPart(makeMesh('medical_chart_caddy', pocketGeo, matCaddy));
    pocket.position.set(caddyPostX - 0.06 * S, caddyY, caddyZ);
    centerGroup.add(pocket);
    pocketGeo.dispose();

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.23 * S, 0.012 * S, 0.005 * S, 1, 2.5));
    const board = makeMesh('patient_chart_clipboard', boardGeo, matEnamel);
    board.position.set(caddyPostX - 0.06 * S, caddyY + 0.065 * S, caddyZ + 0.002 * S);
    board.rotation.set(-0.04, 0, 0.045);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.020 * S, 0.005 * S, 1, 2.6));
    const clip = makeMesh('patient_chart_clip', clipGeo, matSteel);
    clip.position.set(caddyPostX - 0.065 * S, caddyY + 0.172 * S, caddyZ + 0.012 * S);
    clip.rotation.set(-0.04, 0, 0.045);
    centerGroup.add(board, clip);
    boardGeo.dispose();
    clipGeo.dispose();

    const matChartDecal = makeCanvasDecal('mat_patient_chart_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(14, 16, w - 28, 22);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WARD CHART', 22, 27, w - 44);
      ctx2d.strokeStyle = '#9BB0C4';
      ctx2d.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const ly = 56 + i * 24;
        ctx2d.beginPath();
        ctx2d.moveTo(18, ly);
        ctx2d.lineTo(w - 18, ly);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(20, 148);
      ctx2d.lineTo(54, 148);
      ctx2d.lineTo(68, 126);
      ctx2d.lineTo(84, 166);
      ctx2d.lineTo(98, 148);
      ctx2d.lineTo(w - 22, 148);
      ctx2d.stroke();
    }, { width: 160, height: 224, roughness: 0.50, metalness: 0.0 });
    mountSurfaceDecal('patient_chart_sheet_decal', board, matChartDecal, [0.132 * S, 0.19 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: centerGroup
    });

    const rearPostX = -(L.panelW * 0.5 - L.rTube);
    const pushBarY = 1.02 * S;
    makeStrutBetween('rear_push_arm_l', [caddyPostX, pushBarY, 0], [caddyPostX, pushBarY, -0.075 * S], 0.009 * S, matSteel, { parent: centerGroup, embed: 0.010 * S });
    makeStrutBetween('rear_push_arm_r', [rearPostX, pushBarY, 0], [rearPostX, pushBarY, -0.075 * S], 0.009 * S, matSteel, { parent: centerGroup, embed: 0.010 * S });
    makeStrutBetween('rear_push_handle', [rearPostX, pushBarY, -0.075 * S], [caddyPostX, pushBarY, -0.075 * S], 0.011 * S, matRubber, { parent: centerGroup, embed: 0.010 * S });

    const dispGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.072 * S, 0.012 * S, 2, smoothVal));
    const disp = markNamedPart(makeMesh('rear_glove_dispenser', dispGeo, matEnamel));
    disp.position.set(rearPostX + 0.095 * S, 1.24 * S, -0.056 * S);
    centerGroup.add(disp);
    dispGeo.dispose();
    makeStrutBetween('rear_disp_bracket', [rearPostX, 1.24 * S, 0], [rearPostX + 0.04 * S, 1.24 * S, -0.042 * S], 0.009 * S, matSteel, { parent: centerGroup, embed: 0.010 * S });

    const matRearDecal = makeCanvasDecal('mat_rear_dispenser_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8F2F8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#3D6FA6';
      ctx2d.fillRect(10, 12, w - 20, 26);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GLOVES / WIPES', w * 0.5, 25, w - 28);
      ctx2d.fillStyle = '#253847';
      ctx2d.fillRect(w * 0.25, h * 0.56, w * 0.5, 16);
    }, { width: 160, height: 112, roughness: 0.42, metalness: 0.02 });
    mountSurfaceDecal('rear_dispenser_label', disp, matRearDecal, [0.132 * S, 0.092 * S], {
      face: '-z', surfaceOffset: 0.004 * S, parent: centerGroup
    });

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.026 * S, 0.022 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const beaconBase = makeMesh('status_beacon_base', beaconBaseGeo, matEnamel);
    beaconBase.position.set(caddyPostX, L.topRodY + 0.008 * S, 0);
    const beaconLensGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const beaconLens = markNamedPart(makeMesh('status_beacon_lens', beaconLensGeo, matGlow, false));
    beaconLens.position.set(caddyPostX, L.topRodY + 0.036 * S, 0);
    centerGroup.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();
  }

  wheelGeo.dispose();
  hubCapGeo.dispose();
  forkGeo.dispose();
  brakePedalGeo.dispose();
  elbowGeo.dispose();
  ringGeo.dispose();
  footBarGeo.dispose();
  footCapGeo.dispose();
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();
  meshHeaderGeo.dispose();
  drapeGeo.dispose();
  seamBandGeo.dispose();

  addSocket('slot_1', centerGroup, [L.panelW * 0.5 - 0.075 * S, 1.18 * S, 0.072 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', centerGroup, [0, L.topRodY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(centerGroup, { name: 'col_curtain_center', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(doorLOff, { name: 'col_curtain_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
  addAutoCollider(doorROff, { name: 'col_curtain_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });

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