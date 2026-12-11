// Asset: brush_pan | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan dustpan & nested palm-grip brush set with hinged dust-hood and zeroed rest pose.

export const meta = {
  id: 'brush_pan',
  name: 'Brush and Dustpan Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_tool', 'customizable_colorway'],
  sceneTags: ['brush', 'dustpan', 'cleaning', 'workshop', 'artisan', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the dustpan scoop tray for swept debris, dust, or small pickups',
    top_stack: 'Top of the hinged dust-hood and brush assembly for small props or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_beech',
      options: ['artisan_beech', 'cozy_mint', 'workshop_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasHandBrush: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Beech Set',
      values: { colorway: 'artisan_beech', accentColor: '', panWidth: 0.38, hasHandBrush: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Pan',
      values: { colorway: 'cozy_mint', accentColor: '', panWidth: 0.28, hasHandBrush: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Workshop Set',
      values: { colorway: 'workshop_iron', accentColor: '', panWidth: 0.48, hasHandBrush: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Workshop Night Glow',
      values: { colorway: 'workshop_iron', accentColor: '#FF9E2C', panWidth: 0.40, hasHandBrush: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Mint Scoop',
      values: { colorway: 'cozy_mint', accentColor: '#00E5FF', panWidth: 0.44, hasHandBrush: false, openAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'standing_push_broom',
    'wooden_mop_bucket',
    'workshop_tool_caddy',
    'woven_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_beech', 'cozy_mint', 'workshop_iron'], 'artisan_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panWidth = clamp(options.panWidth, 0.28, 0.48, 0.38);
  const hasHandBrush = options.hasHandBrush !== undefined ? Boolean(options.hasHandBrush) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panWidth, hasHandBrush, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    artisan_beech: {
      pan: '#E6DEC8',
      wood: '#A67244',
      rubber: '#343A42',
      bristle: '#D6B98C',
      metal: '#D4A24C',
      leather: '#6E4726',
      emblem: '#FF9E2C'
    },
    cozy_mint: {
      pan: '#67B7A4',
      wood: '#C29460',
      rubber: '#3E4752',
      bristle: '#EDE3CF',
      metal: '#B8C4D0',
      leather: '#7D5130',
      emblem: '#00E5FF'
    },
    workshop_iron: {
      pan: '#47505C',
      wood: '#6E4726',
      rubber: '#282C33',
      bristle: '#B8874A',
      metal: '#D4A24C',
      leather: '#4E321B',
      emblem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_beech;
  const emblemHex = resolveHex(accentColor, pal.emblem);

  const S = scaleVal;
  const panW = panWidth * S;
  const panD = 0.36 * S;
  const wallT = 0.014 * S;
  const innerW = panW - wallT * 2;
  const floorT = 0.015 * S;
  const floorY = 0.008 * S;
  const frontLipH = 0.018 * S;
  const panWallH = 0.118 * S;
  const hingeZ = -panD * 0.5 + wallT * 0.5;
  const handleLen = 0.24 * S;
  const handleTilt = 0.24;
  const hoodD = 0.105 * S;
  const bristleH = 0.052 * S;
  const brushBlockW = innerW * 0.78;
  const brushBlockH = 0.028 * S;
  const brushBlockD = 0.115 * S;
  const brushCenterZ = panD * 0.54;
  const rHandle = 0.019 * S;
  const rRivet = 0.0065 * S;
  const rRing = 0.016 * S;

  const L = strictLayout({
    S, panW, panD, wallT, innerW, floorT, floorY, frontLipH, panWallH,
    hingeZ, handleLen, handleTilt, hoodD, bristleH,
    brushBlockW, brushBlockH, brushBlockD, brushCenterZ,
    rHandle, rRivet, rRing
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matPan = makeMat('mat_pan_body', 'primary_surface', {
    color: pal.pan, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.42,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_rubber_lip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_lanyard_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matEmblem = makeMat('mat_emblem_core', 'emissive_core', {
    color: emblemHex, roughness: 0.14, metalness: 0.18,
    emissive: emblemHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: emblemHex, dayEmissiveIntensity: 0.12,
    nightEmissive: emblemHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_beech;
    const eHex = rHex(applied.accentColor, p.emblem);
    if (matByName.mat_pan_body) matByName.mat_pan_body.color.set(p.pan);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_rubber_lip) matByName.mat_rubber_lip.color.set(p.rubber);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
    if (matByName.mat_lanyard_leather) matByName.mat_lanyard_leather.color.set(p.leather);
    if (matByName.mat_emblem_core) {
      matByName.mat_emblem_core.color.set(eHex);
      setDayEmissive(matByName.mat_emblem_core, eHex, 0.12);
      setNightEmissive(matByName.mat_emblem_core, eHex, 1.25);
    }
  });

  // 1. Dustpan Scoop Floor, Ribs & Front Rubber Lip
  const floorGeo = makeRoundedBox(L.panW - L.wallT * 0.6, L.floorT, L.panD - 0.022 * S, 0.005 * S, 2, smooth);
  const floorMesh = markNamedPart(makeMesh('pan_floor', floorGeo, matPan));
  floorMesh.position.set(0, L.floorY + L.floorT * 0.5, -0.010 * S);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, 0.007 * S, L.panD * 0.62, 0.003 * S, 1, 2.5);
  for (const [ri, rx] of [-L.innerW * 0.28, 0, L.innerW * 0.28].entries()) {
    const rib = makeMesh(`pan_floor_rib_${ri + 1}`, ribGeo, matPan);
    rib.position.set(rx, L.floorY + L.floorT + 0.002 * S, -0.012 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const lipProfile = [
    [-0.018 * S, 0.0],
    [0.024 * S, 0.0],
    [0.024 * S, 0.004 * S],
    [-0.010 * S, L.floorY + L.floorT + 0.002 * S],
    [-0.018 * S, L.floorY + L.floorT + 0.002 * S]
  ];
  const lipGeo = makeBeveledExtrude(lipProfile, L.panW + 0.004 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2
  });
  const lipMesh = markNamedPart(makeMesh('pan_rubber_lip', lipGeo, matRubber));
  lipMesh.position.set(0, 0, L.panD * 0.5 - 0.012 * S);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // 2. Sculpted Tapered Side Walls, Rim Beads, Rear Splash Wall & Feet
  const halfD = L.panD * 0.5;
  const sideWallPts = [
    [-halfD, L.floorY],
    [halfD - 0.018 * S, L.floorY],
    [halfD - 0.018 * S, L.floorY + L.frontLipH],
    [halfD * 0.28, L.panWallH * 0.56],
    [-halfD * 0.52, L.panWallH],
    [-halfD, L.panWallH]
  ];
  const sideWallGeo = makeBeveledExtrude(sideWallPts, L.wallT, 0.0035 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  });

  const rimPts = [
    [0, L.panWallH + 0.002 * S, -halfD + 0.004 * S],
    [0, L.panWallH + 0.002 * S, -halfD * 0.50],
    [0, L.panWallH * 0.57, halfD * 0.28],
    [0, L.floorY + L.frontLipH + 0.002 * S, halfD - 0.020 * S]
  ];
  const rimGeo = makeTaperedTube(rimPts, [0.009 * S, 0.0085 * S, 0.0075 * S, 0.006 * S], 14, 8, { capEnds: true });
  const footGeo = makeRoundedBox(0.054 * S, L.floorY + 0.008 * S, 0.044 * S, 0.005 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wall = markNamedPart(makeMesh(`pan_wall_${tag}`, sideWallGeo, matPan));
    wall.position.set(sx * (L.panW * 0.5 - L.wallT * 0.5), 0, 0);
    animGroup.add(wall);

    const rim = makeMesh(`pan_rim_${tag}`, rimGeo, matMetal);
    rim.position.set(sx * (L.panW * 0.5 - L.wallT * 0.5), 0, 0);
    animGroup.add(rim);

    const foot = makeMesh(`pan_foot_${tag}`, footGeo, matRubber);
    foot.position.set(sx * (L.panW * 0.5 - 0.042 * S), (L.floorY + 0.008 * S) * 0.5, -halfD + 0.036 * S);
    animGroup.add(foot);
  }
  sideWallGeo.dispose();
  rimGeo.dispose();
  footGeo.dispose();

  const backWallH = L.panWallH - L.floorY;
  const backWallGeo = makeRoundedBox(L.panW, backWallH, L.wallT * 1.15, 0.005 * S, 2, smooth);
  const backWallMesh = markNamedPart(makeMesh('pan_back_wall', backWallGeo, matPan));
  backWallMesh.position.set(0, L.floorY + backWallH * 0.5, L.hingeZ);
  animGroup.add(backWallMesh);
  backWallGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panW * 0.72, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const backRib = makeMesh('pan_back_rib', backRibGeo, matMetal);
  backRib.position.set(0, L.floorY + backWallH * 0.26, L.hingeZ - L.wallT * 0.65);
  animGroup.add(backRib);
  backRibGeo.dispose();

  // Rear Maker Mark Decal on unobstructed -Z face of pan_back_wall
  const matBrandDecal = makeCanvasDecal('mat_pan_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EAD6';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WORKSHOP NO.4', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('pan_back_decal', backWallMesh, matBrandDecal, [L.panW * 0.36, 0.036 * S], {
    face: '-z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Ergonomic Rear Handle Assembly
  const handleRootY = L.floorY + backWallH * 0.62;
  const handleRootZ = L.hingeZ - L.wallT * 0.35;
  const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.056 * S, 0.006 * S, 2, 2.5));
  const tangMesh = markNamedPart(makeMesh('pan_handle_tang', tangGeo, matMetal));
  tangMesh.position.set(0, handleRootY, handleRootZ - 0.018 * S);
  tangMesh.rotation.x = L.handleTilt;
  animGroup.add(tangMesh);
  tangGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const r = makeMesh(`pan_tang_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    r.position.set(sx * 0.018 * S, handleRootY + 0.012 * S, handleRootZ - 0.016 * S);
    animGroup.add(r);
  }

  // Localized Emblem Medallion on top of handle tang
  const bezelGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.008 * S, 12);
  const bezelMesh = makeMesh('pan_emblem_bezel', bezelGeo, matMetal);
  bezelMesh.position.set(0, handleRootY + 0.014 * S, handleRootZ - 0.024 * S);
  bezelMesh.rotation.x = L.handleTilt;
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('pan_emblem_core', coreGeo, matEmblem, false));
  coreMesh.position.set(0, handleRootY + 0.019 * S, handleRootZ - 0.025 * S);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const gripProfile = [
    [0, 0],
    [L.rHandle * 0.78, 0],
    [L.rHandle * 0.84, L.handleLen * 0.14],
    [L.rHandle * 1.04, L.handleLen * 0.52],
    [L.rHandle * 1.12, L.handleLen * 0.84],
    [L.rHandle * 0.86, L.handleLen * 0.96],
    [0, L.handleLen]
  ];
  const gripGeo = makeLatheProfile(gripProfile, 16);
  const gripMesh = markNamedPart(makeMesh('pan_handle_grip', gripGeo, matWood));
  gripMesh.position.set(0, handleRootY + 0.004 * S, handleRootZ - 0.036 * S);
  gripMesh.rotation.x = -Math.PI * 0.5 + L.handleTilt;
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(L.rHandle * 0.92, L.rHandle * 0.96, 0.022 * S, 14);
  const ferruleMesh = makeMesh('pan_handle_ferrule', ferruleGeo, matMetal);
  ferruleMesh.position.set(0, handleRootY + 0.006 * S, handleRootZ - 0.044 * S);
  ferruleMesh.rotation.x = -Math.PI * 0.5 + L.handleTilt;
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const tipY = handleRootY + 0.004 * S + Math.sin(L.handleTilt) * L.handleLen;
  const tipZ = handleRootZ - 0.036 * S - Math.cos(L.handleTilt) * L.handleLen;
  const capGeo = new THREE.CylinderGeometry(L.rHandle * 0.82, L.rHandle * 0.92, 0.014 * S, 14);
  const capMesh = makeMesh('pan_handle_cap', capGeo, matMetal);
  capMesh.position.set(0, tipY, tipZ);
  capMesh.rotation.x = -Math.PI * 0.5 + L.handleTilt;
  animGroup.add(capMesh);
  capGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0038 * S, 8, 16);
  const ringMesh = makeMesh('pan_hang_ring', ringGeo, matMetal);
  ringMesh.position.set(0, tipY + Math.sin(L.handleTilt) * 0.018 * S, tipZ - Math.cos(L.handleTilt) * 0.018 * S);
  ringMesh.rotation.x = Math.PI * 0.5 + L.handleTilt;
  animGroup.add(ringMesh);
  ringGeo.dispose();

  const cordPts = [
    [0, tipY + Math.sin(L.handleTilt) * 0.024 * S, tipZ - Math.cos(L.handleTilt) * 0.024 * S],
    [0.018 * S, tipY + 0.012 * S, tipZ - 0.068 * S],
    [0, tipY - 0.004 * S, tipZ - 0.088 * S],
    [-0.018 * S, tipY + 0.012 * S, tipZ - 0.068 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 14, 6, { closed: true });
  const cordMesh = makeMesh('pan_hang_cord', cordGeo, matLeather);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Hinged Dust-Guard Hood & Articulated Nested Hand Brush (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.panWallH, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const hoodGeo = makeRoundedBox(L.panW - 0.008 * S, 0.016 * S, L.hoodD, 0.006 * S, 2, smooth);
  const hoodMesh = markNamedPart(makeMesh('pan_rear_hood', hoodGeo, matPan));
  hoodMesh.position.set(0, 0.006 * S, L.hoodD * 0.46);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.036 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`pan_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.panW * 0.32), 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const clipJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.024 * S, 0.028 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const jaw = makeMesh(`brush_clip_jaw_${sx > 0 ? 'l' : 'r'}`, clipJawGeo, matMetal);
    jaw.position.set(sx * 0.028 * S, 0.018 * S, L.hoodD * 0.72);
    lidOffset.add(jaw);
  }
  clipJawGeo.dispose();

  if (hasHandBrush) {
    // Brush rests inside the dustpan scoop when openAmount = 0 and swings cleanly up with lid_pivot
    const brushWorldCenterY = L.floorY + L.floorT + L.bristleH + L.brushBlockH * 0.5 + 0.010 * S;
    const brushLocalY = brushWorldCenterY - L.panWallH;
    const brushLocalZ = L.brushCenterZ;

    const blockGeo = makeRoundedBox(L.brushBlockW, L.brushBlockH, L.brushBlockD, 0.009 * S, 2, smooth, 0.94);
    const blockMesh = markNamedPart(makeMesh('brush_head_block', blockGeo, matWood));
    blockMesh.position.set(0, brushLocalY, brushLocalZ);
    lidOffset.add(blockMesh);
    blockGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brushBlockW + 0.006 * S, 0.009 * S, L.brushBlockD + 0.006 * S, 0.003 * S, 1, 2.5));
    const trimMesh = makeMesh('brush_trim_band', trimGeo, matMetal);
    trimMesh.position.set(0, brushLocalY - L.brushBlockH * 0.34, brushLocalZ);
    lidOffset.add(trimMesh);
    trimGeo.dispose();

    // Curved ergonomic palm-grip arch bridging front-to-rear of brush block (stays strictly Z > 0 in lidOffset)
    const archPts = [
      [0, brushLocalY + L.brushBlockH * 0.32, brushLocalZ - L.brushBlockD * 0.34],
      [0, brushLocalY + L.brushBlockH * 0.5 + 0.044 * S, brushLocalZ - L.brushBlockD * 0.24],
      [0, brushLocalY + L.brushBlockH * 0.5 + 0.054 * S, brushLocalZ],
      [0, brushLocalY + L.brushBlockH * 0.5 + 0.044 * S, brushLocalZ + L.brushBlockD * 0.24],
      [0, brushLocalY + L.brushBlockH * 0.32, brushLocalZ + L.brushBlockD * 0.34]
    ];
    const archGeo = makeTaperedTube(archPts, [0.014 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.014 * S], 18, 10, {
      profile: 'round', capEnds: true
    });
    const archMesh = markNamedPart(makeMesh('brush_arch_handle', archGeo, matWood));
    lidOffset.add(archMesh);
    archGeo.dispose();

    const collarGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.014 * S, 12);
    for (const sz of [-1, 1]) {
      const collar = makeMesh(`brush_handle_collar_${sz > 0 ? 'f' : 'b'}`, collarGeo, matMetal);
      collar.position.set(0, brushLocalY + L.brushBlockH * 0.48, brushLocalZ + sz * L.brushBlockD * 0.33);
      lidOffset.add(collar);

      const bRiv = makeMesh(`brush_block_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      bRiv.position.set(0, brushLocalY + L.brushBlockH * 0.52, brushLocalZ + sz * L.brushBlockD * 0.44);
      lidOffset.add(bRiv);
    }
    collarGeo.dispose();

    // Bridge strut from rear hood clip to brush block so the nested brush is physically docked
    const dockGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.4);
    const dockMesh = makeMesh('brush_dock_bridge', dockGeo, matMetal);
    dockMesh.position.set(0, 0.004 * S, L.hoodD * 0.88);
    lidOffset.add(dockMesh);
    dockGeo.dispose();

    // Multi-layered splayed bristles (embedded into brush block underside, clearing pan floor by 8mm)
    const bristleCoreGeo = makeRoundedBox(L.brushBlockW * 0.90, L.bristleH + 0.010 * S, L.brushBlockD * 0.84, 0.008 * S, 2, 2.2, 0.90);
    const bristleCore = markNamedPart(makeMesh('brush_bristle_core', bristleCoreGeo, matBristle));
    bristleCore.position.set(0, brushLocalY - L.brushBlockH * 0.5 - L.bristleH * 0.5 + 0.005 * S, brushLocalZ);
    lidOffset.add(bristleCore);
    bristleCoreGeo.dispose();

    const tuftW = (L.brushBlockW * 0.92) / 5;
    const tuftGeo = makeRoundedBox(tuftW * 0.86, L.bristleH + 0.008 * S, L.brushBlockD * 0.92, 0.006 * S, 1, 2.2, 0.92);
    for (let ti = 0; ti < 5; ti++) {
      const tx = -L.brushBlockW * 0.38 + ti * (L.brushBlockW * 0.76 / 4);
      const tuft = makeMesh(`brush_bristle_tuft_${ti + 1}`, tuftGeo, matBristle);
      tuft.position.set(tx, brushLocalY - L.brushBlockH * 0.5 - L.bristleH * 0.5 + 0.004 * S, brushLocalZ);
      tuft.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.06);
      lidOffset.add(tuft);
    }
    tuftGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + L.floorT + 0.025 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, hasHandBrush ? 0.068 * S : 0.016 * S, hasHandBrush ? L.brushCenterZ : L.hoodD * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([floorMesh, backWallMesh, lipMesh, gripMesh], {
    name: 'col_brush_pan_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_brush_pan_lid',
    type: 'box',
    parentNode: lidOffset,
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