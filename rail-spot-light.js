// Asset: rail_spot_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Architectural ceiling track spotlight rail with articulated pan/tilt luminaire heads,
// recessed copper busbar channel, finned aluminum housings, and optional glare barn doors.

export const meta = {
  id: 'rail_spot_light',
  name: 'Rail Spot Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_luminaire', 'articulated_aim', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'spotlight', 'track_light', 'rail', 'studio', 'gallery', 'architectural'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the ceiling power feed canopy for flush ceiling mounting',
    slot_1: 'Front optical aperture of spotlight head 1 for volumetric beam VFX',
    slot_2: 'Front optical aperture of spotlight head 2 for volumetric beam VFX',
    slot_3: 'Front optical aperture of spotlight head 3 for volumetric beam VFX',
    slot_4: 'Front optical aperture of spotlight head 4 for volumetric beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'gallery_white', 'brass_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railLength: {
      type: 'number',
      group: 'proportion',
      default: 1.4,
      min: 1.0,
      max: 2.0,
      step: 0.1
    },
    spotCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltDeg: {
      type: 'number',
      group: 'state',
      default: 35,
      min: 10,
      max: 75,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Studio 3-Spot',
      values: { colorway: 'matte_obsidian', accentColor: '', railLength: 1.4, spotCount: 3, hasBarnDoors: true, tiltDeg: 35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Gallery 2-Spot',
      values: { colorway: 'gallery_white', accentColor: '', railLength: 1.0, spotCount: 2, hasBarnDoors: false, tiltDeg: 25, nightMode: false }
    },
    grand_max: {
      label: 'Grand Brass 4-Spot',
      values: { colorway: 'brass_studio', accentColor: '', railLength: 2.0, spotCount: 4, hasBarnDoors: true, tiltDeg: 45, nightMode: false }
    },
    night_or_state: {
      label: 'Warm Gallery Spotlight Night',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', railLength: 1.5, spotCount: 3, hasBarnDoors: true, tiltDeg: 50, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Minimalist 4-Spot',
      values: { colorway: 'gallery_white', accentColor: '#00E5FF', railLength: 1.6, spotCount: 4, hasBarnDoors: false, tiltDeg: 20, nightMode: false }
    }
  },
  relatedAssets: [
    'studio_softbox_lamp',
    'industrial_pendant_lamp',
    'architectural_wall_sconce',
    'gallery_floor_uplight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'gallery_white', 'brass_studio'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railLength = clamp(options.railLength, 1.0, 2.0, 1.4);
  const spotCount = clampInt(options.spotCount, 2, 4, 3);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltDeg = clamp(options.tiltDeg, 10, 75, 35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, railLength, spotCount, hasBarnDoors, tiltDeg, nightMode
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
    matte_obsidian: { body: '#2E333B', trim: '#1F2329', hardware: '#D4A24C', reflector: '#D8E2EC', led: '#FFE4A8' },
    gallery_white:  { body: '#E8ECF0', trim: '#525964', hardware: '#B8C4D0', reflector: '#EEF5FB', led: '#FFF6E5' },
    brass_studio:   { body: '#3B3F46', trim: '#292C32', hardware: '#E0AE52', reflector: '#E5DFD0', led: '#FFB85C' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const railW = railLength;
  const railH = 0.056;
  const railD = 0.068;
  const railSlotW = 0.036;
  const railSlotH = 0.030;
  const railY = 0.36;
  const canopyW = 0.24;
  const canopyH = 0.054;
  const canopyD = 0.112;
  const canopyTopY = railY + railH * 0.5 + canopyH - 0.008;
  const adapterW = 0.092;
  const adapterH = 0.044;
  const adapterD = 0.052;
  const stemLen = 0.056;
  const rStem = 0.015;
  const yokeW = 0.168;
  const yokeDrop = 0.118;
  const yokeThick = 0.014;
  const yokeDepth = 0.026;
  const rBarrel = 0.056;
  const rBezel = 0.064;
  const barrelLen = 0.195;
  const rKnob = 0.019;
  const tiltRad = (tiltDeg * Math.PI) / 180;

  const L = strictLayout({
    railW, railH, railD, railSlotW, railSlotH, railY,
    canopyW, canopyH, canopyD, canopyTopY,
    adapterW, adapterH, adapterD, stemLen, rStem,
    yokeW, yokeDrop, yokeThick, yokeDepth,
    rBarrel, rBezel, barrelLen, rKnob, tiltRad,
    spotCount, hasBarnDoors
  });

  const matBody = makeMat('mat_rail_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'gallery_white' ? 0.56 : 0.62,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_rail_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_rail_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matCopper = makeMat('mat_rail_copper', 'metal_hardware', {
    color: '#C87544',
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matReflector = makeMat('mat_spot_reflector', 'metal_hardware', {
    color: pal.reflector,
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_spot_lens_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2
  });
  const matLed = makeMat('mat_spot_led_core', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.85 : 0.26,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const cLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_rail_body) matByName.mat_rail_body.color.set(p.body);
    if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
    if (matByName.mat_rail_hardware) matByName.mat_rail_hardware.color.set(p.hardware);
    if (matByName.mat_spot_reflector) matByName.mat_spot_reflector.color.set(p.reflector);
    if (matByName.mat_spot_led_core) {
      matByName.mat_spot_led_core.color.set(cLed);
      setDayEmissive(matByName.mat_spot_led_core, cLed, 0.26);
      setNightEmissive(matByName.mat_spot_led_core, cLed, 1.85);
    }
  });

  // 1. Primary Structure: Extruded U-Channel Aluminum Power Rail + Busbars + End Caps
  const railGroup = makeGroup('rail_track_group');
  animGroup.add(railGroup);

  const halfD = L.railD * 0.5;
  const halfH = L.railH * 0.5;
  const halfSlot = L.railSlotW * 0.5;
  const slotTopY = -halfH + L.railSlotH;
  const lipIn = 0.006;

  const railProfile = [
    [-halfD, halfH],
    [halfD, halfH],
    [halfD, -halfH],
    [halfSlot - lipIn, -halfH],
    [halfSlot - lipIn, -halfH + 0.008],
    [halfSlot, -halfH + 0.008],
    [halfSlot, slotTopY],
    [-halfSlot, slotTopY],
    [-halfSlot, -halfH + 0.008],
    [-halfSlot + lipIn, -halfH + 0.008],
    [-halfSlot + lipIn, -halfH],
    [-halfD, -halfH]
  ];
  const railGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(railProfile, L.railW, 0.004, {
      axis: 'x',
      cornerRadius: 0.003,
      bevelSegments: 2
    })
  );
  const railMesh = markNamedPart(makeMesh('power_track_rail', railGeo, matBody));
  railMesh.position.set(0, L.railY, 0);
  railGroup.add(railMesh);
  railGeo.dispose();

  const busbarGeo = makeRoundedBox(L.railW - 0.04, 0.007, 0.004, 0.001, 1, 2.2);
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`rail_busbar_${sz > 0 ? 'f' : 'b'}`, busbarGeo, matCopper, false);
    bar.position.set(0, L.railY - halfH + L.railSlotH * 0.58, sz * (halfSlot - 0.005));
    railGroup.add(bar);
  }
  busbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.026, L.railH + 0.010, L.railD + 0.010, 0.007, 2, 2.4)
  );
  const boltGeo = new THREE.CylinderGeometry(0.0065, 0.0065, 0.009, 6);
  for (const sx of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`rail_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matTrim));
    cap.position.set(sx * (L.railW * 0.5 + 0.008), L.railY, 0);
    railGroup.add(cap);

    const bolt = makeMesh(`rail_endbolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matHardware, false);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(sx * (L.railW * 0.5 + 0.022), L.railY, 0);
    railGroup.add(bolt);
  }
  endCapGeo.dispose();
  boltGeo.dispose();

  // 2. Secondary Structure: Central Ceiling Power Feed Canopy + Twin Standoff Mounts + Rating Plate Decal
  const canopyGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.012, 2, 2.4)
  );
  const canopyMesh = markNamedPart(makeMesh('ceiling_power_canopy', canopyGeo, matBody));
  canopyMesh.position.set(0, L.railY + L.railH * 0.5 + L.canopyH * 0.5 - 0.008, 0);
  railGroup.add(canopyMesh);
  canopyGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.canopyW + 0.032, 0.012, L.canopyD + 0.026, 0.005, 1, 2.4)
  );
  const flangeMesh = makeMesh('ceiling_mount_flange', flangeGeo, matTrim);
  flangeMesh.position.set(0, L.canopyTopY - 0.006, 0);
  railGroup.add(flangeMesh);
  flangeGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0055, 8, 6);
  const statusLed = makeMesh('power_status_indicator', statusLedGeo, matLed, false);
  statusLed.position.set(L.canopyW * 0.36, L.railY + L.railH * 0.5 + L.canopyH * 0.42, L.canopyD * 0.5 + 0.001);
  railGroup.add(statusLed);
  statusLedGeo.dispose();

  const standoffSpanX = Math.max(0.32, L.railW * 0.36);
  const standoffGeo = makeLatheProfile([
    [0, 0],
    [0.022, 0],
    [0.022, 0.010],
    [0.012, 0.014],
    [0.012, L.canopyH - 0.012],
    [0.018, L.canopyH - 0.008],
    [0.018, L.canopyH],
    [0, L.canopyH]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const st = makeMesh(`ceiling_standoff_${sx > 0 ? 'l' : 'r'}`, standoffGeo, matHardware);
    st.position.set(sx * standoffSpanX, L.railY + L.railH * 0.5 - 0.008, 0);
    railGroup.add(st);
  }
  standoffGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rail_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D-TRK 48V', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LED TRACK RAIL', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.24 });

  mountSurfaceDecal('canopy_rating_plate', canopyMesh, matSpecDecal, [0.115, 0.030], {
    face: '+z',
    offsetUV: [-0.024, 0],
    surfaceOffset: 0.0045,
    parent: railGroup
  });

  // 3. Shared Spotlight Component Geometries (Disposed After Loop)
  const segRadial = lodSeg(20, 12);
  const adapterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.adapterW, L.adapterH, L.adapterD, 0.008, 2, 2.4)
  );
  const lockTabGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.022, 0.012, 0.020, 0.003, 1, 2.4)
  );
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.020, 0],
    [0.020, 0.010],
    [L.rStem, 0.014],
    [L.rStem, L.stemLen - 0.010],
    [0.022, L.stemLen - 0.006],
    [0.022, L.stemLen],
    [0, L.stemLen]
  ], lodSeg(14, 10));

  const yokeCrownGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.yokeW, 0.018, L.yokeDepth, 0.005, 1, 2.4)
  );
  const yokeArmGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.yokeThick, L.yokeDrop, L.yokeDepth, 0.005, 1, 2.4)
  );
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.011, 0],
    [0.011, 0.014],
    [L.rKnob, 0.016],
    [L.rKnob, 0.028],
    [L.rKnob * 0.85, 0.031],
    [0, 0.031]
  ], lodSeg(14, 10));

  const halfBL = L.barrelLen * 0.5;
  const barrelGeo = makeLatheProfile([
    [0, -halfBL],
    [L.rBarrel * 0.72, -halfBL],
    [L.rBarrel * 0.86, -halfBL + 0.010],
    [L.rBarrel * 0.86, -halfBL + 0.022],
    [L.rBarrel * 0.98, -halfBL + 0.026],
    [L.rBarrel * 0.98, -halfBL + 0.038],
    [L.rBarrel * 0.84, -halfBL + 0.041],
    [L.rBarrel * 0.98, -halfBL + 0.046],
    [L.rBarrel * 0.98, -halfBL + 0.058],
    [L.rBarrel * 0.84, -halfBL + 0.061],
    [L.rBarrel * 0.98, -halfBL + 0.066],
    [L.rBarrel, -halfBL + 0.074],
    [L.rBarrel, halfBL - 0.036],
    [L.rBezel, halfBL - 0.024],
    [L.rBezel, halfBL],
    [L.rBezel - 0.009, halfBL],
    [L.rBezel - 0.013, halfBL - 0.026],
    [L.rBarrel * 0.54, halfBL - 0.044],
    [0, halfBL - 0.044]
  ], segRadial);

  const rearBootGeo = makeTaperedTube(
    [
      [0, 0.010, -halfBL + 0.010],
      [0, 0.022, -halfBL - 0.024],
      [0, 0.048, -halfBL - 0.028],
      [0, 0.064, -halfBL - 0.006]
    ],
    [0.007, 0.006, 0.0055, 0.0055],
    10,
    8,
    { capEnds: true }
  );

  const reflectorGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 0.48, 0],
    [L.rBezel - 0.014, 0.026],
    [L.rBezel - 0.011, 0.026],
    [L.rBarrel * 0.46, -0.002],
    [0, -0.002]
  ], segRadial);

  const ledDiscGeo = new THREE.CylinderGeometry(L.rBarrel * 0.42, L.rBarrel * 0.42, 0.008, segRadial);
  const lensGeo = new THREE.CylinderGeometry(L.rBezel - 0.011, L.rBezel - 0.011, 0.006, segRadial);

  const barnFlapGeo = hasBarnDoors
    ? bakeConvexEdgeHighlight(
        makeBeveledExtrude(
          [[-0.048, 0], [0.048, 0], [0.064, 0.068], [-0.064, 0.068]],
          0.007,
          0.002,
          { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
        )
      )
    : null;
  const hingePinGeo = hasBarnDoors ? new THREE.CylinderGeometry(0.0045, 0.0045, 0.046, 8) : null;

  // 4. Articulated Spotlight Head Assemblies Along the Power Rail
  const usableSpan = Math.max(0.56, L.railW - 0.28);
  const adapterY = L.railY - L.railH * 0.5 - L.adapterH * 0.5 + 0.014;
  const yawPivotY = adapterY - L.adapterH * 0.5 - L.stemLen + 0.010;

  for (let i = 0; i < L.spotCount; i++) {
    const idx = i + 1;
    const tNorm = L.spotCount === 1 ? 0 : (i / (L.spotCount - 1)) * 2 - 1;
    const xPos = tNorm * (usableSpan * 0.5);
    const panPreviewRad = -tNorm * 0.24;

    const adapter = makeMesh(`spot_${idx}_adapter`, adapterGeo, matTrim);
    adapter.position.set(xPos, adapterY, 0);
    animGroup.add(adapter);

    const lockTab = makeMesh(`spot_${idx}_lock_tab`, lockTabGeo, matHardware, false);
    lockTab.position.set(xPos, adapterY - 0.004, L.adapterD * 0.5 + 0.004);
    animGroup.add(lockTab);

    const stem = makeMesh(`spot_${idx}_stem`, stemGeo, matHardware);
    stem.position.set(xPos, yawPivotY - 0.002, 0);
    animGroup.add(stem);

    const yawPivot = markNamedPart(
      mountPivotAtLocal(`spot_${idx}_yaw_pivot`, animGroup, [xPos, yawPivotY, 0], {
        role: 'spotlight_pan',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-170, 170] }
      })
    );
    const yawOffset = makeOffsetGroup(yawPivot, `spot_${idx}_yaw_offset`, {
      rot: [0, panPreviewRad, 0]
    });

    const yokeCrown = makeMesh(`spot_${idx}_yoke_crown`, yokeCrownGeo, matBody);
    yokeCrown.position.set(0, -0.008, 0);
    yawOffset.add(yokeCrown);

    for (const sx of [-1, 1]) {
      const arm = makeMesh(`spot_${idx}_yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matBody);
      arm.position.set(sx * (L.yokeW * 0.5 - L.yokeThick * 0.5), -0.008 - L.yokeDrop * 0.5, 0);
      yawOffset.add(arm);

      const knob = makeMesh(`spot_${idx}_trunnion_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matHardware);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sx * (L.yokeW * 0.5 - L.yokeThick), -0.008 - L.yokeDrop + 0.020, 0);
      yawOffset.add(knob);
    }

    const pitchLocalY = -0.008 - L.yokeDrop + 0.020;
    const pitchPivot = markNamedPart(
      mountPivotAtLocal(`spot_${idx}_pitch_pivot`, yawOffset, [0, pitchLocalY, 0], {
        role: 'spotlight_tilt',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-15, 85] }
      })
    );
    const pitchOffset = makeOffsetGroup(pitchPivot, `spot_${idx}_pitch_offset`, {
      rot: [L.tiltRad, 0, 0]
    });

    const barrel = markNamedPart(makeMesh(`spot_${idx}_barrel`, barrelGeo, matBody));
    barrel.rotation.x = Math.PI * 0.5;
    barrel.position.set(0, 0, 0);
    pitchOffset.add(barrel);

    const rearCord = makeMesh(`spot_${idx}_power_pigtail`, rearBootGeo, matTrim, false);
    pitchOffset.add(rearCord);

    const reflector = makeMesh(`spot_${idx}_reflector`, reflectorGeo, matReflector, false);
    reflector.rotation.x = Math.PI * 0.5;
    reflector.position.set(0, 0, halfBL - 0.042);
    pitchOffset.add(reflector);

    const ledCore = makeMesh(`spot_${idx}_led_core`, ledDiscGeo, matLed, false);
    ledCore.rotation.x = Math.PI * 0.5;
    ledCore.position.set(0, 0, halfBL - 0.036);
    pitchOffset.add(ledCore);

    const lens = makeMesh(`spot_${idx}_lens_glass`, lensGeo, matGlass, false);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(0, 0, halfBL - 0.012);
    pitchOffset.add(lens);

    if (L.hasBarnDoors && barnFlapGeo && hingePinGeo) {
      const splayOut = 0.48;
      const flapDirs = [
        { tag: 'top', pos: [0, L.rBezel - 0.004, halfBL - 0.004], rot: [Math.PI * 0.5 - splayOut, 0, 0], pinRotZ: Math.PI * 0.5 },
        { tag: 'bot', pos: [0, -(L.rBezel - 0.004), halfBL - 0.004], rot: [Math.PI * 0.5 + splayOut, 0, Math.PI], pinRotZ: Math.PI * 0.5 },
        { tag: 'l', pos: [L.rBezel - 0.004, 0, halfBL - 0.004], rot: [0, Math.PI * 0.5 - splayOut, -Math.PI * 0.5], pinRotZ: 0 },
        { tag: 'r', pos: [-(L.rBezel - 0.004), 0, halfBL - 0.004], rot: [0, -(Math.PI * 0.5 - splayOut), Math.PI * 0.5], pinRotZ: 0 }
      ];
      for (const fd of flapDirs) {
        const flap = makeMesh(`spot_${idx}_barndoor_${fd.tag}`, barnFlapGeo, matTrim);
        flap.position.set(fd.pos[0], fd.pos[1], fd.pos[2]);
        flap.rotation.set(fd.rot[0], fd.rot[1], fd.rot[2]);
        pitchOffset.add(flap);

        const pin = makeMesh(`spot_${idx}_barndoor_pin_${fd.tag}`, hingePinGeo, matHardware, false);
        pin.position.set(fd.pos[0], fd.pos[1], fd.pos[2] - 0.002);
        pin.rotation.z = fd.pinRotZ;
        pitchOffset.add(pin);
      }
    }

    addSocket(`slot_${idx}`, pitchOffset, [0, 0, halfBL + 0.012], [0, 0, 0], {
      accepts: ['vfx_muzzle', 'vfx_status']
    });
  }

  adapterGeo.dispose();
  lockTabGeo.dispose();
  stemGeo.dispose();
  yokeCrownGeo.dispose();
  yokeArmGeo.dispose();
  knobGeo.dispose();
  barrelGeo.dispose();
  rearBootGeo.dispose();
  reflectorGeo.dispose();
  ledDiscGeo.dispose();
  lensGeo.dispose();
  if (barnFlapGeo) barnFlapGeo.dispose();
  if (hingePinGeo) hingePinGeo.dispose();

  // 5. Ceiling Socket & Analytical Collider
  addSocket('top_stack', railGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rail_spot_light',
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