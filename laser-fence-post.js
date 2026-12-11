// Asset: laser_fence_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Security Pylon

export const meta = {
  id: 'laser_fence_post',
  name: 'Laser Fence Post',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'perimeter_barrier', 'hazard_emitter', 'customizable_colorway'],
  sceneTags: ['scifi', 'laser', 'fence', 'post', 'security', 'barrier', 'cyberpunk', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap face for chaining adjacent laser fence sections',
    snap_right: 'Right 2.0m modular snap face for chaining adjacent laser fence sections',
    top_beacon: 'Top pylon crown mount for optional warning strobes or surveillance sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'security_slate',
      options: ['security_slate', 'hazard_amber', 'arctic_facility']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.8,
      max: 2.6,
      step: 0.2
    },
    beamRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSensorPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    beamsActive: {
      type: 'boolean',
      group: 'state',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Security Slate Pylon',
      values: {
        colorway: 'security_slate',
        accentColor: '',
        postHeight: 2.2,
        beamRows: 3,
        hasSensorPod: true,
        beamsActive: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Dual-Beam Post',
      values: {
        colorway: 'arctic_facility',
        accentColor: '',
        postHeight: 1.8,
        beamRows: 2,
        hasSensorPod: false,
        beamsActive: true,
        nightMode: false
      }
    },
    grand_max: {
      label: 'High-Security 4-Beam',
      values: {
        colorway: 'hazard_amber',
        accentColor: '',
        postHeight: 2.6,
        beamRows: 4,
        hasSensorPod: true,
        beamsActive: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Red Alert Night Grid',
      values: {
        colorway: 'security_slate',
        accentColor: '#FF3B6B',
        postHeight: 2.2,
        beamRows: 4,
        hasSensorPod: true,
        beamsActive: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Standby Maintenance Post',
      values: {
        colorway: 'hazard_amber',
        accentColor: '#00E5FF',
        postHeight: 2.4,
        beamRows: 3,
        hasSensorPod: false,
        beamsActive: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'laser_security_gate',
    'perimeter_corner_pylon',
    'security_camera_turret',
    'industrial_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['security_slate', 'hazard_amber', 'arctic_facility'], 'security_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.8, 2.6, 2.2);
  const beamRows = clampInt(options.beamRows, 2, 4, 3);
  const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
  const beamsActive = options.beamsActive !== undefined ? Boolean(options.beamsActive) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, beamRows, hasSensorPod, beamsActive, nightMode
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
    security_slate: {
      armor: '#4A5564',
      trim: '#2E3540',
      concrete: '#767E8A',
      metal: '#B4C0CE',
      brass: '#D4A24C',
      laser: '#FF3B6B',
      glass: '#8FD3F4'
    },
    hazard_amber: {
      armor: '#D89B2B',
      trim: '#323842',
      concrete: '#6F757E',
      metal: '#AAB6C4',
      brass: '#E2B44F',
      laser: '#FF9E2C',
      glass: '#A4D8F0'
    },
    arctic_facility: {
      armor: '#D7E0E8',
      trim: '#465466',
      concrete: '#8A94A0',
      metal: '#BCC8D6',
      brass: '#C99E52',
      laser: '#00E5FF',
      glass: '#9FE2FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.security_slate;
  const laserHex = resolveHex(accentColor, pal.laser);

  const curbW = 2.0;
  const curbH = 0.18;
  const curbD = 0.34;
  const plinthW = 0.44;
  const plinthH = 0.24;
  const plinthD = 0.42;
  const collarH = 0.11;
  const crownH = 0.10;
  const beaconDomeH = 0.22;
  const colBaseY = curbH + plinthH - 0.014;
  const colTopY = postHeight - collarH - crownH - beaconDomeH;
  const colH = colTopY - colBaseY;
  const colW = 0.28;
  const colD = 0.28;
  const beaconY = colTopY + collarH + crownH + 0.08;
  const beamMinY = colBaseY + 0.24;
  const beamMaxY = colTopY - 0.14;
  const rBeam = 0.011;
  const rHalo = 0.025;
  const rCore = 0.056;

  const L = strictLayout({
    postHeight, beamRows, hasSensorPod, beamsActive,
    curbW, curbH, curbD,
    plinthW, plinthH, plinthD,
    collarH, crownH, beaconDomeH,
    colBaseY, colTopY, colH, colW, colD,
    beaconY, beamMinY, beamMaxY,
    rBeam, rHalo, rCore,
    smooth: roleProfile.smoothness || 2.5
  });

  const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.postHeight]
  });
  const matArmor = makeMat('mat_fence_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.44,
    metalness: 0.16,
    microTexture: true,
    microKind: 'panel_lines',
    aoYRange: [0, L.postHeight]
  });
  const matTrim = makeMat('mat_fence_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.22,
    aoYRange: [0, L.postHeight]
  });
  const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const dayCoreI = beamsActive ? 0.55 : 0.12;
  const nightCoreI = beamsActive ? 1.65 : 0.35;
  const matCore = makeMat('mat_laser_core', 'emissive_core', {
    color: laserHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: laserHex,
    emissiveIntensity: nightMode ? nightCoreI : dayCoreI,
    dayEmissive: laserHex,
    dayEmissiveIntensity: dayCoreI,
    nightEmissive: laserHex,
    nightEmissiveIntensity: nightCoreI,
    nightUseAccent: true
  });
  const matLaserHalo = makeMat('mat_laser_halo', 'emissive_core', {
    color: laserHex,
    roughness: 0.14,
    metalness: 0.02,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    emissive: laserHex,
    emissiveIntensity: nightMode ? 1.25 : 0.45,
    dayEmissive: laserHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: laserHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, {
    pulseHz: 1.4,
    pulseAmpRange: [0.85, 1.15]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.security_slate;
    const lHex = rHex(applied.accentColor, p.laser);
    const active = applied.beamsActive !== undefined ? Boolean(applied.beamsActive) : true;
    if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
    if (matByName.mat_fence_armor) matByName.mat_fence_armor.color.set(p.armor);
    if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
    if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
    if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
    if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
    if (matByName.mat_laser_core) {
      matByName.mat_laser_core.color.set(lHex);
      setDayEmissive(matByName.mat_laser_core, lHex, active ? 0.55 : 0.12);
      setNightEmissive(matByName.mat_laser_core, lHex, active ? 1.65 : 0.35);
    }
    if (matByName.mat_laser_halo) {
      matByName.mat_laser_halo.color.set(lHex);
      setDayEmissive(matByName.mat_laser_halo, lHex, 0.45);
      setNightEmissive(matByName.mat_laser_halo, lHex, 1.25);
    }
  });

  const curbGeo = makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.014, {
    segments: 1, smoothness: L.smooth, flatAxes: ['x']
  });
  const curbMesh = markNamedPart(makeMesh('fence_curb_base', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const curbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.008, 0.032, L.curbD - 0.055, 0.008, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  }));
  const curbRail = markNamedPart(makeMesh('fence_curb_rail', curbRailGeo, matTrim));
  curbRail.position.set(0, L.curbH + 0.010, 0);
  animGroup.add(curbRail);
  curbRailGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.056, L.curbD - 0.09, 0.010, 1, 2.6, 0.86));
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bumper = makeMesh(`curb_bumper_${tag}`, bumperGeo, matMetal);
    bumper.position.set(sgn * 0.64, L.curbH + 0.044, 0);
    animGroup.add(bumper);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`curb_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sgn * 0.64, L.curbH + 0.074, sz * 0.075);
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, 2, L.smooth, 0.86));
  const plinthMesh = markNamedPart(makeMesh('post_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.curbH + L.plinthH * 0.5 - 0.008, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gussetPts = [
    [-0.045, 0.0], [0.055, 0.0], [0.055, 0.028], [-0.012, 0.16], [-0.045, 0.16]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036, 0.006, {
    axis: 'z', cornerRadius: 0.006, bevelSegments: 1
  }));
  for (const [gi, ang] of [[1, Math.PI * 0.25], [2, Math.PI * 0.75], [3, -Math.PI * 0.75], [4, -Math.PI * 0.25]]) {
    const gMesh = makeMesh(`post_gusset_${gi}`, gussetGeo, matMetal);
    const gx = Math.cos(ang) * 0.165;
    const gz = Math.sin(ang) * 0.165;
    gMesh.position.set(gx, L.curbH + 0.014, gz);
    gMesh.rotation.y = -ang;
    animGroup.add(gMesh);

    const aBolt = makeMesh(`plinth_bolt_${gi}`, boltGeo, matBrass);
    aBolt.position.set(Math.cos(ang) * 0.205, L.curbH + 0.042, Math.sin(ang) * 0.205);
    animGroup.add(aBolt);
  }
  gussetGeo.dispose();
  boltGeo.dispose();

  const colGeo = makeRoundedBox(L.colW, L.colH + 0.024, L.colD, 0.038, 2, L.smooth, 0.90);
  const colMesh = markNamedPart(makeMesh('post_column', colGeo, matArmor));
  colMesh.position.set(0, L.colBaseY + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.colH * 0.86, L.colD + 0.024, 0.012, 1, 2.6, 0.92));
  const spineMesh = makeMesh('post_center_spine', spineGeo, matTrim);
  spineMesh.position.set(0, L.colBaseY + L.colH * 0.5, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const panelY = L.colBaseY + L.colH * 0.44;
  const frontPanelGeo = makeRecessedPanel(0.19, 0.42, 0.056, 0.022, 0.024, 0.008, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('post_control_bay', frontPanelGeo, matTrim));
  frontPanel.position.set(0, panelY, L.colD * 0.5 + 0.012);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_laser_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    const stripeH = 34;
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = '#1B2028';
    for (let sx = -40; sx < w + 40; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 4, stripeH);
      ctx2d.lineTo(sx - 14, stripeH);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - stripeH);
      ctx2d.lineTo(sx + 18, h - stripeH);
      ctx2d.lineTo(sx + 4, h);
      ctx2d.lineTo(sx - 14, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 58);
    ctx2d.lineTo(w * 0.5 + 48, 138);
    ctx2d.lineTo(w * 0.5 - 48, 138);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(w * 0.5 - 5, 84, 10, 28);
    ctx2d.fillRect(w * 0.5 - 5, 118, 10, 10);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LASER GRID', w * 0.5, 182, w - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEC-04 // 8.4kV', w * 0.5, 212, w - 24);
  }, {
    width: 256,
    height: 256,
    roughness: 0.30,
    metalness: 0.15,
    transparent: false,
    dayEmissive: '#223042',
    dayEmissiveIntensity: 0.15,
    nightEmissive: '#385878',
    nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('post_hazard_placard', frontPanel, matHazardDecal, [0.136, 0.35], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022,
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(0.18, 0.44, 0.052, 0.022, 0.022, 0.008, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('post_rear_heatsink', rearPanelGeo, matTrim));
  rearPanel.position.set(0, panelY, -(L.colD * 0.5 + 0.010));
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.024, 0.044, 0.005, 1, 2.6));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`post_rear_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, panelY - 0.11 + fi * 0.072, -(L.colD * 0.5 + 0.024));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.055, L.curbH - 0.01, -0.14],
    [0.055, L.curbH + 0.14, -0.21],
    [0.055, panelY - 0.24, -0.20],
    [0.055, panelY - 0.16, -0.14]
  ], 0.022, 10, 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('post_rear_conduit', conduitGeo, matMetal));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.35, L.collarH, 0.35, 0.022, 2, L.smooth, 1.06));
  const collarMesh = markNamedPart(makeMesh('post_upper_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.colTopY + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const crownPts = [
    [0.0, 0.0],
    [0.165, 0.0],
    [0.172, 0.024],
    [0.145, 0.072],
    [0.105, L.crownH],
    [0.0, L.crownH]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownPts, 16));
  const crownMesh = markNamedPart(makeMesh('post_crown_cap', crownGeo, matArmor));
  crownMesh.position.set(0, L.colTopY + L.collarH - 0.006, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matCore, false));
  coreMesh.scale.set(1.0, 1.35, 1.0);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const domePts = [
    [0.0, 0.0],
    [0.095, 0.0],
    [0.098, 0.075],
    [0.088, 0.145],
    [0.056, 0.195],
    [0.0, 0.215]
  ];
  const domeGeo = makeLatheProfile(domePts, 16);
  const domeMesh = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.colTopY + L.collarH + L.crownH - 0.012, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const domeCapGeo = makeLatheProfile([[0.0, 0.0], [0.052, 0.0], [0.044, 0.022], [0.0, 0.028]], 12);
  const domeCap = makeMesh('beacon_top_finial', domeCapGeo, matBrass);
  domeCap.position.set(0, L.postHeight - 0.028, 0);
  animGroup.add(domeCap);
  domeCapGeo.dispose();

  const cageStartY = L.colTopY + L.collarH + L.crownH - 0.015;
  const cageTopY = L.postHeight - 0.016;
  for (let ri = 0; ri < 4; ri++) {
    const ang = ri * Math.PI * 0.5 + Math.PI * 0.25;
    const ribGeo = makeTaperedTube([
      [Math.cos(ang) * 0.118, cageStartY, Math.sin(ang) * 0.118],
      [Math.cos(ang) * 0.112, cageStartY + 0.12, Math.sin(ang) * 0.112],
      [Math.cos(ang) * 0.042, cageTopY, Math.sin(ang) * 0.042]
    ], 0.011, 8, 6, { capEnds: true });
    const ribMesh = makeMesh(`beacon_cage_rib_${ri + 1}`, ribGeo, matMetal);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, 0.092, 0.116, 0.014, 1, 2.6));
  const nozzlePts = [
    [0.0, 0.0],
    [0.036, 0.0],
    [0.036, 0.026],
    [0.028, 0.052],
    [0.032, 0.068],
    [0.0, 0.068]
  ];
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzlePts, 12));
  const lensGeo = makeLatheProfile([[0.0, 0.0], [0.022, 0.0], [0.022, 0.012], [0.0, 0.014]], 10);

  for (let bi = 0; bi < L.beamRows; bi++) {
    const frac = L.beamRows > 1 ? bi / (L.beamRows - 1) : 0.5;
    const by = L.beamMinY + frac * (L.beamMaxY - L.beamMinY);
    const colFrac = (by - L.colBaseY) / L.colH;
    const halfColX = L.colW * 0.5 * (1.0 - 0.10 * colFrac);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const housing = makeMesh(`emitter_housing_${bi + 1}_${tag}`, housingGeo, matTrim);
      housing.position.set(sgn * (halfColX + 0.018), by, 0);
      animGroup.add(housing);

      const nozzle = makeMesh(`emitter_nozzle_${bi + 1}_${tag}`, nozzleGeo, matBrass);
      nozzle.position.set(sgn * (halfColX + 0.052), by, 0);
      nozzle.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(nozzle);

      const lens = makeMesh(`emitter_lens_${bi + 1}_${tag}`, lensGeo, matCore, false);
      lens.position.set(sgn * (halfColX + 0.116), by, 0);
      lens.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(lens);
    }

    if (L.beamsActive) {
      const beamCoreGeo = makeTaperedTube([[-1.0, by, 0], [1.0, by, 0]], L.rBeam, 4, 8, { capEnds: true });
      const beamCore = markNamedPart(makeMesh(`laser_beam_core_${bi + 1}`, beamCoreGeo, matCore, false));
      animGroup.add(beamCore);
      beamCoreGeo.dispose();

      const beamHaloGeo = makeTaperedTube([[-0.996, by, 0], [0.996, by, 0]], L.rHalo, 4, 8, { capEnds: true });
      const beamHalo = makeMesh(`laser_beam_halo_${bi + 1}`, beamHaloGeo, matLaserHalo, false);
      animGroup.add(beamHalo);
      beamHaloGeo.dispose();
    }
  }
  housingGeo.dispose();
  nozzleGeo.dispose();
  lensGeo.dispose();

  if (L.hasSensorPod) {
    const podAnchorY = L.colTopY + L.collarH * 0.5;
    makeStrutBetween('sensor_arm_strut', [0.14, podAnchorY, 0.06], [0.32, podAnchorY + 0.09, 0.14], 0.018, matMetal, {
      embed: 0.018,
      parent: animGroup
    });

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.095, 0.15, 0.018, 2, 2.5));
    const podMesh = markNamedPart(makeMesh('sensor_pod_body', podGeo, matArmor));
    podMesh.position.set(0.34, podAnchorY + 0.10, 0.15);
    podMesh.rotation.set(0.14, 0.22, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    const camLensGeo = makeLatheProfile([[0.0, 0.0], [0.030, 0.0], [0.030, 0.022], [0.022, 0.028], [0.0, 0.028]], 12);
    const camLens = makeMesh('sensor_pod_lens', camLensGeo, matGlass, false);
    camLens.position.set(0.355, podAnchorY + 0.09, 0.22);
    camLens.rotation.set(Math.PI * 0.5 + 0.14, 0, -0.22);
    animGroup.add(camLens);
    camLensGeo.dispose();

    const antGeo = makeTaperedTube([
      [0.34, podAnchorY + 0.13, 0.12],
      [0.36, podAnchorY + 0.26, 0.10],
      [0.38, podAnchorY + 0.39, 0.08]
    ], [0.010, 0.007, 0.004], 8, 6, { capEnds: true });
    const antMesh = makeMesh('sensor_whip_antenna', antGeo, matTrim);
    animGroup.add(antMesh);
    antGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('top_beacon', animGroup, [0, L.postHeight, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(curbMesh, {
    name: 'col_fence_curb',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([plinthMesh, colMesh, crownMesh], {
    name: 'col_fence_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}