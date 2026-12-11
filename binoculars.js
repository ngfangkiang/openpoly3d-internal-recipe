// Asset: binoculars | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized Explorer Field Binoculars with articulated twin-barrel hinge, focus wheel, compass pod & flip-up caps.
export const meta = {
  id: 'binoculars',
  name: 'Explorer Field Binoculars',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'handheld_optic', 'hinged_barrels', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'binoculars', 'optics', 'explorer', 'prop', 'field_gear'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the central bridge for small field tags or status indicators',
    slot_1: 'Front central tripod adapter port for mounting brackets or rangefinder attachments',
    grip: 'Right optical barrel grip anchor for handheld character equipping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'brass_expedition', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'strap_and_caps',
      options: ['strap_and_caps', 'caps_only', 'stripped']
    },
    foldAmount: {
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
      label: 'Ranger Field Binoculars',
      values: { colorway: 'ranger_olive', accentColor: '', barrelLength: 0.38, accessoryKit: 'strap_and_caps', foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folded Slate',
      values: { colorway: 'tactical_slate', accentColor: '', barrelLength: 0.30, accessoryKit: 'stripped', foldAmount: 0.7, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Brass Expedition',
      values: { colorway: 'brass_expedition', accentColor: '', barrelLength: 0.48, accessoryKit: 'strap_and_caps', foldAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Recon Optics',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', barrelLength: 0.40, accessoryKit: 'caps_only', foldAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Folded Expedition',
      values: { colorway: 'brass_expedition', accentColor: '#FF9E2C', barrelLength: 0.44, accessoryKit: 'caps_only', foldAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_compass',
    'ranger_field_lantern',
    'hiking_backpack',
    'explorer_map_tube'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'brass_expedition', 'tactical_slate'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.30, 0.48, 0.38);
  const accessoryKit = pick(options.accessoryKit, ['strap_and_caps', 'caps_only', 'stripped'], 'strap_and_caps');
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, accessoryKit, foldAmount, nightMode, scale: scaleVal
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
    ranger_olive: {
      armor: '#3F6347',
      grip: '#5A3A22',
      brass: '#D4A24C',
      darkMetal: '#343B44',
      strap: '#6E4726',
      lens: '#4CC9F0',
      emissive: '#FF9E2C'
    },
    brass_expedition: {
      armor: '#6E4726',
      grip: '#4B2E19',
      brass: '#E2B455',
      darkMetal: '#3B342E',
      strap: '#8C5830',
      lens: '#56CFE1',
      emissive: '#FF9E2C'
    },
    tactical_slate: {
      armor: '#3A424D',
      grip: '#262C34',
      brass: '#9AA7B8',
      darkMetal: '#22272E',
      strap: '#444E5B',
      lens: '#38BDF8',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const accentHex = resolveHex(accentColor, pal.emissive);
  const lensHex = resolveHex(accentColor, pal.lens);

  const S = scaleVal;
  const barrelLen = barrelLength * S;
  const rObjOuter = 0.088 * S;
  const rMidBarrel = 0.070 * S;
  const rEyeOuter = 0.050 * S;
  const barrelOffsetX = 0.118 * S;
  const barrelCenterY = rObjOuter;
  const bridgeY = barrelCenterY + 0.014 * S;
  const rHinge = 0.024 * S;
  const hingeLen = barrelLen * 0.62;
  const focusZ = -barrelLen * 0.14;
  const rFocusOuter = 0.036 * S;
  const rFocusInner = 0.030 * S;
  const foldMaxRad = 0.36;
  const foldRad = foldAmount * foldMaxRad;
  const zObjFront = barrelLen * 0.50;
  const zEyeRear = -barrelLen * 0.50;
  const hasCaps = accessoryKit === 'strap_and_caps' || accessoryKit === 'caps_only';
  const hasStrap = accessoryKit === 'strap_and_caps';
  const hasCompass = accessoryKit !== 'stripped';

  const L = strictLayout({
    S,
    barrelLen,
    rObjOuter,
    rMidBarrel,
    rEyeOuter,
    barrelOffsetX,
    barrelCenterY,
    bridgeY,
    rHinge,
    hingeLen,
    focusZ,
    rFocusOuter,
    rFocusInner,
    foldMaxRad,
    foldRad,
    zObjFront,
    zEyeRear,
    hasCaps,
    hasStrap,
    hasCompass
  });

  const matArmor = makeMat('mat_bino_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_bino_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_bino_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_bino_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matStrap = makeMat('mat_bino_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLens = makeMat('mat_bino_lens', 'glass_clear', {
    color: lensHex,
    roughness: 0.09,
    metalness: 0.18,
    transparent: true,
    opacity: 0.74,
    side: THREE.FrontSide,
    depthWrite: false,
    hdrClearcoat: 1.0,
    hdrClearcoatRoughness: 0.06
  });
  const matEmissive = makeMat('mat_bino_emissive', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const aHex = rHex(applied.accentColor, p.emissive);
    const lHex = rHex(applied.accentColor, p.lens);
    if (matByName.mat_bino_armor) matByName.mat_bino_armor.color.set(p.armor);
    if (matByName.mat_bino_grip) matByName.mat_bino_grip.color.set(p.grip);
    if (matByName.mat_bino_brass) matByName.mat_bino_brass.color.set(p.brass);
    if (matByName.mat_bino_dark_metal) matByName.mat_bino_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_bino_strap) matByName.mat_bino_strap.color.set(p.strap);
    if (matByName.mat_bino_lens) matByName.mat_bino_lens.color.set(lHex);
    if (matByName.mat_bino_emissive) {
      matByName.mat_bino_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_bino_emissive, aHex, 0.16);
      setNightEmissive(matByName.mat_bino_emissive, aHex, 1.45);
    }
  });

  const radialSeg = lodSeg(20, 12);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  // ---- Central Hinge Spine & Bridge ----
  const spineGeo = makeLatheProfile([
    [0, -L.hingeLen * 0.5],
    [L.rHinge * 0.85, -L.hingeLen * 0.5],
    [L.rHinge, -L.hingeLen * 0.44],
    [L.rHinge * 1.06, -L.hingeLen * 0.28],
    [L.rHinge * 0.92, -L.hingeLen * 0.18],
    [L.rHinge * 0.92, L.hingeLen * 0.24],
    [L.rHinge * 1.12, L.hingeLen * 0.34],
    [L.rHinge * 1.12, L.hingeLen * 0.45],
    [L.rHinge * 0.88, L.hingeLen * 0.5],
    [0, L.hingeLen * 0.5]
  ], radialSeg);
  const spineMesh = markNamedPart(makeMesh('hinge_central_spine', spineGeo, matDarkMetal));
  spineMesh.rotation.x = Math.PI / 2;
  spineMesh.position.set(0, L.bridgeY, 0.01 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHinge * 1.18, 0],
    [L.rHinge * 1.24, 0.008 * S],
    [L.rHinge * 1.14, 0.022 * S],
    [L.rHinge * 0.65, 0.026 * S],
    [0, 0.026 * S]
  ], radialSeg));
  const frontCap = markNamedPart(makeMesh('hinge_tripod_cap_front', endCapGeo, matBrass));
  frontCap.rotation.x = Math.PI / 2;
  frontCap.position.set(0, L.bridgeY, 0.01 * S + L.hingeLen * 0.5 - 0.004 * S);
  animGroup.add(frontCap);

  const rearCap = markNamedPart(makeMesh('hinge_end_cap_rear', endCapGeo, matBrass));
  rearCap.rotation.x = -Math.PI / 2;
  rearCap.position.set(0, L.bridgeY, 0.01 * S - L.hingeLen * 0.5 + 0.004 * S);
  animGroup.add(rearCap);
  endCapGeo.dispose();

  const bridgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.095 * S, 0.006 * S, 2, 2.4));
  const bridgePlate = markNamedPart(makeMesh('bridge_top_plate', bridgePlateGeo, matDarkMetal));
  bridgePlate.position.set(0, L.bridgeY + L.rHinge * 0.92, 0.045 * S);
  animGroup.add(bridgePlate);
  bridgePlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_bino_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('8x42 HD', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FIELD OPTICS', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('bridge_spec_badge', bridgePlate, matSpecDecal, [0.068 * S, 0.036 * S], {
    face: '+y',
    offsetUV: [0, -0.020 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Articulated Central Focus Wheel ----
  const focusPivot = markNamedPart(mountPivotAtLocal('focus_wheel_pivot', animGroup, [0, L.bridgeY, L.focusZ], {
    role: 'focus_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const focusOffset = makeOffsetGroup(focusPivot, 'focus_wheel_offset', { rot: [0, 0, foldAmount * 1.4] });

  const focusCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(18, L.rFocusOuter, L.rFocusInner, 0.48),
    0.056 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }
  ));
  const focusWheelMesh = markNamedPart(makeMesh('focus_wheel_knurl', focusCogGeo, matGrip));
  focusOffset.add(focusWheelMesh);
  focusCogGeo.dispose();

  const focusFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.005 * S],
    [L.rFocusOuter * 1.04, -0.005 * S],
    [L.rFocusOuter * 1.06, 0],
    [L.rFocusOuter * 1.02, 0.005 * S],
    [0, 0.005 * S]
  ], radialSeg));
  for (const [fi, fz] of [[-1, -0.028 * S], [1, 0.028 * S]]) {
    const flange = makeMesh(`focus_flange_${fi > 0 ? 'f' : 'b'}`, focusFlangeGeo, matBrass);
    flange.rotation.x = Math.PI / 2;
    flange.position.set(0, 0, fz);
    focusOffset.add(flange);
  }
  focusFlangeGeo.dispose();

  const focusMarker = makeMesh('focus_index_marker', rivetGeo, matEmissive, false);
  focusMarker.position.set(0, L.rFocusOuter * 0.94, 0.028 * S);
  focusOffset.add(focusMarker);

  // ---- Optional Explorer Mini-Compass Pod ----
  if (L.hasCompass) {
    const rCompass = 0.032 * S;
    const compassBaseY = L.bridgeY + L.rHinge * 0.92 + 0.011 * S;
    const compassPodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rCompass * 1.06, 0],
      [rCompass * 1.12, 0.008 * S],
      [rCompass * 1.05, 0.020 * S],
      [rCompass * 0.94, 0.022 * S],
      [0, 0.022 * S]
    ], radialSeg));
    const compassPod = markNamedPart(makeMesh('bridge_compass_pod', compassPodGeo, matBrass));
    compassPod.position.set(0, compassBaseY - 0.004 * S, 0.068 * S);
    animGroup.add(compassPod);
    compassPodGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_bino_compass_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#1E252E';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx2d.strokeStyle = i % 2 === 0 ? '#FFF6E5' : '#8E99A8';
        ctx2d.lineWidth = i % 2 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.65, cy + Math.sin(a) * rad * 0.65);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.92, cy + Math.sin(a) * rad * 0.92);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#FF3B6B';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - rad * 0.62);
      ctx2d.lineTo(cx + 12, cy);
      ctx2d.lineTo(cx - 12, cy);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy + rad * 0.62);
      ctx2d.lineTo(cx + 10, cy);
      ctx2d.lineTo(cx - 10, cy);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('N', cx, cy - rad * 0.72, 36);
    }, {
      size: 256,
      clipCircle: true,
      roughness: 0.25,
      metalness: 0.15,
      dayEmissive: '#000000',
      dayEmissiveIntensity: 0,
      nightEmissive: accentHex,
      nightEmissiveIntensity: 0.55,
      nightUseAccent: true
    });
    mountSurfaceDecal('bridge_compass_dial', compassPod, matCompassDecal, [rCompass * 1.65, rCompass * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const compassDomeGeo = makeLatheProfile([
      [rCompass * 0.94, 0],
      [rCompass * 0.78, 0.008 * S],
      [rCompass * 0.45, 0.013 * S],
      [0, 0.015 * S]
    ], radialSeg);
    const compassDome = makeMesh('bridge_compass_glass', compassDomeGeo, matLens, false);
    compassDome.position.set(0, compassBaseY + 0.017 * S, 0.068 * S);
    animGroup.add(compassDome);
    compassDomeGeo.dispose();
  }

  // ---- Shared Barrel Geometries ----
  const barrelProfileGeo = makeLatheProfile([
    [0, L.zEyeRear + 0.045 * S],
    [L.rEyeOuter * 0.86, L.zEyeRear + 0.045 * S],
    [L.rEyeOuter * 0.96, L.zEyeRear + 0.060 * S],
    [L.rMidBarrel * 0.92, L.zEyeRear + 0.075 * S],
    [L.rMidBarrel * 1.04, L.zEyeRear + 0.105 * S],
    [L.rMidBarrel * 1.00, -0.02 * S],
    [L.rMidBarrel * 1.08, 0.02 * S],
    [L.rObjOuter * 0.94, L.zObjFront - 0.095 * S],
    [L.rObjOuter, L.zObjFront - 0.045 * S],
    [L.rObjOuter, L.zObjFront - 0.008 * S],
    [L.rObjOuter * 0.93, L.zObjFront],
    [L.rObjOuter * 0.82, L.zObjFront],
    [L.rObjOuter * 0.80, L.zObjFront - 0.028 * S],
    [0, L.zObjFront - 0.028 * S]
  ], radialSeg);

  const gripSleeveGeo = makeLatheProfile([
    [L.rMidBarrel * 1.01, -0.055 * S],
    [L.rMidBarrel * 1.08, -0.048 * S],
    [L.rMidBarrel * 1.08, 0.042 * S],
    [L.rMidBarrel * 1.01, 0.052 * S]
  ], radialSeg);

  const frontRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rObjOuter * 0.97, -0.008 * S],
    [L.rObjOuter * 1.05, -0.006 * S],
    [L.rObjOuter * 1.05, 0.006 * S],
    [L.rObjOuter * 0.97, 0.008 * S]
  ], radialSeg));

  const objLensGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rObjOuter * 0.42, 0.012 * S],
    [L.rObjOuter * 0.72, 0.006 * S],
    [L.rObjOuter * 0.81, 0],
    [0, 0]
  ], radialSeg);

  const eyeCupGeo = makeLatheProfile([
    [0, -0.046 * S],
    [L.rEyeOuter * 0.68, -0.046 * S],
    [L.rEyeOuter * 0.70, -0.056 * S],
    [L.rEyeOuter * 0.94, -0.058 * S],
    [L.rEyeOuter * 1.02, -0.048 * S],
    [L.rEyeOuter * 0.98, -0.014 * S],
    [L.rEyeOuter * 0.90, 0.004 * S],
    [0, 0.004 * S]
  ], radialSeg);

  const eyeLensGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rEyeOuter * 0.66, 0],
    [0, 0]
  ], radialSeg);

  const prismPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.135 * S, 0.014 * S, 2, 2.35, 0.94));
  const gripPanelGeo = makeRecessedPanel(0.014 * S, 0.054 * S, 0.095 * S, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: '+x' });
  const lugBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.5));
  const lugRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);

  const capShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rObjOuter * 1.04, 0],
    [L.rObjOuter * 1.08, 0.008 * S],
    [L.rObjOuter * 1.06, 0.024 * S],
    [L.rObjOuter * 0.96, 0.028 * S],
    [0, 0.028 * S]
  ], radialSeg));
  const capTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.4));

  const barrelOffsets = {};
  const strapAnchorLocal = {};

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const bx = sgn * L.barrelOffsetX;
    const by = L.barrelCenterY - L.bridgeY;

    const barrelPivot = markNamedPart(mountPivotAtLocal(`barrel_${side}_pivot`, animGroup, [0, L.bridgeY, 0], {
      role: 'barrel_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: side === 'l' ? { z: [0, 24] } : { z: [-24, 0] },
      defaultOpenRatio: foldAmount
    }));
    const barrelOffset = makeOffsetGroup(barrelPivot, `barrel_${side}_offset`, {
      rot: [0, 0, sgn * L.foldRad]
    });
    barrelOffsets[side] = barrelOffset;

    const mainBarrel = markNamedPart(makeMesh(`barrel_${side}_body`, barrelProfileGeo, matArmor));
    mainBarrel.rotation.x = Math.PI / 2;
    mainBarrel.position.set(bx, by, 0);
    barrelOffset.add(mainBarrel);

    const gripSleeve = makeMesh(`barrel_${side}_grip`, gripSleeveGeo, matGrip);
    gripSleeve.rotation.x = Math.PI / 2;
    gripSleeve.position.set(bx, by, 0.01 * S);
    barrelOffset.add(gripSleeve);

    const frontRing = makeMesh(`barrel_${side}_front_ring`, frontRingGeo, matBrass);
    frontRing.rotation.x = Math.PI / 2;
    frontRing.position.set(bx, by, L.zObjFront - 0.022 * S);
    barrelOffset.add(frontRing);

    const objLens = makeMesh(`barrel_${side}_obj_lens`, objLensGeo, matLens, false);
    objLens.rotation.x = Math.PI / 2;
    objLens.position.set(bx, by, L.zObjFront - 0.026 * S);
    barrelOffset.add(objLens);

    const eyeCup = markNamedPart(makeMesh(`barrel_${side}_eyecup`, eyeCupGeo, matGrip));
    eyeCup.rotation.x = Math.PI / 2;
    eyeCup.position.set(bx, by, L.zEyeRear + 0.050 * S);
    barrelOffset.add(eyeCup);

    const eyeLens = makeMesh(`barrel_${side}_eye_lens`, eyeLensGeo, matLens, false);
    eyeLens.rotation.x = Math.PI / 2;
    eyeLens.position.set(bx, by, L.zEyeRear + 0.006 * S);
    barrelOffset.add(eyeLens);

    const prismPod = makeMesh(`barrel_${side}_prism_housing`, prismPodGeo, matArmor);
    prismPod.position.set(bx + sgn * (L.rMidBarrel * 0.72), by + 0.008 * S, -0.02 * S);
    barrelOffset.add(prismPod);

    const panel = makeMesh(`barrel_${side}_side_panel`, gripPanelGeo, matGrip);
    panel.position.set(bx + sgn * (L.rMidBarrel * 0.72 + 0.024 * S), by + 0.008 * S, -0.02 * S);
    if (sgn < 0) panel.rotation.y = Math.PI;
    barrelOffset.add(panel);

    for (const rz of [-0.072 * S, 0.032 * S]) {
      const rv = makeMesh(`barrel_${side}_rivet_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(bx + sgn * (L.rMidBarrel * 0.72 + 0.024 * S), by + 0.044 * S, rz);
      barrelOffset.add(rv);
    }

    // Bridge Struts connecting central hinge spine to barrel (embedded cleanly at both ends)
    makeStrutBetween(`bridge_strut_${side}_front`, [0, 0, L.hingeLen * 0.34], [bx * 0.85, by, L.hingeLen * 0.34], [0.015 * S, 0.014 * S], matDarkMetal, { embed: 0.018 * S, parent: barrelOffset });
    makeStrutBetween(`bridge_strut_${side}_rear`, [0, 0, -L.hingeLen * 0.30], [bx * 0.85, by, -L.hingeLen * 0.30], [0.014 * S, 0.013 * S], matDarkMetal, { embed: 0.018 * S, parent: barrelOffset });

    // Outer Brass Strap Lug
    const lugX = bx + sgn * (L.rMidBarrel * 1.06 + 0.012 * S);
    const lugZ = -0.035 * S;
    const lugBoss = makeMesh(`strap_lug_boss_${side}`, lugBossGeo, matDarkMetal);
    lugBoss.position.set(lugX, by + 0.008 * S, lugZ);
    barrelOffset.add(lugBoss);

    const lugRing = makeMesh(`strap_lug_ring_${side}`, lugRingGeo, matBrass);
    lugRing.rotation.y = Math.PI / 2;
    lugRing.position.set(lugX + sgn * 0.012 * S, by + 0.008 * S, lugZ);
    barrelOffset.add(lugRing);

    const cosF = Math.cos(sgn * L.foldRad);
    const sinF = Math.sin(sgn * L.foldRad);
    const localLugX = lugX + sgn * 0.020 * S;
    const localLugY = by + 0.008 * S;
    strapAnchorLocal[side] = [
      localLugX * cosF - localLugY * sinF,
      L.bridgeY + localLugX * sinF + localLugY * cosF,
      lugZ
    ];

    // Asymmetric Detail: Right Barrel Diopter Ring + Front Rangefinder Sensor
    if (side === 'r') {
      const diopterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rEyeOuter * 1.08, L.rEyeOuter * 0.98, 0.50),
        0.022 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
      ));
      const diopterMesh = markNamedPart(makeMesh('barrel_r_diopter_ring', diopterGeo, matBrass));
      diopterMesh.position.set(bx, by, L.zEyeRear + 0.056 * S);
      barrelOffset.add(diopterMesh);
      diopterGeo.dispose();

      const sensorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5));
      const sensorHousing = markNamedPart(makeMesh('barrel_r_rangefinder_pod', sensorHousingGeo, matDarkMetal));
      sensorHousing.position.set(bx - 0.012 * S, by + L.rObjOuter * 0.92, L.zObjFront - 0.068 * S);
      barrelOffset.add(sensorHousing);
      sensorHousingGeo.dispose();

      const sensorLed = makeMesh('barrel_r_rangefinder_led', rivetGeo, matEmissive, false);
      sensorLed.position.set(bx - 0.012 * S, by + L.rObjOuter * 0.92, L.zObjFront - 0.044 * S);
      barrelOffset.add(sensorLed);
    }

    // Optional Flip-Up Objective Lens Caps
    if (L.hasCaps) {
      const capPivot = markNamedPart(mountPivotAtLocal(`cap_${side}_pivot`, barrelOffset, [bx, by + L.rObjOuter * 0.96, L.zObjFront - 0.006 * S], {
        role: 'lens_cap_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-125, 0] },
        defaultOpenRatio: 0.9
      }));
      const capOffset = makeOffsetGroup(capPivot, `cap_${side}_offset`, { rot: [-1.96, 0, 0] });

      const capTab = makeMesh(`cap_${side}_hinge_tab`, capTabGeo, matDarkMetal);
      capTab.position.set(0, 0.004 * S, 0.008 * S);
      capOffset.add(capTab);

      const capShell = makeMesh(`cap_${side}_shell`, capShellGeo, matGrip);
      capShell.rotation.x = Math.PI / 2;
      capShell.position.set(0, -L.rObjOuter * 0.96, 0.002 * S);
      capOffset.add(capShell);
    }
  }

  barrelProfileGeo.dispose();
  gripSleeveGeo.dispose();
  frontRingGeo.dispose();
  objLensGeo.dispose();
  eyeCupGeo.dispose();
  eyeLensGeo.dispose();
  prismPodGeo.dispose();
  gripPanelGeo.dispose();
  lugBossGeo.dispose();
  lugRingGeo.dispose();
  capShellGeo.dispose();
  capTabGeo.dispose();
  rivetGeo.dispose();

  // ---- Optional Sculpted Explorer Neck Strap ----
  if (L.hasStrap) {
    const pL = strapAnchorLocal.l;
    const pR = strapAnchorLocal.r;
    const strapYFloor = 0.014 * S;
    const zBack = L.zEyeRear - 0.145 * S;
    const strapPts = [
      pL,
      [pL[0] + 0.042 * S, Math.max(strapYFloor + 0.016 * S, pL[1] * 0.55), L.zEyeRear + 0.02 * S],
      [pL[0] + 0.028 * S, strapYFloor, L.zEyeRear - 0.075 * S],
      [0.095 * S, strapYFloor, zBack],
      [0, strapYFloor + 0.004 * S, zBack - 0.022 * S],
      [-0.095 * S, strapYFloor, zBack],
      [pR[0] - 0.028 * S, strapYFloor, L.zEyeRear - 0.075 * S],
      [pR[0] - 0.042 * S, Math.max(strapYFloor + 0.016 * S, pR[1] * 0.55), L.zEyeRear + 0.02 * S],
      pR
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 26, 8, {
      profile: 'strap',
      aspect: 0.35,
      widthHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('explorer_neck_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    for (const [bSide, pt] of [['l', strapPts[1]], ['r', strapPts[7]]]) {
      const buckle = makeMesh(`strap_buckle_${bSide}`, buckleGeo, matBrass);
      buckle.position.set(pt[0], pt[1], pt[2]);
      animGroup.add(buckle);
    }
    buckleGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.bridgeY + L.rHinge + (L.hasCompass ? 0.042 * S : 0.018 * S), 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bridgeY, 0.01 * S + L.hingeLen * 0.5 + 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('grip', barrelOffsets.r, [-L.barrelOffsetX, L.barrelCenterY - L.bridgeY, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(spineMesh, {
    name: 'col_bino_bridge',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(barrelOffsets.l, {
    name: 'col_barrel_l',
    type: 'box',
    parentNode: barrelOffsets.l,
    layer: 'prop'
  });
  addAutoCollider(barrelOffsets.r, {
    name: 'col_barrel_r',
    type: 'box',
    parentNode: barrelOffsets.r,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}