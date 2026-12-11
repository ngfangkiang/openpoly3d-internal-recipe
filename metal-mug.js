// Asset: metal_mug | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted insulated camping metal mug with rolled rim, ergonomic D-handle, optional leather grip sleeve & hinged sip-lid.

export const meta = {
  id: 'metal_mug',
  name: 'Camping Metal Mug',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['camping', 'mug', 'metal', 'outdoor', 'coffee', 'drinkware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow mug cavity for steam VFX, spoon props, or pickup items',
    top_stack: 'Top center of closed sip-lid for stacking small camp accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'camp_enamel_red', 'trail_olive', 'cobalt_speckle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasLeatherSleeve: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Camp Mug',
      values: { colorway: 'brushed_steel', accentColor: '', mugHeight: 0.34, hasLeatherSleeve: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Cup',
      values: { colorway: 'trail_olive', accentColor: '', mugHeight: 0.26, hasLeatherSleeve: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Enamel Camp Tankard',
      values: { colorway: 'camp_enamel_red', accentColor: '', mugHeight: 0.44, hasLeatherSleeve: true, openAmount: 0.65, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Campfire Night Cobalt Mug',
      values: { colorway: 'cobalt_speckle', accentColor: '#FF9E2C', mugHeight: 0.36, hasLeatherSleeve: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bare Enamel Mug',
      values: { colorway: 'camp_enamel_red', accentColor: '#00E5FF', mugHeight: 0.40, hasLeatherSleeve: false, openAmount: 0.35, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camp_enamel_kettle',
    'folding_camp_stool',
    'brass_camp_lantern',
    'insulated_trail_thermos'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'camp_enamel_red', 'trail_olive', 'cobalt_speckle'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.26, 0.44, 0.34);
  const hasLeatherSleeve = options.hasLeatherSleeve !== undefined ? Boolean(options.hasLeatherSleeve) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasLeatherSleeve, openAmount, nightMode, scale: scaleVal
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
    brushed_steel:   { body: '#B8C4D0', rim: '#3A414A', brass: '#D4A24C', leather: '#6E4726', darkLeather: '#4A2E19', rubber: '#2B3038', brew: '#3B2314', crema: '#E8CFA8', glow: '#FF9E2C', badgeBg: '#2B3440', badgeFg: '#F2C166' },
    camp_enamel_red: { body: '#C93B4B', rim: '#2D323A', brass: '#D9A74A', leather: '#7A4C2A', darkLeather: '#52321B', rubber: '#262A30', brew: '#361E10', crema: '#F2DCC0', glow: '#FF9E2C', badgeBg: '#6B1D26', badgeFg: '#FFF6E5' },
    trail_olive:     { body: '#4D6B4A', rim: '#2E343B', brass: '#C89B46', leather: '#5E3D24', darkLeather: '#3F2716', rubber: '#25292E', brew: '#3D2415', crema: '#E6CDA4', glow: '#FFAE38', badgeBg: '#293B28', badgeFg: '#E6D6A8' },
    cobalt_speckle:  { body: '#2F6FD6', rim: '#2A303A', brass: '#D4A24C', leather: '#684126', darkLeather: '#452A17', rubber: '#242930', brew: '#351F12', crema: '#EDE0C8', glow: '#00E5FF', badgeBg: '#1D3E78', badgeFg: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = mugHeight * S;
  const baseBumperH = 0.036 * S;
  const bodyBaseY = 0.016 * S;
  const mugTopY = bodyBaseY + H;
  const rBot = 0.132 * S;
  const rMid = 0.140 * S;
  const rTop = 0.146 * S;
  const rLip = 0.157 * S;
  const rInner = 0.123 * S;
  const yInnerFloor = bodyBaseY + 0.048 * S;
  const brewY = mugTopY - 0.068 * S;
  const sleeveBotY = bodyBaseY + H * 0.22;
  const sleeveTopY = bodyBaseY + H * 0.72;
  const rSleeveBot = rBot + (rTop - rBot) * 0.22 + 0.008 * S;
  const rSleeveTop = rBot + (rTop - rBot) * 0.72 + 0.008 * S;
  const lidHingeY = mugTopY + 0.006 * S;
  const lidHingeZ = -rLip + 0.002 * S;
  const lidDomeH = 0.042 * S;
  const lidTopLocalY = lidDomeH + 0.022 * S;
  const L = strictLayout({
    S, H, baseBumperH, bodyBaseY, mugTopY,
    rBot, rMid, rTop, rLip, rInner, yInnerFloor, brewY,
    sleeveBotY, sleeveTopY, rSleeveBot, rSleeveTop,
    lidHingeY, lidHingeZ, lidDomeH, lidTopLocalY
  });

  const isBareSteel = colorway === 'brushed_steel';
  const matBody = makeMat('mat_mug_body', 'primary_surface', {
    color: pal.body,
    roughness: isBareSteel ? 0.26 : 0.34,
    metalness: isBareSteel ? 0.56 : 0.36,
    hdrMetalness: isBareSteel ? 0.90 : 0.55,
    microTexture: true,
    microKind: 'metal',
    normalScale: isBareSteel ? 0.35 : 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_mug_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.25
  });
  const matBrass = makeMat('mat_mug_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_mug_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });
  const matLeather = makeMat('mat_mug_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.5
  });
  const matDarkLeather = makeMat('mat_mug_leather_dark', 'cloth_accent', {
    color: pal.darkLeather,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.45
  });
  const matBrew = makeMat('mat_mug_brew', 'glass_clear', {
    color: pal.brew,
    roughness: 0.12,
    metalness: 0.12
  });
  const matCrema = makeMat('mat_mug_crema', 'organic_skin', {
    color: pal.crema,
    roughness: 0.46,
    metalness: 0.02
  });
  const matIndicator = makeMat('mat_mug_indicator', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    const bare = applied.colorway === 'brushed_steel';
    if (matByName.mat_mug_body) {
      matByName.mat_mug_body.color.set(p.body);
      setBasePbr(matByName.mat_mug_body, {
        roughness: bare ? 0.26 : 0.34,
        metalness: bare ? 0.56 : 0.36,
        hdrMetalness: bare ? 0.90 : 0.55
      });
    }
    if (matByName.mat_mug_rim) matByName.mat_mug_rim.color.set(p.rim);
    if (matByName.mat_mug_brass) matByName.mat_mug_brass.color.set(p.brass);
    if (matByName.mat_mug_rubber) matByName.mat_mug_rubber.color.set(p.rubber);
    if (matByName.mat_mug_leather) matByName.mat_mug_leather.color.set(p.leather);
    if (matByName.mat_mug_leather_dark) matByName.mat_mug_leather_dark.color.set(p.darkLeather);
    if (matByName.mat_mug_brew) matByName.mat_mug_brew.color.set(p.brew);
    if (matByName.mat_mug_crema) matByName.mat_mug_crema.color.set(p.crema);
    if (matByName.mat_mug_indicator) {
      matByName.mat_mug_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_mug_indicator, gHex, 0.22);
      setNightEmissive(matByName.mat_mug_indicator, gHex, 1.45);
    }
  });

  // 1. Matte rubber non-slip base bumper seated flat at y = 0
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot + 0.008 * S, 0.009 * S],
    [L.rBot + 0.008 * S, L.baseBumperH - 0.006 * S],
    [L.rBot + 0.002 * S, L.baseBumperH],
    [L.rBot * 0.85, L.baseBumperH],
    [0, L.baseBumperH]
  ], lodSeg(26, 16), null, 38);
  const bumperMesh = markNamedPart(makeMesh('mug_base_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 2. Watertight double-walled hollow tapered metal mug body with rolled lip rim
  const bodyGeo = makeLatheProfile([
    [0, L.bodyBaseY],
    [L.rBot * 0.92, L.bodyBaseY],
    [L.rBot, L.bodyBaseY + 0.022 * S],
    [L.rMid, L.bodyBaseY + L.H * 0.52],
    [L.rTop, L.mugTopY - 0.022 * S],
    [L.rLip, L.mugTopY - 0.009 * S],
    [L.rLip - 0.005 * S, L.mugTopY],
    [L.rInner + 0.008 * S, L.mugTopY - 0.003 * S],
    [L.rInner, L.mugTopY - 0.024 * S],
    [L.rInner * 0.95, L.yInnerFloor + 0.018 * S],
    [L.rInner * 0.82, L.yInnerFloor],
    [0, L.yInnerFloor]
  ], lodSeg(28, 16), null, 40);
  const bodyMesh = markNamedPart(makeMesh('mug_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Rolled dark-steel rim collar & lower structural bead rib
  const rimCollarGeo = new THREE.TorusGeometry(L.rLip - 0.004 * S, 0.0095 * S, 10, lodSeg(28, 16));
  const rimCollar = markNamedPart(makeMesh('mug_rim_collar', rimCollarGeo, matRim));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.mugTopY - 0.006 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const lowerRibGeo = new THREE.TorusGeometry(L.rBot + 0.003 * S, 0.0065 * S, 8, lodSeg(26, 16));
  const lowerRib = makeMesh('mug_lower_rib', lowerRibGeo, matBrass);
  lowerRib.rotation.x = Math.PI * 0.5;
  lowerRib.position.set(0, L.bodyBaseY + L.H * 0.14, 0);
  animGroup.add(lowerRib);
  lowerRibGeo.dispose();

  const upperRibGeo = new THREE.TorusGeometry(L.rTop - 0.001 * S, 0.006 * S, 8, lodSeg(26, 16));
  const upperRib = makeMesh('mug_upper_rib', upperRibGeo, matBrass);
  upperRib.rotation.x = Math.PI * 0.5;
  upperRib.position.set(0, L.mugTopY - 0.036 * S, 0);
  animGroup.add(upperRib);
  upperRibGeo.dispose();

  // 4. Interior hot brew meniscus + cream swirl
  const brewGeo = makeLatheProfile([
    [0, L.brewY - 0.012 * S],
    [L.rInner * 0.99, L.brewY - 0.012 * S],
    [L.rInner * 0.99, L.brewY],
    [L.rInner * 0.72, L.brewY - 0.003 * S],
    [0, L.brewY - 0.002 * S]
  ], lodSeg(22, 12), null, 35);
  const brewMesh = markNamedPart(makeMesh('mug_brew_surface', brewGeo, matBrew, false));
  animGroup.add(brewMesh);
  brewGeo.dispose();

  const cremaGeo = new THREE.TorusGeometry(L.rInner * 0.42, 0.0075 * S, 8, lodSeg(18, 12));
  const cremaMesh = makeMesh('mug_crema_ring', cremaGeo, matCrema, false);
  cremaMesh.rotation.x = Math.PI * 0.5;
  cremaMesh.scale.set(1.0, 1.0, 0.45);
  cremaMesh.position.set(0.008 * S, L.brewY + 0.001 * S, -0.006 * S);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  // 5. Optional stitched leather grip sleeve + brass buckle on -X side
  let frontDecalHost = bodyMesh;
  if (hasLeatherSleeve) {
    const sleeveGeo = makeLatheProfile([
      [L.rSleeveBot - 0.007 * S, L.sleeveBotY],
      [L.rSleeveBot + 0.004 * S, L.sleeveBotY + 0.006 * S],
      [L.rSleeveBot + 0.005 * S, L.sleeveBotY + 0.018 * S],
      [L.rSleeveTop + 0.005 * S, L.sleeveTopY - 0.018 * S],
      [L.rSleeveTop + 0.004 * S, L.sleeveTopY - 0.006 * S],
      [L.rSleeveTop - 0.007 * S, L.sleeveTopY],
      [L.rSleeveBot - 0.007 * S, L.sleeveBotY]
    ], lodSeg(28, 16), null, 38);
    const sleeveMesh = markNamedPart(makeMesh('mug_leather_sleeve', sleeveGeo, matLeather));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();
    frontDecalHost = sleeveMesh;

    for (const [idx, sy, sr] of [
      [1, L.sleeveBotY + 0.016 * S, L.rSleeveBot + 0.005 * S],
      [2, L.sleeveTopY - 0.016 * S, L.rSleeveTop + 0.005 * S]
    ]) {
      const strapGeo = new THREE.TorusGeometry(sr, 0.006 * S, 8, lodSeg(26, 16));
      const strap = makeMesh(`mug_sleeve_strap_${idx}`, strapGeo, matDarkLeather);
      strap.rotation.x = Math.PI * 0.5;
      strap.position.set(0, sy, 0);
      animGroup.add(strap);
      strapGeo.dispose();
    }

    const rSeam = (L.rSleeveBot + L.rSleeveTop) * 0.5 + 0.005 * S;
    const seamY = (L.sleeveBotY + L.sleeveTopY) * 0.5;
    const seamStripGeo = makeRoundedBox(0.018 * S, (L.sleeveTopY - L.sleeveBotY) * 0.92, 0.036 * S, 0.005 * S, 1, 2.5);
    const seamStrip = makeMesh('mug_sleeve_seam_strip', seamStripGeo, matDarkLeather);
    seamStrip.position.set(-rSeam, seamY, 0);
    animGroup.add(seamStrip);
    seamStripGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, -0.028 * S], [0.022 * S, -0.028 * S], [0.022 * S, 0.028 * S], [-0.022 * S, 0.028 * S]],
      0.014 * S, 0.004 * S,
      {
        axis: 'x',
        cornerRadius: 0.006 * S,
        bevelSegments: 1,
        holes: [[[-0.012 * S, -0.016 * S], [0.012 * S, -0.016 * S], [0.012 * S, 0.016 * S], [-0.012 * S, 0.016 * S]]]
      }
    ));
    const buckleMesh = markNamedPart(makeMesh('mug_sleeve_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(-rSeam - 0.007 * S, seamY, 0);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [si, dy, dz] of [[1, 0.044, -0.010], [2, 0.044, 0.010], [3, -0.044, -0.010], [4, -0.044, 0.010]]) {
      const stud = makeMesh(`mug_sleeve_stud_${si}`, studGeo, matBrass);
      stud.position.set(-rSeam - 0.006 * S, seamY + dy * S, dz * S);
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  // 6. Sculpted D-loop ergonomic handle, welded lugs, brass rivets & carabiner on +X
  const handleTopY = L.bodyBaseY + L.H * 0.78;
  const handleBotY = L.bodyBaseY + L.H * 0.24;
  const rWallTop = L.rBot + (L.rTop - L.rBot) * 0.78;
  const rWallBot = L.rBot + (L.rTop - L.rBot) * 0.24;

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.046 * S, 0.048 * S, 0.009 * S, 2, 2.4));
  const lugTop = markNamedPart(makeMesh('mug_handle_lug_top', lugGeo, matRim));
  lugTop.position.set(rWallTop + 0.004 * S, handleTopY, 0);
  animGroup.add(lugTop);

  const lugBot = markNamedPart(makeMesh('mug_handle_lug_bot', lugGeo, matRim));
  lugBot.position.set(rWallBot + 0.004 * S, handleBotY, 0);
  animGroup.add(lugBot);
  lugGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [ri, rx, ry, rz] of [
    [1, rWallTop + 0.018 * S, handleTopY + 0.010 * S, 0.018 * S],
    [2, rWallTop + 0.018 * S, handleTopY + 0.010 * S, -0.018 * S],
    [3, rWallBot + 0.018 * S, handleBotY - 0.010 * S, 0.018 * S],
    [4, rWallBot + 0.018 * S, handleBotY - 0.010 * S, -0.018 * S]
  ]) {
    const rivet = makeMesh(`mug_handle_rivet_${ri}`, rivetGeo, matBrass);
    rivet.position.set(rx, ry, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const handleSpanX = 0.105 * S;
  const handlePts = [
    [rWallTop - 0.004 * S, handleTopY, 0],
    [rWallTop + handleSpanX * 0.62, handleTopY + 0.012 * S, 0],
    [rWallTop + handleSpanX, handleTopY - 0.016 * S, 0],
    [rWallTop + handleSpanX * 1.02, (handleTopY + handleBotY) * 0.5, 0],
    [rWallBot + handleSpanX * 0.94, handleBotY + 0.016 * S, 0],
    [rWallBot + handleSpanX * 0.56, handleBotY - 0.006 * S, 0],
    [rWallBot - 0.004 * S, handleBotY, 0]
  ];
  const handleGeo = makeTaperedTube(
    handlePts,
    [0.013 * S, 0.014 * S, 0.015 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.013 * S],
    lodSeg(22, 14),
    10,
    { profile: 'strap', aspect: 1.55, normalHint: [0, 0, 1] }
  );
  const handleMesh = markNamedPart(makeMesh('mug_handle_loop', handleGeo, matRim));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPts = [
    [rWallTop + handleSpanX, handleTopY - 0.024 * S, 0],
    [rWallTop + handleSpanX * 1.02, (handleTopY + handleBotY) * 0.5, 0],
    [rWallBot + handleSpanX * 0.94, handleBotY + 0.024 * S, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.0185 * S, 0.0195 * S, 0.0185 * S], 12, 10, {
    profile: 'strap', aspect: 1.48, normalHint: [0, 0, 1]
  });
  const gripMesh = makeMesh('mug_handle_grip', gripGeo, matRubber);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  const thumbRest = makeMesh('mug_handle_thumb_rest', thumbRestGeo, matBrass);
  thumbRest.position.set(rWallTop + handleSpanX * 0.55, handleTopY + 0.020 * S, 0);
  thumbRest.rotation.z = -0.18;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const carabinerGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
  const carabiner = markNamedPart(makeMesh('mug_carabiner_ring', carabinerGeo, matBrass));
  carabiner.position.set(rWallBot + 0.026 * S, handleBotY - 0.026 * S, 0);
  carabiner.rotation.set(0.25, 0.15, 0.35);
  animGroup.add(carabiner);
  carabinerGeo.dispose();

  // 7. Front camp emblem decal on +Z (always mounted on outermost visible surface)
  const matEmblem = makeCanvasDecal('mat_mug_front_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.badgeFg;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.badgeFg;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.58, cy + r * 0.24);
    ctx2d.lineTo(cx - r * 0.18, cy - r * 0.34);
    ctx2d.lineTo(cx + r * 0.06, cy + r * 0.04);
    ctx2d.lineTo(cx + r * 0.26, cy - r * 0.22);
    ctx2d.lineTo(cx + r * 0.58, cy + r * 0.24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx + r * 0.22, cy - r * 0.44, r * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.badgeFg;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASECAMP', cx, cy + r * 0.50, r * 1.35);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('mug_front_emblem', frontDecalHost, matEmblem, [0.118 * S, 0.118 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, hasLeatherSleeve ? 0 : 0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Rear hinge knuckle & stamped volume-scale plaque on -Z (back_34 detail)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const knuckleBase = markNamedPart(makeMesh('mug_hinge_knuckle_base', knuckleGeo, matRim));
  knuckleBase.position.set(0, L.lidHingeY - 0.012 * S, L.lidHingeZ + 0.006 * S);
  animGroup.add(knuckleBase);
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.068 * S, 10);
  const hingePin = makeMesh('mug_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const rearPlateZ = -(hasLeatherSleeve ? (L.rSleeveBot + L.rSleeveTop) * 0.5 + 0.009 * S : L.rMid + 0.004 * S);
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.112 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('mug_rear_scale_plate', rearPlateGeo, matRim));
  rearPlate.position.set(0, L.bodyBaseY + L.H * 0.48, rearPlateZ);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_mug_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    for (const [label, yFrac] of [['400 ML', 0.24], ['250 ML', 0.52], ['100 ML', 0.80]]) {
      const py = h * yFrac;
      ctx2d.fillRect(14, py - 2, 26, 4);
      ctx2d.fillText(label, w - 14, py, w - 48);
    }
  }, { width: 128, height: 192, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('mug_rear_scale_decal', rearPlate, matScaleDecal, [0.060 * S, 0.098 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Hinged insulated sip-lid on lid_pivot (Zeroed Rest Pose + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  const lidArm = makeMesh('mug_lid_hinge_arm', lidArmGeo, matBrass);
  lidArm.position.set(0, 0.008 * S, 0.016 * S);
  lidOffset.add(lidArm);
  lidArmGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rInner - 0.005 * S, -0.010 * S],
    [L.rInner - 0.003 * S, 0.002 * S],
    [L.rLip + 0.002 * S, 0.003 * S],
    [L.rLip + 0.002 * S, 0.018 * S],
    [L.rTop * 0.90, L.lidDomeH - 0.005 * S],
    [L.rTop * 0.78, L.lidDomeH],
    [0, L.lidDomeH]
  ], lodSeg(28, 16), null, 38);
  const lidDome = markNamedPart(makeMesh('mug_lid_dome', lidDomeGeo, matRim));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rInner - 0.004 * S, 0.0065 * S, 8, lodSeg(24, 14));
  const gasketMesh = makeMesh('mug_lid_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, -0.005 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.042 * S, 0.008 * S, 2, 2.3));
  const spoutMesh = markNamedPart(makeMesh('mug_lid_sip_spout', spoutGeo, matRim));
  spoutMesh.position.set(0, L.lidDomeH + 0.004 * S, lidCenterZ + L.rTop * 0.62);
  lidOffset.add(spoutMesh);
  spoutGeo.dispose();

  const sipSlotGeo = makeRoundedBox(0.032 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const sipSlot = makeMesh('mug_lid_sip_slot', sipSlotGeo, matRubber);
  sipSlot.position.set(0, L.lidDomeH + 0.016 * S, lidCenterZ + L.rTop * 0.64);
  lidOffset.add(sipSlot);
  sipSlotGeo.dispose();

  const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.4));
  const sliderMesh = markNamedPart(makeMesh('mug_lid_slider_tab', sliderGeo, matBrass));
  sliderMesh.position.set(0, L.lidDomeH + 0.006 * S, lidCenterZ + L.rTop * 0.16);
  lidOffset.add(sliderMesh);
  sliderGeo.dispose();

  const indicatorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const indicatorMesh = markNamedPart(makeMesh('mug_lid_temp_indicator', indicatorGeo, matIndicator, false));
  indicatorMesh.scale.set(1.25, 0.55, 1.25);
  indicatorMesh.position.set(0, L.lidDomeH + 0.016 * S, lidCenterZ + L.rTop * 0.24);
  lidOffset.add(indicatorMesh);
  indicatorGeo.dispose();

  const bailRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16);
  const bailRing = makeMesh('mug_lid_bail_ring', bailRingGeo, matBrass);
  bailRing.rotation.x = Math.PI * 0.35;
  bailRing.position.set(0, L.lidDomeH + 0.012 * S, lidCenterZ - L.rTop * 0.36);
  lidOffset.add(bailRing);
  bailRingGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.yInnerFloor + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopLocalY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_mug_body',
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