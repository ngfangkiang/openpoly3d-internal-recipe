// Asset: hand_brush_and_dustpan | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hand_brush_and_dustpan',
  name: 'Hand Brush and Dustpan',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cleaning_tool_set', 'articulated_dock', 'customizable_colorway'],
  sceneTags: ['cleaning', 'brush', 'dustpan', 'workshop', 'household', 'artisan', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside dustpan scoop bay for swept debris, small pickups, or status VFX',
    top_stack: 'Top of the dustpan hood or rear rim for stacking lightweight props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_beech',
      options: ['artisan_beech', 'vintage_cobalt', 'terracotta_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasHoodedWindbreak: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    brushDeploy: {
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
      min: 0.80,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Beech Set',
      values: {
        colorway: 'artisan_beech',
        accentColor: '',
        panWidth: 0.34,
        hasHoodedWindbreak: true,
        brushDeploy: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Open Cobalt',
      values: {
        colorway: 'vintage_cobalt',
        accentColor: '',
        panWidth: 0.26,
        hasHoodedWindbreak: false,
        brushDeploy: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Wide Workshop Sweep',
      values: {
        colorway: 'terracotta_workshop',
        accentColor: '',
        panWidth: 0.44,
        hasHoodedWindbreak: true,
        brushDeploy: 0.8,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night Studio Active',
      values: {
        colorway: 'vintage_cobalt',
        accentColor: '#00E5FF',
        panWidth: 0.36,
        hasHoodedWindbreak: true,
        brushDeploy: 0.5,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open Terracotta Tray',
      values: {
        colorway: 'terracotta_workshop',
        accentColor: '#FF9E2C',
        panWidth: 0.40,
        hasHoodedWindbreak: false,
        brushDeploy: 0.4,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_broom_stand',
    'galvanized_mop_bucket',
    'workshop_utility_caddy',
    'wall_tool_pegboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_beech', 'vintage_cobalt', 'terracotta_workshop'], 'artisan_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panWidth = clamp(options.panWidth, 0.26, 0.44, 0.34);
  const hasHoodedWindbreak = options.hasHoodedWindbreak !== undefined ? Boolean(options.hasHoodedWindbreak) : true;
  const brushDeploy = clamp(options.brushDeploy, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panWidth, hasHoodedWindbreak, brushDeploy, nightMode, scale: scaleVal
  });

  const PALETTES = {
    artisan_beech: {
      pan: '#5E8B7E',
      wood: '#B88652',
      hardware: '#D4A24C',
      rubber: '#2B3038',
      bristle: '#D9BE8C',
      leather: '#6E4726',
      glow: '#FF9E2C'
    },
    vintage_cobalt: {
      pan: '#2F6FD6',
      wood: '#6E4726',
      hardware: '#B8C4D0',
      rubber: '#252A34',
      bristle: '#E8DEC8',
      leather: '#4B3321',
      glow: '#00E5FF'
    },
    terracotta_workshop: {
      pan: '#C95B42',
      wood: '#9C6B3F',
      hardware: '#C8844A',
      rubber: '#2A2E35',
      bristle: '#6B5947',
      leather: '#5A3A22',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_beech;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const panW = panWidth * S;
  const panRearW = panW * 0.86;
  const panD = 0.32 * S;
  const halfPanD = panD * 0.5;
  const floorT = 0.016 * S;
  const wallT = 0.014 * S;
  const wallH = 0.082 * S;
  const lipD = 0.036 * S;
  const handleLen = 0.22 * S;
  const brushW = panW * 0.68;
  const brushBlockH = 0.028 * S;
  const brushBlockD = 0.068 * S;
  const bristleH = 0.056 * S;
  const brushPivotY = floorT + bristleH;
  const L = strictLayout({
    S, panW, panRearW, panD, halfPanD, floorT, wallT, wallH, lipD,
    handleLen, brushW, brushBlockH, brushBlockD, bristleH, brushPivotY,
    hasHoodedWindbreak
  });

  const matPan = makeMat('mat_dustpan_enamel', 'primary_surface', {
    color: pal.pan, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_lip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matBristle = makeMat('mat_natural_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_leather_wrap', 'secondary_trim', {
    color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
  });
  const matGlow = makeMat('mat_dock_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_beech;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dustpan_enamel) matByName.mat_dustpan_enamel.color.set(p.pan);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_rubber_lip) matByName.mat_rubber_lip.color.set(p.rubber);
    if (matByName.mat_natural_bristle) matByName.mat_natural_bristle.color.set(p.bristle);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_dock_indicator) {
      matByName.mat_dock_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_dock_indicator, gHex, 0.20);
      setNightEmissive(matByName.mat_dock_indicator, gHex, 1.40);
    }
  });

  const floorProfile = [
    [-0.5, -0.5], [0.5, -0.5], [0.5, 0.32], [0.46, 0.5], [-0.46, 0.5], [-0.5, 0.32]
  ];
  const panFloorGeo = makeLoftSurface(
    [[0, L.floorT * 0.5, -L.halfPanD], [0, L.floorT * 0.5, L.halfPanD]],
    [
      { t: 0, profile: floorProfile, scaleX: L.panRearW, scaleY: L.floorT },
      { t: 1, profile: floorProfile, scaleX: L.panW, scaleY: L.floorT }
    ],
    { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const panFloor = markNamedPart(makeMesh('dustpan_floor', panFloorGeo, matPan));
  animGroup.add(panFloor);
  panFloorGeo.dispose();

  const lipGeo = makeBeveledExtrude(
    [
      [L.halfPanD - 0.014 * S, 0],
      [L.halfPanD + L.lipD, 0],
      [L.halfPanD + L.lipD, 0.004 * S],
      [L.halfPanD + 0.004 * S, L.floorT + 0.004 * S],
      [L.halfPanD - 0.014 * S, L.floorT + 0.004 * S]
    ],
    L.panW * 0.99,
    0.003 * S,
    { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }
  );
  const lipMesh = markNamedPart(makeMesh('dustpan_rubber_lip', lipGeo, matRubber));
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const trapRidgeGeo = makeRoundedBox(L.panW * 0.82, 0.010 * S, 0.016 * S, 0.004 * S, 2, roleProfile.smoothness);
  const trapRidge = makeMesh('dustpan_trap_ridge', trapRidgeGeo, matPan);
  trapRidge.position.set(0, L.floorT + 0.003 * S, L.halfPanD * 0.38);
  animGroup.add(trapRidge);
  trapRidgeGeo.dispose();

  const sideWallPts = [
    [-L.halfPanD, 0.002 * S],
    [L.halfPanD - 0.008 * S, 0.002 * S],
    [L.halfPanD - 0.012 * S, 0.022 * S],
    [L.halfPanD * 0.25, L.wallH * 0.72],
    [-L.halfPanD * 0.20, L.wallH],
    [-L.halfPanD, L.wallH]
  ];
  const sideWallGeo = makeBeveledExtrude(sideWallPts, L.wallT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const wallYaw = Math.atan2((L.panW - L.panRearW) * 0.5, L.panD);
  for (const sx of [-1, 1]) {
    const wall = markNamedPart(makeMesh(`dustpan_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matPan));
    wall.position.set(sx * ((L.panW + L.panRearW) * 0.25 - L.wallT * 0.35), 0, 0);
    wall.rotation.y = sx * wallYaw;
    animGroup.add(wall);
  }
  sideWallGeo.dispose();

  const backWallGeo = makeRoundedBox(L.panRearW - L.wallT * 0.4, L.wallH, L.wallT * 1.15, 0.005 * S, 2, roleProfile.smoothness);
  const backWall = markNamedPart(makeMesh('dustpan_back_wall', backWallGeo, matPan));
  backWall.position.set(0, L.wallH * 0.5 + 0.002 * S, -L.halfPanD + L.wallT * 0.55);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const rimPts = [
    [L.panW * 0.5 - L.wallT * 0.35, 0.021 * S, L.halfPanD - 0.012 * S],
    [L.panW * 0.478, L.wallH * 0.72, L.halfPanD * 0.25],
    [L.panRearW * 0.5 + 0.004 * S, L.wallH, -L.halfPanD * 0.20],
    [L.panRearW * 0.5 - L.wallT * 0.25, L.wallH, -L.halfPanD + L.wallT * 0.5],
    [-L.panRearW * 0.5 + L.wallT * 0.25, L.wallH, -L.halfPanD + L.wallT * 0.5],
    [-L.panRearW * 0.5 - 0.004 * S, L.wallH, -L.halfPanD * 0.20],
    [-L.panW * 0.478, L.wallH * 0.72, L.halfPanD * 0.25],
    [-L.panW * 0.5 + L.wallT * 0.35, 0.021 * S, L.halfPanD - 0.012 * S]
  ];
  const rRim = 0.0085 * S;
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, rRim, 28, 10, { profile: 'round' }));
  const rimMesh = markNamedPart(makeMesh('dustpan_rolled_rim', rimGeo, matHardware));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const heelPadGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.036 * S, 0.004 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`dustpan_heel_pad_${sx > 0 ? 'l' : 'r'}`, heelPadGeo, matRubber);
    pad.position.set(sx * (L.panRearW * 0.34), 0.005 * S, -L.halfPanD + 0.030 * S);
    animGroup.add(pad);
  }
  heelPadGeo.dispose();

  const panFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.034 * S, 0.008 * S, 2, roleProfile.smoothness));
  const panFerrule = markNamedPart(makeMesh('dustpan_handle_ferrule', panFerruleGeo, matHardware));
  panFerrule.position.set(0, L.wallH * 0.62, -L.halfPanD - 0.006 * S);
  animGroup.add(panFerrule);
  panFerruleGeo.dispose();

  const rRivet = 0.0065 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rvOut = makeMesh(`dustpan_ferrule_rivet_out_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    rvOut.position.set(sx * 0.022 * S, L.wallH * 0.62, -L.halfPanD - 0.021 * S);
    const rvIn = makeMesh(`dustpan_ferrule_rivet_in_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    rvIn.position.set(sx * 0.022 * S, L.wallH * 0.62, -L.halfPanD + L.wallT + 0.004 * S);
    animGroup.add(rvOut, rvIn);
  }

  const panHandlePts = [
    [0, L.wallH * 0.62, -L.halfPanD - 0.004 * S],
    [0, L.wallH * 0.72, -L.halfPanD - L.handleLen * 0.38],
    [0, L.wallH * 0.80, -L.halfPanD - L.handleLen * 0.75],
    [0, L.wallH * 0.82, -L.halfPanD - L.handleLen]
  ];
  const panHandleRadii = [0.015 * S, 0.018 * S, 0.020 * S, 0.016 * S];
  const panHandleGeo = makeTaperedTube(panHandlePts, panHandleRadii, 16, 12, {
    profile: 'round', aspect: 0.78, normalHint: [0, 1, 0]
  });
  const panHandle = markNamedPart(makeMesh('dustpan_handle_grip', panHandleGeo, matWood));
  animGroup.add(panHandle);
  panHandleGeo.dispose();

  const panEndCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.008 * S, 2, roleProfile.smoothness));
  const panEndCap = makeMesh('dustpan_handle_endcap', panEndCapGeo, matHardware);
  panEndCap.position.set(0, L.wallH * 0.82, -L.halfPanD - L.handleLen - 0.004 * S);
  animGroup.add(panEndCap);
  panEndCapGeo.dispose();

  const rHangLoop = 0.018 * S;
  const hangRingGeo = new THREE.TorusGeometry(rHangLoop, 0.0042 * S, 8, 16);
  const panHangRing = makeMesh('dustpan_hang_ring', hangRingGeo, matHardware);
  panHangRing.rotation.x = Math.PI * 0.5;
  panHangRing.position.set(0, L.wallH * 0.82, -L.halfPanD - L.handleLen - 0.024 * S);
  animGroup.add(panHangRing);

  const clipZ = -L.halfPanD - L.handleLen * 0.44;
  const clipBaseY = L.wallH * 0.74;
  const clipTargetY = L.brushPivotY + 0.056 * S;
  for (const sx of [-1, 1]) {
    const clipPts = [
      [sx * 0.012 * S, clipBaseY - 0.004 * S, clipZ],
      [sx * 0.024 * S, clipBaseY + 0.020 * S, clipZ],
      [sx * 0.022 * S, clipTargetY, clipZ],
      [sx * 0.013 * S, clipTargetY + 0.014 * S, clipZ]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPts, 0.0052 * S, 12, 8, { profile: 'strap', widthHint: [0, 0, 1] }));
    const clip = makeMesh(`dustpan_snap_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matHardware);
    animGroup.add(clip);
    clipGeo.dispose();
  }

  const dockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.030 * S, 0.004 * S, 2, roleProfile.smoothness));
  const dockBezel = makeMesh('dustpan_dock_bezel', dockBezelGeo, matHardware);
  dockBezel.position.set(0, L.wallH * 0.78 + 0.012 * S, -L.halfPanD - L.handleLen * 0.74);
  animGroup.add(dockBezel);
  dockBezelGeo.dispose();

  const dockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const dockGem = markNamedPart(makeMesh('dustpan_dock_gem', dockGemGeo, matGlow, false));
  dockGem.position.set(0, L.wallH * 0.78 + 0.020 * S, -L.halfPanD - L.handleLen * 0.74);
  animGroup.add(dockGem);
  dockGemGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_artisan_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SWEEP CO.', w * 0.5, h * 0.70, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('dustpan_rear_badge', backWall, matMakerDecal, [0.095 * S, 0.044 * S], {
    face: '-z',
    offsetUV: [0.088 * S, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  let lidOffset = null;
  if (L.hasHoodedWindbreak) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.wallH, -L.halfPanD + L.wallT * 0.5], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-75, 0] },
      defaultOpenRatio: brushDeploy * 0.45
    }));
    lidOffset = makeOffsetGroup(lidPivot, 'hood_open_offset', { rot: [-brushDeploy * 0.42, 0, 0] });

    const hoodD = L.panD * 0.34;
    const hoodPts = [
      [0, -0.004 * S],
      [hoodD, -0.004 * S],
      [hoodD, 0.008 * S],
      [hoodD * 0.52, 0.022 * S],
      [0.012 * S, 0.020 * S],
      [0, 0.006 * S]
    ];
    const hoodGeo = makeBeveledExtrude(hoodPts, L.panRearW - L.wallT * 0.5, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    });
    const hoodMesh = markNamedPart(makeMesh('dustpan_windbreak_hood', hoodGeo, matPan));
    lidOffset.add(hoodMesh);
    hoodGeo.dispose();

    const hoodLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panRearW - L.wallT * 0.3, 0.014 * S, 0.016 * S, 0.004 * S, 2, roleProfile.smoothness));
    const hoodLip = makeMesh('dustpan_hood_front_lip', hoodLipGeo, matHardware);
    hoodLip.position.set(0, 0.003 * S, hoodD + 0.002 * S);
    lidOffset.add(hoodLip);
    hoodLipGeo.dispose();

    const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 10);
    for (const sx of [-1, 1]) {
      const kn = makeMesh(`dustpan_hood_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
      kn.rotation.z = Math.PI * 0.5;
      kn.position.set(sx * (L.panRearW * 0.32), 0, 0);
      lidOffset.add(kn);
    }
    knuckleGeo.dispose();
  }

  const brushSlidePivot = markNamedPart(mountPivotAtLocal('drawer_brush_pivot', animGroup, [0, L.brushPivotY, 0.032 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.24 * S] },
    defaultOpenRatio: brushDeploy
  }));
  const brushOffset = makeOffsetGroup(brushSlidePivot, 'brush_deploy_offset', {
    rot: [0, brushDeploy * 0.18, 0],
    pos: [0, -brushDeploy * 0.011 * S, brushDeploy * 0.21 * S]
  });

  const blockGeo = makeRoundedBox(L.brushW, L.brushBlockH, L.brushBlockD, 0.011 * S, 3, 2.4);
  const brushBlock = markNamedPart(makeMesh('brush_wooden_block', blockGeo, matWood));
  brushBlock.position.set(0, L.brushBlockH * 0.5, 0);
  brushOffset.add(brushBlock);
  blockGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brushW * 0.78, 0.008 * S, L.brushBlockD * 0.54, 0.003 * S, 2, roleProfile.smoothness));
  const spinePlate = makeMesh('brush_spine_plate', spineGeo, matHardware);
  spinePlate.position.set(0, L.brushBlockH + 0.002 * S, 0);
  brushOffset.add(spinePlate);
  spineGeo.dispose();

  for (const [idx, rx] of [[1, -L.brushW * 0.28], [2, 0], [3, L.brushW * 0.28]]) {
    const rv = makeMesh(`brush_spine_rivet_${idx}`, rivetGeo, matHardware);
    rv.position.set(rx, L.brushBlockH + 0.007 * S, 0);
    brushOffset.add(rv);
  }
  rivetGeo.dispose();

  mountSurfaceDecal('brush_top_badge', spinePlate, matMakerDecal, [L.brushW * 0.44, L.brushBlockD * 0.36], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: brushOffset
  });

  const collarGeo = makeRoundedBox(L.brushW * 0.96, 0.014 * S, L.brushBlockD * 0.88, 0.005 * S, 2, roleProfile.smoothness);
  const bristleCollar = makeMesh('brush_bristle_collar', collarGeo, matLeather);
  bristleCollar.position.set(0, -0.002 * S, 0);
  brushOffset.add(bristleCollar);
  collarGeo.dispose();

  const coreBristleGeo = makeRoundedBox(L.brushW * 0.86, L.bristleH, L.brushBlockD * 0.68, 0.008 * S, {
    segments: 2, smoothness: 2.3, taper: 0.84, taperAnchor: 'bottom'
  });
  const coreBristle = markNamedPart(makeMesh('brush_bristle_core', coreBristleGeo, matBristle));
  coreBristle.position.set(0, -L.bristleH * 0.5 + 0.004 * S, 0);
  brushOffset.add(coreBristle);
  coreBristleGeo.dispose();

  const tuftCount = 5;
  const tuftW = (L.brushW * 0.88) / tuftCount;
  const tuftGeo = makeRoundedBox(tuftW * 0.88, L.bristleH + 0.002 * S, L.brushBlockD * 0.36, 0.006 * S, {
    segments: 2, smoothness: 2.3, taper: 0.80, taperAnchor: 'bottom'
  });
  for (let i = 0; i < tuftCount; i++) {
    const tx = -L.brushW * 0.44 + tuftW * (i + 0.5);
    for (const [rowTag, rz] of [['f', L.brushBlockD * 0.22], ['b', -L.brushBlockD * 0.22]]) {
      const tuft = makeMesh(`brush_tuft_${rowTag}_${i + 1}`, tuftGeo, matBristle);
      tuft.position.set(tx, -L.bristleH * 0.5 + 0.003 * S, rz);
      tuft.rotation.set(
        (rowTag === 'f' ? 0.05 : -0.05) + (rand() - 0.5) * 0.05,
        (rand() - 0.5) * 0.08,
        (rand() - 0.5) * 0.06
      );
      brushOffset.add(tuft);
    }
  }
  tuftGeo.dispose();

  const brushFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.032 * S, 0.007 * S, 2, roleProfile.smoothness));
  const brushFerrule = makeMesh('brush_handle_ferrule', brushFerruleGeo, matHardware);
  brushFerrule.position.set(0, L.brushBlockH * 0.72, -L.brushBlockD * 0.5 - 0.004 * S);
  brushOffset.add(brushFerrule);
  brushFerruleGeo.dispose();

  const brushHandlePts = [
    [0, L.brushBlockH * 0.74, -L.brushBlockD * 0.48],
    [0, L.brushBlockH + 0.026 * S, -L.halfPanD * 0.82],
    [0, 0.056 * S, -L.halfPanD - L.handleLen * 0.44 - 0.032 * S],
    [0, 0.058 * S, -L.halfPanD - L.handleLen * 0.92 - 0.032 * S]
  ];
  const brushHandleRadii = [0.013 * S, 0.014 * S, 0.016 * S, 0.014 * S];
  const brushHandleGeo = makeTaperedTube(brushHandlePts, brushHandleRadii, 18, 12, {
    profile: 'round', aspect: 0.82, normalHint: [0, 1, 0]
  });
  const brushHandle = markNamedPart(makeMesh('brush_handle_grip', brushHandleGeo, matWood));
  brushOffset.add(brushHandle);
  brushHandleGeo.dispose();

  const brushWrapGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.048 * S, 0.009 * S, 2, roleProfile.smoothness);
  const brushWrap = makeMesh('brush_handle_leather_wrap', brushWrapGeo, matLeather);
  brushWrap.position.set(0, 0.057 * S, -L.halfPanD - L.handleLen * 0.68 - 0.032 * S);
  brushOffset.add(brushWrap);
  brushWrapGeo.dispose();

  const brushEndCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, 0.020 * S, 0.007 * S, 2, roleProfile.smoothness));
  const brushEndCap = makeMesh('brush_handle_endcap', brushEndCapGeo, matHardware);
  brushEndCap.position.set(0, 0.058 * S, -L.halfPanD - L.handleLen * 0.94 - 0.032 * S);
  brushOffset.add(brushEndCap);
  brushEndCapGeo.dispose();

  const brushHangRing = makeMesh('brush_hang_ring', hangRingGeo, matHardware);
  brushHangRing.rotation.x = Math.PI * 0.5;
  brushHangRing.position.set(0, 0.058 * S, -L.halfPanD - L.handleLen * 0.94 - 0.050 * S);
  brushOffset.add(brushHangRing);
  hangRingGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.floorT + 0.016 * S, L.halfPanD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket(
    'top_stack',
    lidOffset || animGroup,
    lidOffset ? [0, 0.024 * S, L.panD * 0.16] : [0, L.wallH + 0.008 * S, -L.halfPanD * 0.65],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addAutoCollider(animGroup, {
    name: 'col_dustpan_set',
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