// Asset: sticky_honey_wall | Pack: platformer | OpenPoly3D V1.0 Recipe
// Modular 2.0m sticky honey wall with 3-tier hive timber frame, sculpted honeycomb relief, viscous drips, and optional feeder spout.

export const meta = {
  id: 'sticky_honey_wall',
  name: 'Sticky Honey Wall',
  pack: 'platformer',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'sticky_climb_surface', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['platformer', 'honey', 'sticky', 'wall', 'honeycomb', 'modular', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall seam anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular wall seam anchor at x = +1.0m',
    top_stack: 'Top center of honey cornice for stacking platforms or collectibles',
    wall_mount: 'Front sticky honey face center for attaching status VFX or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_clover',
      options: ['golden_clover', 'amber_wildflower', 'royal_berry_jelly']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.4,
      max: 3.6,
      step: 0.2
    },
    honeycombRows: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHoneySpout: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Clover Honey Wall',
      values: { colorway: 'golden_clover', accentColor: '', wallHeight: 3.0, honeycombRows: 3, hasHoneySpout: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Honey Wall',
      values: { colorway: 'golden_clover', accentColor: '', wallHeight: 2.4, honeycombRows: 2, hasHoneySpout: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Wildflower Cascade',
      values: { colorway: 'amber_wildflower', accentColor: '', wallHeight: 3.6, honeycombRows: 4, hasHoneySpout: true, nightMode: false }
    },
    night_or_state: {
      label: 'Luminous Royal Jelly Wall',
      values: { colorway: 'royal_berry_jelly', accentColor: '#FF9E2C', wallHeight: 3.0, honeycombRows: 4, hasHoneySpout: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Spoutless Amber Hive Wall',
      values: { colorway: 'amber_wildflower', accentColor: '#FFCA3A', wallHeight: 3.2, honeycombRows: 3, hasHoneySpout: false, nightMode: false }
    }
  },
  relatedAssets: [
    'sticky_honey_floor_tile',
    'bouncing_jelly_pad',
    'honeycomb_bridge_span',
    'giant_beehive_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_clover', 'amber_wildflower', 'royal_berry_jelly'], 'golden_clover');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
  const honeycombRows = clampInt(options.honeycombRows, 2, 4, 3);
  const hasHoneySpout = options.hasHoneySpout !== undefined ? Boolean(options.hasHoneySpout) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, wallHeight, honeycombRows, hasHoneySpout, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    golden_clover:     { timber: '#8E5A32', timberDark: '#5E391E', wax: '#E6A832', honey: '#F59E0B', brass: '#D4A24C', iron: '#3A414A', glow: '#FFCC33' },
    amber_wildflower:  { timber: '#7A4728', timberDark: '#4D2B18', wax: '#D4832A', honey: '#D96B0B', brass: '#CC943E', iron: '#343A42', glow: '#FF9E2C' },
    royal_berry_jelly: { timber: '#63435E', timberDark: '#412A3E', wax: '#D97B93', honey: '#E04878', brass: '#D4A24C', iron: '#363946', glow: '#FF5E9C' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_clover;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.34;
  const dadoH = 0.38;
  const corniceH = 0.24;
  const coreH = wallH - dadoH - corniceH;
  const panelW = 1.54;
  const panelH = coreH - 0.16;
  const panelCenterY = dadoH + coreH * 0.5;
  const frontZ = wallD * 0.5;
  const backZ = -wallD * 0.5;
  const L = strictLayout({
    wallW, wallH, wallD, dadoH, corniceH, coreH,
    panelW, panelH, panelCenterY, frontZ, backZ,
    honeycombRows, hasHoneySpout
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matTimber = makeMat('mat_hive_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherVal, aoYRange: [0, L.wallH]
  });
  const matTimberDark = makeMat('mat_hive_timber_dark', 'wood_natural', {
    color: pal.timberDark, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherVal, aoYRange: [0, L.wallH]
  });
  const matWax = makeMat('mat_hive_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.03,
    aoMode: 'warm', aoYRange: [0, L.wallH]
  });
  const matHoney = makeMat('mat_sticky_honey', 'primary_surface', {
    color: pal.honey, roughness: 0.12, metalness: 0.04,
    clearcoat: 0.92, clearcoatRoughness: 0.08,
    hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06,
    aoMode: 'warm', aoYRange: [0, L.wallH],
    emissive: pal.honey, emissiveIntensity: nightMode ? 0.18 : 0.02,
    dayEmissive: pal.honey, dayEmissiveIntensity: 0.02,
    nightEmissive: pal.honey, nightEmissiveIntensity: 0.18
  });
  const matBrass = makeMat('mat_hive_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hive_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matNectarGlow = makeMat('mat_nectar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_clover;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hive_timber) matByName.mat_hive_timber.color.set(p.timber);
    if (matByName.mat_hive_timber_dark) matByName.mat_hive_timber_dark.color.set(p.timberDark);
    if (matByName.mat_hive_wax) matByName.mat_hive_wax.color.set(p.wax);
    if (matByName.mat_sticky_honey) {
      matByName.mat_sticky_honey.color.set(p.honey);
      setDayEmissive(matByName.mat_sticky_honey, p.honey, 0.02);
      setNightEmissive(matByName.mat_sticky_honey, p.honey, 0.18);
    }
    if (matByName.mat_hive_brass) matByName.mat_hive_brass.color.set(p.brass);
    if (matByName.mat_hive_iron) matByName.mat_hive_iron.color.set(p.iron);
    if (matByName.mat_nectar_glow) {
      matByName.mat_nectar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_nectar_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_nectar_glow, gHex, 1.45);
    }
  });

  // 1. Primary 3-Tier Modular Structure (Strictly 2.000m flat X mating faces, zero Y overlap)
  const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.056, 0.014, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
  const dadoMesh = markNamedPart(makeMesh('wall_dado', dadoGeo, matTimberDark));
  dadoMesh.position.set(0, L.dadoH * 0.5, 0);
  animGroup.add(dadoMesh);
  dadoGeo.dispose();

  const coreGeo = makeRoundedBox(L.wallW, L.coreH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const coreMesh = markNamedPart(makeMesh('wall_core', coreGeo, matTimber));
  coreMesh.position.set(0, L.dadoH + L.coreH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.016, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTimberDark));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  // Side timber stiles + chunky 1.5x brass rivets (strictly inboard |x| <= 0.94m)
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.coreH - 0.016, L.wallD + 0.036, 0.012, 2, smoothVal));
  const rRivet = 0.016;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const stile = markNamedPart(makeMesh(`wall_stile_${tag}`, stileGeo, matTimberDark));
    stile.position.set(sgn * 0.875, L.dadoH + L.coreH * 0.5, 0);
    animGroup.add(stile);

    for (const [ri, ry] of [[1, L.dadoH + 0.16], [2, L.wallH - L.corniceH - 0.16]]) {
      const rivF = makeMesh(`stile_rivet_f_${tag}_${ri}`, rivetGeo, matBrass);
      rivF.position.set(sgn * 0.875, ry, L.frontZ + 0.022);
      const rivB = makeMesh(`stile_rivet_b_${tag}_${ri}`, rivetGeo, matIron);
      rivB.position.set(sgn * 0.875, ry, L.backZ - 0.022);
      animGroup.add(rivF, rivB);
    }
  }
  stileGeo.dispose();
  rivetGeo.dispose();

  // 2. Front Recessed Honeycomb Frame & Glossy Sticky Honey Coating
  const frameDepth = 0.056;
  const frameBorder = 0.064;
  const recessDepth = 0.028;
  const recessGeo = makeRecessedPanel(L.panelW, L.panelH, frameDepth, frameBorder, recessDepth, 0.012, { upAxis: '+z' });
  const recessMesh = markNamedPart(makeMesh('honey_recess_frame', recessGeo, matWax));
  recessMesh.position.set(0, L.panelCenterY, L.frontZ + 0.014);
  animGroup.add(recessMesh);
  recessGeo.dispose();

  const coatGeo = makeRoundedBox(L.panelW - frameBorder * 2 - 0.008, L.panelH - frameBorder * 2 - 0.008, 0.028, 0.010, 2, 2.2);
  const coatMesh = markNamedPart(makeMesh('honey_coat_slab', coatGeo, matHoney));
  coatMesh.position.set(0, L.panelCenterY, L.frontZ + 0.024);
  animGroup.add(coatMesh);
  coatGeo.dispose();

  // Sculpted 3D Hexagonal Honeycomb Cells (Driven by honeycombRows)
  const makeHexPts = (rad) => {
    const pts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 + Math.PI / 6;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const rHexOuter = Math.min(0.165, (L.panelH - 0.24) / (L.honeycombRows * 1.95));
  const rHexInner = rHexOuter * 0.64;
  const hexRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rHexOuter), 0.026, 0.007, { axis: 'z', cornerRadius: 0.014, bevelSegments: 2 }));
  const hexCoreGeo = makeBeveledExtrude(makeHexPts(rHexInner), 0.014, 0.004, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 });

  const usableH = L.panelH - frameBorder * 2 - rHexOuter * 2.2;
  const rowStepY = L.honeycombRows > 1 ? usableH / (L.honeycombRows - 1) : 0;
  const cols = 4;
  const colSpanX = L.panelW - frameBorder * 2 - rHexOuter * 2.8;
  const colStepX = colSpanX / (cols - 1);
  let cellIdx = 0;

  for (let r = 0; r < L.honeycombRows; r++) {
    const cy = L.honeycombRows > 1
      ? (L.panelCenterY - usableH * 0.5 + r * rowStepY)
      : L.panelCenterY;
    const rowShiftX = (r % 2 === 1) ? 0.055 : -0.055;
    for (let c = 0; c < cols; c++) {
      cellIdx++;
      const cx = -colSpanX * 0.5 + c * colStepX + rowShiftX;
      const zJut = 0.004 * (rand() - 0.5);
      const hexRim = makeMesh(`honeycomb_cell_${cellIdx}`, hexRimGeo, matWax);
      hexRim.position.set(cx, cy, L.frontZ + 0.036 + zJut);
      hexRim.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(hexRim);

      // Localized glowing nectar cores on 3 focal cells (<= 10% emissive area)
      const isGlowCore = (r === 0 && c === 1) || (r === L.honeycombRows - 1 && c === 2) || (L.honeycombRows >= 3 && r === 1 && c === 0);
      if (isGlowCore) {
        const core = makeMesh(`nectar_glow_core_${cellIdx}`, hexCoreGeo, matNectarGlow, false);
        core.position.set(cx, cy, L.frontZ + 0.047 + zJut);
        animGroup.add(core);
      }
    }
  }
  hexRimGeo.dispose();
  hexCoreGeo.dispose();

  // 3. Top-Down Overflowing Honey Crest & Cascading Viscous Front Drips
  const topCapGeo = makeRoundedBox(1.76, 0.048, L.wallD + 0.096, 0.020, 2, 2.15);
  const topCap = markNamedPart(makeMesh('honey_top_cap', topCapGeo, matHoney));
  topCap.position.set(0, L.wallH + 0.014, 0.008);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const topSwirlGeo = makeSmoothBlob(0.24, { wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 2.4, scaleY: 0.16, scaleZ: 0.72, seed: 11 });
  const topSwirl = makeMesh('honey_top_swirl', topSwirlGeo, matWax);
  topSwirl.position.set(0.08, L.wallH + 0.034, 0.0);
  animGroup.add(topSwirl);
  topSwirlGeo.dispose();

  const dripSpecs = [
    { x: -0.52, len: 0.54, rTop: 0.042, rBot: 0.022 },
    { x: -0.14, len: 0.78, rTop: 0.048, rBot: 0.024 },
    { x:  0.26, len: 0.46, rTop: 0.038, rBot: 0.020 },
    { x:  0.58, len: 0.66, rTop: 0.044, rBot: 0.023 }
  ];
  const rBulb = 0.036;
  const bulbGeo = makeSmoothBlob(rBulb, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.92, scaleY: 1.28, scaleZ: 0.88, seed: 5 });
  for (let i = 0; i < dripSpecs.length; i++) {
    const d = dripSpecs[i];
    const yTop = L.wallH + 0.008;
    const yBot = yTop - d.len;
    const zLip = L.frontZ + 0.046;
    const pts = [
      [d.x, yTop, zLip - 0.016],
      [d.x, yTop - 0.08, zLip + 0.006],
      [d.x + (i % 2 === 0 ? 0.012 : -0.012), yTop - d.len * 0.55, zLip + 0.004],
      [d.x, yBot, zLip]
    ];
    const dripGeo = makeTaperedTube(pts, [d.rTop, d.rTop * 0.78, d.rBot * 0.95, d.rBot], 10, 8, { capEnds: true });
    const dripMesh = makeMesh(`honey_drip_front_${i + 1}`, dripGeo, matHoney);
    animGroup.add(dripMesh);
    dripGeo.dispose();

    const bulb = makeMesh(`honey_bulb_front_${i + 1}`, bulbGeo, matHoney);
    bulb.position.set(d.x, yBot - 0.018, zLip);
    animGroup.add(bulb);
  }
  bulbGeo.dispose();

  // Sticky Honey Puddles pooled on front dado ledge
  const puddleGeo = makeSmoothBlob(0.18, { wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.45, scaleY: 0.14, scaleZ: 0.52, seed: 19 });
  for (const [pi, px] of [[1, -0.34], [2, 0.24]]) {
    const pud = makeMesh(`honey_dado_puddle_${pi}`, puddleGeo, matHoney);
    pud.position.set(px, L.dadoH + 0.008, L.frontZ + 0.016);
    animGroup.add(pud);
  }
  puddleGeo.dispose();

  // 4. Optional Asymmetric Beehive Feeder Spout (Controlled by hasHoneySpout)
  if (L.hasHoneySpout) {
    const spoutX = -0.58;
    const spoutY = L.wallH - L.corniceH - 0.22;
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095, 0], [0.095, 0.026], [0.068, 0.042], [0, 0.042]
    ], 12));
    const flange = markNamedPart(makeMesh('spout_mount_flange', flangeGeo, matIron));
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(spoutX, spoutY, L.frontZ + 0.028);
    animGroup.add(flange);
    flangeGeo.dispose();

    const pipeGeo = makeTaperedTube([
      [spoutX, spoutY, L.frontZ + 0.032],
      [spoutX, spoutY + 0.012, L.frontZ + 0.155],
      [spoutX, spoutY - 0.065, L.frontZ + 0.195]
    ], [0.048, 0.044, 0.036], 10, 10, { capEnds: true });
    const pipeMesh = markNamedPart(makeMesh('honey_feeder_spout', pipeGeo, matBrass));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const streamGeo = makeTaperedTube([
      [spoutX, spoutY - 0.065, L.frontZ + 0.192],
      [spoutX + 0.012, spoutY - 0.36, L.frontZ + 0.14],
      [spoutX + 0.02, L.dadoH + 0.012, L.frontZ + 0.038]
    ], [0.028, 0.020, 0.034], 12, 8, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('spout_honey_stream', streamGeo, matHoney));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const nozzleRingGeo = new THREE.TorusGeometry(0.042, 0.010, 6, 12);
    const nozzleRing = makeMesh('spout_nozzle_collar', nozzleRingGeo, matIron);
    nozzleRing.rotation.x = Math.PI * 0.5;
    nozzleRing.position.set(spoutX, spoutY - 0.055, L.frontZ + 0.192);
    animGroup.add(nozzleRing);
    nozzleRingGeo.dispose();
  }

  // 5. Back-3/4 Architectural Bracing & Seepage Detail (Never a blank back slab)
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.62, 0.11, 0.042, 0.010, 1, 2.5));
  const braceTop = markNamedPart(makeMesh('back_brace_top', braceGeo, matTimberDark));
  braceTop.position.set(0, L.wallH - L.corniceH - 0.22, L.backZ - 0.016);
  const braceBot = markNamedPart(makeMesh('back_brace_bot', braceGeo, matTimberDark));
  braceBot.position.set(0, L.dadoH + 0.22, L.backZ - 0.016);
  animGroup.add(braceTop, braceBot);
  braceGeo.dispose();

  const diagBrace = makeStrutBetween(
    'back_brace_diagonal',
    [-0.72, L.dadoH + 0.24, L.backZ - 0.018],
    [0.72, L.wallH - L.corniceH - 0.24, L.backZ - 0.018],
    0.036, matTimberDark, { embed: 0.02, radialSeg: 6, parent: animGroup }
  );
  markNamedPart(diagBrace);

  const seepGeo = makeSmoothBlob(0.26, { wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.5, scaleY: 0.85, scaleZ: 0.12, seed: 23 });
  const seepMesh = makeMesh('back_honey_seepage', seepGeo, matHoney);
  seepMesh.position.set(0.18, L.panelCenterY + 0.18, L.backZ - 0.012);
  animGroup.add(seepMesh);
  seepGeo.dispose();

  for (const [bi, bx, blen] of [[1, 0.06, 0.42], [2, 0.34, 0.34]]) {
    const bDripGeo = makeTaperedTube([
      [bx, L.wallH + 0.005, L.backZ - 0.038],
      [bx, L.wallH - blen * 0.5, L.backZ - 0.042],
      [bx, L.wallH - blen, L.backZ - 0.036]
    ], [0.032, 0.022, 0.018], 8, 8, { capEnds: true });
    const bDrip = makeMesh(`honey_drip_back_${bi}`, bDripGeo, matHoney);
    animGroup.add(bDrip);
    bDripGeo.dispose();
  }

  // 6. Front Sticky Grip Warning Badge Decal on Dado (with explicit maxWidth on fillText)
  const matBadgeDecal = makeCanvasDecal('mat_sticky_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2512';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F59E0B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFCC33';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STICKY', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('dado_sticky_badge', dadoMesh, matBadgeDecal, [0.42, 0.18], {
    face: '+z',
    offsetUV: [0.44, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 7. Standard 2.0m Modular Sockets & Analytical Physics Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.wallH + 0.038, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('wall_mount', animGroup, [0, L.panelCenterY, L.frontZ + 0.052], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_sticky_honey_wall',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}