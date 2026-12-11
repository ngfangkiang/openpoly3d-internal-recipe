// Asset: brass_catcher_mesh_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Heat-resistant tactical mesh brass catcher with hollow pouch cavity, bottom dump zipper,
// CNC Picatinny QD clamp lever (lever_pivot), hinged spring-steel wire frame (lid_pivot), and spent brass casings.

export const meta = {
  id: 'brass_catcher_mesh_bag',
  name: 'Brass Catcher Mesh Bag',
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
  affordances: ['placeable_floor', 'openable_container', 'range_accessory', 'customizable_colorway'],
  sceneTags: ['range', 'tactical', 'outdoor', 'brass_catcher', 'mesh_bag', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow mesh pouch cavity for spent brass casings or range pickups',
    top_stack: 'Top of the hinged wire frame rim for mounting compact range tags or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_black',
      options: ['tactical_black', 'ranger_olive', 'coyote_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasBrassCasings: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Black Catcher',
      values: { colorway: 'tactical_black', accentColor: '', bagWidth: 0.36, hasBrassCasings: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ranger Pouch',
      values: { colorway: 'ranger_olive', accentColor: '', bagWidth: 0.28, hasBrassCasings: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Coyote Range Catcher',
      values: { colorway: 'coyote_tan', accentColor: '', bagWidth: 0.46, hasBrassCasings: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Range Tritium Ready',
      values: { colorway: 'tactical_black', accentColor: '#00E5FF', bagWidth: 0.38, hasBrassCasings: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Frame',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', bagWidth: 0.42, hasBrassCasings: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ammo_can_steel_box',
    'folding_shooting_rest',
    'range_ear_protection_muffs',
    'tactical_range_mat_roll'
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
    makeTaperedTube, makeLatheProfile, makeCurvedPatch,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_black', 'ranger_olive', 'coyote_tan'], 'tactical_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagWidth = clamp(options.bagWidth, 0.28, 0.46, 0.36);
  const hasBrassCasings = options.hasBrassCasings !== undefined ? Boolean(options.hasBrassCasings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagWidth, hasBrassCasings, openAmount, nightMode, scale: scaleVal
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
    tactical_black: {
      mesh: '#2A3038', cordura: '#3A414C', alum: '#4B5461', steel: '#A8B5C4',
      brass: '#D8A546', rubber: '#22262C', glow: '#00E5FF', patchBg: '#232830', patchText: '#E8EEF5'
    },
    ranger_olive: {
      mesh: '#3B5440', cordura: '#2D4131', alum: '#4D524A', steel: '#A4B0BC',
      brass: '#DFAC4C', rubber: '#262B26', glow: '#FF9E2C', patchBg: '#2A3A2D', patchText: '#F0E6CE'
    },
    coyote_tan: {
      mesh: '#9A805C', cordura: '#6E583C', alum: '#584D40', steel: '#A2ACB6',
      brass: '#E2B455', rubber: '#332C24', glow: '#3FB950', patchBg: '#5C4A33', patchText: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bagW = bagWidth * S;
  const bagH = 0.30 * S;
  const bagD = 0.26 * S;
  const zipBaseH = 0.028 * S;
  const wallThick = 0.024 * S;
  const cavityDepth = bagH * 0.72;
  const collarH = 0.036 * S;
  const lidHingeY = zipBaseH + bagH + collarH * 0.55;
  const lidHingeZ = -bagD * 0.44;
  const rWire = 0.009 * S;
  const rPiping = 0.011 * S;
  const rCase = 0.012 * S;
  const rBolt = 0.008 * S;
  const clampW = 0.115 * S;
  const clampH = 0.054 * S;
  const clampD = 0.056 * S;
  const clampX = -bagW * 0.16;
  const clampY = zipBaseH + bagH * 0.78;
  const clampZ = -bagD * 0.5 - clampD * 0.68;

  const L = strictLayout({
    S, bagW, bagH, bagD, zipBaseH, wallThick, cavityDepth, collarH,
    lidHingeY, lidHingeZ, rWire, rPiping, rCase, rBolt,
    clampW, clampH, clampD, clampX, clampY, clampZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matMeshBag = makeMat('mat_catcher_mesh', 'cloth_accent', {
    color: pal.mesh, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.9,
    weathering: 'subtle'
  });
  const matCordura = makeMat('mat_catcher_cordura', 'primary_surface', {
    color: pal.cordura, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.6,
    weathering: 'subtle'
  });
  const matRailAlum = makeMat('mat_catcher_alum', 'metal_hardware', {
    color: pal.alum, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.35
  });
  const matSteel = makeMat('mat_catcher_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_catcher_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_catcher_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.5
  });
  const matSafetyGlow = makeMat('mat_catcher_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_catcher_mesh) matByName.mat_catcher_mesh.color.set(p.mesh);
    if (matByName.mat_catcher_cordura) matByName.mat_catcher_cordura.color.set(p.cordura);
    if (matByName.mat_catcher_alum) matByName.mat_catcher_alum.color.set(p.alum);
    if (matByName.mat_catcher_steel) matByName.mat_catcher_steel.color.set(p.steel);
    if (matByName.mat_catcher_brass) matByName.mat_catcher_brass.color.set(p.brass);
    if (matByName.mat_catcher_rubber) matByName.mat_catcher_rubber.color.set(p.rubber);
    if (matByName.mat_catcher_glow) {
      matByName.mat_catcher_glow.color.set(gHex);
      setDayEmissive(matByName.mat_catcher_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_catcher_glow, gHex, 1.35);
    }
  });

  const zipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bagW * 0.94, L.zipBaseH, L.bagD * 0.92, 0.008 * S, 2, L.smoothness, 1.04
  ));
  const zipBase = markNamedPart(makeMesh('bag_zipper_base', zipBaseGeo, matCordura));
  zipBase.position.set(0, L.zipBaseH * 0.5, 0);
  animGroup.add(zipBase);
  zipBaseGeo.dispose();

  const zipperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bagW * 0.86, 0.011 * S, L.bagD * 0.96, 0.004 * S, 1, 2.8
  ));
  const zipperRail = markNamedPart(makeMesh('bag_zipper_teeth_track', zipperRailGeo, matBrass));
  zipperRail.position.set(0, L.zipBaseH * 0.48, 0);
  animGroup.add(zipperRail);
  zipperRailGeo.dispose();

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const zipSlider = markNamedPart(makeMesh('bag_zipper_slider', sliderGeo, matSteel));
  zipSlider.position.set(-L.bagW * 0.44, L.zipBaseH * 0.52, L.bagD * 0.47);
  animGroup.add(zipSlider);
  sliderGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0.0], [0.012 * S, 0.0], [0.016 * S, -0.036 * S], [0.0, -0.044 * S], [-0.016 * S, -0.036 * S]],
    0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const zipPull = makeMesh('bag_zipper_pull_tab', pullTabGeo, matRubber);
  zipPull.position.set(-L.bagW * 0.44, L.zipBaseH * 0.56, L.bagD * 0.495);
  zipPull.rotation.set(-0.78, 0.18, 0.35);
  animGroup.add(zipPull);
  pullTabGeo.dispose();

  const bagGeo = makeRecessedPanel(L.bagW, L.bagH, L.bagD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bagMesh = markNamedPart(makeMesh('bag_mesh_pouch', bagGeo, matMeshBag));
  bagMesh.position.set(0, L.zipBaseH + L.bagH * 0.5, 0);
  animGroup.add(bagMesh);
  bagGeo.dispose();

  const bellyGeo = makeRoundedBox(L.bagW * 1.035, L.bagH * 0.24, L.bagD * 1.045, 0.026 * S, 2, 2.25, 0.96);
  const bellyMesh = makeMesh('bag_lower_belly_gusset', bellyGeo, matMeshBag);
  bellyMesh.position.set(0, L.zipBaseH + L.bagH * 0.15, 0);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.bagW * 0.5 - 0.004 * S);
      const cz = sz * (L.bagD * 0.5 - 0.004 * S);
      const pipeGeo = makeTaperedTube(
        [
          [cx * 0.96, L.zipBaseH + 0.006 * S, cz * 0.96],
          [cx * 1.03, L.zipBaseH + L.bagH * 0.24, cz * 1.03],
          [cx * 1.01, L.zipBaseH + L.bagH * 0.65, cz * 1.01],
          [cx * 0.99, L.zipBaseH + L.bagH + 0.012 * S, cz * 0.99]
        ],
        [L.rPiping * 0.92, L.rPiping * 1.15, L.rPiping * 1.0, L.rPiping * 0.95],
        10, 8, { profile: 'round' }
      );
      const pipeMesh = makeMesh(`bag_corner_piping_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pipeGeo, matCordura);
      animGroup.add(pipeMesh);
      pipeGeo.dispose();
    }
  }

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.016 * S, L.collarH, L.bagD + 0.018 * S, 0.007 * S, 1, 2.6));
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW - L.wallThick * 1.5, L.collarH, L.wallThick + 0.016 * S, 0.007 * S, 1, 2.6));
  const collarY = L.zipBaseH + L.bagH + L.collarH * 0.32;
  for (const sx of [-1, 1]) {
    const rimS = makeMesh(`bag_collar_side_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matCordura);
    rimS.position.set(sx * (L.bagW * 0.5 - L.wallThick * 0.45), collarY, 0);
    animGroup.add(rimS);
  }
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`bag_collar_${sz > 0 ? 'front' : 'back'}`, rimFrontBackGeo, matCordura);
    rimFB.position.set(0, collarY, sz * (L.bagD * 0.5 - L.wallThick * 0.45));
    animGroup.add(rimFB);
  }
  rimSideGeo.dispose();
  rimFrontBackGeo.dispose();

  const matMeshWeaveDecal = makeCanvasDecal('mat_catcher_mesh_weave_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(18, 22, 28, 0.72)';
    ctx2d.lineWidth = 4;
    const step = 22;
    for (let y = -step; y < h + step; y += step) {
      for (let x = -step; x < w + step; x += step) {
        const ox = (Math.floor(y / step) % 2 === 0) ? 0 : step * 0.5;
        ctx2d.beginPath();
        ctx2d.moveTo(x + ox, y + 3);
        ctx2d.lineTo(x + ox + step * 0.46, y + step * 0.5);
        ctx2d.lineTo(x + ox, y + step - 3);
        ctx2d.lineTo(x + ox - step * 0.46, y + step * 0.5);
        ctx2d.closePath();
        ctx2d.fillStyle = 'rgba(10, 14, 18, 0.42)';
        ctx2d.fill();
        ctx2d.stroke();
      }
    }
  }, { width: 256, height: 256, roughness: 0.90, metalness: 0.0, alphaTest: 0.15 });

  for (const [tag, face, wFrac] of [
    ['front', '+z', L.bagW * 0.78],
    ['back', '-z', L.bagW * 0.78],
    ['left', '+x', L.bagD * 0.72],
    ['right', '-x', L.bagD * 0.72]
  ]) {
    mountSurfaceDecal(`bag_mesh_grid_${tag}`, bagMesh, matMeshWeaveDecal, [wFrac, L.bagH * 0.62], {
      face,
      offsetUV: [0, 0.015 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const matPatchDecal = makeCanvasDecal('mat_catcher_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.patchBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('5.56 / .308', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = pal.patchText;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BRASS CATCHER', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.05 });

  const patchBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW * 0.48, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const patchBacking = markNamedPart(makeMesh('bag_front_velcro_patch', patchBackingGeo, matCordura));
  patchBacking.position.set(0, L.zipBaseH + L.bagH * 0.76, L.bagD * 0.5 + 0.005 * S);
  animGroup.add(patchBacking);
  patchBackingGeo.dispose();

  mountSurfaceDecal('bag_front_spec_label', patchBacking, matPatchDecal, [L.bagW * 0.44, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const molleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW * 0.72, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const [mIdx, my] of [[1, L.zipBaseH + L.bagH * 0.36], [2, L.zipBaseH + L.bagH * 0.56]]) {
    const strap = makeMesh(`bag_back_molle_${mIdx}`, molleGeo, matCordura);
    strap.position.set(0, my, -L.bagD * 0.5 - 0.005 * S);
    animGroup.add(strap);
  }
  molleGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const backBuckle = markNamedPart(makeMesh('bag_back_strap_buckle', buckleGeo, matRubber));
  backBuckle.position.set(L.bagW * 0.22, L.zipBaseH + L.bagH * 0.46, -L.bagD * 0.5 - 0.010 * S);
  animGroup.add(backBuckle);
  buckleGeo.dispose();

  const clampProfile = [
    [-L.clampD * 0.5, -L.clampH * 0.46],
    [L.clampD * 0.5, -L.clampH * 0.46],
    [L.clampD * 0.5, L.clampH * 0.22],
    [L.clampD * 0.26, L.clampH * 0.5],
    [-L.clampD * 0.26, L.clampH * 0.5],
    [-L.clampD * 0.5, L.clampH * 0.22]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampProfile, L.clampW, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const railClamp = markNamedPart(makeMesh('picatinny_rail_clamp', clampGeo, matRailAlum));
  railClamp.position.set(L.clampX, L.clampY, L.clampZ);
  animGroup.add(railClamp);
  clampGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW * 0.92, L.clampH * 0.42, 0.016 * S, 0.004 * S, 1, 2.6));
  const railJaw = makeMesh('picatinny_clamp_jaw', jawGeo, matRubber);
  railJaw.position.set(L.clampX, L.clampY - L.clampH * 0.16, L.clampZ - L.clampD * 0.48);
  animGroup.add(railJaw);
  jawGeo.dispose();

  for (const [sIdx, sx] of [[1, -L.clampW * 0.32], [2, L.clampW * 0.32]]) {
    makeStrutBetween(
      `rail_mount_standoff_${sIdx}`,
      [L.clampX + sx, L.clampY, -L.bagD * 0.5 + 0.016 * S],
      [L.clampX + sx, L.clampY, L.clampZ + L.clampD * 0.25],
      [0.011 * S, 0.010 * S],
      matSteel,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  for (const [bIdx, bx] of [[1, -L.clampW * 0.30], [2, L.clampW * 0.30]]) {
    const bolt = makeMesh(`picatinny_hex_bolt_${bIdx}`, boltGeo, matSteel);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(L.clampX + bx, L.clampY + L.clampH * 0.12, L.clampZ - L.clampD * 0.52);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const safetyPipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const safetyPip = markNamedPart(makeMesh('rail_safety_tritium_pip', safetyPipGeo, matSafetyGlow, false));
  safetyPip.position.set(L.clampX, L.clampY + L.clampH * 0.50, L.clampZ);
  animGroup.add(safetyPip);
  safetyPipGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.clampX + L.clampW * 0.48,
    L.clampY,
    L.clampZ - L.clampD * 0.22
  ], {
    role: 'qd_cam_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 95] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, openAmount * 1.25, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.012 * S], [0.072 * S, -0.010 * S], [0.088 * S, -0.016 * S], [0.088 * S, 0.016 * S], [0.072 * S, 0.010 * S], [0, 0.012 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('qd_lever_arm', leverArmGeo, matRailAlum));
  leverArm.position.set(0, 0, -0.006 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.028 * S, 10);
  const leverKnuckle = makeMesh('qd_lever_knuckle', leverKnuckleGeo, matSteel);
  leverOffset.add(leverKnuckle);
  leverKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'wire_frame_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const frameHalfW = L.bagW * 0.46;
  const frameDepth = L.bagD * 0.88;
  const hoopPts = [
    [-frameHalfW, 0.012 * S, 0.0],
    [-frameHalfW, 0.016 * S, frameDepth * 0.50],
    [-frameHalfW * 0.90, 0.014 * S, frameDepth],
    [0.0, 0.014 * S, frameDepth + 0.008 * S],
    [frameHalfW * 0.90, 0.014 * S, frameDepth],
    [frameHalfW, 0.016 * S, frameDepth * 0.50],
    [frameHalfW, 0.012 * S, 0.0],
    [0.0, 0.012 * S, -0.006 * S]
  ];
  const wireHoopGeo = makeTaperedTube(hoopPts, L.rWire, 28, 10, { closed: true, profile: 'round' });
  const wireHoop = markNamedPart(makeMesh('wire_frame_mouth_hoop', wireHoopGeo, matSteel));
  lidOffset.add(wireHoop);
  wireHoopGeo.dispose();

  for (const sx of [-1, 1]) {
    const archGeo = makeTaperedTube(
      [
        [sx * frameHalfW * 0.86, 0.012 * S, 0.008 * S],
        [sx * frameHalfW * 0.82, 0.072 * S, frameDepth * 0.24],
        [sx * frameHalfW * 0.78, 0.058 * S, frameDepth * 0.48],
        [sx * frameHalfW * 0.88, 0.014 * S, frameDepth * 0.62]
      ],
      L.rWire * 0.82, 14, 8, { profile: 'round' }
    );
    const archRib = makeMesh(`wire_deflector_rib_${sx > 0 ? 'l' : 'r'}`, archGeo, matSteel);
    lidOffset.add(archRib);
    archGeo.dispose();
  }

  const hoodFlapGeo = makeCurvedPatch(frameHalfW * 1.76, frameDepth * 0.48, 0.010 * S, 0.38, 0.45, {
    segX: 10, segY: 8, oval: 0.18
  });
  const hoodFlap = markNamedPart(makeMesh('wire_frame_deflector_hood', hoodFlapGeo, matCordura));
  hoodFlap.rotation.x = Math.PI * 0.5 - 0.16;
  hoodFlap.position.set(0, 0.056 * S, frameDepth * 0.24);
  lidOffset.add(hoodFlap);
  hoodFlapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const frontLatch = markNamedPart(makeMesh('frame_front_latch', latchGeo, matRailAlum));
  frontLatch.position.set(0, 0.012 * S, frameDepth + 0.012 * S);
  lidOffset.add(frontLatch);
  latchGeo.dispose();

  const latchGlowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2));
  const latchGlow = makeMesh('frame_latch_glow_bar', latchGlowGeo, matSafetyGlow, false);
  latchGlow.position.set(0, 0.022 * S, frameDepth + 0.018 * S);
  lidOffset.add(latchGlow);
  latchGlowGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.034 * S, 10);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`frame_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matRailAlum);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * frameHalfW * 0.62, 0.004 * S, 0);
    lidOffset.add(pin);
  }
  hingePinGeo.dispose();

  if (hasBrassCasings) {
    const caseLen = 0.072 * S;
    const caseProfile = [
      [0.0, 0.0],
      [L.rCase * 1.02, 0.0],
      [L.rCase * 1.02, caseLen * 0.06],
      [L.rCase * 0.78, caseLen * 0.09],
      [L.rCase * 0.98, caseLen * 0.14],
      [L.rCase * 0.94, caseLen * 0.68],
      [L.rCase * 0.62, caseLen * 0.80],
      [L.rCase * 0.60, caseLen],
      [0.0, caseLen]
    ];
    const casingGeo = bakeConvexEdgeHighlight(makeLatheProfile(caseProfile, 12, null, 40));

    const floorY = L.zipBaseH + L.bagH - L.cavityDepth + 0.016 * S;
    const maxInnerX = L.bagW * 0.5 - L.wallThick - 0.036 * S;
    const maxInnerZ = L.bagD * 0.5 - L.wallThick - 0.036 * S;

    const casingSpecs = [
      [-0.55, 0.02, -0.35, 1.42, 0.35, 0.22],
      [0.42, 0.02, -0.28, 1.38, -0.62, -0.18],
      [-0.12, 0.02, 0.25, 1.48, 0.95, 0.12],
      [0.58, 0.02, 0.32, 1.44, -1.15, 0.26],
      [-0.62, 0.04, 0.28, 1.26, 0.52, -0.30],
      [0.08, 0.05, -0.10, 1.32, -0.28, 0.42],
      [-0.28, 0.06, -0.05, 1.18, 1.24, -0.15],
      [0.32, 0.06, 0.12, 1.22, -0.85, 0.32],
      [-0.02, 0.08, 0.06, 1.08, 0.44, 0.55],
      [0.18, 0.09, -0.22, 1.15, -1.42, -0.24]
    ];

    for (const [idx, spec] of casingSpecs.entries()) {
      const cMesh = makeMesh(`spent_brass_casing_${idx + 1}`, casingGeo, matBrass);
      const jitterX = (rand() - 0.5) * 0.008 * S;
      const jitterZ = (rand() - 0.5) * 0.008 * S;
      cMesh.position.set(
        spec[0] * maxInnerX + jitterX,
        floorY + spec[1] * S,
        spec[2] * maxInnerZ + jitterZ
      );
      cMesh.rotation.set(spec[3], spec[4], spec[5]);
      animGroup.add(cMesh);
    }

    const loopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.5));
    for (const [sIdx, sz] of [[1, -0.036 * S], [2, 0.036 * S]]) {
      const loop = makeMesh(`side_elastic_loop_${sIdx}`, loopGeo, matCordura);
      loop.position.set(-L.bagW * 0.5 - 0.008 * S, L.zipBaseH + L.bagH * 0.56, sz);
      animGroup.add(loop);

      const spare = makeMesh(`side_spare_casing_${sIdx}`, casingGeo, matBrass);
      spare.position.set(-L.bagW * 0.5 - 0.014 * S, L.zipBaseH + L.bagH * 0.46, sz);
      spare.rotation.set(0.06 * (sIdx === 1 ? 1 : -1), 0.3 * sIdx, 0.05);
      animGroup.add(spare);
    }
    loopGeo.dispose();
    casingGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.zipBaseH + L.bagH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.074 * S, frameDepth * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_brass_catcher_body',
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