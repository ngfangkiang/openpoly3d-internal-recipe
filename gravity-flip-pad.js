// Asset: gravity_flip_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal chamfered gravity-inverter floor pad with kinetic lifting platter,
// spinning faceted graviton core, polarity override lever, rear conduit box, and modular stabilizer pylons.

export const meta = {
  id: 'gravity_flip_pad',
  name: 'Gravity Flip Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_trigger', 'gravity_inverter', 'customizable_colorway'],
  sceneTags: ['gameplay', 'trigger', 'gravity', 'pad', 'scifi', 'platformer', 'trap', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the lifting emitter platter for player standing, pickups, or trigger props',
    vfx_origin: 'Emitter core center for anti-gravity beam and vertical inversion particle VFX',
    port_power: 'Rear armored power conduit port on the -Z junction housing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_cyan',
      options: ['orbital_cyan', 'hazard_amber', 'void_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.96,
      max: 1.68,
      step: 0.06
    },
    stabilizerCount: {
      type: 'select',
      group: 'structure',
      default: '4',
      options: ['4', '2', '0']
    },
    triggered: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Gravity Pad',
      values: { colorway: 'orbital_cyan', accentColor: '', padDiameter: 1.32, stabilizerCount: '4', triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Pad',
      values: { colorway: 'hazard_amber', accentColor: '', padDiameter: 0.96, stabilizerCount: '0', triggered: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Void Inverter',
      values: { colorway: 'void_magenta', accentColor: '', padDiameter: 1.68, stabilizerCount: '4', triggered: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Pulse',
      values: { colorway: 'orbital_cyan', accentColor: '#00E5FF', padDiameter: 1.38, stabilizerCount: '4', triggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Pylon Hazard Pad',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', padDiameter: 1.20, stabilizerCount: '2', triggered: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'jump_boost_pad',
    'laser_tripwire_emitter',
    'polarity_wall_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_cyan', 'hazard_amber', 'void_magenta'], 'orbital_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padDiameter = clamp(options.padDiameter, 0.96, 1.68, 1.32);
  const stabilizerCount = pick(String(options.stabilizerCount ?? '4'), ['4', '2', '0'], '4');
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, padDiameter, stabilizerCount, triggered, nightMode, scale: scaleVal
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
    orbital_cyan: {
      body: '#485466',
      trim: '#2A303A',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      core: '#00E5FF',
      grip: '#2F6FD6',
      decalBg: '#1C2430'
    },
    hazard_amber: {
      body: '#5A554C',
      trim: '#2B2D33',
      metal: '#AAB4BE',
      brass: '#E2A83B',
      core: '#FF9E2C',
      grip: '#D9532F',
      decalBg: '#24221E'
    },
    void_magenta: {
      body: '#413B56',
      trim: '#23202E',
      metal: '#B2B8CC',
      brass: '#CFA05A',
      core: '#FF3B6B',
      grip: '#9B42F5',
      decalBg: '#1D1829'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rPad = (padDiameter * 0.5) * S;
  const footH = 0.026 * S;
  const plinthH = 0.115 * S;
  const collarH = 0.038 * S;
  const rCollarOuter = rPad * 0.80;
  const rCollarInner = rPad * 0.67;
  const rPlate = rPad * 0.645;
  const plateH = 0.044 * S;
  const plateRestY = footH + plinthH + 0.006 * S;
  const plateLiftMax = 0.072 * S;
  const rCore = Math.min(0.115 * S, rPlate * 0.27);
  const coreY = plateH + 0.056 * S;
  const rPort = 0.038 * S;
  const pylonNum = Number(stabilizerCount);

  const L = strictLayout({
    S,
    rPad,
    footH,
    plinthH,
    collarH,
    rCollarOuter,
    rCollarInner,
    rPlate,
    plateH,
    plateRestY,
    plateLiftMax,
    rCore,
    coreY,
    rPort,
    pylonNum
  });

  const smoothVal = Math.max(2.15, Math.min(2.60, roleProfile.smoothness || 2.35));

  const matBody = makeMat('mat_pad_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_pad_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.46,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#A8E4FF',
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    renderOrder: 6
  });
  const matCore = makeMat('mat_pad_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : (0.32 + triggered * 0.48),
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32 + triggered * 0.48,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    const trigVal = clamp(applied.triggered, 0.0, 1.0, 0.0);
    if (matByName.mat_pad_body) matByName.mat_pad_body.color.set(p.body);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_brass) matByName.mat_pad_brass.color.set(p.brass);
    if (matByName.mat_pad_grip) matByName.mat_pad_grip.color.set(p.grip);
    if (matByName.mat_pad_core) {
      matByName.mat_pad_core.color.set(cHex);
      setDayEmissive(matByName.mat_pad_core, cHex, 0.32 + trigVal * 0.48);
      setNightEmissive(matByName.mat_pad_core, cHex, 1.45);
    }
  });

  // 1. Primary Octagonal Plinth Base + Heavy Rubber Bumper Feet
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i + 0.5) * (Math.PI / 4);
    octPts.push([Math.cos(ang) * L.rPad, Math.sin(ang) * L.rPad]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.018 * S, {
    axis: 'y',
    cornerRadius: 0.032 * S,
    cornerSegments: 2,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('pad_base_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.20 * S, L.footH + 0.014 * S, 0.14 * S, 0.012 * S, 1, smoothVal);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fDist = L.rPad * 0.88;
    const foot = makeMesh(`pad_bumper_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(ang) * fDist, (L.footH + 0.014 * S) * 0.5, Math.sin(ang) * fDist);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Stepped Watertight Emitter Collar Ring (seated cleanly above plinth)
  const collarPairs = [
    [0, 0],
    [L.rCollarOuter, 0],
    [L.rCollarOuter, L.collarH * 0.62],
    [L.rCollarOuter - 0.022 * S, L.collarH],
    [L.rCollarInner + 0.012 * S, L.collarH],
    [L.rCollarInner, L.collarH * 0.55],
    [L.rCollarInner, 0.010 * S],
    [0, 0.010 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarPairs, lodSeg(24, 16), null, 32));
  const collarMesh = markNamedPart(makeMesh('pad_emitter_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.footH + L.plinthH - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 8 Perimeter Brass Fastener Rivets on the Collar
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const rRivetRing = (L.rCollarOuter + L.rCollarInner) * 0.5;
  for (let i = 0; i < 8; i++) {
    const ang = i * (Math.PI * 0.25);
    const rv = makeMesh(`pad_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * rRivetRing, L.footH + L.plinthH + L.collarH - 0.006 * S, Math.sin(ang) * rRivetRing);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 3. Forward (+Z) Directional Entry Ramp & Guide Pips
  const rampW = Math.min(0.46 * S, L.rPad * 0.68);
  const rampD = 0.14 * S;
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-rampW * 0.5, 0], [rampW * 0.5, 0], [rampW * 0.36, rampD], [-rampW * 0.36, rampD]],
    L.plinthH * 0.68, 0.012 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const rampMesh = markNamedPart(makeMesh('pad_front_entry_ramp', rampGeo, matTrim));
  rampMesh.position.set(0, L.footH + L.plinthH * 0.34, L.rPad * 0.89);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const pipGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  for (const [idx, sx] of [[-1, -1], [1, 1]].entries()) {
    const pip = makeMesh(`pad_front_pip_${idx + 1}`, pipGeo, matCore, false);
    pip.position.set(sx[0] * rampW * 0.22, L.footH + L.plinthH * 0.68 + 0.006 * S, L.rPad * 0.94);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 4. Rear (-Z) Power Junction Box + Louvers + Cable Port + Spec Decal (Back-3/4 Polish)
  const jBoxW = 0.36 * S;
  const jBoxH = L.plinthH * 0.84;
  const jBoxD = 0.15 * S;
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.014 * S, 1, smoothVal));
  const jBoxMesh = markNamedPart(makeMesh('pad_rear_junction_box', jBoxGeo, matTrim));
  jBoxMesh.position.set(0, L.footH + jBoxH * 0.5, -L.rPad * 0.92);
  animGroup.add(jBoxMesh);
  jBoxGeo.dispose();

  const louverGeo = makeRoundedBox(jBoxW * 0.72, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`pad_rear_louver_${i + 1}`, louverGeo, matMetal);
    lv.position.set(0, L.footH + jBoxH * (0.28 + i * 0.22), -L.rPad * 0.92 - jBoxD * 0.48);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const portPairs = [
    [0, 0],
    [L.rPort * 1.15, 0],
    [L.rPort * 1.15, 0.022 * S],
    [L.rPort * 0.85, 0.036 * S],
    [L.rPort * 0.65, 0.036 * S],
    [0, 0.020 * S]
  ];
  const portGeo = makeLatheProfile(portPairs, lodSeg(14, 10), null, 30);
  const portMesh = markNamedPart(makeMesh('pad_rear_power_port', portGeo, matBrass));
  portMesh.rotation.x = -Math.PI * 0.5;
  portMesh.position.set(-jBoxW * 0.32, L.footH + jBoxH * 0.52, -L.rPad * 0.92 - jBoxD * 0.44);
  animGroup.add(portMesh);
  portGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_pad_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('G-INV 9.81', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HIGH FLUX ZONE', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('pad_rear_spec_decal', jBoxMesh, matRearPlate, [jBoxW * 0.62, jBoxH * 0.56], {
    face: '-z',
    offsetUV: [0.04 * S, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Kinetic Lifting Emitter Platter (prismatic_slide along +Y, Zeroed Rest Pose)
  const platePivot = markNamedPart(mountPivotAtLocal('drawer_plate_pivot', animGroup, [0, L.plateRestY, 0], {
    role: 'emitter_plate_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.plateLiftMax] },
    defaultOpenRatio: triggered
  }));
  const plateOffset = makeOffsetGroup(platePivot, 'plate_lift_offset', {
    rot: [0, 0, 0],
    pos: [0, triggered * L.plateLiftMax, 0]
  });

  // Hydraulic Telescoping Column beneath Platter (embedded into base plinth so lift never floats)
  const liftColumnGeo = makeLatheProfile([
    [0, -L.plateLiftMax - 0.03 * S],
    [L.rPlate * 0.36, -L.plateLiftMax - 0.03 * S],
    [L.rPlate * 0.36, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 12), null, 30);
  const liftColumn = makeMesh('pad_lift_column', liftColumnGeo, matTrim);
  plateOffset.add(liftColumn);
  liftColumnGeo.dispose();

  // Main Sculpted Emitter Platter Disk (watertight Lathe)
  const platePairs = [
    [0, 0],
    [L.rPlate, 0],
    [L.rPlate, L.plateH * 0.68],
    [L.rPlate - 0.022 * S, L.plateH],
    [0, L.plateH]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile(platePairs, lodSeg(28, 18), null, 30));
  const plateMesh = markNamedPart(makeMesh('pad_emitter_plate', plateGeo, matBody));
  plateOffset.add(plateMesh);
  plateGeo.dispose();

  // Outer Glowing Flux Ring inlaid on the Platter Edge
  const fluxRingGeo = new THREE.TorusGeometry(L.rPlate * 0.88, 0.011 * S, 8, lodSeg(28, 18));
  const fluxRing = markNamedPart(makeMesh('pad_flux_ring', fluxRingGeo, matCore, false));
  fluxRing.rotation.x = Math.PI * 0.5;
  fluxRing.position.set(0, L.plateH + 0.004 * S, 0);
  plateOffset.add(fluxRing);
  fluxRingGeo.dispose();

  // 4 Radial Coil Struts bridging Outer Rim to Core Pedestal
  const ribLen = L.rPlate * 0.50;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, ribLen, 0.005 * S, 1, 2.3));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
    const midR = L.rPlate * 0.56;
    const rib = makeMesh(`pad_coil_rib_${i + 1}`, ribGeo, matMetal);
    rib.position.set(Math.cos(ang) * midR, L.plateH + 0.005 * S, Math.sin(ang) * midR);
    rib.rotation.y = -ang + Math.PI * 0.5;
    plateOffset.add(rib);
  }
  ribGeo.dispose();

  // 512x512 Circular Top Gravity-Flip Chevron Decal (clipCircle + shape: 'circle')
  const matTopChevron = makeCanvasDecal('mat_pad_chevron_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    // Outer dashed orbital ring
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 10;
    ctx2d.setLineDash([24, 14]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Inner solid precision ring
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();

    // Twin Gravity Flip Up/Down Chevrons (Front/Back symmetry)
    ctx2d.fillStyle = coreHex;
    const drawChevron = (yPos, dir) => {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, yPos + dir * 48);
      ctx2d.lineTo(cx + 68, yPos - dir * 10);
      ctx2d.lineTo(cx + 42, yPos - dir * 10);
      ctx2d.lineTo(cx, yPos + dir * 24);
      ctx2d.lineTo(cx - 42, yPos - dir * 10);
      ctx2d.lineTo(cx - 68, yPos - dir * 10);
      ctx2d.closePath();
      ctx2d.fill();
    };
    drawChevron(cy - 110, -1);
    drawChevron(cy + 110, 1);

    // Side polarity ticks & label
    ctx2d.fillStyle = '#E8F1FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAV', cx - 128, cy, 88);
    ctx2d.fillText('FLIP', cx + 128, cy, 88);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.14,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const decalDiam = L.rPlate * 1.56;
  mountSurfaceDecal('pad_top_chevron_decal', plateMesh, matTopChevron, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plateOffset
  });

  // 6. Central Graviton Energy Core (core_pivot, role: 'energy_core')
  const pedestalPairs = [
    [0, 0],
    [L.rCore * 1.28, 0],
    [L.rCore * 1.12, 0.024 * S],
    [L.rCore * 0.78, 0.036 * S],
    [0, 0.036 * S]
  ];
  const pedestalGeo = makeLatheProfile(pedestalPairs, lodSeg(16, 12), null, 30);
  const pedestalMesh = makeMesh('pad_core_pedestal', pedestalGeo, matMetal);
  pedestalMesh.position.set(0, L.plateH - 0.006 * S, 0);
  plateOffset.add(pedestalMesh);
  pedestalGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plateOffset, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 1.2 }
  }));

  const coreStemGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rCore * 0.26, -0.032 * S],
    [L.rCore * 0.32, 0.0],
    [0, 0.0]
  ], 10, null, 30);
  const coreStem = makeMesh('pad_core_stem', coreStemGeo, matBrass);
  corePivot.add(coreStem);
  coreStemGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)));
  const coreCrystal = markNamedPart(makeMesh('pad_graviton_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(1.0, 0.72, 1.0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const gimbalGeo = new THREE.TorusGeometry(L.rCore * 0.92, 0.012 * S, 8, lodSeg(20, 14));
  const gimbalRing = makeMesh('pad_core_gimbal', gimbalGeo, matBrass);
  gimbalRing.rotation.x = Math.PI * 0.5;
  corePivot.add(gimbalRing);
  gimbalGeo.dispose();

  // Protective Containment Glass Dome over Core (FrontSide, depthWrite: false)
  const domeGeo = new THREE.SphereGeometry(L.rCore * 1.14, lodSeg(18, 12), lodSeg(10, 8), 0, Math.PI * 2, 0, Math.PI * 0.52);
  const domeMesh = markNamedPart(makeMesh('pad_core_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.plateH + 0.022 * S, 0);
  plateOffset.add(domeMesh);
  domeGeo.dispose();

  // 7. Side (+X) Polarity Override Lever Box (Asymmetric Hero Focal Affordance + lever_pivot)
  const ctrlW = 0.14 * S;
  const ctrlH = L.plinthH * 0.96;
  const ctrlD = 0.24 * S;
  const ctrlGeo = bakeConvexEdgeHighlight(makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.022 * S, 0.034 * S, 0.010 * S, { upAxis: '+x' }));
  const ctrlMesh = markNamedPart(makeMesh('pad_polarity_console', ctrlGeo, matMetal));
  ctrlMesh.position.set(L.rPad * 0.92, L.footH + ctrlH * 0.5, 0);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rPad * 0.92 + ctrlW * 0.36, L.footH + ctrlH * 0.56, 0], {
    role: 'polarity_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [(triggered - 0.5) * 1.15, 0, 0]
  });

  const leverHubGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const leverHub = makeMesh('pad_lever_hub', leverHubGeo, matBrass);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverLen = 0.16 * S;
  makeStrutBetween('pad_lever_shaft', [0, 0, 0], [0.045 * S, leverLen, 0], [0.014 * S, 0.011 * S], matMetal, {
    embed: 0.012 * S,
    radialSeg: 10,
    parent: leverOffset
  });

  const gripGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.026 * S, -0.022 * S],
    [0.032 * S, 0],
    [0.026 * S, 0.022 * S],
    [0, 0.028 * S]
  ], 12, null, 30);
  const gripMesh = markNamedPart(makeMesh('pad_lever_grip', gripGeo, matGrip));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0.045 * S, leverLen, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 8. Structural Knob: Modular Gravity Stabilizer Pylons (4 / 2 / 0)
  if (L.pylonNum > 0) {
    const pylonAngles = L.pylonNum === 4
      ? [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25]
      : [Math.PI * 0.75, -Math.PI * 0.75];

    const pH = 0.26 * S;
    const pW = 0.145 * S;
    const pD = 0.135 * S;
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW, pH, pD, 0.018 * S, 1, smoothVal, 0.84));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.96, 0.044 * S, pD * 0.96, 0.012 * S, 1, 2.3));
    const barGeo = makeRoundedBox(0.028 * S, pH * 0.54, 0.022 * S, 0.006 * S, 1, 2.2);

    for (const [pIdx, ang] of pylonAngles.entries()) {
      const pDist = L.rPad * 0.85;
      const px = Math.cos(ang) * pDist;
      const pz = Math.sin(ang) * pDist;
      const rotY = -ang + Math.PI * 0.5;

      const pylonGroup = K.makeGroup(`pad_stabilizer_${pIdx + 1}`);
      pylonGroup.position.set(px, L.footH + L.plinthH - 0.020 * S, pz);
      pylonGroup.rotation.y = rotY;
      animGroup.add(pylonGroup);

      const pBody = makeMesh(`pad_pylon_body_${pIdx + 1}`, pylonGeo, matBody);
      pBody.position.set(0, pH * 0.5, 0);
      pylonGroup.add(pBody);

      const pCap = makeMesh(`pad_pylon_cap_${pIdx + 1}`, capGeo, matMetal);
      pCap.position.set(0, pH + 0.012 * S, 0);
      pylonGroup.add(pCap);

      // Inward-facing glowing polarity emitter bar
      const pBar = makeMesh(`pad_pylon_glow_${pIdx + 1}`, barGeo, matCore, false);
      pBar.position.set(0, pH * 0.52, -pD * 0.44);
      pylonGroup.add(pBar);

      // Curved power conduit bridging Pylon to Main Emitter Collar
      const innerR = L.rCollarOuter - 0.014 * S;
      const conduitPts = [
        [px * 0.96, L.footH + L.plinthH + 0.08 * S, pz * 0.96],
        [Math.cos(ang) * (pDist - 0.06 * S), L.footH + L.plinthH + 0.075 * S, Math.sin(ang) * (pDist - 0.06 * S)],
        [Math.cos(ang) * innerR, L.footH + L.plinthH + 0.012 * S, Math.sin(ang) * innerR]
      ];
      const conduitGeo = makeTaperedTube(conduitPts, [0.020 * S, 0.018 * S, 0.020 * S], 8, 8);
      const conduit = makeMesh(`pad_pylon_conduit_${pIdx + 1}`, conduitGeo, matTrim);
      animGroup.add(conduit);
      conduitGeo.dispose();
    }
    pylonGeo.dispose();
    capGeo.dispose();
    barGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', plateOffset, [0, L.plateH + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_origin', plateOffset, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'vfx_thruster']
  });
  addSocket('port_power', animGroup, [-jBoxW * 0.32, L.footH + jBoxH * 0.52, -L.rPad * 0.92 - jBoxD * 0.62], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, collarMesh, jBoxMesh], {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(plateMesh, {
    name: 'col_pad_plate',
    type: 'box',
    parentNode: plateOffset,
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