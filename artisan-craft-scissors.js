// Asset: artisan_craft_scissors | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized artisan craft scissors with dual counter-pivoting blades, ergonomic vinyl-chibi bows, and brass fulcrum.

export const meta = {
  id: 'artisan_craft_scissors',
  name: 'Artisan Craft Scissors',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tool', 'hinge_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'scissors', 'tailor', 'tool', 'stationery', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Ergonomic finger bow anchor for character hand pickup or tool rack mounting',
    interior_socket: 'Shearing throat between open blades for fabric, ribbon, or cutting VFX',
    top_stack: 'Top center of brass fulcrum dial for status icons or small prop stacking'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_brass',
      options: ['artisan_brass', 'studio_cobalt', 'tailor_crimson']
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.42,
      step: 0.02
    },
    bladeStyle: {
      type: 'select',
      group: 'structure',
      default: 'tailor',
      options: ['tailor', 'craft', 'scallop']
    },
    hasFingerRest: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Tailor Shears',
      values: { colorway: 'artisan_brass', bladeLength: 0.32, bladeStyle: 'tailor', hasFingerRest: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Craft',
      values: { colorway: 'studio_cobalt', bladeLength: 0.24, bladeStyle: 'craft', hasFingerRest: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Shears',
      values: { colorway: 'tailor_crimson', bladeLength: 0.42, bladeStyle: 'tailor', hasFingerRest: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Pinking Shears',
      values: { colorway: 'studio_cobalt', bladeLength: 0.34, bladeStyle: 'scallop', hasFingerRest: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass Pinking Shears',
      values: { colorway: 'artisan_brass', bladeLength: 0.30, bladeStyle: 'scallop', hasFingerRest: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_thread_spool',
    'brass_sewing_thimble',
    'tailor_measuring_tape',
    'leather_craft_pouch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_brass', 'studio_cobalt', 'tailor_crimson'], 'artisan_brass');
  const bladeLength = clamp(options.bladeLength, 0.24, 0.42, 0.32);
  const bladeStyle = pick(options.bladeStyle, ['tailor', 'craft', 'scallop'], 'tailor');
  const hasFingerRest = options.hasFingerRest !== undefined ? Boolean(options.hasFingerRest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, bladeLength, bladeStyle, hasFingerRest, openAmount, nightMode, scale: scaleVal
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
    artisan_brass:  { handle: '#2E6F40', rubber: '#3A414A', steel: '#C2CDD8', brass: '#D4A24C', leather: '#7A4E2D', gem: '#FF9E2C' },
    studio_cobalt:  { handle: '#2F6FD6', rubber: '#2E333B', steel: '#CBD6E2', brass: '#B8C4D0', leather: '#5A3A22', gem: '#00E5FF' },
    tailor_crimson: { handle: '#C93B4B', rubber: '#343A44', steel: '#B8C4D0', brass: '#E0AE52', leather: '#6E4726', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_brass;

  const S = scaleVal;
  const bladeLen = bladeLength * S;
  const bladeW = 0.044 * S;
  const bladeThick = 0.011 * S;
  const handleThick = 0.034 * S;
  const yShearPlane = handleThick * 0.5 + 0.009 * S;
  const yLowerBlade = yShearPlane - bladeThick * 0.5 - 0.0012 * S;
  const yUpperBlade = yShearPlane + bladeThick * 0.5 + 0.0012 * S;
  const yLowerHandle = handleThick * 0.5;
  const yUpperHandle = handleThick * 0.5 + 0.004 * S;
  const rPivotCap = 0.022 * S;
  const halfOpenRad = openAmount * 0.44;
  const shankLen = 0.095 * S;

  const L = strictLayout({
    S, bladeLen, bladeW, bladeThick, handleThick,
    yShearPlane, yLowerBlade, yUpperBlade, yLowerHandle, yUpperHandle,
    rPivotCap, halfOpenRad, shankLen
  });

  const matHandle = makeMat('mat_scissor_handle', 'primary_surface', {
    color: pal.handle, roughness: 0.44, metalness: 0.05, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_scissor_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_scissor_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_scissor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_scissor_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGem = makeMat('mat_scissor_gem', 'emissive_core', {
    color: pal.gem, roughness: 0.12, metalness: 0.15,
    emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.gem, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_brass;
    if (matByName.mat_scissor_handle) matByName.mat_scissor_handle.color.set(p.handle);
    if (matByName.mat_scissor_rubber) matByName.mat_scissor_rubber.color.set(p.rubber);
    if (matByName.mat_scissor_steel) matByName.mat_scissor_steel.color.set(p.steel);
    if (matByName.mat_scissor_brass) matByName.mat_scissor_brass.color.set(p.brass);
    if (matByName.mat_scissor_leather) matByName.mat_scissor_leather.color.set(p.leather);
    if (matByName.mat_scissor_gem) {
      matByName.mat_scissor_gem.color.set(p.gem);
      setDayEmissive(matByName.mat_scissor_gem, p.gem, 0.18);
      setNightEmissive(matByName.mat_scissor_gem, p.gem, 1.35);
    }
  });

  const makeBladeOutline = (sideSign) => {
    const pts = [];
    const bossR = 0.025 * S;
    const tipZ = L.bladeLen;
    pts.push([-sideSign * 0.008 * S, -0.044 * S]);
    pts.push([sideSign * 0.022 * S, -0.044 * S]);
    pts.push([sideSign * bossR, -0.012 * S]);
    pts.push([sideSign * (L.bladeW * 0.92), 0.028 * S]);
    pts.push([sideSign * (L.bladeW * 0.88), tipZ * 0.36]);
    pts.push([sideSign * (L.bladeW * 0.64), tipZ * 0.72]);

    if (bladeStyle === 'craft') {
      pts.push([sideSign * (L.bladeW * 0.34), tipZ * 0.92]);
      pts.push([sideSign * 0.008 * S, tipZ]);
      pts.push([-sideSign * 0.003 * S, tipZ * 0.98]);
    } else {
      pts.push([sideSign * (L.bladeW * 0.24), tipZ * 0.90]);
      pts.push([0, tipZ]);
    }

    if (bladeStyle === 'scallop') {
      const teeth = 7;
      for (let i = teeth - 1; i >= 1; i--) {
        const zPeak = tipZ * (0.14 + (i / teeth) * 0.78);
        const zValley = zPeak - tipZ * (0.36 / teeth);
        pts.push([-sideSign * 0.007 * S, zPeak]);
        pts.push([sideSign * 0.006 * S, zValley]);
      }
    } else {
      pts.push([-sideSign * 0.003 * S, tipZ * 0.45]);
    }

    pts.push([-sideSign * 0.004 * S, 0.012 * S]);
    pts.push([-sideSign * 0.016 * S, -0.016 * S]);
    return sideSign > 0 ? pts : pts.reverse();
  };

  // --- Central Fulcrum Screw Assembly (Static on animGroup) ---
  const yBotPin = L.yLowerBlade - L.bladeThick * 0.5 - 0.007 * S;
  const yTopPin = L.yUpperBlade + L.bladeThick * 0.5 + 0.014 * S;
  const pinGeo = makeLatheProfile([
    [0, yBotPin],
    [0.015 * S, yBotPin],
    [0.017 * S, yBotPin + 0.004 * S],
    [0.011 * S, yBotPin + 0.008 * S],
    [0.011 * S, yTopPin - 0.008 * S],
    [L.rPivotCap * 0.92, yTopPin - 0.008 * S],
    [L.rPivotCap, yTopPin - 0.003 * S],
    [L.rPivotCap * 0.86, yTopPin],
    [0, yTopPin]
  ], 18);
  const pinMesh = markNamedPart(makeMesh('pivot_screw_cap', pinGeo, matBrass));
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, L.yUpperBlade + L.bladeThick * 0.5],
    [L.rPivotCap * 1.24, L.yUpperBlade + L.bladeThick * 0.5],
    [L.rPivotCap * 1.24, L.yUpperBlade + L.bladeThick * 0.5 + 0.0045 * S],
    [0, L.yUpperBlade + L.bladeThick * 0.5 + 0.0045 * S]
  ], 18);
  const washerMesh = makeMesh('pivot_washer_top', washerGeo, matSteel);
  animGroup.add(washerMesh);
  washerGeo.dispose();

  const slotBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPivotCap * 1.48, 0.0045 * S, 0.0055 * S, 0.0012 * S, 1, 2.5));
  const slotBar = makeMesh('pivot_screw_slot_bar', slotBarGeo, matRubber);
  slotBar.position.set(0, yTopPin + 0.001 * S, 0);
  slotBar.rotation.y = 0.45;
  animGroup.add(slotBar);
  slotBarGeo.dispose();

  if (bladeStyle === 'scallop') {
    const dialGeo = makeLatheProfile([
      [0, yTopPin - 0.009 * S],
      [L.rPivotCap * 1.38, yTopPin - 0.009 * S],
      [L.rPivotCap * 1.42, yTopPin - 0.004 * S],
      [L.rPivotCap * 1.32, yTopPin - 0.001 * S],
      [0, yTopPin - 0.001 * S]
    ], 12);
    const dialMesh = markNamedPart(makeMesh('scallop_tension_wheel', dialGeo, matBrass));
    animGroup.add(dialMesh);
    dialGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, yTopPin + 0.005 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));
  const coreGem = markNamedPart(makeMesh('pivot_core_gem', coreGemGeo, matGem, false));
  coreGem.scale.set(1.0, 0.55, 1.0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_scissor_ruler_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 48, 56, 0.85)';
    ctx2d.fillRect(10, 10, w - 20, 4);
    for (let i = 0; i <= 10; i++) {
      const tx = 14 + (i / 10) * (w - 28);
      const tickH = i % 5 === 0 ? 20 : 12;
      ctx2d.fillRect(tx, 10, 3, tickH);
    }
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = 'rgba(42, 48, 56, 0.88)';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARTISAN STEEL · CM', w * 0.5, h - 10, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  // --- Upper Blade + Thumb Bow Assembly (`lever_pivot`) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.yShearPlane, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 32] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, L.halfOpenRad, 0] });

  const dyUpperBlade = L.yUpperBlade - L.yShearPlane;
  const dyUpperHandle = L.yUpperHandle - L.yShearPlane;

  const upperBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeBladeOutline(1), L.bladeThick, 0.0022 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const upperBladeMesh = markNamedPart(makeMesh('blade_upper', upperBladeGeo, matSteel));
  upperBladeMesh.rotation.x = Math.PI / 2;
  upperBladeMesh.position.set(0, dyUpperBlade, 0);
  leverOffset.add(upperBladeMesh);
  upperBladeGeo.dispose();

  mountSurfaceDecal('blade_upper_ruler_decal', upperBladeMesh, matRulerDecal, [0.020 * S, L.bladeLen * 0.46], {
    face: '+y',
    offsetUV: [0.005 * S, -L.bladeLen * 0.06],
    surfaceOffset: 0.0022 * S,
    rollDeg: 90,
    parent: leverOffset
  });

  const upperSpineGeo = makeTaperedTube([
    [0.021 * S, dyUpperBlade + 0.002 * S, -0.025 * S],
    [L.bladeW * 0.84, dyUpperBlade + 0.0025 * S, L.bladeLen * 0.32],
    [L.bladeW * 0.56, dyUpperBlade + 0.002 * S, L.bladeLen * 0.68],
    [L.bladeW * 0.16, dyUpperBlade + 0.001 * S, L.bladeLen * 0.90]
  ], [0.0055 * S, 0.005 * S, 0.0038 * S, 0.002 * S], 14, 8, { profile: 'd_trim' });
  const upperSpine = makeMesh('blade_upper_spine', upperSpineGeo, matSteel);
  leverOffset.add(upperSpine);
  upperSpineGeo.dispose();

  if (bladeStyle === 'tailor') {
    const fullerGeo = makeRoundedBox(0.0055 * S, 0.004 * S, L.bladeLen * 0.48, 0.0015 * S, 1, 2.4);
    const fullerU = makeMesh('tailor_fuller_upper', fullerGeo, matBrass);
    fullerU.position.set(0.015 * S, dyUpperBlade + L.bladeThick * 0.46, L.bladeLen * 0.34);
    leverOffset.add(fullerU);
    fullerGeo.dispose();
  } else if (bladeStyle === 'craft') {
    const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.015 * S, 0.048 * S, 0.004 * S, 2, 2.3));
    const thumbTabU = makeMesh('craft_thumb_pad_upper', thumbTabGeo, matHandle);
    thumbTabU.position.set(L.bladeW * 0.88, dyUpperBlade + 0.001 * S, 0.055 * S);
    leverOffset.add(thumbTabU);
    thumbTabGeo.dispose();
  }

  const upperShankGeo = makeTaperedTube([
    [0.004 * S, dyUpperBlade, -0.032 * S],
    [-0.008 * S, (dyUpperBlade + dyUpperHandle) * 0.5, -0.068 * S],
    [-0.024 * S, dyUpperHandle, -L.shankLen - 0.015 * S]
  ], [0.012 * S, 0.011 * S, 0.012 * S], 12, 10, { profile: 'rect', aspect: 0.72 });
  const upperShank = markNamedPart(makeMesh('shank_upper', upperShankGeo, matSteel));
  leverOffset.add(upperShank);
  upperShankGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.4));
  const bolsterU = makeMesh('blade_upper_bolster', bolsterGeo, matBrass);
  bolsterU.position.set(-0.019 * S, dyUpperHandle, -L.shankLen + 0.006 * S);
  bolsterU.rotation.y = 0.24;
  leverOffset.add(bolsterU);

  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const rSide of [-1, 1]) {
    const rvU = makeMesh(`bolster_rivet_u_${rSide > 0 ? 'top' : 'bot'}`, rivetGeo, matSteel);
    rvU.position.set(-0.019 * S, dyUpperHandle + rSide * 0.011 * S, -L.shankLen + 0.006 * S);
    leverOffset.add(rvU);
  }

  const thumbCx = -0.062 * S;
  const thumbCz = -L.shankLen - 0.066 * S;
  const rThumbX = 0.044 * S;
  const rThumbZ = 0.052 * S;
  const thumbPts = [];
  const thumbInnerPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ox = thumbCx + Math.cos(a) * rThumbX;
    const oz = thumbCz + Math.sin(a) * rThumbZ;
    thumbPts.push([ox, dyUpperHandle, oz]);
    thumbInnerPts.push([thumbCx + Math.cos(a) * (rThumbX - 0.009 * S), dyUpperHandle, thumbCz + Math.sin(a) * (rThumbZ - 0.009 * S)]);
  }
  const thumbBowGeo = makeTaperedTube(thumbPts, 0.0135 * S, 28, 12, { closed: true, profile: 'round' });
  const thumbBow = markNamedPart(makeMesh('handle_thumb_bow', thumbBowGeo, matHandle));
  leverOffset.add(thumbBow);
  thumbBowGeo.dispose();

  const thumbCushionGeo = makeTaperedTube(thumbInnerPts, 0.0085 * S, 24, 10, { closed: true, profile: 'round' });
  const thumbCushion = makeMesh('handle_thumb_cushion', thumbCushionGeo, matRubber);
  leverOffset.add(thumbCushion);
  thumbCushionGeo.dispose();

  const bumperGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4);
  const bumperU = makeMesh('handle_bumper_upper', bumperGeo, matRubber);
  bumperU.position.set(-0.014 * S, dyUpperHandle, -L.shankLen - 0.030 * S);
  leverOffset.add(bumperU);

  if (hasFingerRest) {
    const charmRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0028 * S, 8, 14);
    const charmRing = makeMesh('charm_ring', charmRingGeo, matBrass);
    charmRing.position.set(thumbCx - rThumbX - 0.010 * S, dyUpperHandle, thumbCz - rThumbZ * 0.45);
    charmRing.rotation.x = Math.PI / 2;
    leverOffset.add(charmRing);
    charmRingGeo.dispose();

    const strapGeo = makeTaperedTube([
      [thumbCx - rThumbX - 0.016 * S, dyUpperHandle, thumbCz - rThumbZ * 0.50],
      [thumbCx - rThumbX - 0.036 * S, dyUpperHandle - 0.003 * S, thumbCz - rThumbZ * 0.92],
      [thumbCx - rThumbX - 0.052 * S, dyUpperHandle - 0.005 * S, thumbCz - rThumbZ * 1.25]
    ], [0.0055 * S, 0.0065 * S, 0.0055 * S], 10, 8, { profile: 'strap', aspect: 0.55 });
    const charmStrap = markNamedPart(makeMesh('charm_strap', strapGeo, matLeather));
    leverOffset.add(charmStrap);
    strapGeo.dispose();

    const medalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016 * S, 0], [0, 0.022 * S], [0.016 * S, 0], [0, -0.022 * S]],
      0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const charmMedal = markNamedPart(makeMesh('charm_medallion', medalGeo, matBrass));
    charmMedal.rotation.x = Math.PI / 2;
    charmMedal.position.set(thumbCx - rThumbX - 0.058 * S, dyUpperHandle - 0.005 * S, thumbCz - rThumbZ * 1.42);
    leverOffset.add(charmMedal);
    medalGeo.dispose();

    const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
    const charmGem = makeMesh('charm_gem', charmGemGeo, matGem, false);
    charmGem.scale.set(1.0, 0.6, 1.0);
    charmGem.position.set(thumbCx - rThumbX - 0.058 * S, dyUpperHandle + 0.001 * S, thumbCz - rThumbZ * 1.42);
    leverOffset.add(charmGem);
    charmGemGeo.dispose();
  }

  // --- Lower Blade + Elongated 2-Finger Bow Assembly (`blade_lower_pivot`) ---
  const lowerPivot = markNamedPart(mountPivotAtLocal('blade_lower_pivot', animGroup, [0, L.yShearPlane, 0], {
    role: 'counter_blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-32, 0] },
    defaultOpenRatio: openAmount
  }));
  const lowerOffset = makeOffsetGroup(lowerPivot, 'blade_lower_open_offset', { rot: [0, -L.halfOpenRad, 0] });

  const dyLowerBlade = L.yLowerBlade - L.yShearPlane;
  const dyLowerHandle = L.yLowerHandle - L.yShearPlane;

  const lowerBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeBladeOutline(-1), L.bladeThick, 0.0022 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const lowerBladeMesh = markNamedPart(makeMesh('blade_lower', lowerBladeGeo, matSteel));
  lowerBladeMesh.rotation.x = Math.PI / 2;
  lowerBladeMesh.position.set(0, dyLowerBlade, 0);
  lowerOffset.add(lowerBladeMesh);
  lowerBladeGeo.dispose();

  const lowerSpineGeo = makeTaperedTube([
    [-0.021 * S, dyLowerBlade - 0.002 * S, -0.025 * S],
    [-L.bladeW * 0.84, dyLowerBlade - 0.0025 * S, L.bladeLen * 0.32],
    [-L.bladeW * 0.56, dyLowerBlade - 0.002 * S, L.bladeLen * 0.68],
    [-L.bladeW * 0.16, dyLowerBlade - 0.001 * S, L.bladeLen * 0.90]
  ], [0.0055 * S, 0.005 * S, 0.0038 * S, 0.002 * S], 14, 8, { profile: 'd_trim' });
  const lowerSpine = makeMesh('blade_lower_spine', lowerSpineGeo, matSteel);
  lowerOffset.add(lowerSpine);
  lowerSpineGeo.dispose();

  if (bladeStyle === 'tailor') {
    const fullerLGeo = makeRoundedBox(0.0055 * S, 0.004 * S, L.bladeLen * 0.48, 0.0015 * S, 1, 2.4);
    const fullerL = makeMesh('tailor_fuller_lower', fullerLGeo, matBrass);
    fullerL.position.set(-0.015 * S, dyLowerBlade - L.bladeThick * 0.46, L.bladeLen * 0.34);
    lowerOffset.add(fullerL);
    fullerLGeo.dispose();
  } else if (bladeStyle === 'craft') {
    const thumbTabLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.015 * S, 0.048 * S, 0.004 * S, 2, 2.3));
    const thumbTabL = makeMesh('craft_thumb_pad_lower', thumbTabLGeo, matHandle);
    thumbTabL.position.set(-L.bladeW * 0.88, dyLowerBlade - 0.001 * S, 0.055 * S);
    lowerOffset.add(thumbTabL);
    thumbTabLGeo.dispose();
  }

  const lowerShankGeo = makeTaperedTube([
    [-0.004 * S, dyLowerBlade, -0.032 * S],
    [0.010 * S, (dyLowerBlade + dyLowerHandle) * 0.5, -0.068 * S],
    [0.026 * S, dyLowerHandle, -L.shankLen - 0.015 * S]
  ], [0.012 * S, 0.011 * S, 0.012 * S], 12, 10, { profile: 'rect', aspect: 0.72 });
  const lowerShank = markNamedPart(makeMesh('shank_lower', lowerShankGeo, matSteel));
  lowerOffset.add(lowerShank);
  lowerShankGeo.dispose();

  const bolsterL = makeMesh('blade_lower_bolster', bolsterGeo, matBrass);
  bolsterL.position.set(0.020 * S, dyLowerHandle, -L.shankLen + 0.006 * S);
  bolsterL.rotation.y = -0.24;
  lowerOffset.add(bolsterL);
  bolsterGeo.dispose();

  for (const rSide of [-1, 1]) {
    const rvL = makeMesh(`bolster_rivet_l_${rSide > 0 ? 'top' : 'bot'}`, rivetGeo, matSteel);
    rvL.position.set(0.020 * S, dyLowerHandle + rSide * 0.011 * S, -L.shankLen + 0.006 * S);
    lowerOffset.add(rvL);
  }
  rivetGeo.dispose();

  const fingerCx = 0.066 * S;
  const fingerCz = -L.shankLen - 0.088 * S;
  const rFingerX = 0.048 * S;
  const rFingerZ = 0.078 * S;
  const fingerPts = [];
  const fingerInnerPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    fingerPts.push([fingerCx + Math.cos(a) * rFingerX, dyLowerHandle, fingerCz + Math.sin(a) * rFingerZ]);
    fingerInnerPts.push([fingerCx + Math.cos(a) * (rFingerX - 0.009 * S), dyLowerHandle, fingerCz + Math.sin(a) * (rFingerZ - 0.009 * S)]);
  }
  const fingerBowGeo = makeTaperedTube(fingerPts, 0.0145 * S, 32, 12, { closed: true, profile: 'round' });
  const fingerBow = markNamedPart(makeMesh('handle_finger_bow', fingerBowGeo, matHandle));
  lowerOffset.add(fingerBow);
  fingerBowGeo.dispose();

  const fingerCushionGeo = makeTaperedTube(fingerInnerPts, 0.009 * S, 26, 10, { closed: true, profile: 'round' });
  const fingerCushion = makeMesh('handle_finger_cushion', fingerCushionGeo, matRubber);
  lowerOffset.add(fingerCushion);
  fingerCushionGeo.dispose();

  const bumperL = makeMesh('handle_bumper_lower', bumperGeo, matRubber);
  bumperL.position.set(0.014 * S, dyLowerHandle, -L.shankLen - 0.030 * S);
  lowerOffset.add(bumperL);
  bumperGeo.dispose();

  if (hasFingerRest) {
    const tangGeo = makeTaperedTube([
      [fingerCx + rFingerX * 0.42, dyLowerHandle, fingerCz - rFingerZ * 0.88],
      [fingerCx + rFingerX * 0.82, dyLowerHandle, fingerCz - rFingerZ * 1.24],
      [fingerCx + rFingerX * 0.48, dyLowerHandle, fingerCz - rFingerZ * 1.56]
    ], [0.0085 * S, 0.0072 * S, 0.0052 * S], 12, 8, { profile: 'round' });
    const tangMesh = markNamedPart(makeMesh('finger_rest_tang', tangGeo, matBrass));
    lowerOffset.add(tangMesh);
    tangGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, -0.007 * S],
      [0.006 * S, -0.005 * S],
      [0.0085 * S, 0],
      [0.006 * S, 0.005 * S],
      [0, 0.007 * S]
    ], 12);
    const finialMesh = makeMesh('finger_rest_finial', finialGeo, matBrass);
    finialMesh.position.set(fingerCx + rFingerX * 0.46, dyLowerHandle, fingerCz - rFingerZ * 1.58);
    lowerOffset.add(finialMesh);
    finialGeo.dispose();
  }

  // --- Sockets & Colliders ---
  addSocket('grip', lowerOffset, [fingerCx, dyLowerHandle, fingerCz], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.yShearPlane, L.bladeLen * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, yTopPin + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_scissors_body',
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