// Asset: fine_scissors | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Articulated precision craft shears with symmetric dual-blade hinge, beveled lancet blades, oval brass finger bows, and optional walnut artisan cradle.

export const meta = {
  id: 'fine_scissors',
  name: 'Fine Craft Scissors',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_shears', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['crafting', 'scissors', 'shears', 'tailor', 'tool', 'artisan', 'precision'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center work cradle or blade shear point for thread, cloth, or status VFX',
    top_stack: 'Upper pivot medallion or stand deck for small craft accents',
    slot_1: 'Upper blade needle tip for glint or cutting trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_brass',
      options: ['artisan_brass', 'atelier_ebony', 'surgical_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.38,
      step: 0.02
    },
    hasCraftStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Artisan Brass Shears',
      values: { colorway: 'artisan_brass', accentColor: '', bladeLength: 0.30, hasCraftStand: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Embroidery Snips',
      values: { colorway: 'surgical_chrome', accentColor: '', bladeLength: 0.22, hasCraftStand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Tailor Shears',
      values: { colorway: 'artisan_brass', accentColor: '', bladeLength: 0.38, hasCraftStand: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Atelier Midnight Shears',
      values: { colorway: 'atelier_ebony', accentColor: '#00E5FF', bladeLength: 0.32, hasCraftStand: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Ebony Precision Shears',
      values: { colorway: 'atelier_ebony', accentColor: '#FF3B6B', bladeLength: 0.34, hasCraftStand: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tailor_pincushion_set',
    'wooden_thread_spools',
    'brass_measuring_tape',
    'artisan_leather_thimble'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_brass', 'atelier_ebony', 'surgical_chrome'], 'artisan_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.22, 0.38, 0.30);
  const hasCraftStand = options.hasCraftStand !== undefined ? Boolean(options.hasCraftStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasCraftStand, openAmount, nightMode, scale: scaleVal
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
    artisan_brass:   { blade: '#C6D0DA', brass: '#D4A24C', grip: '#6E3F24', wood: '#8C5B34', leather: '#5A3A22', spool: '#C93B4B', gem: '#FF9E2C' },
    atelier_ebony:   { blade: '#525B68', brass: '#C8845C', grip: '#2F3540', wood: '#4A3628', leather: '#3A2E2B', spool: '#2F6FD6', gem: '#FF3B6B' },
    surgical_chrome: { blade: '#DCE5EE', brass: '#A9B4C2', grip: '#2F6FD6', wood: '#7D6046', leather: '#465260', spool: '#3B8C5A', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bladeLen = bladeLength * S;
  const bladeW = 0.036 * S;
  const bladeThick = 0.0075 * S;
  const shearGap = 0.0055 * S;
  const shankLen = 0.135 * S;
  const rShank = 0.0085 * S;
  const rBow = 0.0095 * S;
  const bowRx = 0.042 * S;
  const bowRz = 0.056 * S;
  const bowOffsetX = 0.044 * S;
  const rPivot = 0.0145 * S;
  const standBaseH = 0.034 * S;
  const cradleLiftH = 0.036 * S;
  const pivotY = hasCraftStand ? (standBaseH + cradleLiftH) : (rBow + 0.008 * S);
  const pivotZ = 0.028 * S;
  const openRad = openAmount * 0.42;
  const standW = 0.25 * S;
  const standD = (bladeLen + shankLen + bowRz * 1.5) * 0.68;
  const standCenterZ = pivotZ - 0.045 * S;
  const rSpool = 0.022 * S;

  const L = strictLayout({
    S, bladeLen, bladeW, bladeThick, shearGap, shankLen, rShank, rBow,
    bowRx, bowRz, bowOffsetX, rPivot, standBaseH, cradleLiftH, pivotY, pivotZ,
    openRad, standW, standD, standCenterZ, rSpool, hasCraftStand
  });

  const matBlade = makeMat('mat_scissor_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_scissor_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matGrip = makeMat('mat_scissor_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_stand_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matSpool = makeMat('mat_spool_thread', 'cloth_accent', {
    color: pal.spool, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_scissor_bumper', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGem = makeMat('mat_pivot_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scissor_blade) matByName.mat_scissor_blade.color.set(p.blade);
    if (matByName.mat_scissor_brass) matByName.mat_scissor_brass.color.set(p.brass);
    if (matByName.mat_scissor_grip) matByName.mat_scissor_grip.color.set(p.grip);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_leather) matByName.mat_stand_leather.color.set(p.leather);
    if (matByName.mat_spool_thread) matByName.mat_spool_thread.color.set(p.spool);
    if (matByName.mat_pivot_gem) {
      matByName.mat_pivot_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pivot_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_pivot_gem, gHex, 1.35);
    }
  });

  // --- Central Pivot Hub (Axle, Washer, Domed Screw, Jewel Cap, Bottom Tension Nut) ---
  const hubHalfH = L.bladeThick + L.shearGap * 0.5 + 0.004 * S;
  const barrelGeo = makeLatheProfile([
    [0, -hubHalfH], [L.rPivot * 0.72, -hubHalfH], [L.rPivot * 0.78, -L.shearGap * 0.5],
    [L.rPivot * 1.05, -L.shearGap * 0.5], [L.rPivot * 1.05, L.shearGap * 0.5],
    [L.rPivot * 0.78, L.shearGap * 0.5], [L.rPivot * 0.72, hubHalfH], [0, hubHalfH]
  ], 16);
  const pivotBarrel = markNamedPart(makeMesh('pivot_barrel', barrelGeo, matBrass));
  pivotBarrel.position.set(0, L.pivotY, L.pivotZ);
  animGroup.add(pivotBarrel);
  barrelGeo.dispose();

  const screwCapGeo = makeLatheProfile([
    [0, 0], [L.rPivot * 1.18, 0], [L.rPivot * 1.24, 0.004 * S],
    [L.rPivot * 1.05, 0.011 * S], [L.rPivot * 0.62, 0.014 * S], [0, 0.015 * S]
  ], 18);
  const screwTop = markNamedPart(makeMesh('pivot_screw_top', screwCapGeo, matBrass));
  screwTop.position.set(0, L.pivotY + hubHalfH - 0.001 * S, L.pivotZ);
  animGroup.add(screwTop);
  screwCapGeo.dispose();

  const slotGeo = makeRoundedBox(L.rPivot * 1.75, 0.004 * S, 0.0038 * S, 0.001 * S, 1, 2.6);
  const screwSlot = makeMesh('pivot_screw_slot', slotGeo, matRubber, false);
  screwSlot.position.set(0, L.pivotY + hubHalfH + 0.011 * S, L.pivotZ);
  screwSlot.rotation.y = 0.42;
  animGroup.add(screwSlot);
  slotGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPivot * 0.46, 0)));
  const pivotGem = markNamedPart(makeMesh('pivot_gem', gemGeo, matGem, false));
  pivotGem.position.set(0, L.pivotY + hubHalfH + 0.0165 * S, L.pivotZ);
  pivotGem.scale.set(1.0, 0.58, 1.0);
  animGroup.add(pivotGem);
  gemGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rPivot * 1.08, Math.sin(a) * L.rPivot * 1.08]);
  }
  const nutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const nutBottom = markNamedPart(makeMesh('pivot_nut_bottom', nutGeo, matBrass));
  nutBottom.rotation.x = Math.PI / 2;
  nutBottom.position.set(0, L.pivotY - hubHalfH - 0.003 * S, L.pivotZ);
  animGroup.add(nutBottom);
  nutGeo.dispose();

  // --- Shared Etched Hallmark Decal for Upper Blade ---
  const matBladeDecal = makeCanvasDecal('mat_blade_hallmark', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 50, 62, 0.72)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(12, h * 0.5);
    ctx2d.lineTo(w - 12, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(34, 42, 54, 0.85)';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER FINE', w * 0.5, h * 0.30, w - 24);
    for (let i = 0; i <= 8; i++) {
      const tx = 24 + (i / 8) * (w - 48);
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.58);
      ctx2d.lineTo(tx, i % 2 === 0 ? h * 0.86 : h * 0.74);
      ctx2d.stroke();
    }
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.35 });

  // --- Helper Builder for Symmetric Crossing Scissor Halves ---
  function buildScissorHalf(isUpper) {
    const tag = isUpper ? 'upper' : 'lower';
    const sgn = isUpper ? 1 : -1;
    const pivotName = isUpper ? 'lever_pivot' : 'blade_lower_pivot';
    const halfPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.pivotY, L.pivotZ], {
      role: isUpper ? 'scissor_upper_blade' : 'scissor_lower_blade',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isUpper ? { y: [0, 32] } : { y: [-32, 0] },
      defaultOpenRatio: openAmount
    }));
    const halfOffset = makeOffsetGroup(halfPivot, `blade_${tag}_offset`, { rot: [0, sgn * L.openRad, 0] });

    const yBlade = sgn * (L.shearGap * 0.5 + L.bladeThick * 0.5);

    // 1. Sculpted Lancet Blade (u -> +X, v -> +Z via rotation.x = +PI/2)
    const bladePts = [
      [-sgn * 0.002 * S, -0.026 * S],
      [sgn * (L.bladeW * 0.58), -0.026 * S],
      [sgn * (L.bladeW * 0.96), 0.015 * S],
      [sgn * (L.bladeW * 1.00), L.bladeLen * 0.24],
      [sgn * (L.bladeW * 0.76), L.bladeLen * 0.58],
      [sgn * (L.bladeW * 0.36), L.bladeLen * 0.84],
      [0, L.bladeLen],
      [-sgn * 0.0015 * S, L.bladeLen * 0.92],
      [-sgn * 0.002 * S, 0.0]
    ];
    if (!isUpper) bladePts.reverse();
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.0018 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2, smoothBevel: true
    }));
    const bladeMesh = markNamedPart(makeMesh(`blade_${tag}`, bladeGeo, matBlade));
    bladeMesh.rotation.x = Math.PI / 2;
    bladeMesh.position.set(0, yBlade, 0);
    halfOffset.add(bladeMesh);
    bladeGeo.dispose();

    // 2. Spine Ridge Light-Catch
    const spinePts = [
      [sgn * (L.bladeW * 0.86), yBlade + sgn * 0.001 * S, 0.012 * S],
      [sgn * (L.bladeW * 0.96), yBlade + sgn * 0.0012 * S, L.bladeLen * 0.24],
      [sgn * (L.bladeW * 0.72), yBlade + sgn * 0.001 * S, L.bladeLen * 0.58],
      [sgn * (L.bladeW * 0.30), yBlade + sgn * 0.0005 * S, L.bladeLen * 0.84]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.0036 * S, 0.0038 * S, 0.0028 * S, 0.0014 * S], 12, 6);
    const spineMesh = makeMesh(`blade_spine_${tag}`, spineGeo, matBlade);
    halfOffset.add(spineMesh);
    spineGeo.dispose();

    // 3. Forged Bolster Collar & Decorative Rivet
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bladeThick + 0.006 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    const bolster = makeMesh(`bolster_${tag}`, bolsterGeo, matBrass);
    bolster.position.set(-sgn * 0.006 * S, yBlade, -0.032 * S);
    bolster.rotation.y = sgn * 0.22;
    halfOffset.add(bolster);
    bolsterGeo.dispose();

    const rivGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const riv = makeMesh(`bolster_rivet_${tag}`, rivGeo, matBrass);
    riv.position.set(-sgn * 0.006 * S, yBlade + sgn * (L.bladeThick * 0.5 + 0.0035 * S), -0.032 * S);
    halfOffset.add(riv);
    rivGeo.dispose();

    // 4. Swept Forged Shank
    const bowCenterX = -sgn * (L.bowOffsetX + L.bowRx * 0.42);
    const bowCenterZ = -(L.shankLen + L.bowRz * 0.82);
    const shankPts = [
      [sgn * 0.006 * S, yBlade, -0.018 * S],
      [-sgn * 0.014 * S, yBlade * 0.75, -L.shankLen * 0.38],
      [-sgn * 0.034 * S, yBlade * 0.35, -L.shankLen * 0.76],
      [bowCenterX + sgn * L.bowRx * 0.35, 0, -L.shankLen - 0.006 * S]
    ];
    const shankGeo = makeTaperedTube(shankPts, [L.rShank * 1.15, L.rShank * 0.96, L.rShank * 0.92, L.rBow * 1.02], 14, 8);
    const shankMesh = markNamedPart(makeMesh(`shank_${tag}`, shankGeo, matBrass));
    halfOffset.add(shankMesh);
    shankGeo.dispose();

    // 5. Oval Sculpted Finger Bow + Cushioned Inner Comfort Liner
    const bowPts = [];
    const linerPts = [];
    const bowSamples = 20;
    for (let i = 0; i < bowSamples; i++) {
      const a = (i / bowSamples) * Math.PI * 2;
      const teardrop = 1.0 - 0.14 * Math.cos(a);
      const bx = bowCenterX + Math.sin(a) * L.bowRx * teardrop;
      const bz = bowCenterZ + Math.cos(a) * L.bowRz;
      bowPts.push([bx, 0, bz]);
      const lx = bowCenterX + Math.sin(a) * (L.bowRx * teardrop - L.rBow * 0.78);
      const lz = bowCenterZ + Math.cos(a) * (L.bowRz - L.rBow * 0.78);
      linerPts.push([lx, 0, lz]);
    }
    const bowGeo = makeTaperedTube(bowPts, L.rBow, 24, 10, { closed: true });
    const bowMesh = markNamedPart(makeMesh(`bow_${tag}`, bowGeo, matBrass));
    halfOffset.add(bowMesh);
    bowGeo.dispose();

    const linerGeo = makeTaperedTube(linerPts, L.rBow * 0.56, 20, 8, { closed: true });
    const linerMesh = makeMesh(`liner_${tag}`, linerGeo, matGrip);
    halfOffset.add(linerMesh);
    linerGeo.dispose();

    // 6. Silence Bumper Stop on Inner Shank
    const bumperGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0046 * S, 0.007 * S, 8);
    const bumper = makeMesh(`bumper_${tag}`, bumperGeo, matRubber, false);
    bumper.rotation.z = Math.PI / 2;
    bumper.position.set(-sgn * 0.022 * S, 0, -L.shankLen * 0.68);
    halfOffset.add(bumper);
    bumperGeo.dispose();

    // 7. Upper-Half Asymmetric Details: Ergonomic Pinky Tang + Blade Hallmark Decal
    if (isUpper) {
      const tangPts = [
        [bowCenterX - L.bowRx * 0.82, 0, bowCenterZ - L.bowRz * 0.42],
        [bowCenterX - L.bowRx * 1.18, 0.003 * S, bowCenterZ - L.bowRz * 0.92],
        [bowCenterX - L.bowRx * 0.92, 0.005 * S, bowCenterZ - L.bowRz * 1.38],
        [bowCenterX - L.bowRx * 0.56, 0.004 * S, bowCenterZ - L.bowRz * 1.52]
      ];
      const tangGeo = makeTaperedTube(tangPts, [L.rBow * 0.78, L.rBow * 0.64, L.rBow * 0.52, L.rBow * 0.42], 12, 8);
      const tangMesh = markNamedPart(makeMesh('finger_tang', tangGeo, matBrass));
      halfOffset.add(tangMesh);
      tangGeo.dispose();

      mountSurfaceDecal('blade_etch_decal', bladeMesh, matBladeDecal, [L.bladeLen * 0.36, L.bladeW * 0.52], {
        face: '+y',
        offsetUV: [L.bladeW * 0.04, -L.bladeLen * 0.24],
        rollDeg: -90,
        surfaceOffset: 0.0042 * S,
        parent: halfOffset
      });
    }

    return { halfPivot, halfOffset };
  }

  const upperHalf = buildScissorHalf(true);
  buildScissorHalf(false);

  // --- Optional Sculpted Walnut & Brass Artisan Craft Stand ---
  if (L.hasCraftStand) {
    const standGeo = makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.010 * S, {
      segments: 2, smoothness: 2.35, taper: 0.94
    });
    const standBase = markNamedPart(makeMesh('craft_stand_base', standGeo, matWood));
    standBase.position.set(0, L.standBaseH * 0.5, L.standCenterZ);
    animGroup.add(standBase);
    standGeo.dispose();

    const inlayH = 0.006 * S;
    const inlayGeo = makeRoundedBox(L.standW - 0.036 * S, inlayH, L.standD - 0.036 * S, 0.003 * S, 1, 2.5);
    const standInlay = markNamedPart(makeMesh('craft_stand_inlay', inlayGeo, matLeather));
    standInlay.position.set(0, L.standBaseH + inlayH * 0.4, L.standCenterZ);
    animGroup.add(standInlay);
    inlayGeo.dispose();

    // Twin Brass Cradle Yokes supporting the pivot and rear shanks
    const yokeH = L.cradleLiftH - L.bladeThick - L.shearGap * 0.5;
    const yokePts = [
      [-0.022 * S, 0], [0.022 * S, 0], [0.018 * S, yokeH + 0.006 * S],
      [0.011 * S, yokeH + 0.006 * S], [0.009 * S, yokeH * 0.62],
      [-0.009 * S, yokeH * 0.62], [-0.011 * S, yokeH + 0.006 * S],
      [-0.018 * S, yokeH + 0.006 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.018 * S, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const pivotCradle = markNamedPart(makeMesh('craft_stand_cradle_pivot', yokeGeo, matBrass));
    pivotCradle.position.set(0, L.standBaseH - 0.004 * S, L.pivotZ);
    animGroup.add(pivotCradle);

    const rearCradle = makeMesh('craft_stand_cradle_rear', yokeGeo, matBrass);
    rearCradle.position.set(0, L.standBaseH - 0.004 * S, L.pivotZ - L.shankLen * 0.52);
    rearCradle.scale.set(1.45, 0.92, 1.0);
    animGroup.add(rearCradle);
    yokeGeo.dispose();

    // Front Brass Nameplate + Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.8));
    const plaque = markNamedPart(makeMesh('craft_stand_plaque', plaqueGeo, matBrass));
    plaque.position.set(0, L.standBaseH * 0.5, L.standCenterZ + L.standD * 0.5 + 0.002 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3A2816';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F6D88C';
      ctx2d.font = 'bold 24px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FINE SHEARS', w * 0.5, h * 0.52, w - 24);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.28 });
    mountSurfaceDecal('craft_stand_plaque_decal', plaque, matPlaqueDecal, [0.098 * S, 0.014 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // 4 Domed Brass Corner Studs on Stand Deck
    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`craft_stand_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
        stud.position.set(
          sx * (L.standW * 0.5 - 0.016 * S),
          L.standBaseH + 0.002 * S,
          L.standCenterZ + sz * (L.standD * 0.5 - 0.016 * S)
        );
        stud.scale.set(1.0, 0.55, 1.0);
        animGroup.add(stud);
      }
    }
    studGeo.dispose();

    // Accent Glow Jewel on Stand Front Deck
    const standGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    const standGem = makeMesh('craft_stand_rune_gem', standGemGeo, matGem, false);
    standGem.position.set(0, L.standBaseH + 0.008 * S, L.standCenterZ + L.standD * 0.5 - 0.022 * S);
    standGem.scale.set(1.1, 0.55, 1.1);
    animGroup.add(standGem);
    standGemGeo.dispose();

    // Companion Turned Thread Spool tucked cleanly on Front-Right Corner of Stand
    const spoolX = -L.standW * 0.34;
    const spoolZ = L.standCenterZ + L.standD * 0.32;
    const spoolH = 0.044 * S;
    const spoolCoreGeo = makeLatheProfile([
      [0, 0], [L.rSpool, 0], [L.rSpool, 0.006 * S], [L.rSpool * 0.62, 0.009 * S],
      [L.rSpool * 0.62, spoolH - 0.009 * S], [L.rSpool, spoolH - 0.006 * S],
      [L.rSpool, spoolH], [0, spoolH]
    ], 14);
    const spoolCore = markNamedPart(makeMesh('craft_spool_core', spoolCoreGeo, matWood));
    spoolCore.position.set(spoolX, L.standBaseH + inlayH * 0.4, spoolZ);
    animGroup.add(spoolCore);
    spoolCoreGeo.dispose();

    const threadGeo = makeLatheProfile([
      [0, 0.007 * S], [L.rSpool * 0.86, 0.008 * S], [L.rSpool * 0.90, spoolH * 0.5],
      [L.rSpool * 0.86, spoolH - 0.008 * S], [0, spoolH - 0.007 * S]
    ], 14);
    const spoolThread = makeMesh('craft_spool_thread', threadGeo, matSpool);
    spoolThread.position.set(spoolX, L.standBaseH + inlayH * 0.4, spoolZ);
    animGroup.add(spoolThread);
    threadGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.pivotY, L.pivotZ + L.bladeLen * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.pivotY + hubHalfH + 0.022 * S, L.pivotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', upperHalf.halfOffset, [0, L.shearGap * 0.5 + L.bladeThick * 0.5, L.bladeLen], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_fine_scissors',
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