// Asset: tactical_target_stand | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Reactive AR500 tactical shooting-range target stand with hinged knockdown mast,
// swappable silhouette profiles, ballistic splash deflector, and night hit-beacon.

export const meta = {
  id: 'tactical_target_stand',
  name: 'Tactical Target Stand',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reactive_target', 'hinged_knockdown', 'customizable_colorway'],
  sceneTags: ['tactical', 'target', 'shooting_range', 'military', 'trigger', 'training', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown rail of the reactive target frame for scoring beacons or range flags',
    interior_socket: 'Center bullseye impact zone on the target face for hit-marker or spark VFX',
    slot_1: 'Front-left base sled deck for mounting extra range sensors or ammo boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'urban_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 1.95,
      step: 0.05
    },
    targetProfile: {
      type: 'select',
      group: 'structure',
      default: 'ipsc_torso',
      options: ['ipsc_torso', 'circular_gong', 'dual_popper']
    },
    hasBallisticSkirt: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Range Standard IPSC',
      values: {
        colorway: 'olive_drab',
        accentColor: '',
        standHeight: 1.65,
        targetProfile: 'ipsc_torso',
        hasBallisticSkirt: true,
        knockdownAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Field Gong',
      values: {
        colorway: 'desert_tan',
        accentColor: '',
        standHeight: 1.35,
        targetProfile: 'circular_gong',
        hasBallisticSkirt: false,
        knockdownAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Dual Popper',
      values: {
        colorway: 'urban_ops',
        accentColor: '',
        standHeight: 1.95,
        targetProfile: 'dual_popper',
        hasBallisticSkirt: true,
        knockdownAmount: 0.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Ops Knockdown',
      values: {
        colorway: 'urban_ops',
        accentColor: '#00E5FF',
        standHeight: 1.70,
        targetProfile: 'ipsc_torso',
        hasBallisticSkirt: true,
        knockdownAmount: 0.85,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Desert Armored Gong',
      values: {
        colorway: 'desert_tan',
        accentColor: '#FF9E2C',
        standHeight: 1.55,
        targetProfile: 'circular_gong',
        hasBallisticSkirt: true,
        knockdownAmount: 0.35,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'shooting_range_barricade',
    'sandbag_cover_wall',
    'range_timer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'urban_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.35, 1.95, 1.65);
  const targetProfile = pick(options.targetProfile, ['ipsc_torso', 'circular_gong', 'dual_popper'], 'ipsc_torso');
  const hasBallisticSkirt = options.hasBallisticSkirt !== undefined ? Boolean(options.hasBallisticSkirt) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, targetProfile, hasBallisticSkirt, knockdownAmount, nightMode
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
    olive_drab: {
      steel: '#4B5842',
      iron: '#333A42',
      rubber: '#262A30',
      sandbag: '#9C8A6B',
      brass: '#D4A24C',
      face: '#D8C29D',
      led: '#FF3B4E'
    },
    desert_tan: {
      steel: '#9E8560',
      iron: '#3D3A36',
      rubber: '#2B2825',
      sandbag: '#B8A482',
      brass: '#D8A84E',
      face: '#E5D3B3',
      led: '#FF9E2C'
    },
    urban_ops: {
      steel: '#46505E',
      iron: '#2C323B',
      rubber: '#20242A',
      sandbag: '#6F7782',
      brass: '#C9A34E',
      face: '#D6DCE3',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = standHeight / 1.65;
  const padH = 0.024;
  const skidW = 0.088;
  const skidH = 0.056;
  const skidL = 0.84 * clamp(S, 0.88, 1.15, 1.0);
  const baseHalfW = 0.34 * clamp(S, 0.90, 1.12, 1.0);
  const baseTopY = padH + skidH;
  const hingeY = baseTopY + 0.082;
  const hingeZ = 0.04;
  const mastTopY = standHeight - 0.10;
  const plateCenterY = (mastTopY - hingeY) * 0.64;
  const plateW = 0.48 * clamp(S, 0.90, 1.12, 1.0);
  const plateH = 0.72 * clamp(S, 0.88, 1.12, 1.0);
  const rGong = 0.25 * clamp(S, 0.90, 1.12, 1.0);
  const rPaddle = 0.115 * clamp(S, 0.90, 1.12, 1.0);
  const plateThick = 0.026;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S,
    standHeight,
    padH,
    skidW,
    skidH,
    skidL,
    baseHalfW,
    baseTopY,
    hingeY,
    hingeZ,
    mastTopY,
    plateCenterY,
    plateW,
    plateH,
    rGong,
    rPaddle,
    plateThick,
    smooth
  });

  const matSteel = makeMat('mat_stand_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.46,
    metalness: 0.34,
    hdrMetalness: 0.58,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_bolts', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matFace = makeMat('mat_target_face', 'wood_natural', {
    color: pal.face,
    roughness: 0.76,
    metalness: 0.02
  });
  const matLed = makeMat('mat_led_beacon', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_sandbag) matByName.mat_sandbag.color.set(p.sandbag);
    if (matByName.mat_brass_bolts) matByName.mat_brass_bolts.color.set(p.brass);
    if (matByName.mat_target_face) matByName.mat_target_face.color.set(p.face);
    if (matByName.mat_led_beacon) {
      matByName.mat_led_beacon.color.set(lHex);
      setDayEmissive(matByName.mat_led_beacon, lHex, 0.16);
      setNightEmissive(matByName.mat_led_beacon, lHex, 1.45);
    }
  });

  // 1. Base H-Frame Steel Sled & Floor Pads
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.012, 2, L.smooth));
  const padGeo = makeRoundedBox(L.skidW + 0.016, L.padH, 0.15, 0.008, 1, 2.5);
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.018, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${sideTag}`, skidGeo, matSteel));
    skid.position.set(sx * L.baseHalfW, L.padH + L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`base_pad_${sideTag}_${endTag}`, padGeo, matRubber);
      pad.position.set(sx * L.baseHalfW, L.padH * 0.5, sz * (L.skidL * 0.5 - 0.095));
      animGroup.add(pad);

      const bolt = makeMesh(`base_bolt_${sideTag}_${endTag}`, boltGeo, matBrass);
      bolt.position.set(sx * L.baseHalfW, L.baseTopY + 0.006, sz * (L.skidL * 0.5 - 0.085));
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose();
  padGeo.dispose();

  const crossW = L.baseHalfW * 2 - L.skidW + 0.036;
  const frontBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossW, L.skidH - 0.008, 0.095, 0.010, 2, L.smooth));
  const frontBeam = markNamedPart(makeMesh('base_crossbeam_front', frontBeamGeo, matSteel));
  frontBeam.position.set(0, L.padH + L.skidH * 0.5, L.skidL * 0.30);
  animGroup.add(frontBeam);

  const rearBeam = markNamedPart(makeMesh('base_crossbeam_rear', frontBeamGeo, matSteel));
  rearBeam.position.set(0, L.padH + L.skidH * 0.5, -L.skidL * 0.34);
  animGroup.add(rearBeam);
  frontBeamGeo.dispose();

  const centerSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.skidH + 0.008, L.skidL * 0.68, 0.010, 2, L.smooth));
  const centerSpine = markNamedPart(makeMesh('base_center_spine', centerSpineGeo, matIron));
  centerSpine.position.set(0, L.padH + L.skidH * 0.5 + 0.004, -0.02);
  animGroup.add(centerSpine);
  centerSpineGeo.dispose();

  // Rear Rubber Shock-Absorber Bump Stop (Back 3/4 Mechanical Detail)
  const bumperBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.052, 0.092, 0.010, 2, L.smooth));
  const bumperBase = makeMesh('rear_bumper_mount', bumperBaseGeo, matIron);
  bumperBase.position.set(0, L.baseTopY + 0.022, -L.skidL * 0.34);
  animGroup.add(bumperBase);
  bumperBaseGeo.dispose();

  const bumperPadGeo = makeRoundedBox(0.145, 0.038, 0.068, 0.012, 2, 2.2);
  const bumperPad = markNamedPart(makeMesh('rear_shock_bumper', bumperPadGeo, matRubber));
  bumperPad.position.set(0, L.baseTopY + 0.056, -L.skidL * 0.34);
  animGroup.add(bumperPad);
  bumperPadGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.075, L.baseTopY + 0.032, -L.skidL * 0.34],
      [sx * (L.baseHalfW - 0.02), L.baseTopY - 0.008, -L.skidL * 0.22],
      0.015,
      matIron,
      { embed: 0.018, parent: animGroup }
    );
  }

  // 2. Central Hinge Trunnion Pedestal
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.072, 0.0],
      [0.072, 0.0],
      [0.052, 0.118],
      [-0.052, 0.118]
    ],
    0.028,
    0.005,
    { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hinge_trunnion_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
    cheek.position.set(sx * 0.088, L.baseTopY - 0.008, L.hingeZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(0.019, 0.019, 0.245, 12);
  const axleMesh = markNamedPart(makeMesh('hinge_axle_pin', axleGeo, matBrass));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Twin Torsion Return Springs flanking center hub
  const springCoilGeo = new THREE.CylinderGeometry(0.030, 0.030, 0.034, 12);
  for (const sx of [-1, 1]) {
    const spring = makeMesh(`torsion_spring_${sx > 0 ? 'l' : 'r'}`, springCoilGeo, matBrass);
    spring.rotation.z = Math.PI * 0.5;
    spring.position.set(sx * 0.054, L.hingeY, L.hingeZ);
    animGroup.add(spring);
  }
  springCoilGeo.dispose();

  // 3. Optional Ballistic Splash Deflector Skirt, Sandbag Weights & Telemetry Sensor Box
  if (hasBallisticSkirt) {
    const skirtW = L.baseHalfW * 2 - 0.04;
    const skirtH = 0.23;
    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(skirtW, skirtH, 0.028, 0.008, 2, L.smooth));
    const skirtMesh = markNamedPart(makeMesh('ballistic_deflector_skirt', skirtGeo, matSteel));
    skirtMesh.position.set(0, L.baseTopY + 0.085, L.skidL * 0.30);
    skirtMesh.rotation.x = -0.58;
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `skirt_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (skirtW * 0.34), L.baseTopY + 0.135, L.skidL * 0.26],
        [sx * (skirtW * 0.34), L.baseTopY - 0.006, L.hingeZ + 0.075],
        0.014,
        matIron,
        { embed: 0.016, parent: animGroup }
      );
    }

    const matHazardDecal = makeCanvasDecal('mat_hazard_skirt_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A2E34';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E5A92A';
      for (let x = -h; x < w + h; x += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, h);
        ctx2d.lineTo(x + 18, h);
        ctx2d.lineTo(x + 18 + h * 0.6, 0);
        ctx2d.lineTo(x + h * 0.6, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
      ctx2d.strokeStyle = '#E5A92A';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('AR500 LIVE RANGE', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.15 });

    mountSurfaceDecal('ballistic_hazard_stencil', skirtMesh, matHazardDecal, [skirtW * 0.82, skirtH * 0.52], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // Twin Tactical Sandbag Weights seated cleanly on rear skid wings
    const bagGeo = makeSmoothBlob(0.115, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.05, scaleY: 0.52, scaleZ: 1.65, seed: 19
    });
    for (const [idx, sx] of [-1, 1].entries()) {
      const bag = makeMesh(`base_sandbag_${sx > 0 ? 'l' : 'r'}`, bagGeo, matSandbag);
      bag.position.set(sx * L.baseHalfW, L.baseTopY + 0.048, -L.skidL * 0.14);
      bag.rotation.set(0, (idx === 0 ? 0.06 : -0.05) + (rand() - 0.5) * 0.04, 0);
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // Asymmetric Right-Side Hit-Sensor Telemetry Box + Whip Antenna
    const sensorGeo = makeRecessedPanel(0.11, 0.082, 0.15, 0.014, 0.016, 0.008, { upAxis: '+y' });
    const sensorBox = markNamedPart(makeMesh('telemetry_sensor_box', sensorGeo, matIron));
    sensorBox.position.set(-L.baseHalfW, L.baseTopY + 0.036, L.skidL * 0.15);
    animGroup.add(sensorBox);
    sensorGeo.dispose();

    const sensorLed = makeMesh('telemetry_status_led', new THREE.SphereGeometry(0.012, 8, 6), matLed, false);
    sensorLed.position.set(-L.baseHalfW, L.baseTopY + 0.078, L.skidL * 0.19);
    animGroup.add(sensorLed);

    const whipGeo = makeTaperedTube(
      [
        [-L.baseHalfW - 0.028, L.baseTopY + 0.068, L.skidL * 0.11],
        [-L.baseHalfW - 0.040, L.baseTopY + 0.22, L.skidL * 0.08],
        [-L.baseHalfW - 0.052, L.baseTopY + 0.36, L.skidL * 0.05]
      ],
      [0.009, 0.0055, 0.0035],
      10,
      8
    );
    const whipMesh = makeMesh('telemetry_whip_antenna', whipGeo, matRubber);
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  // 4. Articulated Reactive Target Mast & Plate (Zeroed lever_pivot -> lever_knockdown_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_knockdown_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: knockdownAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_knockdown_offset', {
    rot: [-knockdownAmount * (80 * Math.PI / 180), 0, 0]
  });

  // Lower Hinge Collar Sleeve
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.084, 0.084, 0.012, 2, L.smooth));
  const hubMesh = markNamedPart(makeMesh('mast_hinge_collar', hubGeo, matSteel));
  hubMesh.position.set(0, 0.012, 0);
  leverOffset.add(hubMesh);
  hubGeo.dispose();

  // Main Vertical Steel Mast
  const mastH = L.mastTopY - L.hingeY;
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, mastH, 0.054, 0.009, 2, L.smooth));
  const mastMesh = markNamedPart(makeMesh('target_vertical_mast', mastGeo, matIron));
  mastMesh.position.set(0, mastH * 0.5, -0.014);
  leverOffset.add(mastMesh);
  mastGeo.dispose();

  // Rear Diagonal Stiffening Spine (Back 3/4 Structural Detail)
  makeStrutBetween(
    'mast_rear_spine_strut',
    [0, 0.08, -0.032],
    [0, L.plateCenterY + 0.10, -0.068],
    [0.018, 0.014],
    matSteel,
    { embed: 0.016, parent: leverOffset }
  );

  // Rear Plate Clamping Bracket
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.11, 0.036, 0.008, 2, L.smooth));
  const clampMesh = makeMesh('target_rear_clamp', clampGeo, matSteel);
  clampMesh.position.set(0, L.plateCenterY, -0.028);
  leverOffset.add(clampMesh);
  clampGeo.dispose();

  let primaryPlateMesh = null;
  let beaconY = mastH + 0.015;

  if (targetProfile === 'ipsc_torso') {
    const hw = L.plateW * 0.5;
    const hh = L.plateH * 0.5;
    const ipscPts = [
      [-hw * 0.72, -hh],
      [hw * 0.72, -hh],
      [hw, -hh * 0.42],
      [hw, hh * 0.34],
      [hw * 0.54, hh * 0.56],
      [hw * 0.36, hh * 0.56],
      [hw * 0.32, hh],
      [-hw * 0.32, hh],
      [-hw * 0.36, hh * 0.56],
      [-hw * 0.54, hh * 0.56],
      [-hw, hh * 0.34],
      [-hw, -hh * 0.42]
    ];
    const steelBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ipscPts, L.plateThick, 0.006, {
      axis: 'z', cornerRadius: 0.014, bevelSegments: 2
    }));
    const steelBack = markNamedPart(makeMesh('target_ipsc_steel_plate', steelBackGeo, matIron));
    steelBack.position.set(0, L.plateCenterY, 0.016);
    leverOffset.add(steelBack);
    steelBackGeo.dispose();

    const facePts = ipscPts.map(([px, py]) => [px * 0.91, py * 0.91]);
    const faceGeo = makeBeveledExtrude(facePts, 0.012, 0.003, {
      axis: 'z', cornerRadius: 0.010, bevelSegments: 1
    });
    primaryPlateMesh = markNamedPart(makeMesh('target_ipsc_face', faceGeo, matFace));
    primaryPlateMesh.position.set(0, L.plateCenterY, 0.032);
    leverOffset.add(primaryPlateMesh);
    faceGeo.dispose();

    const matIpscDecal = makeCanvasDecal('mat_ipsc_zone_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B2520';
      ctx2d.lineWidth = 6;
      // Outer C-zone border
      ctx2d.strokeRect(w * 0.14, h * 0.24, w * 0.72, h * 0.62);
      // Center A-zone chest box
      ctx2d.fillStyle = 'rgba(210, 56, 48, 0.16)';
      ctx2d.fillRect(w * 0.30, h * 0.34, w * 0.40, h * 0.38);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.strokeRect(w * 0.30, h * 0.34, w * 0.40, h * 0.38);
      // Bullseye rings
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.52, w * 0.11, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.52, w * 0.042, 0, Math.PI * 2);
      ctx2d.fill();
      // Headbox A-zone
      ctx2d.strokeStyle = '#2B2520';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(w * 0.36, h * 0.07, w * 0.28, h * 0.13);
      // Zone labels
      ctx2d.fillStyle = '#2B2520';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('A', w * 0.5, h * 0.16, w * 0.22);
      ctx2d.fillText('LANE 04', w * 0.5, h * 0.82, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02 });

    mountSurfaceDecal('ipsc_scoring_decal', primaryPlateMesh, matIpscDecal, [L.plateW * 0.80, L.plateH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: leverOffset
    });

    beaconY = L.plateCenterY + hh + 0.042;
  } else if (targetProfile === 'circular_gong') {
    const gongY = L.plateCenterY + 0.04;
    const gongGeo = makeLatheProfile([
      [0, -0.018],
      [L.rGong * 0.94, -0.018],
      [L.rGong, -0.010],
      [L.rGong, 0.012],
      [L.rGong * 0.94, 0.020],
      [0, 0.020]
    ], 28);
    primaryPlateMesh = markNamedPart(makeMesh('target_circular_gong', gongGeo, matIron));
    primaryPlateMesh.rotation.x = Math.PI * 0.5;
    primaryPlateMesh.position.set(0, gongY, 0.022);
    leverOffset.add(primaryPlateMesh);
    gongGeo.dispose();

    // Heavy Upper Yoke Crossbar & Twin Chain Links supporting Gong
    const yokeY = gongY + L.rGong + 0.072;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGong * 1.95, 0.046, 0.052, 0.010, 2, L.smooth));
    const yokeMesh = markNamedPart(makeMesh('gong_top_yoke', yokeGeo, matSteel));
    yokeMesh.position.set(0, yokeY, 0.008);
    leverOffset.add(yokeMesh);
    yokeGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `gong_chain_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.rGong * 0.58, yokeY - 0.012, 0.018],
        [sx * L.rGong * 0.44, gongY + L.rGong * 0.78, 0.022],
        0.012,
        matBrass,
        { embed: 0.014, parent: leverOffset }
      );
    }

    const matGongDecal = makeCanvasDecal('mat_gong_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.48;
      ctx2d.fillStyle = '#E8EEF2';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      const rings = [
        [0.84, '#242A32'],
        [0.64, '#E8EEF2'],
        [0.44, '#C93B4B'],
        [0.22, '#FFCA3A']
      ];
      for (const [frac, col] of rings) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * frac, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1C2026';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('10', cx, cy + 2, w * 0.18);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.18 });

    mountSurfaceDecal('gong_bullseye_decal', primaryPlateMesh, matGongDecal, [L.rGong * 1.72, L.rGong * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: leverOffset
    });

    beaconY = yokeY + 0.042;
  } else {
    // dual_popper: Classic Pepper Popper silhouette + Side Bonus Mini-Gong Arm
    const hw = L.plateW * 0.38;
    const hh = L.plateH * 0.52;
    const popperPts = [
      [-hw * 0.85, -hh],
      [hw * 0.85, -hh],
      [hw * 0.62, hh * 0.30],
      [hw * 0.96, hh * 0.58],
      [hw * 0.72, hh],
      [-hw * 0.72, hh],
      [-hw * 0.96, hh * 0.58],
      [-hw * 0.62, hh * 0.30]
    ];
    const popperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(popperPts, L.plateThick, 0.007, {
      axis: 'z', cornerRadius: 0.018, bevelSegments: 2
    }));
    primaryPlateMesh = markNamedPart(makeMesh('target_pepper_popper', popperGeo, matIron));
    primaryPlateMesh.position.set(0, L.plateCenterY, 0.018);
    leverOffset.add(primaryPlateMesh);
    popperGeo.dispose();

    const matPopperDecal = makeCanvasDecal('mat_popper_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.84);
      ctx2d.fillStyle = '#D93B48';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.28, w * 0.20, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#242A32';
      ctx2d.fillRect(w * 0.30, h * 0.56, w * 0.40, h * 0.24);
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.font = 'bold 36px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HIT', w * 0.5, h * 0.68, w * 0.34);
    }, { width: 256, height: 512, roughness: 0.46, metalness: 0.12 });

    mountSurfaceDecal('popper_front_decal', primaryPlateMesh, matPopperDecal, [hw * 1.45, hh * 1.65], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: leverOffset
    });

    // Side Bonus Paddle Arm (+X)
    const paddleX = hw + L.rPaddle + 0.085;
    const paddleY = L.plateCenterY + 0.10;
    makeStrutBetween(
      'bonus_paddle_arm',
      [0.02, paddleY - 0.08, -0.012],
      [paddleX, paddleY, 0.014],
      0.016,
      matSteel,
      { embed: 0.018, parent: leverOffset }
    );

    const paddleGeo = makeLatheProfile([
      [0, -0.014],
      [L.rPaddle * 0.92, -0.014],
      [L.rPaddle, -0.006],
      [L.rPaddle, 0.008],
      [L.rPaddle * 0.92, 0.015],
      [0, 0.015]
    ], 22);
    const paddleMesh = markNamedPart(makeMesh('target_bonus_paddle', paddleGeo, matBrass));
    paddleMesh.rotation.x = Math.PI * 0.5;
    paddleMesh.position.set(paddleX, paddleY, 0.018);
    leverOffset.add(paddleMesh);
    paddleGeo.dispose();

    const matBonusDecal = makeCanvasDecal('mat_bonus_paddle_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFCA3A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#242A32';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 64px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('2X', w * 0.5, h * 0.52, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    mountSurfaceDecal('bonus_paddle_decal', paddleMesh, matBonusDecal, [L.rPaddle * 1.68, L.rPaddle * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: leverOffset
    });

    beaconY = L.plateCenterY + hh + 0.042;
  }

  // Rear Plate Carriage Bolts (4 corners on rear bracket)
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rBolt = makeMesh(`rear_clamp_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      rBolt.rotation.x = Math.PI * 0.5;
      rBolt.position.set(sx * 0.085, L.plateCenterY + sy * 0.032, -0.048);
      leverOffset.add(rBolt);
    }
  }
  boltGeo.dispose();

  // 5. Top Tactical Hit-Indicator Beacon Bar & Protective Roll-Cage Shroud
  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.042, 0.046, 0.008, 2, L.smooth));
  const beaconHousing = markNamedPart(makeMesh('hit_beacon_housing', beaconHousingGeo, matIron));
  beaconHousing.position.set(0, beaconY, 0.006);
  leverOffset.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.135, 0.022, 0.052, 0.006, 1, 2.2);
  const beaconLens = markNamedPart(makeMesh('hit_beacon_led_strip', beaconLensGeo, matLed, false));
  beaconLens.position.set(0, beaconY, 0.008);
  leverOffset.add(beaconLens);
  beaconLensGeo.dispose();

  const rollCageGeo = makeTaperedTube(
    [
      [-0.105, beaconY - 0.022, 0.006],
      [-0.105, beaconY + 0.036, 0.006],
      [0.0, beaconY + 0.044, 0.006],
      [0.105, beaconY + 0.036, 0.006],
      [0.105, beaconY - 0.022, 0.006]
    ],
    0.0085,
    14,
    8
  );
  const rollCage = makeMesh('hit_beacon_roll_cage', rollCageGeo, matSteel);
  leverOffset.add(rollCage);
  rollCageGeo.dispose();

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, beaconY + 0.048, 0.006], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', leverOffset, [0, L.plateCenterY, 0.046], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseHalfW, L.baseTopY, L.skidL * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([frontBeam, rearBeam, centerSpine], {
    name: 'col_target_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(primaryPlateMesh ? [mastMesh, primaryPlateMesh] : [mastMesh], {
    name: 'col_target_plate',
    type: 'box',
    parentNode: leverOffset,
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