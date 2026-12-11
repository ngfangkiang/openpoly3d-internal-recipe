// Asset: camouflaged_pitfall_net_trap | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'camouflaged_pitfall_net_trap',
  name: 'Camouflaged Pitfall Net Trap',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_hazard', 'customizable_colorway'],
  sceneTags: ['trap', 'pitfall', 'net', 'camouflage', 'jungle', 'trigger', 'gameplay', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed pitfall basin for bait, spikes, or hazard VFX',
    top_stack: 'Center of armed camouflage net for decoy loot or lure placement',
    slot_1: 'Top of trigger lever latch for armed/tripped status signifier VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_canopy',
      options: ['forest_canopy', 'swamp_mire', 'desert_scrub']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trapWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.20,
      max: 2.00,
      step: 0.10
    },
    hasCamoFoliage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forest Canopy Pitfall',
      values: { colorway: 'forest_canopy', accentColor: '', trapWidth: 1.60, hasCamoFoliage: true, triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Exposed Snare',
      values: { colorway: 'desert_scrub', accentColor: '', trapWidth: 1.20, hasCamoFoliage: false, triggered: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sprung Mire Trap',
      values: { colorway: 'swamp_mire', accentColor: '', trapWidth: 2.00, hasCamoFoliage: true, triggered: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rune Snare',
      values: { colorway: 'swamp_mire', accentColor: '#00E5FF', trapWidth: 1.70, hasCamoFoliage: true, triggered: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sprung Bare Net Frame',
      values: { colorway: 'forest_canopy', accentColor: '#FF9E2C', trapWidth: 1.50, hasCamoFoliage: false, triggered: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tripwire_spike_barricade',
    'hanging_rope_snare_post',
    'pressure_plate_dart_totem',
    'wooden_hunter_bear_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeFoliageAlphaTexture, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_canopy', 'swamp_mire', 'desert_scrub'], 'forest_canopy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trapWidth = clamp(options.trapWidth, 1.20, 2.00, 1.60);
  const hasCamoFoliage = options.hasCamoFoliage !== undefined ? Boolean(options.hasCamoFoliage) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trapWidth, hasCamoFoliage, triggered, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    forest_canopy: {
      soil: '#5E4938', pitDark: '#2E241C', wood: '#8C5E36', woodDark: '#5C3B1E',
      rope: '#C7A974', leafBase: '#3A7D3C', leafTip: '#6EBD4F',
      iron: '#3A414A', brass: '#D4A24C', rune: '#FF9E2C'
    },
    swamp_mire: {
      soil: '#454C3C', pitDark: '#22261E', wood: '#594A39', woodDark: '#3A3024',
      rope: '#9B9468', leafBase: '#2F6644', leafTip: '#5C9B57',
      iron: '#333C42', brass: '#B8984C', rune: '#00E5FF'
    },
    desert_scrub: {
      soil: '#A88960', pitDark: '#59432B', wood: '#9C7348', woodDark: '#6B4A2B',
      rope: '#D9C08C', leafBase: '#6C8040', leafTip: '#9BB056',
      iron: '#453F3A', brass: '#D9A74A', rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_canopy;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const outerW = trapWidth * S;
  const outerD = trapWidth * 0.88 * S;
  const pitH = 0.24 * S;
  const rimW = 0.16 * S;
  const pitDepth = pitH * 0.78;
  const pitFloorY = pitH - pitDepth;
  const innerW = outerW - rimW * 2;
  const innerD = outerD - rimW * 2;
  const innerHalfW = innerW * 0.5;
  const innerHalfD = innerD * 0.5;
  const beamH = 0.085 * S;
  const beamW = 0.115 * S;
  const hingeY = pitH + beamH * 0.42;
  const flapW = innerHalfW - 0.016 * S;
  const flapD = innerD - 0.024 * S;
  const rRope = 0.013 * S;
  const rStake = 0.036 * S;
  const rRivet = 0.012 * S;
  const rRune = 0.026 * S;
  const triggerX = -outerW * 0.5 - 0.16 * S;
  const triggerZ = outerD * 0.34;
  const postX = outerW * 0.5 + 0.14 * S;
  const postZ = -outerD * 0.38;
  const postH = 0.86 * S;

  const L = strictLayout({
    S, outerW, outerD, pitH, rimW, pitDepth, pitFloorY,
    innerW, innerD, innerHalfW, innerHalfD, beamH, beamW, hingeY,
    flapW, flapD, rRope, rStake, rRivet, rRune,
    triggerX, triggerZ, postX, postZ, postH, hasCamoFoliage
  });

  const matSoil = makeMat('mat_trap_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPitDark = makeMat('mat_trap_pit_dark', 'stone_mineral', {
    color: pal.pitDark, roughness: 0.92, metalness: 0.01, microKind: 'stone'
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_trap_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matRope = makeMat('mat_trap_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const leafTex = makeFoliageAlphaTexture('fern_frond', {
    size: 256, seed: 19, baseColor: pal.leafBase, tipColor: pal.leafTip
  });
  const matFoliage = makeMat('mat_trap_foliage', 'primary_surface', {
    color: '#FFFFFF', map: leafTex, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.62, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_canopy;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_soil) matByName.mat_trap_soil.color.set(p.soil);
    if (matByName.mat_trap_pit_dark) matByName.mat_trap_pit_dark.color.set(p.pitDark);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_wood_dark) matByName.mat_trap_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trap_rope) matByName.mat_trap_rope.color.set(p.rope);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_foliage) matByName.mat_trap_foliage.color.set(p.leafTip);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(rColor);
      setDayEmissive(matByName.mat_trap_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_trap_rune, rColor, 1.40);
    }
  });

  // 1. Primary: Recessed Earth Pit Basin & Dark Interior Bed
  const pitBasinGeo = makeRecessedPanel(L.outerW, L.pitH, L.outerD, L.rimW, L.pitDepth, 0.022 * S, { upAxis: '+y' });
  const pitBasin = markNamedPart(makeMesh('pit_earth_basin', pitBasinGeo, matSoil));
  pitBasin.position.set(0, L.pitH * 0.5, 0);
  animGroup.add(pitBasin);
  pitBasinGeo.dispose();

  const pitBedGeo = makeRoundedBox(L.innerW - 0.02 * S, 0.026 * S, L.innerD - 0.02 * S, 0.008 * S, 1, 2.6);
  const pitBed = makeMesh('pit_inner_bed', pitBedGeo, matPitDark);
  pitBed.position.set(0, L.pitFloorY + 0.013 * S, 0);
  animGroup.add(pitBed);
  pitBedGeo.dispose();

  const snareRingGeo = new THREE.TorusGeometry(Math.min(L.innerHalfW, L.innerHalfD) * 0.58, L.rRope * 1.15, 8, 20);
  const snareRing = makeMesh('pit_bottom_snare_loop', snareRingGeo, matRope);
  snareRing.rotation.x = Math.PI * 0.5;
  snareRing.position.set(0, L.pitFloorY + 0.036 * S, 0);
  animGroup.add(snareRing);
  snareRingGeo.dispose();

  // 2. Primary Timber Crib Collar, Corner Iron Brackets & Earth Berms
  const beamXGeo = makeRoundedBox(L.outerW + 0.04 * S, L.beamH, L.beamW, 0.018 * S, 2, 2.35);
  const frontBeam = markNamedPart(makeMesh('pit_front_beam', beamXGeo, matWood));
  frontBeam.position.set(0, L.pitH + L.beamH * 0.32, L.outerD * 0.5 - L.beamW * 0.42);
  animGroup.add(frontBeam);

  const rearBeam = markNamedPart(makeMesh('pit_rear_beam', beamXGeo, matWood));
  rearBeam.position.set(0, L.pitH + L.beamH * 0.32, -L.outerD * 0.5 + L.beamW * 0.42);
  animGroup.add(rearBeam);
  beamXGeo.dispose();

  const beamZGeo = makeRoundedBox(L.beamW, L.beamH * 0.94, L.outerD - L.beamW * 1.1, 0.016 * S, 2, 2.35);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const sideBeam = markNamedPart(makeMesh(`pit_side_beam_${tag}`, beamZGeo, matWoodDark));
    sideBeam.position.set(sx * (L.outerW * 0.5 - L.beamW * 0.42), L.pitH + L.beamH * 0.30, 0);
    animGroup.add(sideBeam);
  }
  beamZGeo.dispose();

  // Front Carved Warning Emblem Decal on unobstructed +Z timber beam
  const matWarningDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.5 - 20);
    ctx2d.lineTo(62, h * 0.5 + 18);
    ctx2d.lineTo(22, h * 0.5 + 18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SNARE PIT', w * 0.62, h * 0.52, w * 0.56);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('pit_front_warning_plaque', frontBeam, matWarningDecal, [0.30 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Corner Iron L-Brackets, Brass Rivets, Ground Stakes & Berm Mounds
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.beamH + 0.022 * S, 0.14 * S, 0.012 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const stakeGeo = makeLatheProfile([
    [0, 0],
    [L.rStake * 0.42, 0.05 * S],
    [L.rStake, 0.18 * S],
    [L.rStake * 0.94, 0.34 * S],
    [L.rStake * 0.78, 0.38 * S],
    [0, 0.38 * S]
  ], 10);
  const bermGeo = makeSmoothBlob(0.18 * S, {
    wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.6, scaleX: 1.45, scaleY: 0.46, scaleZ: 1.15, seed: 11
  });

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.outerW * 0.5 - L.beamW * 0.40);
      const cz = sz * (L.outerD * 0.5 - L.beamW * 0.40);

      const bracket = makeMesh(`pit_corner_bracket_${cTag}`, bracketGeo, matIron);
      bracket.position.set(cx, L.pitH + L.beamH * 0.33, cz);
      animGroup.add(bracket);

      const rivet = makeMesh(`pit_corner_rivet_${cTag}`, rivetGeo, matBrass);
      rivet.position.set(cx + sx * 0.022 * S, L.pitH + L.beamH * 0.86, cz + sz * 0.022 * S);
      animGroup.add(rivet);

      const berm = makeMesh(`pit_earth_berm_${cTag}`, bermGeo, matSoil);
      berm.position.set(sx * (L.outerW * 0.48 + 0.03 * S), 0.08 * S, sz * (L.outerD * 0.46 + 0.02 * S));
      berm.rotation.y = (rand() - 0.5) * 0.8;
      animGroup.add(berm);

      const stakeX = sx * (L.outerW * 0.5 + 0.095 * S);
      const stakeZ = sz * (L.outerD * 0.5 + 0.075 * S);
      const stake = makeMesh(`pit_anchor_stake_${cTag}`, stakeGeo, matWoodDark);
      stake.position.set(stakeX, 0.01 * S, stakeZ);
      stake.rotation.set(sz * 0.16, 0, -sx * 0.18);
      animGroup.add(stake);

      makeStrutBetween(
        `pit_anchor_rope_${cTag}`,
        [cx, L.pitH + L.beamH * 0.32, cz],
        [stakeX + sx * 0.03 * S, 0.24 * S, stakeZ + sz * 0.03 * S],
        L.rRope * 0.88,
        matRope,
        { embed: 0.012 * S, radialSeg: 7, parent: animGroup }
      );
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose(); stakeGeo.dispose(); bermGeo.dispose();

  // 3. Secondary: Twin Hinged Camouflaged Net Flaps (door_l_pivot, door_r_pivot)
  const springAngle = triggered * 1.18;
  const railSideGeo = makeRoundedBox(L.flapW, 0.026 * S, 0.030 * S, 0.007 * S, 1, 2.6);
  const railSpanGeo = makeRoundedBox(0.030 * S, 0.026 * S, L.flapD, 0.007 * S, 1, 2.6);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 3.0));
  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.068 * S, 8);
  const camoBranchGeo = makeTaperedTube(
    [[0, 0, -L.flapD * 0.36], [0.05 * S, 0.028 * S, -0.06 * S], [-0.03 * S, 0.032 * S, L.flapD * 0.34]],
    [0.014 * S, 0.011 * S, 0.006 * S],
    10, 6
  );

  const buildNetFlap = (side) => {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const flapPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.innerHalfW, L.hingeY, 0], {
      role: `trap_flap_${side}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: isLeft ? { z: [-75, 0] } : { z: [0, 75] },
      defaultOpenRatio: triggered
    }));
    const flapOffset = makeOffsetGroup(flapPivot, `door_${side}_offset`, {
      rot: [0, 0, isLeft ? -springAngle : springAngle]
    });

    const xCenter = -sgn * L.flapW * 0.5;
    const xInner = -sgn * (L.flapW - 0.015 * S);
    const xOuter = -sgn * 0.015 * S;

    const frameOuter = makeMesh(`flap_${side}_outer_rail`, railSpanGeo, matWood);
    frameOuter.position.set(xOuter, 0.012 * S, 0);
    flapOffset.add(frameOuter);

    const frameInner = makeMesh(`flap_${side}_inner_rail`, railSpanGeo, matWood);
    frameInner.position.set(xInner, 0.012 * S, 0);
    flapOffset.add(frameInner);

    for (const [eTag, sz] of [['f', 1], ['b', -1]]) {
      const rail = makeMesh(`flap_${side}_edge_${eTag}`, railSideGeo, matWood);
      rail.position.set(xCenter, 0.012 * S, sz * (L.flapD * 0.5 - 0.015 * S));
      flapOffset.add(rail);

      const strap = makeMesh(`flap_${side}_hinge_${eTag}`, hingeStrapGeo, matIron);
      strap.position.set(-sgn * 0.025 * S, 0.028 * S, sz * L.flapD * 0.30);
      flapOffset.add(strap);

      const pin = makeMesh(`flap_${side}_hinge_pin_${eTag}`, hingePinGeo, matBrass);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(0, 0.022 * S, sz * L.flapD * 0.30);
      flapOffset.add(pin);
    }

    // Woven 3D Hemp Rope Netting (Y-stepped by 0.009*S to prevent crossing Z-fighting)
    const zSteps = 4;
    for (let zi = 0; zi < zSteps; zi++) {
      const zFrac = -0.36 + (zi / (zSteps - 1)) * 0.72;
      const zPos = zFrac * L.flapD;
      const strandXGeo = makeTaperedTube(
        [[xOuter, 0.012 * S, zPos], [xCenter, 0.008 * S, zPos], [xInner, 0.012 * S, zPos]],
        L.rRope * 0.85, 6, 6
      );
      flapOffset.add(makeMesh(`flap_${side}_net_x_${zi}`, strandXGeo, matRope));
      strandXGeo.dispose();
    }

    const xSteps = 3;
    for (let xi = 0; xi < xSteps; xi++) {
      const xFrac = 0.22 + (xi / (xSteps - 1)) * 0.56;
      const xPos = -sgn * xFrac * L.flapW;
      const strandZGeo = makeTaperedTube(
        [[xPos, 0.021 * S, -L.flapD * 0.46], [xPos, 0.018 * S, 0], [xPos, 0.021 * S, L.flapD * 0.46]],
        L.rRope * 0.85, 6, 6
      );
      flapOffset.add(makeMesh(`flap_${side}_net_z_${xi}`, strandZGeo, matRope));
      strandZGeo.dispose();
    }

    // Optional Camouflage Branches & Fern Foliage Clumps mounted on moving flapOffset
    if (L.hasCamoFoliage) {
      const branch = makeMesh(`flap_${side}_camo_branch`, camoBranchGeo, matWoodDark);
      branch.position.set(xCenter, 0.024 * S, 0);
      branch.rotation.y = isLeft ? 0.14 : -0.18;
      flapOffset.add(branch);

      for (const [fi, fxRatio, fzRatio, fScale] of [
        [1, 0.32, -0.26, 0.26],
        [2, 0.64, 0.06, 0.30],
        [3, 0.38, 0.28, 0.24]
      ]) {
        const tuft = makeGroundFoliageClump(`flap_${side}_camo_fern_${fi}`, matFoliage, {
          blades: 5, width: fScale * S, height: fScale * 0.72 * S, tiltDeg: 48, shadow: false
        });
        tuft.receiveShadow = false;
        tuft.position.set(-sgn * fxRatio * L.flapW, 0.020 * S, fzRatio * L.flapD);
        tuft.rotation.y = (rand() - 0.5) * 3.14;
        flapOffset.add(tuft);
      }
    }
    return { flapPivot, flapOffset };
  };

  buildNetFlap('l');
  buildNetFlap('r');
  railSideGeo.dispose(); railSpanGeo.dispose(); hingeStrapGeo.dispose(); hingePinGeo.dispose(); camoBranchGeo.dispose();

  // 4. Secondary: Spring-Loaded Trigger Housing & Articulated Lever (lever_pivot)
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.24 * S, 0.020 * S, 2, 2.4));
  const triggerHousing = markNamedPart(makeMesh('trigger_box_housing', housingGeo, matWoodDark));
  triggerHousing.position.set(L.triggerX, 0.09 * S, L.triggerZ);
  animGroup.add(triggerHousing);
  housingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, 0.16 * S, 0.010 * S, 1, 3.0));
  const triggerCollar = makeMesh('trigger_iron_collar', collarGeo, matIron);
  triggerCollar.position.set(L.triggerX, 0.185 * S, L.triggerZ);
  animGroup.add(triggerCollar);
  collarGeo.dispose();

  makeStrutBetween(
    'trigger_tension_rod',
    [L.triggerX + 0.08 * S, 0.14 * S, L.triggerZ],
    [-L.outerW * 0.5 + 0.03 * S, L.pitH + 0.02 * S, L.triggerZ - 0.04 * S],
    0.014 * S,
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.triggerX, 0.195 * S, L.triggerZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 30] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_trip_offset', {
    rot: [-0.52 + triggered * 0.88, 0, 0]
  });

  const leverShaftGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.032 * S, 0.008 * S, 1, 2.6);
  const leverShaft = makeMesh('trigger_lever_shaft', leverShaftGeo, matIron);
  leverShaft.position.set(0, 0.11 * S, 0);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.042 * S], [0.042 * S, 0.042 * S], [0.032 * S, -0.038 * S], [-0.032 * S, -0.038 * S]],
    0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchHead = makeMesh('trigger_latch_head', latchPlateGeo, matBrass);
  latchHead.position.set(0, 0.22 * S, 0);
  leverOffset.add(latchHead);
  latchPlateGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rRune, 0)));
  const triggerRune = markNamedPart(makeMesh('trigger_rune_crystal', runeGemGeo, matRune, false));
  triggerRune.position.set(0, 0.255 * S, 0.018 * S);
  leverOffset.add(triggerRune);
  runeGemGeo.dispose();

  // 5. Hero Asymmetry & Back-3/4 Polish: Rear-Left Counterweight Spring-Pole Post
  const postBaseGeo = makeSmoothBlob(0.16 * S, {
    wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.25, seed: 29
  });
  const postBase = makeMesh('counterweight_post_mound', postBaseGeo, matSoil);
  postBase.position.set(L.postX, 0.08 * S, L.postZ);
  animGroup.add(postBase);
  postBaseGeo.dispose();

  const polePts = [
    [L.postX, 0.02 * S, L.postZ],
    [L.postX + 0.03 * S, L.postH * 0.45, L.postZ - 0.02 * S],
    [L.postX - 0.06 * S, L.postH * 0.85, L.postZ + 0.04 * S],
    [L.postX - 0.24 * S, L.postH, L.postZ + 0.14 * S]
  ];
  const poleGeo = makeTaperedTube(polePts, [0.052 * S, 0.044 * S, 0.036 * S, 0.028 * S], 12, 8);
  const springPole = markNamedPart(makeMesh('counterweight_spring_pole', poleGeo, matWood));
  animGroup.add(springPole);
  poleGeo.dispose();

  const pulleyGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 8, 14);
  const pulleyRing = makeMesh('counterweight_pulley_ring', pulleyGeo, matBrass);
  pulleyRing.position.set(L.postX - 0.24 * S, L.postH - 0.02 * S, L.postZ + 0.14 * S);
  animGroup.add(pulleyRing);
  pulleyGeo.dispose();

  const weightY = (0.34 - triggered * 0.16) * S;
  const weightPos = [L.postX - 0.24 * S, weightY, L.postZ + 0.14 * S];
  makeStrutBetween(
    'counterweight_drop_rope',
    [L.postX - 0.24 * S, L.postH - 0.02 * S, L.postZ + 0.14 * S],
    weightPos,
    L.rRope * 0.92,
    matRope,
    { embed: 0.015 * S, radialSeg: 7, parent: animGroup }
  );
  makeStrutBetween(
    'counterweight_pit_tether',
    [L.postX - 0.22 * S, L.postH - 0.01 * S, L.postZ + 0.14 * S],
    [L.outerW * 0.5 - 0.05 * S, L.hingeY, L.postZ + 0.08 * S],
    L.rRope * 0.85,
    matRope,
    { embed: 0.015 * S, radialSeg: 7, parent: animGroup }
  );

  const stoneWeightGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.92, seed: 41
  })));
  const stoneWeight = markNamedPart(makeMesh('counterweight_stone_block', stoneWeightGeo, matSoil));
  stoneWeight.position.set(weightPos[0], weightPos[1], weightPos[2]);
  animGroup.add(stoneWeight);
  stoneWeightGeo.dispose();

  const weightBandGeo = new THREE.TorusGeometry(0.112 * S, L.rRope * 1.05, 8, 16);
  const weightBand = makeMesh('counterweight_rope_harness', weightBandGeo, matRope);
  weightBand.rotation.x = Math.PI * 0.5;
  weightBand.position.set(weightPos[0], weightPos[1], weightPos[2]);
  animGroup.add(weightBand);
  weightBandGeo.dispose();

  // Corner Foliage Accent Tufts when camouflaged
  if (L.hasCamoFoliage) {
    for (const [ci, cx, cz] of [
      [1, L.outerW * 0.46, L.outerD * 0.46],
      [2, -L.outerW * 0.46, -L.outerD * 0.46]
    ]) {
      const cornerTuft = makeGroundFoliageClump(`pit_corner_fern_${ci}`, matFoliage, {
        blades: 5, width: 0.28 * S, height: 0.22 * S, tiltDeg: 40, shadow: false
      });
      cornerTuft.receiveShadow = false;
      cornerTuft.position.set(cx, L.pitH + 0.04 * S, cz);
      cornerTuft.rotation.y = ci * 1.4;
      animGroup.add(cornerTuft);
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hingeY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, 0.28 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([pitBasin, frontBeam, rearBeam, triggerHousing], {
    name: 'col_trap_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([springPole, stoneWeight], {
    name: 'col_trap_counterweight',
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