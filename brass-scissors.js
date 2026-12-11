// Asset: brass_scissors | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Dual-pivot artisan brass shears with optional walnut velvet valet cradle

export const meta = {
  id: 'brass_scissors',
  name: 'Artisan Brass Scissors',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'hinged_blades', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'tailor', 'brass', 'scissors', 'shears', 'artisan', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center resting cradle point for small sewing props or status VFX',
    top_stack: 'Top center of the brass pivot medallion',
    slot_1: 'Upper shear blade tip anchor for cutting trail or glint VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'burnished_copper', 'blackened_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scissorLength: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.96,
      step: 0.04
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Antique Brass Tailor Shears',
      values: { colorway: 'antique_brass', accentColor: '', scissorLength: 0.76, hasDisplayCradle: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Embroidery Snips',
      values: { colorway: 'blackened_iron', accentColor: '', scissorLength: 0.58, hasDisplayCradle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Copper Master Shears',
      values: { colorway: 'burnished_copper', accentColor: '', scissorLength: 0.96, hasDisplayCradle: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturne Guild Shears',
      values: { colorway: 'blackened_iron', accentColor: '#FF9E2C', scissorLength: 0.80, hasDisplayCradle: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Open Loose Copper Shears',
      values: { colorway: 'burnished_copper', accentColor: '#00E5FF', scissorLength: 0.88, hasDisplayCradle: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tailor_thread_spool_rack',
    'velvet_brass_pincushion',
    'artisan_measuring_tape_coil',
    'oak_tailor_worktable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'burnished_copper', 'blackened_iron'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scissorLength = clamp(options.scissorLength, 0.58, 0.96, 0.76);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, scissorLength, hasDisplayCradle, openAmount, nightMode, scale: scaleVal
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
    antique_brass:    { brass: '#D4A24C', bronze: '#9E7432', steel: '#C2CDD8', leather: '#5A3A22', wood: '#7C4D2B', velvet: '#7A2438', gem: '#FF3B6B' },
    burnished_copper: { brass: '#C87544', bronze: '#8A4C2A', steel: '#B8C4D0', leather: '#4B2E1E', wood: '#663E26', velvet: '#274C5B', gem: '#00E5FF' },
    blackened_iron:   { brass: '#5D6570', bronze: '#3C424B', steel: '#B6C1CC', leather: '#383230', wood: '#4D3A2C', velvet: '#3D2C4A', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const len = scissorLength * S;
  const bladeLen = len * 0.52;
  const shankLen = len * 0.22;
  const bladeThick = 0.014 * S;
  const shearGap = 0.006 * S;
  const upperBladeY = shearGap * 0.5 + bladeThick * 0.5;
  const lowerBladeY = -(shearGap * 0.5 + bladeThick * 0.5);

  const footH = 0.016 * S;
  const trayW = len * 1.08;
  const trayH = 0.036 * S;
  const trayD = 0.34 * S;
  const trayTopY = footH + trayH;

  const pivotX = len * 0.04;
  const pivotY = hasDisplayCradle ? (trayTopY + 0.034 * S) : (0.042 * S);
  const rPivotBarrel = 0.020 * S;
  const rPivotCap = 0.028 * S;
  const rBowThumbX = 0.072 * S;
  const rBowThumbZ = 0.052 * S;
  const rBowFingerX = 0.092 * S;
  const rBowFingerZ = 0.058 * S;
  const rBowTube = 0.0125 * S;
  const openAng = openAmount * 0.52;

  const L = strictLayout({
    S, len, bladeLen, shankLen, bladeThick, shearGap,
    upperBladeY, lowerBladeY, footH, trayW, trayH, trayD, trayTopY,
    pivotX, pivotY, rPivotBarrel, rPivotCap,
    rBowThumbX, rBowThumbZ, rBowFingerX, rBowFingerZ, rBowTube, openAng,
    hasDisplayCradle
  });

  const matBrass = makeMat('mat_scissor_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_scissor_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_scissor_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matLeather = makeMat('mat_scissor_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.04,
    microKind: 'leather'
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microKind: 'wood'
  });
  const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_scissor_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scissor_brass) matByName.mat_scissor_brass.color.set(p.brass);
    if (matByName.mat_scissor_bronze) matByName.mat_scissor_bronze.color.set(p.bronze);
    if (matByName.mat_scissor_steel) matByName.mat_scissor_steel.color.set(p.steel);
    if (matByName.mat_scissor_leather) matByName.mat_scissor_leather.color.set(p.leather);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(p.velvet);
    if (matByName.mat_scissor_gem) {
      matByName.mat_scissor_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scissor_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_scissor_gem, gHex, 1.35);
    }
  });

  // --- Helper: Build 2D Blade + Shank Silhouette (v maps to +Z when rotated +PI/2 on X) ---
  function buildBladeProfile(sgn) {
    return [
      [L.bladeLen, sgn * 0.002 * S],
      [L.bladeLen * 0.76, sgn * 0.022 * S],
      [L.bladeLen * 0.42, sgn * 0.036 * S],
      [L.bladeLen * 0.12, sgn * 0.042 * S],
      [0.0, sgn * 0.040 * S],
      [-L.shankLen * 0.35, sgn * 0.016 * S],
      [-L.shankLen, -sgn * 0.030 * S],
      [-L.shankLen, -sgn * 0.056 * S],
      [-L.shankLen * 0.35, -sgn * 0.024 * S],
      [0.0, -sgn * 0.032 * S],
      [L.bladeLen * 0.08, sgn * 0.001 * S],
      [L.bladeLen * 0.55, sgn * 0.001 * S]
    ];
  }

  function buildSteelEdgeProfile(sgn) {
    return [
      [L.bladeLen * 0.99, sgn * 0.002 * S],
      [L.bladeLen * 0.72, sgn * 0.014 * S],
      [L.bladeLen * 0.36, sgn * 0.020 * S],
      [L.bladeLen * 0.08, sgn * 0.018 * S],
      [L.bladeLen * 0.08, sgn * 0.001 * S],
      [L.bladeLen * 0.55, sgn * 0.001 * S]
    ];
  }

  function makeOvalPoints(cx, cz, rx, rz, steps = 20) {
    const pts = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * rx, 0, cz + Math.sin(a) * rz]);
    }
    return pts;
  }

  function makeGripArcPoints(cx, cz, rx, rz, aStart, aEnd, steps = 12) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = aStart + (i / steps) * (aEnd - aStart);
      pts.push([cx + Math.cos(a) * rx, 0, cz + Math.sin(a) * rz]);
    }
    return pts;
  }

  // --- Optional Walnut & Velvet Valet Cradle (Structure Knob) ---
  if (L.hasDisplayCradle) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.032 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('cradle_wood_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const velvetGeo = makeRoundedBox(L.trayW - 0.072 * S, 0.010 * S, L.trayD - 0.072 * S, 0.004 * S, 1, 2.4);
    const velvetMesh = markNamedPart(makeMesh('cradle_velvet_pad', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.trayTopY - 0.007 * S, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.026 * S, 0.006 * S], [0.020 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`cradle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBronze);
        foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), 0, sz * (L.trayD * 0.5 - 0.042 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const postH = L.pivotY - (L.trayTopY - 0.006 * S) - 0.010 * S;
    const pedGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.040 * S, 0.008 * S], [0.024 * S, postH * 0.45],
      [0.026 * S, postH + 0.008 * S], [0, postH + 0.008 * S]
    ], 16);
    const pedMesh = markNamedPart(makeMesh('cradle_pivot_pedestal', pedGeo, matBronze));
    pedMesh.position.set(L.pivotX, L.trayTopY - 0.006 * S, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#F2CF7E';
      ctx2d.font = 'bold 24px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER SHEARS', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('cradle_front_plaque', trayMesh, matPlaque, [0.16 * S, 0.024 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Central Stationary Brass Pivot Assembly (Barrel, Rosette Washers, Slotted Screw & Hex Nut) ---
  const barrelH = L.bladeThick * 2 + L.shearGap + 0.020 * S;
  const barrelGeo = makeLatheProfile([
    [0, -barrelH * 0.5], [L.rPivotBarrel, -barrelH * 0.5],
    [L.rPivotBarrel, barrelH * 0.5], [0, barrelH * 0.5]
  ], 14);
  const barrelMesh = markNamedPart(makeMesh('pivot_barrel', barrelGeo, matBronze));
  barrelMesh.position.set(L.pivotX, L.pivotY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const rosettePts = makeCogPoints(12, L.rPivotCap * 1.18, L.rPivotCap * 0.96, 0.48);
  const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rosettePts, 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const washerTop = markNamedPart(makeMesh('pivot_rosette_top', rosetteGeo, matBrass));
  washerTop.rotation.x = Math.PI / 2;
  washerTop.position.set(L.pivotX, L.pivotY + L.upperBladeY + L.bladeThick * 0.5 + 0.005 * S, 0);
  animGroup.add(washerTop);

  const washerBot = makeMesh('pivot_rosette_bot', rosetteGeo, matBronze);
  washerBot.rotation.x = Math.PI / 2;
  washerBot.position.set(L.pivotX, L.pivotY + L.lowerBladeY - L.bladeThick * 0.5 - 0.005 * S, 0);
  animGroup.add(washerBot);
  rosetteGeo.dispose();

  const capBaseY = L.pivotY + L.upperBladeY + L.bladeThick * 0.5 + 0.008 * S;
  const screwCapGeo = makeLatheProfile([
    [0, 0], [L.rPivotCap, 0], [L.rPivotCap, 0.009 * S],
    [L.rPivotCap * 0.86, 0.015 * S], [0, 0.016 * S]
  ], 18);
  const screwCap = markNamedPart(makeMesh('pivot_screw_cap', screwCapGeo, matBrass));
  screwCap.position.set(L.pivotX, capBaseY, 0);
  animGroup.add(screwCap);
  screwCapGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_pivot_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B88735';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2814';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(w * 0.14, cy - 10, w * 0.72, 20);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });
  mountSurfaceDecal('pivot_hallmark_decal', screwCap, matMedallion, [L.rPivotCap * 1.60, L.rPivotCap * 1.60], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const pivotGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 0)));
  const pivotGem = markNamedPart(makeMesh('pivot_center_gem', pivotGemGeo, matGem, false));
  pivotGem.position.set(L.pivotX, capBaseY + 0.019 * S, 0);
  pivotGem.scale.set(1.0, 0.55, 1.0);
  animGroup.add(pivotGem);
  pivotGemGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rPivotCap * 0.85, Math.sin(a) * L.rPivotCap * 0.85]);
  }
  const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const hexNut = markNamedPart(makeMesh('pivot_hex_nut', hexNutGeo, matBronze));
  hexNut.rotation.x = Math.PI / 2;
  hexNut.position.set(L.pivotX, L.pivotY + L.lowerBladeY - L.bladeThick * 0.5 - 0.012 * S, 0);
  animGroup.add(hexNut);
  hexNutGeo.dispose();

  // --- Shared Bolster Collar Geometry (Shank-to-Bow Junction) ---
  const collarGeo = makeLatheProfile([
    [0, -0.014 * S], [0.019 * S, -0.014 * S], [0.023 * S, 0],
    [0.019 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);

  // --- Articulated Upper Blade Assembly (Spine on +Z, Thumb Bow on -Z, Opens by -Y) ---
  const bladeUpperPivot = markNamedPart(mountPivotAtLocal('blade_upper_pivot', animGroup, [L.pivotX, L.pivotY, 0], {
    role: 'scissor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 0] },
    defaultOpenRatio: openAmount
  }));
  const bladeUpperOffset = makeOffsetGroup(bladeUpperPivot, 'blade_upper_offset', { rot: [0, -L.openAng, 0] });

  const upperBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildBladeProfile(1), L.bladeThick, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const upperBodyMesh = markNamedPart(makeMesh('blade_upper_body', upperBodyGeo, matBrass));
  upperBodyMesh.rotation.x = Math.PI / 2;
  upperBodyMesh.position.set(0, L.upperBladeY, 0);
  bladeUpperOffset.add(upperBodyMesh);
  upperBodyGeo.dispose();

  const upperEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildSteelEdgeProfile(1), L.bladeThick * 0.65, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const upperEdgeMesh = markNamedPart(makeMesh('blade_upper_steel_edge', upperEdgeGeo, matSteel));
  upperEdgeMesh.rotation.x = Math.PI / 2;
  upperEdgeMesh.position.set(0, L.upperBladeY + 0.005 * S, 0);
  bladeUpperOffset.add(upperEdgeMesh);
  upperEdgeGeo.dispose();

  const upperSpineRibGeo = makeTaperedTube([
    [L.bladeLen * 0.10, L.upperBladeY + L.bladeThick * 0.52, 0.032 * S],
    [L.bladeLen * 0.42, L.upperBladeY + L.bladeThick * 0.52, 0.028 * S],
    [L.bladeLen * 0.78, L.upperBladeY + L.bladeThick * 0.48, 0.016 * S]
  ], [0.0055 * S, 0.0048 * S, 0.0025 * S], 12, 8, { profile: 'd_trim', aspect: 0.9 });
  bladeUpperOffset.add(makeMesh('blade_upper_spine_rib', upperSpineRibGeo, matBronze));
  upperSpineRibGeo.dispose();

  const upperCollar = makeMesh('shank_upper_bolster', collarGeo, matBronze);
  upperCollar.rotation.z = Math.PI / 2;
  upperCollar.position.set(-L.shankLen, L.upperBladeY, -0.043 * S);
  bladeUpperOffset.add(upperCollar);

  const bowUpperCx = -L.shankLen - L.rBowThumbX + 0.012 * S;
  const bowUpperCz = -0.043 * S - L.rBowThumbZ * 0.64;
  const bowUpperGeo = makeTaperedTube(
    makeOvalPoints(bowUpperCx, bowUpperCz, L.rBowThumbX, L.rBowThumbZ, 22),
    L.rBowTube, 28, 10, { closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }
  );
  const bowUpperMesh = markNamedPart(makeMesh('bow_upper_thumb_ring', bowUpperGeo, matBrass));
  bowUpperMesh.position.set(0, L.upperBladeY, 0);
  bladeUpperOffset.add(bowUpperMesh);
  bowUpperGeo.dispose();

  const gripUpperGeo = makeTaperedTube(
    makeGripArcPoints(bowUpperCx, bowUpperCz, L.rBowThumbX, L.rBowThumbZ, Math.PI * 0.65, Math.PI * 1.45, 12),
    L.rBowTube * 1.24, 14, 10, { profile: 'round' }
  );
  const gripUpperMesh = makeMesh('bow_upper_leather_grip', gripUpperGeo, matLeather);
  gripUpperMesh.position.set(0, L.upperBladeY, 0);
  bladeUpperOffset.add(gripUpperMesh);
  gripUpperGeo.dispose();

  const scrollUpperGeo = makeTaperedTube([
    [-L.shankLen + 0.008 * S, L.upperBladeY, -0.036 * S],
    [-L.shankLen - 0.018 * S, L.upperBladeY, -0.012 * S],
    [-L.shankLen - 0.046 * S, L.upperBladeY, -0.018 * S],
    [-L.shankLen - 0.036 * S, L.upperBladeY, -0.036 * S]
  ], [0.007 * S, 0.006 * S, 0.005 * S, 0.004 * S], 12, 8, { profile: 'round' });
  bladeUpperOffset.add(makeMesh('bow_upper_filigree_scroll', scrollUpperGeo, matBrass));
  scrollUpperGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0)));
  const studUpper = makeMesh('bow_upper_accent_stud', studGeo, matGem, false);
  studUpper.position.set(-L.shankLen, L.upperBladeY + L.bladeThick * 0.5 + 0.007 * S, -0.043 * S);
  studUpper.scale.set(1.0, 0.55, 1.0);
  bladeUpperOffset.add(studUpper);

  // --- Articulated Lower Blade Assembly (Spine on -Z, Finger Bow + Tang on +Z, Opens by +Y) ---
  const bladeLowerPivot = markNamedPart(mountPivotAtLocal('blade_lower_pivot', animGroup, [L.pivotX, L.pivotY, 0], {
    role: 'scissor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 35] },
    defaultOpenRatio: openAmount
  }));
  const bladeLowerOffset = makeOffsetGroup(bladeLowerPivot, 'blade_lower_offset', { rot: [0, L.openAng, 0] });

  const lowerBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildBladeProfile(-1), L.bladeThick, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const lowerBodyMesh = markNamedPart(makeMesh('blade_lower_body', lowerBodyGeo, matBrass));
  lowerBodyMesh.rotation.x = Math.PI / 2;
  lowerBodyMesh.position.set(0, L.lowerBladeY, 0);
  bladeLowerOffset.add(lowerBodyMesh);
  lowerBodyGeo.dispose();

  const lowerEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildSteelEdgeProfile(-1), L.bladeThick * 0.65, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const lowerEdgeMesh = markNamedPart(makeMesh('blade_lower_steel_edge', lowerEdgeGeo, matSteel));
  lowerEdgeMesh.rotation.x = Math.PI / 2;
  lowerEdgeMesh.position.set(0, L.lowerBladeY - 0.005 * S, 0);
  bladeLowerOffset.add(lowerEdgeMesh);
  lowerEdgeGeo.dispose();

  const lowerSpineRibGeo = makeTaperedTube([
    [L.bladeLen * 0.10, L.lowerBladeY + L.bladeThick * 0.52, -0.032 * S],
    [L.bladeLen * 0.42, L.lowerBladeY + L.bladeThick * 0.52, -0.028 * S],
    [L.bladeLen * 0.78, L.lowerBladeY + L.bladeThick * 0.48, -0.016 * S]
  ], [0.0055 * S, 0.0048 * S, 0.0025 * S], 12, 8, { profile: 'd_trim', aspect: 0.9 });
  bladeLowerOffset.add(makeMesh('blade_lower_spine_rib', lowerSpineRibGeo, matBronze));
  lowerSpineRibGeo.dispose();

  const lowerCollar = makeMesh('shank_lower_bolster', collarGeo, matBronze);
  lowerCollar.rotation.z = Math.PI / 2;
  lowerCollar.position.set(-L.shankLen, L.lowerBladeY, 0.043 * S);
  bladeLowerOffset.add(lowerCollar);
  collarGeo.dispose();

  const bowLowerCx = -L.shankLen - L.rBowFingerX + 0.014 * S;
  const bowLowerCz = 0.043 * S + L.rBowFingerZ * 0.66;
  const bowLowerGeo = makeTaperedTube(
    makeOvalPoints(bowLowerCx, bowLowerCz, L.rBowFingerX, L.rBowFingerZ, 24),
    L.rBowTube, 30, 10, { closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }
  );
  const bowLowerMesh = markNamedPart(makeMesh('bow_lower_finger_ring', bowLowerGeo, matBrass));
  bowLowerMesh.position.set(0, L.lowerBladeY, 0);
  bladeLowerOffset.add(bowLowerMesh);
  bowLowerGeo.dispose();

  const gripLowerGeo = makeTaperedTube(
    makeGripArcPoints(bowLowerCx, bowLowerCz, L.rBowFingerX, L.rBowFingerZ, -Math.PI * 1.45, -Math.PI * 0.65, 12),
    L.rBowTube * 1.24, 14, 10, { profile: 'round' }
  );
  const gripLowerMesh = makeMesh('bow_lower_leather_grip', gripLowerGeo, matLeather);
  gripLowerMesh.position.set(0, L.lowerBladeY, 0);
  bladeLowerOffset.add(gripLowerMesh);
  gripLowerGeo.dispose();

  const tangGeo = makeTaperedTube([
    [bowLowerCx - L.rBowFingerX * 0.86, L.lowerBladeY, bowLowerCz + L.rBowFingerZ * 0.42],
    [bowLowerCx - L.rBowFingerX * 1.22, L.lowerBladeY, bowLowerCz + L.rBowFingerZ * 0.56],
    [bowLowerCx - L.rBowFingerX * 1.44, L.lowerBladeY, bowLowerCz + L.rBowFingerZ * 0.30]
  ], [0.010 * S, 0.008 * S, 0.0095 * S], 12, 8, { profile: 'round' });
  bladeLowerOffset.add(markNamedPart(makeMesh('bow_lower_pinky_tang', tangGeo, matBrass)));
  tangGeo.dispose();

  const scrollLowerGeo = makeTaperedTube([
    [-L.shankLen + 0.008 * S, L.lowerBladeY, 0.036 * S],
    [-L.shankLen - 0.018 * S, L.lowerBladeY, 0.012 * S],
    [-L.shankLen - 0.046 * S, L.lowerBladeY, 0.018 * S],
    [-L.shankLen - 0.036 * S, L.lowerBladeY, 0.036 * S]
  ], [0.007 * S, 0.006 * S, 0.005 * S, 0.004 * S], 12, 8, { profile: 'round' });
  bladeLowerOffset.add(makeMesh('bow_lower_filigree_scroll', scrollLowerGeo, matBrass));
  scrollLowerGeo.dispose();

  const studLower = makeMesh('bow_lower_accent_stud', studGeo, matGem, false);
  studLower.position.set(-L.shankLen, L.lowerBladeY + L.bladeThick * 0.5 + 0.007 * S, 0.043 * S);
  studLower.scale.set(1.0, 0.55, 1.0);
  bladeLowerOffset.add(studLower);
  studGeo.dispose();

  // --- Standard Hardware Sockets & Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.pivotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.pivotX, capBaseY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', bladeUpperOffset, [L.bladeLen, L.upperBladeY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_brass_scissors',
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