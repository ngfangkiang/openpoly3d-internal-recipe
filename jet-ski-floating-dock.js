// Asset: jet_ski_floating_dock | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Drive-on PWC floating pontoon dock with V-cradle rollers, articulated entry flap,
// bow-stop winch post, hinged gear locker (lid_pivot), and solar navigation beacon.

export const meta = {
  id: 'jet_ski_floating_dock',
  name: 'Jet Ski Floating Dock',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'water',
    clearanceRadius: 2.2,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_water', 'openable_container', 'vehicle_docking', 'customizable_colorway'],
  sceneTags: ['marina', 'dock', 'jet_ski', 'pwc', 'floating', 'waterfront', 'pontoon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bow gear locker cavity for mooring lines, dry bags, or pickups',
    top_stack: 'Top center of hinged gear locker lid for small dockside props',
    slot_1: 'Center of drive-on V-cradle deck for docking watercraft or cargo'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'marina_sand',
      options: ['marina_sand', 'ocean_navy', 'sunset_resort']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dockLength: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 3.0,
      max: 4.4,
      step: 0.2
    },
    rollerCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSideBumpers: {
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
      label: 'Marina Sand PWC Port',
      values: {
        colorway: 'marina_sand',
        accentColor: '',
        dockLength: 3.6,
        rollerCount: 4,
        hasSideBumpers: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Utility Port',
      values: {
        colorway: 'ocean_navy',
        accentColor: '',
        dockLength: 3.0,
        rollerCount: 3,
        hasSideBumpers: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Resort Slip',
      values: {
        colorway: 'sunset_resort',
        accentColor: '',
        dockLength: 4.4,
        rollerCount: 6,
        hasSideBumpers: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Harbor Night Beacon Slip',
      values: {
        colorway: 'ocean_navy',
        accentColor: '#00E5FF',
        dockLength: 3.8,
        rollerCount: 5,
        hasSideBumpers: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Slim Racing Slip',
      values: {
        colorway: 'sunset_resort',
        accentColor: '#FF9E2C',
        dockLength: 4.0,
        rollerCount: 4,
        hasSideBumpers: false,
        openAmount: 0.2,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'personal_watercraft_jet_ski',
    'dock_mooring_bollard',
    'marina_life_ring_stand',
    'waterfront_solar_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['marina_sand', 'ocean_navy', 'sunset_resort'], 'marina_sand');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dockLength = clamp(options.dockLength, 3.0, 4.4, 3.6);
  const rollerCount = clampInt(options.rollerCount, 3, 6, 4);
  const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dockLength, rollerCount, hasSideBumpers, openAmount, nightMode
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
    marina_sand: {
      hull: '#D8CEBA',
      tread: '#54616E',
      bumper: '#2E353E',
      roller: '#F29F24',
      locker: '#E8E3D5',
      strap: '#2F6FD6',
      metal: '#B4C0CC',
      darkMetal: '#3E4652',
      beacon: '#FF9E2C'
    },
    ocean_navy: {
      hull: '#C7D3DF',
      tread: '#2B4C73',
      bumper: '#242B35',
      roller: '#00B8D9',
      locker: '#DCE6F0',
      strap: '#FF7A2F',
      metal: '#BCC8D4',
      darkMetal: '#343D48',
      beacon: '#00E5FF'
    },
    sunset_resort: {
      hull: '#E3D4BC',
      tread: '#2E7D73',
      bumper: '#38322E',
      roller: '#E8533F',
      locker: '#F4EDE0',
      strap: '#F2B83B',
      metal: '#C4CCD4',
      darkMetal: '#443E3A',
      beacon: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.marina_sand;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const rollerHex = resolveHex(accentColor, pal.roller);

  const S = 1.0;
  const dockL = dockLength * S;
  const halfL = dockL * 0.5;
  const dockW = 1.88 * S;
  const halfW = dockW * 0.5;
  const dockH = 0.34 * S;
  const bowDeckD = 0.72 * S;
  const sideLen = dockL - bowDeckD;
  const sideW = 0.45 * S;
  const sideH = dockH - 0.012 * S;
  const sideCenterX = halfW - sideW * 0.5 - 0.008 * S;
  const sideCenterZ = -halfL + bowDeckD + sideLen * 0.5;
  const channelW = dockW - sideW * 2 - 0.016 * S;
  const keelH = 0.14 * S;
  const lockerW = 0.56 * S;
  const lockerH = 0.28 * S;
  const lockerD = 0.42 * S;
  const lockerX = 0.52 * S;
  const lockerZ = -halfL + bowDeckD * 0.5;
  const lidH = 0.055 * S;
  const lidArchH = 0.045 * S;
  const lidHingeY = dockH + lockerH;
  const lidHingeZ = lockerZ - lockerD * 0.5;
  const beaconX = -0.64 * S;
  const beaconZ = -halfL + bowDeckD * 0.5;
  const winchZ = -halfL + bowDeckD * 0.54;
  const rampLen = 0.36 * S;
  const rampHingeZ = halfL - 0.02 * S;
  const smoothHull = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, dockL, halfL, dockW, halfW, dockH, bowDeckD, sideLen, sideW, sideH,
    sideCenterX, sideCenterZ, channelW, keelH,
    lockerW, lockerH, lockerD, lockerX, lockerZ, lidH, lidArchH, lidHingeY, lidHingeZ,
    beaconX, beaconZ, winchZ, rampLen, rampHingeZ, rollerCount, hasSideBumpers
  });

  const matHull = makeMat('mat_dock_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.52, metalness: 0.03, weathering: 'subtle'
  });
  const matTread = makeMat('mat_dock_tread', 'secondary_trim', {
    color: pal.tread, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBumper = makeMat('mat_dock_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matRoller = makeMat('mat_dock_roller', 'cloth_accent', {
    color: rollerHex, roughness: 0.38, metalness: 0.04
  });
  const matLocker = makeMat('mat_dock_locker', 'primary_surface', {
    color: pal.locker, roughness: 0.46, metalness: 0.03
  });
  const matStrap = makeMat('mat_dock_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_dock_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_dock_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82
  });
  const matSolar = makeMat('mat_dock_solar', 'glass_clear', {
    color: '#1E3148', roughness: 0.14, metalness: 0.42
  });
  const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.marina_sand;
    const bHex = rHex(applied.accentColor, p.beacon);
    const rCol = rHex(applied.accentColor, p.roller);
    if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
    if (matByName.mat_dock_tread) matByName.mat_dock_tread.color.set(p.tread);
    if (matByName.mat_dock_bumper) matByName.mat_dock_bumper.color.set(p.bumper);
    if (matByName.mat_dock_roller) matByName.mat_dock_roller.color.set(rCol);
    if (matByName.mat_dock_locker) matByName.mat_dock_locker.color.set(p.locker);
    if (matByName.mat_dock_strap) matByName.mat_dock_strap.color.set(p.strap);
    if (matByName.mat_dock_metal) matByName.mat_dock_metal.color.set(p.metal);
    if (matByName.mat_dock_dark_metal) matByName.mat_dock_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_dock_beacon) {
      matByName.mat_dock_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_dock_beacon, bHex, 0.15);
      setNightEmissive(matByName.mat_dock_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Pontoon Hull (Bow Deck + Left/Right Side Pontoons + Recessed Keel Belly Pan)
  const bowDeckGeo = makeRoundedBox(L.dockW, L.dockH, L.bowDeckD, 0.042 * S, 2, smoothHull);
  const bowDeck = markNamedPart(makeMesh('dock_bow_deck', bowDeckGeo, matHull));
  bowDeck.position.set(0, L.dockH * 0.5, -L.halfL + L.bowDeckD * 0.5);
  animGroup.add(bowDeck);
  bowDeckGeo.dispose();

  const sidePontoonGeo = makeRoundedBox(L.sideW, L.sideH, L.sideLen + 0.02 * S, 0.038 * S, 2, smoothHull);
  const sidePontoonL = markNamedPart(makeMesh('dock_pontoon_l', sidePontoonGeo, matHull));
  sidePontoonL.position.set(L.sideCenterX, L.sideH * 0.5, L.sideCenterZ);
  animGroup.add(sidePontoonL);

  const sidePontoonR = markNamedPart(makeMesh('dock_pontoon_r', sidePontoonGeo, matHull));
  sidePontoonR.position.set(-L.sideCenterX, L.sideH * 0.5, L.sideCenterZ);
  animGroup.add(sidePontoonR);
  sidePontoonGeo.dispose();

  const keelPanGeo = makeRoundedBox(L.channelW + 0.06 * S, L.keelH, L.sideLen - 0.04 * S, 0.024 * S, 2, 2.4);
  const keelPan = markNamedPart(makeMesh('dock_keel_pan', keelPanGeo, matHull));
  keelPan.position.set(0, L.keelH * 0.5, L.sideCenterZ);
  animGroup.add(keelPan);
  keelPanGeo.dispose();

  // Sloped V-cradle inner hull guides
  const cradleWallGeo = makeRoundedBox(0.24 * S, 0.046 * S, L.sideLen - 0.14 * S, 0.012 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const wall = makeMesh(`dock_cradle_slope_${sx > 0 ? 'l' : 'r'}`, cradleWallGeo, matTread);
    wall.position.set(sx * (L.channelW * 0.5 - 0.10 * S), L.keelH + 0.068 * S, L.sideCenterZ);
    wall.rotation.z = sx * 0.44;
    animGroup.add(wall);
  }
  cradleWallGeo.dispose();

  // Modular pontoon rib seams & non-slip EVA walkway tread pads
  const padSegCount = Math.max(2, Math.round(L.sideLen / 0.92));
  const padLen = (L.sideLen - 0.24 * S - (padSegCount - 1) * 0.055 * S) / padSegCount;
  const padGeo = makeRoundedBox(L.sideW - 0.10 * S, 0.020 * S, padLen, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let i = 0; i < padSegCount; i++) {
      const pz = -L.halfL + L.bowDeckD + 0.12 * S + padLen * 0.5 + i * (padLen + 0.055 * S);
      const pad = makeMesh(`dock_tread_${tag}_${i + 1}`, padGeo, matTread);
      pad.position.set(sx * L.sideCenterX, L.sideH + 0.008 * S, pz);
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const bowTreadGeo = makeRoundedBox(L.dockW - 0.16 * S, 0.018 * S, L.bowDeckD - 0.14 * S, 0.008 * S, 1, 2.5);
  const bowTread = makeMesh('dock_bow_tread', bowTreadGeo, matTread);
  bowTread.position.set(0, L.dockH + 0.007 * S, -L.halfL + L.bowDeckD * 0.5);
  animGroup.add(bowTread);
  bowTreadGeo.dispose();

  // 2. Drive-On Keel Roller Track & Angled Side Guide Rollers (rollerCount structure knob)
  const rRollerMax = 0.062 * S;
  const rRollerMin = 0.044 * S;
  const rollerW = 0.34 * S;
  const keelRollerGeo = makeLatheProfile([
    [0, -rollerW * 0.5],
    [rRollerMax, -rollerW * 0.5],
    [rRollerMax, -rollerW * 0.36],
    [rRollerMin, -rollerW * 0.10],
    [rRollerMin, rollerW * 0.10],
    [rRollerMax, rollerW * 0.36],
    [rRollerMax, rollerW * 0.5],
    [0, rollerW * 0.5]
  ], lodSeg(14, 10));
  const guideRollerW = 0.22 * S;
  const guideRollerGeo = makeLatheProfile([
    [0, -guideRollerW * 0.5],
    [0.044 * S, -guideRollerW * 0.46],
    [0.048 * S, 0],
    [0.044 * S, guideRollerW * 0.46],
    [0, guideRollerW * 0.5]
  ], lodSeg(12, 8));
  const rollerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.085 * S, 0.082 * S, 0.006 * S, 1, 2.8));
  const axleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, rollerW + 0.08 * S, 8);

  const rollerStartZ = -L.halfL + L.bowDeckD + 0.28 * S;
  const rollerEndZ = L.halfL - 0.30 * S;
  const rollerSpan = Math.max(0.4, rollerEndZ - rollerStartZ);

  for (let i = 0; i < L.rollerCount; i++) {
    const t = L.rollerCount > 1 ? i / (L.rollerCount - 1) : 0.5;
    const rz = rollerStartZ + t * rollerSpan;
    const rollerY = L.keelH + 0.048 * S;

    const kRoller = makeMesh(`dock_keel_roller_${i + 1}`, keelRollerGeo, matRoller);
    kRoller.rotation.z = Math.PI * 0.5;
    kRoller.position.set(0, rollerY, rz);
    animGroup.add(kRoller);

    const kAxle = makeMesh(`dock_keel_axle_${i + 1}`, axleGeo, matMetal);
    kAxle.rotation.z = Math.PI * 0.5;
    kAxle.position.set(0, rollerY, rz);
    animGroup.add(kAxle);

    for (const sx of [-1, 1]) {
      const br = makeMesh(`dock_roller_bracket_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rollerBracketGeo, matDarkMetal);
      br.position.set(sx * (rollerW * 0.5 + 0.018 * S), L.keelH + 0.025 * S, rz);
      animGroup.add(br);

      const gRoller = makeMesh(`dock_guide_roller_${i + 1}_${sx > 0 ? 'l' : 'r'}`, guideRollerGeo, matRoller);
      gRoller.position.set(sx * (L.channelW * 0.5 - 0.14 * S), L.keelH + 0.115 * S, rz);
      gRoller.rotation.z = Math.PI * 0.5 + sx * 0.44;
      animGroup.add(gRoller);
    }
  }
  keelRollerGeo.dispose();
  guideRollerGeo.dispose();
  rollerBracketGeo.dispose();
  axleGeo.dispose();

  // 3. Articulated Stern Drive-On Entry Flap (ramp_pivot at +Z entry throat)
  const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', animGroup, [0, L.keelH * 0.72, L.rampHingeZ], {
    role: 'entry_ramp_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 28] }
  }));
  const rampOffset = makeOffsetGroup(rampPivot, 'ramp_rest_offset', { rot: [0.16, 0, 0] });

  const rampSlabGeo = makeRoundedBox(L.channelW - 0.06 * S, 0.082 * S, L.rampLen, 0.022 * S, 2, 2.4, 0.94);
  const rampSlab = markNamedPart(makeMesh('dock_entry_ramp', rampSlabGeo, matHull));
  rampSlab.position.set(0, 0, L.rampLen * 0.5);
  rampOffset.add(rampSlab);
  rampSlabGeo.dispose();

  const entryRollerW = L.channelW - 0.24 * S;
  const entryRollerGeo = makeLatheProfile([
    [0, -entryRollerW * 0.5],
    [0.052 * S, -entryRollerW * 0.48],
    [0.044 * S, 0],
    [0.052 * S, entryRollerW * 0.48],
    [0, entryRollerW * 0.5]
  ], lodSeg(14, 10));
  const entryRoller = makeMesh('dock_entry_roller', entryRollerGeo, matRoller);
  entryRoller.rotation.z = Math.PI * 0.5;
  entryRoller.position.set(0, 0.042 * S, L.rampLen * 0.58);
  rampOffset.add(entryRoller);
  entryRollerGeo.dispose();

  const rampHingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.055 * S, 0.09 * S, 0.01 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`dock_ramp_hinge_${sx > 0 ? 'l' : 'r'}`, rampHingeKnuckleGeo, matMetal);
    kn.position.set(sx * (L.channelW * 0.34), 0.01 * S, 0);
    rampOffset.add(kn);
  }
  rampHingeKnuckleGeo.dispose();

  // 4. Optional Heavy-Duty Side Rub-Rails & Entry Corner Bumpers (hasSideBumpers structure knob)
  if (L.hasSideBumpers) {
    const railGeo = makeRoundedBox(0.072 * S, 0.115 * S, L.dockL - 0.18 * S, 0.028 * S, 2, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.128 * S, 0.044 * S, 0.008 * S, 1, 2.8));
    const rCornerBumper = 0.088 * S;
    const cornerBumperGeo = makeLatheProfile([
      [0, 0],
      [rCornerBumper * 0.85, 0.01 * S],
      [rCornerBumper, 0.05 * S],
      [rCornerBumper, L.sideH - 0.04 * S],
      [rCornerBumper * 0.78, L.sideH + 0.02 * S],
      [0, L.sideH + 0.03 * S]
    ], lodSeg(14, 10));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const rail = makeMesh(`dock_side_bumper_${tag}`, railGeo, matBumper);
      rail.position.set(sx * (L.halfW + 0.016 * S), L.sideH * 0.56, 0);
      animGroup.add(rail);

      for (const [si, sz] of [[1, -L.halfL + 0.45 * S], [2, 0], [3, L.halfL - 0.45 * S]]) {
        const st = makeMesh(`dock_bumper_strap_${tag}_${si}`, strapGeo, matMetal);
        st.position.set(sx * (L.halfW + 0.014 * S), L.sideH * 0.56, sz);
        animGroup.add(st);
      }

      const cBump = makeMesh(`dock_corner_bumper_${tag}`, cornerBumperGeo, matBumper);
      cBump.position.set(sx * (L.halfW - 0.04 * S), 0.01 * S, L.halfL - 0.03 * S);
      animGroup.add(cBump);
    }
    railGeo.dispose();
    strapGeo.dispose();
    cornerBumperGeo.dispose();
  }

  // 5. Bow-Stop Winch Pedestal (Center Bow Deck, -Z)
  const winchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.038 * S, 0.30 * S, 0.008 * S, 1, 2.8));
  const winchBase = markNamedPart(makeMesh('dock_winch_base', winchBaseGeo, matDarkMetal));
  winchBase.position.set(0, L.dockH + 0.015 * S, L.winchZ);
  animGroup.add(winchBase);
  winchBaseGeo.dispose();

  const postTopY = L.dockH + 0.44 * S;
  const postTopZ = L.winchZ + 0.14 * S;
  makeStrutBetween('dock_winch_post_main', [0, L.dockH + 0.02 * S, L.winchZ - 0.04 * S], [0, postTopY, postTopZ], 0.044 * S, matMetal, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('dock_winch_brace_l', [0.09 * S, L.dockH + 0.02 * S, L.winchZ - 0.10 * S], [0.02 * S, postTopY - 0.10 * S, postTopZ - 0.04 * S], 0.020 * S, matDarkMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('dock_winch_brace_r', [-0.09 * S, L.dockH + 0.02 * S, L.winchZ - 0.10 * S], [-0.02 * S, postTopY - 0.10 * S, postTopZ - 0.04 * S], 0.020 * S, matDarkMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

  // V-shaped rubber bow-stop bumper block
  const bowStopGeo = makeBeveledExtrude([
    [-0.12 * S, -0.05 * S], [0.12 * S, -0.05 * S],
    [0.14 * S, 0.06 * S], [0.05 * S, 0.06 * S],
    [0, 0.015 * S], [-0.05 * S, 0.06 * S], [-0.14 * S, 0.06 * S]
  ], 0.095 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 });
  const bowStop = markNamedPart(makeMesh('dock_bow_stop_bumper', bowStopGeo, matBumper));
  bowStop.position.set(0, postTopY - 0.01 * S, postTopZ + 0.055 * S);
  animGroup.add(bowStop);
  bowStopGeo.dispose();

  // Winch drum, ratchet gear, nylon strap & hand crank
  const rWinch = 0.054 * S;
  const winchDrumGeo = makeLatheProfile([
    [0, -0.055 * S], [rWinch * 1.18, -0.055 * S], [rWinch * 1.18, -0.042 * S],
    [rWinch, -0.040 * S], [rWinch, 0.040 * S],
    [rWinch * 1.18, 0.042 * S], [rWinch * 1.18, 0.055 * S], [0, 0.055 * S]
  ], lodSeg(14, 10));
  const winchDrum = markNamedPart(makeMesh('dock_winch_drum', winchDrumGeo, matStrap));
  winchDrum.rotation.z = Math.PI * 0.5;
  winchDrum.position.set(0, postTopY - 0.14 * S, postTopZ - 0.04 * S);
  animGroup.add(winchDrum);
  winchDrumGeo.dispose();

  const gearPts = makeCogPoints(12, 0.068 * S, 0.052 * S, 0.45);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const winchGear = makeMesh('dock_winch_ratchet', gearGeo, matMetal);
  winchGear.position.set(0.064 * S, postTopY - 0.14 * S, postTopZ - 0.04 * S);
  animGroup.add(winchGear);
  gearGeo.dispose();

  makeStrutBetween('dock_winch_crank_arm', [0.072 * S, postTopY - 0.14 * S, postTopZ - 0.04 * S], [0.095 * S, postTopY - 0.04 * S, postTopZ - 0.12 * S], 0.011 * S, matMetal, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
  const crankHandleGeo = makeRoundedBox(0.085 * S, 0.026 * S, 0.026 * S, 0.010 * S, 1, 2.6);
  const crankHandle = makeMesh('dock_winch_crank_grip', crankHandleGeo, matBumper);
  crankHandle.position.set(0.13 * S, postTopY - 0.04 * S, postTopZ - 0.12 * S);
  animGroup.add(crankHandle);
  crankHandleGeo.dispose();

  // 6. Hinged Dockside Gear Locker (Asymmetric Left Bow Deck, lid_pivot at upper-rear rim)
  const lockerBaseGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.036 * S, L.lockerH * 0.72, 0.012 * S, { upAxis: '+y' });
  const lockerBase = markNamedPart(makeMesh('dock_locker_base', lockerBaseGeo, matLocker));
  lockerBase.position.set(L.lockerX, L.dockH + L.lockerH * 0.5, L.lockerZ);
  animGroup.add(lockerBase);
  lockerBaseGeo.dispose();

  // Interior coiled mooring rope & safety dry-bag inside hollow locker cavity
  const ropeCoilGeo = new THREE.TorusGeometry(0.10 * S, 0.024 * S, 8, 16);
  const ropeCoil = makeMesh('dock_locker_rope_coil', ropeCoilGeo, matStrap);
  ropeCoil.rotation.x = Math.PI * 0.5;
  ropeCoil.position.set(L.lockerX - 0.08 * S, L.dockH + L.lockerH * 0.42, L.lockerZ);
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  const dryBagGeo = makeRoundedBox(0.18 * S, 0.11 * S, 0.24 * S, 0.036 * S, 2, 2.3);
  const dryBag = makeMesh('dock_locker_dry_bag', dryBagGeo, matRoller);
  dryBag.position.set(L.lockerX + 0.11 * S, L.dockH + L.lockerH * 0.48, L.lockerZ + 0.02 * S);
  dryBag.rotation.y = 0.22;
  animGroup.add(dryBag);
  dryBagGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lockerX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lockerW, L.lockerW * 1.01, L.lidH, L.lockerD, L.lockerD * 1.01, L.lidArchH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('dock_locker_lid', lidGeo, matLocker));
  lidMesh.position.set(0, L.lidH * 0.5, L.lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`dock_locker_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matDarkMetal);
    latch.position.set(sx * (L.lockerW * 0.28), -0.006 * S, L.lockerD + 0.012 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.08 * S, 0, 0], [-0.08 * S, 0, 0.036 * S], [0.08 * S, 0, 0.036 * S], [0.08 * S, 0, 0]
  ], 0.011 * S, 10, 8);
  const lidHandle = makeMesh('dock_locker_handle', lidHandleGeo, matRoller);
  lidHandle.position.set(0, L.lidH * 0.45, L.lockerD + 0.004 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 7. Solar Navigation Beacon Bollard (Asymmetric Right Bow Deck, -X, -Z)
  const rBeacon = 0.072 * S;
  const bollardH = 0.52 * S;
  const bollardPostGeo = makeLatheProfile([
    [0, 0],
    [rBeacon * 1.45, 0],
    [rBeacon * 1.45, 0.035 * S],
    [rBeacon * 1.05, 0.06 * S],
    [rBeacon * 0.92, bollardH - 0.14 * S],
    [rBeacon * 1.15, bollardH - 0.12 * S],
    [rBeacon * 1.15, bollardH - 0.09 * S],
    [0, bollardH - 0.09 * S]
  ], lodSeg(14, 10));
  const bollardPost = markNamedPart(makeMesh('dock_beacon_bollard', bollardPostGeo, matDarkMetal));
  bollardPost.position.set(L.beaconX, L.dockH - 0.005 * S, L.beaconZ);
  animGroup.add(bollardPost);
  bollardPostGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [rBeacon * 0.62, 0], [rBeacon * 0.62, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const beaconCore = makeMesh('dock_beacon_led_core', beaconCoreGeo, matBeacon, false);
  beaconCore.position.set(L.beaconX, L.dockH + bollardH - 0.10 * S, L.beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0], [rBeacon * 1.04, 0], [rBeacon * 1.04, 0.11 * S], [rBeacon * 0.95, 0.125 * S], [0, 0.125 * S]
  ], lodSeg(14, 10));
  const beaconLens = makeMesh('dock_beacon_lens', beaconLensGeo, matGlass, false);
  beaconLens.position.set(L.beaconX, L.dockH + bollardH - 0.105 * S, L.beaconZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const solarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.18 * S, 0.012 * S, 1, 2.8));
  const solarCap = makeMesh('dock_beacon_solar_cap', solarCapGeo, matDarkMetal);
  solarCap.position.set(L.beaconX, L.dockH + bollardH + 0.032 * S, L.beaconZ);
  animGroup.add(solarCap);
  solarCapGeo.dispose();

  const solarCellGeo = makeRoundedBox(0.13 * S, 0.008 * S, 0.13 * S, 0.003 * S, 1, 2.8);
  const solarCell = makeMesh('dock_beacon_solar_cell', solarCellGeo, matSolar);
  solarCell.position.set(L.beaconX, L.dockH + bollardH + 0.052 * S, L.beaconZ);
  animGroup.add(solarCell);
  solarCellGeo.dispose();

  // 8. 4 Horn-Style Marine Mooring Cleats, 4 Corner Deck Marker LEDs & Rear Piling Guide Rings
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.095 * S, 0.028 * S], [0.095 * S, 0.028 * S],
    [0.085 * S, 0.044 * S], [-0.085 * S, 0.044 * S]
  ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const cleatFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const ledMarkerGeo = makeRoundedBox(0.055 * S, 0.014 * S, 0.055 * S, 0.005 * S, 1, 2.6);

  const cleatCoords = [
    [1, L.halfW - 0.11 * S, -L.halfL + L.bowDeckD + 0.35 * S],
    [2, -L.halfW + 0.11 * S, -L.halfL + L.bowDeckD + 0.35 * S],
    [3, L.halfW - 0.11 * S, L.halfL - 0.36 * S],
    [4, -L.halfW + 0.11 * S, L.halfL - 0.36 * S]
  ];
  for (const [ci, cx, cz] of cleatCoords) {
    const cFoot = makeMesh(`dock_cleat_base_${ci}`, cleatFootGeo, matMetal);
    cFoot.position.set(cx, L.sideH + 0.014 * S, cz);
    animGroup.add(cFoot);

    const cHorn = makeMesh(`dock_cleat_horn_${ci}`, cleatGeo, matMetal);
    cHorn.position.set(cx, L.sideH + 0.016 * S, cz);
    animGroup.add(cHorn);

    const led = makeMesh(`dock_corner_led_${ci}`, ledMarkerGeo, matBeacon, false);
    led.position.set(cx * 0.84, L.sideH + 0.012 * S, cz + (cz > 0 ? 0.22 * S : -0.22 * S));
    animGroup.add(led);
  }
  cleatGeo.dispose();
  cleatFootGeo.dispose();
  ledMarkerGeo.dispose();

  // Rear transom piling guide rings (back_34 silhouette polish)
  const rPiling = 0.125 * S;
  const pilingRingGeo = new THREE.TorusGeometry(rPiling, 0.022 * S, 8, 16);
  const pilingPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.halfW - 0.24 * S);
    const pPlate = makeMesh(`dock_piling_plate_${tag}`, pilingPlateGeo, matMetal);
    pPlate.position.set(px, L.dockH * 0.54, -L.halfL - 0.012 * S);
    animGroup.add(pPlate);

    const pRing = makeMesh(`dock_piling_ring_${tag}`, pilingRingGeo, matDarkMetal);
    pRing.rotation.x = Math.PI * 0.5;
    pRing.position.set(px, L.dockH * 0.54, -L.halfL - rPiling - 0.01 * S);
    animGroup.add(pRing);
  }
  pilingRingGeo.dispose();
  pilingPlateGeo.dispose();

  // 9. Crisp Marine Spec Decals (Locker Front & Rear Transom)
  const matLockerDecal = makeCanvasDecal('mat_dock_locker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F3A56';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PWC PORT', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MAX 750 KG', w * 0.5, h * 0.70, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('dock_locker_front_decal', lockerBase, matLockerDecal, [0.34 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('dock_transom_spec_decal', bowDeck, matLockerDecal, [0.46 * S, 0.20 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Colliders
  addSocket('interior_socket', animGroup, [L.lockerX, L.dockH + L.lockerH * 0.55, L.lockerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.keelH + 0.12 * S, L.sideCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addCollider({
    name: 'col_dock_hull',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.dockH * 0.5, 0],
    halfExtents: [L.halfW + (L.hasSideBumpers ? 0.05 * S : 0), L.dockH * 0.5, L.halfL + L.rampLen * 0.5],
    layer: 'prop'
  });
  addAutoCollider([lockerBase, bollardPost, winchBase], {
    name: 'col_dock_bow_superstructure',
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