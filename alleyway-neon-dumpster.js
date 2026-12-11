// Asset: alleyway_neon_dumpster | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow industrial steel bin + 4 swivel casters + forklift pockets + hinged hollow lid + neon alley rails & interior trash load.

export const meta = {
  id: 'alleyway_neon_dumpster',
  name: 'Alleyway Neon Dumpster',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'cover_prop', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'alleyway', 'dumpster', 'neon', 'urban', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow dumpster bin for trash bags, loot stashes, or glowing e-waste',
    top_stack: 'Top surface of closed lid for stacking cardboard boxes, crates, or alley props',
    slot_1: 'Right-side utility rail mount for alley beacons, cable coils, or hazard tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alley_emerald',
      options: ['alley_emerald', 'hazard_rust', 'synth_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasTrashLoad: {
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
      label: 'Alley Emerald Dumpster',
      values: { colorway: 'alley_emerald', accentColor: '', binWidth: 1.56, hasTrashLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bin',
      values: { colorway: 'synth_slate', accentColor: '', binWidth: 1.20, hasTrashLoad: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Overloaded Heavy Hopper',
      values: { colorway: 'hazard_rust', accentColor: '', binWidth: 1.95, hasTrashLoad: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Neon Alley',
      values: { colorway: 'synth_slate', accentColor: '#00E5FF', binWidth: 1.60, hasTrashLoad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Service Bin',
      values: { colorway: 'hazard_rust', accentColor: '#FF9E2C', binWidth: 1.75, hasTrashLoad: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alley_trash_bag_pile',
    'cyber_neon_wall_sign',
    'industrial_hazard_barrel',
    'alleyway_steam_vent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alley_emerald', 'hazard_rust', 'synth_slate'], 'alley_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 1.20, 1.95, 1.56);
  const hasTrashLoad = options.hasTrashLoad !== undefined ? Boolean(options.hasTrashLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasTrashLoad, openAmount, nightMode, scale: scaleVal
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
    alley_emerald: {
      body: '#2B5E4E', trim: '#2A303A', lid: '#252B34', steel: '#95A2B2',
      bag: '#1F242D', box: '#9C754C', neon: '#00E5FF', neonAlt: '#FF3B6B'
    },
    hazard_rust: {
      body: '#8F4C30', trim: '#2E333C', lid: '#272C35', steel: '#9BA5B1',
      bag: '#232830', box: '#A57E53', neon: '#FF9E2C', neonAlt: '#00E5FF'
    },
    synth_slate: {
      body: '#3C465C', trim: '#222733', lid: '#272B37', steel: '#A8B5C5',
      bag: '#1C212A', box: '#8F6D48', neon: '#FF3B6B', neonAlt: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alley_emerald;
  const neonHex = resolveHex(accentColor, pal.neon);
  const neonAltHex = pal.neonAlt;

  const S = scaleVal;
  const rWheel = 0.082 * S;
  const casterH = rWheel * 2 + 0.036 * S;
  const skidH = 0.044 * S;
  const binBaseY = casterH + skidH * 0.5;
  const binW = binWidth * S;
  const binH = 0.88 * S;
  const binD = 0.96 * S;
  const wallBorder = 0.068 * S;
  const lidH = 0.092 * S;
  const lidArchH = 0.058 * S;
  const lidHingeY = binBaseY + binH + 0.012 * S;
  const lidHingeZ = -binD * 0.5;
  const rTube = 0.016 * S;
  const rCell = 0.056 * S;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rWheel, casterH, skidH, binBaseY, binW, binH, binD,
    wallBorder, lidH, lidArchH, lidHingeY, lidHingeZ, rTube, rCell, smoothVal
  });

  const matBody = makeMat('mat_dumpster_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.24,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dumpster_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
  });
  const matLid = makeMat('mat_dumpster_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_dumpster_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dumpster_rubber', 'secondary_trim', {
    color: '#1E2229', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBag = makeMat('mat_trash_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.36, metalness: 0.06
  });
  const matCardboard = makeMat('mat_trash_cardboard', 'wood_natural', {
    color: pal.box, roughness: 0.88, metalness: 0.02
  });
  const matNeon = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonHex, roughness: 0.12, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonAlt = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonAltHex, roughness: 0.14, metalness: 0.12,
    emissive: neonAltHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: neonAltHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonAltHex, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alley_emerald;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_dumpster_body) matByName.mat_dumpster_body.color.set(p.body);
    if (matByName.mat_dumpster_trim) matByName.mat_dumpster_trim.color.set(p.trim);
    if (matByName.mat_dumpster_lid) matByName.mat_dumpster_lid.color.set(p.lid);
    if (matByName.mat_dumpster_steel) matByName.mat_dumpster_steel.color.set(p.steel);
    if (matByName.mat_trash_bag) matByName.mat_trash_bag.color.set(p.bag);
    if (matByName.mat_trash_cardboard) matByName.mat_trash_cardboard.color.set(p.box);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nHex);
      setDayEmissive(matByName.mat_neon_primary, nHex, 0.28);
      setNightEmissive(matByName.mat_neon_primary, nHex, 1.55);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonAlt);
      setDayEmissive(matByName.mat_neon_secondary, p.neonAlt, 0.22);
      setNightEmissive(matByName.mat_neon_secondary, p.neonAlt, 1.40);
    }
  });

  // --- 1. Swivel Caster Wheels & Under-Chassis Skids ---
  const wheelProfile = [
    [0, -0.032 * S], [L.rWheel * 0.88, -0.032 * S], [L.rWheel, -0.020 * S],
    [L.rWheel, 0.020 * S], [L.rWheel * 0.88, 0.032 * S], [0, 0.032 * S]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 16);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, 0.072 * S, 10);
  hubGeo.rotateZ(Math.PI * 0.5);
  const casterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, 2.8));
  const forkCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.068 * S, 0.006 * S, 1, 2.8));

  const casterOffX = L.binW * 0.5 - 0.16 * S;
  const casterOffZ = L.binD * 0.5 - 0.16 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterOffX;
      const cz = sz * casterOffZ;

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      const plate = makeMesh(`caster_plate_${tag}`, casterPlateGeo, matSteel);
      plate.position.set(cx, L.casterH - 0.010 * S, cz);
      animGroup.add(plate);

      for (const fx of [-1, 1]) {
        const cheek = makeMesh(`caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`, forkCheekGeo, matSteel);
        cheek.position.set(cx + fx * 0.042 * S, L.rWheel + 0.048 * S, cz);
        animGroup.add(cheek);
      }
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); casterPlateGeo.dispose(); forkCheekGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.skidH + 0.016 * S, L.binD - 0.06 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`chassis_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
    skid.position.set(sx * casterOffX, L.casterH + L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // --- 2. Primary Hollow Dumpster Hopper & Structural Ribs ---
  const binGeo = makeRecessedPanel(
    L.binW, L.binH, L.binD, L.wallBorder, L.binH * 0.80, 0.018 * S, { upAxis: '+y' }
  );
  const binMesh = markNamedPart(makeMesh('dumpster_bin', binGeo, matBody));
  binMesh.position.set(0, L.binBaseY + L.binH * 0.5, 0);
  animGroup.add(binMesh);
  binGeo.dispose();

  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.044 * S, 0.046 * S, 0.064 * S, 0.012 * S, 2, L.smoothVal));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.046 * S, L.binD - 0.08 * S, 0.012 * S, 2, L.smoothVal));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`bin_top_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matTrim);
    rimFB.position.set(0, L.binBaseY + L.binH - 0.012 * S, sz * (L.binD * 0.5 - 0.010 * S));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`bin_top_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matTrim);
    rimLR.position.set(sx * (L.binW * 0.5 - 0.010 * S), L.binBaseY + L.binH - 0.012 * S, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose(); rimLRGeo.dispose();

  // Front & Back Vertical Stiffener Ribs + Corner Guard Posts
  const ribFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.binH * 0.78, 0.030 * S, 0.008 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    for (const [ri, rx] of [-L.binW * 0.34, 0, L.binW * 0.34].entries()) {
      const rib = makeMesh(`bin_rib_${sz > 0 ? 'f' : 'b'}_${ri + 1}`, ribFBGeo, matBody);
      rib.position.set(rx, L.binBaseY + L.binH * 0.48, sz * (L.binD * 0.5 + 0.008 * S));
      animGroup.add(rib);
    }
  }
  ribFBGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.binH + 0.014 * S, 0.062 * S, 0.012 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`bin_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      post.position.set(sx * (L.binW * 0.5 - 0.012 * S), L.binBaseY + L.binH * 0.5, sz * (L.binD * 0.5 - 0.012 * S));
      animGroup.add(post);

      for (const [rvIdx, rFrac] of [0.18, 0.82].entries()) {
        const rivet = makeMesh(`bin_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rvIdx + 1}`, rivetGeo, matSteel);
        rivet.position.set(
          sx * (L.binW * 0.5 - 0.012 * S),
          L.binBaseY + L.binH * rFrac,
          sz * (L.binD * 0.5 + 0.020 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  // Side Forklift Pockets (Left & Right) + Rear Wall Bumpers + Rear Hinge Spine
  const pocketW = 0.082 * S;
  const pocketH = 0.14 * S;
  const pocketL = L.binD * 0.62;
  for (const sx of [-1, 1]) {
    const pocketGeo = makeRecessedPanel(
      pocketW, pocketH, pocketL, 0.024 * S, pocketW * 0.72, 0.008 * S,
      { upAxis: sx > 0 ? '+x' : '-x' }
    );
    const pocket = markNamedPart(makeMesh(`forklift_pocket_${sx > 0 ? 'l' : 'r'}`, pocketGeo, matSteel));
    pocket.position.set(sx * (L.binW * 0.5 + pocketW * 0.36), L.binBaseY + L.binH * 0.34, 0);
    animGroup.add(pocket);
    pocketGeo.dispose();
  }

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.044 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`rear_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.binW * 0.34), L.binBaseY + L.binH * 0.24, -L.binD * 0.5 - 0.018 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const hingeBarGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, L.binW * 0.92, 10);
  hingeBarGeo.rotateZ(Math.PI * 0.5);
  const hingeBar = markNamedPart(makeMesh('rear_hinge_bar', hingeBarGeo, matSteel));
  hingeBar.position.set(0, L.lidHingeY, L.lidHingeZ - 0.012 * S);
  animGroup.add(hingeBar);
  hingeBarGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  for (const [ki, kx] of [-L.binW * 0.36, 0, L.binW * 0.36].entries()) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${ki + 1}`, knuckleGeo, matTrim);
    knuckle.position.set(kx, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.016 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // --- 3. Front Latch Plate, Neon Tube Bar & Asymmetric Side Alley Tag ---
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.06 * S], [0.085 * S, 0.06 * S], [0.070 * S, -0.07 * S], [0, -0.095 * S], [-0.070 * S, -0.07 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('front_latch_plate', latchPlateGeo, matSteel));
  latchPlate.position.set(0, L.binBaseY + L.binH * 0.72, L.binD * 0.5 + 0.014 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.4);
  const statusLed = makeMesh('front_status_led', statusLedGeo, matNeonAlt, false);
  statusLed.position.set(0, L.binBaseY + L.binH * 0.73, L.binD * 0.5 + 0.028 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Front Horizontal Neon Light Bar + Protective Steel Brackets
  const neonSpanHalf = L.binW * 0.34;
  const neonY = L.binBaseY + L.binH * 0.87;
  const neonZ = L.binD * 0.5 + 0.042 * S;
  const neonTubeGeo = makeTaperedTube(
    [[-neonSpanHalf, neonY, neonZ], [0, neonY, neonZ], [neonSpanHalf, neonY, neonZ]],
    L.rTube, 12, 10, { capEnds: true }
  );
  const frontNeonBar = markNamedPart(makeMesh('front_neon_tube', neonTubeGeo, matNeon, false));
  animGroup.add(frontNeonBar);
  neonTubeGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.058 * S, 0.066 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`neon_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matTrim);
    cap.position.set(sx * (neonSpanHalf + 0.018 * S), neonY, L.binD * 0.5 + 0.026 * S);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Asymmetric Conduit Cable + Vertical Neon Accent Strip on Left Wall (+X, below lid sweep)
  const conduitGeo = makeTaperedTube([
    [L.binW * 0.5 + 0.014 * S, L.binBaseY + L.binH * 0.82, L.binD * 0.38],
    [L.binW * 0.5 + 0.032 * S, L.binBaseY + L.binH * 0.74, L.binD * 0.24],
    [L.binW * 0.5 + 0.032 * S, L.binBaseY + L.binH * 0.62, L.binD * 0.05],
    [L.binW * 0.5 + 0.014 * S, L.binBaseY + L.binH * 0.58, -L.binD * 0.14]
  ], 0.011 * S, 12, 8, { capEnds: true });
  const sideConduit = makeMesh('side_power_conduit', conduitGeo, matTrim);
  animGroup.add(sideConduit);
  conduitGeo.dispose();

  const sideTagHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.32 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  const sideTagHousing = markNamedPart(makeMesh('side_neon_housing', sideTagHousingGeo, matTrim));
  sideTagHousing.position.set(L.binW * 0.5 + 0.018 * S, L.binBaseY + L.binH * 0.66, -L.binD * 0.22);
  animGroup.add(sideTagHousing);
  sideTagHousingGeo.dispose();

  const sideNeonStripGeo = makeRoundedBox(0.018 * S, 0.26 * S, 0.032 * S, 0.006 * S, 1, 2.4);
  const sideNeonStrip = makeMesh('side_neon_strip', sideNeonStripGeo, matNeonAlt, false);
  sideNeonStrip.position.set(L.binW * 0.5 + 0.038 * S, L.binBaseY + L.binH * 0.66, -L.binD * 0.22);
  animGroup.add(sideNeonStrip);
  sideNeonStripGeo.dispose();

  // --- 4. Hazard Stencil & Alley Sticker Decals ---
  const matHazardDecal = makeCanvasDecal('mat_dumpster_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - 18, 22);
      ctx2d.lineTo(x - 18, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 26, w - 12, h - 32);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR-09', w * 0.5, h * 0.54, w - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CYBER WASTE UNIT', w * 0.5, h * 0.79, w - 28);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('dumpster_front_stencil', binMesh, matHazardDecal, [L.binW * 0.26, 0.20 * S], {
    face: '+z',
    offsetUV: [L.binW * 0.17, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matStickerDecal = makeCanvasDecal('mat_alley_sticker_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(8, 12, w - 16, h - 24);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 16, w - 24, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON', w * 0.5, h * 0.42, w - 34);
    ctx2d.fillText('ALLEY', w * 0.5, h * 0.68, w - 34);
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('dumpster_side_sticker', binMesh, matStickerDecal, [0.22 * S, 0.22 * S], {
    face: '-x',
    offsetUV: [0.14 * S, 0.12 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 5. Interior Trash Load (Conditional Structure Knob) ---
  if (hasTrashLoad) {
    const innerFloorY = L.binBaseY + L.binH * 0.22;
    const bagSpecs = [
      { id: 1, x: -L.binW * 0.22, z: 0.06 * S, r: 0.21 * S, sy: 0.92, seed: 11 },
      { id: 2, x: 0.06 * S, z: -0.10 * S, r: 0.23 * S, sy: 0.98, seed: 23 },
      { id: 3, x: L.binW * 0.24, z: 0.10 * S, r: 0.19 * S, sy: 0.88, seed: 37 }
    ];
    const knotProfile = [
      [0, 0], [0.036 * S, 0.006 * S], [0.022 * S, 0.032 * S],
      [0.052 * S, 0.068 * S], [0.030 * S, 0.088 * S], [0, 0.088 * S]
    ];
    const knotGeo = makeLatheProfile(knotProfile, 10);

    for (const b of bagSpecs) {
      const bagGeo = makeSmoothBlob(b.r, {
        wSeg: 12, hSeg: 9, amp: 0.12, freq: 2.8, scaleX: 1.05, scaleY: b.sy, scaleZ: 0.96, seed: b.seed
      });
      const bag = markNamedPart(makeMesh(`trash_bag_${b.id}`, bagGeo, matBag));
      bag.position.set(b.x, innerFloorY + b.r * b.sy * 0.95, b.z);
      bag.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
      animGroup.add(bag);
      bagGeo.dispose();

      const knot = makeMesh(`trash_bag_knot_${b.id}`, knotGeo, matBag);
      knot.position.set(b.x, innerFloorY + b.r * b.sy * 1.78, b.z);
      knot.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, (rand() - 0.5) * 0.22);
      animGroup.add(knot);
    }
    knotGeo.dispose();

    // Tilted Cardboard Box inside Rear-Left Corner
    const boxW = 0.28 * S;
    const boxH = 0.24 * S;
    const boxD = 0.24 * S;
    const boxGeo = makeRoundedBox(boxW, boxH, boxD, 0.010 * S, 1, 2.4);
    const cardBox = markNamedPart(makeMesh('trash_cardboard_box', boxGeo, matCardboard));
    cardBox.position.set(-L.binW * 0.24, innerFloorY + boxH * 0.72, -L.binD * 0.18);
    cardBox.rotation.set(0.14, 0.32, -0.18);
    animGroup.add(cardBox);
    boxGeo.dispose();

    // Discarded Glowing Cyber Power-Cell nestled among Trash
    const cellProfile = [
      [0, 0], [L.rCell, 0], [L.rCell, 0.20 * S],
      [L.rCell * 0.76, 0.22 * S], [0, 0.22 * S]
    ];
    const cellGeo = makeLatheProfile(cellProfile, 12);
    const cellBody = markNamedPart(makeMesh('trash_power_cell', cellGeo, matSteel));
    cellBody.position.set(L.binW * 0.10, innerFloorY + 0.36 * S, 0.16 * S);
    cellBody.rotation.set(0.55, 0.25, -0.45);
    animGroup.add(cellBody);
    cellGeo.dispose();

    const cellCoreGeo = new THREE.CylinderGeometry(L.rCell * 1.04, L.rCell * 1.04, 0.068 * S, 12);
    const cellCore = makeMesh('trash_power_cell_core', cellCoreGeo, matNeon, false);
    cellCore.position.set(0, 0.11 * S, 0);
    cellBody.add(cellCore);
    cellCoreGeo.dispose();
  }

  // --- 6. Articulated Hollow Hinged Lid (Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.binW + 0.048 * S, L.binW + 0.024 * S, L.lidH,
    L.binD + 0.048 * S, L.binD + 0.024 * S, L.lidArchH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('dumpster_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-Down Molded Reinforcing Lid Ribs & Twin Front Grab Handles
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.028 * S, L.binD * 0.78, 0.008 * S, 1, 2.5));
  for (const [lri, lrx] of [-L.binW * 0.34, -L.binW * 0.12, L.binW * 0.12, L.binW * 0.34].entries()) {
    const lRib = makeMesh(`lid_top_rib_${lri + 1}`, lidRibGeo, matTrim);
    lRib.position.set(lrx, L.lidH + L.lidArchH * 0.86, L.binD * 0.5);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const handlePts = [
    [-0.085 * S, 0, 0], [-0.085 * S, 0, 0.052 * S],
    [0.085 * S, 0, 0.052 * S], [0.085 * S, 0, 0]
  ];
  const lidHandleGeo = makeTaperedTube(handlePts, 0.013 * S, 12, 8, { capEnds: true });
  for (const sx of [-1, 1]) {
    const handle = makeMesh(`lid_handle_${sx > 0 ? 'l' : 'r'}`, lidHandleGeo, matSteel);
    handle.position.set(sx * (L.binW * 0.28), L.lidH * 0.42, L.binD + 0.012 * S);
    lidOffset.add(handle);
  }
  lidHandleGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const lidHasp = makeMesh('lid_front_hasp', lidHaspGeo, matSteel);
  lidHasp.position.set(0, -0.014 * S, L.binD + 0.028 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // --- 7. Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.binBaseY + L.binH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.014 * S, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.binW * 0.5 + 0.035 * S, L.binBaseY + L.binH * 0.62, 0.16 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dumpster_body',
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