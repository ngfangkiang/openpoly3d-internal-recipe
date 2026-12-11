// Asset: cracked_vanity_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted antique vanity table with tilting cracked arched mirror, sliding velvet drawer, fallen shards & vintage bulbs.

export const meta = {
  id: 'cracked_vanity_mirror',
  name: 'Cracked Vanity Mirror',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['vanity_mirror', 'openable_drawer', 'tilting_mirror', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['mirror', 'vanity', 'cracked', 'interior', 'furniture', 'vintage', 'bedroom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of vanity tabletop for placing perfume bottles, jewelry boxes, or candles',
    interior_socket: 'Inside sliding velvet-lined vanity drawer for keys, rings, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_walnut',
      options: ['antique_walnut', 'ivory_gilded', 'haunted_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vanityWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.86,
      max: 1.30,
      step: 0.06
    },
    hasVanityLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Walnut Vanity',
      values: { colorway: 'antique_walnut', accentColor: '', vanityWidth: 1.06, hasVanityLights: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Mirror',
      values: { colorway: 'ivory_gilded', accentColor: '', vanityWidth: 0.86, hasVanityLights: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Gilded Dressing Table',
      values: { colorway: 'ivory_gilded', accentColor: '', vanityWidth: 1.30, hasVanityLights: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Haunted Midnight Mirror',
      values: { colorway: 'haunted_ebony', accentColor: '#00E5FF', vanityWidth: 1.12, hasVanityLights: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Ebony Vanity',
      values: { colorway: 'haunted_ebony', accentColor: '#FF9E2C', vanityWidth: 1.00, hasVanityLights: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tufted_vanity_stool',
    'antique_perfume_bottle',
    'brass_jewelry_box',
    'victorian_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_walnut', 'ivory_gilded', 'haunted_ebony'], 'antique_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vanityWidth = clamp(options.vanityWidth, 0.86, 1.30, 1.06);
  const hasVanityLights = options.hasVanityLights !== undefined ? Boolean(options.hasVanityLights) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, vanityWidth, hasVanityLights, openAmount, nightMode, scale: S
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
    antique_walnut: { wood: '#6E4529', trim: '#4F301C', brass: '#D4A24C', velvet: '#7C2334', mirror: '#B6C6D4', glow: '#FFAD42' },
    ivory_gilded:   { wood: '#EAE0CE', trim: '#D1C2A8', brass: '#DFB15B', velvet: '#3A5E7A', mirror: '#C2D2E0', glow: '#FFE29A' },
    haunted_ebony:  { wood: '#2B2830', trim: '#1E1B24', brass: '#9E8E72', velvet: '#49244E', mirror: '#91A3B3', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tableW = vanityWidth * S;
  const tableH = 0.75 * S;
  const tableD = 0.52 * S;
  const topThick = 0.044 * S;
  const apronH = 0.135 * S;
  const legH = tableH - topThick;
  const drawerW = Math.min(0.48 * S, tableW * 0.48);
  const drawerH = 0.105 * S;
  const drawerD = tableD - 0.12 * S;
  const drawerStroke = 0.26 * S;
  const riserW = Math.min(tableW - 0.10 * S, 0.84 * S);
  const riserH = 0.036 * S;
  const riserD = 0.13 * S;
  const mirrorZ = -tableD * 0.28;
  const mirrorW = Math.min(tableW * 0.58, 0.58 * S);
  const mirrorH = 0.68 * S;
  const frameD = 0.046 * S;
  const mirrorCenterY = tableH + riserH + mirrorH * 0.5 + 0.075 * S;
  const postX = mirrorW * 0.5 + 0.056 * S;
  const postH = (mirrorCenterY - (tableH + riserH)) + 0.08 * S;

  const L = strictLayout({
    S, tableW, tableH, tableD, topThick, apronH, legH,
    drawerW, drawerH, drawerD, drawerStroke,
    riserW, riserH, riserD, mirrorZ, mirrorW, mirrorH, frameD,
    mirrorCenterY, postX, postH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_vanity_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matTrim = makeMat('mat_vanity_trim', 'secondary_trim', { color: pal.trim, roughness: 0.64, metalness: 0.04, microKind: 'wood' });
  const matBrass = makeMat('mat_vanity_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matVelvet = makeMat('mat_vanity_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matMirror = makeMat('mat_vanity_mirror', 'glass_clear', { color: pal.mirror, roughness: 0.09, metalness: 0.44, hdrMetalness: 0.88 });
  const matShard = makeMat('mat_vanity_shard', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.08, metalness: 0.34, transparent: true, opacity: 0.80, depthWrite: false
  });
  const matGlow = makeMat('mat_vanity_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vanity_wood) matByName.mat_vanity_wood.color.set(p.wood);
    if (matByName.mat_vanity_trim) matByName.mat_vanity_trim.color.set(p.trim);
    if (matByName.mat_vanity_brass) matByName.mat_vanity_brass.color.set(p.brass);
    if (matByName.mat_vanity_velvet) matByName.mat_vanity_velvet.color.set(p.velvet);
    if (matByName.mat_vanity_mirror) matByName.mat_vanity_mirror.color.set(p.mirror);
    if (matByName.mat_vanity_glow) {
      matByName.mat_vanity_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vanity_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vanity_glow, gHex, 1.45);
    }
  });

  // 1. Vanity Tabletop, Molding & Apron Frame
  const topGeo = makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.016 * S, 2, L.smoothness);
  const topMesh = markNamedPart(makeMesh('vanity_tabletop', topGeo, matWood));
  topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
  const apronBackGeo = makeRecessedPanel(L.tableW - 0.12 * S, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const apronBack = markNamedPart(makeMesh('vanity_apron_back', apronBackGeo, matTrim));
  apronBack.position.set(0, apronY, -L.tableD * 0.5 + 0.056 * S);
  animGroup.add(apronBack);
  apronBackGeo.dispose();

  const sideApronGeo = makeRoundedBox(0.034 * S, L.apronH, L.tableD - 0.13 * S, 0.008 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const sideApron = makeMesh(`vanity_apron_side_${sgn > 0 ? 'l' : 'r'}`, sideApronGeo, matWood);
    sideApron.position.set(sgn * (L.tableW * 0.5 - 0.068 * S), apronY, 0);
    animGroup.add(sideApron);
  }
  sideApronGeo.dispose();

  const frontRailW = Math.max(0.06 * S, (L.tableW - 0.13 * S - L.drawerW - 0.018 * S) * 0.5);
  const frontRailGeo = makeRoundedBox(frontRailW, L.apronH, 0.034 * S, 0.007 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`vanity_apron_front_${sgn > 0 ? 'l' : 'r'}`, frontRailGeo, matWood);
    rail.position.set(sgn * (L.drawerW * 0.5 + 0.009 * S + frontRailW * 0.5), apronY, L.tableD * 0.5 - 0.058 * S);
    animGroup.add(rail);
  }
  frontRailGeo.dispose();

  const bayGeo = makeRecessedPanel(L.drawerW + 0.024 * S, L.apronH - 0.008 * S, L.drawerD + 0.02 * S, 0.014 * S, L.drawerD - 0.01 * S, 0.004 * S, { upAxis: '+z' });
  const bayMesh = makeMesh('vanity_drawer_bay', bayGeo, matTrim);
  bayMesh.position.set(0, apronY, 0.01 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // 2. Turned Vintage Legs, Brass Ferrules & Stretchers
  const legGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.020 * S, 0.055 * S], [0.016 * S, 0.095 * S],
    [0.026 * S, 0.24 * S], [0.031 * S, 0.48 * S], [0.024 * S, 0.56 * S],
    [0.034 * S, 0.62 * S], [0.032 * S, L.legH], [0, L.legH]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.052 * S], [0.017 * S, 0.058 * S], [0, 0.058 * S]
  ], 10);

  const legInsetX = L.tableW * 0.5 - 0.072 * S;
  const legInsetZ = L.tableD * 0.5 - 0.068 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legInsetX;
      const lz = sz * legInsetZ;
      const leg = markNamedPart(makeMesh(`vanity_leg_${tag}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const ferrule = makeMesh(`vanity_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0, lz);
      animGroup.add(leg, ferrule);
    }
    makeStrutBetween(`vanity_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legInsetX, 0.16 * S, -legInsetZ], [sx * legInsetX, 0.16 * S, legInsetZ], 0.014 * S, matTrim, { parent: animGroup, embed: 0.014 * S });
  }
  makeStrutBetween('vanity_stretcher_rear', [-legInsetX, 0.16 * S, -legInsetZ], [legInsetX, 0.16 * S, -legInsetZ], 0.014 * S, matTrim, { parent: animGroup, embed: 0.014 * S });
  legGeo.dispose();
  ferruleGeo.dispose();

  // 3. Sliding Velvet-Lined Jewelry Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.tableD * 0.5 - 0.052 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('vanity_drawer_box', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.drawerW - 0.052 * S, 0.012 * S, L.drawerD - 0.044 * S, 0.004 * S, 1, 2.4);
  const velvetPad = makeMesh('vanity_drawer_velvet', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
  drawerOff.add(velvetPad);
  velvetPadGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.4));
  const drawerFront = makeMesh('vanity_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerOff.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const pullBar = makeMesh('vanity_drawer_pull', pullGeo, matBrass);
  pullBar.position.set(0, 0, 0.026 * S);
  drawerOff.add(pullBar);
  pullGeo.dispose();

  const rosetteGeo = new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.008 * S, 10);
  for (const sgn of [-1, 1]) {
    const rosette = makeMesh(`vanity_pull_rosette_${sgn > 0 ? 'l' : 'r'}`, rosetteGeo, matBrass);
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(sgn * 0.044 * S, 0, 0.021 * S);
    drawerOff.add(rosette);
  }
  rosetteGeo.dispose();

  const ringBoxGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.4);
  const ringBox = makeMesh('vanity_drawer_ring_box', ringBoxGeo, matBrass);
  ringBox.position.set(-0.08 * S, -L.drawerH * 0.10, -L.drawerD * 0.42);
  ringBox.rotation.y = 0.28;
  drawerOff.add(ringBox);
  ringBoxGeo.dispose();

  // 4. Mirror Gallery Riser & Twin Turned Uprights
  const riserGeo = makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.012 * S, 2, 2.4);
  const riserMesh = markNamedPart(makeMesh('vanity_mirror_riser', riserGeo, matTrim));
  riserMesh.position.set(0, L.tableH + L.riserH * 0.5 - 0.006 * S, L.mirrorZ);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.032 * S], [0.024 * S, 0.065 * S],
    [0.020 * S, L.postH * 0.55], [0.026 * S, L.postH * 0.78], [0.018 * S, L.postH * 0.90],
    [0.028 * S, L.postH], [0, L.postH]
  ], 12);
  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.026 * S, 0.028 * S], [0.018 * S, 0.056 * S], [0.004 * S, 0.078 * S], [0, 0.082 * S]
  ], 10);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.024 * S, 0.018 * S], [0.016 * S, 0.032 * S], [0, 0.034 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;
    const post = markNamedPart(makeMesh(`mirror_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.tableH + L.riserH - 0.012 * S, L.mirrorZ);
    const finial = makeMesh(`mirror_post_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.tableH + L.riserH + L.postH - 0.016 * S, L.mirrorZ);
    const knob = makeMesh(`mirror_swivel_knob_${tag}`, knobGeo, matBrass);
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(px + sgn * 0.018 * S, L.mirrorCenterY, L.mirrorZ);
    animGroup.add(post, finial, knob);

    makeStrutBetween(
      `mirror_trunnion_pin_${tag}`,
      [px, L.mirrorCenterY, L.mirrorZ],
      [sgn * (L.mirrorW * 0.5 - 0.014 * S), L.mirrorCenterY, L.mirrorZ],
      0.011 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
    );
  }
  postGeo.dispose();
  finialGeo.dispose();
  knobGeo.dispose();

  // 5. Tilting Cracked Arched Vanity Mirror Assembly (Zeroed Pivot + Offset)
  const mirrorPivot = markNamedPart(mountPivotAtLocal('mirror_pivot', animGroup, [0, L.mirrorCenterY, L.mirrorZ], {
    role: 'mirror_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 22] },
    defaultOpenRatio: openAmount
  }));
  const tiltRad = -(openAmount * 0.22 - 0.05);
  const mirrorOff = makeOffsetGroup(mirrorPivot, 'mirror_tilt_offset', { rot: [tiltRad, 0, 0] });

  const buildArchPoints = (halfW, halfH, archDrop, segs) => {
    const pts = [[-halfW, -halfH], [halfW, -halfH], [halfW, halfH - archDrop]];
    for (let i = 1; i < segs; i++) {
      const a = (i / segs) * Math.PI;
      pts.push([Math.cos(a) * halfW, (halfH - archDrop) + Math.sin(a) * archDrop]);
    }
    pts.push([-halfW, halfH - archDrop]);
    return pts;
  };

  const outerArchPts = buildArchPoints(L.mirrorW * 0.5, L.mirrorH * 0.5, L.mirrorW * 0.42, 16);
  const innerArchPts = buildArchPoints(L.mirrorW * 0.5 - 0.048 * S, L.mirrorH * 0.5 - 0.048 * S, L.mirrorW * 0.36, 16).reverse();
  const glassArchPts = buildArchPoints(L.mirrorW * 0.5 - 0.042 * S, L.mirrorH * 0.5 - 0.042 * S, L.mirrorW * 0.37, 16);
  const backArchPts = buildArchPoints(L.mirrorW * 0.5 - 0.014 * S, L.mirrorH * 0.5 - 0.014 * S, L.mirrorW * 0.40, 16);

  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.frameD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [innerArchPts]
  }));
  const frameMesh = markNamedPart(makeMesh('vanity_mirror_frame', frameGeo, matWood));
  mirrorOff.add(frameMesh);
  frameGeo.dispose();

  const backGeo = makeBeveledExtrude(backArchPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
  const backMesh = markNamedPart(makeMesh('vanity_mirror_backplate', backGeo, matTrim));
  backMesh.position.set(0, 0, -L.frameD * 0.5 + 0.008 * S);
  mirrorOff.add(backMesh);
  backGeo.dispose();

  // Rear woodworking battens & brass medallion for Back 3/4 view polish
  const battenGeo = makeRoundedBox(0.028 * S, L.mirrorH * 0.62, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const batten = makeMesh(`mirror_rear_batten_${sgn > 0 ? 'l' : 'r'}`, battenGeo, matWood);
    batten.position.set(sgn * L.mirrorW * 0.24, -0.02 * S, -L.frameD * 0.5 - 0.006 * S);
    mirrorOff.add(batten);
  }
  battenGeo.dispose();

  const rearMedallion = makeMesh('mirror_rear_medallion', new THREE.CylinderGeometry(0.048 * S, 0.052 * S, 0.010 * S, 12), matBrass);
  rearMedallion.rotation.x = Math.PI * 0.5;
  rearMedallion.position.set(0, 0.04 * S, -L.frameD * 0.5 - 0.006 * S);
  mirrorOff.add(rearMedallion);

  // Reflective Mirror Glass Plate
  const glassGeo = makeBeveledExtrude(glassArchPts, 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const glassMesh = markNamedPart(makeMesh('vanity_mirror_glass', glassGeo, matMirror));
  glassMesh.position.set(0, 0, 0.002 * S);
  mirrorOff.add(glassMesh);
  glassGeo.dispose();

  // High-Resolution 512px Cracked Mirror Surface Decal
  const matCrackDecal = makeCanvasDecal('mat_mirror_crack_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    // Subtle vintage silvering tarnish around perimeter
    const vig = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.24, w * 0.5, h * 0.5, w * 0.58);
    vig.addColorStop(0, 'rgba(255,255,255,0.0)');
    vig.addColorStop(0.75, 'rgba(42,38,34,0.16)');
    vig.addColorStop(1, 'rgba(26,22,20,0.48)');
    ctx2d.fillStyle = vig;
    ctx2d.fillRect(0, 0, w, h);

    // Diagonal glossy reflection streaks
    ctx2d.fillStyle = 'rgba(255,255,255,0.16)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.08, h * 0.14);
    ctx2d.lineTo(w * 0.30, h * 0.06);
    ctx2d.lineTo(w * 0.18, h * 0.44);
    ctx2d.lineTo(w * 0.04, h * 0.38);
    ctx2d.closePath();
    ctx2d.fill();

    // Off-center impact crater coordinates
    const cx = w * 0.64;
    const cy = h * 0.40;

    // Missing chipped glass dark-backing voids near impact point
    ctx2d.fillStyle = 'rgba(18, 16, 22, 0.88)';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + 38, cy - 28);
    ctx2d.lineTo(cx + 56, cy + 12);
    ctx2d.lineTo(cx + 14, cy + 22);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.beginPath();
    ctx2d.moveTo(cx - 8, cy + 6);
    ctx2d.lineTo(cx - 34, cy + 36);
    ctx2d.lineTo(cx - 4, cy + 52);
    ctx2d.closePath();
    ctx2d.fill();

    // Radial jagged fracture lines (dark core + bright glass specular edge)
    const rays = [
      [-0.95, -0.58, 0.85], [-0.88, -0.14, 0.92], [-0.74, 0.36, 0.90], [-0.46, 0.82, 0.96],
      [-0.12, 0.96, 0.88], [0.28, 0.90, 0.82], [0.68, 0.64, 0.70], [0.92, 0.22, 0.62],
      [0.86, -0.34, 0.68], [0.54, -0.76, 0.78], [0.10, -0.94, 0.82], [-0.36, -0.88, 0.76],
      [-0.64, 0.10, 0.56], [0.42, 0.46, 0.50]
    ];

    for (let i = 0; i < rays.length; i++) {
      const [dx, dy, lenF] = rays[i];
      const maxDist = w * 0.58 * lenF;
      const pts = [[cx, cy]];
      const steps = 6;
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const jitter = ((i * 37 + s * 19) % 11 - 5) * 4.2 * t;
        pts.push([cx + dx * maxDist * t - dy * jitter, cy + dy * maxDist * t + dx * jitter]);
      }

      // Dark fracture fissure
      ctx2d.strokeStyle = 'rgba(15, 18, 26, 0.92)';
      ctx2d.lineWidth = i < 6 ? 4.2 : 2.6;
      ctx2d.beginPath();
      ctx2d.moveTo(pts[0][0], pts[0][1]);
      for (let s = 1; s < pts.length; s++) ctx2d.lineTo(pts[s][0], pts[s][1]);
      ctx2d.stroke();

      // White specular catchlight offset
      ctx2d.strokeStyle = 'rgba(235, 248, 255, 0.85)';
      ctx2d.lineWidth = i < 6 ? 2.0 : 1.2;
      ctx2d.beginPath();
      ctx2d.moveTo(pts[0][0] + 2, pts[0][1] - 2);
      for (let s = 1; s < pts.length; s++) ctx2d.lineTo(pts[s][0] + 2, pts[s][1] - 2);
      ctx2d.stroke();
    }

    // Concentric spiderweb fracture rings around crater
    for (const rRing of [24, 52, 88, 132]) {
      ctx2d.strokeStyle = 'rgba(20, 24, 34, 0.72)';
      ctx2d.lineWidth = 2.0;
      ctx2d.beginPath();
      for (let k = 0; k <= 12; k++) {
        const ang = (k / 12) * Math.PI * 2;
        const rr = rRing + ((k * 13) % 7 - 3) * 2.2;
        const px = cx + Math.cos(ang) * rr;
        const py = cy + Math.sin(ang) * rr;
        if (k === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();

      ctx2d.strokeStyle = 'rgba(240, 250, 255, 0.65)';
      ctx2d.lineWidth = 1.1;
      ctx2d.stroke();
    }

    // Impact crater bright pulverized core
    ctx2d.fillStyle = 'rgba(245, 252, 255, 0.92)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7.5, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.12, metalness: 0.30, transparent: true });

  mountSurfaceDecal('mirror_crack_surface', glassMesh, matCrackDecal, [L.mirrorW - 0.095 * S, L.mirrorH - 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.003 * S,
    parent: mirrorOff
  });

  // 3D Physical Fracture Splinters around impact crater
  const splinterPts = [[0, 0], [0.055 * S, 0.018 * S], [0.022 * S, -0.048 * S]];
  const splinterGeo = makeFaceted(makeBeveledExtrude(splinterPts, 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  for (const [si, sx, sy, rz, rx] of [[1, 0.068, 0.058, 0.35, 0.14], [2, 0.042, 0.032, 2.25, -0.12], [3, 0.088, 0.018, -1.15, 0.10]]) {
    const sp = makeMesh(`mirror_crack_splinter_${si}`, splinterGeo, matShard, false);
    sp.position.set(sx * S, sy * S, 0.011 * S);
    sp.rotation.set(rx, 0.08 * si, rz);
    mirrorOff.add(sp);
  }
  splinterGeo.dispose();

  // Ornate Top Crest Cartouche
  const crestPts = [[-0.11 * S, 0], [-0.07 * S, 0.058 * S], [0, 0.095 * S], [0.07 * S, 0.058 * S], [0.11 * S, 0], [0.05 * S, -0.018 * S], [-0.05 * S, -0.018 * S]];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crestMesh = markNamedPart(makeMesh('vanity_mirror_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.mirrorH * 0.5 - 0.008 * S, 0.006 * S);
  mirrorOff.add(crestMesh);
  crestGeo.dispose();

  const crestGem = makeMesh('vanity_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGlow, false);
  crestGem.position.set(0, L.mirrorH * 0.5 + 0.036 * S, 0.022 * S);
  mirrorOff.add(crestGem);

  // 6. Optional Vintage Vanity Bulbs (Structure Knob)
  if (hasVanityLights) {
    const collarGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.019 * S, 0.018 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const bulbGeo = new THREE.SphereGeometry(0.023 * S, 10, 8);
    const bulbCoords = [
      [-L.mirrorW * 0.46, -L.mirrorH * 0.20],
      [-L.mirrorW * 0.46, L.mirrorH * 0.08],
      [-L.mirrorW * 0.30, L.mirrorH * 0.36],
      [L.mirrorW * 0.30, L.mirrorH * 0.36],
      [L.mirrorW * 0.46, L.mirrorH * 0.08],
      [L.mirrorW * 0.46, -L.mirrorH * 0.20]
    ];
    for (let bi = 0; bi < bulbCoords.length; bi++) {
      const [bx, by] = bulbCoords[bi];
      const collar = makeMesh(`vanity_bulb_collar_${bi + 1}`, collarGeo, matBrass);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(bx, by, L.frameD * 0.5 - 0.002 * S);
      const bulb = makeMesh(`vanity_bulb_${bi + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, by, L.frameD * 0.5 + 0.030 * S);
      mirrorOff.add(collar, bulb);
    }
    collarGeo.dispose();
    bulbGeo.dispose();
  }

  // 7. Tabletop Storytelling Props: Fallen Glass Shards, Velvet Runner, Perfume Flacon & Brass Tray
  const runnerGeo = makeRoundedBox(L.tableW * 0.36, 0.006 * S, L.tableD * 0.52, 0.003 * S, 1, 2.4);
  const runnerMesh = makeMesh('vanity_velvet_runner', runnerGeo, matVelvet);
  runnerMesh.position.set(-L.tableW * 0.26, L.tableH + 0.003 * S, 0.06 * S);
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const trayGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.078 * S, 0.014 * S], [0.070 * S, 0.016 * S], [0.060 * S, 0.005 * S], [0, 0.005 * S]], 14);
  const trayMesh = makeMesh('vanity_brass_tray', trayGeo, matBrass);
  trayMesh.position.set(-L.tableW * 0.24, L.tableH + 0.005 * S, 0.08 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.036 * S, 0.032 * S], [0.032 * S, 0.068 * S],
    [0.014 * S, 0.082 * S], [0.016 * S, 0.096 * S], [0, 0.096 * S]
  ], 10);
  const bottleMesh = markNamedPart(makeMesh('vanity_perfume_bottle', bottleGeo, matShard));
  bottleMesh.position.set(-L.tableW * 0.29, L.tableH + 0.006 * S, 0.03 * S);
  bottleMesh.rotation.y = (rand() - 0.5) * 0.4;
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const stopperMesh = makeMesh('vanity_perfume_stopper', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matBrass);
  stopperMesh.position.set(-L.tableW * 0.29, L.tableH + 0.114 * S, 0.03 * S);
  animGroup.add(stopperMesh);

  // Fallen fractured glass shards scattered beneath the cracked right side of the mirror
  const shardShapes = [
    [[0, 0], [0.064 * S, 0.016 * S], [0.020 * S, 0.056 * S]],
    [[0, 0], [0.048 * S, -0.014 * S], [0.034 * S, 0.042 * S], [-0.010 * S, 0.022 * S]],
    [[0, 0], [0.036 * S, 0.008 * S], [0.012 * S, 0.032 * S]]
  ];
  const shardPlacements = [
    [0, 0.14, 0.04, 0.45],
    [1, 0.24, -0.02, 1.85],
    [2, 0.07, 0.11, -0.90],
    [1, 0.30, 0.10, 2.60],
    [2, 0.19, 0.15, 0.15]
  ];
  for (let i = 0; i < shardPlacements.length; i++) {
    const [shapeIdx, sx, sz, ry] = shardPlacements[i];
    const sGeo = makeFaceted(makeBeveledExtrude(shardShapes[shapeIdx], 0.005 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 }));
    const shard = makeMesh(`vanity_fallen_shard_${i + 1}`, sGeo, matShard, false);
    shard.position.set(sx * S, L.tableH + 0.0025 * S, sz * S);
    shard.rotation.y = ry + (rand() - 0.5) * 0.25;
    animGroup.add(shard);
    sGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.tableH, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([topMesh, apronBack], {
    name: 'col_vanity_table',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mirrorOff, {
    name: 'col_vanity_mirror',
    type: 'box',
    parentNode: mirrorOff,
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