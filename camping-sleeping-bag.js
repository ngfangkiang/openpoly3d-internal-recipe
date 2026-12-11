// Asset: camping_sleeping_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy quilted mummy sleeping bag with hinged fold-back quilt flap, foam pad, pillow, stuff sack & brass camp lantern.
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'camping_sleeping_bag',
  name: 'Camping Sleeping Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rest_spot', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'sleeping_bag', 'bedroll', 'camp', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed flannel sleeping cavity for plushies, books, or status VFX',
    top_stack: 'Top center of the quilted flap for stacking folded blankets, maps, or small camp props',
    slot_1: 'Bedside ground spot near the head hood for placing a mug, compass, or flashlight'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_ranger',
      options: ['pine_ranger', 'ember_expedition', 'alpine_cobalt']
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 1.92,
      min: 1.65,
      max: 2.15,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasSleepingPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCampGear: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Pine Ranger Camp Roll',
      values: { colorway: 'pine_ranger', bagLength: 1.92, scale: 1.0, hasSleepingPad: true, hasCampGear: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Ultralight Minimal Bag',
      values: { colorway: 'alpine_cobalt', bagLength: 1.65, scale: 0.80, hasSleepingPad: false, hasCampGear: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Expedition Bivouac',
      values: { colorway: 'ember_expedition', bagLength: 2.15, scale: 1.25, hasSleepingPad: true, hasCampGear: true, openAmount: 0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Camp Bed',
      values: { colorway: 'pine_ranger', bagLength: 1.95, scale: 1.0, hasSleepingPad: true, hasCampGear: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Folded-Back Ember Quilt',
      values: { colorway: 'ember_expedition', bagLength: 1.85, scale: 1.0, hasSleepingPad: true, hasCampGear: false, openAmount: 0.70, nightMode: false }
    }
  },
  relatedAssets: [
    'camping_dome_tent',
    'campfire_stone_ring',
    'camping_folding_chair',
    'camping_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_ranger', 'ember_expedition', 'alpine_cobalt'], 'pine_ranger');
  const bagLength = clamp(options.bagLength, 1.65, 2.15, 1.92);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasSleepingPad = options.hasSleepingPad !== undefined ? Boolean(options.hasSleepingPad) : true;
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, bagLength, scale: scaleVal, hasSleepingPad, hasCampGear, openAmount, nightMode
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
    pine_ranger:      { shell: '#3B7A57', trim: '#29573D', liner: '#F2E5CE', pad: '#58635A', leather: '#7A4B2A', brass: '#D4A24C', glow: '#FF9E2C' },
    ember_expedition: { shell: '#C44D34', trim: '#8F3220', liner: '#F7E7CE', pad: '#524B47', leather: '#5E3921', brass: '#DDA84B', glow: '#FFB347' },
    alpine_cobalt:    { shell: '#2F6AA8', trim: '#1F4B7A', liner: '#EDF3F8', pad: '#4D5966', leather: '#6E4628', brass: '#D4A24C', glow: '#4FD6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_ranger;

  const S = scaleVal;
  const bagL = bagLength * S;
  const bagW = 0.84 * S;
  const padH = 0.044 * S;
  const padW = bagW + 0.14 * S;
  const padL = bagL + 0.12 * S;
  const bagBaseY = hasSleepingPad ? padH - 0.008 * S : 0;
  const baseH = 0.145 * S;
  const footBoxH = 0.235 * S;
  const hingeZ = -0.06 * S;
  const footL = bagL * 0.5 + hingeZ;
  const upperL = bagL * 0.5 - hingeZ - 0.14 * S;
  const hingeY = bagBaseY + baseH + 0.012 * S;
  const flapL = upperL - 0.06 * S;
  const flapThick = 0.072 * S;
  const rBolster = 0.056 * S;
  const rRoll = 0.115 * S;
  const rLantern = 0.078 * S;
  const padHalfW = hasSleepingPad ? padW * 0.5 : bagW * 0.5;
  const smooth = roleProfile.smoothness || 2.3;

  const L = strictLayout({
    S, bagL, bagW, padH, padW, padL, bagBaseY, baseH, footBoxH,
    hingeZ, footL, upperL, hingeY, flapL, flapThick,
    rBolster, rRoll, rLantern, padHalfW, smooth,
    hasSleepingPad, hasCampGear
  });

  const matShell = makeMat('mat_bag_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matTrim = makeMat('mat_bag_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matLiner = makeMat('mat_bag_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.40
  });
  const matPad = makeMat('mat_pad_foam', 'secondary_trim', {
    color: pal.pad, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.50
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.48
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_ranger;
    if (matByName.mat_bag_shell) matByName.mat_bag_shell.color.set(p.shell);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_bag_liner) matByName.mat_bag_liner.color.set(p.liner);
    if (matByName.mat_pad_foam) matByName.mat_pad_foam.color.set(p.pad);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.glow);
      setDayEmissive(matByName.mat_lantern_core, p.glow, 0.16);
      setNightEmissive(matByName.mat_lantern_core, p.glow, 1.55);
    }
  });

  if (L.hasSleepingPad) {
    const padGeo = makeRoundedBox(L.padW, L.padH, L.padL, 0.016 * S, 2, L.smooth);
    const padMesh = markNamedPart(makeMesh('sleeping_pad_base', padGeo, matPad));
    padMesh.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const ribGeo = makeRoundedBox(L.padW - 0.03 * S, 0.016 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
      const rz = -L.padL * 0.42 + (i / 5) * (L.padL * 0.84);
      const rib = makeMesh(`pad_accordion_rib_${i + 1}`, ribGeo, matPad);
      rib.position.set(0, L.padH + 0.002 * S, rz);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const grommet = makeMesh(`pad_grommet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(sx * (L.padW * 0.5 - 0.048 * S), L.padH + 0.002 * S, sz * (L.padL * 0.5 - 0.048 * S));
        animGroup.add(grommet);
      }
    }
    grommetGeo.dispose();
  }

  const footCoreGeo = makeRoundedBox(L.bagW, L.footBoxH, L.footL, 0.068 * S, 2, 2.2);
  const footCore = markNamedPart(makeMesh('sleeping_bag_footbox', footCoreGeo, matShell));
  footCore.position.set(0, L.bagBaseY + L.footBoxH * 0.5, -L.bagL * 0.5 + L.footL * 0.5);
  animGroup.add(footCore);
  footCoreGeo.dispose();

  const footBaffleCount = 4;
  for (let i = 0; i < footBaffleCount; i++) {
    const t = (i + 0.5) / footBaffleCount;
    const bz = -L.bagL * 0.5 + 0.06 * S + t * (L.footL - 0.12 * S);
    const wScale = 0.84 + 0.16 * Math.sin(t * Math.PI * 0.72 + 0.35);
    const bGeo = makeRoundedBox(L.bagW * wScale + 0.018 * S, 0.068 * S, (L.footL / footBaffleCount) * 0.84, 0.028 * S, 2, 2.15);
    const bMesh = makeMesh(`foot_baffle_${i + 1}`, bGeo, i === 0 ? matTrim : matShell);
    bMesh.position.set(0, L.bagBaseY + L.footBoxH - 0.012 * S, bz);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const loopGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const dryLoop = makeMesh(`foot_hang_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matLeather);
    dryLoop.rotation.x = Math.PI * 0.5;
    dryLoop.position.set(sx * L.bagW * 0.24, L.bagBaseY + L.footBoxH * 0.34, -L.bagL * 0.5 - 0.012 * S);
    animGroup.add(dryLoop);
  }
  loopGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_camp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D5B5';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 84);
    ctx2d.lineTo(92, 28);
    ctx2d.lineTo(142, 84);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(118, 84);
    ctx2d.lineTo(164, 40);
    ctx2d.lineTo(212, 84);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RANGER TRAIL', w * 0.5, 112, w - 36);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05 });

  mountSurfaceDecal('footbox_brand_patch', footCore, matBadgeDecal, [0.18 * S, 0.09 * S], {
    face: '+y',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.026 * S,
    parent: animGroup
  });

  const upperCenterZ = L.hingeZ + L.upperL * 0.5;
  const upperBaseGeo = makeRecessedPanel(L.bagW, L.baseH, L.upperL, 0.078 * S, L.baseH * 0.56, 0.024 * S, { upAxis: '+y' });
  const upperBase = markNamedPart(makeMesh('sleeping_bag_upper_base', upperBaseGeo, matShell));
  upperBase.position.set(0, L.bagBaseY + L.baseH * 0.5, upperCenterZ);
  animGroup.add(upperBase);
  upperBaseGeo.dispose();

  const linerFloorGeo = makeRoundedBox(L.bagW - 0.18 * S, 0.026 * S, L.upperL - 0.14 * S, 0.010 * S, 1, 2.3);
  const linerFloor = markNamedPart(makeMesh('sleeping_bag_inner_liner', linerFloorGeo, matLiner));
  linerFloor.position.set(0, L.bagBaseY + L.baseH * 0.44 + 0.014 * S, upperCenterZ);
  animGroup.add(linerFloor);
  linerFloorGeo.dispose();

  for (const sx of [-1, 1]) {
    const bolsterGeo = makeTaperedTube(
      [
        [sx * (L.bagW * 0.5 - 0.042 * S), L.bagBaseY + L.baseH - 0.008 * S, L.hingeZ - 0.02 * S],
        [sx * (L.bagW * 0.5 - 0.036 * S), L.bagBaseY + L.baseH + 0.006 * S, L.hingeZ + L.upperL * 0.5],
        [sx * (L.bagW * 0.5 - 0.052 * S), L.bagBaseY + L.baseH + 0.010 * S, L.hingeZ + L.upperL - 0.02 * S]
      ],
      [L.rBolster * 0.92, L.rBolster, L.rBolster * 0.88],
      10, 10, { capEnds: true }
    );
    const bolster = makeMesh(`side_bolster_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matTrim);
    animGroup.add(bolster);
    bolsterGeo.dispose();
  }

  const hoodCenterZ = L.hingeZ + L.upperL + 0.02 * S;
  const hoodBaseGeo = makeRoundedBox(L.bagW * 0.82, L.baseH * 0.85, 0.30 * S, 0.048 * S, 2, 2.2);
  const hoodBase = markNamedPart(makeMesh('mummy_hood_base', hoodBaseGeo, matLiner));
  hoodBase.position.set(0, L.bagBaseY + L.baseH * 0.425, hoodCenterZ + 0.04 * S);
  animGroup.add(hoodBase);
  hoodBaseGeo.dispose();

  const hoodPts = [];
  const hoodSegs = 10;
  for (let i = 0; i <= hoodSegs; i++) {
    const a = -Math.PI * 0.48 + (i / hoodSegs) * Math.PI * 0.96;
    const hx = Math.sin(a) * (L.bagW * 0.42);
    const hz = hoodCenterZ + Math.cos(a) * (0.20 * S);
    const hy = L.bagBaseY + L.baseH * 0.72 + Math.cos(a) * (0.068 * S);
    hoodPts.push([hx, hy, hz]);
  }
  const hoodCollarGeo = makeTaperedTube(hoodPts, [0.062 * S, 0.088 * S, 0.062 * S], 16, 12, { capEnds: true });
  const hoodCollar = markNamedPart(makeMesh('mummy_hood_collar', hoodCollarGeo, matTrim));
  animGroup.add(hoodCollar);
  hoodCollarGeo.dispose();

  const toggleGeo = makeLatheProfile(
    [[0, -0.016 * S], [0.014 * S, -0.014 * S], [0.016 * S, 0], [0.014 * S, 0.014 * S], [0, 0.016 * S]],
    10
  );
  for (const sx of [-1, 1]) {
    const cordGeo = makeTaperedTube(
      [
        [sx * (L.bagW * 0.34), L.bagBaseY + L.baseH + 0.028 * S, hoodCenterZ + 0.04 * S],
        [sx * (L.bagW * 0.38), L.bagBaseY + L.baseH + 0.012 * S, hoodCenterZ - 0.03 * S],
        [sx * (L.bagW * 0.35), L.bagBaseY + L.baseH - 0.012 * S, hoodCenterZ - 0.09 * S]
      ],
      0.007 * S, 8, 6, { capEnds: true }
    );
    const cord = makeMesh(`hood_drawstring_${sx > 0 ? 'l' : 'r'}`, cordGeo, matLeather);
    animGroup.add(cord);
    cordGeo.dispose();

    const toggle = makeMesh(`hood_toggle_${sx > 0 ? 'l' : 'r'}`, toggleGeo, matBrass);
    toggle.position.set(sx * (L.bagW * 0.35), L.bagBaseY + L.baseH - 0.012 * S, hoodCenterZ - 0.095 * S);
    toggle.rotation.x = Math.PI * 0.35;
    animGroup.add(toggle);
  }
  toggleGeo.dispose();

  const zipTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, L.bagL * 0.72, 0.005 * S, 1, 3.0));
  const zipTrack = markNamedPart(makeMesh('bag_zipper_track', zipTrackGeo, matBrass));
  zipTrack.position.set(L.bagW * 0.5 + 0.004 * S, L.bagBaseY + L.baseH + 0.006 * S, L.hingeZ + 0.04 * S);
  animGroup.add(zipTrack);
  zipTrackGeo.dispose();

  const zipSliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.042 * S, 0.006 * S, 1, 3.0));
  const zipSlider = makeMesh('bag_zipper_slider', zipSliderGeo, matIron);
  zipSlider.position.set(L.bagW * 0.5 + 0.012 * S, L.bagBaseY + L.baseH + 0.012 * S, L.hingeZ + 0.02 * S);
  animGroup.add(zipSlider);
  zipSliderGeo.dispose();

  const fobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.028 * S], [0.014 * S, 0.028 * S], [0.018 * S, -0.022 * S], [0, -0.034 * S], [-0.018 * S, -0.022 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const zipFob = makeMesh('bag_zipper_glow_fob', fobGeo, matGlow, false);
  zipFob.position.set(L.bagW * 0.5 + 0.022 * S, L.bagBaseY + L.baseH - 0.014 * S, L.hingeZ + 0.02 * S);
  zipFob.rotation.y = Math.PI * 0.5;
  zipFob.rotation.z = 0.22;
  animGroup.add(zipFob);
  fobGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-120, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  const flapLinerGeo = makeRoundedBox(L.bagW - 0.05 * S, 0.020 * S, L.flapL - 0.02 * S, 0.009 * S, 1, 2.3);
  const flapLiner = markNamedPart(makeMesh('quilt_flap_liner', flapLinerGeo, matLiner));
  flapLiner.position.set(0, 0.008 * S, L.flapL * 0.5);
  lidOffset.add(flapLiner);
  flapLinerGeo.dispose();

  const flapBaffleCount = 3;
  for (let i = 0; i < flapBaffleCount; i++) {
    const segL = L.flapL / flapBaffleCount;
    const fz = (i + 0.5) * segL;
    const fGeo = makeRoundedBox(L.bagW + 0.012 * S, L.flapThick, segL * 0.90, 0.028 * S, 2, 2.15);
    const fMesh = markNamedPart(makeMesh(`quilt_flap_baffle_${i + 1}`, fGeo, matShell));
    fMesh.position.set(0, L.flapThick * 0.5 + 0.012 * S, fz);
    lidOffset.add(fMesh);
    fGeo.dispose();
  }

  const flapCuffGeo = makeTaperedTube(
    [
      [-L.bagW * 0.48, L.flapThick * 0.55 + 0.012 * S, L.flapL],
      [0, L.flapThick * 0.62 + 0.016 * S, L.flapL + 0.018 * S],
      [L.bagW * 0.48, L.flapThick * 0.55 + 0.012 * S, L.flapL]
    ],
    [0.026 * S, 0.032 * S, 0.026 * S], 10, 10, { capEnds: true }
  );
  const flapCuff = makeMesh('quilt_flap_cuff', flapCuffGeo, matTrim);
  lidOffset.add(flapCuff);
  flapCuffGeo.dispose();

  if (L.hasCampGear) {
    const pillowGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 14, hSeg: 10, amp: 0.045, freq: 2.6, scaleX: 1.48, scaleY: 0.44, scaleZ: 0.88, seed: 19
    });
    const pillow = markNamedPart(makeMesh('camp_pillow', pillowGeo, matLiner));
    pillow.position.set(0, L.bagBaseY + L.baseH * 0.96, hoodCenterZ - 0.02 * S);
    pillow.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(pillow);
    pillowGeo.dispose();

    const pillowPipingGeo = makeTaperedTube(
      [
        [-0.22 * S, 0, -0.11 * S], [0.22 * S, 0, -0.11 * S],
        [0.24 * S, 0, 0.11 * S], [-0.24 * S, 0, 0.11 * S]
      ],
      0.010 * S, 16, 6, { closed: true }
    );
    const pillowPiping = makeMesh('camp_pillow_piping', pillowPipingGeo, matTrim);
    pillowPiping.position.set(0, L.bagBaseY + L.baseH * 0.96, hoodCenterZ - 0.02 * S);
    pillowPiping.rotation.y = pillow.rotation.y;
    animGroup.add(pillowPiping);
    pillowPipingGeo.dispose();

    const rollLen = 0.46 * S;
    const rollX = -(L.padHalfW + L.rRoll + 0.032 * S);
    const rollZ = -L.bagL * 0.22;
    const rollGeo = makeLatheProfile(
      [
        [0, -rollLen * 0.5],
        [L.rRoll * 0.86, -rollLen * 0.48],
        [L.rRoll, -rollLen * 0.32],
        [L.rRoll * 0.96, 0],
        [L.rRoll, rollLen * 0.32],
        [L.rRoll * 0.86, rollLen * 0.48],
        [0, rollLen * 0.5]
      ],
      16
    );
    const stuffSack = markNamedPart(makeMesh('camp_stuff_sack', rollGeo, matTrim));
    stuffSack.rotation.x = Math.PI * 0.5;
    stuffSack.position.set(rollX, L.rRoll, rollZ);
    stuffSack.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(stuffSack);
    rollGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(L.rRoll + 0.008 * S, 0.011 * S, 8, 16);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 3.0));
    for (const [si, szOff] of [[1, -rollLen * 0.26], [2, rollLen * 0.26]]) {
      const strap = makeMesh(`stuff_sack_strap_${si}`, strapRingGeo, matLeather);
      strap.position.set(rollX, L.rRoll, rollZ + szOff);
      animGroup.add(strap);

      const buckle = makeMesh(`stuff_sack_buckle_${si}`, buckleGeo, matBrass);
      buckle.position.set(rollX, L.rRoll * 2 + 0.010 * S, rollZ + szOff);
      animGroup.add(buckle);
    }
    strapRingGeo.dispose();
    buckleGeo.dispose();

    const lanX = L.padHalfW + L.rLantern + 0.042 * S;
    const lanZ = L.bagL * 0.24;
    const lanBaseH = 0.048 * S;
    const lanGlobeH = 0.125 * S;
    const lanBaseGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rLantern, 0],
        [L.rLantern * 1.02, lanBaseH * 0.45],
        [L.rLantern * 0.82, lanBaseH],
        [0, lanBaseH]
      ],
      16
    );
    const lanBase = markNamedPart(makeMesh('camp_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, 0, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile(
      [
        [0, 0],
        [0.026 * S, 0.014 * S],
        [0.032 * S, 0.052 * S],
        [0.018 * S, 0.092 * S],
        [0, 0.102 * S]
      ],
      12
    );
    const lanCore = markNamedPart(makeMesh('camp_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, lanBaseH + 0.008 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanGlobeGeo = makeLatheProfile(
      [
        [L.rLantern * 0.72, 0],
        [L.rLantern * 0.84, lanGlobeH * 0.5],
        [L.rLantern * 0.70, lanGlobeH]
      ],
      16
    );
    const lanGlobe = makeMesh('camp_lantern_glass', lanGlobeGeo, matGlass, false);
    lanGlobe.position.set(lanX, lanBaseH, lanZ);
    animGroup.add(lanGlobe);
    lanGlobeGeo.dispose();

    const lanCapGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rLantern * 0.96, 0.006 * S],
        [L.rLantern * 0.74, 0.034 * S],
        [L.rLantern * 0.34, 0.052 * S],
        [0, 0.056 * S]
      ],
      16
    );
    const lanCap = makeMesh('camp_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, lanBaseH + lanGlobeH - 0.004 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = lanX + Math.cos(ang) * (L.rLantern * 0.86);
      const cz = lanZ + Math.sin(ang) * (L.rLantern * 0.86);
      makeStrutBetween(
        `camp_lantern_cage_${ci + 1}`,
        [cx, lanBaseH - 0.004 * S, cz],
        [cx, lanBaseH + lanGlobeH + 0.006 * S, cz],
        0.006 * S,
        matIron,
        { parent: animGroup, radialSeg: 6 }
      );
    }

    const bailGeo = new THREE.TorusGeometry(L.rLantern * 0.76, 0.006 * S, 6, 14, Math.PI);
    const lanBail = makeMesh('camp_lantern_handle', bailGeo, matIron);
    lanBail.position.set(lanX, lanBaseH + lanGlobeH + 0.036 * S, lanZ);
    animGroup.add(lanBail);
    bailGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.bagBaseY + L.baseH * 0.62, upperCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick + 0.018 * S, L.flapL * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.padHalfW + 0.14 * S, 0, L.bagL * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([footCore, upperBase, hoodBase, hoodCollar], {
    name: 'col_sleeping_bag_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_sleeping_bag_flap',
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