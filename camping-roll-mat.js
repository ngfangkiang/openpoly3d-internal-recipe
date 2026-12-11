// Asset: camping_roll_mat | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'camping_roll_mat',
  name: 'Camping Roll Mat',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camp_gear', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['camping', 'outdoor', 'roll_mat', 'sleeping_pad', 'bedroll', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the rolled mat or carry handle for stacking small camp gear',
    slot_1: 'Front apron or ground-side placement point for a lantern, mug, or compass'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_sage',
      options: ['forest_sage', 'sunset_ochre', 'alpine_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasCarryHarness: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasUnrolledLip: {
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
      label: 'Forest Sage Camp Roll',
      values: {
        colorway: 'forest_sage',
        accentColor: '',
        matLength: 0.72,
        hasCarryHarness: true,
        hasUnrolledLip: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Ultralight Tight Roll',
      values: {
        colorway: 'alpine_navy',
        accentColor: '',
        matLength: 0.56,
        hasCarryHarness: false,
        hasUnrolledLip: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Expedition Oversize Pad',
      values: {
        colorway: 'sunset_ochre',
        accentColor: '',
        matLength: 0.92,
        hasCarryHarness: true,
        hasUnrolledLip: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Camp Beacon Roll',
      values: {
        colorway: 'alpine_navy',
        accentColor: '#FF9E2C',
        matLength: 0.76,
        hasCarryHarness: true,
        hasUnrolledLip: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Packed Harness Bedroll',
      values: {
        colorway: 'sunset_ochre',
        accentColor: '#00E5FF',
        matLength: 0.68,
        hasCarryHarness: true,
        hasUnrolledLip: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'camping_dome_tent',
    'brass_camp_lantern',
    'campfire_log_ring',
    'canvas_hiking_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_sage', 'sunset_ochre', 'alpine_navy'], 'forest_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 0.56, 0.92, 0.72);
  const hasCarryHarness = options.hasCarryHarness !== undefined ? Boolean(options.hasCarryHarness) : true;
  const hasUnrolledLip = options.hasUnrolledLip !== undefined ? Boolean(options.hasUnrolledLip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, matLength, hasCarryHarness, hasUnrolledLip, nightMode, scale: scaleVal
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
    forest_sage:  { outer: '#3E7A56', inner: '#D8C7A4', leather: '#6B4226', trim: '#2E523C', brass: '#D4A24C', iron: '#3C434E', glow: '#FF9E2C' },
    sunset_ochre: { outer: '#C96A32', inner: '#F2E2C4', leather: '#5A3620', trim: '#8F4322', brass: '#E2B04A', iron: '#423934', glow: '#00E5FF' },
    alpine_navy:  { outer: '#2E5485', inner: '#D9E4EC', leather: '#5E3D28', trim: '#1F3A5E', brass: '#D6A856', iron: '#343D4A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = matLength * S;
  const halfLen = len * 0.5;
  const rRoll = 0.128 * S;
  const rCore = 0.028 * S;
  const rStrap = rRoll + 0.008 * S;
  const strapX = halfLen * 0.56;
  const rollCenterY = rRoll + 0.008 * S;
  const lipThick = 0.022 * S;
  const lipDepth = 0.24 * S;
  const lipW = len * 0.96;
  const smooth = roleProfile.smoothness || 2.3;

  const L = strictLayout({
    S, len, halfLen, rRoll, rCore, rStrap, strapX, rollCenterY,
    lipThick, lipDepth, lipW, smooth, hasCarryHarness, hasUnrolledLip
  });

  const matOuter = makeMat('mat_roll_outer', 'primary_surface', {
    color: pal.outer,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.42
  });
  const matInner = makeMat('mat_roll_inner', 'cloth_accent', {
    color: pal.inner,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.35
  });
  const matTrim = makeMat('mat_roll_trim', 'cloth_accent', {
    color: pal.trim,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_roll_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.5
  });
  const matBrass = makeMat('mat_roll_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_roll_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_roll_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.3 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.3,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roll_outer) matByName.mat_roll_outer.color.set(p.outer);
    if (matByName.mat_roll_inner) matByName.mat_roll_inner.color.set(p.inner);
    if (matByName.mat_roll_trim) matByName.mat_roll_trim.color.set(p.trim);
    if (matByName.mat_roll_leather) matByName.mat_roll_leather.color.set(p.leather);
    if (matByName.mat_roll_brass) matByName.mat_roll_brass.color.set(p.brass);
    if (matByName.mat_roll_iron) matByName.mat_roll_iron.color.set(p.iron);
    if (matByName.mat_roll_glow) {
      matByName.mat_roll_glow.color.set(gHex);
      setDayEmissive(matByName.mat_roll_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_roll_glow, gHex, 1.3);
    }
  });

  const bodyPairs = [[0, -L.halfLen]];
  bodyPairs.push([L.rRoll * 0.84, -L.halfLen]);
  bodyPairs.push([L.rRoll * 0.96, -L.halfLen + 0.014 * S]);
  const segCount = 12;
  for (let i = 0; i <= segCount; i++) {
    const u = i / segCount;
    const yPos = -L.halfLen + 0.024 * S + u * (L.len - 0.048 * S);
    const quiltWave = Math.sin(u * Math.PI * 6) * 0.0032 * S;
    const strapCinched =
      Math.exp(-Math.pow((yPos - L.strapX) / (0.042 * S), 2)) +
      Math.exp(-Math.pow((yPos + L.strapX) / (0.042 * S), 2));
    const rAtY = L.rRoll + quiltWave - strapCinched * 0.0055 * S;
    bodyPairs.push([rAtY, yPos]);
  }
  bodyPairs.push([L.rRoll * 0.96, L.halfLen - 0.014 * S]);
  bodyPairs.push([L.rRoll * 0.84, L.halfLen]);
  bodyPairs.push([0, L.halfLen]);

  const rollGeo = makeLatheProfile(bodyPairs, 26, null, 38);
  const rollMesh = markNamedPart(makeMesh('roll_mat_core_body', rollGeo, matOuter));
  rollMesh.rotation.z = -Math.PI * 0.5;
  rollMesh.position.set(0, L.rollCenterY, 0);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const pipingPts = [];
  const pipingSteps = 24;
  for (let i = 0; i < pipingSteps; i++) {
    const a = (i / pipingSteps) * Math.PI * 2;
    pipingPts.push([0, Math.sin(a) * (L.rRoll - 0.003 * S), Math.cos(a) * (L.rRoll - 0.003 * S)]);
  }
  const pipingGeo = makeTaperedTube(pipingPts, 0.0095 * S, 24, 8, { closed: true, normalHint: [1, 0, 0] });

  const spiralPts = [];
  const spiralSteps = 34;
  const spiralTurns = 2.6;
  for (let i = 0; i <= spiralSteps; i++) {
    const t = i / spiralSteps;
    const ang = t * Math.PI * 2 * spiralTurns;
    const rad = L.rCore + t * (L.rRoll * 0.80 - L.rCore);
    spiralPts.push([0, Math.sin(ang) * rad, Math.cos(ang) * rad]);
  }
  const spiralGeo = makeTaperedTube(spiralPts, 0.0085 * S, 32, 7, {
    profile: 'strap',
    aspect: 1.5,
    normalHint: [1, 0, 0]
  });

  const plugGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rCore * 0.92, -0.010 * S],
    [L.rCore * 0.92, 0.008 * S],
    [L.rCore * 0.65, 0.012 * S],
    [0, 0.012 * S]
  ], 14, null, 35);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const piping = makeMesh(`roll_mat_piping_${tag}`, pipingGeo, matTrim);
    piping.position.set(sx * (L.halfLen - 0.015 * S), L.rollCenterY, 0);
    animGroup.add(piping);

    const spiral = markNamedPart(makeMesh(`roll_spiral_${tag}`, spiralGeo, matInner));
    spiral.position.set(sx * (L.halfLen + 0.002 * S), L.rollCenterY, 0);
    animGroup.add(spiral);

    const plug = makeMesh(`roll_end_plug_${tag}`, plugGeo, matIron);
    plug.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    plug.position.set(sx * (L.halfLen - 0.002 * S), L.rollCenterY, 0);
    animGroup.add(plug);
  }
  pipingGeo.dispose();
  spiralGeo.dispose();
  plugGeo.dispose();

  const strapPts = [];
  const strapSteps = 26;
  for (let i = 0; i < strapSteps; i++) {
    const a = (i / strapSteps) * Math.PI * 2;
    strapPts.push([0, Math.sin(a) * L.rStrap, Math.cos(a) * L.rStrap]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 26, 8, {
    closed: true,
    profile: 'strap',
    aspect: 2.35,
    normalHint: [1, 0, 0]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  const tailGeo = makeBeveledExtrude(
    [[-0.015 * S, 0.012 * S], [0.015 * S, 0.012 * S], [0.013 * S, -0.042 * S], [0, -0.056 * S], [-0.013 * S, -0.042 * S]],
    0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const backKeeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const reflectTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.4));

  const buckleAng = 0.56;
  const bY = L.rollCenterY + Math.sin(buckleAng) * (L.rStrap + 0.004 * S);
  const bZ = Math.cos(buckleAng) * (L.rStrap + 0.004 * S);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.strapX;

    const strap = markNamedPart(makeMesh(`cinch_strap_${tag}`, strapGeo, matLeather));
    strap.position.set(xPos, L.rollCenterY, 0);
    animGroup.add(strap);

    const buckle = markNamedPart(makeMesh(`cinch_buckle_${tag}`, buckleGeo, matBrass));
    buckle.position.set(xPos, bY, bZ);
    buckle.rotation.x = -buckleAng;
    animGroup.add(buckle);

    const prong = makeMesh(`cinch_prong_${tag}`, prongGeo, matIron);
    prong.position.set(xPos, bY, bZ + 0.003 * S);
    prong.rotation.x = -buckleAng;
    animGroup.add(prong);

    const tail = makeMesh(`cinch_tail_${tag}`, tailGeo, matLeather);
    tail.position.set(xPos, bY - 0.022 * S, bZ + 0.012 * S);
    tail.rotation.x = -buckleAng + 0.14;
    animGroup.add(tail);

    const rivet = makeMesh(`cinch_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(xPos, bY - 0.032 * S, bZ + 0.018 * S);
    animGroup.add(rivet);

    const backKeeper = makeMesh(`cinch_back_keeper_${tag}`, backKeeperGeo, matLeather);
    backKeeper.position.set(xPos, L.rollCenterY + 0.022 * S, -(L.rStrap + 0.002 * S));
    animGroup.add(backKeeper);

    const reflectTab = makeMesh(`reflective_tab_${tag}`, reflectTabGeo, matGlow, false);
    reflectTab.position.set(xPos + sx * 0.022 * S, L.rollCenterY + Math.sin(0.95) * L.rStrap, Math.cos(0.95) * L.rStrap);
    reflectTab.rotation.x = -0.95;
    animGroup.add(reflectTab);
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  prongGeo.dispose();
  tailGeo.dispose();
  rivetGeo.dispose();
  backKeeperGeo.dispose();
  reflectTabGeo.dispose();

  const patchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, L.smooth));
  const patchPlate = markNamedPart(makeMesh('roll_mat_patch_plate', patchPlateGeo, matLeather));
  patchPlate.position.set(0, L.rollCenterY + L.rRoll - 0.002 * S, 0.026 * S);
  patchPlate.rotation.x = 0.20;
  animGroup.add(patchPlate);
  patchPlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_roll_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E2C4';
    ctx2d.beginPath();
    ctx2d.moveTo(28, h - 34);
    ctx2d.lineTo(54, 24);
    ctx2d.lineTo(80, h - 34);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL', 94, h * 0.42, w - 112);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#F2E2C4';
    ctx2d.fillText('CAMP PAD', 94, h * 0.72, w - 112);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('roll_mat_brand_patch', patchPlate, matBrandDecal, [0.096 * S, 0.052 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasCarryHarness) {
    const handlePts = [
      [-L.strapX, L.rollCenterY + L.rStrap + 0.004 * S, -0.008 * S],
      [-L.strapX * 0.62, L.rollCenterY + L.rStrap + 0.056 * S, -0.012 * S],
      [0, L.rollCenterY + L.rStrap + 0.072 * S, -0.014 * S],
      [L.strapX * 0.62, L.rollCenterY + L.rStrap + 0.056 * S, -0.012 * S],
      [L.strapX, L.rollCenterY + L.rStrap + 0.004 * S, -0.008 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 22, 8, {
      profile: 'strap',
      aspect: 2.1,
      normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh('carry_handle_grip', handleGeo, matLeather));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.032 * S, 0.009 * S, 2, L.smooth));
    const gripWrap = markNamedPart(makeMesh('carry_grip_wrap', gripWrapGeo, matTrim));
    gripWrap.position.set(0, L.rollCenterY + L.rStrap + 0.070 * S, -0.014 * S);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.019 * S, 0.005 * S, 8, 14);
    for (const sx of [-1, 1]) {
      const dRing = makeMesh(`carry_dring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matBrass);
      dRing.rotation.y = Math.PI * 0.5;
      dRing.position.set(sx * L.strapX, L.rollCenterY + L.rStrap + 0.010 * S, -0.008 * S);
      animGroup.add(dRing);
    }
    dRingGeo.dispose();

    const pouchGeo = makeRoundedBox(0.145 * S, 0.095 * S, 0.068 * S, 0.018 * S, 2, L.smooth);
    const pouch = markNamedPart(makeMesh('side_stash_pouch', pouchGeo, matTrim));
    pouch.position.set(L.strapX * 0.52, L.rollCenterY + 0.018 * S, -(L.rRoll + 0.026 * S));
    pouch.rotation.y = 0.08;
    animGroup.add(pouch);
    pouchGeo.dispose();

    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.150 * S, 0.036 * S, 0.074 * S, 0.012 * S, 2, L.smooth));
    const flap = makeMesh('side_pouch_flap', flapGeo, matLeather);
    flap.position.set(L.strapX * 0.52, L.rollCenterY + 0.056 * S, -(L.rRoll + 0.028 * S));
    flap.rotation.y = 0.08;
    animGroup.add(flap);
    flapGeo.dispose();

    const claspGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8);
    const clasp = makeMesh('side_pouch_clasp', claspGeo, matBrass);
    clasp.rotation.x = Math.PI * 0.5;
    clasp.position.set(L.strapX * 0.52, L.rollCenterY + 0.044 * S, -(L.rRoll + 0.064 * S));
    animGroup.add(clasp);
    claspGeo.dispose();

    const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.5));
    const beaconBody = markNamedPart(makeMesh('camp_beacon_body', beaconBodyGeo, matIron));
    beaconBody.position.set(-L.strapX - 0.022 * S, L.rollCenterY + L.rStrap - 0.008 * S, -0.012 * S);
    beaconBody.rotation.z = 0.28;
    animGroup.add(beaconBody);
    beaconBodyGeo.dispose();

    const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const beaconLens = makeMesh('camp_beacon_lens', beaconLensGeo, matGlow, false);
    beaconLens.position.set(-L.strapX - 0.025 * S, L.rollCenterY + L.rStrap - 0.010 * S, 0.002 * S);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();
  }

  if (L.hasUnrolledLip) {
    const apronGeo = makeRoundedBox(L.lipW, L.lipThick, L.lipDepth, 0.008 * S, 2, L.smooth);
    const apron = markNamedPart(makeMesh('unrolled_lip_apron', apronGeo, matInner));
    apron.position.set(0, L.lipThick * 0.5, L.rRoll * 0.55 + L.lipDepth * 0.5);
    animGroup.add(apron);
    apronGeo.dispose();

    const trimLipGeo = makeRoundedBox(L.lipW + 0.012 * S, L.lipThick * 0.72, 0.022 * S, 0.006 * S, 1, 2.4);
    const trimLip = makeMesh('unrolled_lip_edge', trimLipGeo, matTrim);
    trimLip.position.set(0, L.lipThick * 0.5, L.rRoll * 0.55 + L.lipDepth - 0.004 * S);
    animGroup.add(trimLip);
    trimLipGeo.dispose();

    const baffleGeo = makeRoundedBox(L.lipW - 0.038 * S, 0.012 * S, 0.044 * S, 0.005 * S, 2, L.smooth);
    for (let bi = 0; bi < 3; bi++) {
      const zBaffle = L.rRoll * 0.55 + 0.046 * S + bi * 0.062 * S;
      const baffle = makeMesh(`unrolled_baffle_${bi + 1}`, baffleGeo, matOuter);
      baffle.position.set(0, L.lipThick + 0.002 * S, zBaffle);
      animGroup.add(baffle);
    }
    baffleGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 8, 12);
    for (const sx of [-1, 1]) {
      const grommet = makeMesh(`unrolled_grommet_${sx > 0 ? 'l' : 'r'}`, grommetGeo, matBrass);
      grommet.rotation.x = Math.PI * 0.5;
      grommet.position.set(sx * (L.lipW * 0.5 - 0.032 * S), L.lipThick + 0.001 * S, L.rRoll * 0.55 + L.lipDepth - 0.028 * S);
      animGroup.add(grommet);
    }
    grommetGeo.dispose();
  }

  addSocket(
    'top_stack',
    animGroup,
    [0, L.rollCenterY + L.rRoll + (L.hasCarryHarness ? 0.088 * S : 0.016 * S), 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'slot_1',
    animGroup,
    [0, L.hasUnrolledLip ? L.lipThick + 0.008 * S : L.rollCenterY, L.hasUnrolledLip ? L.rRoll * 0.55 + L.lipDepth * 0.55 : L.rRoll + 0.04 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_roll_mat_body',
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