// Asset: gothic_blood_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'gothic_blood_basin',
  name: 'Gothic Blood Basin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'ritual_font', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'blood', 'basin', 'ritual', 'altar', 'vampire', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crimson blood pool for ritual relics, offerings, or mist VFX',
    top_stack: 'Above the basin rim for hovering sigils, floating flames, or spell effects',
    front_entry: 'Floor-level ritual interaction point directly in front of the basin'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cathedral',
      options: ['crimson_cathedral', 'obsidian_crypt', 'gilded_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 4,
      step: 2
    },
    hasRitualSpire: {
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
      label: 'Crimson Cathedral Font',
      values: { colorway: 'crimson_cathedral', accentColor: '', basinRadius: 0.48, candleCount: 4, hasRitualSpire: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Basin',
      values: { colorway: 'obsidian_crypt', accentColor: '', basinRadius: 0.36, candleCount: 0, hasRitualSpire: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gilded Reliquary',
      values: { colorway: 'gilded_reliquary', accentColor: '', basinRadius: 0.60, candleCount: 4, hasRitualSpire: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blood Moon Awakening',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF2A55', basinRadius: 0.50, candleCount: 4, hasRitualSpire: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Candle Offering Font',
      values: { colorway: 'gilded_reliquary', accentColor: '#FF9E2C', basinRadius: 0.54, candleCount: 2, hasRitualSpire: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'ritual_blood_chalice',
    'carved_gargoyle_pedestal',
    'ornate_stone_sarcophagus'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cathedral', 'obsidian_crypt', 'gilded_reliquary'], 'crimson_cathedral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.36, 0.62, 0.48);
  const candleCount = clampInt(options.candleCount, 0, 4, 4);
  const hasRitualSpire = options.hasRitualSpire !== undefined ? Boolean(options.hasRitualSpire) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, candleCount, hasRitualSpire, nightMode, scale: scaleVal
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
    crimson_cathedral: {
      stone: '#5E636E',
      trimStone: '#444954',
      iron: '#2F343D',
      brass: '#B88940',
      blood: '#8C0E1E',
      bloodGlow: '#D91B3A',
      crystal: '#FF2A55',
      wax: '#EDE3CF',
      flame: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#3B404B',
      trimStone: '#282C35',
      iron: '#4C5563',
      brass: '#8E99A8',
      blood: '#6E0A1B',
      bloodGlow: '#FF1E4D',
      crystal: '#FF3B6B',
      wax: '#D8D4CC',
      flame: '#FF7A29'
    },
    gilded_reliquary: {
      stone: '#7A7672',
      trimStone: '#585450',
      iron: '#3E362E',
      brass: '#D9A74A',
      blood: '#961222',
      bloodGlow: '#E6223F',
      crystal: '#FF4757',
      wax: '#FFF4DE',
      flame: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cathedral;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const rBowlOuter = basinRadius * S;
  const rRimOuter = rBowlOuter * 1.08;
  const rRimInner = rBowlOuter * 0.85;
  const rFloorInner = rBowlOuter * 0.62;
  const rBlood = rBowlOuter * 0.865;
  const rPlinthBot = rBowlOuter * 0.96;
  const rPlinthTop = rPlinthBot * 0.78;
  const rColBase = rBowlOuter * 0.42;
  const rColWaist = rBowlOuter * 0.28;
  const rColTop = rBowlOuter * 0.46;

  const step1H = 0.095 * S;
  const step2H = 0.085 * S;
  const plinthTopY = step1H + step2H;
  const bowlBotY = 0.61 * S;
  const bowlFloorY = 0.71 * S;
  const bloodY = 0.895 * S;
  const bowlTopY = 0.96 * S;
  const spireTopY = 1.03 * S;
  const spireCrystalY = 1.135 * S;

  const L = strictLayout({
    S, rBowlOuter, rRimOuter, rRimInner, rFloorInner, rBlood,
    rPlinthBot, rPlinthTop, rColBase, rColWaist, rColTop,
    step1H, step2H, plinthTopY, bowlBotY, bowlFloorY, bloodY, bowlTopY,
    spireTopY, spireCrystalY, candleCount, hasRitualSpire
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_basin_trim_stone', 'secondary_trim', {
    color: pal.trimStone, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matBlood = makeMat('mat_blood_liquid', 'primary_surface', {
    color: pal.blood, roughness: 0.10, metalness: 0.12,
    surfaceFinish: 'glossy', clearcoat: 0.85, clearcoatRoughness: 0.08,
    emissive: pal.bloodGlow, emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: pal.bloodGlow, dayEmissiveIntensity: 0.10,
    nightEmissive: pal.bloodGlow, nightEmissiveIntensity: 0.55
  });
  const matCrystal = makeMat('mat_blood_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.12, metalness: 0.16,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.28,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.15, metalness: 0.0,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.55
  });

  registerMaterialEffect(matBlood, { pulseHz: 0.42, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cathedral;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_trim_stone) matByName.mat_basin_trim_stone.color.set(p.trimStone);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_blood_liquid) {
      matByName.mat_blood_liquid.color.set(p.blood);
      setDayEmissive(matByName.mat_blood_liquid, p.bloodGlow, 0.10);
      setNightEmissive(matByName.mat_blood_liquid, p.bloodGlow, 0.55);
    }
    if (matByName.mat_blood_crystal) {
      matByName.mat_blood_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_blood_crystal, cHex, 0.28);
      setNightEmissive(matByName.mat_blood_crystal, cHex, 1.45);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.42);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.55);
    }
  });

  const pedestalColliderNodes = [];

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.step1H * 0.72],
    [L.rPlinthBot * 0.94, L.step1H],
    [0, L.step1H]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('plinth_step_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  pedestalColliderNodes.push(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.step1H - 0.008 * S],
    [L.rPlinthTop, L.step1H - 0.008 * S],
    [L.rPlinthTop, L.plinthTopY - 0.022 * S],
    [L.rPlinthTop * 0.92, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('plinth_step_upper', plinthUpperGeo, matTrimStone));
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  pedestalColliderNodes.push(plinthUpper);
  plinthUpperGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.03 * S, 0],
    [0.095 * S, 0],
    [0.088 * S, 0.042 * S],
    [0.032 * S, 0.115 * S],
    [-0.03 * S, 0.125 * S]
  ], 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const claw = makeMesh(`plinth_claw_${i + 1}`, clawGeo, matIron);
    const rClaw = L.rPlinthBot * 0.87;
    claw.position.set(Math.sin(ang) * rClaw, 0.002 * S, Math.cos(ang) * rClaw);
    claw.rotation.y = ang;
    animGroup.add(claw);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    const rRiv = L.rPlinthBot * 0.95;
    rivet.position.set(Math.sin(ang) * rRiv, L.step1H * 0.52, Math.cos(ang) * rRiv);
    animGroup.add(rivet);
  }
  clawGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.012 * S],
    [L.rColBase * 1.12, L.plinthTopY - 0.012 * S],
    [L.rColBase * 1.05, L.plinthTopY + 0.045 * S],
    [L.rColWaist * 1.18, L.plinthTopY + 0.11 * S],
    [L.rColWaist, (L.plinthTopY + L.bowlBotY) * 0.5],
    [L.rColWaist * 1.15, L.bowlBotY - 0.09 * S],
    [L.rColTop * 0.96, L.bowlBotY - 0.03 * S],
    [L.rColTop, L.bowlBotY + 0.025 * S],
    [0, L.bowlBotY + 0.025 * S]
  ], 12);
  const pedestalCol = markNamedPart(makeMesh('pedestal_column', colGeo, matStone));
  animGroup.add(pedestalCol);
  pedestalColliderNodes.push(pedestalCol);
  colGeo.dispose();

  const waistY = (L.plinthTopY + L.bowlBotY) * 0.5;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, waistY - 0.032 * S],
    [L.rColWaist + 0.028 * S, waistY - 0.028 * S],
    [L.rColWaist + 0.036 * S, waistY],
    [L.rColWaist + 0.028 * S, waistY + 0.028 * S],
    [0, waistY + 0.032 * S]
  ], 12));
  const collarMesh = markNamedPart(makeMesh('pedestal_collar_band', collarGeo, matIron));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const ribDepth = 0.052 * S;
  const ribBotR = L.rPlinthTop * 0.88;
  const ribTopR = L.rBowlOuter * 0.82;
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [L.rColWaist * 0.55, L.plinthTopY - 0.015 * S],
    [ribBotR, L.plinthTopY - 0.015 * S],
    [ribBotR * 0.94, L.plinthTopY + 0.08 * S],
    [L.rColWaist + 0.085 * S, waistY],
    [ribTopR, L.bowlBotY + 0.095 * S],
    [ribTopR * 0.84, L.bowlBotY + 0.145 * S],
    [L.rColWaist * 0.55, L.bowlBotY + 0.12 * S]
  ], ribDepth, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const rib = markNamedPart(makeMesh(`buttress_rib_${i + 1}`, ribGeo, matTrimStone));
    rib.rotation.y = ang;
    animGroup.add(rib);
    pedestalColliderNodes.push(rib);
  }
  ribGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.19 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('front_sigil_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, waistY, L.rColWaist + 0.092 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_gothic_sigil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#23262E';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = '#C92A42';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF2A55';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.quadraticCurveTo(w * 0.67, h * 0.50, w * 0.5, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.33, h * 0.50, w * 0.5, h * 0.20);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.78);
    ctx2d.lineTo(w * 0.70, h * 0.78);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('front_sigil_decal', plaqueMesh, matSigilDecal, [0.132 * S, 0.158 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rColTop * 0.92, L.bowlBotY],
    [L.rBowlOuter * 0.72, L.bowlBotY + 0.065 * S],
    [L.rBowlOuter * 0.94, L.bowlBotY + 0.165 * S],
    [L.rBowlOuter * 1.01, L.bowlTopY - 0.075 * S],
    [L.rRimOuter, L.bowlTopY - 0.032 * S],
    [L.rRimOuter, L.bowlTopY - 0.008 * S],
    [L.rRimOuter * 0.96, L.bowlTopY],
    [L.rRimInner, L.bowlTopY],
    [L.rRimInner * 0.97, L.bowlTopY - 0.025 * S],
    [L.rBowlOuter * 0.80, L.bloodY - 0.04 * S],
    [L.rFloorInner, L.bowlFloorY],
    [0, L.bowlFloorY]
  ], 16);
  const basinBowl = markNamedPart(makeMesh('basin_bowl', bowlGeo, matStone));
  animGroup.add(basinBowl);
  bowlGeo.dispose();

  const bloodGeo = makeLatheProfile([
    [0, L.bowlFloorY + 0.018 * S],
    [L.rFloorInner * 0.96, L.bowlFloorY + 0.018 * S],
    [L.rBlood, L.bloodY - 0.012 * S],
    [L.rBlood, L.bloodY],
    [L.rBlood * 0.72, L.bloodY + 0.004 * S],
    [L.rBlood * 0.44, L.bloodY - 0.003 * S],
    [L.rBlood * 0.20, L.bloodY + 0.005 * S],
    [0, L.bloodY + 0.007 * S]
  ], 20);
  const bloodPool = markNamedPart(makeMesh('blood_pool_surface', bloodGeo, matBlood, false));
  animGroup.add(bloodPool);
  bloodGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.035 * S, -0.045 * S],
    [0.095 * S, -0.012 * S],
    [0.078 * S, 0.032 * S],
    [-0.035 * S, 0.042 * S]
  ], 0.068 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const dropGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 11 });

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const isFront = i === 0;
    const spout = markNamedPart(makeMesh(`basin_spout_${i + 1}`, spoutGeo, matIron));
    const rSpout = L.rRimOuter * 0.96;
    spout.position.set(Math.sin(ang) * rSpout, L.bowlTopY - 0.045 * S, Math.cos(ang) * rSpout);
    spout.rotation.y = ang;
    if (isFront) spout.scale.set(1.12, 1.12, 1.18);
    animGroup.add(spout);

    const drip = makeMesh(`spout_blood_drop_${i + 1}`, dropGeo, matBlood, false);
    const rDrop = rSpout + (isFront ? 0.092 * S : 0.078 * S);
    drip.position.set(Math.sin(ang) * rDrop, L.bowlTopY - 0.068 * S, Math.cos(ang) * rDrop);
    animGroup.add(drip);
  }
  spoutGeo.dispose();
  dropGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.082 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < 8; i++) {
    const ang = Math.PI * 0.125 + i * Math.PI * 0.25;
    const clasp = makeMesh(`rim_clasp_${i + 1}`, claspGeo, matIron);
    const rClasp = L.rRimOuter - 0.006 * S;
    clasp.position.set(Math.sin(ang) * rClasp, L.bowlTopY - 0.022 * S, Math.cos(ang) * rClasp);
    clasp.rotation.y = ang;
    animGroup.add(clasp);

    const rimRiv = makeMesh(`rim_clasp_rivet_${i + 1}`, rivetGeo, matBrass);
    const rRiv = L.rRimOuter + 0.015 * S;
    rimRiv.position.set(Math.sin(ang) * rRiv, L.bowlTopY - 0.022 * S, Math.cos(ang) * rRiv);
    animGroup.add(rimRiv);
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.042 * S, 0.105 * S, 0.010 * S, 1, 2.8));
  const lugPositions = [];
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const rLug = L.rRimOuter * 0.94;
    const lx = Math.sin(ang) * rLug;
    const lz = Math.cos(ang) * rLug;
    const lug = makeMesh(`rim_lug_${i + 1}`, lugGeo, matTrimStone);
    lug.position.set(lx, L.bowlTopY - 0.018 * S, lz);
    lug.rotation.y = ang;
    animGroup.add(lug);
    lugPositions.push([lx, lz, ang]);
  }
  lugGeo.dispose();

  if (L.candleCount > 0) {
    const activeIndices = L.candleCount >= 4 ? [0, 1, 2, 3] : [0, 3];
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.052 * S, 0.014 * S],
      [0.042 * S, 0.016 * S],
      [0.036 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 10));
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0.010 * S],
      [0.010 * S, 0.026 * S],
      [0.004 * S, 0.042 * S],
      [0, 0.052 * S]
    ], 8);

    for (const [ci, idx] of activeIndices.entries()) {
      const [cx, cz] = lugPositions[idx];
      const candleH = (0.11 + (ci % 2) * 0.032 + (rand() - 0.5) * 0.016) * S;
      const rCandle = 0.024 * S;
      const baseY = L.bowlTopY + 0.001 * S;

      const saucer = makeMesh(`candle_saucer_${ci + 1}`, saucerGeo, matIron);
      saucer.position.set(cx, baseY - 0.003 * S, cz);
      animGroup.add(saucer);

      const waxGeo = makeLatheProfile([
        [0, 0],
        [rCandle * 1.12, 0],
        [rCandle * 1.02, candleH * 0.45],
        [rCandle * 1.08, candleH * 0.88],
        [rCandle * 0.92, candleH],
        [rCandle * 0.55, candleH - 0.008 * S],
        [0, candleH - 0.008 * S]
      ], 10);
      const wax = markNamedPart(makeMesh(`candle_wax_${ci + 1}`, waxGeo, matWax));
      const tiltX = (rand() - 0.5) * 0.06;
      const tiltZ = (rand() - 0.5) * 0.06;
      wax.position.set(cx, baseY + 0.004 * S, cz);
      wax.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(wax);
      waxGeo.dispose();

      const flame = makeMesh(`candle_flame_${ci + 1}`, flameGeo, matFlame, false);
      flame.position.set(
        cx + Math.sin(tiltZ) * -candleH,
        baseY + candleH + 0.002 * S,
        cz + Math.sin(tiltX) * candleH
      );
      animGroup.add(flame);
    }
    saucerGeo.dispose();
    flameGeo.dispose();
  }

  if (L.hasRitualSpire) {
    const spireBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.bowlFloorY - 0.008 * S],
      [0.088 * S, L.bowlFloorY - 0.008 * S],
      [0.062 * S, L.bloodY - 0.02 * S],
      [0.036 * S, L.bloodY + 0.045 * S],
      [0.056 * S, L.spireTopY - 0.015 * S],
      [0.042 * S, L.spireTopY],
      [0, L.spireTopY]
    ], 10));
    const spirePedestal = markNamedPart(makeMesh('spire_pedestal', spireBaseGeo, matIron));
    animGroup.add(spirePedestal);
    spireBaseGeo.dispose();

    const talonGeo = makeTaperedTube([
      [0, L.spireTopY - 0.025 * S, 0.028 * S],
      [0, L.spireTopY + 0.035 * S, 0.072 * S],
      [0, L.spireCrystalY + 0.015 * S, 0.058 * S],
      [0, L.spireCrystalY + 0.058 * S, 0.032 * S]
    ], [0.013 * S, 0.011 * S, 0.008 * S, 0.004 * S], 10, 6);

    for (let t = 0; t < 3; t++) {
      const talon = makeMesh(`spire_talon_${t + 1}`, talonGeo, matBrass);
      talon.rotation.y = t * (Math.PI * 2 / 3);
      animGroup.add(talon);
    }
    talonGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.spireCrystalY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));
    crystalGeo.scale(0.82, 1.48, 0.82);
    const crystalMesh = markNamedPart(makeMesh('blood_core_crystal', crystalGeo, matCrystal, false));
    corePivot.add(crystalMesh);
    crystalGeo.dispose();
  }

  const gobletAng = 0.62;
  const rGobletPos = (L.rPlinthTop + L.rPlinthBot) * 0.51;
  const gobletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.026 * S, 0.012 * S],
    [0.011 * S, 0.036 * S],
    [0.014 * S, 0.052 * S],
    [0.038 * S, 0.088 * S],
    [0.042 * S, 0.115 * S],
    [0.034 * S, 0.115 * S],
    [0.026 * S, 0.072 * S],
    [0, 0.068 * S]
  ], 10));
  const goblet = markNamedPart(makeMesh('ritual_goblet', gobletGeo, matBrass));
  goblet.position.set(Math.sin(gobletAng) * rGobletPos, L.step1H - 0.004 * S, Math.cos(gobletAng) * rGobletPos);
  animGroup.add(goblet);
  gobletGeo.dispose();

  const gobletBloodGeo = makeLatheProfile([
    [0, 0.095 * S],
    [0.034 * S, 0.095 * S],
    [0.034 * S, 0.102 * S],
    [0, 0.102 * S]
  ], 10);
  const gobletBlood = makeMesh('ritual_goblet_blood', gobletBloodGeo, matBlood, false);
  gobletBlood.position.copy(goblet.position);
  animGroup.add(gobletBlood);
  gobletBloodGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.bloodY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.06 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(pedestalColliderNodes, {
    name: 'col_basin_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(basinBowl, {
    name: 'col_basin_bowl',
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