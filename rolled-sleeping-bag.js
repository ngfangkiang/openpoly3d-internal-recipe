// Asset: rolled_sleeping_bag | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized quilted camp sleeping bag roll with leather straps, spiral ends, foam mat, carry sling & night trail beacon.

export const meta = {
  id: 'rolled_sleeping_bag',
  name: 'Rolled Sleeping Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camping_gear', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['camping', 'outdoor', 'sleeping_bag', 'bedroll', 'survival', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of rolled sleeping bag for stacking small camp gear or lanterns',
    slot_1: 'Front-left brass carabiner clip for attaching keychains, mugs, or trail charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_ranger',
      options: ['pine_ranger', 'alpine_crimson', 'sunset_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasCarryStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFoamPad: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Pine Ranger Expedition Roll',
      values: {
        colorway: 'pine_ranger',
        accentColor: '',
        rollLength: 0.62,
        hasCarryStrap: true,
        hasFoamPad: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Solo Bedroll',
      values: {
        colorway: 'alpine_crimson',
        accentColor: '',
        rollLength: 0.48,
        hasCarryStrap: false,
        hasFoamPad: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Overland Pack Roll',
      values: {
        colorway: 'sunset_ochre',
        accentColor: '',
        rollLength: 0.78,
        hasCarryStrap: true,
        hasFoamPad: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Trail Beacon Roll',
      values: {
        colorway: 'pine_ranger',
        accentColor: '#FF9E2C',
        rollLength: 0.62,
        hasCarryStrap: true,
        hasFoamPad: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Alpine Mat Bundle',
      values: {
        colorway: 'alpine_crimson',
        accentColor: '#00E5FF',
        rollLength: 0.70,
        hasCarryStrap: false,
        hasFoamPad: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'canvas_dome_tent',
    'camp_brass_lantern',
    'wooden_camp_stool',
    'stone_ring_campfire'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_ranger', 'alpine_crimson', 'sunset_ochre'], 'pine_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollLength = clamp(options.rollLength, 0.48, 0.78, 0.62);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const hasFoamPad = options.hasFoamPad !== undefined ? Boolean(options.hasFoamPad) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollLength, hasCarryStrap, hasFoamPad, nightMode, scale: scaleVal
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
    pine_ranger:    { shell: '#3B7A57', lining: '#F2E5C9', pad: '#4D5B66', leather: '#6B4226', brass: '#D4A24C', darkMetal: '#363D47', beacon: '#FF9E2C' },
    alpine_crimson: { shell: '#B83D46', lining: '#FFF3DC', pad: '#3E5366', leather: '#59361F', brass: '#DFB054', darkMetal: '#323842', beacon: '#00E5FF' },
    sunset_ochre:   { shell: '#C97B32', lining: '#F6EBD4', pad: '#3F6354', leather: '#5C3920', brass: '#D8A648', darkMetal: '#3A4048', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_ranger;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rollLen = rollLength * S;
  const halfLen = rollLen * 0.5;
  const rRoll = 0.132 * S;
  const rRollY = rRoll * 0.94;
  const rRollZ = rRoll * 1.05;
  const strapX = halfLen * 0.50;
  const rPinch = rRoll * 0.925;
  const rPad = 0.068 * S;
  const padLen = rollLen * 0.86;
  const padZ = -(rRollZ + rPad - 0.012 * S);

  const L = strictLayout({
    S,
    rollLen,
    halfLen,
    rRoll,
    rRollY,
    rRollZ,
    strapX,
    rPinch,
    rPad,
    padLen,
    padZ,
    hasCarryStrap,
    hasFoamPad
  });

  const matShell = makeMat('mat_bag_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_bag_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matPad = makeMat('mat_foam_pad', 'secondary_trim', {
    color: pal.pad,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLeather = makeMat('mat_strap_leather', 'wood_natural', {
    color: pal.leather,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBeacon = makeMat('mat_trail_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_ranger;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bag_shell) matByName.mat_bag_shell.color.set(p.shell);
    if (matByName.mat_bag_lining) matByName.mat_bag_lining.color.set(p.lining);
    if (matByName.mat_foam_pad) matByName.mat_foam_pad.color.set(p.pad);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_metal) matByName.mat_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_trail_beacon) {
      matByName.mat_trail_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_trail_beacon, bHex, 0.15);
      setNightEmissive(matByName.mat_trail_beacon, bHex, 1.35);
    }
  });

  // 1. Primary Mass: Quilted sleeping bag body with pinched strap waists
  const rollProfile = [];
  const profileSteps = 22;
  rollProfile.push([0, -L.halfLen]);
  for (let i = 0; i <= profileSteps; i++) {
    const u = -1 + (2 * i) / profileSteps;
    const xPos = u * L.halfLen;
    const absU = Math.abs(u);
    let r = L.rRoll;
    // Soft rounded shoulder at outer ends
    if (absU > 0.84) {
      const endT = (absU - 0.84) / 0.16;
      r *= 1.0 - 0.16 * endT * endT;
    } else {
      // Pillowy quilting swells + twin cinch grooves at strapX (u = ±0.50)
      const pinchL = Math.exp(-Math.pow((u + 0.50) / 0.11, 2));
      const pinchR = Math.exp(-Math.pow((u - 0.50) / 0.11, 2));
      const centerPuff = 0.045 * Math.cos(u * Math.PI * 0.5);
      const quiltWave = 0.016 * Math.cos(u * Math.PI * 4.0);
      r *= 1.0 + centerPuff + quiltWave - 0.085 * (pinchL + pinchR);
    }
    rollProfile.push([r, xPos]);
  }
  rollProfile.push([0, L.halfLen]);

  const rollGeo = makeLatheProfile(rollProfile, lodSeg(22, 16), [0.94, 1.0, 1.05], 45);
  const rollMesh = markNamedPart(makeMesh('sleeping_bag_roll', rollGeo, matShell));
  rollMesh.rotation.z = -Math.PI * 0.5;
  rollMesh.position.set(0, L.rRollY, 0);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  // 2. Spiral Rolled Flannel & Shell Ends on Both Sides (+X and -X)
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const endX = sx * (L.halfLen - 0.004 * S);

    const corePlugGeo = makeLatheProfile(
      [[0, -0.012 * S], [L.rRoll * 0.78, -0.012 * S], [L.rRoll * 0.76, 0.008 * S], [0, 0.012 * S]],
      lodSeg(18, 12), [0.94, 1.0, 1.05], 40
    );
    const corePlug = makeMesh(`bag_end_lining_${sideTag}`, corePlugGeo, matLining);
    corePlug.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    corePlug.position.set(endX, L.rRollY, 0);
    animGroup.add(corePlug);
    corePlugGeo.dispose();

    const spiralPts = [];
    const spiralSteps = 26;
    const turns = 2.35;
    for (let i = 0; i <= spiralSteps; i++) {
      const t = i / spiralSteps;
      const ang = t * Math.PI * 2 * turns + (sx > 0 ? 0.3 : -0.3);
      const rad = (0.014 + t * 0.088) * S;
      const py = L.rRollY + Math.sin(ang) * rad * 0.92;
      const pz = Math.cos(ang) * rad * 1.02;
      const px = endX + sx * (0.007 + 0.004 * Math.sin(t * Math.PI)) * S;
      spiralPts.push([px, py, pz]);
    }
    const spiralGeo = makeTaperedTube(spiralPts, 0.0105 * S, lodSeg(26, 18), 6, {
      profile: 'round',
      capEnds: true
    });
    const spiralMesh = markNamedPart(makeMesh(`bag_end_spiral_${sideTag}`, spiralGeo, matShell));
    animGroup.add(spiralMesh);
    spiralGeo.dispose();
  }

  // 3. Overlapping Outer Flap Lip & Chunky Zipper Trim (+Z Front-Lower Edge)
  const flapGeo = makeCurvedPatch(L.rollLen * 0.90, 0.072 * S, 0.014 * S, 0.0, 1.4, {
    segX: 10, segY: 5, oval: 0.12
  });
  const flapMesh = markNamedPart(makeMesh('bag_outer_flap', flapGeo, matShell));
  flapMesh.position.set(0, L.rRollY - 0.044 * S, L.rRollZ * 0.92);
  flapMesh.rotation.x = 0.42;
  animGroup.add(flapMesh);
  flapGeo.dispose();

  const zipTrackGeo = makeRoundedBox(L.rollLen * 0.88, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const zipTrack = makeMesh('bag_zipper_track', zipTrackGeo, matDarkMetal);
  zipTrack.position.set(0, L.rRollY - 0.072 * S, L.rRollZ * 0.86);
  animGroup.add(zipTrack);
  zipTrackGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const zipPull = makeMesh('bag_zipper_pull', zipPullGeo, matBrass);
  zipPull.position.set(L.halfLen * 0.24, L.rRollY - 0.084 * S, L.rRollZ * 0.89);
  zipPull.rotation.set(0.28, 0, -0.18);
  animGroup.add(zipPull);
  zipPullGeo.dispose();

  // 4. Twin Leather Compression Straps, Brass Buckles, Rear D-Rings & Rivets
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, -0.022 * S], [0.024 * S, -0.022 * S], [0.024 * S, 0.022 * S], [-0.024 * S, 0.022 * S]],
    0.011 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 1,
      holes: [[[-0.014 * S, -0.012 * S], [0.014 * S, -0.012 * S], [0.014 * S, 0.012 * S], [-0.014 * S, 0.012 * S]]]
    }
  ));
  const bucklePinGeo = makeRoundedBox(0.006 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const keeperGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const rearPadGeo = makeRoundedBox(0.056 * S, 0.054 * S, 0.012 * S, 0.005 * S, 1, 2.5);
  const rRing = 0.018 * S;
  const dRingGeo = new THREE.TorusGeometry(rRing, 0.0045 * S, 6, 12);
  const rRivet = 0.0058 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.strapX;

    // Closed compression strap hugging the pinched groove
    const strapPts = [];
    const ringSteps = 24;
    for (let i = 0; i < ringSteps; i++) {
      const a = (i / ringSteps) * Math.PI * 2;
      const py = L.rRollY + Math.sin(a) * (L.rPinch * 0.94 + 0.005 * S);
      const pz = Math.cos(a) * (L.rPinch * 1.05 + 0.005 * S);
      strapPts.push([xPos, py, pz]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.019 * S, lodSeg(24, 18), 6, {
      profile: 'strap',
      aspect: 0.34,
      closed: true,
      normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`compression_strap_${tag}`, strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    // Front-upper brass roller buckle
    const bAng = 0.56;
    const bY = L.rRollY + Math.sin(bAng) * (L.rPinch * 0.94 + 0.010 * S);
    const bZ = Math.cos(bAng) * (L.rPinch * 1.05 + 0.010 * S);
    const buckle = markNamedPart(makeMesh(`strap_buckle_${tag}`, buckleFrameGeo, matBrass));
    buckle.position.set(xPos, bY, bZ);
    buckle.rotation.x = -bAng;
    animGroup.add(buckle);

    const pin = makeMesh(`strap_buckle_pin_${tag}`, bucklePinGeo, matBrass);
    pin.position.set(xPos, bY, bZ + 0.003 * S);
    pin.rotation.x = -bAng;
    animGroup.add(pin);

    // Leather keeper loop & curved loose strap tail
    const kAng = 0.20;
    const keeper = makeMesh(`strap_keeper_${tag}`, keeperGeo, matLeather);
    keeper.position.set(xPos, L.rRollY + Math.sin(kAng) * (L.rPinch * 0.94 + 0.009 * S), Math.cos(kAng) * (L.rPinch * 1.05 + 0.009 * S));
    keeper.rotation.x = -kAng;
    animGroup.add(keeper);

    const tailPts = [
      [xPos, bY - 0.010 * S, bZ + 0.002 * S],
      [xPos, L.rRollY + 0.016 * S, L.rPinch * 1.05 + 0.018 * S],
      [xPos + sx * 0.006 * S, L.rRollY - 0.026 * S, L.rPinch * 1.05 + 0.028 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.015 * S, 0.014 * S, 0.011 * S], 8, 6, {
      profile: 'strap',
      aspect: 0.28,
      capEnds: true,
      normalHint: [1, 0, 0]
    });
    const tailMesh = makeMesh(`strap_tail_${tag}`, tailGeo, matLeather);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // Rear leather reinforcement pad + brass D-ring (back_34 detail)
    const rAng = 0.62;
    const rearY = L.rRollY + Math.sin(rAng) * (L.rPinch * 0.94 + 0.006 * S);
    const rearZ = -Math.cos(rAng) * (L.rPinch * 1.05 + 0.006 * S);
    const rearPad = makeMesh(`strap_rear_pad_${tag}`, rearPadGeo, matLeather);
    rearPad.position.set(xPos, rearY, rearZ);
    rearPad.rotation.x = rAng;
    animGroup.add(rearPad);

    const dRing = markNamedPart(makeMesh(`strap_dring_${tag}`, dRingGeo, matBrass));
    dRing.position.set(xPos, rearY + 0.016 * S, rearZ - 0.010 * S);
    dRing.rotation.set(0.45, 0, 0);
    animGroup.add(dRing);

    // Top-side brass rivets anchoring the carry handle
    for (const rz of [-0.014 * S, 0.014 * S]) {
      const riv = makeMesh(`strap_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(xPos, L.rRollY + L.rPinch * 0.94 + 0.012 * S, rz);
      animGroup.add(riv);
    }
  }
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();
  keeperGeo.dispose();
  rearPadGeo.dispose();
  dRingGeo.dispose();
  rivetGeo.dispose();

  // 5. Top Arched Carry Handle + Stitched Leather Grip Wrap (top_down detail)
  const topY = L.rRollY + L.rPinch * 0.94 + 0.004 * S;
  const handlePts = [
    [-L.strapX, topY - 0.004 * S, 0],
    [-L.strapX * 0.55, topY + 0.048 * S, 0],
    [0, topY + 0.062 * S, 0],
    [L.strapX * 0.55, topY + 0.048 * S, 0],
    [L.strapX, topY - 0.004 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 16, 6, {
    profile: 'strap',
    aspect: 0.36,
    capEnds: true,
    normalHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('top_carry_handle', handleGeo, matLeather));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripGeo = makeLatheProfile(
    [[0, -0.055 * S], [0.015 * S, -0.052 * S], [0.018 * S, -0.025 * S], [0.018 * S, 0.025 * S], [0.015 * S, 0.052 * S], [0, 0.055 * S]],
    12, [1.0, 1.0, 0.86], 45
  );
  const gripMesh = makeMesh('top_handle_grip', gripGeo, matLeather);
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, topY + 0.061 * S, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 6. Asymmetric Hero Accent: Clip-on Brass Carabiner + Micro Trail Beacon (Front-Left)
  const clipX = L.strapX + 0.028 * S;
  const clipY = L.rRollY + 0.062 * S;
  const clipZ = L.rPinch * 1.05 + 0.024 * S;

  const carabinerGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 7, 14);
  const carabiner = markNamedPart(makeMesh('trail_carabiner', carabinerGeo, matBrass));
  carabiner.position.set(clipX, clipY, clipZ);
  carabiner.rotation.set(0.25, 0.55, -0.18);
  animGroup.add(carabiner);
  carabinerGeo.dispose();

  const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const beaconBody = markNamedPart(makeMesh('trail_beacon_body', beaconBodyGeo, matDarkMetal));
  beaconBody.position.set(clipX + 0.004 * S, clipY - 0.032 * S, clipZ + 0.006 * S);
  beaconBody.rotation.set(0.16, 0.35, -0.12);
  animGroup.add(beaconBody);
  beaconBodyGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
  const beaconLens = markNamedPart(makeMesh('trail_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(clipX + 0.006 * S, clipY - 0.032 * S, clipZ + 0.014 * S);
  beaconLens.scale.set(1.0, 1.15, 0.55);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 7. Woven Expedition Camp Patch Decal on Unobstructed Front Center (+Z)
  const matPatchDecal = makeCanvasDecal('mat_camp_patch_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;

    ctx2d.fillStyle = '#243B32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E8C670';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF5DC';
    ctx2d.setLineDash([8, 6]);
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // Stylized pine mountain peak
    ctx2d.fillStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, cy + 28);
    ctx2d.lineTo(cx - 12, cy - 38);
    ctx2d.lineTo(cx + 28, cy + 28);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#3B7A57';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 6, cy + 28);
    ctx2d.lineTo(cx + 30, cy - 22);
    ctx2d.lineTo(cx + 62, cy + 28);
    ctx2d.closePath();
    ctx2d.fill();

    // Sun / moon circle
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx + 32, cy - 48, 16, 0, Math.PI * 2);
    ctx2d.fill();

    // Crisp label with explicit maxWidth
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP', cx, cy + 62, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.76, metalness: 0.04 });

  mountSurfaceDecal('bag_camp_patch', rollMesh, matPatchDecal, [0.112 * S, 0.112 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.020 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Optional Structure Knob 1: Corrugated Foam Ground Pad Bound Behind Roll
  if (L.hasFoamPad) {
    const padHalf = L.padLen * 0.5;
    const padProfile = [[0, -padHalf]];
    const padSteps = 18;
    for (let i = 0; i <= padSteps; i++) {
      const u = -1 + (2 * i) / padSteps;
      const px = u * padHalf;
      const ridge = 0.0045 * S * Math.sin(i * Math.PI);
      const endSoft = Math.abs(u) > 0.9 ? 0.92 : 1.0;
      padProfile.push([(L.rPad + ridge) * endSoft, px]);
    }
    padProfile.push([0, padHalf]);

    const padGeo = makeLatheProfile(padProfile, lodSeg(18, 12), [0.96, 1.0, 1.02], 35);
    const padMesh = markNamedPart(makeMesh('foam_sleeping_pad', padGeo, matPad));
    padMesh.rotation.z = -Math.PI * 0.5;
    padMesh.position.set(0, L.rPad * 0.96, L.padZ);
    animGroup.add(padMesh);
    padGeo.dispose();

    // Twin secondary leather cinch loops binding the foam pad to the main roll
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xPos = sx * L.strapX;
      const padStrapPts = [];
      const pSteps = 18;
      for (let i = 0; i < pSteps; i++) {
        const a = (i / pSteps) * Math.PI * 2;
        const py = L.rPad * 0.96 + Math.sin(a) * (L.rPad * 0.96 + 0.004 * S);
        const pz = L.padZ + Math.cos(a) * (L.rPad * 1.02 + 0.004 * S);
        padStrapPts.push([xPos, py, pz]);
      }
      const padStrapGeo = makeTaperedTube(padStrapPts, 0.013 * S, 18, 6, {
        profile: 'strap',
        aspect: 0.34,
        closed: true,
        normalHint: [1, 0, 0]
      });
      const padStrap = makeMesh(`pad_cinch_strap_${tag}`, padStrapGeo, matLeather);
      animGroup.add(padStrap);
      padStrapGeo.dispose();

      // Foam pad spiral end accent
      const padSpiralPts = [];
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI * 3.2;
        const rad = (0.008 + t * 0.044) * S;
        padSpiralPts.push([
          sx * (padHalf + 0.003 * S),
          L.rPad * 0.96 + Math.sin(ang) * rad,
          L.padZ + Math.cos(ang) * rad
        ]);
      }
      const padSpiralGeo = makeTaperedTube(padSpiralPts, 0.006 * S, 14, 5, { capEnds: true });
      const padSpiral = makeMesh(`pad_end_spiral_${tag}`, padSpiralGeo, matLining);
      animGroup.add(padSpiral);
      padSpiralGeo.dispose();
    }
  }

  // 9. Optional Structure Knob 2: Over-the-Shoulder Carry Sling & Padded Cushion
  if (L.hasCarryStrap) {
    const rAng = 0.62;
    const anchorY = L.rRollY + Math.sin(rAng) * (L.rPinch * 0.94 + 0.022 * S);
    const anchorZ = -Math.cos(rAng) * (L.rPinch * 1.05 + 0.016 * S);
    const slingApexY = L.rRollY + L.rRollY + 0.105 * S;
    const slingApexZ = -0.055 * S;

    const slingPts = [
      [-L.strapX, anchorY, anchorZ],
      [-L.strapX * 0.72, slingApexY - 0.024 * S, slingApexZ - 0.018 * S],
      [0, slingApexY, slingApexZ],
      [L.strapX * 0.72, slingApexY - 0.024 * S, slingApexZ - 0.018 * S],
      [L.strapX, anchorY, anchorZ]
    ];
    const slingGeo = makeTaperedTube(slingPts, 0.015 * S, 20, 6, {
      profile: 'strap',
      aspect: 0.30,
      capEnds: true,
      normalHint: [0, 0, 1]
    });
    const slingMesh = markNamedPart(makeMesh('shoulder_carry_sling', slingGeo, matLeather));
    animGroup.add(slingMesh);
    slingGeo.dispose();

    // Padded shoulder cushion centered on sling apex with subtle micro-tilt
    const padCushionGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.044 * S, 0.008 * S, 2, 2.3);
    const padCushion = markNamedPart(makeMesh('sling_shoulder_pad', padCushionGeo, matShell));
    padCushion.position.set(0, slingApexY + 0.004 * S, slingApexZ);
    padCushion.rotation.set(0.12, (rand() - 0.5) * 0.05, 0);
    animGroup.add(padCushion);
    padCushionGeo.dispose();

    const snapHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const hook = makeMesh(`sling_snap_hook_${sx > 0 ? 'l' : 'r'}`, snapHookGeo, matBrass);
      hook.position.set(sx * L.strapX, anchorY + 0.008 * S, anchorZ - 0.004 * S);
      hook.rotation.x = 0.42;
      animGroup.add(hook);
    }
    snapHookGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.rRollY * 2 + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [clipX, clipY - 0.02 * S, clipZ + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sleeping_bag',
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