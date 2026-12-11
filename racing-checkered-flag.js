// Asset: racing_checkered_flag | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Trackside motorsport checkered flag with weighted curbing plinth, skinned waving cloth, and optional finish beacon & victory pennant.
export const meta = {
  id: 'racing_checkered_flag',
  name: 'Racing Checkered Flag',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'trackside_signage', 'finish_trigger', 'customizable_colorway'],
  sceneTags: ['racing', 'checkered', 'flag', 'motorsport', 'finish_line', 'signage', 'trackside'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front trackside approach point facing the racing line',
    top_stack: 'Front deck of the weighted marshal plinth for mounting a timer or trophy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix',
      options: ['grand_prix', 'rally_gold', 'night_circuit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 1.9,
      max: 3.2,
      step: 0.1
    },
    hasBeaconLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDualCrossFlag: {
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
      label: 'Grand Prix Finish Flag',
      values: { colorway: 'grand_prix', accentColor: '', poleHeight: 2.5, hasBeaconLight: true, hasDualCrossFlag: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marshal Flag',
      values: { colorway: 'rally_gold', accentColor: '', poleHeight: 1.9, hasBeaconLight: false, hasDualCrossFlag: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Championship Dual Flag',
      values: { colorway: 'grand_prix', accentColor: '', poleHeight: 3.1, hasBeaconLight: true, hasDualCrossFlag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Circuit Beacon Flag',
      values: { colorway: 'night_circuit', accentColor: '#00E5FF', poleHeight: 2.6, hasBeaconLight: true, hasDualCrossFlag: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rally Dual Pennant Stand',
      values: { colorway: 'rally_gold', accentColor: '#FF9E2C', poleHeight: 2.3, hasBeaconLight: false, hasDualCrossFlag: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'racing_start_gantry',
    'tire_stack_barrier',
    'pit_stop_tool_cart',
    'motorsport_podium_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix', 'rally_gold', 'night_circuit'], 'grand_prix');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 1.9, 3.2, 2.5);
  const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
  const hasDualCrossFlag = options.hasDualCrossFlag !== undefined ? Boolean(options.hasDualCrossFlag) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasBeaconLight, hasDualCrossFlag, nightMode, scale: scaleVal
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
    grand_prix:    { plinth: '#343B46', curb: '#C93B4B', curbAlt: '#F4F6FA', carbon: '#2A3038', chrome: '#C4CFD9', brass: '#D4A24C', beacon: '#FF9E2C', pennant: '#C93B4B' },
    rally_gold:    { plinth: '#2F3640', curb: '#D4A24C', curbAlt: '#262B33', carbon: '#38404B', chrome: '#B8C4D0', brass: '#E2B44F', beacon: '#FF9E2C', pennant: '#D4A24C' },
    night_circuit: { plinth: '#252B36', curb: '#2F6FD6', curbAlt: '#E6EEF8', carbon: '#232830', chrome: '#B5C3D4', brass: '#9AA8B8', beacon: '#00E5FF', pennant: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix;
  const glowHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const padH = 0.045 * S;
  const plinthW = 0.68 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.56 * S;
  const plinthTopY = padH + plinthH;
  const collarH = 0.14 * S;
  const rCollar = 0.072 * S;
  const rMastBot = 0.036 * S;
  const rMastTop = 0.024 * S;
  const mastTopY = poleHeight * S;
  const flagW = 1.08 * S;
  const flagH = 0.68 * S;
  const flagCenterY = mastTopY - flagH * 0.5 - 0.11 * S;
  const rBeacon = 0.056 * S;
  const beaconBaseY = mastTopY - 0.015 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, padH, plinthW, plinthH, plinthD, plinthTopY,
    collarH, rCollar, rMastBot, rMastTop, mastTopY,
    flagW, flagH, flagCenterY, rBeacon, beaconBaseY, smooth
  });

  const matRubber = makeMat('mat_flag_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_flag_plinth', 'primary_surface', {
    color: pal.plinth, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
  });
  const matCurb = makeMat('mat_flag_curb', 'cloth_accent', {
    color: pal.curb, roughness: 0.50, metalness: 0.04
  });
  const matCurbAlt = makeMat('mat_flag_curb_alt', 'secondary_trim', {
    color: pal.curbAlt, roughness: 0.48, metalness: 0.04
  });
  const matCarbon = makeMat('mat_flag_mast', 'metal_hardware', {
    color: pal.carbon, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.82, microKind: 'carbon_weave'
  });
  const matChrome = makeMat('mat_flag_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_flag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPennant = makeMat('mat_flag_pennant', 'cloth_accent', {
    color: pal.pennant, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false
  });

  const matCheckeredCloth = makeCanvasDecal('mat_checkered_cloth', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F8FA';
    ctx2d.fillRect(0, 0, w, h);
    const hoistW = Math.round(w * 0.075);
    const cols = 8;
    const rows = 5;
    const cellW = (w - hoistW) / cols;
    const cellH = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#1B1F26' : '#F6F7F9';
        ctx2d.fillRect(hoistW + c * cellW, r * cellH, Math.ceil(cellW), Math.ceil(cellH));
      }
    }
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, hoistW, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(hoistW - 3, 0);
    ctx2d.lineTo(hoistW - 3, h);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(200,208,220,0.55)';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(hoistW + 3, 3, w - hoistW - 6, h - 6);
    for (const gy of [0.14, 0.50, 0.86]) {
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(hoistW * 0.5, h * gy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.beginPath();
      ctx2d.arc(hoistW * 0.5, h * gy, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 320, roughness: 0.78, metalness: 0.02,
    doubleSide: true, transparent: false, polygonOffset: false
  });

  const matPlinthDecal = makeCanvasDecal('mat_plinth_finish_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    const sq = 16;
    for (let c = 0; c < Math.ceil(w / sq); c++) {
      ctx2d.fillStyle = c % 2 === 0 ? '#F5F7FA' : '#1D222B';
      ctx2d.fillRect(c * sq, 0, sq, 14);
      ctx2d.fillStyle = c % 2 === 1 ? '#F5F7FA' : '#1D222B';
      ctx2d.fillRect(c * sq, h - 14, sq, 14);
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 18, w - 12, h - 36);
    ctx2d.fillStyle = '#F7F8FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FINISH LINE', w * 0.5, h * 0.5 + 2, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
    const gHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_flag_plinth) matByName.mat_flag_plinth.color.set(p.plinth);
    if (matByName.mat_flag_curb) matByName.mat_flag_curb.color.set(p.curb);
    if (matByName.mat_flag_curb_alt) matByName.mat_flag_curb_alt.color.set(p.curbAlt);
    if (matByName.mat_flag_mast) matByName.mat_flag_mast.color.set(p.carbon);
    if (matByName.mat_flag_chrome) matByName.mat_flag_chrome.color.set(p.chrome);
    if (matByName.mat_flag_brass) matByName.mat_flag_brass.color.set(p.brass);
    if (matByName.mat_flag_pennant) matByName.mat_flag_pennant.color.set(p.pennant);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // 1. Weighted Motorsport Plinth Base
  const rubberPadGeo = makeRoundedBox(L.plinthW + 0.08 * S, L.padH, L.plinthD + 0.08 * S, 0.018 * S, {
    segments: 2, smoothness: L.smooth
  });
  const rubberPad = markNamedPart(makeMesh('flag_rubber_pad', rubberPadGeo, matRubber));
  rubberPad.position.set(0, L.padH * 0.5, 0);
  animGroup.add(rubberPad);
  rubberPadGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.86, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('flag_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Curbing side stripes (stepped proud to prevent Z-fighting)
  const stripeGeo = makeRoundedBox(0.022 * S, L.plinthH * 0.42, 0.12 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const [idx, sz] of [-0.14, 0, 0.14].entries()) {
      const stripe = makeMesh(
        `plinth_curb_${sx > 0 ? 'l' : 'r'}_${idx + 1}`,
        stripeGeo,
        idx % 2 === 0 ? matCurb : matCurbAlt
      );
      stripe.position.set(sx * (L.plinthW * 0.475), L.padH + L.plinthH * 0.42, sz * S);
      stripe.rotation.z = -sx * 0.14;
      animGroup.add(stripe);
    }
  }
  stripeGeo.dispose();

  // Front & rear recessed finish-line badge frames + decals
  const badgeFrameGeo = makeRecessedPanel(0.36 * S, 0.135 * S, 0.032 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const frontBadge = markNamedPart(makeMesh('plinth_front_badge', badgeFrameGeo, matChrome));
  frontBadge.position.set(0, L.padH + L.plinthH * 0.48, L.plinthD * 0.462);
  frontBadge.rotation.x = -0.14;
  animGroup.add(frontBadge);
  mountSurfaceDecal('plinth_front_decal', frontBadge, matPlinthDecal, [0.30 * S, 0.095 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBadge = makeMesh('plinth_rear_badge', badgeFrameGeo, matChrome);
  rearBadge.position.set(0, L.padH + L.plinthH * 0.48, -L.plinthD * 0.462);
  rearBadge.rotation.set(-0.14, Math.PI, 0);
  animGroup.add(rearBadge);
  mountSurfaceDecal('plinth_rear_decal', rearBadge, matPlinthDecal, [0.30 * S, 0.095 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });
  badgeFrameGeo.dispose();

  // Corner anchor bolts on plinth deck (rich top-down detail)
  const rBolt = 0.022 * S;
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rBolt * 1.25, 0], [rBolt * 1.25, 0.012 * S],
    [rBolt * 0.85, 0.014 * S], [rBolt * 0.85, 0.030 * S], [0, 0.034 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.34), L.plinthTopY - 0.012 * S, sz * (L.plinthD * 0.32));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Cast mast collar + 4 diagonal gusset ribs
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCollar * 1.55, 0], [L.rCollar * 1.55, 0.026 * S],
    [L.rCollar * 1.18, 0.044 * S], [L.rCollar * 1.06, L.collarH * 0.72],
    [L.rCollar * 0.86, L.collarH], [0, L.collarH]
  ], lodSeg(16, 10)));
  const collarMesh = markNamedPart(makeMesh('mast_base_collar', collarGeo, matChrome));
  collarMesh.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pBase = [Math.cos(ang) * L.rCollar * 2.15, L.plinthTopY - 0.012 * S, Math.sin(ang) * L.rCollar * 1.95];
    const pTop = [Math.cos(ang) * L.rCollar * 0.82, L.plinthTopY + L.collarH * 0.82, Math.sin(ang) * L.rCollar * 0.82];
    makeStrutBetween(`mast_gusset_${i + 1}`, pBase, pTop, [0.016 * S, 0.012 * S], matCarbon, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 2. Tapered Carbon Flagpole Mast & Asymmetric Timing Conduit
  const mastBaseY = L.plinthTopY + L.collarH * 0.5;
  const mastGeo = makeLatheProfile([
    [0, mastBaseY],
    [L.rMastBot, mastBaseY],
    [L.rMastBot * 0.94, mastBaseY + (L.mastTopY - mastBaseY) * 0.35],
    [L.rMastTop * 1.06, mastBaseY + (L.mastTopY - mastBaseY) * 0.75],
    [L.rMastTop, L.mastTopY],
    [0, L.mastTopY]
  ], lodSeg(16, 10));
  const mastMesh = markNamedPart(makeMesh('flag_pole_mast', mastGeo, matCarbon));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // Decorative mast grip/telemetry rings
  const ringGeo = new THREE.TorusGeometry(L.rMastBot * 1.12, 0.011 * S, 8, lodSeg(16, 10));
  for (const [rIdx, frac] of [0.22, 0.48, 0.68].entries()) {
    const ring = makeMesh(`mast_trim_ring_${rIdx + 1}`, ringGeo, rIdx === 1 ? matCurb : matChrome);
    ring.rotation.x = Math.PI * 0.5;
    const ry = mastBaseY + (L.mastTopY - mastBaseY) * frac;
    const taperScale = 1.0 - frac * 0.25;
    ring.scale.set(taperScale, taperScale, 1.0);
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // Asymmetric timing cable conduit on -X side of mast (hero asymmetry + back_34 detail)
  const conduitTopY = L.flagCenterY - L.flagH * 0.5 - 0.14 * S;
  const conduitGeo = makeTaperedTube([
    [-L.rCollar * 1.15, L.plinthTopY - 0.01 * S, -0.02 * S],
    [-L.rMastBot * 1.45, mastBaseY + 0.18 * S, -0.018 * S],
    [-L.rMastBot * 1.32, (mastBaseY + conduitTopY) * 0.55, -0.016 * S],
    [-L.rMastTop * 1.15, conduitTopY, -0.012 * S]
  ], 0.011 * S, 10, 8, { capEnds: true });
  const conduitMesh = makeMesh('mast_timing_conduit', conduitGeo, matBrass);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const sensorBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.11 * S, 0.062 * S, 0.010 * S, 1, 2.4));
  const sensorBox = markNamedPart(makeMesh('mast_telemetry_box', sensorBoxGeo, matPlinth));
  sensorBox.position.set(-L.rMastBot * 1.48, conduitTopY - 0.02 * S, -0.012 * S);
  animGroup.add(sensorBox);
  sensorBoxGeo.dispose();

  // 3. Flag Hoist Swivel Collars, Grommet Rings & Skinned Waving Checkered Cloth
  const flagTopY = L.flagCenterY + L.flagH * 0.5;
  const flagBotY = L.flagCenterY - L.flagH * 0.5;
  const swivelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [L.rMastTop * 1.48, -0.026 * S], [L.rMastTop * 1.56, 0],
    [L.rMastTop * 1.48, 0.026 * S], [0, 0.026 * S]
  ], 14));
  for (const [sIdx, sy] of [flagBotY + 0.04 * S, L.flagCenterY, flagTopY - 0.04 * S].entries()) {
    const swivel = makeMesh(`flag_swivel_collar_${sIdx + 1}`, swivelGeo, matBrass);
    swivel.position.set(0, sy, 0);
    animGroup.add(swivel);

    const grommetRing = makeMesh(
      `flag_grommet_ring_${sIdx + 1}`,
      new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 12),
      matChrome
    );
    grommetRing.position.set(L.rMastTop * 1.42, sy, 0);
    animGroup.add(grommetRing);
  }
  swivelGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [L.rMastTop * 1.15, L.flagCenterY, 0], {
    role: 'flag_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y', 'z'],
    limitsDeg: { y: [-28, 28], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 9, swayHz: 1.35 }
  }));

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.012 * S, {
    segX: lodSeg(18, 10),
    segY: lodSeg(10, 6),
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.96,
    curveZ: 0.045 * S,
    pleatAmp: 0.052 * S,
    pleatCount: 2.5,
    centered: true
  });
  flagGeo.translate(L.flagW * 0.5 - 0.008 * S, 0, 0);
  const flagRig = bindAutoSkinByAxis('flag_checkered_cloth', flagGeo, matCheckeredCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  if (flagRig.mesh) {
    markNamedPart(flagRig.mesh);
    flagRig.mesh.receiveShadow = false;
  }
  flagGeo.dispose();

  // 4. Finial Cap OR Marshal Finish Beacon Light
  if (hasBeaconLight) {
    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, [0, L.beaconBaseY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.18, 0.025 * S],
      [L.rBeacon * 0.98, 0.045 * S], [0, 0.045 * S]
    ], 16));
    const beaconBase = makeMesh('beacon_housing_base', beaconBaseGeo, matCarbon);
    beaconPivot.add(beaconBase);
    beaconBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0.036 * S], [L.rBeacon * 0.62, 0.036 * S], [L.rBeacon * 0.68, 0.088 * S],
      [L.rBeacon * 0.48, 0.132 * S], [0, 0.145 * S]
    ], 14);
    const coreMesh = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconPivot.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0.038 * S], [L.rBeacon * 0.96, 0.038 * S], [L.rBeacon * 0.98, 0.102 * S],
      [L.rBeacon * 0.78, 0.152 * S], [L.rBeacon * 0.35, 0.178 * S], [0, 0.184 * S]
    ], 16);
    const domeMesh = makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false);
    beaconPivot.add(domeMesh);
    domeGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.168 * S], [L.rBeacon * 0.72, 0.168 * S], [L.rBeacon * 0.56, 0.196 * S], [0, 0.212 * S]
    ], 14));
    const topCap = makeMesh('beacon_top_cap', topCapGeo, matChrome);
    beaconPivot.add(topCap);
    topCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5;
      makeStrutBetween(
        `beacon_guard_${i + 1}`,
        [Math.cos(a) * L.rBeacon * 1.06, 0.025 * S, Math.sin(a) * L.rBeacon * 1.06],
        [Math.cos(a) * L.rBeacon * 0.68, 0.182 * S, Math.sin(a) * L.rBeacon * 0.68],
        0.0075 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: beaconPivot }
      );
    }

    // Small status LED bar on telemetry box
    const statusLedGeo = makeRoundedBox(0.016 * S, 0.055 * S, 0.018 * S, 0.004 * S, 1, 2.2);
    const statusLed = makeMesh('telemetry_status_led', statusLedGeo, matBeaconCore, false);
    statusLed.position.set(-L.rMastBot * 1.48 - 0.032 * S, conduitTopY - 0.02 * S, -0.012 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.mastTopY - 0.012 * S],
      [L.rMastTop * 1.45, L.mastTopY - 0.012 * S],
      [L.rMastTop * 1.55, L.mastTopY + 0.018 * S],
      [L.rMastTop * 0.92, L.mastTopY + 0.042 * S],
      [L.rMastTop * 1.85, L.mastTopY + 0.088 * S],
      [L.rMastTop * 1.65, L.mastTopY + 0.132 * S],
      [L.rMastTop * 0.68, L.mastTopY + 0.168 * S],
      [0, L.mastTopY + 0.186 * S]
    ], 16));
    const finialMesh = markNamedPart(makeMesh('mast_aero_finial', finialGeo, matBrass));
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 5. Optional Dual Crossed Victory Pennant Arm
  if (hasDualCrossFlag) {
    const armAttachY = flagBotY - 0.14 * S;
    const armClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.085 * S, 0.085 * S, 0.014 * S, 1, 2.4));
    const armClamp = markNamedPart(makeMesh('dual_flag_clamp', armClampGeo, matChrome));
    armClamp.position.set(0, armAttachY, 0);
    animGroup.add(armClamp);
    armClampGeo.dispose();

    const pArmStart = [-0.015 * S, armAttachY, 0];
    const pArmEnd = [-0.62 * S, armAttachY + 0.34 * S, 0];
    makeStrutBetween('dual_flag_boom', pArmStart, pArmEnd, [0.018 * S, 0.014 * S], matCarbon, {
      embed: 0.016 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween(
      'dual_flag_brace',
      [-0.015 * S, armAttachY - 0.16 * S, 0],
      [-0.28 * S, armAttachY + 0.15 * S, 0],
      0.010 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const boomTipGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.012 * S], [0.024 * S, 0.036 * S], [0, 0.056 * S]
    ], 12);
    const boomTip = makeMesh('dual_flag_boom_tip', boomTipGeo, matBrass);
    boomTip.position.set(pArmEnd[0], pArmEnd[1], 0);
    boomTip.rotation.z = Math.PI * 0.34;
    animGroup.add(boomTip);
    boomTipGeo.dispose();

    const pennantGeo = makeBeveledExtrude(
      [
        [0, 0.12 * S],
        [-0.48 * S, 0.34 * S],
        [-0.44 * S, 0.10 * S],
        [-0.22 * S, -0.02 * S],
        [0, -0.10 * S]
      ],
      0.014 * S,
      0.004 * S,
      { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    );
    const pennantMesh = markNamedPart(makeMesh('victory_side_pennant', pennantGeo, matPennant));
    pennantMesh.position.set(-0.04 * S, armAttachY - 0.02 * S, 0);
    animGroup.add(pennantMesh);
    pennantGeo.dispose();
  }

  // 6. Standard Sockets & Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([rubberPad, plinthMesh, collarMesh], {
    name: 'col_flag_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh], {
    name: 'col_flag_mast',
    type: 'capsule',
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