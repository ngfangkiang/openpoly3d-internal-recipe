// Asset: steel_i_beam_stack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tiered wide-flange steel I-beam bundle on timber dunnage skids with tensioned steel straps, bolted web stiffeners, stenciled ASTM spec plate, crane shackles, and corner hazard beacon.

export const meta = {
  id: 'steel_i_beam_stack',
  name: 'Steel I-Beam Stack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'crane_liftable', 'customizable_colorway'],
  sceneTags: ['construction', 'industrial', 'steel', 'beam', 'stack', 'resource', 'material', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the steel I-beam stack for stacking additional bundles, tools, or site crates',
    slot_1: 'Left crane lifting shackle rigging anchor point',
    slot_2: 'Right crane lifting shackle rigging anchor point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxide_primer',
      options: ['oxide_primer', 'galvanized_steel', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.60,
      max: 3.20,
      step: 0.20
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRiggingGear: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Red Oxide Primer Bundle',
      values: { colorway: 'oxide_primer', accentColor: '', beamLength: 2.40, tierCount: 3, hasRiggingGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galvanized Pair',
      values: { colorway: 'galvanized_steel', accentColor: '', beamLength: 1.60, tierCount: 2, hasRiggingGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hazard Steel Stack',
      values: { colorway: 'hazard_yellow', accentColor: '', beamLength: 3.20, tierCount: 4, hasRiggingGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Site Hazard Stack',
      values: { colorway: 'oxide_primer', accentColor: '#FF9E2C', beamLength: 2.60, tierCount: 3, hasRiggingGear: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Raw Mill Stack',
      values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', beamLength: 2.80, tierCount: 4, hasRiggingGear: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_timber_stack',
    'concrete_pipe_pallet',
    'steel_rebar_bundle',
    'construction_hazard_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxide_primer', 'galvanized_steel', 'hazard_yellow'], 'oxide_primer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 1.60, 3.20, 2.40);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasRiggingGear = options.hasRiggingGear !== undefined ? Boolean(options.hasRiggingGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, tierCount, hasRiggingGear, nightMode, scale: scaleVal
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
    oxide_primer:     { steel: '#A84A3A', wood: '#9C6B3F', iron: '#383F48', brass: '#D4A24C', stripe: '#F2B830', beacon: '#FF9E2C' },
    galvanized_steel: { steel: '#8B97A6', wood: '#8A5E37', iron: '#2F3640', brass: '#CFA04E', stripe: '#E89D24', beacon: '#FF9E2C' },
    hazard_yellow:    { steel: '#D9A02B', wood: '#7D532E', iron: '#2D323A', brass: '#B8C4D0', stripe: '#2A2F36', beacon: '#FF5E2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.oxide_primer;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const beamLen = beamLength * S;
  const beamW = 0.24 * S;
  const beamH = 0.22 * S;
  const flangeT = 0.030 * S;
  const webT = 0.028 * S;
  const webFillet = 0.014 * S;
  const beamGap = 0.024 * S;
  const beamPitchZ = beamW + beamGap;
  const stackMaxD = 3 * beamW + 2 * beamGap;
  const topRowD = 2 * beamW + beamGap;
  const skidH = 0.092 * S;
  const skidW = 0.115 * S;
  const skidD = stackMaxD + 0.24 * S;
  const spacerH = 0.044 * S;
  const spacerW = 0.082 * S;
  const embed = 0.003 * S;
  const tierStepY = beamH + spacerH - 2 * embed;
  const stackTopY = (skidH - embed) + (tierCount - 1) * tierStepY + beamH;
  const strapX = beamLen * 0.19;
  const rigX = beamLen * 0.28;
  const wideTiers = tierCount === 2 ? 1 : 2;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const L = strictLayout({
    S, beamLen, beamW, beamH, flangeT, webT, webFillet, beamGap, beamPitchZ,
    stackMaxD, topRowD, skidH, skidW, skidD, spacerH, spacerW, embed,
    tierStepY, stackTopY, strapX, rigX, wideTiers, tierCount, hasRiggingGear
  });

  const matSteel = makeMat('mat_beam_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
    microKind: 'metal', weathering: weather
  });
  const matWood = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.84, metalness: 0.02,
    microKind: 'wood', weathering: weather
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: weather
  });
  const matBrass = makeMat('mat_brass_accent', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStripe = makeMat('mat_hazard_accent', 'cloth_accent', {
    color: pal.stripe, roughness: 0.46, metalness: 0.08
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxide_primer;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_beam_steel) matByName.mat_beam_steel.color.set(p.steel);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.wood);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(p.stripe);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  // 1. Base Timber Dunnage Skids, Anti-Split End Plates & Beam Chocks
  const skidXs = beamLength >= 2.6
    ? [-L.beamLen * 0.36, 0, L.beamLen * 0.36]
    : [-L.beamLen * 0.33, L.beamLen * 0.33];

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.011 * S, 2, smooth);
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, L.skidH * 0.72, 0.018 * S, 0.004 * S, 1, 2.8));
  const chockProfile = [
    [-0.042 * S, 0],
    [0.042 * S, 0],
    [0.042 * S, 0.056 * S],
    [-0.018 * S, 0.056 * S]
  ];
  const chockGeo = makeBeveledExtrude(chockProfile, L.skidW * 0.78, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, cornerSegments: 1, bevelSegments: 1
  });
  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW * 0.56, L.skidH * 0.30, 0.010 * S, 0.003 * S, 1, 2.6));

  for (const [si, sx] of skidXs.entries()) {
    const skid = makeMesh(`dunnage_skid_${si + 1}`, skidGeo, matWood);
    if (si === 0) markNamedPart(skid);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_endcap_${si + 1}_${sz > 0 ? 'f' : 'b'}`, endCapGeo, matIron);
      cap.position.set(sx, L.skidH * 0.5, sz * (L.skidD * 0.5 + 0.004 * S));
      animGroup.add(cap);

      const chock = makeMesh(`skid_chock_${si + 1}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matWood);
      chock.position.set(sx, L.skidH - L.embed, sz * (L.stackMaxD * 0.5 + 0.046 * S));
      if (sz > 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);
    }

    const refl = makeMesh(`skid_reflector_${si + 1}`, reflectorGeo, matBeacon, false);
    refl.position.set(sx, L.skidH * 0.5, L.skidD * 0.5 + 0.014 * S);
    animGroup.add(refl);
  }
  skidGeo.dispose(); endCapGeo.dispose(); chockGeo.dispose(); reflectorGeo.dispose();

  // 2. Wide-Flange Steel I-Beam Profile & Tiered Stack + Inter-Tier Spacers
  const hw = L.beamW * 0.5;
  const hh = L.beamH * 0.5;
  const ft = L.flangeT;
  const wt = L.webT * 0.5;
  const fil = L.webFillet;
  const iBeamProfile = [
    [-hw, -hh],
    [hw, -hh],
    [hw, -hh + ft],
    [wt + fil, -hh + ft],
    [wt, -hh + ft + fil],
    [wt, hh - ft - fil],
    [wt + fil, hh - ft],
    [hw, hh - ft],
    [hw, hh],
    [-hw, hh],
    [-hw, hh - ft],
    [-wt - fil, hh - ft],
    [-wt, hh - ft - fil],
    [-wt, -hh + ft + fil],
    [-wt - fil, -hh + ft],
    [-hw, -hh + ft]
  ];
  const iBeamGeo = makeBeveledExtrude(iBeamProfile, L.beamLen, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, cornerSegments: 1, bevelSegments: 1, bevelHighlight: 0.14
  });
  const stiffenerH = L.beamH - 2 * L.flangeT - 0.004 * S;
  const stiffenerD = hw - wt - 0.010 * S;
  const stiffenerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, stiffenerH, stiffenerD, 0.003 * S, 1, 2.8));
  const rBolt = 0.010 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  let heroFrontBeam = null;
  let heroFrontBeamY = 0;
  let heroFrontBeamZ = 0;

  for (let t = 0; t < L.tierCount; t++) {
    const rowCount = t < L.wideTiers ? 3 : 2;
    const tierBotY = (L.skidH - L.embed) + t * L.tierStepY;
    const tierMidY = tierBotY + L.beamH * 0.5;

    if (t > 0) {
      const spacerD = (rowCount === 3 ? L.stackMaxD : L.topRowD) + 0.03 * S;
      const spacerGeo = makeRoundedBox(L.spacerW, L.spacerH, spacerD, 0.007 * S, 1, smooth);
      const spacerY = tierBotY - L.spacerH * 0.5 + L.embed;
      for (const [si, sx] of skidXs.entries()) {
        const sp = makeMesh(`dunnage_spacer_t${t}_${si + 1}`, spacerGeo, matWood);
        sp.position.set(sx, spacerY, 0);
        animGroup.add(sp);
      }
      spacerGeo.dispose();
    }

    for (let b = 0; b < rowCount; b++) {
      const zPos = (b - (rowCount - 1) * 0.5) * L.beamPitchZ;
      const xStagger = (rand() - 0.5) * 0.042 * S;
      const beam = makeMesh(`steel_ibeam_t${t + 1}_b${b + 1}`, iBeamGeo, matSteel);
      if (t === 0 && b === rowCount - 1) {
        markNamedPart(beam);
        heroFrontBeam = beam;
        heroFrontBeamY = tierMidY;
        heroFrontBeamZ = zPos;
      }
      beam.position.set(xStagger, tierMidY, zPos);
      animGroup.add(beam);

      // Web stiffener ribs on exposed front (+Z) and back (-Z) faces
      if (b === 0 || b === rowCount - 1) {
        const faceSgn = b === rowCount - 1 ? 1 : -1;
        const ribZ = zPos + faceSgn * (wt + stiffenerD * 0.5 - 0.002 * S);
        for (const [ri, rx] of [-L.beamLen * 0.38, L.beamLen * 0.38].entries()) {
          const rib = makeMesh(`beam_stiffener_t${t + 1}_${faceSgn > 0 ? 'f' : 'b'}_${ri + 1}`, stiffenerGeo, matIron);
          rib.position.set(xStagger + rx, tierMidY, ribZ);
          animGroup.add(rib);

          if (t < 2) {
            const bolt = makeMesh(`beam_bolt_t${t + 1}_${faceSgn > 0 ? 'f' : 'b'}_${ri + 1}`, boltGeo, matBrass);
            bolt.position.set(xStagger + rx + (ri === 0 ? 0.042 * S : -0.042 * S), tierMidY, zPos + faceSgn * (wt + 0.006 * S));
            animGroup.add(bolt);
          }
        }
      }
    }
  }
  iBeamGeo.dispose(); stiffenerGeo.dispose(); boltGeo.dispose();

  // 3. Heavy Tensioned Steel Bundling Straps & Crimped Ratchet Buckles
  const yStrapBot = L.skidH - L.embed - 0.009 * S;
  const yStrapShoulder = (L.skidH - L.embed) + (L.wideTiers - 1) * L.tierStepY + L.beamH + 0.008 * S;
  const yStrapTop = L.stackTopY + 0.010 * S;
  const zStrapBot = L.stackMaxD * 0.5 + 0.011 * S;
  const zStrapTop = L.topRowD * 0.5 + 0.011 * S;

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.030 * S, 0.006 * S, 1, 2.8));
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.064 * S, 0.018 * S, 0.004 * S, 1, 2.8));

  for (const [sti, sx] of [-L.strapX, L.strapX].entries()) {
    const strapPts = [
      [sx, yStrapBot, -zStrapBot],
      [sx, yStrapBot, zStrapBot],
      [sx, yStrapShoulder, zStrapBot],
      [sx, yStrapTop, zStrapTop],
      [sx, yStrapTop, -zStrapTop],
      [sx, yStrapShoulder, -zStrapBot]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 2.6, normalHint: [1, 0, 0]
    });
    const strap = makeMesh(`steel_strap_${sti + 1}`, strapGeo, matIron);
    if (sti === 0) markNamedPart(strap);
    animGroup.add(strap);
    strapGeo.dispose();

    const buckleY = (yStrapBot + yStrapShoulder) * 0.5;
    const buckle = makeMesh(`strap_ratchet_${sti + 1}`, buckleGeo, matBrass);
    buckle.position.set(sx, buckleY, zStrapBot + 0.010 * S);
    animGroup.add(buckle);

    const lever = makeMesh(`strap_lever_${sti + 1}`, leverGeo, matStripe);
    lever.position.set(sx, buckleY + 0.022 * S, zStrapBot + 0.026 * S);
    lever.rotation.x = 0.28;
    animGroup.add(lever);
  }
  buckleGeo.dispose(); leverGeo.dispose();

  // 4. Bolted Steel Identification Plate & Stenciled ASTM Spec Decal
  const plateW = 0.34 * S;
  const plateH = 0.145 * S;
  const plateD = 0.018 * S;
  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.004 * S, 1, 2.8));
  const specPlate = markNamedPart(makeMesh('steel_spec_plate', specPlateGeo, matIron));
  specPlate.position.set(0, heroFrontBeamY, heroFrontBeamZ + hw + plateD * 0.5 - 0.003 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_spec_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#252B33';
    for (let x = -20; x < w + 20; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0); ctx2d.lineTo(x + 4, 18); ctx2d.lineTo(x - 10, 18);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 18); ctx2d.lineTo(x + 14, h - 18); ctx2d.lineTo(x + 4, h); ctx2d.lineTo(x - 10, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTM A992', w * 0.5, h * 0.40, w - 28);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('W12x50 · 4.8T', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  if (heroFrontBeam) {
    mountSurfaceDecal('spec_plate_decal', specPlate, matSpecDecal, [plateW * 0.88, plateH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Optional Crane Rigging Shackles, Stowed Spreader Bar & Asymmetric Corner Hazard Beacon
  if (L.hasRiggingGear) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, L.topRowD + 0.04 * S, 0.008 * S, 1, 2.8));
    const pinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.12 * S, 10);
    pinGeo.rotateX(Math.PI * 0.5);
    const shacklePts = [
      [0, 0, -0.042 * S],
      [0, 0.065 * S, -0.048 * S],
      [0, 0.118 * S, -0.022 * S],
      [0, 0.132 * S, 0],
      [0, 0.118 * S, 0.022 * S],
      [0, 0.065 * S, 0.048 * S],
      [0, 0, 0.042 * S]
    ];
    const shackleGeo = makeTaperedTube(shacklePts, 0.015 * S, 16, 8, { closed: false, capEnds: true });

    for (const [ri, rx] of [-L.rigX, L.rigX].entries()) {
      const clampBar = makeMesh(`rigging_clamp_${ri + 1}`, clampGeo, matIron);
      if (ri === 0) markNamedPart(clampBar);
      clampBar.position.set(rx, L.stackTopY + 0.016 * S, 0);
      animGroup.add(clampBar);

      const shackle = makeMesh(`crane_shackle_${ri + 1}`, shackleGeo, matStripe);
      shackle.position.set(rx, L.stackTopY + 0.032 * S, 0);
      animGroup.add(shackle);

      const pin = makeMesh(`shackle_pin_${ri + 1}`, pinGeo, matBrass);
      pin.position.set(rx, L.stackTopY + 0.036 * S, 0);
      animGroup.add(pin);
    }
    clampGeo.dispose(); pinGeo.dispose(); shackleGeo.dispose();

    // Stowed steel lifting spreader bar bridging the two rigging clamps
    const barY = L.stackTopY + 0.056 * S;
    makeStrutBetween('rigging_spreader_bar', [-L.rigX, barY, 0], [L.rigX, barY, 0], 0.019 * S, matIron, {
      embed: 0.025 * S, radialSeg: 10, parent: animGroup
    });

    // Asymmetric Corner Safety Hazard Beacon Lamp on Front-Right Skid
    const bX = skidXs[skidXs.length - 1];
    const bZ = L.skidD * 0.5 - 0.045 * S;
    const bBaseY = L.skidH - L.embed;

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.054 * S, 0.105 * S, 0.010 * S, 1, 2.8));
    const beaconBase = markNamedPart(makeMesh('hazard_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(bX, bBaseY + 0.027 * S, bZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.030 * S, 0.042 * S], [0.022 * S, 0.078 * S], [0, 0.088 * S]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('hazard_beacon_core', coreGeo, matBeacon, false));
    beaconCore.position.set(bX, bBaseY + 0.050 * S, bZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [0.040 * S, 0], [0.042 * S, 0.056 * S], [0.034 * S, 0.095 * S], [0, 0.110 * S]
    ], 14);
    const beaconDome = makeMesh('hazard_beacon_dome', domeGeo, matGlass, false);
    beaconDome.position.set(bX, bBaseY + 0.050 * S, bZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.028 * S, 0.016 * S], [0, 0.020 * S]
    ], 12);
    const beaconCap = makeMesh('hazard_beacon_cap', capGeo, matBrass);
    beaconCap.position.set(bX, bBaseY + 0.156 * S, bZ);
    animGroup.add(beaconCap);
    capGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.stackTopY + (L.hasRiggingGear ? 0.075 * S : 0.012 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rigX, L.stackTopY + (L.hasRiggingGear ? 0.16 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.rigX, L.stackTopY + (L.hasRiggingGear ? 0.16 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_steel_beam_stack',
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