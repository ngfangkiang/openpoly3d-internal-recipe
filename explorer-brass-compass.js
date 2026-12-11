// Asset: explorer_brass_compass | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'explorer_brass_compass',
  name: 'Explorer Brass Compass',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'directional_instrument', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'compass', 'navigation', 'explorer', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed compass dial well for small charms or status markers',
    top_stack: 'Top center of the hinged lid for stacking small tokens or field markers',
    slot_1: 'Front crown lanyard bail ring for attaching cords, straps, or carabiners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_brass',
      options: ['expedition_brass', 'tactical_gunmetal', 'nautical_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.30,
      step: 0.02
    },
    hasSightingMirror: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Expedition Brass Compass',
      values: { colorway: 'expedition_brass', accentColor: '', caseRadius: 0.22, hasSightingMirror: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Compass',
      values: { colorway: 'tactical_gunmetal', accentColor: '', caseRadius: 0.16, hasSightingMirror: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Nautical Transit',
      values: { colorway: 'nautical_copper', accentColor: '', caseRadius: 0.30, hasSightingMirror: true, openAmount: 0.90, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Lume Compass',
      values: { colorway: 'tactical_gunmetal', accentColor: '#00E5FF', caseRadius: 0.24, hasSightingMirror: true, openAmount: 0.80, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Field Copper Compass',
      values: { colorway: 'nautical_copper', accentColor: '#FF9E2C', caseRadius: 0.26, hasSightingMirror: false, openAmount: 0.55, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'rolled_expedition_map',
    'leather_field_journal',
    'vintage_folding_spyglass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_brass', 'tactical_gunmetal', 'nautical_copper'], 'expedition_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseRadius = clamp(options.caseRadius, 0.16, 0.30, 0.22);
  const hasSightingMirror = options.hasSightingMirror !== undefined ? Boolean(options.hasSightingMirror) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseRadius, hasSightingMirror, openAmount, nightMode, scale: scaleVal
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
    expedition_brass: {
      caseMetal: '#D4A24C',
      trimMetal: '#B58234',
      iron: '#3A414A',
      steel: '#B8C4D0',
      leather: '#5A3A22',
      dialBg: '#F6EBD4',
      dialInk: '#2B2118',
      north: '#C93B4B',
      lume: '#FF9E2C'
    },
    tactical_gunmetal: {
      caseMetal: '#4C5460',
      trimMetal: '#7E8896',
      iron: '#282E36',
      steel: '#C4D0DC',
      leather: '#353A42',
      dialBg: '#1F262E',
      dialInk: '#E4ECF4',
      north: '#FF4B5C',
      lume: '#00E5FF'
    },
    nautical_copper: {
      caseMetal: '#C47348',
      trimMetal: '#D8A24A',
      iron: '#3E3430',
      steel: '#BCC6CF',
      leather: '#4E2E1C',
      dialBg: '#EFE2C6',
      dialInk: '#30221A',
      north: '#D13B3B',
      lume: '#56E39F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_brass;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const rCase = caseRadius * S;
  const rInner = rCase * 0.78;
  const rDial = rInner - 0.006 * S;
  const footH = 0.018 * S;
  const bodyY0 = footH - 0.004 * S;
  const bodyH = 0.088 * S;
  const rimY = bodyY0 + bodyH;
  const dialFloorY = bodyY0 + 0.042 * S;
  const dialDiskH = 0.010 * S;
  const dialTopY = dialFloorY + dialDiskH;
  const needleY = dialTopY + 0.014 * S;
  const glassY = rimY - 0.008 * S;
  const lidH = 0.058 * S;
  const lidHingeY = rimY + 0.004 * S;
  const lidHingeZ = -(rCase * 1.03);
  const lidCenterZ = -lidHingeZ;
  const crownY = bodyY0 + bodyH * 0.56;
  const bailTipZ = rCase + 0.115 * S;
  const L = strictLayout({
    S, rCase, rInner, rDial, footH, bodyY0, bodyH, rimY,
    dialFloorY, dialDiskH, dialTopY, needleY, glassY,
    lidH, lidHingeY, lidHingeZ, lidCenterZ, crownY, bailTipZ
  });

  const matCase = makeMat('mat_compass_case', 'metal_hardware', {
    color: pal.caseMetal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_compass_trim', 'secondary_trim', {
    color: pal.trimMetal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_compass_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_compass_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_compass_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matDialBase = makeMat('mat_compass_dial', 'primary_surface', {
    color: pal.dialBg, roughness: 0.62, metalness: 0.04
  });
  const matMirror = makeMat('mat_compass_mirror', 'metal_hardware', {
    color: '#D8E4EE', roughness: 0.10, metalness: 0.58, hdrMetalness: 0.95
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#A9DFF8', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matNeedleNorth = makeMat('mat_compass_needle_n', 'emissive_core', {
    color: pal.north, roughness: 0.28, metalness: 0.18,
    emissive: pal.north, emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: pal.north, dayEmissiveIntensity: 0.10,
    nightEmissive: pal.north, nightEmissiveIntensity: 0.85
  });
  const matLume = makeMat('mat_compass_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.14, metalness: 0.12,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_brass;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_compass_case) matByName.mat_compass_case.color.set(p.caseMetal);
    if (matByName.mat_compass_trim) matByName.mat_compass_trim.color.set(p.trimMetal);
    if (matByName.mat_compass_iron) matByName.mat_compass_iron.color.set(p.iron);
    if (matByName.mat_compass_steel) matByName.mat_compass_steel.color.set(p.steel);
    if (matByName.mat_compass_leather) matByName.mat_compass_leather.color.set(p.leather);
    if (matByName.mat_compass_dial) matByName.mat_compass_dial.color.set(p.dialBg);
    if (matByName.mat_compass_needle_n) {
      matByName.mat_compass_needle_n.color.set(p.north);
      setDayEmissive(matByName.mat_compass_needle_n, p.north, 0.10);
      setNightEmissive(matByName.mat_compass_needle_n, p.north, 0.85);
    }
    if (matByName.mat_compass_lume) {
      matByName.mat_compass_lume.color.set(lHex);
      setDayEmissive(matByName.mat_compass_lume, lHex, 0.16);
      setNightEmissive(matByName.mat_compass_lume, lHex, 1.40);
    }
  });

  const radSeg = lodSeg(32, 20);

  // 1. Leather Grip Cushion Pad & 4 Bumper Feet
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rCase * 0.82, 0],
    [L.rCase * 0.90, L.footH * 0.35],
    [L.rCase * 0.88, L.footH],
    [0, L.footH]
  ], radSeg);
  const padMesh = markNamedPart(makeMesh('compass_base_pad', padGeo, matLeather));
  animGroup.add(padMesh);
  padGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH * 0.9, 0.036 * S, 0.007 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`compass_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * L.rCase * 0.72, L.footH * 0.45, Math.sin(ang) * L.rCase * 0.72);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Sculpted Hollow Lower Case Basin (Watertight Lathe)
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCase * 0.84, 0],
    [L.rCase * 0.96, 0.012 * S],
    [L.rCase, L.bodyH * 0.38],
    [L.rCase * 1.03, L.bodyH * 0.56],
    [L.rCase * 1.03, L.bodyH * 0.82],
    [L.rCase * 0.99, L.bodyH],
    [L.rInner + 0.012 * S, L.bodyH],
    [L.rInner, L.bodyH - 0.008 * S],
    [L.rInner, L.dialFloorY - L.bodyY0],
    [0, L.dialFloorY - L.bodyY0]
  ], radSeg));
  const basinMesh = markNamedPart(makeMesh('compass_case_base', basinGeo, matCase));
  basinMesh.position.set(0, L.bodyY0, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 12 Knurled Perimeter Grip Ribs around outer bezel
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.54, 0.014 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    if (Math.abs(Math.sin(ang)) > 0.94) continue; // Keep hinge & front crown clear
    const rib = makeMesh(`compass_grip_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(ang) * (L.rCase * 1.025), L.bodyY0 + L.bodyH * 0.62, Math.sin(ang) * (L.rCase * 1.025));
    rib.rotation.y = -ang + Math.PI / 2;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Recessed Compass Dial Disk & 512px Compass Rose Decal
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, L.dialDiskH],
    [0, L.dialDiskH]
  ], radSeg);
  const dialMesh = markNamedPart(makeMesh('compass_dial_disk', dialGeo, matDialBase));
  dialMesh.position.set(0, L.dialFloorY, 0);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_compass_rose_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.dialBg,
      primaryColor: pal.dialInk,
      accentColor: pal.trimMetal
    });
    // Crisp degree ring ticks
    ctx2d.strokeStyle = pal.dialInk;
    for (let deg = 0; deg < 360; deg += 10) {
      const a = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      ctx2d.lineWidth = major ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * (major ? 0.82 : 0.88)), cy + Math.sin(a) * (r * (major ? 0.82 : 0.88)));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.96), cy + Math.sin(a) * (r * 0.96));
      ctx2d.stroke();
    }
    // Cardinal labels (N at bottom of canvas maps to +Z front on face '+y')
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillStyle = pal.north;
    ctx2d.fillText('N', cx, cy + r * 0.67, 64);
    ctx2d.fillStyle = pal.dialInk;
    ctx2d.fillText('S', cx, cy - r * 0.67, 64);
    ctx2d.fillText('E', cx - r * 0.67, cy, 64);
    ctx2d.fillText('W', cx + r * 0.67, cy, 64);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.54, metalness: 0.06 });

  mountSurfaceDecal('compass_dial_rose', dialMesh, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 4 Cardinal Luminous Bezel Pips
  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
  for (const [idx, px, pz] of [[1, 0, 1], [2, 0, -1], [3, 1, 0], [4, -1, 0]]) {
    const pip = makeMesh(`compass_lume_pip_${idx}`, pipGeo, matLume, false);
    pip.position.set(px * (L.rInner + 0.018 * S), L.rimY + 0.002 * S, pz * (L.rInner + 0.018 * S));
    pip.scale.set(1.0, 0.55, 1.0);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 4. Articulated Magnetic Needle (Zeroed needle_pivot + offset)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.needleY, 0], {
    role: 'compass_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { swayAmpDeg: 4, swayHz: 0.45 }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_heading_offset', { rot: [0, 0.24, 0] });

  const needleLen = L.rDial * 0.80;
  const needleHalfW = 0.022 * S;
  const needleHalfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-needleHalfW, 0], [0, needleLen], [needleHalfW, 0]],
    0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));

  const needleNorth = markNamedPart(makeMesh('compass_needle_north', needleHalfGeo, matNeedleNorth));
  needleNorth.position.set(0, 0, 0);
  needleOffset.add(needleNorth);

  const needleSouth = markNamedPart(makeMesh('compass_needle_south', needleHalfGeo, matSteel));
  needleSouth.rotation.y = Math.PI;
  needleOffset.add(needleSouth);
  needleHalfGeo.dispose();

  // Center Brass Spindle Post & Faceted Jewel Cap (embeds into dial floor)
  const spindleGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.014 * S, -0.018 * S],
    [0.018 * S, -0.002 * S],
    [0.022 * S, 0.008 * S],
    [0.014 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const spindleCap = makeMesh('compass_needle_spindle', spindleGeo, matTrim);
  needleOffset.add(spindleCap);
  spindleGeo.dispose();

  const jewelCap = makeMesh('compass_center_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))), matLume, false);
  jewelCap.position.set(0, 0.016 * S, 0);
  jewelCap.scale.set(1, 0.65, 1);
  needleOffset.add(jewelCap);

  // 5. Domed Crystal Glass Cover
  const glassGeo = makeLatheProfile([
    [L.rInner * 0.99, 0],
    [L.rInner * 0.99, 0.005 * S],
    [L.rInner * 0.65, 0.012 * S],
    [L.rInner * 0.25, 0.015 * S],
    [0, 0.016 * S]
  ], radSeg);
  const glassMesh = markNamedPart(makeMesh('compass_crystal_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.glassY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Front Crown Stem, Push-Button Latch & Lanyard Bail Ring (+Z)
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.034 * S, 0.016 * S],
    [0.024 * S, 0.026 * S],
    [0.028 * S, 0.042 * S],
    [0.020 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 18));
  const crownStem = markNamedPart(makeMesh('compass_crown_stem', crownGeo, matTrim));
  crownStem.rotation.x = Math.PI / 2;
  crownStem.position.set(0, L.crownY, L.rCase - 0.010 * S);
  animGroup.add(crownStem);
  crownGeo.dispose();

  const pushBtnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.016 * S],
    [0.013 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14));
  const pushBtn = makeMesh('compass_latch_button', pushBtnGeo, matIron);
  pushBtn.rotation.x = Math.PI / 2;
  pushBtn.position.set(0, L.crownY, L.rCase + 0.036 * S);
  animGroup.add(pushBtn);
  pushBtnGeo.dispose();

  const bailRing = markNamedPart(makeMesh('compass_lanyard_bail', new THREE.TorusGeometry(0.050 * S, 0.0085 * S, 10, 20), matCase));
  bailRing.rotation.x = Math.PI / 2 - 0.14;
  bailRing.position.set(0, L.crownY - 0.004 * S, L.rCase + 0.068 * S);
  animGroup.add(bailRing);

  // Twin Side Transit Lugs & Rivets (±X)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.054 * S, 0.007 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = makeMesh(`compass_side_lug_${tag}`, lugGeo, matTrim);
    lug.position.set(sx * (L.rCase + 0.004 * S), L.crownY, 0);
    animGroup.add(lug);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`compass_lug_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rv.position.set(sx * (L.rCase + 0.017 * S), L.crownY, sz * 0.015 * S);
      animGroup.add(rv);
    }
  }
  lugGeo.dispose();

  // 7. Rear 3-Knuckle Barrel Hinge & Mounting Strap (-Z Back Detail)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.046 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const rearPlate = makeMesh('compass_hinge_plate_lower', hingePlateGeo, matTrim);
  rearPlate.position.set(0, L.lidHingeY - 0.026 * S, L.lidHingeZ + 0.008 * S);
  animGroup.add(rearPlate);
  hingePlateGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.032 * S, 12);
  for (const [ki, kx] of [[1, -0.038 * S], [2, 0], [3, 0.038 * S]]) {
    const kn = makeMesh(`compass_hinge_knuckle_${ki}`, knuckleGeo, ki === 2 ? matCase : matTrim);
    kn.rotation.z = Math.PI / 2;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const hingePin = makeMesh('compass_hinge_pin', new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.118 * S, 10), matIron);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);

  // 8. Hinged Protective Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.85, 0, 0] });

  // Watertight Hollow Domed Lid Shell
  const lidShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidH - 0.014 * S],
    [L.rCase * 0.78, L.lidH - 0.018 * S],
    [L.rCase * 0.90, 0.006 * S],
    [L.rCase * 0.92, 0],
    [L.rCase * 1.01, 0],
    [L.rCase * 1.02, 0.016 * S],
    [L.rCase * 0.94, L.lidH * 0.62],
    [L.rCase * 0.68, L.lidH * 0.92],
    [L.rCase * 0.42, L.lidH],
    [0, L.lidH]
  ], radSeg));
  const lidMesh = markNamedPart(makeMesh('compass_lid_shell', lidShellGeo, matCase));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Outer Lid Raised Crest Medallion & 4 Cardinal Rivets
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCase * 0.56, 0],
    [L.rCase * 0.56, 0.009 * S],
    [L.rCase * 0.50, 0.013 * S],
    [0, 0.013 * S]
  ], radSeg));
  const lidMedallion = markNamedPart(makeMesh('compass_lid_medallion', medallionGeo, matTrim));
  lidMedallion.position.set(0, L.lidH - 0.003 * S, L.lidCenterZ);
  lidOffset.add(lidMedallion);
  medallionGeo.dispose();

  const matLidCrest = makeCanvasDecal('mat_compass_lid_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: pal.trimMetal,
      primaryColor: pal.iron,
      accentColor: pal.caseMetal
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.38 });

  mountSurfaceDecal('compass_lid_outer_crest', lidMedallion, matLidCrest, [L.rCase * 0.88, L.rCase * 0.88], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rv = makeMesh(`compass_lid_rivet_${i + 1}`, rivetGeo, matIron);
    rv.position.set(Math.cos(ang) * L.rCase * 0.74, L.lidH * 0.72, L.lidCenterZ + Math.sin(ang) * L.rCase * 0.74);
    lidOffset.add(rv);
  }
  rivetGeo.dispose();

  // Lid Rear Hinge Bridge & Front Clasp Tongue
  const lidRearStrap = makeMesh('compass_lid_hinge_strap', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.6)), matTrim);
  lidRearStrap.position.set(0, 0.012 * S, 0.014 * S);
  lidOffset.add(lidRearStrap);

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.030 * S, 0.006 * S, 1, 2.5));
  const lidClasp = markNamedPart(makeMesh('compass_lid_clasp', claspGeo, matTrim));
  lidClasp.position.set(0, 0.008 * S, L.lidCenterZ + L.rCase + 0.006 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // 9. Conditional Structure: Inner Sighting Mirror & V-Notch Sight
  if (hasSightingMirror) {
    const mirrorBezelGeo = makeLatheProfile([
      [0, 0],
      [L.rCase * 0.72, 0],
      [L.rCase * 0.72, 0.012 * S],
      [L.rCase * 0.64, 0.012 * S],
      [L.rCase * 0.64, 0.006 * S],
      [0, 0.006 * S]
    ], radSeg);
    const mirrorBezel = markNamedPart(makeMesh('compass_mirror_bezel', mirrorBezelGeo, matTrim));
    mirrorBezel.position.set(0, L.lidH - 0.024 * S, L.lidCenterZ);
    lidOffset.add(mirrorBezel);
    mirrorBezelGeo.dispose();

    const mirrorDiskGeo = makeLatheProfile([
      [0, 0],
      [L.rCase * 0.63, 0],
      [L.rCase * 0.63, 0.006 * S],
      [0, 0.006 * S]
    ], radSeg);
    const mirrorDisk = markNamedPart(makeMesh('compass_sighting_mirror', mirrorDiskGeo, matMirror));
    mirrorDisk.position.set(0, L.lidH - 0.025 * S, L.lidCenterZ);
    lidOffset.add(mirrorDisk);
    mirrorDiskGeo.dispose();

    const matReticle = makeCanvasDecal('mat_compass_sight_reticle', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = lumeHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.08);
      ctx2d.lineTo(cx, h * 0.92);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(cx - w * 0.24, cy);
      ctx2d.lineTo(cx + w * 0.24, cy);
      ctx2d.stroke();
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10,
      dayEmissive: lumeHex, dayEmissiveIntensity: 0.25,
      nightEmissive: lumeHex, nightEmissiveIntensity: 1.30,
      nightUseAccent: true
    });

    mountSurfaceDecal('compass_mirror_reticle', mirrorDisk, matReticle, [L.rCase * 1.12, L.rCase * 1.12], {
      face: '-y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: lidOffset
    });

    // Top Rim V-Notch Sighting Bracket
    const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0], [0.036 * S, 0], [0.026 * S, 0.036 * S], [0.009 * S, 0.036 * S], [0, 0.016 * S], [-0.009 * S, 0.036 * S], [-0.026 * S, 0.036 * S]],
      0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const sightBracket = markNamedPart(makeMesh('compass_sight_notch', sightGeo, matIron));
    sightBracket.rotation.x = Math.PI / 2;
    sightBracket.position.set(0, 0.016 * S, L.lidCenterZ + L.rCase + 0.002 * S);
    lidOffset.add(sightBracket);
    sightGeo.dispose();
  }

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.dialTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.crownY, L.bailTipZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_compass_body',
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