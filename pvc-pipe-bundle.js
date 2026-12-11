// Asset: pvc_pipe_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Staggered bell-end hollow PVC pipe pyramid on timber dunnage skids with rubber chocks, steel tension straps, end caps, shipping placard & night safety beacon.

export const meta = {
  id: 'pvc_pipe_bundle',
  name: 'PVC Pipe Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'resource_bundle', 'customizable_colorway'],
  sceneTags: ['pvc', 'pipe', 'bundle', 'plumbing', 'construction', 'industrial', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex saddle of the strapped pipe bundle for stacking tools or small crates',
    pipe_port_1: 'Right-end (+X) primary hollow pipe mouth for conduit coupling or inspection',
    pipe_port_2: 'Left-end (-X) primary hollow pipe mouth for conduit coupling or inspection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'schedule_40_white',
      options: ['schedule_40_white', 'conduit_gray', 'water_main_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.20,
      max: 2.40,
      step: 0.10
    },
    stackLayers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasEndCaps: {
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
      label: 'Schedule 40 White Bundle',
      values: { colorway: 'schedule_40_white', accentColor: '', bundleLength: 1.85, stackLayers: 3, hasEndCaps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gray Conduit Stack',
      values: { colorway: 'conduit_gray', accentColor: '', bundleLength: 1.20, stackLayers: 2, hasEndCaps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Water Main Stack',
      values: { colorway: 'water_main_blue', accentColor: '', bundleLength: 2.40, stackLayers: 4, hasEndCaps: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Yard Conduit Bundle',
      values: { colorway: 'conduit_gray', accentColor: '#FF9E2C', bundleLength: 1.90, stackLayers: 3, hasEndCaps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncapped Blue Main Bundle',
      values: { colorway: 'water_main_blue', accentColor: '#00E5FF', bundleLength: 1.50, stackLayers: 3, hasEndCaps: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'timber_lumber_stack',
    'steel_rebar_bundle',
    'industrial_cable_reel',
    'construction_sawhorse'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['schedule_40_white', 'conduit_gray', 'water_main_blue'], 'schedule_40_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleLength = clamp(options.bundleLength, 1.20, 2.40, 1.85);
  const stackLayers = clampInt(options.stackLayers, 2, 4, 3);
  const hasEndCaps = options.hasEndCaps !== undefined ? Boolean(options.hasEndCaps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bundleLength, stackLayers, hasEndCaps, nightMode, scale: scaleVal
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
    schedule_40_white: { pipe: '#EAECEF', cap: '#E86A24', wood: '#9C6B3F', strap: '#B8C4D0', metal: '#3A414A', rubber: '#2E333B', beacon: '#FF9E2C', specCode: 'SCH-40' },
    conduit_gray:      { pipe: '#7A828E', cap: '#F2B83B', wood: '#6E4726', strap: '#525964', metal: '#3A414A', rubber: '#282C34', beacon: '#00E5FF', specCode: 'SCH-80' },
    water_main_blue:   { pipe: '#2F6FD6', cap: '#EEF5FB', wood: '#9C6B3F', strap: '#D4A24C', metal: '#3A414A', rubber: '#2E333B', beacon: '#3FB950', specCode: 'C900-WM' }
  };
  const pal = PALETTES[colorway] || PALETTES.schedule_40_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const pipeLen = bundleLength * S;
  const halfLen = pipeLen * 0.5;
  const rPipe = 0.066 * S;
  const rInner = 0.052 * S;
  const rBell = 0.073 * S;
  const bellLen = 0.115 * S;
  const boreDepth = 0.22 * S;
  const pitch = rBell * 2 + 0.004 * S;
  const rowStepY = pitch * 0.8660254;
  const skidH = 0.082 * S;
  const skidW = 0.098 * S;
  const bottomSpanZ = (stackLayers - 1) * pitch + rBell * 2;
  const skidD = bottomSpanZ + 0.16 * S;
  const skidX = halfLen * 0.62;
  const strapX = halfLen * 0.42;
  const chockW = 0.068 * S;
  const chockH = 0.072 * S;
  const chockZ = bottomSpanZ * 0.5 + chockW * 0.44;
  const yRow0 = skidH + rBell;
  const yTop = yRow0 + (stackLayers - 1) * rowStepY;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, pipeLen, halfLen, rPipe, rInner, rBell, bellLen, boreDepth,
    pitch, rowStepY, skidH, skidW, bottomSpanZ, skidD, skidX, strapX,
    chockW, chockH, chockZ, yRow0, yTop, stackLayers, hasEndCaps
  });

  const matPipe = makeMat('mat_pvc_pipe', 'primary_surface', {
    color: pal.pipe, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin', weathering: 'subtle'
  });
  const matCap = makeMat('mat_pvc_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.46, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matWood = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStrap = makeMat('mat_tension_strap', 'metal_hardware', {
    color: pal.strap, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matMetal = makeMat('mat_dark_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_rubber_chock', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.schedule_40_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pvc_pipe) matByName.mat_pvc_pipe.color.set(p.pipe);
    if (matByName.mat_pvc_cap) matByName.mat_pvc_cap.color.set(p.cap);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.wood);
    if (matByName.mat_tension_strap) matByName.mat_tension_strap.color.set(p.strap);
    if (matByName.mat_dark_hardware) matByName.mat_dark_hardware.color.set(p.metal);
    if (matByName.mat_rubber_chock) matByName.mat_rubber_chock.color.set(p.rubber);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.15);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.45);
    }
  });

  // 1. Timber Dunnage Skids, Steel End Brackets, Bolts & Anti-Roll Rubber Chocks
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.011 * S, 2, smoothK);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.014 * S, L.skidH * 0.86, 0.036 * S, 0.006 * S, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const chockPts = [
    [-L.chockW * 0.5, 0],
    [L.chockW * 0.5, 0],
    [L.chockW * 0.5, L.chockH * 0.28],
    [-L.chockW * 0.14, L.chockH],
    [-L.chockW * 0.5, L.chockH]
  ];
  const chockGeo = makeBeveledExtrude(chockPts, L.skidW * 0.86, 0.006 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  });

  for (const [sIdx, sx] of [-1, 1].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`dunnage_skid_${sideTag}`, skidGeo, matWood));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const bracket = makeMesh(`skid_bracket_${sideTag}_${fbTag}`, bracketGeo, matMetal);
      bracket.position.set(sx * L.skidX, L.skidH * 0.5, sz * (L.skidD * 0.5 - 0.014 * S));
      animGroup.add(bracket);

      for (const bx of [-1, 1]) {
        const bolt = makeMesh(`skid_bolt_${sIdx}_${fbTag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matStrap);
        bolt.position.set(sx * L.skidX + bx * (L.skidW * 0.28), L.skidH * 0.52, sz * (L.skidD * 0.5 + 0.006 * S));
        animGroup.add(bolt);
      }

      const chock = makeMesh(`rubber_chock_${sideTag}_${fbTag}`, chockGeo, matRubber);
      chock.position.set(sx * L.skidX, L.skidH - 0.006 * S, sz * L.chockZ);
      if (sz < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);
    }
  }
  skidGeo.dispose(); bracketGeo.dispose(); boltGeo.dispose(); chockGeo.dispose();

  // 2. Watertight Hollow PVC Pipe Geometry (Bell-End Hub on -Y -> -X, Spigot on +Y -> +X)
  const pipeProfile = [
    [0, -L.halfLen + L.boreDepth],
    [L.rInner, -L.halfLen + L.boreDepth],
    [L.rInner, -L.halfLen + 0.005 * S],
    [L.rInner + 0.005 * S, -L.halfLen],
    [L.rBell - 0.006 * S, -L.halfLen],
    [L.rBell, -L.halfLen + 0.006 * S],
    [L.rBell, -L.halfLen + L.bellLen],
    [L.rPipe, -L.halfLen + L.bellLen + 0.028 * S],
    [L.rPipe, L.halfLen - 0.006 * S],
    [L.rPipe - 0.006 * S, L.halfLen],
    [L.rInner + 0.005 * S, L.halfLen],
    [L.rInner, L.halfLen - 0.005 * S],
    [L.rInner, L.halfLen - L.boreDepth],
    [0, L.halfLen - L.boreDepth]
  ];
  const pipeGeo = makeLatheProfile(pipeProfile, lodSeg(16, 12), null, 38);

  const capProfile = [
    [0, 0],
    [L.rPipe + 0.011 * S, 0],
    [L.rPipe + 0.011 * S, 0.014 * S],
    [L.rPipe + 0.005 * S, 0.018 * S],
    [L.rPipe + 0.005 * S, 0.044 * S],
    [L.rPipe - 0.008 * S, 0.052 * S],
    [0, 0.052 * S]
  ];
  const endCapGeo = makeLatheProfile(capProfile, lodSeg(14, 10), null, 35);
  const gasketGeo = new THREE.TorusGeometry(L.rInner + 0.004 * S, 0.007 * S, 6, lodSeg(14, 10));

  let pipeIndex = 0;
  let rightPortPos = [L.halfLen, L.yRow0, 0];
  let leftPortPos = [-L.halfLen, L.yRow0, 0];

  for (let row = 0; row < L.stackLayers; row++) {
    const countInRow = L.stackLayers - row;
    const yPos = L.yRow0 + row * L.rowStepY;
    for (let col = 0; col < countInRow; col++) {
      pipeIndex++;
      const zPos = (col - (countInRow - 1) * 0.5) * L.pitch;
      const bellAtNegX = (row + col) % 2 === 0;
      const pipeMesh = makeMesh(`pvc_pipe_r${row + 1}_c${col + 1}`, pipeGeo, matPipe);
      pipeMesh.position.set(0, yPos, zPos);
      pipeMesh.rotation.z = bellAtNegX ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(pipeMesh);
      if (row === L.stackLayers - 1 && col === 0) {
        markNamedPart(pipeMesh);
        rightPortPos = [L.halfLen, yPos, zPos];
        leftPortPos = [-L.halfLen, yPos, zPos];
      }

      if (L.hasEndCaps) {
        const bellSideSign = bellAtNegX ? -1 : 1;
        const gasket = makeMesh(`pipe_gasket_${pipeIndex}`, gasketGeo, matRubber, false);
        gasket.rotation.y = Math.PI * 0.5;
        gasket.position.set(bellSideSign * (L.halfLen - 0.022 * S), yPos, zPos);
        animGroup.add(gasket);

        if ((row + col) % 2 === 0 || row === L.stackLayers - 1) {
          const capSign = -bellSideSign;
          const cap = makeMesh(`pipe_end_cap_${pipeIndex}`, endCapGeo, matCap);
          cap.position.set(capSign * (L.halfLen - 0.012 * S), yPos, zPos);
          cap.rotation.z = capSign > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
          animGroup.add(cap);
        }
      }
    }
  }
  pipeGeo.dispose(); endCapGeo.dispose(); gasketGeo.dispose();

  // 3. Perimeter Steel Tension Straps, Corner Protectors & Crimped Buckles
  const zBotOuter = (L.stackLayers - 1) * L.pitch * 0.5;
  const rWrap = L.rBell + 0.008 * S;
  const strapLoopPts = [
    [0, L.yRow0 - rWrap, 0],
    [0, L.yRow0 - rWrap, zBotOuter * 0.72],
    [0, L.yRow0 - rWrap * 0.72, zBotOuter + rWrap * 0.72],
    [0, L.yRow0 + rWrap * 0.25, zBotOuter + rWrap],
    [0, (L.yRow0 + L.yTop) * 0.5 + rWrap * 0.45, zBotOuter * 0.5 + rWrap * 0.88],
    [0, L.yTop + rWrap * 0.65, rWrap * 0.76],
    [0, L.yTop + rWrap, 0],
    [0, L.yTop + rWrap * 0.65, -rWrap * 0.76],
    [0, (L.yRow0 + L.yTop) * 0.5 + rWrap * 0.45, -(zBotOuter * 0.5 + rWrap * 0.88)],
    [0, L.yRow0 + rWrap * 0.25, -(zBotOuter + rWrap)],
    [0, L.yRow0 - rWrap * 0.72, -(zBotOuter + rWrap * 0.72)],
    [0, L.yRow0 - rWrap, -zBotOuter * 0.72]
  ];
  const strapGeo = makeTaperedTube(strapLoopPts, 0.010 * S, lodSeg(30, 20), 8, {
    closed: true, profile: 'strap', aspect: 2.4, normalHint: [1, 0, 0]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.068 * S, 0.005 * S, 1, 2.8));
  const apexPadGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.5);
  const slingRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12);

  const slopeY = (L.yRow0 + L.yTop) * 0.5 + rWrap * 0.48;
  const slopeZ = zBotOuter * 0.5 + rWrap * 0.92;
  const slopeTiltX = Math.atan2(L.yTop - L.yRow0, Math.max(0.05 * S, zBotOuter));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const strap = markNamedPart(makeMesh(`tension_strap_${tag}`, strapGeo, matStrap));
    strap.position.set(sx * L.strapX, 0, 0);
    animGroup.add(strap);

    const buckle = makeMesh(`strap_buckle_${tag}`, buckleGeo, matMetal);
    buckle.position.set(sx * L.strapX, slopeY, slopeZ);
    buckle.rotation.x = slopeTiltX;
    animGroup.add(buckle);

    const apexPad = makeMesh(`strap_apex_pad_${tag}`, apexPadGeo, matRubber);
    apexPad.position.set(sx * L.strapX, L.yTop + rWrap + 0.006 * S, 0);
    animGroup.add(apexPad);

    const slingRing = makeMesh(`lifting_ring_${tag}`, slingRingGeo, matMetal);
    slingRing.rotation.y = Math.PI * 0.5;
    slingRing.position.set(sx * L.strapX, L.yTop + rWrap + 0.026 * S, 0);
    animGroup.add(slingRing);
  }
  strapGeo.dispose(); buckleGeo.dispose(); apexPadGeo.dispose(); slingRingGeo.dispose();

  // 4. Front Industrial Spec Placard & Barcode Decal
  const plateW = 0.30 * S;
  const plateH = 0.14 * S;
  const plateD = 0.018 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.006 * S, 1, 2.8));
  const specPlate = markNamedPart(makeMesh('bundle_spec_placard', plateGeo, matMetal));
  specPlate.position.set(0, L.yRow0 + L.rPipe * 0.15, zBotOuter + L.rBell + 0.016 * S);
  animGroup.add(specPlate);
  plateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_pvc_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = 0; x < w; x += 28) {
      ctx2d.fillRect(x, 0, 14, 10);
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(`PVC ${pal.specCode}`, 12, 24, w - 24);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText(`${Math.round(bundleLength * 100)}CM · ${L.stackLayers}L`, 12, 58, w - 24);
    for (let i = 0; i < 26; i++) {
      const bw = (i % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(14 + i * 8, 72, bw, 42);
    }
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.05 });

  mountSurfaceDecal('bundle_spec_label', specPlate, matSpecDecal, [plateW * 0.90, plateH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Clip-On Corner Safety Beacon (Localized Night Mode Accent)
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const beaconBase = markNamedPart(makeMesh('safety_beacon_housing', beaconBaseGeo, matMetal));
  beaconBase.position.set(L.skidX + L.skidW * 0.35, L.skidH + 0.022 * S, L.skidD * 0.5 - 0.030 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.2);
  const beaconLens = makeMesh('safety_beacon_lens', beaconLensGeo, matBeacon, false);
  beaconLens.position.set(L.skidX + L.skidW * 0.35, L.skidH + 0.022 * S, L.skidD * 0.5 - 0.006 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 6. Standard Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.yTop + rWrap + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_1', animGroup, rightPortPos, [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('pipe_port_2', animGroup, leftPortPos, [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pvc_pipe_bundle',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}