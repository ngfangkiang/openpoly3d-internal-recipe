// Asset: roadside_mirror_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: static_diorama | Stylized Convex Traffic Mirror Sign
// Zero-dependency modular recipe; compile via scripts/pack.mjs.

export const meta = {
  id: 'roadside_mirror_sign',
  name: 'Roadside Convex Mirror Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'street_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['sign', 'mirror', 'traffic', 'roadside', 'street', 'urban', 'safety', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pole finial or beacon cap mount for small bird perches or status VFX',
    slot_1: 'Mid-pole accessory clamp for small street notices, sensors, or reflectors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'civic_yellow', 'metro_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.70,
      min: 2.10,
      max: 3.40,
      step: 0.10
    },
    mirrorDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.98,
      step: 0.04
    },
    hasWarningSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarBeacon: {
      type: 'boolean',
      group: 'structure',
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
      label: 'Urban Safety Mirror Sign',
      values: {
        colorway: 'safety_orange',
        accentColor: '',
        poleHeight: 2.70,
        mirrorDiameter: 0.76,
        hasWarningSign: true,
        hasSolarBeacon: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Alleyway Compact Mirror',
      values: {
        colorway: 'civic_yellow',
        accentColor: '',
        poleHeight: 2.10,
        mirrorDiameter: 0.56,
        hasWarningSign: false,
        hasSolarBeacon: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Highway Blind-Turn Beacon',
      values: {
        colorway: 'safety_orange',
        accentColor: '',
        poleHeight: 3.40,
        mirrorDiameter: 0.98,
        hasWarningSign: true,
        hasSolarBeacon: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Patrol Warning Mirror',
      values: {
        colorway: 'metro_teal',
        accentColor: '#FF9E2C',
        poleHeight: 2.80,
        mirrorDiameter: 0.80,
        hasWarningSign: true,
        hasSolarBeacon: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Sign-Only Civic Mirror',
      values: {
        colorway: 'civic_yellow',
        accentColor: '#00E5FF',
        poleHeight: 2.50,
        mirrorDiameter: 0.72,
        hasWarningSign: true,
        hasSolarBeacon: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'street_crosswalk_sign',
    'solar_road_bollard',
    'urban_traffic_cone',
    'corner_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'civic_yellow', 'metro_teal'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.10, 3.40, 2.70);
  const mirrorDiameter = clamp(options.mirrorDiameter, 0.56, 0.98, 0.76);
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, mirrorDiameter, hasWarningSign, hasSolarBeacon, nightMode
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
    safety_orange: {
      hood: '#E85D2A',
      trim: '#F6C945',
      post: '#B8C4D0',
      iron: '#3A414A',
      concrete: '#7A828E',
      mirror: '#DCE8F4',
      beacon: '#FF9E2C',
      reflector: '#FFF2B2'
    },
    civic_yellow: {
      hood: '#E5A924',
      trim: '#2F3640',
      post: '#C2CCD6',
      iron: '#323842',
      concrete: '#828A96',
      mirror: '#DFECF6',
      beacon: '#FF8A1F',
      reflector: '#FFF6CC'
    },
    metro_teal: {
      hood: '#2B8E8C',
      trim: '#E8EEF4',
      post: '#9BA8B6',
      iron: '#2E3642',
      concrete: '#6F7884',
      mirror: '#D6EBF5',
      beacon: '#00E5FF',
      reflector: '#B8F6FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const reflectorHex = resolveHex(accentColor, pal.reflector);

  const rMirror = mirrorDiameter * 0.5;
  const rPost = 0.056;
  const rFlange = 0.145;
  const plinthW = 0.44;
  const plinthH = 0.22;
  const plinthD = 0.44;
  const flangeH = 0.055;
  const postTopY = poleHeight;
  const mirrorCenterY = poleHeight - rMirror * 0.42 - 0.14;
  const armLen = rPost + 0.19;
  const signY = Math.max(plinthH + 0.72, mirrorCenterY - rMirror - 0.34);
  const signW = Math.max(0.46, mirrorDiameter * 0.72);
  const signH = 0.26;
  const signD = 0.036;
  const rBeacon = 0.068;

  const L = strictLayout({
    poleHeight, mirrorDiameter, rMirror, rPost, rFlange,
    plinthW, plinthH, plinthD, flangeH, postTopY,
    mirrorCenterY, armLen, signY, signW, signH, signD, rBeacon,
    hasWarningSign, hasSolarBeacon
  });

  const matConcrete = makeMat('mat_mirror_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matHood = makeMat('mat_mirror_hood', 'primary_surface', {
    color: pal.hood,
    roughness: 0.42,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_mirror_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.46,
    metalness: 0.08
  });
  const matPost = makeMat('mat_mirror_post', 'metal_hardware', {
    color: pal.post,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_mirror_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matMirror = makeMat('mat_mirror_lens', 'glass_clear', {
    color: pal.mirror,
    roughness: 0.08,
    metalness: 0.58,
    hdrMetalness: 0.94,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });
  const matReflector = makeMat('mat_mirror_reflector', 'emissive_core', {
    color: reflectorHex,
    roughness: 0.20,
    metalness: 0.16,
    emissive: reflectorHex,
    emissiveIntensity: nightMode ? 0.95 : 0.06,
    dayEmissive: reflectorHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: reflectorHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_beacon_emissive', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    const rflHex = rHex(applied.accentColor, p.reflector);
    if (matByName.mat_mirror_concrete) matByName.mat_mirror_concrete.color.set(p.concrete);
    if (matByName.mat_mirror_hood) matByName.mat_mirror_hood.color.set(p.hood);
    if (matByName.mat_mirror_trim) matByName.mat_mirror_trim.color.set(p.trim);
    if (matByName.mat_mirror_post) matByName.mat_mirror_post.color.set(p.post);
    if (matByName.mat_mirror_iron) matByName.mat_mirror_iron.color.set(p.iron);
    if (matByName.mat_mirror_lens) matByName.mat_mirror_lens.color.set(p.mirror);
    if (matByName.mat_mirror_reflector) {
      matByName.mat_mirror_reflector.color.set(rflHex);
      setDayEmissive(matByName.mat_mirror_reflector, rflHex, 0.06);
      setNightEmissive(matByName.mat_mirror_reflector, rflHex, 0.95);
    }
    if (matByName.mat_beacon_emissive) {
      matByName.mat_beacon_emissive.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_emissive, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_emissive, bHex, 1.45);
    }
  });

  const postGroup = new THREE.Group();
  postGroup.name = 'post_assembly';
  animGroup.add(postGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036, 2, 2.35, 0.88));
  const plinthMesh = markNamedPart(makeMesh('concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  postGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.48],
    [L.rFlange * 0.72, L.flangeH * 0.65],
    [L.rPost + 0.022, L.flangeH],
    [L.rPost + 0.016, L.flangeH + 0.05],
    [0, L.flangeH + 0.05]
  ], lodSeg(20, 12)));
  const flangeMesh = markNamedPart(makeMesh('base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH - 0.012, 0);
  postGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.016, 0.016, 0.026, 6));
  const boltDist = L.rFlange * 0.78;
  for (const [bi, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const bolt = makeMesh(`anchor_bolt_${bi + 1}`, boltGeo, matPost);
    bolt.position.set(Math.cos(ang) * boltDist, L.plinthH + L.flangeH * 0.48, Math.sin(ang) * boltDist);
    postGroup.add(bolt);
  }
  boltGeo.dispose();

  const postBaseY = L.plinthH + L.flangeH * 0.35;
  const postH = L.postTopY - postBaseY;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost, 0],
    [L.rPost, postH],
    [0, postH]
  ], lodSeg(20, 12));
  const postMesh = markNamedPart(makeMesh('mirror_post', postGeo, matPost));
  postMesh.position.set(0, postBaseY, 0);
  postGroup.add(postMesh);
  postGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rPost + 0.009, 0.004],
    [L.rPost + 0.009, 0.092],
    [0, 0.096]
  ], lodSeg(20, 12));
  const bandBaseY = L.plinthH + 0.36;
  for (const [idx, by] of [bandBaseY, bandBaseY + 0.14, bandBaseY + 0.28].entries()) {
    const bMat = idx === 1 ? matReflector : matHood;
    const band = makeMesh(`post_hazard_band_${idx + 1}`, bandGeo, bMat);
    band.position.set(0, by, 0);
    postGroup.add(band);
  }
  bandGeo.dispose();

  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost + 0.018, 0.006],
    [L.rPost + 0.018, 0.044],
    [L.rPost + 0.008, 0.056],
    [0, 0.056]
  ], lodSeg(20, 12)));
  const topCollar = makeMesh('post_top_collar', topCollarGeo, matIron);
  topCollar.position.set(0, L.postTopY - 0.05, 0);
  postGroup.add(topCollar);
  topCollarGeo.dispose();

  if (L.hasSolarBeacon) {
    const mastH = 0.22;
    const mastGeo = makeLatheProfile([
      [0, 0],
      [0.032, 0],
      [0.032, mastH],
      [0, mastH]
    ], lodSeg(14, 10));
    const mastMesh = markNamedPart(makeMesh('beacon_mast', mastGeo, matIron));
    mastMesh.position.set(0, L.postTopY - 0.03, 0);
    postGroup.add(mastMesh);
    mastGeo.dispose();

    const beaconBaseY = L.postTopY + mastH - 0.04;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon + 0.014, 0],
      [L.rBeacon + 0.014, 0.042],
      [L.rBeacon + 0.006, 0.055],
      [0, 0.055]
    ], lodSeg(18, 12)));
    const beaconBase = markNamedPart(makeMesh('beacon_housing', beaconBaseGeo, matIron));
    beaconBase.position.set(0, beaconBaseY, 0);
    postGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, 0.058],
      [L.rBeacon * 0.72, 0.098],
      [L.rBeacon * 0.34, 0.118],
      [0, 0.122]
    ], lodSeg(18, 12));
    const beaconDome = markNamedPart(makeMesh('beacon_dome', domeGeo, matBeacon, false));
    beaconDome.position.set(0, beaconBaseY + 0.048, 0);
    postGroup.add(beaconDome);
    domeGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.52, 0],
      [L.rBeacon * 0.44, 0.018],
      [0, 0.022]
    ], lodSeg(14, 10));
    const beaconCap = makeMesh('beacon_cap', beaconCapGeo, matIron);
    beaconCap.position.set(0, beaconBaseY + 0.162, 0);
    postGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const solarArm = makeStrutBetween('solar_panel_arm', [0, L.postTopY + 0.07, -0.01], [0, L.postTopY + 0.15, -0.17], [0.018, 0.016], matIron, { embed: 0.02, parent: postGroup });
    markNamedPart(solarArm);

    const solarPanelGroup = new THREE.Group();
    solarPanelGroup.name = 'solar_panel_group';
    solarPanelGroup.position.set(0, L.postTopY + 0.175, -0.19);
    solarPanelGroup.rotation.x = 0.42;
    postGroup.add(solarPanelGroup);

    const panelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.024, 0.22, 0.006, 1, 2.5));
    const panelFrame = markNamedPart(makeMesh('solar_panel_frame', panelFrameGeo, matIron));
    solarPanelGroup.add(panelFrame);
    panelFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_pv_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182A46';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FA3D6';
      ctx2d.lineWidth = 3;
      const cols = 4;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        const x = (w / cols) * c;
        ctx2d.beginPath();
        ctx2d.moveTo(x, 8);
        ctx2d.lineTo(x, h - 8);
        ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const y = (h / rows) * r;
        ctx2d.beginPath();
        ctx2d.moveTo(8, y);
        ctx2d.lineTo(w - 8, y);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#9BC2E8';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 256, height: 256, roughness: 0.16, metalness: 0.35, transparent: false });
    mountSurfaceDecal('solar_pv_cells', panelFrame, matSolarDecal, [0.245, 0.185], {
      face: '+y',
      surfaceOffset: 0.004,
      parent: solarPanelGroup
    });
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPost + 0.014, 0],
      [L.rPost + 0.012, 0.026],
      [L.rPost * 0.72, 0.068],
      [L.rPost * 0.32, 0.094],
      [0, 0.102]
    ], lodSeg(18, 12)));
    const finialMesh = markNamedPart(makeMesh('pole_finial_cap', finialGeo, matIron));
    finialMesh.position.set(0, L.postTopY - 0.008, 0);
    postGroup.add(finialMesh);
    finialGeo.dispose();
  }

  const mirrorHeadPivot = markNamedPart(mountPivotAtLocal('mirror_head_pivot', animGroup, [0, L.mirrorCenterY, 0], {
    role: 'mirror_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-20, 20], y: [-40, 40] }
  }));

  const clampCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.068],
    [L.rPost + 0.024, -0.068],
    [L.rPost + 0.024, 0.068],
    [0, 0.068]
  ], lodSeg(18, 12)));
  const clampCollar = markNamedPart(makeMesh('mirror_pole_clamp', clampCollarGeo, matIron));
  mirrorHeadPivot.add(clampCollar);
  clampCollarGeo.dispose();

  const rearClampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.095, 0.044, 0.008, 1, 2.6));
  const rearClampLug = makeMesh('mirror_clamp_lug', rearClampLugGeo, matIron);
  rearClampLug.position.set(0, 0, -(L.rPost + 0.022));
  mirrorHeadPivot.add(rearClampLug);
  rearClampLugGeo.dispose();

  const uBoltGeo = makeFaceted(new THREE.CylinderGeometry(0.011, 0.011, 0.042, 6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const nb = makeMesh(`clamp_nut_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, uBoltGeo, matPost);
      nb.rotation.x = Math.PI * 0.5;
      nb.position.set(sx * 0.026, sy * 0.026, -(L.rPost + 0.042));
      mirrorHeadPivot.add(nb);
    }
  }
  uBoltGeo.dispose();

  const armStrut = makeStrutBetween('mirror_mount_arm', [0, 0, L.rPost * 0.5], [0, 0, L.armLen - 0.04], [0.028, 0.026], matIron, { embed: 0.025, parent: mirrorHeadPivot });
  markNamedPart(armStrut);

  const gussetStrut = makeStrutBetween('mirror_mount_gusset', [0, -0.14, L.rPost * 0.6], [0, -0.02, L.armLen - 0.06], [0.016, 0.014], matIron, { embed: 0.022, parent: mirrorHeadPivot });
  markNamedPart(gussetStrut);

  const mirrorHeadOffset = makeOffsetGroup(mirrorHeadPivot, 'mirror_head_offset', { rot: [0.10, 0, 0] }, [0, 0, L.armLen]);

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.085, 0.014, 1, 2.5));
  const yokeMesh = markNamedPart(makeMesh('mirror_swivel_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, 0, -0.055);
  mirrorHeadOffset.add(yokeMesh);
  yokeGeo.dispose();

  const rShellOuter = L.rMirror + 0.046;
  const shellGeo = makeLatheProfile([
    [0, -0.135],
    [L.rMirror * 0.42, -0.128],
    [L.rMirror * 0.78, -0.092],
    [rShellOuter, -0.032],
    [rShellOuter + 0.008, 0.008],
    [rShellOuter, 0.036],
    [L.rMirror + 0.006, 0.042],
    [L.rMirror - 0.014, 0.022],
    [L.rMirror - 0.014, -0.018],
    [0, -0.028]
  ], lodSeg(32, 18));
  const shellMesh = markNamedPart(makeMesh('mirror_housing_shell', shellGeo, matHood));
  shellMesh.rotation.x = Math.PI * 0.5;
  mirrorHeadOffset.add(shellMesh);
  shellGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, L.rMirror * 0.72, 0.036, 0.008, 1, 2.6));
  for (const [ri, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
    const rib = makeMesh(`mirror_rear_rib_${ri + 1}`, ribGeo, matHood);
    rib.position.set(Math.cos(ang) * L.rMirror * 0.42, Math.sin(ang) * L.rMirror * 0.42, -0.095);
    rib.rotation.z = ang - Math.PI * 0.5;
    mirrorHeadOffset.add(rib);
  }
  ribGeo.dispose();

  const lensPts = [[0, -0.006], [L.rMirror - 0.006, -0.006]];
  const lensSteps = 8;
  const lensBulge = 0.072 * (L.mirrorDiameter / 0.76);
  for (let i = 0; i <= lensSteps; i++) {
    const u = i / lensSteps;
    const rad = (L.rMirror - 0.006) * Math.cos(u * Math.PI * 0.5);
    const zVal = 0.014 + lensBulge * Math.sin(u * Math.PI * 0.5);
    lensPts.push([rad, zVal]);
  }
  const lensGeo = makeLatheProfile(lensPts, lodSeg(32, 18));
  const lensMesh = markNamedPart(makeMesh('mirror_convex_lens', lensGeo, matMirror));
  lensMesh.rotation.x = Math.PI * 0.5;
  mirrorHeadOffset.add(lensMesh);
  lensGeo.dispose();

  const rimRingGeo = new THREE.TorusGeometry(L.rMirror + 0.024, 0.011, 8, lodSeg(32, 18));
  const rimRing = markNamedPart(makeMesh('mirror_reflector_rim', rimRingGeo, matReflector));
  rimRing.position.set(0, 0, 0.038);
  mirrorHeadOffset.add(rimRing);
  rimRingGeo.dispose();

  const visorPts = [];
  const visorStations = [];
  const visorSegs = 14;
  const rVisor = rShellOuter + 0.006;
  const visorStart = -0.10;
  const visorEnd = Math.PI + 0.10;
  for (let i = 0; i <= visorSegs; i++) {
    const t = i / visorSegs;
    const ang = visorStart + (visorEnd - visorStart) * t;
    const overhang = 0.055 + 0.095 * Math.sin(t * Math.PI);
    visorPts.push([Math.cos(ang) * rVisor, Math.sin(ang) * rVisor, 0.018 + overhang * 0.42]);
    visorStations.push({
      t,
      profile: 'rect',
      scaleX: overhang,
      scaleY: 0.022
    });
  }
  const visorGeo = makeLoftSurface(visorPts, visorStations, {
    tubularSeg: lodSeg(22, 14),
    radialSeg: 8,
    normalHint: [0, 0, 1],
    smoothStep: true
  });
  const visorMesh = markNamedPart(makeMesh('mirror_sun_visor', visorGeo, matHood));
  mirrorHeadOffset.add(visorMesh);
  visorGeo.dispose();

  if (L.hasWarningSign) {
    const signGroup = new THREE.Group();
    signGroup.name = 'warning_sign_group';
    signGroup.position.set(0, L.signY, 0);
    animGroup.add(signGroup);

    const sClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024],
      [L.rPost + 0.018, -0.024],
      [L.rPost + 0.018, 0.024],
      [0, 0.024]
    ], lodSeg(16, 10)));
    for (const [ci, cy] of [-0.075, 0.075].entries()) {
      const sc = makeMesh(`sign_pole_clamp_${ci + 1}`, sClampGeo, matIron);
      sc.position.set(0, cy, 0);
      signGroup.add(sc);

      const standoff = makeStrutBetween(`sign_standoff_${ci + 1}`, [0, cy, L.rPost * 0.5], [0, cy, L.rPost + 0.036], [0.016, 0.016], matIron, { embed: 0.018, parent: signGroup });
      markNamedPart(standoff);
    }
    sClampGeo.dispose();

    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.014, 2, 2.4));
    const signPlate = markNamedPart(makeMesh('warning_sign_plate', signPlateGeo, matTrim));
    signPlate.position.set(0, 0, L.rPost + 0.044);
    signGroup.add(signPlate);
    signPlateGeo.dispose();

    const signBackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.72, 0.032, 0.018, 0.005, 1, 2.5));
    for (const [bi, by] of [-0.075, 0.075].entries()) {
      const bar = makeMesh(`sign_back_brace_${bi + 1}`, signBackBarGeo, matIron);
      bar.position.set(0, by, L.rPost + 0.022);
      signGroup.add(bar);
    }
    signBackBarGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_warning_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6C945';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E242C';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);

      ctx2d.fillStyle = '#E85D2A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.22, h * 0.5, h * 0.26, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#DCE8F4';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.22, h * 0.5, h * 0.17, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#1E242C';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SLOW', w * 0.64, h * 0.38, w * 0.54);
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('BLIND CORNER', w * 0.64, h * 0.68, w * 0.54);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

    mountSurfaceDecal('warning_sign_graphic', signPlate, matSignDecal, [L.signW * 0.90, L.signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: signGroup
    });
  }

  const topSocketY = L.hasSolarBeacon ? L.postTopY + 0.365 : L.postTopY + 0.095;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 1.15, L.rPost + 0.015], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(postGroup, {
    name: 'col_mirror_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mirrorHeadPivot, {
    name: 'col_mirror_head',
    type: 'sphere',
    parentNode: mirrorHeadPivot,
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