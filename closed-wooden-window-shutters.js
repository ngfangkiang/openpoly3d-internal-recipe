// Asset: closed_wooden_window_shutters | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted cottage window casing with twin hinged louvered/planked wooden shutters,
// forged iron strap hinges, optional pivoted storm latch bar & sill rail, and night-lit leaded glass bay.

export const meta = {
  id: 'closed_wooden_window_shutters',
  name: 'Closed Wooden Window Shutters',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_shutters', 'night_glow', 'customizable_colorway'],
  sceneTags: ['window', 'shutters', 'wood', 'cottage', 'wall_prop', 'hinged', 'architecture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Top of the projecting wooden sill for flower pots, lanterns, or small props',
    interior_socket: 'Inside the recessed window bay behind the shutters for lantern or glow effects',
    wall_mount: 'Rear wall-mounting anchor centered on the back casing frame'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cottage_oak',
      options: ['cottage_oak', 'harbor_slate', 'weathered_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shutterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.86,
      max: 1.46,
      step: 0.06
    },
    hasCrossBar: {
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
      label: 'Closed Cottage Shutters',
      values: { colorway: 'cottage_oak', accentColor: '', shutterWidth: 1.16, hasCrossBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Casement Shutters',
      values: { colorway: 'weathered_cedar', accentColor: '', shutterWidth: 0.86, hasCrossBar: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Harbor Shutters',
      values: { colorway: 'harbor_slate', accentColor: '', shutterWidth: 1.46, hasCrossBar: true, openAmount: 0.45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Shutters',
      values: { colorway: 'cottage_oak', accentColor: '#FF9E2C', shutterWidth: 1.22, hasCrossBar: true, openAmount: 0.25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unbarred Shutters',
      values: { colorway: 'harbor_slate', accentColor: '#00E5FF', shutterWidth: 1.34, hasCrossBar: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cottage_window_flower_box',
    'wall_mounted_harbor_lantern',
    'rustic_wooden_cottage_door',
    'coastal_chimney_pot'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cottage_oak', 'harbor_slate', 'weathered_cedar'], 'cottage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shutterWidth = clamp(options.shutterWidth, 0.86, 1.46, 1.16);
  const hasCrossBar = options.hasCrossBar !== undefined ? Boolean(options.hasCrossBar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shutterWidth, hasCrossBar, openAmount, nightMode, scale: scaleVal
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
    cottage_oak: {
      shutter: '#9C6B3F',
      darkWood: '#6E4726',
      frame: '#7D5330',
      iron: '#3A414A',
      brass: '#D4A24C',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    harbor_slate: {
      shutter: '#4D728A',
      darkWood: '#3B5668',
      frame: '#EAE2D3',
      iron: '#323942',
      brass: '#D9A84E',
      glass: '#9AD8F5',
      glow: '#FFB347'
    },
    weathered_cedar: {
      shutter: '#876348',
      darkWood: '#5A4130',
      frame: '#664B38',
      iron: '#42474E',
      brass: '#C99642',
      glass: '#88C4DC',
      glow: '#FF9428'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cottage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const winW = shutterWidth * S;
  const winH = 1.24 * S;
  const frameD = 0.14 * S;
  const frameBorder = 0.085 * S;
  const recessDepth = 0.095 * S;
  const corbelH = hasCrossBar ? 0.13 * S : 0.02 * S;
  const sillH = 0.068 * S;
  const sillW = winW + 0.16 * S;
  const sillD = frameD + 0.11 * S;
  const sillCenterY = corbelH + sillH * 0.5;
  const frameBotY = corbelH + sillH;
  const frameCenterY = frameBotY + winH * 0.5;
  const headerH = 0.082 * S;
  const headerW = winW + 0.14 * S;
  const headerD = frameD + 0.075 * S;
  const headerCenterY = frameBotY + winH + headerH * 0.5;
  const frameFrontZ = frameD;
  const innerW = winW - frameBorder * 2;
  const innerH = winH - frameBorder * 2;
  const hingeX = winW * 0.5 - 0.024 * S;
  const hingeZ = frameFrontZ + 0.024 * S;
  const leafW = hingeX - 0.008 * S;
  const leafH = winH - 0.036 * S;
  const leafD = 0.044 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, winW, winH, frameD, frameBorder, recessDepth, corbelH,
    sillH, sillW, sillD, sillCenterY, frameBotY, frameCenterY,
    headerH, headerW, headerD, headerCenterY, frameFrontZ,
    innerW, innerH, hingeX, hingeZ, leafW, leafH, leafD, smoothVal
  });

  const matShutter = makeMat('mat_shutter_wood', 'wood_natural', {
    color: pal.shutter, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matDarkWood = makeMat('mat_shutter_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_window_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_shutter_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_shutter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_window_glass', 'emissive_core', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cottage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shutter_wood) matByName.mat_shutter_wood.color.set(p.shutter);
    if (matByName.mat_shutter_dark_wood) matByName.mat_shutter_dark_wood.color.set(p.darkWood);
    if (matByName.mat_window_frame) matByName.mat_window_frame.color.set(p.frame);
    if (matByName.mat_shutter_iron) matByName.mat_shutter_iron.color.set(p.iron);
    if (matByName.mat_shutter_brass) matByName.mat_shutter_brass.color.set(p.brass);
    if (matByName.mat_window_glass) {
      matByName.mat_window_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_window_glass, gHex, 0.06);
      setNightEmissive(matByName.mat_window_glass, gHex, 1.35);
    }
  });

  // --- Primary: Recessed Window Frame, Sill, Header & Drip Cap ---
  const frameGeo = makeRecessedPanel(L.winW, L.winH, L.frameD, L.frameBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('window_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.frameCenterY, L.frameD * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.014 * S, 2, L.smoothVal));
  const sillMesh = markNamedPart(makeMesh('window_sill', sillGeo, matDarkWood));
  sillMesh.position.set(0, L.sillCenterY, L.sillD * 0.5);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.014 * S, 2, L.smoothVal));
  const headerMesh = markNamedPart(makeMesh('window_header', headerGeo, matDarkWood));
  headerMesh.position.set(0, L.headerCenterY, L.headerD * 0.5);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const dripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW + 0.05 * S, 0.032 * S, L.headerD + 0.035 * S, 0.008 * S, 2, L.smoothVal, 0.94));
  const dripCap = makeMesh('window_drip_cap', dripCapGeo, matIron);
  dripCap.position.set(0, L.headerCenterY + L.headerH * 0.5 + 0.012 * S, (L.headerD + 0.025 * S) * 0.5);
  animGroup.add(dripCap);
  dripCapGeo.dispose();

  // Rear mounting cleats & corner anchor plates for back_34 architectural polish
  const rearCleatGeo = makeRoundedBox(L.winW - 0.10 * S, 0.075 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  for (const [ci, cy] of [[1, L.frameCenterY + L.winH * 0.34], [2, L.frameCenterY - L.winH * 0.34]]) {
    const cleat = makeMesh(`rear_mount_cleat_${ci}`, rearCleatGeo, matDarkWood);
    cleat.position.set(0, cy, 0.006 * S);
    animGroup.add(cleat);
  }
  rearCleatGeo.dispose();

  const rearBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 8);
  rearBoltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`rear_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearBoltGeo, matIron);
      bolt.position.set(sx * (L.winW * 0.5 - 0.09 * S), L.frameCenterY + sy * L.winH * 0.34, -0.002 * S);
      animGroup.add(bolt);
    }
  }
  rearBoltGeo.dispose();

  // --- Interior Recessed Glass & Stepped Mullions (Zero BLIND_SEALED_DOOR / Zero Z-fighting) ---
  const glassBackZ = L.frameD - L.recessDepth + 0.012 * S;
  const glassGeo = makeRoundedBox(L.innerW - 0.014 * S, L.innerH - 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('window_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.frameCenterY, glassBackZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const vMullionGeo = makeRoundedBox(0.036 * S, L.innerH + 0.01 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const vMullion = makeMesh('window_mullion_v', vMullionGeo, matFrame);
  vMullion.position.set(0, L.frameCenterY, glassBackZ + 0.018 * S);
  animGroup.add(vMullion);
  vMullionGeo.dispose();

  const hMuntinGeo = makeRoundedBox(L.innerW + 0.01 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [mi, my] of [[1, L.frameCenterY + L.innerH * 0.16], [2, L.frameCenterY - L.innerH * 0.16]]) {
    const muntin = makeMesh(`window_muntin_h_${mi}`, hMuntinGeo, matFrame);
    muntin.position.set(0, my, glassBackZ + 0.026 * S);
    animGroup.add(muntin);
  }
  hMuntinGeo.dispose();

  // Carved cottage rosette medallion on top header lintel
  const matMedallionDecal = makeCanvasDecal('mat_header_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#3B2818';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, w * 0.11, h * 0.045, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  const medallionSize = Math.min(L.headerH * 0.84, 0.072 * S);
  const medallionMesh = mountSurfaceDecal('header_medallion', headerMesh, matMedallionDecal, [medallionSize, medallionSize], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  if (medallionMesh) markNamedPart(medallionMesh);

  // --- Shared Shutter Geometries ---
  const leafBorder = 0.052 * S;
  const leafPanelGeo = makeRecessedPanel(L.leafW, L.leafH, L.leafD, leafBorder, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.012 * S, 0.068 * S, L.leafD + 0.008 * S, 0.008 * S, 1, L.smoothVal));
  const louverW = L.leafW - leafBorder * 2 + 0.012 * S;
  const louverGeo = makeRoundedBox(louverW, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const lowerBayH = L.leafH * 0.44 - leafBorder;
  const plankCount = 3;
  const plankW = (L.leafW - leafBorder * 2 - 0.012 * S) / plankCount;
  const plankGeo = makeRoundedBox(plankW - 0.005 * S, lowerBayH + 0.01 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const strapLen = L.leafW * 0.68;
  const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, -0.022 * S],
      [strapLen * 0.78, -0.018 * S],
      [strapLen * 0.90, -0.030 * S],
      [strapLen, 0],
      [strapLen * 0.90, 0.030 * S],
      [strapLen * 0.78, 0.018 * S],
      [0, 0.022 * S]
    ],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const rPin = 0.013 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rPin, rPin, 0.064 * S, 8);
  const framePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.034 * S], [0.022 * S, 0.034 * S], [0.018 * S, -0.028 * S], [0, -0.042 * S], [-0.018 * S, -0.028 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const rRing = 0.028 * S;
  const pullRingGeo = new THREE.TorusGeometry(rRing, 0.0065 * S, 8, 14);
  const hingeYOffsets = [L.leafH * 0.32, -L.leafH * 0.32];

  const buildShutterLeaf = (side) => {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const openRad = sgn * openAmount * 2.35;

    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.hingeX, L.frameCenterY, L.hingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isLeft ? { y: [0, 155] } : { y: [-155, 0] },
      defaultOpenRatio: openAmount
    }));
    const offset = makeOffsetGroup(pivot, `shutter_open_offset_${side}`, { rot: [0, openRad, 0] });

    const leafCenterX = -sgn * (L.leafW * 0.5);
    const leafMesh = markNamedPart(makeMesh(`shutter_leaf_${side}`, leafPanelGeo, matShutter));
    leafMesh.position.set(leafCenterX, 0, L.leafD * 0.5);
    offset.add(leafMesh);

    const midRail = makeMesh(`shutter_mid_rail_${side}`, midRailGeo, matDarkWood);
    midRail.position.set(leafCenterX, -0.04 * S, L.leafD * 0.5);
    offset.add(midRail);

    // Upper bay angled louvers
    const louverCount = 5;
    const upperBotY = 0.015 * S;
    const upperTopY = L.leafH * 0.5 - leafBorder - 0.03 * S;
    for (let i = 0; i < louverCount; i++) {
      const t = louverCount > 1 ? i / (louverCount - 1) : 0.5;
      const ly = upperBotY + t * (upperTopY - upperBotY);
      const louver = makeMesh(`shutter_louver_${side}_${i + 1}`, louverGeo, matShutter);
      louver.position.set(leafCenterX, ly, L.leafD * 0.56);
      louver.rotation.set(0.42 + (rand() - 0.5) * 0.035, 0, (rand() - 0.5) * 0.015);
      offset.add(louver);
    }

    // Lower bay tongue-and-groove vertical planks
    const lowerCenterY = -L.leafH * 0.5 + leafBorder + lowerBayH * 0.5;
    for (let p = 0; p < plankCount; p++) {
      const px = leafCenterX + (p - (plankCount - 1) * 0.5) * plankW;
      const plank = makeMesh(`shutter_plank_${side}_${p + 1}`, plankGeo, matDarkWood);
      plank.position.set(px, lowerCenterY, L.leafD * 0.52);
      plank.rotation.z = (rand() - 0.5) * 0.012;
      offset.add(plank);
    }

    // Center seam astragal overlap batten on left shutter only (zero Z-fighting)
    if (isLeft) {
      const astragalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.leafH - 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5));
      const astragal = makeMesh('shutter_center_astragal', astragalGeo, matDarkWood);
      astragal.position.set(-L.leafW - 0.004 * S, 0, L.leafD + 0.007 * S);
      offset.add(astragal);
      astragalGeo.dispose();
    }

    // Forged iron strap hinges, pintle barrels, frame jamb plates & brass rivets
    for (const [hi, hy] of hingeYOffsets.entries()) {
      const knuckle = makeMesh(`hinge_knuckle_${side}_${hi + 1}`, knuckleGeo, matIron);
      knuckle.position.set(0, hy, 0);
      offset.add(knuckle);

      const strap = makeMesh(`hinge_strap_${side}_${hi + 1}`, strapGeo, matIron);
      strap.position.set(0, hy, L.leafD + 0.006 * S);
      if (isLeft) strap.rotation.y = Math.PI;
      offset.add(strap);

      for (let r = 0; r < 3; r++) {
        const rx = -sgn * (0.06 * S + r * (strapLen * 0.28));
        const rivet = makeMesh(`hinge_rivet_${side}_${hi + 1}_${r + 1}`, rivetGeo, matBrass);
        rivet.position.set(rx, hy, L.leafD + 0.014 * S);
        offset.add(rivet);
      }

      const framePlate = makeMesh(`frame_hinge_plate_${side}_${hi + 1}`, framePlateGeo, matIron);
      framePlate.position.set(sgn * (L.hingeX + 0.004 * S), L.frameCenterY + hy, L.frameFrontZ + 0.008 * S);
      animGroup.add(framePlate);
    }

    // Central brass escutcheon & forged iron ring pull
    const pullX = -sgn * (L.leafW - 0.072 * S);
    const pullY = -0.04 * S;
    const escutcheon = makeMesh(`shutter_escutcheon_${side}`, escutcheonGeo, matBrass);
    escutcheon.position.set(pullX, pullY, L.leafD + 0.009 * S);
    offset.add(escutcheon);

    const ring = makeMesh(`shutter_ring_pull_${side}`, pullRingGeo, matIron);
    ring.position.set(pullX, pullY - 0.018 * S, L.leafD + 0.022 * S);
    ring.rotation.x = 0.24;
    offset.add(ring);

    addAutoCollider(leafMesh, {
      name: `col_shutter_${side}`,
      type: 'box',
      parentNode: offset,
      layer: 'prop'
    });

    return { pivot, offset };
  };

  const shutterL = buildShutterLeaf('l');
  const shutterR = buildShutterLeaf('r');

  leafPanelGeo.dispose();
  midRailGeo.dispose();
  louverGeo.dispose();
  plankGeo.dispose();
  strapGeo.dispose();
  knuckleGeo.dispose();
  framePlateGeo.dispose();
  rivetGeo.dispose();
  escutcheonGeo.dispose();
  pullRingGeo.dispose();

  // --- Conditional Structure: Pivoted Storm Latch Bar, Sill Corbels & Guard Rail ---
  if (hasCrossBar) {
    const barAnchorX = -(L.leafW * 0.45);
    const barY = -0.04 * S;
    const barZ = L.leafD + 0.036 * S;
    const barLen = L.leafW * 1.15;

    const latchBarPivot = markNamedPart(mountPivotAtLocal('latch_bar_pivot', shutterL.offset, [barAnchorX, barY, barZ], {
      role: 'latch_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 92] },
      defaultOpenRatio: openAmount
    }));
    const barTiltRad = openAmount > 0.02 ? 1.48 : 0;
    const latchBarOffset = makeOffsetGroup(latchBarPivot, 'latch_bar_offset', { rot: [0, 0, barTiltRad] });

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.056 * S, 0.032 * S, 0.008 * S, 2, L.smoothVal));
    const barMesh = markNamedPart(makeMesh('latch_bar', barGeo, matDarkWood));
    barMesh.position.set(-barLen * 0.36, 0, 0);
    latchBarOffset.add(barMesh);
    barGeo.dispose();

    const pinCapGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.046 * S, 8);
    pinCapGeo.rotateX(Math.PI * 0.5);
    const pinCap = makeMesh('latch_bar_pivot_bolt', pinCapGeo, matBrass);
    pinCap.position.set(0, 0, 0.004 * S);
    latchBarOffset.add(pinCap);
    pinCapGeo.dispose();

    // Iron U-keep mounted on the right shutter leaf to cradle the storm bar when closed
    const keepBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.095 * S, 0.048 * S, 0.006 * S, 1, 2.5));
    const keepBracket = makeMesh('latch_bar_keep_r', keepBackGeo, matIron);
    keepBracket.position.set(L.leafW * 0.45, barY - 0.018 * S, L.leafD + 0.024 * S);
    shutterR.offset.add(keepBracket);
    keepBackGeo.dispose();

    // Sculpted wooden corbels underneath the window sill
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0, L.corbelH], [L.sillD * 0.78, L.corbelH], [L.sillD * 0.62, L.corbelH * 0.48], [L.sillD * 0.24, 0]],
      0.064 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const corbel = makeMesh(`sill_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matDarkWood);
      corbel.position.set(sx * (L.winW * 0.36), 0, 0.01 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Forged iron sill guard rail (prevents flower pots from sliding off the sill)
    const railY = L.frameBotY + 0.065 * S;
    const railZ = L.sillD - 0.022 * S;
    const railBarGeo = makeRoundedBox(L.sillW - 0.08 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    const railBar = markNamedPart(makeMesh('sill_guard_rail', railBarGeo, matIron));
    railBar.position.set(0, railY, railZ);
    animGroup.add(railBar);
    railBarGeo.dispose();

    const postGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.075 * S, 8);
    for (const [pi, px] of [[1, -L.sillW * 0.42], [2, 0], [3, L.sillW * 0.42]]) {
      const post = makeMesh(`sill_guard_post_${pi}`, postGeo, matIron);
      post.position.set(px, L.frameBotY + 0.032 * S, railZ);
      animGroup.add(post);
    }
    postGeo.dispose();
  }

  // --- Sockets & Colliders ---
  addSocket('window_sill', animGroup, [0, L.frameBotY, L.frameFrontZ + 0.052 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.frameCenterY, glassBackZ + 0.035 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.frameCenterY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider([frameMesh, sillMesh, headerMesh], {
    name: 'col_window_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}