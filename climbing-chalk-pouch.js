// Asset: climbing_chalk_pouch | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: hollow double-walled canvas pouch, reinforced leather boot, articulated dust-flap lid, chalk fill, bouldering brush & carabiner

export const meta = {
  id: 'climbing_chalk_pouch',
  name: 'Climbing Chalk Pouch',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'climbing_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'climbing', 'bouldering', 'chalk', 'pouch', 'bag', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow chalk cavity for chalk balls, loose powder, or small pickups',
    top_stack: 'Top center of dust-flap lid for stacking small climbing accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_crimson',
      options: ['alpine_crimson', 'boulder_sage', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pouchRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.105,
      min: 0.085,
      max: 0.135,
      step: 0.005
    },
    hasClimbingGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Alpine Crimson Chalk Pouch',
      values: { colorway: 'alpine_crimson', accentColor: '', pouchRadius: 0.105, hasClimbingGear: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Chalk Bag',
      values: { colorway: 'midnight_slate', accentColor: '', pouchRadius: 0.085, hasClimbingGear: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Boulder Bucket Pouch',
      values: { colorway: 'boulder_sage', accentColor: '', pouchRadius: 0.135, hasClimbingGear: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Crag Lume Pouch',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', pouchRadius: 0.110, hasClimbingGear: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Sage Pouch',
      values: { colorway: 'boulder_sage', accentColor: '#FF9E2C', pouchRadius: 0.125, hasClimbingGear: false, openAmount: 0.70, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'climbing_carabiner_quickdraw',
    'bouldering_crash_pad',
    'coiled_climbing_rope',
    'outdoor_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_crimson', 'boulder_sage', 'midnight_slate'], 'alpine_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pouchRadius = clamp(options.pouchRadius, 0.085, 0.135, 0.105);
  const hasClimbingGear = options.hasClimbingGear !== undefined ? Boolean(options.hasClimbingGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pouchRadius, hasClimbingGear, openAmount, nightMode, scale: scaleVal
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
    alpine_crimson: {
      canvas: '#C93B4B', leather: '#5A3A22', fleece: '#F2E8D5',
      strap: '#363C45', brass: '#D4A24C', metal: '#2F6FD6',
      wood: '#9C6B3F', lume: '#FF9E2C'
    },
    boulder_sage: {
      canvas: '#3B8C5A', leather: '#6E4726', fleece: '#EFE7D6',
      strap: '#3A414A', brass: '#D4A24C', metal: '#C93B4B',
      wood: '#A67546', lume: '#FF9E2C'
    },
    midnight_slate: {
      canvas: '#3A4B63', leather: '#2E333B', fleece: '#E5ECF4',
      strap: '#262B33', brass: '#B8C4D0', metal: '#00B8D4',
      wood: '#8A5E38', lume: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_crimson;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const rBot = pouchRadius * 0.96 * S;
  const rBelly = pouchRadius * 1.10 * S;
  const rMid = pouchRadius * 1.02 * S;
  const rRim = pouchRadius * 0.94 * S;
  const pouchH = 0.235 * S;
  const bootH = pouchH * 0.34;
  const wallT = 0.014 * S;
  const cavityFloorY = 0.024 * S;
  const lidHingeY = pouchH + 0.008 * S;
  const lidHingeZ = -(rRim + 0.008 * S);
  const L = strictLayout({
    S, rBot, rBelly, rMid, rRim, pouchH, bootH, wallT, cavityFloorY, lidHingeY, lidHingeZ
  });

  const matCanvas = makeMat('mat_pouch_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matFleece = makeMat('mat_pouch_fleece', 'secondary_trim', {
    color: pal.fleece, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matStrap = makeMat('mat_pouch_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matChalk = makeMat('mat_chalk_powder', 'stone_mineral', {
    color: '#F4F7FA', roughness: 0.94, metalness: 0.0
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMetal = makeMat('mat_carabiner_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLume = makeMat('mat_lume_accent', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.12,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_crimson;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_pouch_canvas) matByName.mat_pouch_canvas.color.set(p.canvas);
    if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
    if (matByName.mat_pouch_fleece) matByName.mat_pouch_fleece.color.set(p.fleece);
    if (matByName.mat_pouch_strap) matByName.mat_pouch_strap.color.set(p.strap);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_carabiner_metal) matByName.mat_carabiner_metal.color.set(p.metal);
    if (matByName.mat_lume_accent) {
      matByName.mat_lume_accent.color.set(lHex);
      setDayEmissive(matByName.mat_lume_accent, lHex, 0.14);
      setNightEmissive(matByName.mat_lume_accent, lHex, 1.35);
    }
  });

  const segRad = lodSeg(24, 16);

  // 1. Primary Hollow Double-Walled Canvas Pouch Body
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.90, 0],
    [L.rBot, 0.012 * S],
    [L.rBelly, L.pouchH * 0.34],
    [L.rMid, L.pouchH * 0.68],
    [L.rRim + 0.004 * S, L.pouchH * 0.94],
    [L.rRim, L.pouchH],
    [L.rRim - L.wallT, L.pouchH * 0.96],
    [L.rMid - L.wallT, L.pouchH * 0.66],
    [L.rBelly - L.wallT * 1.15, L.pouchH * 0.34],
    [L.rBot - L.wallT, L.cavityFloorY],
    [0, L.cavityFloorY]
  ], segRad, null, 38);
  const bodyMesh = markNamedPart(makeMesh('pouch_body', bodyGeo, matCanvas));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Reinforced Leather Base Boot & Stitched Welt Seam
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.92, 0],
    [L.rBot + 0.006 * S, 0.014 * S],
    [L.rBelly + 0.006 * S, L.bootH * 0.92],
    [L.rBelly + 0.003 * S, L.bootH],
    [L.rBelly - 0.006 * S, L.bootH],
    [0, L.bootH * 0.18]
  ], segRad, null, 35);
  const bootMesh = markNamedPart(makeMesh('pouch_base_boot', bootGeo, matLeather));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const weltPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    weltPts.push([Math.cos(a) * (L.rBelly + 0.006 * S), L.bootH, Math.sin(a) * (L.rBelly + 0.006 * S)]);
  }
  const weltGeo = makeTaperedTube(weltPts, 0.0065 * S, lodSeg(24, 14), 8, { closed: true, profile: 'strap', aspect: 0.72 });
  const weltMesh = makeMesh('pouch_boot_welt', weltGeo, matStrap);
  animGroup.add(weltMesh);
  weltGeo.dispose();

  // 3. Plush Fleece Inner Lining & Stiffened Upper Rim Collar
  const fleeceGeo = makeLatheProfile([
    [0, L.cavityFloorY + 0.004 * S],
    [L.rBot - L.wallT - 0.004 * S, L.cavityFloorY + 0.004 * S],
    [L.rMid - L.wallT - 0.003 * S, L.pouchH * 0.66],
    [L.rRim - L.wallT - 0.002 * S, L.pouchH * 0.95],
    [L.rRim - 0.003 * S, L.pouchH + 0.006 * S],
    [L.rRim + 0.004 * S, L.pouchH + 0.002 * S],
    [L.rRim - L.wallT * 0.5, L.pouchH * 0.90],
    [L.rMid - L.wallT - 0.008 * S, L.pouchH * 0.64],
    [L.rBot - L.wallT - 0.009 * S, L.cavityFloorY + 0.010 * S],
    [0, L.cavityFloorY + 0.010 * S]
  ], segRad, null, 45);
  const fleeceMesh = markNamedPart(makeMesh('pouch_fleece_lining', fleeceGeo, matFleece));
  animGroup.add(fleeceMesh);
  fleeceGeo.dispose();

  // 4. Drawstring Cinch Cord, Cord-Lock Toggle & Dangling Aglets
  const cordY = L.pouchH * 0.89;
  const rCord = L.rRim + 0.008 * S;
  const cordPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    cordPts.push([Math.cos(a) * rCord, cordY, Math.sin(a) * rCord]);
  }
  const cordLoopGeo = makeTaperedTube(cordPts, 0.0045 * S, lodSeg(24, 14), 8, { closed: true });
  const cordLoop = markNamedPart(makeMesh('pouch_drawstring_loop', cordLoopGeo, matStrap));
  animGroup.add(cordLoop);
  cordLoopGeo.dispose();

  const togglePos = [rCord * 0.42, cordY - 0.006 * S, rCord * 0.94];
  const cordLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const cordLock = markNamedPart(makeMesh('pouch_cord_lock', cordLockGeo, matStrap));
  cordLock.position.set(togglePos[0], togglePos[1], togglePos[2]);
  cordLock.rotation.set(0.12, 0.40, -0.08);
  animGroup.add(cordLock);
  cordLockGeo.dispose();

  const lockBtnGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.014 * S, 10));
  const lockBtn = makeMesh('pouch_cord_lock_btn', lockBtnGeo, matBrass);
  lockBtn.position.set(togglePos[0] + 0.002 * S, togglePos[1] + 0.017 * S, togglePos[2] + 0.002 * S);
  lockBtn.rotation.set(0.12, 0.40, -0.08);
  animGroup.add(lockBtn);
  lockBtnGeo.dispose();

  const lumeDotGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const lockLumeDot = makeMesh('pouch_cord_lume_dot', lumeDotGeo, matLume, false);
  lockLumeDot.position.set(togglePos[0] + 0.005 * S, togglePos[1], togglePos[2] + 0.011 * S);
  animGroup.add(lockLumeDot);

  for (const [ti, dx, dz, len] of [[1, 0.010, 0.012, 0.056], [2, -0.008, 0.016, 0.044]]) {
    const tailPts = [
      [togglePos[0] + dx * 0.3 * S, togglePos[1] - 0.010 * S, togglePos[2] + dz * 0.3 * S],
      [togglePos[0] + dx * 0.9 * S, togglePos[1] - len * 0.55 * S, togglePos[2] + dz * 0.9 * S],
      [togglePos[0] + dx * 1.4 * S, togglePos[1] - len * S, togglePos[2] + dz * 1.1 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, 0.0038 * S, 8, 6);
    animGroup.add(makeMesh(`pouch_cord_tail_${ti}`, tailGeo, matStrap));
    tailGeo.dispose();

    const agletGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.005 * S, 0.004 * S, 0.014 * S, 8));
    const aglet = makeMesh(`pouch_cord_aglet_${ti}`, agletGeo, matBrass);
    aglet.position.set(tailPts[2][0], tailPts[2][1] - 0.005 * S, tailPts[2][2]);
    animGroup.add(aglet);
    agletGeo.dispose();
  }

  // 5. Front Embroidered Alpine Crest Decal & Brass Snap Stud (+Z)
  const matPatchDecal = makeCanvasDecal('mat_pouch_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.66);
    ctx2d.lineTo(w * 0.44, h * 0.28);
    ctx2d.lineTo(w * 0.58, h * 0.48);
    ctx2d.lineTo(w * 0.68, h * 0.36);
    ctx2d.lineTo(w * 0.80, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.66, h * 0.24, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRAG', w * 0.5, h * 0.82, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.04, clipCircle: true });
  mountSurfaceDecal('pouch_front_patch', bodyMesh, matPatchDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [-0.012 * S, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const snapStudGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.009 * S, 12));
  const snapStud = makeMesh('pouch_front_snap_stud', snapStudGeo, matBrass);
  snapStud.rotation.x = Math.PI / 2;
  snapStud.position.set(0, L.pouchH * 0.78, L.rMid + 0.004 * S);
  animGroup.add(snapStud);
  snapStudGeo.dispose();

  // 6. Rear Belt-Loop Webbing Straps & Quick-Release Waist Buckle (-Z Back-3/4 Polish)
  const loopGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.016 * S, 0.005 * S, 2, 2.6);
  for (const [li, lx] of [[1, -0.040 * S], [2, 0.040 * S]]) {
    const beltLoop = makeMesh(`pouch_belt_loop_${li}`, loopGeo, matStrap);
    beltLoop.position.set(lx, L.pouchH * 0.74, -(L.rMid + 0.004 * S));
    animGroup.add(beltLoop);
  }
  loopGeo.dispose();

  const beltBarGeo = makeRoundedBox(L.rMid * 1.38, 0.024 * S, 0.010 * S, 0.004 * S, 2, 2.5);
  const beltBar = markNamedPart(makeMesh('pouch_waist_strap', beltBarGeo, matStrap));
  beltBar.position.set(0, L.pouchH * 0.74, -(L.rMid + 0.010 * S));
  animGroup.add(beltBar);
  beltBarGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.6));
  const rearBuckle = markNamedPart(makeMesh('pouch_rear_buckle', buckleGeo, matBrass));
  rearBuckle.position.set(0, L.pouchH * 0.74, -(L.rMid + 0.014 * S));
  animGroup.add(rearBuckle);
  buckleGeo.dispose();

  // 7. Interior Chalk Fill & Climbing Gear Cluster (Structure Knob)
  if (hasClimbingGear) {
    // 7a. Interior Powdery Chalk Mound, Chalk Ball & Faceted Chalk Blocks
    const moundGeo = makeSmoothBlob(L.rBelly * 0.66, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 0.56, scaleZ: 1.02, seed: 19
    });
    const chalkMound = markNamedPart(makeMesh('pouch_chalk_mound', moundGeo, matChalk));
    chalkMound.position.set(0, L.cavityFloorY + L.pouchH * 0.42, 0);
    animGroup.add(chalkMound);
    moundGeo.dispose();

    const rChalkBall = L.rRim * 0.36;
    const ballGeo = makeSmoothBlob(rChalkBall, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 3.8, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 31
    });
    const chalkBall = markNamedPart(makeMesh('pouch_chalk_ball', ballGeo, matFleece));
    chalkBall.position.set(-0.022 * S, L.pouchH * 0.74, 0.014 * S);
    animGroup.add(chalkBall);
    ballGeo.dispose();

    const blockGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.038 * S, 0.030 * S, 0.034 * S, 0.006 * S, 1, 2.2)));
    for (const [bi, bx, by, bz] of [[1, 0.028, 0.72, -0.014], [2, 0.012, 0.69, 0.030]]) {
      const blk = makeMesh(`pouch_chalk_block_${bi}`, blockGeo, matChalk);
      blk.position.set(bx * S, L.pouchH * by, bz * S);
      blk.rotation.set(0.25 * bi + (rand() - 0.5) * 0.12, 0.6 * bi, -0.2 * bi);
      animGroup.add(blk);
    }
    blockGeo.dispose();

    // 7b. Side Elastic Loop + Sculpted Wooden Bouldering Brush (+X)
    const brushLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
    const brushLoop = makeMesh('pouch_brush_loop', brushLoopGeo, matStrap);
    brushLoop.rotation.x = Math.PI / 2;
    brushLoop.position.set(L.rMid + 0.010 * S, L.pouchH * 0.62, 0.012 * S);
    animGroup.add(brushLoop);
    brushLoopGeo.dispose();

    const brushGroup = makeOffsetGroup(animGroup, 'bouldering_brush_group', {
      rot: [0.06, -0.10, -0.14],
      pos: [L.rMid + 0.016 * S, L.pouchH * 0.62, 0.012 * S]
    });
    const handleGeo = makeRoundedBox(0.016 * S, 0.165 * S, 0.012 * S, 0.005 * S, 2, 2.4, 0.88);
    const brushHandle = markNamedPart(makeMesh('bouldering_brush_handle', handleGeo, matWood));
    brushHandle.position.set(0, 0.010 * S, 0);
    brushGroup.add(brushHandle);
    handleGeo.dispose();

    const bristleGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.016 * S, 0.003 * S, 1, 2.6);
    const brushBristles = makeMesh('bouldering_brush_bristles', bristleGeo, matFleece);
    brushBristles.position.set(0.008 * S, 0.068 * S, 0);
    brushGroup.add(brushBristles);
    bristleGeo.dispose();

    // 7c. Articulated Side Carabiner Clip (-X)
    const tabGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const carabinerTab = makeMesh('pouch_carabiner_tab', tabGeo, matStrap);
    carabinerTab.position.set(-(L.rMid + 0.004 * S), L.pouchH * 0.78, 0);
    animGroup.add(carabinerTab);
    tabGeo.dispose();

    const carabinerPivot = markNamedPart(mountPivotAtLocal('carabiner_pivot', animGroup, [-(L.rMid + 0.014 * S), L.pouchH * 0.78, 0], {
      role: 'clip_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-40, 30] }
    }));
    const carabinerOffset = makeOffsetGroup(carabinerPivot, 'carabiner_rest_offset', { rot: [0, 0, -0.14] });
    const dPts = [
      [0, 0, 0],
      [-0.018 * S, -0.004 * S, 0],
      [-0.026 * S, -0.032 * S, 0],
      [-0.014 * S, -0.066 * S, 0],
      [0.006 * S, -0.062 * S, 0],
      [0.012 * S, -0.026 * S, 0]
    ];
    const dGeo = bakeConvexEdgeHighlight(makeTaperedTube(dPts, 0.0052 * S, lodSeg(22, 14), 8, { closed: true }));
    const carabinerBody = markNamedPart(makeMesh('pouch_carabiner_body', dGeo, matMetal));
    carabinerOffset.add(carabinerBody);
    dGeo.dispose();

    const gateSleeveGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.0072 * S, 0.0072 * S, 0.024 * S, 10));
    const gateSleeve = makeMesh('pouch_carabiner_gate', gateSleeveGeo, matBrass);
    gateSleeve.position.set(0.009 * S, -0.034 * S, 0);
    gateSleeve.rotation.z = 0.14;
    carabinerOffset.add(gateSleeve);
    gateSleeveGeo.dispose();

    const carabinerLume = makeMesh('pouch_carabiner_lume', lumeDotGeo, matLume, false);
    carabinerLume.position.set(-0.024 * S, -0.032 * S, 0.004 * S);
    carabinerOffset.add(carabinerLume);

    // 7d. Rear Zippered Stash Pocket & Lume Zipper Pull (-Z)
    const pocketGeo = makeRoundedBox(L.rBelly * 1.05, L.pouchH * 0.34, 0.022 * S, 0.008 * S, 2, 2.5);
    const rearPocket = markNamedPart(makeMesh('pouch_rear_pocket', pocketGeo, matLeather));
    rearPocket.position.set(0, L.pouchH * 0.44, -(L.rBelly + 0.002 * S));
    animGroup.add(rearPocket);
    pocketGeo.dispose();

    const zipTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBelly * 0.88, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4));
    const zipTrack = makeMesh('pouch_zipper_track', zipTrackGeo, matBrass);
    zipTrack.position.set(0, L.pouchH * 0.56, -(L.rBelly + 0.012 * S));
    animGroup.add(zipTrack);
    zipTrackGeo.dispose();

    const zipPull = makeMesh('pouch_zipper_lume_pull', lumeDotGeo, matLume, false);
    zipPull.position.set(L.rBelly * 0.34, L.pouchH * 0.53, -(L.rBelly + 0.018 * S));
    animGroup.add(zipPull);
  }
  lumeDotGeo.dispose();

  // 8. Articulated Top Weather Dust-Flap Lid (hinge_mechanism contract)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidCapGeo = makeLatheProfile([
    [0, 0],
    [L.rRim + 0.006 * S, 0],
    [L.rRim + 0.012 * S, 0.010 * S],
    [L.rRim + 0.004 * S, 0.024 * S],
    [L.rRim * 0.52, 0.032 * S],
    [0, 0.034 * S]
  ], segRad, null, 40);
  const lidCap = markNamedPart(makeMesh('pouch_lid_cap', lidCapGeo, matCanvas));
  lidCap.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const lidTrimPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    lidTrimPts.push([Math.cos(a) * (L.rRim + 0.011 * S), 0.006 * S, lidCenterZ + Math.sin(a) * (L.rRim + 0.011 * S)]);
  }
  const lidTrimGeo = makeTaperedTube(lidTrimPts, 0.0055 * S, lodSeg(24, 14), 8, { closed: true, profile: 'strap', aspect: 0.8 });
  const lidTrim = makeMesh('pouch_lid_trim', lidTrimGeo, matLeather);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const hingeTabGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const hingeTab = makeMesh('pouch_lid_hinge_tab', hingeTabGeo, matLeather);
  hingeTab.position.set(0, 0.002 * S, 0.008 * S);
  lidOffset.add(hingeTab);
  hingeTabGeo.dispose();

  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.010 * S, 0.004 * S, 2, 2.4));
  const latchTab = markNamedPart(makeMesh('pouch_lid_latch_tab', latchTabGeo, matLeather));
  latchTab.position.set(0, -0.020 * S, lidCenterZ + L.rRim + 0.012 * S);
  lidOffset.add(latchTab);
  latchTabGeo.dispose();

  const latchRivetGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 10));
  const latchRivet = makeMesh('pouch_lid_latch_rivet', latchRivetGeo, matBrass);
  latchRivet.rotation.x = Math.PI / 2;
  latchRivet.position.set(0, -0.034 * S, lidCenterZ + L.rRim + 0.017 * S);
  lidOffset.add(latchRivet);
  latchRivetGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.pouchH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.034 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chalk_pouch_body',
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