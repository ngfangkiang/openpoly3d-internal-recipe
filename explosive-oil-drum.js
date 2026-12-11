// Asset: explosive_oil_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial 55-gallon explosive fuel drum with rolled chimes, clamp hoops, optional detonator rig & protective cage.

export const meta = {
  id: 'explosive_oil_drum',
  name: 'Explosive Oil Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'explosive_trigger', 'customizable_colorway'],
  sceneTags: ['industrial', 'explosive', 'barrel', 'drum', 'hazard', 'destructible', 'fuel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of drum lid for stacking small props, crates, or pickups',
    blast_origin: 'Center of drum cavity for explosion, fire, or status VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_crimson',
      options: ['hazard_crimson', 'toxic_amber', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    hasDetonatorRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Crimson Hazard Drum',
      values: { colorway: 'hazard_crimson', accentColor: '', drumHeight: 0.92, hasDetonatorRig: true, hasSafetyCage: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Keg',
      values: { colorway: 'military_olive', accentColor: '', drumHeight: 0.74, hasDetonatorRig: false, hasSafetyCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Caged Heavy Ordnance Drum',
      values: { colorway: 'hazard_crimson', accentColor: '', drumHeight: 1.14, hasDetonatorRig: true, hasSafetyCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Beacon Drum',
      values: { colorway: 'toxic_amber', accentColor: '#FF3B6B', drumHeight: 0.96, hasDetonatorRig: true, hasSafetyCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Reinforced Olive Supply Drum',
      values: { colorway: 'military_olive', accentColor: '#FF9E2C', drumHeight: 0.86, hasDetonatorRig: false, hasSafetyCage: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_ammo_crate',
    'industrial_hazard_barricade',
    'red_jerrycan_fuel',
    'c4_detonator_plunger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_crimson', 'toxic_amber', 'military_olive'], 'hazard_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.72, 1.18, 0.92);
  const hasDetonatorRig = options.hasDetonatorRig !== undefined ? Boolean(options.hasDetonatorRig) : true;
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasDetonatorRig, hasSafetyCage, nightMode, scale: scaleVal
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
    hazard_crimson: { body: '#C43235', stripe: '#F2C12E', iron: '#343B44', brass: '#D4A24C', rubber: '#262A30', glow: '#FF3B6B' },
    toxic_amber:    { body: '#D97B22', stripe: '#2B3038', iron: '#3A424D', brass: '#C89B46', rubber: '#23272D', glow: '#00E5FF' },
    military_olive: { body: '#4E5D3D', stripe: '#E4B83A', iron: '#30363E', brass: '#C99C4A', rubber: '#24282E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drumH = drumHeight * S;
  const rBody = 0.285 * S;
  const rRib = rBody + 0.017 * S;
  const rChime = rBody + 0.014 * S;
  const topDeckY = drumH - 0.032 * S;
  const botChimeH = 0.034 * S;
  const ribLowY = drumH * 0.34;
  const ribHighY = drumH * 0.66;
  const bandBotY = drumH * 0.375;
  const bandTopY = drumH * 0.625;
  const rBand = rBody + 0.006 * S;
  const rCage = rRib + 0.034 * S;
  const cageTopY = drumH + 0.034 * S;
  const topStackY = hasSafetyCage ? cageTopY + 0.014 * S : drumH;

  const L = strictLayout({
    S, drumH, rBody, rRib, rChime, topDeckY, botChimeH,
    ribLowY, ribHighY, bandBotY, bandTopY, rBand,
    rCage, cageTopY, topStackY,
    hasDetonatorRig: hasDetonatorRig ? 1 : 0,
    hasSafetyCage: hasSafetyCage ? 1 : 0
  });

  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.26,
    hdrMetalness: 0.56,
    microTexture: true,
    microKind: roleProfile.primaryMicroKind || 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_drum_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.62,
    metalness: 0.06,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_drum_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_stripe) matByName.mat_drum_stripe.color.set(p.stripe);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_emissive) {
      matByName.mat_drum_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_drum_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_drum_emissive, gHex, 1.55);
    }
  });

  // 1. Primary Watertight Steel Drum Shell (rolled chimes + stamped rolling hoops + recessed top head)
  const drumProfile = [
    [0, 0.008 * S],
    [L.rBody - 0.022 * S, 0.008 * S],
    [L.rBody - 0.014 * S, 0],
    [L.rChime - 0.004 * S, 0],
    [L.rChime, 0.012 * S],
    [L.rChime, L.botChimeH],
    [L.rBody, L.botChimeH + 0.012 * S],
    [L.rBody, L.ribLowY - 0.024 * S],
    [L.rRib, L.ribLowY - 0.008 * S],
    [L.rRib, L.ribLowY + 0.008 * S],
    [L.rBody, L.ribLowY + 0.024 * S],
    [L.rBody, L.ribHighY - 0.024 * S],
    [L.rRib, L.ribHighY - 0.008 * S],
    [L.rRib, L.ribHighY + 0.008 * S],
    [L.rBody, L.ribHighY + 0.024 * S],
    [L.rBody, L.drumH - 0.044 * S],
    [L.rChime, L.drumH - 0.032 * S],
    [L.rChime, L.drumH - 0.006 * S],
    [L.rChime - 0.008 * S, L.drumH],
    [L.rBody - 0.016 * S, L.drumH],
    [L.rBody - 0.022 * S, L.topDeckY],
    [0, L.topDeckY]
  ];
  const segRad = lodSeg(28, 16);
  const drumGeo = makeLatheProfile(drumProfile, segRad, null, 38);
  const drumBody = markNamedPart(makeMesh('drum_body', drumGeo, matBody));
  animGroup.add(drumBody);
  drumGeo.dispose();

  // Center hazard painted belly band (radial clearance +6mm to prevent Z-fighting)
  const bandProfile = [
    [L.rBody - 0.002 * S, L.bandBotY],
    [L.rBand, L.bandBotY + 0.005 * S],
    [L.rBand, L.bandTopY - 0.005 * S],
    [L.rBody - 0.002 * S, L.bandTopY]
  ];
  const bandGeo = makeLatheProfile(bandProfile, segRad, null, 40);
  const bandMesh = markNamedPart(makeMesh('drum_hazard_band', bandGeo, matStripe));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // Flush recessed top lid plate for clean circular stencil decal hosting
  const topPlateProfile = [
    [0, L.topDeckY - 0.004 * S],
    [L.rBody - 0.028 * S, L.topDeckY - 0.004 * S],
    [L.rBody - 0.028 * S, L.topDeckY + 0.006 * S],
    [0, L.topDeckY + 0.006 * S]
  ];
  const topPlateGeo = makeLatheProfile(topPlateProfile, segRad, null, 35);
  const topPlate = markNamedPart(makeMesh('drum_top_deck', topPlateGeo, matBody));
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  // 2. Secondary Hardware: Forged Iron Chime Clamps, Rolling Hoop Rings & Back Tension Lugs
  const clampBandGeo = makeLatheProfile([
    [L.rChime - 0.002 * S, -0.012 * S],
    [L.rChime + 0.009 * S, -0.009 * S],
    [L.rChime + 0.009 * S, 0.009 * S],
    [L.rChime - 0.002 * S, 0.012 * S]
  ], segRad, null, 36);
  const topClamp = markNamedPart(makeMesh('drum_top_chime_ring', clampBandGeo, matIron));
  topClamp.position.y = L.drumH - 0.018 * S;
  animGroup.add(topClamp);

  const botClamp = markNamedPart(makeMesh('drum_bottom_chime_ring', clampBandGeo, matIron));
  botClamp.position.y = 0.020 * S;
  animGroup.add(botClamp);
  clampBandGeo.dispose();

  // Back tensioning clasp + bolt on top chime ring (back_34 mechanical detail)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.044 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`chime_clasp_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(sx * 0.024 * S, L.drumH - 0.018 * S, -(L.rChime + 0.018 * S));
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const claspBolt = makeMesh('chime_clasp_bolt', makeStrutBetween(
    'clasp_bolt_tmp',
    [-0.044 * S, L.drumH - 0.018 * S, -(L.rChime + 0.024 * S)],
    [0.044 * S, L.drumH - 0.018 * S, -(L.rChime + 0.024 * S)],
    0.007 * S,
    matBrass,
    { radialSeg: 8 }
  ).geometry, matBrass);
  animGroup.add(claspBolt);

  // Side chime lifting ears (chunky 1.5x beveled steel handles)
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0.026 * S, 0.038 * S], [-0.026 * S, 0.038 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`drum_lift_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron));
    ear.rotation.y = Math.PI * 0.5;
    ear.position.set(sx * (L.rChime + 0.004 * S), L.drumH - 0.056 * S, 0);
    animGroup.add(ear);

    const earBolt = makeMesh(`drum_ear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    earBolt.position.set(sx * (L.rChime + 0.015 * S), L.drumH - 0.038 * S, 0);
    animGroup.add(earBolt);
  }
  earGeo.dispose();

  // 3. Top Head Hardware: 2" Main Bung Plug & 3/4" Vent Cap
  const rMainBung = 0.038 * S;
  const mainBungX = 0.115 * S;
  const mainBungZ = 0.115 * S;
  const mainBungFlangeGeo = makeLatheProfile([
    [0, 0], [rMainBung + 0.012 * S, 0], [rMainBung + 0.012 * S, 0.012 * S],
    [rMainBung, 0.016 * S], [rMainBung, 0.028 * S], [0, 0.028 * S]
  ], 14, null, 35);
  const mainBung = markNamedPart(makeMesh('drum_main_bung', mainBungFlangeGeo, matBrass));
  mainBung.position.set(mainBungX, L.topDeckY - 0.002 * S, mainBungZ);
  animGroup.add(mainBung);
  mainBungFlangeGeo.dispose();

  const bungGasket = makeMesh('drum_main_bung_gasket', new THREE.TorusGeometry(rMainBung + 0.005 * S, 0.005 * S, 6, 14), matRubber);
  bungGasket.rotation.x = Math.PI * 0.5;
  bungGasket.position.set(mainBungX, L.topDeckY + 0.012 * S, mainBungZ);
  animGroup.add(bungGasket);

  const bungBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rMainBung * 1.45, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const bungBar = makeMesh('drum_main_bung_bar', bungBarGeo, matIron);
  bungBar.position.set(mainBungX, L.topDeckY + 0.028 * S, mainBungZ);
  bungBar.rotation.y = 0.45;
  animGroup.add(bungBar);
  bungBarGeo.dispose();

  const rVentBung = 0.022 * S;
  const ventBungGeo = makeLatheProfile([
    [0, 0], [rVentBung + 0.007 * S, 0], [rVentBung + 0.007 * S, 0.010 * S],
    [rVentBung, 0.014 * S], [rVentBung, 0.026 * S], [0, 0.026 * S]
  ], 12, null, 35);
  const ventBung = markNamedPart(makeMesh('drum_vent_bung', ventBungGeo, matIron));
  ventBung.position.set(-0.125 * S, L.topDeckY - 0.002 * S, -0.115 * S);
  animGroup.add(ventBung);
  ventBungGeo.dispose();

  // 4. High-Contrast Canvas Decals (Front Hazard Warning, Back Spec Stamp, Top Caution Disc)
  const matFrontDecal = makeCanvasDecal('mat_drum_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B1E23';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i - 6, 20);
      ctx2d.lineTo(i - 20, 20);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 20);
      ctx2d.lineTo(i + 14, h - 20);
      ctx2d.lineTo(i - 6, h);
      ctx2d.lineTo(i - 20, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B1E23';
    ctx2d.fillRect(10, 24, w - 20, h - 48);
    // Hazard red diamond
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.43);
    ctx2d.rotate(Math.PI * 0.25);
    ctx2d.fillStyle = '#D93232';
    ctx2d.fillRect(-34, -34, 68, 68);
    ctx2d.strokeStyle = '#F2C12E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(-34, -34, 68, 68);
    ctx2d.restore();
    // Stylized blast/flame icon inside diamond
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.27);
    ctx2d.lineTo(w * 0.57, h * 0.44);
    ctx2d.lineTo(w * 0.53, h * 0.44);
    ctx2d.lineTo(w * 0.56, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.50);
    ctx2d.lineTo(w * 0.44, h * 0.54);
    ctx2d.lineTo(w * 0.47, h * 0.44);
    ctx2d.lineTo(w * 0.43, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    // Crisp bold label
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXPLOSIVE', w * 0.5, h * 0.78, w - 40);
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('drum_front_hazard_decal', bandMesh, matFrontDecal, [0.23 * S, (L.bandTopY - L.bandBotY) * 0.88], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_drum_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B83A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UN 1203 · 208L', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#E6B83A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('FLAMMABLE CLASS 3', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.06 });

  mountSurfaceDecal('drum_back_spec_decal', bandMesh, matBackDecal, [0.24 * S, (L.bandTopY - L.bandBotY) * 0.62], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matTopDecal = makeCanvasDecal('mat_drum_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#20252C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C12E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D93232';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.lineTo(cx + 42, cy + 28);
    ctx2d.lineTo(cx - 42, cy + 28);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', cx, cy + 4, 48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('drum_top_caution_decal', topPlate, matTopDecal, [0.16 * S, 0.16 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Hero Asymmetry: Side Armed Detonator Pack, Pressure Gauge & Top Relief Valve
  if (hasDetonatorRig) {
    const rigAng = 0.58; // front-left-side offset for strong front_34 silhouette asymmetry
    const rigHost = mountPivotAtLocal('detonator_mount_pivot', animGroup, [0, L.ribHighY + 0.055 * S, 0], {
      role: 'detonator_rig',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-5, 5] }
    });
    const rigOffset = makeOffsetGroup(rigHost, 'detonator_mount_offset', { rot: [0, rigAng, 0] });

    // Heavy mounting cradle embedded cleanly into drum shell
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const cradle = markNamedPart(makeMesh('detonator_cradle', cradleGeo, matIron));
    cradle.position.set(0, 0, L.rBody + 0.004 * S);
    rigOffset.add(cradle);
    cradleGeo.dispose();

    // Recessed detonator charge box
    const boxGeo = makeRecessedPanel(0.098 * S, 0.125 * S, 0.046 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
    const chargeBox = markNamedPart(makeMesh('detonator_charge_box', boxGeo, matRubber));
    chargeBox.position.set(0, 0, L.rBody + 0.036 * S);
    rigOffset.add(chargeBox);
    boxGeo.dispose();

    // Corner brass bolts on detonator pack
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`detonator_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        bolt.position.set(sx * 0.042 * S, sy * 0.052 * S, L.rBody + 0.056 * S);
        rigOffset.add(bolt);
      }
    }

    // Standard core_pivot for armed pulsing beacon LED
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rigOffset, [0, 0.018 * S, L.rBody + 0.054 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const coreLens = markNamedPart(makeMesh('detonator_armed_core', coreLensGeo, matEmissive, false));
    corePivot.add(coreLens);
    coreLensGeo.dispose();

    // Brass toggle arm below beacon
    const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5));
    const toggleBar = makeMesh('detonator_arm_bar', toggleGeo, matBrass);
    toggleBar.position.set(0, -0.030 * S, L.rBody + 0.052 * S);
    rigOffset.add(toggleBar);
    toggleGeo.dispose();

    // Analog Pressure Gauge perched above detonator box
    const gaugeNeck = makeStrutBetween(
      'pressure_gauge_stem',
      [0, 0.058 * S, L.rBody + 0.036 * S],
      [0, 0.118 * S, L.rBody + 0.042 * S],
      0.011 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 10 }
    );
    rigOffset.add(gaugeNeck);

    const rGauge = 0.042 * S;
    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.016 * S], [rGauge, -0.016 * S], [rGauge + 0.005 * S, -0.010 * S],
      [rGauge + 0.005 * S, 0.012 * S], [rGauge - 0.002 * S, 0.016 * S], [0, 0.016 * S]
    ], 18, null, 35);
    const gaugeCase = markNamedPart(makeMesh('pressure_gauge_case', gaugeCaseGeo, matBrass));
    gaugeCase.rotation.x = Math.PI * 0.5;
    gaugeCase.position.set(0, 0.146 * S, L.rBody + 0.046 * S);
    rigOffset.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#F7F3E8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      // Pressure zone arcs (green -> amber -> red)
      ctx2d.lineWidth = 14;
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, Math.PI * 0.80, Math.PI * 1.45);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.45, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D93232';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.85, Math.PI * 2.20);
      ctx2d.stroke();
      // Needle pointing into critical red zone
      ctx2d.strokeStyle = '#1C1F24';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.30, cy - h * 0.12);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D93232';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1C1F24';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + 44, 72);
    }, {
      width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05,
      dayEmissive: '#000000', dayEmissiveIntensity: 0,
      nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.55
    });

    mountSurfaceDecal('pressure_gauge_face', gaugeCase, matGaugeDial, [rGauge * 1.72, rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: rigOffset
    });

    // Braided ignition conduit curving from detonator pack up into top main bung
    const sinA = Math.sin(rigAng);
    const cosA = Math.cos(rigAng);
    const wireStartY = L.ribHighY + 0.115 * S;
    const wireStartR = L.rBody + 0.036 * S;
    const conduitPts = [
      [wireStartR * sinA, wireStartY, wireStartR * cosA],
      [(L.rChime + 0.042 * S) * sinA, L.drumH - 0.025 * S, (L.rChime + 0.042 * S) * cosA],
      [(L.rChime - 0.015 * S) * sinA, L.drumH + 0.045 * S, (L.rChime - 0.015 * S) * cosA],
      [mainBungX, L.topDeckY + 0.048 * S, mainBungZ],
      [mainBungX, L.topDeckY + 0.012 * S, mainBungZ]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.0085 * S, 16, 8, { capEnds: true });
    const conduitMesh = markNamedPart(makeMesh('detonator_ignition_conduit', conduitGeo, matRubber));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    // Top-mounted Pressure Relief Valve Wheel (zeroed valve_pivot)
    const valveX = -0.112 * S;
    const valveZ = 0.112 * S;
    const valveStem = makeStrutBetween(
      'relief_valve_stem',
      [valveX, L.topDeckY - 0.005 * S, valveZ],
      [valveX, L.topDeckY + 0.058 * S, valveZ],
      0.014 * S,
      matBrass,
      { radialSeg: 10 }
    );
    animGroup.add(valveStem);

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [valveX, L.topDeckY + 0.056 * S, valveZ], {
      role: 'pressure_valve',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));
    const wheelRim = markNamedPart(makeMesh('relief_valve_wheel', new THREE.TorusGeometry(0.046 * S, 0.0085 * S, 8, 16), matBody));
    wheelRim.rotation.x = Math.PI * 0.5;
    valvePivot.add(wheelRim);

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.009 * S, 0.011 * S, 0.002 * S, 1, 2.4));
    for (let si = 0; si < 2; si++) {
      const spoke = makeMesh(`relief_valve_spoke_${si + 1}`, spokeGeo, matIron);
      spoke.rotation.y = si * Math.PI * 0.5;
      valvePivot.add(spoke);
    }
    spokeGeo.dispose();

    const valveHub = makeMesh('relief_valve_hub', rivetGeo, matBrass);
    valveHub.scale.set(1.5, 1.2, 1.5);
    valvePivot.add(valveHub);
  }

  // 6. Optional Heavy Protective Industrial Roll-Cage (for grand_max / alt_silhouette)
  if (hasSafetyCage) {
    const cageSegs = 8;
    const botRingPts = [];
    const topRingPts = [];
    for (let i = 0; i < cageSegs; i++) {
      const a = (i / cageSegs) * Math.PI * 2 + Math.PI / 8;
      botRingPts.push([Math.cos(a) * L.rCage, 0.018 * S, Math.sin(a) * L.rCage]);
      topRingPts.push([Math.cos(a) * L.rCage, L.cageTopY, Math.sin(a) * L.rCage]);
    }
    const botRingGeo = makeTaperedTube(botRingPts, 0.016 * S, 24, 8, { closed: true, profile: 'rect', squareness: 0.7 });
    const botRing = markNamedPart(makeMesh('cage_bottom_ring', botRingGeo, matIron));
    animGroup.add(botRing);
    botRingGeo.dispose();

    const topRingGeo = makeTaperedTube(topRingPts, 0.016 * S, 24, 8, { closed: true, profile: 'rect', squareness: 0.7 });
    const topRing = markNamedPart(makeMesh('cage_top_ring', topRingGeo, matIron));
    animGroup.add(topRing);
    topRingGeo.dispose();

    // 4 Vertical corner posts + 8 horizontal standoff brackets bolted into drum hoops
    for (let pi = 0; pi < 4; pi++) {
      const a = (pi * 0.5 + 0.25) * Math.PI;
      const cx = Math.cos(a) * L.rCage;
      const cz = Math.sin(a) * L.rCage;
      const post = markNamedPart(makeStrutBetween(
        `cage_post_${pi + 1}`,
        [cx, 0.014 * S, cz],
        [cx, L.cageTopY + 0.004 * S, cz],
        0.014 * S,
        matIron,
        { radialSeg: 8 }
      ));
      animGroup.add(post);

      for (const [bi, by] of [[1, L.ribLowY], [2, L.ribHighY]]) {
        const brace = makeStrutBetween(
          `cage_brace_${pi + 1}_${bi}`,
          [Math.cos(a) * (L.rRib - 0.012 * S), by, Math.sin(a) * (L.rRib - 0.012 * S)],
          [cx, by, cz],
          0.010 * S,
          matBrass,
          { radialSeg: 8 }
        );
        animGroup.add(brace);
      }
    }

    // Twin crane lifting eyes on top cage ring
    for (const sx of [-1, 1]) {
      const craneEye = markNamedPart(makeMesh(`cage_crane_eye_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14), matBrass));
      craneEye.position.set(sx * (L.rCage - 0.010 * S), L.cageTopY + 0.024 * S, 0);
      animGroup.add(craneEye);
    }
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('blast_origin', animGroup, [0, L.drumH * 0.5, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_explosive_drum',
    type: 'capsule',
    axis: 'y',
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