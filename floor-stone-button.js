// Asset: floor_stone_button | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide) | Pivot: bottom-center

export const meta = {
  id: 'floor_stone_button',
  name: 'Floor Stone Button',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pressure_plate', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'puzzle', 'switch', 'pressure_plate', 'stone', 'trigger', 'rune', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the movable stone button plate for weights, crates, or standing characters',
    slot_1: 'Front status crystal bay for arcane activation VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'temple_basalt',
      options: ['temple_basalt', 'mossy_ruin', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    plateStyle: {
      type: 'select',
      group: 'structure',
      default: 'chiseled_square',
      options: ['chiseled_square', 'octagonal_seal', 'ancient_round']
    },
    hasCornerPylons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Temple Basalt Switch',
      values: { colorway: 'temple_basalt', accentColor: '', plateWidth: 1.05, plateStyle: 'chiseled_square', hasCornerPylons: true, pressAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Flush Mossy Pad',
      values: { colorway: 'mossy_ruin', accentColor: '', plateWidth: 0.75, plateStyle: 'chiseled_square', hasCornerPylons: false, pressAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Octagonal Seal',
      values: { colorway: 'obsidian_arcane', accentColor: '', plateWidth: 1.45, plateStyle: 'octagonal_seal', hasCornerPylons: true, pressAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Activated Arcane Plate',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', plateWidth: 1.15, plateStyle: 'octagonal_seal', hasCornerPylons: true, pressAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ancient Round Trigger',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', plateWidth: 1.20, plateStyle: 'ancient_round', hasCornerPylons: false, pressAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_weighted_cube',
    'stone_wall_lever',
    'portcullis_iron_gate',
    'arcane_floor_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['temple_basalt', 'mossy_ruin', 'obsidian_arcane'], 'temple_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.75, 1.45, 1.05);
  const plateStyle = pick(options.plateStyle, ['chiseled_square', 'octagonal_seal', 'ancient_round'], 'chiseled_square');
  const hasCornerPylons = options.hasCornerPylons !== undefined ? Boolean(options.hasCornerPylons) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, plateWidth, plateStyle, hasCornerPylons, pressAmount, nightMode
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
    temple_basalt:   { base: '#69727E', plate: '#86909C', trim: '#525A66', iron: '#383F48', brass: '#D4A24C', rune: '#FF9E2C' },
    mossy_ruin:      { base: '#6D746A', plate: '#8C9284', trim: '#566454', iron: '#3E433E', brass: '#C79B52', rune: '#3FB950' },
    obsidian_arcane: { base: '#3C404C', plate: '#545B6B', trim: '#2B2E38', iron: '#2A303A', brass: '#CFA45A', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.temple_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = plateWidth / 1.05;
  const outerW = plateWidth * 1.18;
  const outerD = plateWidth * 1.18;
  const plinthH = 0.056 * Math.sqrt(S);
  const frameW = outerW - 0.072 * S;
  const frameD = outerD - 0.072 * S;
  const frameH = 0.124 * Math.sqrt(S);
  const frameBorder = 0.115 * S;
  const recessDepth = frameH * 0.74;
  const frameBaseY = plinthH - 0.008 * S;
  const frameTopY = frameBaseY + frameH;
  const wellFloorY = frameTopY - recessDepth;
  const wellW = frameW - frameBorder * 2;
  const pressTravel = 0.048 * Math.sqrt(S);
  const plateW = wellW - 0.036 * S;
  const plateH = 0.104 * Math.sqrt(S);
  const restPlateBaseY = wellFloorY + pressTravel + 0.014 * Math.sqrt(S);
  const restPlateTopY = restPlateBaseY + plateH;
  const rPlate = plateW * 0.5;
  const rRivet = 0.014 * S;
  const rSpring = 0.032 * S;
  const rGem = 0.036 * S;
  const pylonH = 0.25 * Math.sqrt(S);

  const L = strictLayout({
    S, outerW, outerD, plinthH, frameW, frameD, frameH, frameBorder,
    recessDepth, frameBaseY, frameTopY, wellFloorY, wellW, pressTravel,
    plateW, plateH, restPlateBaseY, restPlateTopY, rPlate, rRivet, rSpring, rGem, pylonH
  });

  const dayRuneIntensity = pressAmount >= 0.4 ? 0.92 : 0.24;
  const nightRuneIntensity = pressAmount >= 0.4 ? 1.55 : 1.15;

  const matStoneBase = makeMat('mat_stone_base', 'stone_mineral', {
    color: pal.base, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStonePlate = makeMat('mat_stone_plate', 'primary_surface', {
    color: pal.plate, roughness: 0.82, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? nightRuneIntensity : dayRuneIntensity,
    dayEmissive: runeHex, dayEmissiveIntensity: dayRuneIntensity,
    nightEmissive: runeHex, nightEmissiveIntensity: nightRuneIntensity,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_button_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.43;
    const rMid = w * 0.31;
    const rIn = w * 0.15;

    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(28, 32, 38, 0.78)';
    ctx2d.lineWidth = w * 0.036;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = w * 0.018;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(30, 34, 42, 0.72)';
    ctx2d.lineWidth = w * 0.024;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMid, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = w * 0.012;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMid, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const x1 = cx + Math.cos(ang) * (rMid + w * 0.02);
      const y1 = cy + Math.sin(ang) * (rMid + w * 0.02);
      const x2 = cx + Math.cos(ang) * (rOut - w * 0.02);
      const y2 = cy + Math.sin(ang) * (rOut - w * 0.02);
      ctx2d.strokeStyle = runeHex;
      ctx2d.lineWidth = w * (i % 2 === 0 ? 0.022 : 0.012);
      ctx2d.beginPath();
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = w * 0.020;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rIn);
    ctx2d.lineTo(cx + rIn, cy);
    ctx2d.lineTo(cx, cy + rIn);
    ctx2d.lineTo(cx - rIn, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.052, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? nightRuneIntensity * 0.85 : dayRuneIntensity * 0.75,
    dayEmissive: runeHex,
    dayEmissiveIntensity: dayRuneIntensity * 0.75,
    nightEmissive: runeHex,
    nightEmissiveIntensity: nightRuneIntensity * 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.temple_basalt;
    const gHex = rHex(applied.accentColor, p.rune);
    const pressed = Number(applied.pressAmount || 0) >= 0.4;
    const dInt = pressed ? 0.92 : 0.24;
    const nInt = pressed ? 1.55 : 1.15;

    if (matByName.mat_stone_base) matByName.mat_stone_base.color.set(p.base);
    if (matByName.mat_stone_plate) matByName.mat_stone_plate.color.set(p.plate);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, dInt);
      setNightEmissive(matByName.mat_rune_core, gHex, nInt);
    }
    if (matByName.mat_button_rune_decal) {
      setDayEmissive(matByName.mat_button_rune_decal, gHex, dInt * 0.75);
      setNightEmissive(matByName.mat_button_rune_decal, gHex, nInt * 0.85);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerW, L.plinthH, L.outerD, 0.022 * S, {
    segments: 2, smoothness: 2.45, taper: 0.95, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('stone_plinth_base', plinthGeo, matStoneBase));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW, L.frameH, L.frameD, L.frameBorder, L.recessDepth, 0.016 * S, { upAxis: '+y' }
  ));
  const frameMesh = markNamedPart(makeMesh('stone_recessed_frame', frameGeo, matStoneTrim));
  frameMesh.position.set(0, L.frameBaseY + L.frameH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const springGeo = new THREE.CylinderGeometry(L.rSpring, L.rSpring * 1.18, L.pressTravel + 0.032 * S, 10);
  const springOffset = L.wellW * 0.30;
  for (const [si, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
    const springMesh = makeMesh(`well_spring_post_${si}`, springGeo, matBrass);
    springMesh.position.set(sx * springOffset, L.wellFloorY + (L.pressTravel + 0.016 * S) * 0.5, sz * springOffset);
    animGroup.add(springMesh);
  }
  springGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.frameH * 0.68, 0.105 * S, 0.012 * S, 2, 2.55));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const cornerX = L.frameW * 0.5 - 0.028 * S;
  const cornerZ = L.frameD * 0.5 - 0.028 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`corner_iron_clamp_${tag}`, clampGeo, matIron);
      clampMesh.position.set(sx * cornerX, L.frameBaseY + L.frameH * 0.38, sz * cornerZ);
      animGroup.add(clampMesh);

      const rivetTop = makeMesh(`corner_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (cornerX + 0.014 * S), L.frameBaseY + L.frameH * 0.72, sz * (cornerZ + 0.014 * S));
      animGroup.add(rivetTop);

      const rivetSide = makeMesh(`corner_rivet_side_${tag}`, rivetGeo, matBrass);
      rivetSide.position.set(sx * (cornerX + 0.048 * S), L.frameBaseY + L.frameH * 0.42, sz * (cornerZ - 0.012 * S));
      animGroup.add(rivetSide);
    }
  }
  clampGeo.dispose();

  const sideCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.frameH * 0.54, 0.24 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`side_anchor_cleat_${sx > 0 ? 'l' : 'r'}`, sideCleatGeo, matIron);
    cleat.position.set(sx * (L.frameW * 0.5 + 0.014 * S), L.frameBaseY + L.frameH * 0.36, 0);
    animGroup.add(cleat);
  }
  sideCleatGeo.dispose();

  const housingW = 0.24 * S;
  const housingH = L.frameH * 0.78;
  const housingD = 0.115 * S;
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(housingW, housingH, housingD, 0.014 * S, 2, 2.5));
  const frontHousing = markNamedPart(makeMesh('front_indicator_housing', housingGeo, matIron));
  frontHousing.position.set(0, L.frameBaseY + housingH * 0.5 + 0.008 * S, L.frameD * 0.5 + housingD * 0.28);
  animGroup.add(frontHousing);
  housingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.frameBaseY + housingH * 0.62 + 0.008 * S, L.frameD * 0.5 + housingD * 0.68], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const crystalMesh = markNamedPart(makeMesh('front_status_crystal', crystalGeo, matRuneCore, false));
  crystalMesh.scale.set(1.15, 0.85, 0.85);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `front_guard_bar_${sx > 0 ? 'l' : 'r'}`,
      [sx * housingW * 0.38, L.frameBaseY + housingH * 0.92, L.frameD * 0.5 + housingD * 0.52],
      [sx * housingW * 0.38, L.frameBaseY + 0.022 * S, L.frameD * 0.5 + housingD * 0.66],
      0.010 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.frameH * 0.72, 0.11 * S, 0.014 * S, 2, 2.5));
  const rearBox = markNamedPart(makeMesh('rear_conduit_housing', rearBoxGeo, matIron));
  rearBox.position.set(-0.08 * S, L.frameBaseY + L.frameH * 0.38, -L.frameD * 0.5 - 0.032 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const pipeGeo = makeTaperedTube([
    [-0.18 * S, L.frameBaseY + L.frameH * 0.44, -L.frameD * 0.5 - 0.048 * S],
    [0.08 * S, L.frameBaseY + L.frameH * 0.52, -L.frameD * 0.5 - 0.086 * S],
    [0.24 * S, L.frameBaseY + L.frameH * 0.38, -L.frameD * 0.5 - 0.034 * S]
  ], 0.020 * S, 12, 8);
  const rearPipe = markNamedPart(makeMesh('rear_pressure_conduit', pipeGeo, matBrass));
  animGroup.add(rearPipe);
  pipeGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.frameH * 0.58, 0.085 * S, 0.010 * S, 2, 2.5));
  const rearClamp = makeMesh('rear_conduit_clamp', rearClampGeo, matIron);
  rearClamp.position.set(0.24 * S, L.frameBaseY + L.frameH * 0.34, -L.frameD * 0.5 - 0.022 * S);
  animGroup.add(rearClamp);
  rearClampGeo.dispose();

  if (hasCornerPylons) {
    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.pylonH * 0.34, 0.145 * S, 0.014 * S, 2, 2.45));
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, L.pylonH * 0.62, 0.112 * S, 0.014 * S, {
      segments: 2, smoothness: 2.35, taper: 0.82, taperAnchor: 'bottom'
    }));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.124 * S, 0.028 * S, 0.124 * S, 0.008 * S, 2, 2.5));
    const pylonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

    const pxOff = L.outerW * 0.5 - 0.088 * S;
    const pzOff = L.outerD * 0.5 - 0.088 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const tiltX = (rand() - 0.5) * 0.05;
        const tiltZ = (rand() - 0.5) * 0.05;
        const px = sx * pxOff;
        const pz = sz * pzOff;

        const pBase = makeMesh(`corner_pylon_base_${pTag}`, pylonBaseGeo, matStoneBase);
        pBase.position.set(px, L.plinthH + L.pylonH * 0.14, pz);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`corner_pylon_shaft_${pTag}`, pylonShaftGeo, matStonePlate));
        pShaft.position.set(px, L.plinthH + L.pylonH * 0.54, pz);
        pShaft.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(pShaft);

        const pCap = makeMesh(`corner_pylon_cap_${pTag}`, pylonCapGeo, matBrass);
        pCap.position.set(px, L.plinthH + L.pylonH * 0.86, pz);
        pCap.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(pCap);

        const pGem = makeMesh(`corner_pylon_gem_${pTag}`, pylonGemGeo, matRuneCore, false);
        pGem.position.set(px, L.plinthH + L.pylonH * 0.94, pz);
        animGroup.add(pGem);

        makeStrutBetween(
          `corner_pylon_brace_${pTag}`,
          [px - sx * 0.045 * S, L.plinthH + L.pylonH * 0.42, pz - sz * 0.045 * S],
          [sx * (L.frameW * 0.5 - 0.055 * S), L.frameTopY - 0.022 * S, sz * (L.frameD * 0.5 - 0.055 * S)],
          0.012 * S,
          matIron,
          { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    pylonBaseGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCapGeo.dispose();
    pylonGemGeo.dispose();
  }

  const buttonPivot = markNamedPart(mountPivotAtLocal('button_plate_pivot', animGroup, [0, L.restPlateBaseY, 0], {
    role: 'pressure_plate',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    rotationMode: 'linear',
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const buttonOffset = makeOffsetGroup(buttonPivot, 'button_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressAmount * L.pressTravel, 0]
  });

  let plateGeo;
  if (plateStyle === 'octagonal_seal') {
    const octPts = [];
    const rOct = L.rPlate * 1.04;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      octPts.push([Math.cos(a) * rOct, Math.sin(a) * rOct]);
    }
    plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plateH, 0.016 * S, {
      axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
  } else if (plateStyle === 'ancient_round') {
    const rDisc = L.rPlate * 0.98;
    const hHalf = L.plateH * 0.5;
    plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -hHalf],
      [rDisc * 0.96, -hHalf],
      [rDisc, -hHalf + 0.016 * S],
      [rDisc * 0.98, hHalf - 0.022 * S],
      [rDisc * 0.90, hHalf],
      [0, hHalf]
    ], 24));
  } else {
    plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateW, 0.024 * S, {
      segments: 2, smoothness: 2.35, taper: 0.96, taperAnchor: 'bottom'
    }));
  }

  const plateMesh = markNamedPart(makeMesh('stone_button_plate', plateGeo, matStonePlate));
  plateMesh.position.set(0, L.plateH * 0.5, 0);
  buttonOffset.add(plateMesh);
  plateGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.84, 0.026 * S, L.plateW * 0.84, 0.010 * S, 2, 2.5));
  const collarMesh = makeMesh('button_under_collar', collarGeo, matIron);
  collarMesh.position.set(0, -0.008 * S, 0);
  buttonOffset.add(collarMesh);
  collarGeo.dispose();

  const studDist = plateStyle === 'chiseled_square' ? L.plateW * 0.41 : L.rPlate * 0.78;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`plate_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      const angOff = plateStyle === 'chiseled_square' ? 1.0 : 0.707;
      stud.position.set(sx * studDist * angOff, L.plateH - 0.002 * S, sz * studDist * angOff);
      buttonOffset.add(stud);
    }
  }
  rivetGeo.dispose();

  const decalDiameter = L.plateW * (plateStyle === 'ancient_round' ? 0.76 : 0.72);
  mountSurfaceDecal('button_rune_decal', plateMesh, matRuneDecal, [decalDiameter, decalDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: buttonOffset
  });

  addSocket('top_stack', buttonOffset, [0, L.plateH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', corePivot, [0, 0, L.rGem], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_button_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(buttonOffset, {
    name: 'col_button_plate',
    type: 'box',
    parentNode: buttonOffset,
    layer: 'mechanism'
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