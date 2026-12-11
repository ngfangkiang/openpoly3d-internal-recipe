// Asset: metal_clip | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted spring-steel binder clip with hollow triangular jaws, rolled wire curls, and articulated foldback handles.
// Rig: hinge_mechanism (lid_pivot rear wire + lever_pivot front wire), zeroed rest pose, full-arc clearance.

export const meta = {
  id: 'metal_clip',
  name: 'Metal Clip',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['metal', 'clip', 'binder_clip', 'fastener', 'stationery', 'workshop', 'hardware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the spring-steel jaw mouth for clamping paper stacks, cards, or tags',
    top_stack: 'Top arch of the rear wire handle for hanging hooks, lanyards, or small charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_black',
      options: ['matte_black', 'brushed_steel', 'vintage_brass', 'cobalt_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clipWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.02
    },
    hasLabelPlate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Matte Black Binder Clip',
      values: { colorway: 'matte_black', accentColor: '', clipWidth: 0.34, hasLabelPlate: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brushed Steel Clip',
      values: { colorway: 'brushed_steel', accentColor: '', clipWidth: 0.24, hasLabelPlate: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Brass Archive Clip',
      values: { colorway: 'vintage_brass', accentColor: '', clipWidth: 0.48, hasLabelPlate: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cobalt Studio Clip (Night)',
      values: { colorway: 'cobalt_enamel', accentColor: '#00E5FF', clipWidth: 0.36, hasLabelPlate: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Flat Brass Clip',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', clipWidth: 0.42, hasLabelPlate: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_metal_stapler',
    'brass_paper_weight',
    'magnetic_desk_tray',
    'spring_alligator_clamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_black', 'brushed_steel', 'vintage_brass', 'cobalt_enamel'], 'matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clipWidth = clamp(options.clipWidth, 0.24, 0.48, 0.34);
  const hasLabelPlate = options.hasLabelPlate !== undefined ? Boolean(options.hasLabelPlate) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, clipWidth, hasLabelPlate, openAmount, nightMode, scale: scaleVal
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
    matte_black:   { body: '#363C45', wire: '#C8D3DF', trim: '#D4A24C', rubber: '#252930', pip: '#FF9E2C' },
    brushed_steel: { body: '#A5B2C0', wire: '#DCE5EE', trim: '#525964', rubber: '#2E333B', pip: '#00E5FF' },
    vintage_brass: { body: '#B8893E', wire: '#D6DEE8', trim: '#6B4D25', rubber: '#3B2F26', pip: '#FF9E2C' },
    cobalt_enamel: { body: '#2F6FD6', wire: '#D2DCE6', trim: '#D4A24C', rubber: '#1F2633', pip: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_black;
  const pipHex = resolveHex(accentColor, pal.pip);

  const S = scaleVal;
  const clipW = clipWidth * S;
  const baseD = 0.168 * S;
  const halfBaseD = baseD * 0.5;
  const padH = 0.012 * S;
  const spineH = 0.026 * S;
  const spineMidY = padH + spineH * 0.5;
  const bodyH = 0.232 * S;
  const jawTopY = padH + bodyH;
  const jawThick = 0.018 * S;
  const mouthHalfZ = 0.016 * S;
  const rCurl = 0.0155 * S;
  const rWire = 0.0092 * S;
  const rRivet = 0.0085 * S;
  const rCollar = 0.0135 * S;
  const rPip = 0.009 * S;
  const wireH = 0.225 * S;
  const dzJaw = halfBaseD - (mouthHalfZ + jawThick * 0.5);
  const dyJaw = jawTopY - spineMidY;
  const jawTiltRad = Math.atan2(dzJaw, dyJaw);
  const L = strictLayout({
    S, clipW, baseD, halfBaseD, padH, spineH, spineMidY, bodyH, jawTopY,
    jawThick, mouthHalfZ, rCurl, rWire, rRivet, rCollar, rPip, wireH, dzJaw, dyJaw, jawTiltRad
  });

  const matBody = makeMat('mat_clip_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matWire = makeMat('mat_clip_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_clip_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_clip_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPip = makeMat('mat_clip_pip', 'emissive_core', {
    color: pipHex, roughness: 0.12, metalness: 0.15,
    emissive: pipHex, emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: pipHex, dayEmissiveIntensity: 0.18,
    nightEmissive: pipHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_black;
    const pHex = rHex(applied.accentColor, p.pip);
    if (matByName.mat_clip_body) matByName.mat_clip_body.color.set(p.body);
    if (matByName.mat_clip_wire) matByName.mat_clip_wire.color.set(p.wire);
    if (matByName.mat_clip_trim) matByName.mat_clip_trim.color.set(p.trim);
    if (matByName.mat_clip_rubber) matByName.mat_clip_rubber.color.set(p.rubber);
    if (matByName.mat_clip_pip) {
      matByName.mat_clip_pip.color.set(pHex);
      setDayEmissive(matByName.mat_clip_pip, pHex, 0.18);
      setNightEmissive(matByName.mat_clip_pip, pHex, 1.4);
    }
  });

  // Base non-slip rubber pads resting on y = 0
  const padGeo = makeRoundedBox(L.clipW * 0.28, L.padH, L.baseD * 0.82, 0.004 * S, { segments: 2, smoothness: 2.35 });
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const pad = makeMesh(`clip_grip_pad_${side}`, padGeo, matRubber);
    pad.position.set(sx * L.clipW * 0.31, L.padH * 0.5, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // Flat-bottomed spring-steel spine bridging both jaws
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW, L.spineH, L.baseD, 0.008 * S, {
    segments: 2, smoothness: roleProfile.smoothness
  }));
  const spineMesh = markNamedPart(makeMesh('clip_spine_base', spineGeo, matBody));
  spineMesh.position.set(0, L.spineMidY, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Hollow triangular spring-steel jaws (front +Z, rear -Z) extruded along X
  const frontJawPts = [
    [L.halfBaseD, L.spineMidY],
    [L.mouthHalfZ + L.jawThick * 0.5, L.jawTopY],
    [L.mouthHalfZ - L.jawThick * 0.5, L.jawTopY],
    [L.halfBaseD - L.jawThick, L.spineMidY]
  ];
  const frontJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontJawPts, L.clipW, 0.005 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const frontJawMesh = markNamedPart(makeMesh('clip_jaw_front', frontJawGeo, matBody));
  animGroup.add(frontJawMesh);
  frontJawGeo.dispose();

  const rearJawPts = [
    [-L.halfBaseD + L.jawThick, L.spineMidY],
    [-L.mouthHalfZ + L.jawThick * 0.5, L.jawTopY],
    [-L.mouthHalfZ - L.jawThick * 0.5, L.jawTopY],
    [-L.halfBaseD, L.spineMidY]
  ];
  const rearJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearJawPts, L.clipW, 0.005 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const rearJawMesh = markNamedPart(makeMesh('clip_jaw_rear', rearJawGeo, matBody));
  animGroup.add(rearJawMesh);
  rearJawGeo.dispose();

  // Rolled cylindrical wire-retainer curls along top jaw rims
  const curlHalfLen = L.clipW * 0.5 + 0.004 * S;
  const curlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -curlHalfLen],
    [L.rCurl * 0.72, -curlHalfLen],
    [L.rCurl * 1.06, -curlHalfLen + 0.012 * S],
    [L.rCurl * 0.96, -curlHalfLen * 0.45],
    [L.rCurl * 0.88, 0],
    [L.rCurl * 0.96, curlHalfLen * 0.45],
    [L.rCurl * 1.06, curlHalfLen - 0.012 * S],
    [L.rCurl * 0.72, curlHalfLen],
    [0, curlHalfLen]
  ], 14));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const curl = markNamedPart(makeMesh(`clip_curl_${tag}`, curlGeo, matBody));
    curl.rotation.z = -Math.PI * 0.5;
    curl.position.set(0, L.jawTopY, sz * L.mouthHalfZ);
    animGroup.add(curl);
  }
  curlGeo.dispose();

  // Inner serrated clamping teeth strips along the upper mouth
  const teethGeo = makeRoundedBox(L.clipW * 0.88, 0.014 * S, 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.6 });
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const teeth = makeMesh(`clip_jaw_teeth_${tag}`, teethGeo, matTrim);
    teeth.position.set(0, L.jawTopY - 0.014 * S, sz * (L.mouthHalfZ - 0.008 * S));
    animGroup.add(teeth);
  }
  teethGeo.dispose();

  // Side tension gussets + chunky tension rivets + localized emissive status pips
  const gussetPts = [
    [-L.halfBaseD + 0.012 * S, L.spineMidY],
    [L.halfBaseD - 0.012 * S, L.spineMidY],
    [L.halfBaseD * 0.58, L.spineMidY + L.bodyH * 0.34],
    [-L.halfBaseD * 0.58, L.spineMidY + L.bodyH * 0.34]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.016 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.026 * S, 0.044 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const pipGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.028 * S, 0.003 * S, { segments: 1, smoothness: 2.4 });
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const gusset = markNamedPart(makeMesh(`clip_end_cap_${side}`, gussetGeo, matTrim));
    gusset.position.set(sx * (L.clipW * 0.5 - 0.004 * S), 0, 0);
    animGroup.add(gusset);

    const bezel = makeMesh(`clip_status_bezel_${side}`, bezelGeo, matRubber);
    bezel.position.set(sx * (L.clipW * 0.5 + 0.004 * S), L.spineMidY + L.bodyH * 0.16, 0);
    animGroup.add(bezel);

    const pip = makeMesh(`clip_status_pip_${side}`, pipGeo, matPip, false);
    pip.position.set(sx * (L.clipW * 0.5 + 0.009 * S), L.spineMidY + L.bodyH * 0.16, 0);
    animGroup.add(pip);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const rivet = makeMesh(`clip_tension_rivet_${side}_${zTag}`, rivetGeo, matWire);
      rivet.position.set(sx * (L.clipW * 0.5 + 0.003 * S), L.spineMidY + 0.014 * S, sz * (L.halfBaseD - 0.024 * S));
      animGroup.add(rivet);
    }
  }
  gussetGeo.dispose(); bezelGeo.dispose(); pipGeo.dispose(); rivetGeo.dispose();

  // Rear spec stamp decal for back-3/4 polish
  const matRearStamp = makeCanvasDecal('mat_clip_rear_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 40 STEEL', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.35 });

  // Sloped front label plate & rear reinforcement bar (toggled by structure knob hasLabelPlate)
  const plateT = 0.48;
  const plateY = L.spineMidY + L.dyJaw * plateT;
  const plateZ = L.halfBaseD - L.dzJaw * plateT;
  const plateThick = 0.012 * S;
  const nxOut = Math.sin(L.jawTiltRad);
  const nzOut = Math.cos(L.jawTiltRad);

  if (hasLabelPlate) {
    const labelW = L.clipW * 0.64;
    const labelH = L.bodyH * 0.34;
    const labelGeo = bakeConvexEdgeHighlight(makeRoundedBox(labelW, labelH, plateThick, 0.004 * S, { segments: 2, smoothness: 2.4 }));
    const labelPlate = markNamedPart(makeMesh('clip_label_plate', labelGeo, matTrim));
    labelPlate.position.set(0, plateY + nxOut * plateThick * 0.35, plateZ + nzOut * plateThick * 0.35);
    labelPlate.rotation.x = -L.jawTiltRad;
    animGroup.add(labelPlate);

    const matLabelDecal = makeCanvasDecal('mat_clip_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F1E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#363C45';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#252930';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('INDEX · 01', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.04 });
    mountSurfaceDecal('clip_label_decal', labelPlate, matLabelDecal, [labelW * 0.86, labelH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(labelW * 0.92, labelH * 0.72, plateThick, 0.004 * S, { segments: 2, smoothness: 2.4 }));
    const rearBar = markNamedPart(makeMesh('clip_rear_rib_plate', rearBarGeo, matTrim));
    rearBar.position.set(0, plateY + nxOut * plateThick * 0.35, -(plateZ + nzOut * plateThick * 0.35));
    rearBar.rotation.x = L.jawTiltRad;
    animGroup.add(rearBar);

    mountSurfaceDecal('clip_back_stamp', rearBar, matRearStamp, [labelW * 0.82, labelH * 0.58], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const plateRivetGeo = new THREE.SphereGeometry(L.rRivet * 0.72, 8, 6);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const fr = makeMesh(`clip_label_rivet_${side}`, plateRivetGeo, matWire);
      fr.position.set(sx * labelW * 0.42, plateY + nxOut * plateThick * 0.88, plateZ + nzOut * plateThick * 0.88);
      animGroup.add(fr);

      const rr = makeMesh(`clip_rear_rivet_${side}`, plateRivetGeo, matWire);
      rr.position.set(sx * labelW * 0.38, plateY + nxOut * plateThick * 0.88, -(plateZ + nzOut * plateThick * 0.88));
      animGroup.add(rr);
    }
    labelGeo.dispose(); rearBarGeo.dispose(); plateRivetGeo.dispose();
  } else {
    const stampW = L.clipW * 0.56;
    const stampH = L.bodyH * 0.24;
    const stampBackGeo = makeRoundedBox(stampW, stampH, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
    const stampBack = makeMesh('clip_rear_stamp_pad', stampBackGeo, matBody);
    stampBack.position.set(0, plateY + nxOut * 0.002 * S, -(plateZ + nzOut * 0.002 * S));
    stampBack.rotation.x = L.jawTiltRad;
    animGroup.add(stampBack);
    mountSurfaceDecal('clip_back_stamp', stampBack, matRearStamp, [stampW * 0.90, stampH * 0.84], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    stampBackGeo.dispose();
  }

  // Helper geometry builder for sculpted chrome foldback wire handle
  const wireRootX = L.clipW * 0.26;
  const wireWaistX = L.clipW * 0.17;
  const wireArchX = L.clipW * 0.34;
  const buildWireHandle = (tag, hostGroup, zLeanSign) => {
    const leanZ = zLeanSign * 0.008 * S;
    const wirePts = [
      [-wireRootX, -0.004 * S, 0],
      [-wireRootX * 0.88, L.wireH * 0.18, leanZ * 0.25],
      [-wireWaistX, L.wireH * 0.44, leanZ * 0.55],
      [-wireArchX, L.wireH * 0.78, leanZ * 0.85],
      [-wireArchX * 0.62, L.wireH * 0.96, leanZ],
      [0, L.wireH, leanZ],
      [wireArchX * 0.62, L.wireH * 0.96, leanZ],
      [wireArchX, L.wireH * 0.78, leanZ * 0.85],
      [wireWaistX, L.wireH * 0.44, leanZ * 0.55],
      [wireRootX * 0.88, L.wireH * 0.18, leanZ * 0.25],
      [wireRootX, -0.004 * S, 0]
    ];
    const wireGeo = makeTaperedTube(wirePts, L.rWire, 28, 10, { capEnds: true });
    const wireMesh = markNamedPart(makeMesh(`${tag}_wire_loop`, wireGeo, matWire));
    hostGroup.add(wireMesh);
    wireGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, -0.011 * S],
      [L.rCollar, -0.011 * S],
      [L.rCollar * 1.08, 0],
      [L.rCollar, 0.011 * S],
      [0, 0.011 * S]
    ], 10);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const collar = makeMesh(`${tag}_wire_collar_${side}`, collarGeo, matTrim);
      collar.position.set(sx * wireRootX, 0.006 * S, 0);
      hostGroup.add(collar);
    }
    collarGeo.dispose();

    if (hasLabelPlate) {
      const gripPts = [
        [-wireArchX * 0.56, L.wireH * 0.965, leanZ],
        [0, L.wireH + 0.001 * S, leanZ],
        [wireArchX * 0.56, L.wireH * 0.965, leanZ]
      ];
      const gripGeo = makeTaperedTube(gripPts, L.rWire * 1.48, 12, 10, { capEnds: true });
      const gripMesh = makeMesh(`wire_grip_${tag}`, gripGeo, matRubber);
      hostGroup.add(gripMesh);
      gripGeo.dispose();
    }
  };

  // Articulated rear wire handle (lid_pivot at upper-rear rim Z < 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.jawTopY, -L.mouthHalfZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 2.15, 0, 0] });
  buildWireHandle('rear', lidOffset, 1);

  // Articulated front wire handle (lever_pivot at upper-front rim Z > 0, opens around +X)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.jawTopY, L.mouthHalfZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 135] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 2.15, 0, 0] });
  buildWireHandle('front', leverOffset, -1);

  // Hardware sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.jawTopY - 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.wireH + L.rWire, 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_clip_body',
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