// Asset: cinema_film_camera | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Quality: Studio Vinyl-Chibi

export const meta = {
  id: 'cinema_film_camera',
  name: 'Cinema Film Camera',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'interactive_mechanism',
    'customizable_colorway'
  ],
  sceneTags: ['cinema', 'camera', 'film', 'studio', 'retro', 'prop', 'director', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the openable side film compartment for film canister or tape pickups',
    top_stack: 'Top carry handle accessory shoe for mounting microphones, tally lights, or clapperboards',
    slot_1: 'Rear tripod accessory spreader shelf for battery packs or small studio props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hollywood_brass',
      options: ['hollywood_brass', 'cine_matte_black', 'technicolor_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    reelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.30,
      step: 0.02
    },
    hasMatteBoxAndBarnDoors: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hollywood Brass 35mm Rig',
      values: {
        colorway: 'hollywood_brass',
        accentColor: '',
        tripodHeight: 0.86,
        reelDiameter: 0.24,
        hasMatteBoxAndBarnDoors: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Newsreel Camera',
      values: {
        colorway: 'cine_matte_black',
        accentColor: '',
        tripodHeight: 0.68,
        reelDiameter: 0.18,
        hasMatteBoxAndBarnDoors: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Studio Panavision Rig',
      values: {
        colorway: 'hollywood_brass',
        accentColor: '',
        tripodHeight: 1.08,
        reelDiameter: 0.30,
        hasMatteBoxAndBarnDoors: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'On-Air Night Shoot',
      values: {
        colorway: 'cine_matte_black',
        accentColor: '#FF3B6B',
        tripodHeight: 0.90,
        reelDiameter: 0.26,
        hasMatteBoxAndBarnDoors: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Technicolor Field Camera',
      values: {
        colorway: 'technicolor_crimson',
        accentColor: '#00E5FF',
        tripodHeight: 0.78,
        reelDiameter: 0.28,
        hasMatteBoxAndBarnDoors: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'director_clapperboard',
    'studio_fresnel_spotlight',
    'film_reel_canister_stack',
    'folding_director_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['hollywood_brass', 'cine_matte_black', 'technicolor_crimson'],
    'hollywood_brass'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.68, 1.08, 0.86);
  const reelDiameter = clamp(options.reelDiameter, 0.18, 0.30, 0.24);
  const hasMatteBoxAndBarnDoors =
    options.hasMatteBoxAndBarnDoors !== undefined ? Boolean(options.hasMatteBoxAndBarnDoors) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    tripodHeight,
    reelDiameter,
    hasMatteBoxAndBarnDoors,
    openAmount,
    nightMode,
    scale: scaleVal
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
    hollywood_brass: {
      body: '#2E343E',
      trim: '#D4A24C',
      steel: '#B8C4D0',
      wood: '#8B5A32',
      leather: '#4E3624',
      glass: '#8FD3F4',
      glow: '#FF3B6B'
    },
    cine_matte_black: {
      body: '#232830',
      trim: '#8E99A8',
      steel: '#C5D0DC',
      wood: '#4A3628',
      leather: '#2C3038',
      glass: '#7CE0FF',
      glow: '#00E5FF'
    },
    technicolor_crimson: {
      body: '#9E2B38',
      trim: '#E6B84C',
      steel: '#D0DCE8',
      wood: '#7A4B2A',
      leather: '#5A3A22',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hollywood_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.5,
    tripodH: tripodHeight * S,
    rTripodSpread: 0.34 * S,
    rHeadBase: 0.11 * S,
    headH: 0.095 * S,
    bodyW: 0.24 * S,
    bodyH: 0.28 * S,
    bodyD: 0.38 * S,
    bodyCenterY: (tripodHeight + 0.095 + 0.14) * S,
    rReel: (reelDiameter * 0.5) * S,
    reelThick: 0.068 * S,
    rLensBase: 0.078 * S,
    rLensFront: 0.092 * S,
    lensLen: 0.18 * S,
    matteBoxW: 0.22 * S,
    matteBoxH: 0.18 * S,
    matteBoxD: 0.095 * S,
    doorW: 0.022 * S,
    doorH: 0.23 * S,
    doorD: 0.31 * S,
    hasMatteBoxAndBarnDoors,
    openAmount
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.28,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cam_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cam_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_cam_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLeather = makeMat('mat_cam_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.84,
    metalness: 0.03,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_cam_lens_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.20,
    hdrClearcoat: 0.85
  });
  const matGlow = makeMat('mat_cam_tally_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hollywood_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_brass) matByName.mat_cam_brass.color.set(p.trim);
    if (matByName.mat_cam_steel) matByName.mat_cam_steel.color.set(p.steel);
    if (matByName.mat_cam_wood) matByName.mat_cam_wood.color.set(p.wood);
    if (matByName.mat_cam_leather) matByName.mat_cam_leather.color.set(p.leather);
    if (matByName.mat_cam_lens_glass) matByName.mat_cam_lens_glass.color.set(p.glass);
    if (matByName.mat_cam_tally_glow) {
      matByName.mat_cam_tally_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cam_tally_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_cam_tally_glow, gHex, 1.55);
    }
  });

  // ---- 1. Heavy Studio Tripod Base & Wooden Twin-Tube Legs ----
  const headCrownGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rHeadBase, 0],
      [L.rHeadBase * 1.06, L.headH * 0.45],
      [L.rHeadBase * 0.92, L.headH],
      [0, L.headH]
    ],
    14
  );
  const tripodCrown = markNamedPart(makeMesh('tripod_fluid_crown', headCrownGeo, matTrim));
  tripodCrown.position.set(0, L.tripodH, 0);
  animGroup.add(tripodCrown);
  headCrownGeo.dispose();

  const spreaderY = L.tripodH * 0.36;
  const spreaderHubGeo = makeLatheProfile(
    [
      [0, 0],
      [0.055 * S, 0],
      [0.062 * S, 0.028 * S],
      [0, 0.028 * S]
    ],
    10
  );
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matSteel));
  spreaderHub.position.set(0, spreaderY, 0);
  animGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  const footPadGeo = makeLatheProfile(
    [
      [0, 0],
      [0.046 * S, 0],
      [0.042 * S, 0.022 * S],
      [0.024 * S, 0.036 * S],
      [0, 0.036 * S]
    ],
    10
  );

  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.5];
  for (const [idx, ang] of legAngles.entries()) {
    const legNum = idx + 1;
    const fx = Math.cos(ang) * L.rTripodSpread;
    const fz = Math.sin(ang) * L.rTripodSpread;
    const tx = Math.cos(ang) * (L.rHeadBase * 0.78);
    const tz = Math.sin(ang) * (L.rHeadBase * 0.78);
    const mx = Math.cos(ang) * (L.rTripodSpread * 0.64);
    const mz = Math.sin(ang) * (L.rTripodSpread * 0.64);

    const footPad = makeMesh(`tripod_foot_pad_${legNum}`, footPadGeo, matLeather);
    footPad.position.set(fx, 0, fz);
    animGroup.add(footPad);

    makeStrutBetween(
      `tripod_leg_strut_${legNum}`,
      [fx, 0.018 * S, fz],
      [tx, L.tripodH + 0.024 * S, tz],
      [0.020 * S, 0.026 * S],
      matWood,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    );

    makeStrutBetween(
      `tripod_spreader_arm_${legNum}`,
      [0, spreaderY + 0.014 * S, 0],
      [mx, spreaderY + 0.014 * S, mz],
      0.012 * S,
      matTrim,
      { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
    );
  }
  footPadGeo.dispose();

  // ---- 2. Main Camera Body Housing & Recessed Side Film Bay ----
  const camBodyGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(
      L.bodyW,
      L.bodyH,
      L.bodyD,
      0.028 * S,
      0.048 * S,
      0.010 * S,
      { upAxis: '+x' }
    )
  );
  const camBody = markNamedPart(makeMesh('camera_main_housing', camBodyGeo, matBody));
  camBody.position.set(0, L.bodyCenterY, 0);
  animGroup.add(camBody);
  camBodyGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW + 0.028 * S, 0.036 * S, L.bodyD + 0.032 * S, 0.010 * S, 2, L.smoothness)
  );
  const basePlate = markNamedPart(makeMesh('camera_dovetail_plate', basePlateGeo, matTrim));
  basePlate.position.set(0, L.tripodH + L.headH + 0.012 * S, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  // Interior Film Gate Sprocket Rollers inside the +X Recessed Cavity
  const sprocketGeo = makeLatheProfile(
    [
      [0, 0],
      [0.038 * S, 0],
      [0.038 * S, 0.034 * S],
      [0, 0.034 * S]
    ],
    12
  );
  for (const [sIdx, sz] of [[-0.08 * S, 1], [0.08 * S, 2]]) {
    const roller = makeMesh(`interior_film_roller_${sz}`, sprocketGeo, matTrim);
    roller.rotation.z = -Math.PI * 0.5;
    roller.position.set(L.bodyW * 0.5 - 0.042 * S, L.bodyCenterY, sIdx);
    animGroup.add(roller);
  }
  sprocketGeo.dispose();

  // ---- 3. Hinged Side Film Magazine Door (`lid_pivot` for `hinge_mechanism`) ----
  const doorHingeX = L.bodyW * 0.5 - 0.006 * S;
  const doorHingeZ = -L.bodyD * 0.42;
  const lidPivot = markNamedPart(
    mountPivotAtLocal('lid_pivot', animGroup, [doorHingeX, L.bodyCenterY, doorHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 95] },
      defaultOpenRatio: openAmount
    })
  );
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [0, openAmount * 1.35, 0]
  });

  const doorGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.008 * S, 2, L.smoothness)
  );
  const sideDoor = markNamedPart(makeMesh('camera_magazine_door', doorGeo, matBody));
  sideDoor.position.set(L.doorW * 0.5, 0, L.doorD * 0.5);
  lidOffset.add(sideDoor);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.018 * S, 0.068 * S, 0.042 * S, 0.005 * S, 1, L.smoothness)
  );
  const doorLatch = makeMesh('camera_door_latch', latchGeo, matTrim);
  doorLatch.position.set(L.doorW + 0.006 * S, 0, L.doorD - 0.045 * S);
  lidOffset.add(doorLatch);
  latchGeo.dispose();

  // ---- 4. Twin Coaxial Mickey-Mouse Film Magazines (`reel_front_pivot`, `reel_rear_pivot`) ----
  const reelTopY = L.bodyCenterY + L.bodyH * 0.5;
  const reelBridgeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11 * S, 0.048 * S, L.bodyD * 0.78, 0.012 * S, 2, L.smoothness)
  );
  const reelBridge = markNamedPart(makeMesh('magazine_throat_bridge', reelBridgeGeo, matTrim));
  reelBridge.position.set(0, reelTopY + 0.016 * S, -0.01 * S);
  animGroup.add(reelBridge);
  reelBridgeGeo.dispose();

  const reelCanGeo = makeLatheProfile(
    [
      [0, -L.reelThick * 0.5],
      [L.rReel, -L.reelThick * 0.5],
      [L.rReel, L.reelThick * 0.5],
      [L.rReel * 0.86, L.reelThick * 0.5 + 0.008 * S],
      [0, L.reelThick * 0.5 + 0.008 * S]
    ],
    18
  );
  const reelHubGeo = makeLatheProfile(
    [
      [0, -L.reelThick * 0.62],
      [L.rReel * 0.28, -L.reelThick * 0.62],
      [L.rReel * 0.28, L.reelThick * 0.62],
      [0, L.reelThick * 0.62]
    ],
    12
  );

  const reelConfigs = [
    { name: 'reel_front_pivot', meshName: 'film_magazine_front', z: L.rReel * 0.82, rpm: 16 },
    { name: 'reel_rear_pivot', meshName: 'film_magazine_rear', z: -L.rReel * 0.92, rpm: 16 }
  ];

  for (const rc of reelConfigs) {
    const rPivot = markNamedPart(
      mountPivotAtLocal(
        rc.name,
        animGroup,
        [0, reelTopY + L.rReel * 0.86 + 0.012 * S, rc.z],
        {
          role: 'film_reel_spin',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['x'],
          limitsDeg: { x: [-360, 360] },
          idleMotion: { spinRpm: rc.rpm, spinAxis: 'x' }
        }
      )
    );
    const canMesh = markNamedPart(makeMesh(rc.meshName, reelCanGeo, matBody));
    canMesh.rotation.z = -Math.PI * 0.5;
    const hubMesh = makeMesh(`${rc.meshName}_hub`, reelHubGeo, matTrim);
    hubMesh.rotation.z = -Math.PI * 0.5;
    rPivot.add(canMesh, hubMesh);
  }
  reelCanGeo.dispose();
  reelHubGeo.dispose();

  // Top Carry Handle & Tally Lamp
  const handleArchY = reelTopY + L.rReel * 1.76 + 0.025 * S;
  const topHandleGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.042 * S, 0.032 * S, 0.22 * S, 0.010 * S, 2, L.smoothness)
  );
  const topHandle = markNamedPart(makeMesh('camera_top_handle', topHandleGeo, matLeather));
  topHandle.position.set(0, handleArchY, -0.01 * S);
  animGroup.add(topHandle);
  topHandleGeo.dispose();

  const tallyHousing = makeMesh(
    'camera_tally_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, L.smoothness)),
    matTrim
  );
  tallyHousing.position.set(0, handleArchY + 0.026 * S, 0.06 * S);
  const tallyBeacon = markNamedPart(
    makeMesh('camera_tally_light', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false)
  );
  tallyBeacon.position.set(0, handleArchY + 0.046 * S, 0.06 * S);
  animGroup.add(tallyHousing, tallyBeacon);

  // ---- 5. Telephoto Prime Lens Barrel & Multi-Coated Front Element ----
  const lensStartZ = L.bodyD * 0.5 - 0.012 * S;
  const lensBarrelGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rLensBase, 0],
      [L.rLensBase, L.lensLen * 0.35],
      [L.rLensFront * 0.94, L.lensLen * 0.55],
      [L.rLensFront, L.lensLen],
      [L.rLensFront * 0.82, L.lensLen],
      [L.rLensFront * 0.78, L.lensLen * 0.86],
      [0, L.lensLen * 0.86]
    ],
    18
  );
  const lensBarrel = markNamedPart(makeMesh('cinema_lens_barrel', lensBarrelGeo, matSteel));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, L.bodyCenterY, lensStartZ);
  animGroup.add(lensBarrel);
  lensBarrelGeo.dispose();

  const focusGearGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rLensBase + 0.012 * S, 0],
      [L.rLensBase + 0.012 * S, 0.032 * S],
      [0, 0.032 * S]
    ],
    18
  );
  const focusGear = makeMesh('cinema_lens_focus_ring', focusGearGeo, matTrim);
  focusGear.rotation.x = Math.PI * 0.5;
  focusGear.position.set(0, L.bodyCenterY, lensStartZ + L.lensLen * 0.22);
  animGroup.add(focusGear);
  focusGearGeo.dispose();

  const lensGlassGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rLensFront * 0.76, 0],
      [L.rLensFront * 0.52, 0.018 * S],
      [0, 0.024 * S]
    ],
    16
  );
  const lensGlass = markNamedPart(makeMesh('cinema_lens_optic', lensGlassGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, L.bodyCenterY, lensStartZ + L.lensLen * 0.85);
  animGroup.add(lensGlass);
  lensGlassGeo.dispose();

  // ---- 6. Optional Matte Box & Barn Doors (`hasMatteBoxAndBarnDoors` structure knob) ----
  if (L.hasMatteBoxAndBarnDoors) {
    const mbZ = lensStartZ + L.lensLen + L.matteBoxD * 0.42;
    const matteBoxGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(
        L.matteBoxW,
        L.matteBoxH,
        L.matteBoxD,
        0.022 * S,
        L.matteBoxD * 0.72,
        0.008 * S,
        { upAxis: '+z' }
      )
    );
    const matteBox = markNamedPart(makeMesh('cinema_matte_box', matteBoxGeo, matBody));
    matteBox.position.set(0, L.bodyCenterY, mbZ);
    animGroup.add(matteBox);
    matteBoxGeo.dispose();

    const topFlagGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.matteBoxW + 0.024 * S, 0.012 * S, 0.095 * S, 0.004 * S, 1, L.smoothness)
    );
    const topFlag = makeMesh('matte_box_French_flag', topFlagGeo, matTrim);
    topFlag.position.set(0, L.bodyCenterY + L.matteBoxH * 0.5 + 0.018 * S, mbZ + 0.042 * S);
    topFlag.rotation.x = 0.28;
    animGroup.add(topFlag);
    topFlagGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `lens_support_rod_${tag}`,
        [sgn * 0.068 * S, L.bodyCenterY - 0.11 * S, L.bodyD * 0.35],
        [sgn * 0.068 * S, L.bodyCenterY - 0.11 * S, mbZ + 0.02 * S],
        0.009 * S,
        matSteel,
        { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
      );
    }
  }

  // ---- 7. Asymmetric Hero Side Accessories: Left Optical Viewfinder & Right Hand Crank ----
  // Left (+X on camera's left, placed on -X operator side so +X door sweeps clear!)
  const vfSideX = -L.bodyW * 0.5;
  makeStrutBetween(
    'viewfinder_mount_bracket',
    [vfSideX + 0.015 * S, L.bodyCenterY + 0.03 * S, 0.06 * S],
    [vfSideX - 0.075 * S, L.bodyCenterY + 0.05 * S, 0.06 * S],
    0.016 * S,
    matTrim,
    { parent: animGroup, embed: 0.015 * S }
  );

  const vfTubeGeo = makeLatheProfile(
    [
      [0, 0],
      [0.026 * S, 0],
      [0.024 * S, 0.24 * S],
      [0.038 * S, 0.28 * S],
      [0, 0.28 * S]
    ],
    12
  );
  const viewfinderTube = markNamedPart(makeMesh('operator_viewfinder_tube', vfTubeGeo, matBody));
  viewfinderTube.rotation.x = -Math.PI * 0.5;
  viewfinderTube.position.set(vfSideX - 0.072 * S, L.bodyCenterY + 0.05 * S, 0.10 * S);
  animGroup.add(viewfinderTube);
  vfTubeGeo.dispose();

  // Rear Operator Pan Bar & Eyepiece
  makeStrutBetween(
    'fluid_head_pan_bar',
    [-0.04 * S, L.tripodH + L.headH * 0.65, -0.04 * S],
    [-0.14 * S, L.tripodH - 0.04 * S, -0.34 * S],
    [0.014 * S, 0.018 * S],
    matLeather,
    { parent: animGroup, embed: 0.016 * S }
  );

  // Rear Control Panel & 512px Timecode / Footage Counter Decal (`BACK 3/4` polish)
  const rearBezelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.16 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, L.smoothness)
  );
  const rearBezel = markNamedPart(makeMesh('camera_rear_telemetry_bezel', rearBezelGeo, matTrim));
  rearBezel.position.set(0, L.bodyCenterY + 0.02 * S, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearBezel);
  rearBezelGeo.dispose();

  const matTimecodeDecal = makeCanvasDecal(
    'mat_cam_timecode_decal',
    (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 54px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('24 FPS · 35MM', w * 0.5, h * 0.36, w - 48);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 46px monospace';
      ctx2d.fillText('TC 01:08:24', w * 0.5, h * 0.72, w - 48);
    },
    {
      width: 512,
      height: 256,
      transparent: false,
      roughness: 0.22,
      metalness: 0.12,
      dayEmissive: '#00E5FF',
      dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15
    }
  );
  mountSurfaceDecal(
    'camera_rear_timecode_screen',
    rearBezel,
    matTimecodeDecal,
    [0.13 * S, 0.08 * S],
    {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    }
  );

  // ---- 8. Standard Sockets & Analytical Colliders ----
  addSocket(
    'interior_socket',
    animGroup,
    [L.bodyW * 0.35, L.bodyCenterY, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small', 'vfx_status'] }
  );
  addSocket(
    'top_stack',
    animGroup,
    [0, handleArchY + 0.016 * S, -0.02 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'slot_1',
    animGroup,
    [0, spreaderY + 0.028 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_cinema_camera_main',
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