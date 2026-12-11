// Asset: cylindrical_alien_fish_tank | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted cylindrical xenobiology aquarium with animated alien fish specimen, recessed telemetry console, and hinged containment hatch.

export const meta = {
  id: 'cylindrical_alien_fish_tank',
  name: 'Cylindrical Alien Fish Tank',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'emissive_lamp', 'customizable_colorway'],
  sceneTags: ['scifi', 'alien', 'aquarium', 'fish_tank', 'specimen', 'lab', 'bioluminescent', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the illuminated specimen chamber for alien fish or floating relics',
    top_stack: 'Top center of the hinged containment hatch for stacking lab scanners or small props',
    slot_1: 'Front telemetry console ledge for placing sample vials or access cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xeno_titanium',
      options: ['xeno_titanium', 'abyssal_brass', 'bio_hazard_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.15,
      step: 0.05
    },
    hasSideCanisters: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xeno Titanium Tank',
      values: { colorway: 'xeno_titanium', accentColor: '', tankHeight: 1.65, hasSideCanisters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Specimen Pod',
      values: { colorway: 'abyssal_brass', accentColor: '', tankHeight: 1.25, hasSideCanisters: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bio-Lab Containment',
      values: { colorway: 'bio_hazard_lab', accentColor: '', tankHeight: 2.10, hasSideCanisters: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Chamber',
      values: { colorway: 'xeno_titanium', accentColor: '#00E5FF', tankHeight: 1.75, hasSideCanisters: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Open Abyssal Column',
      values: { colorway: 'abyssal_brass', accentColor: '#FF3B6B', tankHeight: 1.90, hasSideCanisters: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bio_sample_centrifuge',
    'alien_coral_terrarium',
    'cryo_specimen_capsule',
    'lab_telemetry_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xeno_titanium', 'abyssal_brass', 'bio_hazard_lab'], 'xeno_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.20, 2.15, 1.65);
  const hasSideCanisters = options.hasSideCanisters !== undefined ? Boolean(options.hasSideCanisters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasSideCanisters, openAmount, nightMode, scale: scaleVal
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
    xeno_titanium: {
      chassis: '#4C5868',
      trim: '#B8C4D0',
      dark: '#2A313B',
      hose: '#363E4A',
      rock: '#4E5B66',
      fish: '#38D6B8',
      coral: '#8D5FD3',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    abyssal_brass: {
      chassis: '#3C474B',
      trim: '#D4A24C',
      dark: '#262C30',
      hose: '#4A392B',
      rock: '#5D564E',
      fish: '#FF8A5B',
      coral: '#3B9C86',
      glass: '#7AC7D8',
      glow: '#FF9E2C'
    },
    bio_hazard_lab: {
      chassis: '#D8DEE6',
      trim: '#525C68',
      dark: '#2F3640',
      hose: '#3C434E',
      rock: '#526158',
      fish: '#A855F7',
      coral: '#2FB872',
      glass: '#9BE8D8',
      glow: '#39FF88'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.xeno_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = tankHeight * S;
  const footH = 0.045 * S;
  const baseH = 0.36 * S;
  const crownH = 0.16 * S;
  const domeH = 0.11 * S;
  const glassH = Math.max(0.58 * S, totalH - footH - baseH - crownH - domeH);
  const rBase = 0.44 * S;
  const rGlass = 0.34 * S;
  const rInnerGlass = rGlass - 0.014 * S;
  const rCrown = 0.40 * S;
  const rHatch = 0.27 * S;
  const rPillar = 0.022 * S;
  const rCanister = 0.072 * S;
  const rGauge = 0.056 * S;
  const glassBaseY = footH + baseH;
  const crownBaseY = glassBaseY + glassH;
  const lidHingeY = crownBaseY + crownH;
  const consoleW = 0.34 * S;
  const consoleH = 0.24 * S;
  const consoleD = 0.14 * S;
  const L = strictLayout({
    S, totalH, footH, baseH, crownH, domeH, glassH,
    rBase, rGlass, rInnerGlass, rCrown, rHatch, rPillar, rCanister, rGauge,
    glassBaseY, crownBaseY, lidHingeY, consoleW, consoleH, consoleD, hasSideCanisters
  });

  const matChassis = makeMat('mat_tank_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.26,
    hdrMetalness: 0.62,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tank_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_tank_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.72,
    metalness: 0.08,
    microKind: 'rubber'
  });
  const matHose = makeMat('mat_tank_hose', 'secondary_trim', {
    color: pal.hose,
    roughness: 0.78,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matRock = makeMat('mat_seabed_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matFish = makeMat('mat_alien_fish', 'organic_skin', {
    color: pal.fish,
    roughness: 0.36,
    metalness: 0.06,
    microKind: 'scales'
  });
  const matCoral = makeMat('mat_alien_coral', 'organic_skin', {
    color: pal.coral,
    roughness: 0.54,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_tank_bubble', 'glass_clear', {
    color: '#D8F8FF',
    roughness: 0.08,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A66';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('XENO-BIO 09', 26, 48, w - 52);
    ctx2d.fillStyle = '#58D68D';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('O2 98%  PH 8.4', 26, 82, w - 52);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i <= 24; i++) {
      const px = 28 + (i / 24) * (w - 56);
      const py = 148 + Math.sin(i * 0.72) * 26 + Math.cos(i * 1.4) * 10;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, h - 46, (w - 56) * 0.68, 16);
    ctx2d.strokeStyle = '#7AA8C4';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, h - 46, w - 56, 16);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.08,
    emissive: '#4CE8FF',
    emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: '#4CE8FF',
    dayEmissiveIntensity: 0.42,
    nightEmissive: '#4CE8FF',
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A313B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 7 ? '#D93848' : '#2A313B';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.72, cy + Math.sin(ang) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.90, cy + Math.sin(ang) * rad * 0.90);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.48, cy - rad * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.52, rad * 1.1);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xeno_titanium;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_chassis) matByName.mat_tank_chassis.color.set(p.chassis);
    if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
    if (matByName.mat_tank_dark) matByName.mat_tank_dark.color.set(p.dark);
    if (matByName.mat_tank_hose) matByName.mat_tank_hose.color.set(p.hose);
    if (matByName.mat_seabed_rock) matByName.mat_seabed_rock.color.set(p.rock);
    if (matByName.mat_alien_fish) matByName.mat_alien_fish.color.set(p.fish);
    if (matByName.mat_alien_coral) matByName.mat_alien_coral.color.set(p.coral);
    if (matByName.mat_tank_glass) matByName.mat_tank_glass.color.set(p.glass);
    if (matByName.mat_bio_glow) {
      matByName.mat_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bio_glow, gHex, 0.38);
      setNightEmissive(matByName.mat_bio_glow, gHex, 1.65);
    }
    if (matByName.mat_tank_bubble) {
      setDayEmissive(matByName.mat_tank_bubble, gHex, 0.12);
      setNightEmissive(matByName.mat_tank_bubble, gHex, 0.55);
    }
    if (matByName.mat_console_screen) {
      setDayEmissive(matByName.mat_console_screen, gHex, 0.42);
      setNightEmissive(matByName.mat_console_screen, gHex, 1.15);
    }
  });

  const segCyl = lodSeg(28, 16);

  // 1. Stepped cylindrical containment plinth + stabilizing feet
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH],
    [L.rBase * 0.96, L.footH],
    [L.rBase, L.footH + 0.04 * S],
    [L.rBase, L.footH + L.baseH * 0.34],
    [L.rBase * 0.91, L.footH + L.baseH * 0.42],
    [L.rBase * 0.91, L.footH + L.baseH * 0.72],
    [L.rBase * 0.98, L.footH + L.baseH * 0.80],
    [L.rBase * 0.98, L.glassBaseY],
    [L.rGlass + 0.024 * S, L.glassBaseY],
    [L.rGlass + 0.024 * S, L.glassBaseY + 0.018 * S],
    [0, L.glassBaseY + 0.018 * S]
  ], segCyl));
  const plinthMesh = markNamedPart(makeMesh('tank_base_plinth', plinthGeo, matChassis));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBase * 0.92, L.footH + L.baseH * 0.78],
    [L.rBase * 1.01, L.footH + L.baseH * 0.81],
    [L.rBase * 1.01, L.glassBaseY - 0.012 * S],
    [L.rBase * 0.92, L.glassBaseY - 0.008 * S],
    [L.rBase * 0.92, L.footH + L.baseH * 0.78]
  ], segCyl));
  const lowerTrimMesh = markNamedPart(makeMesh('tank_lower_bezel', lowerTrimGeo, matTrim));
  animGroup.add(lowerTrimMesh);
  lowerTrimGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.022 * S, 0.16 * S, 0.016 * S, 2, 2.5));
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, 0.072 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const foot = makeMesh(`tank_foot_${i + 1}`, footPadGeo, matDark);
    foot.position.set(ca * (L.rBase * 0.84), (L.footH + 0.022 * S) * 0.5, sa * (L.rBase * 0.84));
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const lugBot = makeMesh(`tank_pillar_lug_bot_${i + 1}`, lugGeo, matTrim);
    lugBot.position.set(ca * (L.rGlass + 0.044 * S), L.glassBaseY - 0.012 * S, sa * (L.rGlass + 0.044 * S));
    lugBot.rotation.y = -ang;
    animGroup.add(lugBot);

    const lugTop = makeMesh(`tank_pillar_lug_top_${i + 1}`, lugGeo, matTrim);
    lugTop.position.set(ca * (L.rGlass + 0.044 * S), L.crownBaseY + 0.024 * S, sa * (L.rGlass + 0.044 * S));
    lugTop.rotation.y = -ang;
    animGroup.add(lugTop);

    const rPillarRing = L.rGlass + 0.042 * S;
    const pBot = [ca * rPillarRing, L.glassBaseY - 0.02 * S, sa * rPillarRing];
    const pTop = [ca * rPillarRing, L.crownBaseY + 0.03 * S, sa * rPillarRing];
    makeStrutBetween(`tank_pillar_${i + 1}`, pBot, pTop, L.rPillar, matTrim, {
      embed: 0.018 * S,
      radialSeg: 10,
      parent: animGroup
    });

    const clampMid = makeMesh(`tank_pillar_clamp_${i + 1}`, lugGeo, matDark);
    clampMid.scale.set(0.86, 0.72, 0.86);
    clampMid.position.set(ca * rPillarRing, L.glassBaseY + L.glassH * 0.5, sa * rPillarRing);
    clampMid.rotation.y = -ang;
    animGroup.add(clampMid);

    const rivet = makeMesh(`tank_bezel_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(ca * (L.rBase * 1.01), L.glassBaseY - 0.038 * S, sa * (L.rBase * 1.01));
    animGroup.add(rivet);
  }
  footPadGeo.dispose();
  lugGeo.dispose();
  rivetGeo.dispose();

  // 2. Front interactive telemetry console (+Z) + Rear service manifold (-Z)
  const consoleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.consoleW, L.consoleH, L.consoleD, 0.028 * S, 0.024 * S, 0.014 * S, { upAxis: '+z' }
  ));
  const consoleMesh = markNamedPart(makeMesh('tank_front_console', consoleGeo, matDark));
  consoleMesh.position.set(0, L.footH + L.baseH * 0.54, L.rBase * 0.90 + L.consoleD * 0.34);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('tank_console_display', consoleMesh, matConsoleDecal, [L.consoleW * 0.78, L.consoleH * 0.54], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.92, 0.026 * S, 0.09 * S, 0.008 * S, 1, 2.8));
  const consoleShelf = markNamedPart(makeMesh('tank_console_ledge', shelfGeo, matTrim));
  consoleShelf.position.set(0, L.footH + L.baseH * 0.24, L.rBase * 0.94 + L.consoleD * 0.52);
  animGroup.add(consoleShelf);
  shelfGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  for (const [bIdx, bx] of [[-0.08 * S], [0], [0.08 * S]].entries()) {
    const btn = makeMesh(`tank_console_btn_${bIdx + 1}`, btnGeo, bIdx === 1 ? matGlow : matTrim, bIdx !== 1);
    btn.position.set(bx[0], L.footH + L.baseH * 0.31, L.rBase * 0.94 + L.consoleD * 0.66);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.28 * S, 0.22 * S, 0.11 * S, 0.026 * S, 0.022 * S, 0.012 * S, { upAxis: '-z' }
  ));
  const rearManifold = markNamedPart(makeMesh('tank_rear_manifold', rearBoxGeo, matDark));
  rearManifold.position.set(0, L.footH + L.baseH * 0.54, -(L.rBase * 0.90 + 0.032 * S));
  animGroup.add(rearManifold);
  rearBoxGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.044 * S, 0.004 * S, 1, 2.5));
  for (let f = -2; f <= 2; f++) {
    const fin = makeMesh(`tank_rear_fin_${f + 3}`, finGeo, matTrim);
    fin.position.set(f * 0.042 * S, L.footH + L.baseH * 0.54, -(L.rBase * 0.90 + 0.072 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Seabed substrate, aerator grate, alien coral spires, and bioluminescent crystals
  const seabedGeo = makeLatheProfile([
    [0, L.glassBaseY + 0.012 * S],
    [L.rInnerGlass * 0.96, L.glassBaseY + 0.012 * S],
    [L.rInnerGlass * 0.96, L.glassBaseY + 0.068 * S],
    [L.rInnerGlass * 0.62, L.glassBaseY + 0.095 * S],
    [L.rInnerGlass * 0.25, L.glassBaseY + 0.078 * S],
    [0, L.glassBaseY + 0.082 * S]
  ], lodSeg(20, 12));
  const seabedMesh = markNamedPart(makeMesh('tank_seabed_floor', seabedGeo, matRock));
  animGroup.add(seabedMesh);
  seabedGeo.dispose();

  const aeratorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.glassBaseY + 0.070 * S],
    [0.09 * S, L.glassBaseY + 0.070 * S],
    [0.08 * S, L.glassBaseY + 0.105 * S],
    [0.045 * S, L.glassBaseY + 0.112 * S],
    [0, L.glassBaseY + 0.112 * S]
  ], 14));
  const aeratorMesh = makeMesh('tank_aerator_core', aeratorGeo, matGlow, false);
  animGroup.add(aeratorMesh);
  aeratorGeo.dispose();

  const coralSpecs = [
    { x: -0.14 * S, z: -0.09 * S, h: 0.34 * S, leanX: -0.04 * S, leanZ: -0.02 * S, r0: 0.036 * S },
    { x: 0.15 * S, z: -0.11 * S, h: 0.28 * S, leanX: 0.03 * S, leanZ: -0.03 * S, r0: 0.032 * S },
    { x: -0.16 * S, z: 0.10 * S, h: 0.22 * S, leanX: -0.02 * S, leanZ: 0.02 * S, r0: 0.026 * S }
  ];
  const coralBulbGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, seed: 11 });
  for (let ci = 0; ci < coralSpecs.length; ci++) {
    const c = coralSpecs[ci];
    const y0 = L.glassBaseY + 0.055 * S;
    const pts = [
      [c.x, y0, c.z],
      [c.x + c.leanX * 0.45, y0 + c.h * 0.45, c.z + c.leanZ * 0.45],
      [c.x + c.leanX, y0 + c.h, c.z + c.leanZ]
    ];
    const stalkGeo = makeTaperedTube(pts, [c.r0, c.r0 * 0.68, c.r0 * 0.36], 10, 8, { capEnds: true });
    const stalkMesh = makeMesh(`tank_alien_coral_${ci + 1}`, stalkGeo, matCoral);
    animGroup.add(stalkMesh);
    stalkGeo.dispose();

    const bulb = makeMesh(`tank_coral_bulb_${ci + 1}`, coralBulbGeo, matGlow, false);
    bulb.position.set(c.x + c.leanX, y0 + c.h + 0.012 * S, c.z + c.leanZ);
    animGroup.add(bulb);
  }
  coralBulbGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const [xi, cx, cz, sy] of [[1, 0.14 * S, 0.09 * S, 1.85], [2, 0.09 * S, 0.14 * S, 1.35], [3, -0.06 * S, -0.15 * S, 1.55]]) {
    const crys = makeMesh(`tank_seabed_crystal_${xi}`, crystalGeo, matGlow, false);
    crys.position.set(cx, L.glassBaseY + 0.09 * S, cz);
    crys.scale.set(0.75, sy, 0.75);
    crys.rotation.set((rand() - 0.5) * 0.18, xi * 0.9, (rand() - 0.5) * 0.18);
    animGroup.add(crys);
  }
  crystalGeo.dispose();

  // Rising aerator bubbles
  const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let bi = 0; bi < 7; bi++) {
    const t = (bi + 1) / 8;
    const ang = bi * 1.45;
    const rSwirl = (0.04 + 0.09 * Math.sin(t * Math.PI)) * S;
    const bub = makeMesh(`tank_bubble_${bi + 1}`, bubbleGeo, matBubble, false);
    bub.position.set(Math.cos(ang) * rSwirl, L.glassBaseY + 0.16 * S + t * (L.glassH - 0.24 * S), Math.sin(ang) * rSwirl);
    const bScale = 0.65 + (bi % 3) * 0.28;
    bub.scale.setScalar(bScale);
    bub.userData.allowFloat = true;
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 4. Hero Alien Fish Specimen mounted on core_pivot (spins gently around tank center)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.glassBaseY + L.glassH * 0.54, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 7, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.55 }
  }));

  const fishGroup = makeOffsetGroup(corePivot, 'alien_fish_offset', { rot: [0, 0.25, 0.06], pos: [0.055 * S, 0, 0.02 * S] });

  const fishBodyGeo = makeLoftSurface(
    [
      [0, 0.005 * S, -0.145 * S],
      [0.014 * S, 0.010 * S, -0.065 * S],
      [0.004 * S, 0.004 * S, 0.020 * S],
      [-0.006 * S, -0.004 * S, 0.095 * S],
      [0, -0.006 * S, 0.145 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.022 * S },
      { t: 0.28, profile: 'circle', scaleX: 0.038 * S, scaleY: 0.058 * S },
      { t: 0.58, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.082 * S },
      { t: 0.84, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.056 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.020 * S }
    ],
    { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
  );
  const fishBodyMesh = markNamedPart(makeMesh('alien_fish_body', fishBodyGeo, matFish));
  fishBodyMesh.userData.allowFloat = true;
  fishGroup.add(fishBodyMesh);
  fishBodyGeo.dispose();

  const dorsalFinGeo = makeBeveledExtrude([
    [-0.12 * S, 0.02 * S],
    [-0.04 * S, 0.115 * S],
    [0.05 * S, 0.098 * S],
    [0.08 * S, 0.048 * S],
    [-0.08 * S, 0.016 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const dorsalFin = makeMesh('alien_fish_dorsal_fin', dorsalFinGeo, matGlow, false);
  dorsalFin.position.set(0.004 * S, 0.026 * S, 0.010 * S);
  dorsalFin.userData.allowFloat = true;
  fishGroup.add(dorsalFin);
  dorsalFinGeo.dispose();

  const tailFinGeo = makeBeveledExtrude([
    [0, 0],
    [-0.105 * S, 0.095 * S],
    [-0.068 * S, 0.008 * S],
    [-0.100 * S, -0.088 * S],
    [0, -0.012 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const tailFin = makeMesh('alien_fish_tail_fin', tailFinGeo, matGlow, false);
  tailFin.position.set(0, 0.006 * S, -0.135 * S);
  tailFin.userData.allowFloat = true;
  fishGroup.add(tailFin);
  tailFinGeo.dispose();

  const pecFinGeo = makeBeveledExtrude([
    [0, 0],
    [0.082 * S, -0.028 * S],
    [0.056 * S, -0.068 * S],
    [-0.012 * S, -0.022 * S]
  ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const pec = makeMesh(`alien_fish_pectoral_${sx > 0 ? 'l' : 'r'}`, pecFinGeo, matCoral, false);
    pec.position.set(sx * 0.044 * S, -0.018 * S, 0.038 * S);
    pec.scale.x = sx;
    pec.rotation.y = sx * -0.45;
    pec.userData.allowFloat = true;
    fishGroup.add(pec);

    const antGeo = makeTaperedTube([
      [sx * 0.018 * S, 0.024 * S, 0.112 * S],
      [sx * 0.056 * S, 0.062 * S, 0.072 * S],
      [sx * 0.088 * S, 0.088 * S, -0.012 * S]
    ], [0.006 * S, 0.004 * S, 0.002 * S], 8, 6, { capEnds: true });
    const ant = makeMesh(`alien_fish_antenna_${sx > 0 ? 'l' : 'r'}`, antGeo, matGlow, false);
    ant.userData.allowFloat = true;
    fishGroup.add(ant);
    antGeo.dispose();
  }
  pecFinGeo.dispose();

  // Iconic 3-eye alien face
  const eyeGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const eyeCoords = [
    ['l', 0.036 * S, 0.016 * S, 0.092 * S, 1.0],
    ['r', -0.036 * S, 0.016 * S, 0.092 * S, 1.0],
    ['c', 0, 0.040 * S, 0.096 * S, 0.82]
  ];
  for (const [tag, ex, ey, ez, sc] of eyeCoords) {
    const eye = makeMesh(`alien_fish_eye_${tag}`, eyeGeo, matGlow, false);
    eye.position.set(ex, ey, ez);
    eye.scale.setScalar(sc);
    eye.userData.allowFloat = true;
    fishGroup.add(eye);
  }
  eyeGeo.dispose();

  // 5. Cylindrical Containment Glass Wall
  const glassGeo = makeLatheProfile([
    [L.rGlass, L.glassBaseY - 0.005 * S],
    [L.rGlass, L.crownBaseY + 0.012 * S],
    [L.rInnerGlass, L.crownBaseY + 0.012 * S],
    [L.rInnerGlass, L.glassBaseY - 0.005 * S],
    [L.rGlass, L.glassBaseY - 0.005 * S]
  ], segCyl);
  const glassMesh = markNamedPart(makeMesh('tank_glass_cylinder', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Upper Containment Crown Ring (open center aperture for hinged hatch)
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHatch - 0.012 * S, L.crownBaseY],
    [L.rCrown, L.crownBaseY],
    [L.rCrown + 0.022 * S, L.crownBaseY + L.crownH * 0.25],
    [L.rCrown + 0.022 * S, L.crownBaseY + L.crownH * 0.72],
    [L.rCrown * 0.94, L.lidHingeY],
    [L.rHatch - 0.012 * S, L.lidHingeY],
    [L.rHatch - 0.012 * S, L.crownBaseY]
  ], segCyl));
  const crownMesh = markNamedPart(makeMesh('tank_upper_crown', crownGeo, matChassis));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownAccentGeo = makeLatheProfile([
    [L.rCrown + 0.016 * S, L.crownBaseY + L.crownH * 0.42],
    [L.rCrown + 0.028 * S, L.crownBaseY + L.crownH * 0.46],
    [L.rCrown + 0.028 * S, L.crownBaseY + L.crownH * 0.56],
    [L.rCrown + 0.016 * S, L.crownBaseY + L.crownH * 0.60],
    [L.rCrown + 0.016 * S, L.crownBaseY + L.crownH * 0.42]
  ], segCyl);
  const crownAccent = makeMesh('tank_crown_glow_ring', crownAccentGeo, matGlow, false);
  animGroup.add(crownAccent);
  crownAccentGeo.dispose();

  // 7. Hinged Top Containment Hatch (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rHatch], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hatchDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rHatch * 0.98, -0.014 * S],
    [L.rHatch * 1.03, 0.022 * S],
    [L.rHatch * 0.88, L.domeH * 0.68],
    [L.rHatch * 0.48, L.domeH],
    [0, L.domeH]
  ], segCyl));
  const hatchDome = markNamedPart(makeMesh('tank_hatch_dome', hatchDomeGeo, matTrim));
  hatchDome.position.set(0, 0, L.rHatch);
  lidOffset.add(hatchDome);
  hatchDomeGeo.dispose();

  const hatchLampGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rHatch * 0.52, -0.024 * S],
    [L.rHatch * 0.56, -0.008 * S],
    [0, -0.008 * S]
  ], 16);
  const hatchLamp = makeMesh('tank_hatch_downlight', hatchLampGeo, matGlow, false);
  hatchLamp.position.set(0, 0, L.rHatch);
  lidOffset.add(hatchLamp);
  hatchLampGeo.dispose();

  const hatchCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 1, 2.8));
  const hatchCap = makeMesh('tank_hatch_top_vent', hatchCapGeo, matDark);
  hatchCap.position.set(0, L.domeH + 0.006 * S, L.rHatch);
  lidOffset.add(hatchCap);
  hatchCapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const hatchLatch = markNamedPart(makeMesh('tank_hatch_latch', latchGeo, matDark));
  hatchLatch.position.set(0, -0.012 * S, L.rHatch * 2.0 + 0.012 * S);
  lidOffset.add(hatchLatch);
  latchGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.044 * S, 0.048 * S, 0.010 * S, 1, 2.6));
  const hingeKnuckle = makeMesh('tank_rear_hinge_knuckle', hingeKnuckleGeo, matTrim);
  hingeKnuckle.position.set(0, L.lidHingeY - 0.006 * S, -L.rHatch - 0.018 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // 8. Optional Asymmetric Side Life-Support Canisters & Pressure Gauge (Structure Knob)
  let canisterGroup = null;
  if (L.hasSideCanisters) {
    canisterGroup = makeOffsetGroup(animGroup, 'side_canister_assembly', { pos: [0, 0, 0] });
    const canH = Math.min(0.68 * S, L.glassH * 0.72);
    const canBotY = L.glassBaseY + 0.06 * S;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.85, 0],
      [L.rCanister, 0.032 * S],
      [L.rCanister, canH - 0.055 * S],
      [L.rCanister * 0.65, canH - 0.015 * S],
      [L.rCanister * 0.36, canH],
      [0, canH]
    ], 16));

    const canX = L.rBase + L.rCanister + 0.022 * S;
    for (const [idx, cz] of [[1, 0.095 * S], [2, -0.095 * S]]) {
      const can = markNamedPart(makeMesh(`tank_o2_canister_${idx}`, canGeo, matTrim));
      can.position.set(canX, canBotY, cz);
      canisterGroup.add(can);

      // Upper and lower mounting struts bridging canisters solidly into the tank body
      makeStrutBetween(
        `tank_canister_brace_bot_${idx}`,
        [L.rBase * 0.86, canBotY + 0.08 * S, cz * 0.75],
        [canX, canBotY + 0.08 * S, cz],
        0.016 * S,
        matDark,
        { embed: 0.022 * S, radialSeg: 8, parent: canisterGroup }
      );
      makeStrutBetween(
        `tank_canister_brace_top_${idx}`,
        [L.rCrown * 0.88, canBotY + canH - 0.12 * S, cz * 0.75],
        [canX, canBotY + canH - 0.12 * S, cz],
        0.016 * S,
        matDark,
        { embed: 0.022 * S, radialSeg: 8, parent: canisterGroup }
      );

      // Curved pressure feed hose from canister valve into upper crown
      const hoseGeo = makeTaperedTube([
        [canX, canBotY + canH - 0.008 * S, cz],
        [canX + 0.012 * S, L.crownBaseY + L.crownH * 0.56, cz],
        [L.rCrown * 0.92, L.crownBaseY + L.crownH * 0.48, cz * 0.65]
      ], [0.015 * S, 0.014 * S, 0.015 * S], 10, 8, { capEnds: true });
      const hose = makeMesh(`tank_o2_hose_${idx}`, hoseGeo, matHose);
      canisterGroup.add(hose);
      hoseGeo.dispose();
    }
    canGeo.dispose();

    // Analog pressure gauge mounted on front canister (+Z facing)
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S],
      [L.rGauge, -0.016 * S],
      [L.rGauge, 0.016 * S],
      [L.rGauge * 0.88, 0.022 * S],
      [0, 0.022 * S]
    ], 18));
    const gaugeMesh = markNamedPart(makeMesh('tank_pressure_gauge', gaugeGeo, matDark));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(canX, canBotY + canH * 0.56, 0.095 * S + L.rCanister + 0.014 * S);
    canisterGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    mountSurfaceDecal('tank_pressure_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: canisterGroup
    });
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.glassBaseY + L.glassH * 0.54, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.domeH + 0.022 * S, L.rHatch], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH * 0.24 + 0.013 * S, L.rBase * 0.94 + L.consoleD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, glassMesh, crownMesh, hatchDome], {
    name: 'col_tank_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canisterGroup) {
    addAutoCollider(canisterGroup, {
      name: 'col_tank_canisters',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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