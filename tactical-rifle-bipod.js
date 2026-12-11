// Asset: tactical_rifle_bipod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Modular articulated tactical rifle bipod with Picatinny QD rail clamp, folding notched legs, telescoping extensions, and swappable feet.
export const meta = {
  id: 'tactical_rifle_bipod',
  name: 'Tactical Rifle Bipod',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'weapon_attachment', 'foldable_legs', 'telescoping_height'],
  sceneTags: ['tactical', 'bipod', 'rifle', 'attachment', 'military', 'weapon_mod', 'loot', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center mass pickup anchor for inventory and world loot collection',
    underbarrel_slot: 'Top Picatinny 1913 QD rail clamp interface for mounting onto rifle handguards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_black',
      options: ['matte_black', 'flat_dark_earth', 'od_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    legExtension: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    footType: {
      type: 'select',
      group: 'structure',
      default: 'rubber_pad',
      options: ['rubber_pad', 'spiked_claw']
    },
    hasSpringCoils: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spec-Ops Standard',
      values: { colorway: 'matte_black', accentColor: '', legExtension: 0.50, footType: 'rubber_pad', hasSpringCoils: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low-Profile Prone',
      values: { colorway: 'od_tactical', accentColor: '', legExtension: 0.0, footType: 'rubber_pad', hasSpringCoils: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Sniper Claw',
      values: { colorway: 'flat_dark_earth', accentColor: '', legExtension: 1.0, footType: 'spiked_claw', hasSpringCoils: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night-Ops Tritium',
      values: { colorway: 'matte_black', accentColor: '#00E5FF', legExtension: 0.60, footType: 'spiked_claw', hasSpringCoils: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ultralight Field',
      values: { colorway: 'flat_dark_earth', accentColor: '#FF9E2C', legExtension: 0.30, footType: 'spiked_claw', hasSpringCoils: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_reflex_optic',
    'rifle_suppressor_module',
    'angled_foregrip_attachment',
    'ammunition_field_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeRecessedPanel, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_black', 'flat_dark_earth', 'od_tactical'], 'matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const legExtension = clamp(options.legExtension, 0.0, 1.0, 0.50);
  const footType = pick(options.footType, ['rubber_pad', 'spiked_claw'], 'rubber_pad');
  const hasSpringCoils = options.hasSpringCoils !== undefined ? Boolean(options.hasSpringCoils) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, legExtension, footType, hasSpringCoils, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup',
    sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
  });

  const PALETTES = {
    matte_black:     { body: '#323842', dark: '#232830', steel: '#B4C0CC', rubber: '#1F2329', brass: '#D4A24C', glow: '#39FF14' },
    flat_dark_earth: { body: '#9B8263', dark: '#544636', steel: '#B8C2CC', rubber: '#282420', brass: '#D8A852', glow: '#FF9E2C' },
    od_tactical:     { body: '#4D5D46', dark: '#2E382A', steel: '#AEB9C4', rubber: '#222622', brass: '#CFA04A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const splayRad = 26 * (Math.PI / 180);
  const upperLen = 0.185 * S;
  const maxSlide = 0.095 * S;
  const innerStickout = 0.045 * S;
  const footH = footType === 'spiked_claw' ? 0.044 * S : 0.040 * S;
  const totalLegLen = upperLen + legExtension * maxSlide + innerStickout + footH;
  const hingeY = totalLegLen * Math.cos(splayRad);

  const L = strictLayout({
    S,
    splayRad,
    clampW: 0.082 * S,
    clampH: 0.042 * S,
    clampD: 0.135 * S,
    yokeW: 0.138 * S,
    yokeH: 0.056 * S,
    yokeD: 0.088 * S,
    hingeX: 0.058 * S,
    hingeY,
    yokeY: hingeY + 0.016 * S,
    clampY: hingeY + 0.062 * S,
    upperLen,
    maxSlide,
    innerStickout,
    footH,
    rUpper: 0.022 * S,
    rInner: 0.0155 * S,
    rKnob: 0.024 * S,
    rFoot: 0.032 * S,
    rSpring: 0.0085 * S,
    rPin: 0.0075 * S
  });

  const matBody = makeMat('mat_bipod_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_bipod_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_bipod_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_bipod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_bipod_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTritium = makeMat('mat_bipod_tritium', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bipod_body) matByName.mat_bipod_body.color.set(p.body);
    if (matByName.mat_bipod_dark) matByName.mat_bipod_dark.color.set(p.dark);
    if (matByName.mat_bipod_steel) matByName.mat_bipod_steel.color.set(p.steel);
    if (matByName.mat_bipod_rubber) matByName.mat_bipod_rubber.color.set(p.rubber);
    if (matByName.mat_bipod_brass) matByName.mat_bipod_brass.color.set(p.brass);
    if (matByName.mat_bipod_tritium) {
      matByName.mat_bipod_tritium.color.set(gHex);
      setDayEmissive(matByName.mat_bipod_tritium, gHex, 0.28);
      setNightEmissive(matByName.mat_bipod_tritium, gHex, 1.45);
    }
  });

  // 1. Top Picatinny 1913 QD Rail Clamp & Upper Cradle
  const cw = L.clampW * 0.5;
  const ch = L.clampH * 0.5;
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-cw * 0.88, -ch], [cw * 0.88, -ch], [cw, -ch * 0.15],
    [cw, ch * 0.92], [cw * 0.62, ch], [cw * 0.52, ch * 0.42],
    [-cw * 0.52, ch * 0.42], [-cw * 0.62, ch], [-cw, ch * 0.92], [-cw, -ch * 0.15]
  ], L.clampD, 0.0045 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
  const clampMesh = markNamedPart(makeMesh('bipod_rail_clamp', clampGeo, matBody));
  clampMesh.position.set(0, L.clampY, 0);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clampW * 0.54, 0.012 * S, 0.016 * S, 0.0025 * S, 1, 2.6));
  for (const [idx, lz] of [-0.042 * S, 0, 0.042 * S].entries()) {
    const lug = makeMesh(`bipod_rail_lug_${idx + 1}`, lugGeo, matSteel);
    lug.position.set(0, L.clampY + ch * 0.58, lz);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const padGeo = makeRoundedBox(L.clampW * 0.46, 0.008 * S, L.clampD * 0.84, 0.002 * S, 1, 2.4);
  const railPad = makeMesh('bipod_rail_rubber_pad', padGeo, matRubber);
  railPad.position.set(0, L.clampY + ch * 0.36, 0);
  animGroup.add(railPad);
  padGeo.dispose();

  // Asymmetric QD Throw Lever (+X left side) & Knurled Tension Nut (-X right side)
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, -0.011 * S], [0.056 * S, -0.013 * S], [0.068 * S, 0.0],
    [0.056 * S, 0.013 * S], [-0.012 * S, 0.011 * S]
  ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
  const qdLever = markNamedPart(makeMesh('bipod_qd_lever', leverGeo, matDark));
  qdLever.position.set(cw + 0.010 * S, L.clampY - 0.002 * S, -0.006 * S);
  qdLever.rotation.y = 0.18;
  animGroup.add(qdLever);
  leverGeo.dispose();

  const leverPinGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rPin * 1.15, -0.016 * S], [L.rPin * 1.15, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const leverPin = makeMesh('bipod_qd_cam_pin', leverPinGeo, matBrass);
  leverPin.rotation.z = Math.PI * 0.5;
  leverPin.position.set(cw + 0.004 * S, L.clampY - 0.002 * S, -0.006 * S);
  animGroup.add(leverPin);
  leverPinGeo.dispose();

  const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPin * 1.6, 0], [L.rPin * 2.1, 0.004 * S], [L.rPin * 2.1, 0.016 * S],
    [L.rPin * 1.5, 0.020 * S], [0, 0.020 * S]
  ], 12));
  const clampNut = markNamedPart(makeMesh('bipod_clamp_tension_nut', nutGeo, matDark));
  clampNut.rotation.z = Math.PI * 0.5;
  clampNut.position.set(-cw + 0.002 * S, L.clampY - 0.002 * S, -0.006 * S);
  animGroup.add(clampNut);
  nutGeo.dispose();

  // 2. Central Swivel / Cant Yoke Housing & Rear Cant Lock Knob
  const cantPivot = markNamedPart(mountPivotAtLocal('cant_pivot', animGroup, [0, L.yokeY, 0], {
    role: 'cant_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-18, 18], z: [-15, 15] }
  }));

  const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.028 * S], [0.032 * S, 0.034 * S], [0, 0.034 * S]
  ], 14));
  const neckTrunnion = makeMesh('bipod_cant_neck', neckGeo, matSteel);
  neckTrunnion.position.set(0, L.yokeH * 0.34, 0);
  cantPivot.add(neckTrunnion);
  neckGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.011 * S, 2, 2.55, 0.92), 0.14);
  const yokeMesh = markNamedPart(makeMesh('bipod_yoke_chassis', yokeGeo, matBody));
  cantPivot.add(yokeMesh);
  yokeGeo.dispose();

  // Front recessed spec plate + 256x128 tactical serial decal
  const frontBayGeo = makeRecessedPanel(L.yokeW * 0.56, L.yokeH * 0.64, 0.016 * S, 0.006 * S, 0.006 * S, 0.0025 * S, { upAxis: '+z' });
  const frontBay = makeMesh('bipod_front_recess', frontBayGeo, matDark);
  frontBay.position.set(0, 0, L.yokeD * 0.5 + 0.002 * S);
  cantPivot.add(frontBay);
  frontBayGeo.dispose();

  const specDecalMat = makeCanvasDecal('mat_bipod_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BPD-7 // QD', w * 0.5, h * 0.48, w - 24);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MIL-STD-1913', w * 0.5, h * 0.78, w - 24);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });
  mountSurfaceDecal('bipod_front_spec_decal', frontBay, specDecalMat, [L.yokeW * 0.44, L.yokeH * 0.46], {
    face: '+z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.003 * S, parent: cantPivot
  });

  // Rear Cant Tension Knob (-Z back-3/4 focal hardware) + Tritium Level Vial
  const cantStemGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const cantStem = makeMesh('bipod_cant_stem', cantStemGeo, matSteel);
  cantStem.rotation.x = -Math.PI * 0.5;
  cantStem.position.set(0, -0.002 * S, -L.yokeD * 0.5 + 0.004 * S);
  cantPivot.add(cantStem);
  cantStemGeo.dispose();

  const knobCogPts = makeCogPoints(12, L.rKnob, L.rKnob * 0.84, 0.46);
  const cantKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knobCogPts, 0.024 * S, 0.0035 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2
  }), 0.14);
  const cantKnob = markNamedPart(makeMesh('bipod_cant_tension_knob', cantKnobGeo, matDark));
  cantKnob.position.set(0, -0.002 * S, -L.yokeD * 0.5 - 0.030 * S);
  cantPivot.add(cantKnob);
  cantKnobGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.46, 0], [L.rKnob * 0.38, 0.007 * S], [0, 0.007 * S]
  ], 12);
  const knobCap = makeMesh('bipod_cant_knob_cap', knobCapGeo, matBrass);
  knobCap.rotation.x = -Math.PI * 0.5;
  knobCap.position.set(0, -0.002 * S, -L.yokeD * 0.5 - 0.041 * S);
  cantPivot.add(knobCap);
  knobCapGeo.dispose();

  const vialFrameGeo = makeRoundedBox(0.038 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const vialFrame = makeMesh('bipod_level_housing', vialFrameGeo, matDark);
  vialFrame.position.set(0, L.yokeH * 0.46, -L.yokeD * 0.46);
  cantPivot.add(vialFrame);
  vialFrameGeo.dispose();

  const vialGeo = makeLatheProfile([
    [0, -0.014 * S], [0.0042 * S, -0.014 * S], [0.0042 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const tritiumVial = markNamedPart(makeMesh('bipod_tritium_level', vialGeo, matTritium, false));
  tritiumVial.rotation.z = Math.PI * 0.5;
  tritiumVial.position.set(0, L.yokeH * 0.48, -L.yokeD * 0.47);
  cantPivot.add(tritiumVial);
  vialGeo.dispose();

  // 3. Shared Geometries for Twin Folding & Telescoping Legs
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.056 * S, 0.009 * S, 2, 2.5), 0.14);
  const detentBtnGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.010 * S], [0.010 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const upperTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.012 * S], [L.rUpper * 1.16, 0.012 * S], [L.rUpper * 1.16, -0.016 * S],
    [L.rUpper, -0.022 * S], [L.rUpper, -L.upperLen * 0.36],
    [L.rUpper * 0.88, -L.upperLen * 0.39], [L.rUpper * 0.88, -L.upperLen * 0.43],
    [L.rUpper, -L.upperLen * 0.46], [L.rUpper, -L.upperLen * 0.64],
    [L.rUpper * 0.88, -L.upperLen * 0.67], [L.rUpper * 0.88, -L.upperLen * 0.71],
    [L.rUpper, -L.upperLen * 0.74], [L.rUpper, -L.upperLen + 0.016 * S],
    [L.rUpper * 1.22, -L.upperLen + 0.012 * S], [L.rUpper * 1.22, -L.upperLen],
    [0, -L.upperLen]
  ], 16), 0.12);

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.032 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5));

  const innerOverlap = L.maxSlide + 0.032 * S;
  const innerShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, innerOverlap], [L.rInner, innerOverlap], [L.rInner, -L.innerStickout * 0.15],
    [L.rInner * 0.86, -L.innerStickout * 0.22], [L.rInner * 0.86, -L.innerStickout * 0.34],
    [L.rInner, -L.innerStickout * 0.40], [L.rInner, -L.innerStickout * 0.65],
    [L.rInner * 0.86, -L.innerStickout * 0.72], [L.rInner * 0.86, -L.innerStickout * 0.84],
    [L.rInner, -L.innerStickout * 0.90], [L.rInner, -L.innerStickout - 0.006 * S],
    [0, -L.innerStickout - 0.006 * S]
  ], 14), 0.10);

  const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.008 * S], [L.rInner * 1.38, 0.008 * S], [L.rInner * 1.48, -0.006 * S],
    [L.rInner * 1.32, -0.016 * S], [0, -0.016 * S]
  ], 14));

  let rubberBootGeo = null;
  let rubberTreadGeo = null;
  let clawHubGeo = null;
  let clawSpikeGeo = null;
  let centerSpikeGeo = null;

  if (footType === 'rubber_pad') {
    rubberBootGeo = makeLatheProfile([
      [0, 0.004 * S], [L.rInner * 1.35, 0.004 * S], [L.rFoot * 0.86, -0.012 * S],
      [L.rFoot * 0.76, -0.018 * S], [L.rFoot * 0.96, -0.026 * S],
      [L.rFoot, -L.footH + 0.006 * S], [L.rFoot * 0.92, -L.footH], [0, -L.footH]
    ], 16);
    rubberTreadGeo = makeRoundedBox(L.rFoot * 1.72, 0.010 * S, L.rFoot * 1.72, 0.003 * S, 1, 2.4);
  } else {
    clawHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.006 * S], [L.rInner * 1.45, 0.006 * S], [L.rFoot * 0.96, -0.012 * S],
      [L.rFoot * 0.82, -0.024 * S], [0, -0.024 * S]
    ], 12), 0.14);
    clawSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.006 * S], [0.0095 * S, 0.006 * S], [0.0065 * S, -0.014 * S], [0.0018 * S, -0.032 * S], [0, -0.034 * S]
    ], 8), 0.16);
    centerSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.0], [0.009 * S, 0.0], [0.002 * S, -0.024 * S], [0, -0.026 * S]
    ], 8), 0.16);
  }

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;

    const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, cantPivot, [sgn * L.hingeX, -0.016 * S, 0], {
      role: 'leg_fold',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] }
    }));

    const legOffset = makeOffsetGroup(legPivot, `leg_${side}_splay_offset`, {
      rot: [0, 0, sgn * L.splayRad]
    });

    const clevis = makeMesh(`bipod_clevis_${side}`, clevisGeo, matDark);
    clevis.position.set(0, 0, 0);
    legOffset.add(clevis);

    const detentBtn = makeMesh(`bipod_detent_btn_${side}`, detentBtnGeo, matBrass);
    detentBtn.rotation.z = -sgn * Math.PI * 0.5;
    detentBtn.position.set(sgn * 0.020 * S, 0, 0);
    legOffset.add(detentBtn);

    const upperTube = markNamedPart(makeMesh(`bipod_upper_leg_${side}`, upperTubeGeo, matBody));
    legOffset.add(upperTube);

    const latchHousing = makeMesh(`bipod_latch_housing_${side}`, latchHousingGeo, matDark);
    latchHousing.position.set(sgn * (L.rUpper + 0.005 * S), -L.upperLen + 0.034 * S, 0);
    legOffset.add(latchHousing);

    const latchTab = makeMesh(`bipod_latch_tab_${side}`, latchTabGeo, matBrass);
    latchTab.position.set(sgn * (L.rUpper + 0.014 * S), -L.upperLen + 0.034 * S, 0);
    legOffset.add(latchTab);

    if (hasSpringCoils) {
      const springPostGeo = makeLatheProfile([
        [0, -0.012 * S], [0.0065 * S, -0.012 * S], [0.0065 * S, 0.012 * S], [0, 0.012 * S]
      ], 8);
      const topPost = makeMesh(`bipod_spring_top_post_${side}`, springPostGeo, matSteel);
      topPost.rotation.x = Math.PI * 0.5;
      topPost.position.set(sgn * 0.008 * S, -0.014 * S, L.rUpper + 0.010 * S);
      legOffset.add(topPost);

      const botPost = makeMesh(`bipod_spring_bot_post_${side}`, springPostGeo, matSteel);
      botPost.rotation.x = Math.PI * 0.5;
      botPost.position.set(sgn * 0.008 * S, -L.upperLen * 0.62, L.rUpper + 0.010 * S);
      legOffset.add(botPost);
      springPostGeo.dispose();

      const coilPts = [];
      const coilSteps = 34;
      const coilTurns = 6.5;
      const yTop = -0.016 * S;
      const yBot = -L.upperLen * 0.61;
      for (let i = 0; i <= coilSteps; i++) {
        const t = i / coilSteps;
        const a = t * coilTurns * Math.PI * 2;
        const y = yTop + (yBot - yTop) * t;
        const cx = sgn * 0.008 * S + Math.cos(a) * L.rSpring;
        const cz = L.rUpper + 0.013 * S + Math.sin(a) * L.rSpring;
        coilPts.push([cx, y, cz]);
      }
      const coilGeo = makeTaperedTube(coilPts, 0.0028 * S, 36, 6, { profile: 'round', capEnds: true });
      const coilMesh = markNamedPart(makeMesh(`bipod_tension_spring_${side}`, coilGeo, matSteel));
      legOffset.add(coilMesh);
      coilGeo.dispose();
    }

    // Telescoping Inner Leg Pivot (prismatic_slide along local Y)
    const extPivot = markNamedPart(mountPivotAtLocal(`leg_ext_${side}_pivot`, legOffset, [0, -L.upperLen, 0], {
      role: 'leg_extension',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['y'],
      limitsMeters: { y: [-L.maxSlide, 0] },
      defaultOpenRatio: legExtension
    }));

    const extOffset = makeOffsetGroup(extPivot, `leg_ext_${side}_offset`, {
      pos: [0, -legExtension * L.maxSlide, 0]
    });

    const innerShaft = markNamedPart(makeMesh(`bipod_inner_shaft_${side}`, innerShaftGeo, matSteel));
    extOffset.add(innerShaft);

    const footCollar = makeMesh(`bipod_foot_collar_${side}`, footCollarGeo, matDark);
    footCollar.position.set(0, -L.innerStickout, 0);
    extOffset.add(footCollar);

    const footLevelHost = makeOffsetGroup(extOffset, `bipod_foot_level_${side}`, {
      pos: [0, -L.innerStickout - 0.004 * S, 0],
      rot: [0, 0, -sgn * L.splayRad]
    });

    if (footType === 'rubber_pad') {
      const boot = markNamedPart(makeMesh(`bipod_rubber_foot_${side}`, rubberBootGeo, matRubber));
      footLevelHost.add(boot);
      const tread = makeMesh(`bipod_rubber_tread_${side}`, rubberTreadGeo, matDark);
      tread.position.set(0, -L.footH + 0.005 * S, 0);
      footLevelHost.add(tread);
    } else {
      const clawHub = markNamedPart(makeMesh(`bipod_claw_hub_${side}`, clawHubGeo, matDark));
      footLevelHost.add(clawHub);
      const cSpike = makeMesh(`bipod_claw_center_spike_${side}`, centerSpikeGeo, matSteel);
      cSpike.position.set(0, -0.018 * S, 0);
      footLevelHost.add(cSpike);

      for (let ci = 0; ci < 4; ci++) {
        const ang = (ci * 0.5 + 0.25) * Math.PI;
        const talon = makeMesh(`bipod_claw_talon_${side}_${ci + 1}`, clawSpikeGeo, matSteel);
        talon.position.set(Math.cos(ang) * L.rFoot * 0.62, -0.014 * S, Math.sin(ang) * L.rFoot * 0.62);
        talon.rotation.set(Math.sin(ang) * 0.36, 0, -Math.cos(ang) * 0.36);
        footLevelHost.add(talon);
      }
    }
  }

  clevisGeo.dispose();
  detentBtnGeo.dispose();
  upperTubeGeo.dispose();
  latchHousingGeo.dispose();
  latchTabGeo.dispose();
  innerShaftGeo.dispose();
  footCollarGeo.dispose();
  if (rubberBootGeo) rubberBootGeo.dispose();
  if (rubberTreadGeo) rubberTreadGeo.dispose();
  if (clawHubGeo) clawHubGeo.dispose();
  if (clawSpikeGeo) clawSpikeGeo.dispose();
  if (centerSpikeGeo) centerSpikeGeo.dispose();

  // 4. Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.yokeY * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('underbarrel_slot', animGroup, [0, L.clampY + L.clampH * 0.5, 0], [0, 0, 0], {
    accepts: ['weapon_ranged'],
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_bipod_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}