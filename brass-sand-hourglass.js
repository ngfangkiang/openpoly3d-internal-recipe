// Asset: brass_sand_hourglass | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'brass_sand_hourglass',
  name: 'Brass Sand Hourglass',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'placeable_tabletop',
    'rotatable_mechanism',
    'timekeeper_prop',
    'customizable_colorway'
  ],
  sceneTags: ['dungeon', 'hourglass', 'timepiece', 'arcane', 'alchemist', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown finial apex for small arcane runes, seals, or status VFX',
    vfx_origin: 'Center waist pinch of the glass bulb for temporal sand-flow or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'obsidian_arcane', 'alabaster_scholar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    pillarCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 4,
      step: 1
    },
    hasGimbalCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sandProgress: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.10,
      max: 0.90,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass Gimbal Hourglass',
      values: {
        colorway: 'royal_brass',
        accentColor: '',
        scale: 1.0,
        pillarCount: 4,
        hasGimbalCradle: true,
        sandProgress: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Pocket Scholar Timer',
      values: {
        colorway: 'alabaster_scholar',
        accentColor: '',
        scale: 0.75,
        pillarCount: 3,
        hasGimbalCradle: false,
        sandProgress: 0.15,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Alchemist Chronometer',
      values: {
        colorway: 'royal_brass',
        accentColor: '#FF9E2C',
        scale: 1.35,
        pillarCount: 4,
        hasGimbalCradle: true,
        sandProgress: 0.70,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Arcane Temporal Relic',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '#00E5FF',
        scale: 1.10,
        pillarCount: 4,
        hasGimbalCradle: true,
        sandProgress: 0.50,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tri-Pillar Tabletop Glass',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '#FF3B6B',
        scale: 1.0,
        pillarCount: 3,
        hasGimbalCradle: false,
        sandProgress: 0.85,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arcane_astrolabe_orrery',
    'alchemist_potion_rack',
    'brass_candle_candelabra',
    'wax_sealed_spell_tome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'obsidian_arcane', 'alabaster_scholar'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const pillarCount = clampInt(options.pillarCount, 3, 4, 4);
  const hasGimbalCradle = options.hasGimbalCradle !== undefined ? Boolean(options.hasGimbalCradle) : true;
  const sandProgress = clamp(options.sandProgress, 0.10, 0.90, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    scale: scaleVal,
    pillarCount,
    hasGimbalCradle,
    sandProgress,
    nightMode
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
    royal_brass: {
      wood: '#7A4B2A',
      brass: '#D4A24C',
      iron: '#3A414A',
      velvet: '#8F2938',
      sand: '#E8C574',
      gem: '#FF9E2C',
      glass: '#B8E8FA'
    },
    obsidian_arcane: {
      wood: '#333642',
      brass: '#A9B4C2',
      iron: '#252A34',
      velvet: '#32487A',
      sand: '#7AE7FF',
      gem: '#00E5FF',
      glass: '#A4DCF5'
    },
    alabaster_scholar: {
      wood: '#C8B8A2',
      brass: '#C99846',
      iron: '#4E463F',
      velvet: '#2E6B52',
      sand: '#E4B76A',
      gem: '#3FB950',
      glass: '#C7EEFC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);
  const sandHex = accentColor ? resolveHex(accentColor, pal.sand) : pal.sand;

  const S = scaleVal;
  const footH = 0.024 * S;
  const plinthH = 0.068 * S;
  const plinthTopY = footH + plinthH;
  const rPlinthBot = 0.215 * S;
  const rPlinthTop = 0.175 * S;
  const frameHalfH = 0.215 * S;
  const capThick = 0.036 * S;
  const rCapOuter = 0.148 * S;
  const rPillarRing = 0.118 * S;
  const rPillar = 0.014 * S;
  const bulbHalfH = frameHalfH - capThick + 0.010 * S;
  const rBulbMax = 0.092 * S;
  const rWaist = 0.017 * S;
  const finialH = 0.056 * S;
  const swingRadius = Math.hypot(rCapOuter, frameHalfH + finialH * 0.55);
  const centerY = hasGimbalCradle ? (plinthTopY + swingRadius + 0.018 * S) : frameHalfH;
  const yokeHalfW = rCapOuter + 0.042 * S;
  const rTrunnion = 0.026 * S;

  const L = strictLayout({
    S,
    footH,
    plinthH,
    plinthTopY,
    rPlinthBot,
    rPlinthTop,
    frameHalfH,
    capThick,
    rCapOuter,
    rPillarRing,
    rPillar,
    bulbHalfH,
    rBulbMax,
    rWaist,
    finialH,
    swingRadius,
    centerY,
    yokeHalfW,
    rTrunnion,
    pillarCount,
    hasGimbalCradle
  });

  const matWood = makeMat('mat_hourglass_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_hourglass_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_hourglass_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_hourglass_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth'
  });
  const matGlass = makeMat('mat_hourglass_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matSand = makeMat('mat_hourglass_sand', 'emissive_core', {
    color: sandHex,
    roughness: 0.54,
    metalness: 0.06,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_hourglass_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    const sHex = applied.accentColor ? rHex(applied.accentColor, p.sand) : p.sand;
    if (matByName.mat_hourglass_wood) matByName.mat_hourglass_wood.color.set(p.wood);
    if (matByName.mat_hourglass_brass) matByName.mat_hourglass_brass.color.set(p.brass);
    if (matByName.mat_hourglass_iron) matByName.mat_hourglass_iron.color.set(p.iron);
    if (matByName.mat_hourglass_velvet) matByName.mat_hourglass_velvet.color.set(p.velvet);
    if (matByName.mat_hourglass_glass) matByName.mat_hourglass_glass.color.set(p.glass);
    if (matByName.mat_hourglass_sand) {
      matByName.mat_hourglass_sand.color.set(sHex);
      setDayEmissive(matByName.mat_hourglass_sand, gHex, 0.12);
      setNightEmissive(matByName.mat_hourglass_sand, gHex, 1.15);
    }
    if (matByName.mat_hourglass_gem) {
      matByName.mat_hourglass_gem.color.set(gHex);
      setDayEmissive(matByName.mat_hourglass_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_hourglass_gem, gHex, 1.45);
    }
  });

  // --- A. Optional Gimbal Plinth & Yoke Cradle ---
  if (L.hasGimbalCradle) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinthBot * 0.96, 0],
      [L.rPlinthBot, L.plinthH * 0.14],
      [L.rPlinthBot * 0.98, L.plinthH * 0.34],
      [L.rPlinthTop * 1.07, L.plinthH * 0.56],
      [L.rPlinthTop * 1.04, L.plinthH * 0.80],
      [L.rPlinthTop, L.plinthH],
      [0, L.plinthH]
    ], 28);
    const plinthMesh = markNamedPart(makeMesh('hourglass_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPlinthBot * 1.025, 0],
      [L.rPlinthBot * 1.032, L.plinthH * 0.18],
      [L.rPlinthBot * 1.005, L.plinthH * 0.24],
      [0, L.plinthH * 0.24]
    ], 28));
    const skirtMesh = makeMesh('plinth_brass_skirt', skirtGeo, matBrass);
    skirtMesh.position.set(0, L.footH - 0.002 * S, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const velvetPadGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinthTop * 0.84, 0],
      [L.rPlinthTop * 0.82, 0.009 * S],
      [0, 0.009 * S]
    ], 24);
    const velvetPad = makeMesh('plinth_velvet_pad', velvetPadGeo, matVelvet);
    velvetPad.position.set(0, L.plinthTopY - 0.002 * S, 0);
    animGroup.add(velvetPad);
    velvetPadGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_hourglass_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#261D18';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const r0 = i % 3 === 0 ? rad * 0.48 : rad * 0.62;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
        ctx2d.lineTo(cx + Math.cos(ang) * (rad * 0.88), cy + Math.sin(ang) * (rad * 0.88));
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });
    const dialDiam = L.rPlinthTop * 1.46;
    mountSurfaceDecal('plinth_compass_dial', velvetPad, matDialDecal, [dialDiam, dialDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.032 * S, L.footH * 0.55],
      [0.026 * S, L.footH + 0.008 * S],
      [0, L.footH + 0.008 * S]
    ], 14));
    for (let i = 0; i < 4; i++) {
      const ang = (i * 0.5 + 0.25) * Math.PI;
      const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matIron);
      foot.position.set(Math.cos(ang) * (L.rPlinthBot * 0.80), 0, Math.sin(ang) * (L.rPlinthBot * 0.80));
      animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.5));
    const plaqueMesh = makeMesh('plinth_nameplate', plaqueGeo, matBrass);
    plaqueMesh.position.set(0, L.footH + L.plinthH * 0.52, L.rPlinthBot * 0.96);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_hourglass_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2016';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B25A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F6D788';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHRONOS', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('plinth_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.098 * S, 0.024 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const trunnionHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [L.rTrunnion * 0.78, -0.022 * S],
      [L.rTrunnion, -0.008 * S],
      [L.rTrunnion, 0.012 * S],
      [L.rTrunnion * 0.65, 0.028 * S],
      [0, 0.028 * S]
    ], 16));
    const knobWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTrunnion * 0.95, 0],
      [L.rTrunnion * 1.15, 0.008 * S],
      [L.rTrunnion * 0.95, 0.018 * S],
      [0, 0.018 * S]
    ], 16));
    const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armPts = [
        [sx * (L.rPlinthTop * 0.78), L.plinthTopY - 0.012 * S, 0],
        [sx * (L.rPlinthTop * 1.06), L.plinthTopY + 0.045 * S, 0],
        [sx * (L.yokeHalfW + 0.012 * S), L.plinthTopY + (L.centerY - L.plinthTopY) * 0.48, 0],
        [sx * L.yokeHalfW, L.centerY, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.018 * S], 16, 10, {
        profile: 'd_trim',
        aspect: 1.25,
        normalHint: [0, 0, 1]
      });
      const armMesh = markNamedPart(makeMesh(`yoke_arm_${tag}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const hub = makeMesh(`trunnion_hub_${tag}`, trunnionHubGeo, matIron);
      hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      hub.position.set(sx * L.yokeHalfW, L.centerY, 0);
      animGroup.add(hub);

      const knob = makeMesh(`trunnion_knob_${tag}`, knobWheelGeo, matBrass);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sx * (L.yokeHalfW + 0.022 * S), L.centerY, 0);
      animGroup.add(knob);

      const sGem = makeMesh(`trunnion_gem_${tag}`, sideGemGeo, matGem, false);
      sGem.position.set(sx * (L.yokeHalfW + 0.042 * S), L.centerY, 0);
      animGroup.add(sGem);
    }
    trunnionHubGeo.dispose();
    knobWheelGeo.dispose();
    sideGemGeo.dispose();
  }

  // --- B. Articulated Rotary Hourglass Assembly (Zeroed Rest Pose) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, 0], {
    role: 'hourglass_flip',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-180, 180] }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_rest_offset', { rot: [0, 0, 0] });

  // Turned Wood End Caps + Brass Crown Bezels + Bulb Seat Collars
  const capWoodGeo = makeLatheProfile([
    [0, 0],
    [L.rCapOuter * 0.94, 0],
    [L.rCapOuter, L.capThick * 0.28],
    [L.rCapOuter * 0.96, L.capThick * 0.72],
    [L.rCapOuter * 0.86, L.capThick],
    [0, L.capThick]
  ], 26);
  const capBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCapOuter * 1.03, 0],
    [L.rCapOuter * 1.045, L.capThick * 0.34],
    [L.rCapOuter * 0.99, L.capThick * 0.52],
    [0, L.capThick * 0.52]
  ], 26));
  const bulbSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBulbMax * 0.72, 0],
    [L.rBulbMax * 0.64, 0.020 * S],
    [L.rBulbMax * 0.52, 0.026 * S],
    [0, 0.026 * S]
  ], 22));

  for (const sy of [-1, 1]) {
    const tag = sy > 0 ? 'top' : 'bot';
    const capWood = markNamedPart(makeMesh(`hourglass_cap_${tag}`, capWoodGeo, matWood));
    capWood.position.set(0, sy > 0 ? (L.frameHalfH - L.capThick) : -L.frameHalfH, 0);
    if (sy > 0) {
      capWood.rotation.x = Math.PI;
      capWood.position.y = L.frameHalfH;
    }
    rotorOffset.add(capWood);

    const bezel = makeMesh(`hourglass_bezel_${tag}`, capBezelGeo, matBrass);
    bezel.position.set(0, sy > 0 ? (L.frameHalfH - L.capThick * 0.48) : (-L.frameHalfH + L.capThick * 0.16), 0);
    rotorOffset.add(bezel);

    const seat = makeMesh(`bulb_seat_${tag}`, bulbSeatGeo, matBrass);
    if (sy > 0) {
      seat.rotation.x = Math.PI;
      seat.position.set(0, L.frameHalfH - L.capThick + 0.004 * S, 0);
    } else {
      seat.position.set(0, -L.frameHalfH + L.capThick - 0.004 * S, 0);
    }
    rotorOffset.add(seat);
  }
  capWoodGeo.dispose();
  capBezelGeo.dispose();
  bulbSeatGeo.dispose();

  // Turned Baluster Pillars & Acorn Finials
  const pillarSpan = (L.frameHalfH - L.capThick) * 2 + 0.024 * S;
  const halfSpan = pillarSpan * 0.5;
  const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfSpan],
    [L.rPillar * 1.45, -halfSpan],
    [L.rPillar * 1.35, -halfSpan * 0.84],
    [L.rPillar * 0.86, -halfSpan * 0.68],
    [L.rPillar * 1.08, -halfSpan * 0.34],
    [L.rPillar * 0.78, -halfSpan * 0.14],
    [L.rPillar * 1.42, 0],
    [L.rPillar * 0.78, halfSpan * 0.14],
    [L.rPillar * 1.08, halfSpan * 0.34],
    [L.rPillar * 0.86, halfSpan * 0.68],
    [L.rPillar * 1.35, halfSpan * 0.84],
    [L.rPillar * 1.45, halfSpan],
    [0, halfSpan]
  ], 14));
  const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPillar * 1.35, 0],
    [L.rPillar * 1.45, 0.010 * S],
    [L.rPillar * 0.85, 0.024 * S],
    [0, 0.030 * S]
  ], 12));

  const pillarAngles = [];
  for (let i = 0; i < L.pillarCount; i++) {
    const ang = (i / L.pillarCount) * Math.PI * 2 + (L.pillarCount === 4 ? Math.PI * 0.25 : Math.PI * 0.5);
    pillarAngles.push(ang);
    const px = Math.cos(ang) * L.rPillarRing;
    const pz = Math.sin(ang) * L.rPillarRing;

    const pillar = markNamedPart(makeMesh(`hourglass_pillar_${i + 1}`, pillarGeo, matBrass));
    pillar.position.set(px, 0, pz);
    rotorOffset.add(pillar);

    const topAcorn = makeMesh(`pillar_finial_top_${i + 1}`, acornGeo, matBrass);
    topAcorn.position.set(px, L.frameHalfH - 0.004 * S, pz);
    rotorOffset.add(topAcorn);

    if (L.hasGimbalCradle) {
      const botAcorn = makeMesh(`pillar_finial_bot_${i + 1}`, acornGeo, matBrass);
      botAcorn.rotation.x = Math.PI;
      botAcorn.position.set(px, -L.frameHalfH + 0.004 * S, pz);
      rotorOffset.add(botAcorn);
    }
  }
  pillarGeo.dispose();
  acornGeo.dispose();

  // Equatorial Brass Collar & Radial Ties (Plus Trunnion Axles when Gimbal Active)
  const eqRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rPillarRing, 0.011 * S, 10, 28));
  const eqRing = markNamedPart(makeMesh('hourglass_equator_ring', eqRingGeo, matBrass));
  eqRing.rotation.x = Math.PI * 0.5;
  rotorOffset.add(eqRing);
  eqRingGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rWaist + 0.009 * S, 0.007 * S, 8, 20));
  const waistBand = makeMesh('glass_waist_collar', waistBandGeo, matIron);
  waistBand.rotation.x = Math.PI * 0.5;
  rotorOffset.add(waistBand);
  waistBandGeo.dispose();

  for (let i = 0; i < pillarAngles.length; i++) {
    const ang = pillarAngles[i];
    const pInner = [Math.cos(ang) * (L.rWaist + 0.009 * S), 0, Math.sin(ang) * (L.rWaist + 0.009 * S)];
    const pOuter = [Math.cos(ang) * L.rPillarRing, 0, Math.sin(ang) * L.rPillarRing];
    makeStrutBetween(`waist_tie_${i + 1}`, pInner, pOuter, 0.0055 * S, matIron, {
      embed: 0.008 * S,
      radialSeg: 8,
      parent: rotorOffset
    });
  }

  if (L.hasGimbalCradle) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `trunnion_axle_${tag}`,
        [sx * L.rPillarRing, 0, 0],
        [sx * L.yokeHalfW, 0, 0],
        0.011 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 10, parent: rotorOffset }
      );
    }
  }

  // Crown Finial Spire & Focus Gem
  const crownSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.016 * S, 0.026 * S],
    [0.022 * S, 0.036 * S],
    [0.009 * S, L.finialH],
    [0, L.finialH]
  ], 16));
  const crownSpire = markNamedPart(makeMesh('crown_finial_spire', crownSpireGeo, matBrass));
  crownSpire.position.set(0, L.frameHalfH - 0.004 * S, 0);
  rotorOffset.add(crownSpire);
  crownSpireGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const crownGem = markNamedPart(makeMesh('crown_focus_gem', crownGemGeo, matGem, false));
  crownGem.position.set(0, L.frameHalfH + L.finialH + 0.012 * S, 0);
  rotorOffset.add(crownGem);
  crownGemGeo.dispose();

  if (L.hasGimbalCradle) {
    const botPendantGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.018 * S, 0.018 * S],
      [0, 0.036 * S]
    ], 14));
    const botPendant = makeMesh('bottom_finial_pendant', botPendantGeo, matBrass);
    botPendant.rotation.x = Math.PI;
    botPendant.position.set(0, -L.frameHalfH + 0.004 * S, 0);
    rotorOffset.add(botPendant);
    botPendantGeo.dispose();
  }

  // --- C. Energy Core Sand Volumes & Hand-Blown Glass Vessel ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorOffset, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const evalBulbRadius = (absY) => {
    const u = Math.min(1, Math.max(0, absY / L.bulbHalfH));
    if (u < 0.12) {
      const t = u / 0.12;
      return L.rWaist + (L.rBulbMax * 0.24 - L.rWaist) * t * t;
    }
    const bell = Math.sin(((u - 0.08) / 0.92) * Math.PI * 0.88);
    return Math.max(L.rWaist, L.rBulbMax * (0.20 + 0.80 * Math.pow(Math.max(0, bell), 0.78)));
  };

  // Lower Sand Mound (height driven by sandProgress)
  const sandFloorY = -L.bulbHalfH + 0.014 * S;
  const lowerSandMaxH = L.bulbHalfH * 0.72;
  const lowerSandH = Math.max(0.026 * S, lowerSandMaxH * sandProgress);
  const lowerApexY = sandFloorY + lowerSandH;
  const lowerRimY = sandFloorY + lowerSandH * 0.56;
  const rLowerBase = Math.max(0.022 * S, evalBulbRadius(Math.abs(sandFloorY)) - 0.009 * S);
  const rLowerRim = Math.max(0.020 * S, evalBulbRadius(Math.abs(lowerRimY)) - 0.009 * S);

  const lowerSandGeo = makeLatheProfile([
    [0, sandFloorY],
    [rLowerBase, sandFloorY],
    [Math.max(rLowerBase, rLowerRim), sandFloorY + lowerSandH * 0.28],
    [rLowerRim * 0.96, lowerRimY],
    [rLowerRim * 0.42, sandFloorY + lowerSandH * 0.82],
    [0, lowerApexY]
  ], 22);
  const lowerSandMesh = markNamedPart(makeMesh('sand_lower_mound', lowerSandGeo, matSand, false));
  corePivot.add(lowerSandMesh);
  lowerSandGeo.dispose();

  // Upper Sand Funnel (height driven by 1 - sandProgress)
  const upperFrac = 1.0 - sandProgress;
  const upperStartY = 0.010 * S;
  const upperSandH = Math.max(0.024 * S, L.bulbHalfH * 0.68 * upperFrac);
  const upperTopY = upperStartY + upperSandH;
  const upperMidY = upperStartY + upperSandH * 0.52;
  const rUpperMid = Math.max(0.018 * S, evalBulbRadius(upperMidY) - 0.009 * S);
  const rUpperTop = Math.max(0.022 * S, evalBulbRadius(upperTopY) - 0.009 * S);

  const upperSandGeo = makeLatheProfile([
    [0, upperStartY],
    [Math.max(0.008 * S, L.rWaist - 0.007 * S), upperStartY + 0.006 * S],
    [rUpperMid, upperMidY],
    [rUpperTop, upperTopY],
    [rUpperTop * 0.48, upperTopY - 0.008 * S],
    [0, upperTopY - 0.018 * S]
  ], 22);
  const upperSandMesh = markNamedPart(makeMesh('sand_upper_funnel', upperSandGeo, matSand, false));
  corePivot.add(upperSandMesh);
  upperSandGeo.dispose();

  // Falling Sand Stream
  const streamTopY = upperStartY + 0.008 * S;
  const streamBotY = lowerApexY - 0.010 * S;
  const streamGeo = makeLatheProfile([
    [0, streamBotY],
    [0.0052 * S, streamBotY],
    [0.0036 * S, (streamBotY + streamTopY) * 0.5],
    [0.0046 * S, streamTopY],
    [0, streamTopY]
  ], 10);
  const streamMesh = markNamedPart(makeMesh('sand_falling_stream', streamGeo, matSand, false));
  corePivot.add(streamMesh);
  streamGeo.dispose();

  // Continuous Double-Bulb Glass Vessel
  const glassPts = [[0, -L.bulbHalfH]];
  const stepsHalf = 11;
  for (let i = 0; i <= stepsHalf; i++) {
    const y = -L.bulbHalfH + (i / stepsHalf) * L.bulbHalfH;
    glassPts.push([evalBulbRadius(Math.abs(y)), y]);
  }
  for (let i = 1; i <= stepsHalf; i++) {
    const y = (i / stepsHalf) * L.bulbHalfH;
    glassPts.push([evalBulbRadius(y), y]);
  }
  glassPts.push([0, L.bulbHalfH]);

  const glassGeo = makeLatheProfile(glassPts, 28);
  const glassMesh = markNamedPart(makeMesh('hourglass_glass_bulb', glassGeo, matGlass, false));
  rotorOffset.add(glassMesh);
  glassGeo.dispose();

  // --- D. Sockets & Analytical Colliders ---
  addSocket('top_stack', rotorOffset, [0, L.frameHalfH + L.finialH + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_hourglass_body',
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