// Asset: underwater_floodlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Deep-sea stylized floodlight on weighted skid base with telescoping mast, articulated trunnion yoke, optional lens guard & battery pod.

export const meta = {
  id: 'underwater_floodlight',
  name: 'Underwater Floodlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tiltable_lamp', 'customizable_colorway'],
  sceneTags: ['underwater', 'floodlight', 'lamp', 'diving', 'marine', 'industrial', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_muzzle: 'Front center of the pressure lens for volumetric underwater beam cones or caustic VFX',
    pipe_port: 'Side deck waterproof connector port for daisy-chained submarine power umbilicals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abyssal_yellow',
      options: ['abyssal_yellow', 'deep_navy', 'salvage_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.55,
      max: 1.35,
      step: 0.05
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBatteryPod: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Abyssal Diver Floodlight',
      values: {
        colorway: 'abyssal_yellow',
        accentColor: '',
        mastHeight: 0.85,
        hasProtectiveCage: true,
        hasBatteryPod: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Seabed Beacon',
      values: {
        colorway: 'deep_navy',
        accentColor: '',
        mastHeight: 0.55,
        hasProtectiveCage: false,
        hasBatteryPod: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Salvage Rig Lamp',
      values: {
        colorway: 'salvage_orange',
        accentColor: '',
        mastHeight: 1.35,
        hasProtectiveCage: true,
        hasBatteryPod: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Deep Trench Night Beam',
      values: {
        colorway: 'deep_navy',
        accentColor: '#00E5FF',
        mastHeight: 0.95,
        hasProtectiveCage: true,
        hasBatteryPod: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low Caged Deck Spot',
      values: {
        colorway: 'salvage_orange',
        accentColor: '#FF9E2C',
        mastHeight: 0.70,
        hasProtectiveCage: true,
        hasBatteryPod: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'deep_sea_cable_reel',
    'diving_bell_lantern',
    'underwater_sonar_buoy',
    'submersible_docking_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abyssal_yellow', 'deep_navy', 'salvage_orange'], 'abyssal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.55, 1.35, 0.85);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasBatteryPod = options.hasBatteryPod !== undefined ? Boolean(options.hasBatteryPod) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasProtectiveCage, hasBatteryPod, nightMode, scale: scaleVal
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
    abyssal_yellow: {
      primary: '#E8B229',
      iron: '#363E48',
      brass: '#D4A24C',
      rubber: '#252A30',
      glow: '#FFE9A8',
      led: '#3FB950'
    },
    deep_navy: {
      primary: '#2B5B8C',
      iron: '#2E3642',
      brass: '#C9A45C',
      rubber: '#1F242B',
      glow: '#00E5FF',
      led: '#00E5FF'
    },
    salvage_orange: {
      primary: '#D9642A',
      iron: '#3B3F46',
      brass: '#E0AC48',
      rubber: '#27292D',
      glow: '#FF9E2C',
      led: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.042 * S;
  const baseW = 0.56 * S;
  const baseH = 0.11 * S;
  const baseD = 0.48 * S;
  const baseTopY = footH + baseH;
  const mastTotalH = mastHeight * S;
  const lowerMastH = mastTotalH * 0.56;
  const yokeBaseY = baseTopY + mastTotalH;
  const yokeHalfW = 0.245 * S;
  const yokeArmH = 0.24 * S;
  const rLampOuter = 0.195 * S;
  const rLens = 0.162 * S;
  const lampRearZ = -0.19 * S;
  const lampFrontZ = 0.155 * S;
  const rPod = 0.088 * S;
  const podLen = 0.26 * S;
  const podX = -baseW * 0.34;
  const podY = baseTopY + rPod + 0.018 * S;
  const podZ = -0.02 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    mastTotalH, lowerMastH, yokeBaseY, yokeHalfW, yokeArmH,
    rLampOuter, rLens, lampRearZ, lampFrontZ,
    rPod, podLen, podX, podY, podZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matPaint = makeMat('mat_floodlight_paint', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_floodlight_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_floodlight_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_floodlight_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matReflector = makeMat('mat_floodlight_reflector', 'metal_hardware', {
    color: '#D8E2EC',
    roughness: 0.14,
    metalness: 0.58,
    hdrMetalness: 0.95
  });
  const matGlass = makeMat('mat_floodlight_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.32,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matEmitter = makeMat('mat_floodlight_emitter', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_floodlight_status_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.16,
    metalness: 0.10,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_floodlight_paint) matByName.mat_floodlight_paint.color.set(p.primary);
    if (matByName.mat_floodlight_iron) matByName.mat_floodlight_iron.color.set(p.iron);
    if (matByName.mat_floodlight_brass) matByName.mat_floodlight_brass.color.set(p.brass);
    if (matByName.mat_floodlight_rubber) matByName.mat_floodlight_rubber.color.set(p.rubber);
    if (matByName.mat_floodlight_emitter) {
      matByName.mat_floodlight_emitter.color.set(gHex);
      setDayEmissive(matByName.mat_floodlight_emitter, gHex, 0.28);
      setNightEmissive(matByName.mat_floodlight_emitter, gHex, 1.75);
    }
    if (matByName.mat_floodlight_status_led) {
      matByName.mat_floodlight_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_floodlight_status_led, p.led, 0.22);
      setNightEmissive(matByName.mat_floodlight_status_led, p.led, 1.45);
    }
  });

  // 1. Weighted Marine Skid Base & Ballast Plinth
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, L.smoothness, 0.93)
  );
  const plinthMesh = markNamedPart(makeMesh('floodlight_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW * 0.86, 0.022 * S, L.baseD * 0.84, 0.008 * S, 1, 2.5)
  );
  const deckPlate = makeMesh('floodlight_deck_plate', deckPlateGeo, matPaint);
  deckPlate.position.set(0, L.baseTopY + 0.006 * S, 0);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.062 * S, 0.012 * S],
    [0.048 * S, L.footH],
    [0.036 * S, L.footH + 0.014 * S],
    [0, L.footH + 0.014 * S]
  ], 12);
  const cornerBoltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.018 * S, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.42), 0, sz * (L.baseD * 0.38));
      animGroup.add(foot);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBoltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.36), L.baseTopY + 0.022 * S, sz * (L.baseD * 0.34));
      animGroup.add(bolt);
    }

    const skidX = sx * (L.baseW * 0.52);
    const skidGeo = makeTaperedTube([
      [skidX, L.footH + 0.055 * S, -L.baseD * 0.58],
      [skidX, L.footH * 0.58, -L.baseD * 0.44],
      [skidX, L.footH * 0.58, L.baseD * 0.44],
      [skidX, L.footH + 0.055 * S, L.baseD * 0.58]
    ], 0.020 * S, 16, 10);
    const skid = makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron);
    animGroup.add(skid);
    skidGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `skid_bridge_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.baseW * 0.44), L.footH + L.baseH * 0.48, sz * L.baseD * 0.28],
        [skidX, L.footH * 0.72, sz * L.baseD * 0.28],
        0.015 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  footGeo.dispose();
  cornerBoltGeo.dispose();

  // Front Plinth Hazard & Depth Stencil Decal
  const matHazardDecal = makeCanvasDecal('mat_floodlight_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B229';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - 16, 18);
      ctx2d.lineTo(x - 16, 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 22, w - 12, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPTH 300M', w * 0.5, h * 0.56, w - 28);
    ctx2d.fillStyle = '#9BB0C4';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('IP68 MARINE LUMEN', w * 0.5, h * 0.80, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('base_front_stencil', plinthMesh, matHazardDecal, [L.baseW * 0.56, L.baseH * 0.76], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Power Port Bulkhead Fitting (+X side)
  const portFlangeGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.018 * S],
    [0.024 * S, 0.018 * S],
    [0.024 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 10);
  const portFlange = makeMesh('power_port_fitting', portFlangeGeo, matBrass);
  portFlange.rotation.z = -Math.PI * 0.5;
  portFlange.position.set(L.baseW * 0.48, L.footH + L.baseH * 0.52, -L.baseD * 0.18);
  animGroup.add(portFlange);
  portFlangeGeo.dispose();

  // 2. Telescoping Mast & Stabilizer Struts
  const lowerMastGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.026 * S],
    [0.068 * S, 0.045 * S],
    [0.046 * S, 0.055 * S],
    [0.044 * S, L.lowerMastH - 0.038 * S],
    [0.058 * S, L.lowerMastH - 0.030 * S],
    [0.058 * S, L.lowerMastH + 0.012 * S],
    [0.048 * S, L.lowerMastH + 0.022 * S],
    [0, L.lowerMastH + 0.022 * S]
  ], 16);
  const lowerMast = markNamedPart(makeMesh('floodlight_lower_mast', lowerMastGeo, matIron));
  lowerMast.position.set(0, L.baseTopY, 0);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const clampKnobGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.034 * S],
    [0.028 * S, 0.038 * S],
    [0.028 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 8);
  const clampKnob = makeMesh('mast_lock_knob', clampKnobGeo, matBrass);
  clampKnob.rotation.z = -Math.PI * 0.5;
  clampKnob.position.set(0.052 * S, L.baseTopY + L.lowerMastH - 0.008 * S, 0);
  animGroup.add(clampKnob);
  clampKnobGeo.dispose();

  const upperMastH = Math.max(0.18 * S, L.mastTotalH - L.lowerMastH + 0.04 * S);
  const upperMastGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.032 * S, upperMastH - 0.025 * S],
    [0.048 * S, upperMastH - 0.015 * S],
    [0.048 * S, upperMastH + 0.012 * S],
    [0, upperMastH + 0.012 * S]
  ], 14);
  const upperMast = markNamedPart(makeMesh('floodlight_upper_mast', upperMastGeo, matPaint));
  upperMast.position.set(0, L.baseTopY + L.lowerMastH - 0.035 * S, 0);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const braceTopY = L.baseTopY + Math.min(L.lowerMastH * 0.72, 0.34 * S);
  const braceAnchors = [
    ['rear', [0, L.baseTopY + 0.015 * S, -L.baseD * 0.36], [0, braceTopY, -0.038 * S]],
    ['fl', [L.baseW * 0.32, L.baseTopY + 0.015 * S, L.baseD * 0.24], [0.032 * S, braceTopY, 0.024 * S]],
    ['fr', [-L.baseW * 0.32, L.baseTopY + 0.015 * S, L.baseD * 0.24], [-0.032 * S, braceTopY, 0.024 * S]]
  ];
  for (const [tag, pA, pB] of braceAnchors) {
    makeStrutBetween(`mast_brace_${tag}`, pA, pB, 0.014 * S, matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 3. Articulated Trunnion Yoke (Yaw) & Tiltable Floodlight Head (Pitch)
  const yokeYawPivot = markNamedPart(mountPivotAtLocal('yoke_yaw_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'lamp_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const yokeBarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.yokeHalfW * 2 + 0.044 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.6)
  );
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matIron));
  yokeBar.position.set(0, 0.022 * S, 0);
  yokeYawPivot.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmPts = [
    [-0.032 * S, 0],
    [0.032 * S, 0],
    [0.028 * S, L.yokeArmH + 0.032 * S],
    [-0.028 * S, L.yokeArmH + 0.032 * S]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(yokeArmPts, 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 })
  );
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.024 * S],
    [0.036 * S, 0.028 * S],
    [0.038 * S, 0.048 * S],
    [0.024 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const arm = makeMesh(`yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matIron);
    arm.position.set(sx * L.yokeHalfW, 0.018 * S, 0);
    yokeYawPivot.add(arm);

    const knob = makeMesh(`yoke_trunnion_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW + 0.016 * S), L.yokeArmH, 0);
    yokeYawPivot.add(knob);
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();

  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', yokeYawPivot, [0, L.yokeArmH, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const lampTiltOffset = makeOffsetGroup(lampHeadPivot, 'lamp_tilt_offset', { rot: [-0.12, 0, 0] });

  // Lamp Pressure Housing (Lathe along +Y, rotated +90 deg around X -> faces +Z)
  const housingGeo = makeLatheProfile([
    [0, L.lampRearZ],
    [0.088 * S, L.lampRearZ],
    [0.145 * S, L.lampRearZ + 0.045 * S],
    [0.178 * S, -0.02 * S],
    [0.184 * S, 0.078 * S],
    [L.rLampOuter + 0.018 * S, 0.088 * S],
    [L.rLampOuter + 0.018 * S, 0.132 * S],
    [L.rLampOuter, 0.142 * S],
    [L.rLens + 0.008 * S, 0.142 * S],
    [L.rLens - 0.004 * S, 0.118 * S],
    [0, 0.118 * S]
  ], 24);
  const housingMesh = markNamedPart(makeMesh('floodlight_housing', housingGeo, matPaint));
  housingMesh.rotation.x = Math.PI * 0.5;
  lampTiltOffset.add(housingMesh);
  housingGeo.dispose();

  // Heavy Bolted Front Bezel Ring
  const bezelGeo = makeLatheProfile([
    [L.rLens - 0.006 * S, 0.120 * S],
    [L.rLampOuter + 0.022 * S, 0.120 * S],
    [L.rLampOuter + 0.024 * S, L.lampFrontZ],
    [L.rLens + 0.012 * S, L.lampFrontZ + 0.010 * S],
    [L.rLens - 0.006 * S, L.lampFrontZ - 0.004 * S],
    [L.rLens - 0.006 * S, 0.120 * S]
  ], 24);
  const bezelMesh = markNamedPart(makeMesh('floodlight_bezel', bezelGeo, matIron));
  bezelMesh.rotation.x = Math.PI * 0.5;
  lampTiltOffset.add(bezelMesh);
  bezelGeo.dispose();

  const bezelBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.022 * S, 6);
  const rBoltRing = L.rLampOuter + 0.002 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const b = makeMesh(`bezel_bolt_${i + 1}`, bezelBoltGeo, matBrass);
    b.rotation.x = Math.PI * 0.5;
    b.position.set(Math.cos(ang) * rBoltRing, Math.sin(ang) * rBoltRing, L.lampFrontZ + 0.004 * S);
    lampTiltOffset.add(b);
  }
  bezelBoltGeo.dispose();

  // Trunnion Bosses Bridging Housing to Yoke Arms
  const bossGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.08 * S, 10);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`housing_trunnion_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matIron);
    boss.rotation.z = Math.PI * 0.5;
    boss.position.set(sx * (L.yokeHalfW - 0.036 * S), 0, 0);
    lampTiltOffset.add(boss);
  }
  bossGeo.dispose();

  // Parabolic Chrome Reflector, Core Pivot Emitter & Convex Pressure Glass Lens
  const reflectorGeo = makeLatheProfile([
    [0, 0.028 * S],
    [0.065 * S, 0.034 * S],
    [0.122 * S, 0.068 * S],
    [L.rLens - 0.006 * S, 0.124 * S],
    [L.rLens - 0.012 * S, 0.124 * S],
    [0.115 * S, 0.072 * S],
    [0.058 * S, 0.040 * S],
    [0, 0.036 * S]
  ], 20);
  const reflectorMesh = makeMesh('floodlight_reflector', reflectorGeo, matReflector);
  reflectorMesh.rotation.x = Math.PI * 0.5;
  lampTiltOffset.add(reflectorMesh);
  reflectorGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltOffset, [0, 0, 0.072 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const emitterBulbGeo = makeSmoothBlob(0.058 * S, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.72, seed: 11
  });
  const emitterBulb = markNamedPart(makeMesh('floodlight_emitter_core', emitterBulbGeo, matEmitter, false));
  corePivot.add(emitterBulb);
  emitterBulbGeo.dispose();

  const diodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const diode = makeMesh(`emitter_diode_${i + 1}`, diodeGeo, matEmitter, false);
    diode.position.set(Math.cos(ang) * 0.076 * S, Math.sin(ang) * 0.076 * S, 0.012 * S);
    corePivot.add(diode);
  }
  diodeGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, L.lampFrontZ + 0.036 * S],
    [L.rLens * 0.52, L.lampFrontZ + 0.030 * S],
    [L.rLens * 0.88, L.lampFrontZ + 0.014 * S],
    [L.rLens, L.lampFrontZ - 0.008 * S],
    [0, L.lampFrontZ - 0.008 * S]
  ], 22);
  const lensMesh = markNamedPart(makeMesh('floodlight_lens_glass', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lampTiltOffset.add(lensMesh);
  lensGeo.dispose();

  // Top Glare Visor Hood
  const visorGeo = makeRoundedBox(L.rLampOuter * 1.48, 0.020 * S, 0.115 * S, 0.007 * S, 1, 2.4);
  const visorMesh = makeMesh('floodlight_glare_visor', visorGeo, matIron);
  visorMesh.position.set(0, L.rLampOuter + 0.018 * S, L.lampFrontZ + 0.028 * S);
  visorMesh.rotation.x = 0.14;
  lampTiltOffset.add(visorMesh);
  visorGeo.dispose();

  // Rear Heat-Sink Fins, Waterproof Control Box, Status LED & Aim Handle (back_34 polish)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.14 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 7; i++) {
    const ang = -Math.PI * 0.72 + (i / 6) * Math.PI * 1.44;
    const fin = makeMesh(`housing_heatsink_fin_${i + 1}`, finGeo, matIron);
    const rFin = 0.148 * S;
    fin.position.set(Math.sin(ang) * rFin, Math.cos(ang) * rFin, -0.075 * S);
    fin.rotation.z = -ang;
    lampTiltOffset.add(fin);
  }
  finGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.068 * S, 0.012 * S, 1, 2.5));
  const junctionBox = markNamedPart(makeMesh('rear_junction_box', junctionGeo, matIron));
  junctionBox.position.set(0, -0.015 * S, L.lampRearZ - 0.022 * S);
  lampTiltOffset.add(junctionBox);
  junctionGeo.dispose();

  const statusLed = makeMesh('rear_status_led', new THREE.SphereGeometry(0.014 * S, 8, 6), matStatusLed, false);
  statusLed.position.set(0.028 * S, 0.008 * S, L.lampRearZ - 0.056 * S);
  lampTiltOffset.add(statusLed);

  const rearHandleGeo = makeTaperedTube([
    [-0.078 * S, 0.088 * S, L.lampRearZ + 0.015 * S],
    [-0.074 * S, 0.115 * S, L.lampRearZ - 0.058 * S],
    [0.074 * S, 0.115 * S, L.lampRearZ - 0.058 * S],
    [0.078 * S, 0.088 * S, L.lampRearZ + 0.015 * S]
  ], 0.014 * S, 16, 8);
  const rearHandle = markNamedPart(makeMesh('rear_aim_handle', rearHandleGeo, matBrass));
  lampTiltOffset.add(rearHandle);
  rearHandleGeo.dispose();

  // 4. Structure Knob 1: Optional Marine Protective Lens Cage
  if (hasProtectiveCage) {
    const cageRing = markNamedPart(makeMesh(
      'lens_cage_ring',
      new THREE.TorusGeometry(L.rLens * 0.94, 0.011 * S, 8, 20),
      matBrass
    ));
    cageRing.position.set(0, 0, L.lampFrontZ + 0.044 * S);
    lampTiltOffset.add(cageRing);

    const rGuard = L.rLampOuter + 0.006 * S;
    const zBase = L.lampFrontZ - 0.006 * S;
    const zApex = L.lampFrontZ + 0.068 * S;
    const guardArcH = makeTaperedTube([
      [-rGuard, 0, zBase],
      [-L.rLens * 0.65, 0, zApex - 0.008 * S],
      [0, 0, zApex],
      [L.rLens * 0.65, 0, zApex - 0.008 * S],
      [rGuard, 0, zBase]
    ], 0.011 * S, 16, 8);
    lampTiltOffset.add(makeMesh('lens_cage_bar_h', guardArcH, matBrass));
    guardArcH.dispose();

    const guardArcV = makeTaperedTube([
      [0, -rGuard, zBase],
      [0, -L.rLens * 0.65, zApex - 0.008 * S],
      [0, 0, zApex + 0.006 * S],
      [0, L.rLens * 0.65, zApex - 0.008 * S],
      [0, rGuard, zBase]
    ], 0.011 * S, 16, 8);
    lampTiltOffset.add(makeMesh('lens_cage_bar_v', guardArcV, matBrass));
    guardArcV.dispose();
  }

  // 5. Structure Knob 2: Optional Asymmetric Battery Canister, Pressure Gauge & Umbilical Cable
  if (hasBatteryPod) {
    const podGeo = makeLatheProfile([
      [0, -L.podLen * 0.5],
      [L.rPod * 0.86, -L.podLen * 0.5],
      [L.rPod, -L.podLen * 0.42],
      [L.rPod, L.podLen * 0.42],
      [L.rPod * 0.86, L.podLen * 0.5],
      [0, L.podLen * 0.5]
    ], 18);
    const podMesh = markNamedPart(makeMesh('battery_canister', podGeo, matPaint));
    podMesh.rotation.x = Math.PI * 0.5;
    podMesh.position.set(L.podX, L.podY, L.podZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPod * 2.22, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5));
    for (const [idx, sz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const strap = makeMesh(`battery_strap_${idx}`, strapGeo, matIron);
      strap.position.set(L.podX, L.baseTopY + 0.022 * S, L.podZ + sz);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Circular Pressure Gauge Cap on Front of Battery Pod
    const rGauge = 0.056 * S;
    const gaugeBodyGeo = makeLatheProfile([
      [0, 0],
      [rGauge, 0],
      [rGauge, 0.022 * S],
      [rGauge * 0.92, 0.026 * S],
      [0, 0.026 * S]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('battery_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.podX, L.podY, L.podZ + L.podLen * 0.48);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F7F4EA';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B333E';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
        ctx2d.strokeStyle = t >= 6 ? '#D9433B' : '#2B333E';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.54, cy - r * 0.36);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B333E';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 0.9);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.12 });

    mountSurfaceDecal('battery_gauge_face', gaugeBody, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Coiled Waterproof Umbilical Power Cable from Pod Rear to Mast & Lamp
    const cableGeo = makeTaperedTube([
      [L.podX, L.podY, L.podZ - L.podLen * 0.46],
      [L.podX * 0.92, L.podY + 0.04 * S, -L.baseD * 0.46],
      [-0.08 * S, L.baseTopY + L.mastTotalH * 0.42, -0.11 * S],
      [-0.05 * S, L.yokeBaseY + L.yokeArmH * 0.65, -0.18 * S],
      [0, L.yokeBaseY + L.yokeArmH - 0.025 * S, L.lampRearZ - 0.01 * S]
    ], 0.015 * S, 24, 8);
    const cableMesh = markNamedPart(makeMesh('umbilical_power_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('vfx_muzzle', lampTiltOffset, [0, 0, L.lampFrontZ + 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('pipe_port', animGroup, [L.baseW * 0.53, L.footH + L.baseH * 0.52, -L.baseD * 0.18], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, lowerMast, upperMast], {
    name: 'col_floodlight_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampTiltOffset, {
    name: 'col_floodlight_head',
    type: 'box',
    parentNode: lampTiltOffset,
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