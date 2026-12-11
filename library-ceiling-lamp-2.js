// Asset: library_ceiling_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted brass & walnut heritage library chandelier with ribbed banker shades,
// interlocking suspension chain, braided textile cord, and day/night warm glow.

export const meta = {
  id: 'library_ceiling_lamp',
  name: 'Library Ceiling Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_mounted', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['library', 'lamp', 'chandelier', 'ceiling', 'lighting', 'study', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling rose mounting plane for snapping flush to architectural ceilings',
    interior_socket: 'Central luminaire core for dynamic light sources or warm dust-mote VFX',
    slot_1: 'Pull-chain acorn tassel anchor for interactive switch triggers or small charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'amber_mahogany', 'opal_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.55,
      min: 0.25,
      max: 0.95,
      step: 0.05
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasCenterDome: {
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
      label: 'Emerald Banker Chandelier',
      values: { colorway: 'emerald_brass', accentColor: '', dropLength: 0.55, armCount: 4, hasCenterDome: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Pendant',
      values: { colorway: 'opal_walnut', accentColor: '', dropLength: 0.25, armCount: 3, hasCenterDome: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Reading Hall Chandelier',
      values: { colorway: 'amber_mahogany', accentColor: '', dropLength: 0.90, armCount: 6, hasCenterDome: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Library Glow',
      values: { colorway: 'emerald_brass', accentColor: '#FF9E2C', dropLength: 0.60, armCount: 4, hasCenterDome: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Five-Arm Open Candelabra',
      values: { colorway: 'amber_mahogany', accentColor: '#FFD166', dropLength: 0.40, armCount: 5, hasCenterDome: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'library_banker_desk_lamp',
    'tall_mahogany_bookshelf',
    'brass_wall_reading_sconce',
    'library_rolling_ladder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'amber_mahogany', 'opal_walnut'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dropLength = clamp(options.dropLength, 0.25, 0.95, 0.55);
  const armCount = clampInt(options.armCount, 3, 6, 4);
  const hasCenterDome = options.hasCenterDome !== undefined ? Boolean(options.hasCenterDome) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dropLength, armCount, hasCenterDome, nightMode, scale: scaleVal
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
    emerald_brass: {
      shade: '#267E58',
      wood: '#6E4726',
      brass: '#D4A24C',
      bronze: '#45392F',
      cord: '#5A3A22',
      glass: '#E9F6EE',
      glow: '#FFAA3B',
      shadeGlow: '#39A874'
    },
    amber_mahogany: {
      shade: '#D98634',
      wood: '#5C3120',
      brass: '#DFB04E',
      bronze: '#3A3533',
      cord: '#4A2C1D',
      glass: '#FFF1D6',
      glow: '#FF9E2C',
      shadeGlow: '#F2A33A'
    },
    opal_walnut: {
      shade: '#EFE6D2',
      wood: '#8F6039',
      brass: '#B8C4D0',
      bronze: '#454D59',
      cord: '#58524C',
      glass: '#F4F8FB',
      glow: '#FFE09E',
      shadeGlow: '#FFE6B8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const finialH = 0.13 * S;
  const domeH = hasCenterDome ? 0.15 * S : 0.0;
  const hubY = finialH + (hasCenterDome ? domeH + 0.05 * S : 0.09 * S);
  const rHub = 0.105 * S;
  const hubSpindleH = 0.34 * S;
  const hubTopY = hubY + 0.25 * S;
  const chainLen = dropLength * S;
  const canopyH = 0.11 * S;
  const rCanopy = 0.135 * S;
  const swayPivotY = hubTopY + chainLen;
  const totalH = swayPivotY + canopyH;
  const armSpan = (0.35 + (armCount - 3) * 0.025) * S;
  const armSocketY = hubY + 0.055 * S;
  const rShadeTop = 0.044 * S;
  const rShadeBot = 0.128 * S;
  const shadeH = 0.132 * S;
  const rDome = 0.168 * S;
  const pullDropLen = (hasCenterDome ? 0.28 : 0.23) * S;

  const L = strictLayout({
    S,
    finialH,
    domeH,
    hubY,
    rHub,
    hubSpindleH,
    hubTopY,
    chainLen,
    canopyH,
    rCanopy,
    swayPivotY,
    totalH,
    armSpan,
    armSocketY,
    rShadeTop,
    rShadeBot,
    shadeH,
    rDome,
    pullDropLen,
    armCount,
    hasCenterDome
  });

  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_lamp_bronze', 'secondary_trim', {
    color: pal.bronze,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade,
    roughness: 0.18,
    metalness: 0.08,
    emissive: pal.shadeGlow,
    emissiveIntensity: nightMode ? 0.38 : 0.05,
    dayEmissive: pal.shadeGlow,
    dayEmissiveIntensity: 0.05,
    nightEmissive: pal.shadeGlow,
    nightEmissiveIntensity: 0.38
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_bronze) matByName.mat_lamp_bronze.color.set(p.bronze);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_shade) {
      matByName.mat_lamp_shade.color.set(p.shade);
      setDayEmissive(matByName.mat_lamp_shade, p.shadeGlow, 0.05);
      setNightEmissive(matByName.mat_lamp_shade, p.shadeGlow, 0.38);
    }
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_bulb, gHex, 0.28);
      setNightEmissive(matByName.mat_lamp_bulb, gHex, 1.65);
    }
  });

  const latheSeg = lodSeg(18, 12);
  const tubeSeg = lodSeg(14, 8);
  const radialSeg = lodSeg(10, 6);

  // 1. Ceiling Rose Canopy (fixed on animGroup at ceiling plane y = L.totalH)
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.036 * S, 0.022 * S],
    [0.064 * S, 0.045 * S],
    [0.098 * S, 0.068 * S],
    [L.rCanopy * 0.92, 0.088 * S],
    [L.rCanopy, 0.098 * S],
    [L.rCanopy, L.canopyH],
    [0, L.canopyH]
  ], latheSeg));
  const canopyMesh = markNamedPart(makeMesh('lamp_ceiling_canopy', canopyGeo, matBrass));
  canopyMesh.position.set(0, L.swayPivotY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 1.03, 0],
    [L.rCanopy * 1.03, 0.022 * S],
    [L.rCanopy * 0.96, 0.028 * S],
    [0, 0.028 * S]
  ], latheSeg));
  const canopyCollar = makeMesh('lamp_canopy_collar', canopyCollarGeo, matBronze);
  canopyCollar.position.set(0, L.totalH - 0.028 * S, 0);
  animGroup.add(canopyCollar);
  canopyCollarGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.009 * S, 6, 6);
  for (let si = 0; si < 3; si++) {
    const sang = (si / 3) * Math.PI * 2 + Math.PI / 6;
    const screw = makeMesh(`lamp_canopy_screw_${si + 1}`, screwGeo, matBronze);
    screw.position.set(Math.cos(sang) * L.rCanopy * 0.78, L.totalH - 0.032 * S, Math.sin(sang) * L.rCanopy * 0.78);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const topLoopGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
  const topLoop = makeMesh('lamp_canopy_loop', topLoopGeo, matBronze);
  topLoop.position.set(0, L.swayPivotY - 0.012 * S, 0);
  animGroup.add(topLoop);
  topLoopGeo.dispose();

  // 2. Suspended Chandelier Pivot (Zeroed Rest Pose with gentle pendulum sway)
  const swayPivot = markNamedPart(mountPivotAtLocal('lamp_sway_pivot', animGroup, [0, L.swayPivotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 1.5, swayHz: 0.42 }
  }));

  const toSwayY = (worldY) => worldY - L.swayPivotY;

  // 3. Interlocking Suspension Chain & Braided Power Cord
  const linkStep = 0.044 * S;
  const linkCount = Math.max(4, Math.round(L.chainLen / linkStep));
  const linkGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12);
  linkGeo.scale(0.72, 1.28, 1.0);
  for (let li = 0; li < linkCount; li++) {
    const t = (li + 0.5) / linkCount;
    const ly = -t * L.chainLen;
    const link = makeMesh(`lamp_chain_link_${li + 1}`, linkGeo, matBronze);
    link.position.set(0, ly, 0);
    link.rotation.y = (li % 2 === 0) ? 0 : Math.PI * 0.5;
    swayPivot.add(link);
  }
  linkGeo.dispose();

  const cordPts = [];
  const cordSegs = 12;
  for (let ci = 0; ci <= cordSegs; ci++) {
    const t = ci / cordSegs;
    const ang = t * Math.PI * 3.0;
    const rHelix = 0.014 * S * Math.sin(t * Math.PI);
    cordPts.push([Math.cos(ang) * rHelix, -t * L.chainLen, Math.sin(ang) * rHelix]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, lodSeg(18, 10), 6, { capEnds: true });
  const cordMesh = makeMesh('lamp_braided_cord', cordGeo, matCord);
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const hubLoopGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 8, 14);
  const hubLoop = makeMesh('lamp_hub_loop', hubLoopGeo, matBrass);
  hubLoop.position.set(0, toSwayY(L.hubTopY + 0.012 * S), 0);
  swayPivot.add(hubLoop);
  hubLoopGeo.dispose();

  // 4. Central Walnut & Brass Spindle Hub
  const spindleGeo = makeLatheProfile([
    [0, -0.09 * S],
    [0.048 * S, -0.09 * S],
    [0.088 * S, -0.04 * S],
    [L.rHub, 0.0],
    [L.rHub * 0.96, 0.055 * S],
    [0.058 * S, 0.11 * S],
    [0.072 * S, 0.155 * S],
    [0.042 * S, 0.205 * S],
    [0.054 * S, 0.235 * S],
    [0.032 * S, 0.258 * S],
    [0, 0.258 * S]
  ], latheSeg);
  const spindleMesh = markNamedPart(makeMesh('lamp_central_spindle', spindleGeo, matWood));
  spindleMesh.position.set(0, toSwayY(L.hubY), 0);
  swayPivot.add(spindleMesh);
  spindleGeo.dispose();

  const hubBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [L.rHub * 1.08, -0.036 * S],
    [L.rHub * 1.14, -0.016 * S],
    [L.rHub * 1.14, 0.022 * S],
    [L.rHub * 1.08, 0.042 * S],
    [0, 0.042 * S]
  ], latheSeg));
  const hubBand = markNamedPart(makeMesh('lamp_hub_brass_collar', hubBandGeo, matBrass));
  hubBand.position.set(0, toSwayY(L.hubY + 0.012 * S), 0);
  swayPivot.add(hubBand);
  hubBandGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.076 * S, 0.016 * S],
    [0.062 * S, 0.036 * S],
    [0, 0.036 * S]
  ], latheSeg));
  const neckCollar = makeMesh('lamp_upper_neck_collar', neckCollarGeo, matBrass);
  neckCollar.position.set(0, toSwayY(L.hubY + 0.145 * S), 0);
  swayPivot.add(neckCollar);
  neckCollarGeo.dispose();

  // Front Brass Library Crest Plaque & Circular Medallion Decal
  const plaqueW = 0.074 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueW, 0.024 * S, 0.008 * S, 2, 2.5, 1.0));
  const plaqueMesh = markNamedPart(makeMesh('lamp_crest_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, toSwayY(L.hubY + 0.014 * S), L.rHub * 1.11);
  swayPivot.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_lamp_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5E4BC';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 18);
    ctx2d.lineTo(cx - 46, cy - 32);
    ctx2d.lineTo(cx - 42, cy + 20);
    ctx2d.lineTo(cx, cy + 32);
    ctx2d.lineTo(cx + 42, cy + 20);
    ctx2d.lineTo(cx + 46, cy - 32);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 18);
    ctx2d.lineTo(cx, cy + 32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5B95C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIBRIS', cx, cy + 62, w * 0.62);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('lamp_crest_decal', plaqueMesh, matCrestDecal, [plaqueW * 0.82, plaqueW * 0.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: swayPivot
  });

  // 5. Optional Central Opal Diffuser Dome & Brass Spider Ribs
  if (L.hasCenterDome) {
    const domeTopY = L.hubY - 0.025 * S;
    const domeBotY = L.finialH - 0.015 * S;
    const domeSpanH = domeTopY - domeBotY;
    const domeOuterGeo = makeLatheProfile([
      [0, 0],
      [L.rDome * 0.36, 0.006 * S],
      [L.rDome * 0.72, domeSpanH * 0.24],
      [L.rDome * 0.96, domeSpanH * 0.60],
      [L.rDome, domeSpanH * 0.88],
      [L.rDome * 0.90, domeSpanH],
      [0, domeSpanH]
    ], latheSeg);
    const domeGlass = markNamedPart(makeMesh('lamp_center_dome', domeOuterGeo, matShade));
    domeGlass.position.set(0, toSwayY(domeBotY), 0);
    swayPivot.add(domeGlass);
    domeOuterGeo.dispose();

    const domeRimGeo = new THREE.TorusGeometry(L.rDome * 0.99, 0.011 * S, 8, latheSeg);
    const domeRim = makeMesh('lamp_dome_brass_rim', domeRimGeo, matBrass);
    domeRim.rotation.x = Math.PI * 0.5;
    domeRim.position.set(0, toSwayY(domeTopY - 0.012 * S), 0);
    swayPivot.add(domeRim);
    domeRimGeo.dispose();

    const coreBulbGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
    const coreBulb = markNamedPart(makeMesh('lamp_center_core_bulb', coreBulbGeo, matBulb, false));
    coreBulb.position.set(0, toSwayY(domeBotY + domeSpanH * 0.52), 0);
    swayPivot.add(coreBulb);
    coreBulbGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const rang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cs = Math.cos(rang);
      const sn = Math.sin(rang);
      const ribPts = [
        [cs * L.rDome * 0.24, toSwayY(domeBotY + 0.004 * S), sn * L.rDome * 0.24],
        [cs * L.rDome * 0.76, toSwayY(domeBotY + domeSpanH * 0.25), sn * L.rDome * 0.76],
        [cs * L.rDome * 1.01, toSwayY(domeBotY + domeSpanH * 0.62), sn * L.rDome * 1.01],
        [cs * L.rDome * 0.98, toSwayY(domeTopY - 0.006 * S), sn * L.rDome * 0.98]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.009 * S, 0.009 * S, 0.008 * S], 10, 6, { capEnds: true });
      const ribMesh = makeMesh(`lamp_dome_rib_${ri + 1}`, ribGeo, matBrass);
      swayPivot.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // 6. Bottom Turned Brass Finial
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.012 * S],
    [0.026 * S, 0.036 * S],
    [0.018 * S, 0.062 * S],
    [0.038 * S, 0.092 * S],
    [0.056 * S, L.finialH * 0.92],
    [0.062 * S, L.finialH + 0.015 * S],
    [0, L.finialH + 0.015 * S]
  ], latheSeg));
  const finialMesh = markNamedPart(makeMesh('lamp_bottom_finial', finialGeo, matBrass));
  finialMesh.position.set(0, toSwayY(0), 0);
  swayPivot.add(finialMesh);
  finialGeo.dispose();

  // 7. Radial Scrolled Brass Arms, Ribbed Banker Shades & Glowing Edison Bulbs
  const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.038 * S, 0.022 * S],
    [0.052 * S, 0.044 * S],
    [0.048 * S, 0.064 * S],
    [0.028 * S, 0.072 * S],
    [0, 0.072 * S]
  ], latheSeg));

  const shadeGeo = makeLatheProfile([
    [0, L.shadeH],
    [L.rShadeTop, L.shadeH],
    [L.rShadeTop * 1.18, L.shadeH * 0.82],
    [L.rShadeBot * 0.72, L.shadeH * 0.50],
    [L.rShadeBot * 0.95, L.shadeH * 0.16],
    [L.rShadeBot, 0.008 * S],
    [L.rShadeBot * 0.95, 0],
    [L.rShadeBot * 0.88, 0.012 * S],
    [L.rShadeBot * 0.64, L.shadeH * 0.46],
    [L.rShadeTop * 0.82, L.shadeH * 0.84],
    [0, L.shadeH * 0.84]
  ], latheSeg);

  const shadeRimGeo = new THREE.TorusGeometry(L.rShadeBot * 0.97, 0.008 * S, 6, latheSeg);

  const bulbGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0.012 * S],
    [0.036 * S, 0.034 * S],
    [0.031 * S, 0.062 * S],
    [0.018 * S, 0.088 * S],
    [0, 0.095 * S]
  ], lodSeg(12, 8));

  const bulbGlassGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
  const thumbScrewGeo = new THREE.SphereGeometry(0.008 * S, 6, 6);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let ai = 0; ai < L.armCount; ai++) {
    const ang = (ai / L.armCount) * Math.PI * 2 + Math.PI / L.armCount;
    const cs = Math.cos(ang);
    const sn = Math.sin(ang);

    const armPts = [
      [cs * L.rHub * 0.82, toSwayY(L.hubY + 0.010 * S), sn * L.rHub * 0.82],
      [cs * L.armSpan * 0.42, toSwayY(L.hubY - 0.065 * S), sn * L.armSpan * 0.42],
      [cs * L.armSpan * 0.78, toSwayY(L.hubY - 0.028 * S), sn * L.armSpan * 0.78],
      [cs * L.armSpan, toSwayY(L.armSocketY + 0.055 * S), sn * L.armSpan],
      [cs * L.armSpan, toSwayY(L.armSocketY + 0.012 * S), sn * L.armSpan]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.012 * S], tubeSeg, radialSeg, { capEnds: true });
    const armMesh = makeMesh(`lamp_scroll_arm_${ai + 1}`, armGeo, matBrass);
    swayPivot.add(armMesh);
    armGeo.dispose();

    const bracePts = [
      [cs * 0.055 * S, toSwayY(L.hubY + 0.165 * S), sn * 0.055 * S],
      [cs * L.armSpan * 0.36, toSwayY(L.hubY + 0.145 * S), sn * L.armSpan * 0.36],
      [cs * L.armSpan * 0.62, toSwayY(L.hubY + 0.052 * S), sn * L.armSpan * 0.62],
      [cs * L.armSpan * 0.72, toSwayY(L.hubY - 0.018 * S), sn * L.armSpan * 0.72]
    ];
    const braceGeo = makeTaperedTube(bracePts, [0.009 * S, 0.008 * S, 0.008 * S, 0.009 * S], 10, 6, { capEnds: true });
    const braceMesh = makeMesh(`lamp_arm_brace_${ai + 1}`, braceGeo, matBronze);
    swayPivot.add(braceMesh);
    braceGeo.dispose();

    const tipX = cs * L.armSpan;
    const tipZ = sn * L.armSpan;
    const shadeBaseY = L.armSocketY - L.shadeH + 0.014 * S;

    const gallery = makeMesh(`lamp_gallery_${ai + 1}`, galleryGeo, matBrass);
    gallery.position.set(tipX, toSwayY(L.armSocketY - 0.016 * S), tipZ);
    swayPivot.add(gallery);

    const shade = markNamedPart(makeMesh(`lamp_shade_${ai + 1}`, shadeGeo, matShade));
    shade.position.set(tipX, toSwayY(shadeBaseY), tipZ);
    swayPivot.add(shade);

    const shadeRim = makeMesh(`lamp_shade_rim_${ai + 1}`, shadeRimGeo, matBrass);
    shadeRim.rotation.x = Math.PI * 0.5;
    shadeRim.position.set(tipX, toSwayY(shadeBaseY + 0.008 * S), tipZ);
    swayPivot.add(shadeRim);

    const bulb = makeMesh(`lamp_bulb_${ai + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(tipX, toSwayY(shadeBaseY + 0.002 * S), tipZ);
    swayPivot.add(bulb);

    const bulbGlass = makeMesh(`lamp_bulb_glass_${ai + 1}`, bulbGlassGeo, matGlass, false);
    bulbGlass.position.set(tipX, toSwayY(shadeBaseY + 0.040 * S), tipZ);
    swayPivot.add(bulbGlass);

    const screw = makeMesh(`lamp_gallery_screw_${ai + 1}`, thumbScrewGeo, matBronze);
    screw.position.set(tipX + cs * 0.048 * S, toSwayY(L.armSocketY + 0.024 * S), tipZ + sn * 0.048 * S);
    swayPivot.add(screw);

    const hubRivet = makeMesh(`lamp_hub_rivet_${ai + 1}`, rivetGeo, matBronze);
    hubRivet.position.set(cs * L.rHub * 1.14, toSwayY(L.hubY + 0.012 * S), sn * L.rHub * 1.14);
    swayPivot.add(hubRivet);
  }

  galleryGeo.dispose();
  shadeGeo.dispose();
  shadeRimGeo.dispose();
  bulbGeo.dispose();
  bulbGlassGeo.dispose();
  thumbScrewGeo.dispose();
  rivetGeo.dispose();

  // 8. Asymmetric Hero Detail: Brass Pull-Chain & Turned Walnut Acorn Tassel
  const pullX = L.rHub * 0.78;
  const pullZ = L.rHub * 0.42;
  const pullTopY = L.hubY - 0.022 * S;
  const pullBotY = pullTopY - L.pullDropLen;

  makeStrutBetween('lamp_pull_chain', [pullX, toSwayY(pullTopY), pullZ], [pullX, toSwayY(pullBotY + 0.032 * S), pullZ], 0.004 * S, matBrass, {
    embed: 0.010 * S,
    radialSeg: 6,
    parent: swayPivot
  });

  const beadGeo = new THREE.SphereGeometry(0.0075 * S, 6, 6);
  for (let bi = 1; bi <= 4; bi++) {
    const by = pullTopY - (bi / 5) * (L.pullDropLen - 0.035 * S);
    const bead = makeMesh(`lamp_pull_bead_${bi}`, beadGeo, matBrass);
    bead.position.set(pullX, toSwayY(by), pullZ);
    swayPivot.add(bead);
  }
  beadGeo.dispose();

  const acornGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.010 * S],
    [0.019 * S, 0.024 * S],
    [0.016 * S, 0.038 * S],
    [0.009 * S, 0.046 * S],
    [0, 0.048 * S]
  ], lodSeg(12, 8));
  const acornMesh = markNamedPart(makeMesh('lamp_pull_acorn', acornGeo, matWood));
  acornMesh.position.set(pullX, toSwayY(pullBotY), pullZ);
  swayPivot.add(acornMesh);
  acornGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', swayPivot, [0, toSwayY(L.hubY - 0.02 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', swayPivot, [pullX, toSwayY(pullBotY), pullZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(canopyMesh, {
    name: 'col_lamp_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayPivot, {
    name: 'col_lamp_chandelier',
    type: 'box',
    parentNode: swayPivot,
    layer: 'prop'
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