// Asset: gothic_furnace_vat | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic cast-iron smelting vat over an octagonal stone hearth with hinged firebox grate, hollow domed lid, and offset flue chimney.
// Rig: hinge_mechanism (lid_pivot, door_l_pivot) | Sockets: interior_socket, top_stack, slot_1, slot_2

export const meta = {
  id: 'gothic_furnace_vat',
  name: 'Gothic Furnace Vat',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['gothic', 'furnace', 'vat', 'dungeon', 'alchemy', 'forge', 'smelter', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the molten crucible cavity for ingots, alchemical relics, or boiling VFX',
    top_stack: 'Crown finial seat on top of the hinged vat lid for small props or lanterns',
    slot_1: 'Front-left stone hearth apron ledge for tongs, fuel, or small crafting tools',
    slot_2: 'Upper flue exhaust crown port for smoke, ember, or pipe attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_iron',
      options: ['cathedral_iron', 'crimson_alchemy', 'verdigris_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasFlueChimney: {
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
      label: 'Cathedral Smelter Vat',
      values: { colorway: 'cathedral_iron', accentColor: '', vatRadius: 0.56, hasFlueChimney: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Crucible',
      values: { colorway: 'verdigris_crypt', accentColor: '', vatRadius: 0.44, hasFlueChimney: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Alchemical Foundry',
      values: { colorway: 'crimson_alchemy', accentColor: '', vatRadius: 0.72, hasFlueChimney: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Soulfire Midnight Furnace',
      values: { colorway: 'cathedral_iron', accentColor: '#00E5FF', vatRadius: 0.56, hasFlueChimney: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Crimson Cauldron',
      values: { colorway: 'crimson_alchemy', accentColor: '#FF3B6B', vatRadius: 0.64, hasFlueChimney: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_iron_tongs_rack',
    'alchemical_ingot_mold',
    'dungeon_coal_brazier',
    'wrought_iron_bellows'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_iron', 'crimson_alchemy', 'verdigris_crypt'], 'cathedral_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatRadius = clamp(options.vatRadius, 0.44, 0.72, 0.56);
  const hasFlueChimney = options.hasFlueChimney !== undefined ? Boolean(options.hasFlueChimney) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vatRadius, hasFlueChimney, openAmount, nightMode, scale: scaleVal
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
    cathedral_iron: {
      stone: '#6B727E',
      iron: '#363D47',
      trim: '#262B33',
      brass: '#D4A24C',
      copper: '#B36A42',
      molten: '#FF9E2C',
      ember: '#FF6B1A'
    },
    crimson_alchemy: {
      stone: '#5E5358',
      iron: '#3E2B32',
      trim: '#2B1E23',
      brass: '#DFB054',
      copper: '#C2744E',
      molten: '#FF3B6B',
      ember: '#FF4F3B'
    },
    verdigris_crypt: {
      stone: '#62706B',
      iron: '#2F4544',
      trim: '#233233',
      brass: '#C4A45A',
      copper: '#5A9A86',
      molten: '#38E8B0',
      ember: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_iron;
  const moltenHex = resolveHex(accentColor, pal.molten);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rVat = vatRadius * S;
  const rVatRim = rVat * 1.07;
  const rVatInner = rVat * 0.84;
  const rPlinth1 = rVat * 1.30;
  const rPlinth2 = rVat * 1.16;
  const plinthH1 = 0.085 * S;
  const plinthH2 = 0.070 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rHearth = rVat * 0.94;
  const hearthH = 0.52 * S;
  const hearthTopY = plinthTopY + hearthH;
  const vatH = 0.54 * S;
  const vatTopY = hearthTopY + vatH;
  const vatFloorY = hearthTopY + 0.13 * S;
  const vatLiquidY = vatTopY - 0.11 * S;
  const lidDomeH = 0.25 * S;
  const lidRimH = 0.042 * S;
  const fireboxW = Math.min(rHearth * 0.94, 0.46 * S);
  const fireboxH = hearthH * 0.68;
  const fireboxD = 0.18 * S;
  const fireboxCenterY = plinthTopY + fireboxH * 0.5 + 0.045 * S;
  const fireboxFrontZ = rHearth + 0.065 * S;
  const rChimney = 0.115 * S;
  const chimneyX = -(rVatRim + rChimney + 0.09 * S);
  const chimneyZ = -rVatRim * 0.52;
  const chimneyTopY = vatTopY + 0.72 * S;
  const rGauge = 0.082 * S;
  const rWheel = 0.105 * S;
  const rRivet = 0.014 * S;

  const L = strictLayout({
    S, rVat, rVatRim, rVatInner, rPlinth1, rPlinth2, plinthH1, plinthH2, plinthTopY,
    rHearth, hearthH, hearthTopY, vatH, vatTopY, vatFloorY, vatLiquidY,
    lidDomeH, lidRimH, fireboxW, fireboxH, fireboxD, fireboxCenterY, fireboxFrontZ,
    rChimney, chimneyX, chimneyZ, chimneyTopY, rGauge, rWheel, rRivet,
    hasFlueChimney: hasFlueChimney ? 1 : 0
  });

  const matStone = makeMat('mat_vat_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_vat_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_vat_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_vat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_vat_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matMolten = makeMat('mat_vat_molten', 'emissive_core', {
    color: moltenHex, roughness: 0.14, metalness: 0.10,
    emissive: moltenHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: moltenHex, dayEmissiveIntensity: 0.45,
    nightEmissive: moltenHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_vat_ember', 'emissive_core', {
    color: emberHex, roughness: 0.22, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_vat_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1E1A18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF5522';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 26, -Math.PI * 0.25, Math.PI * 0.18);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2E5C6';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad - 36), cy + Math.sin(a) * (rad - 36));
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 18), cy + Math.sin(a) * (rad - 18));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#E8D5B0';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + rad * 0.44, rad * 0.9);

    ctx2d.strokeStyle = '#FF3B30';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.22) * (rad - 34), cy + Math.sin(-0.22) * (rad - 34));
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.18,
    metalness: 0.12,
    dayEmissive: '#332414',
    dayEmissiveIntensity: 0.08,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 0.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_iron;
    const mHex = rHex(applied.accentColor, p.molten);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_vat_stone) matByName.mat_vat_stone.color.set(p.stone);
    if (matByName.mat_vat_iron) matByName.mat_vat_iron.color.set(p.iron);
    if (matByName.mat_vat_trim) matByName.mat_vat_trim.color.set(p.trim);
    if (matByName.mat_vat_brass) matByName.mat_vat_brass.color.set(p.brass);
    if (matByName.mat_vat_copper) matByName.mat_vat_copper.color.set(p.copper);
    if (matByName.mat_vat_molten) {
      matByName.mat_vat_molten.color.set(mHex);
      setDayEmissive(matByName.mat_vat_molten, mHex, 0.45);
      setNightEmissive(matByName.mat_vat_molten, mHex, 1.55);
    }
    if (matByName.mat_vat_ember) {
      matByName.mat_vat_ember.color.set(eHex);
      setDayEmissive(matByName.mat_vat_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_vat_ember, eHex, 1.45);
    }
    if (matByName.mat_vat_gauge_decal) {
      setDayEmissive(matByName.mat_vat_gauge_decal, '#332414', 0.08);
      setNightEmissive(matByName.mat_vat_gauge_decal, eHex, 0.75);
    }
  });

  // 1. Stepped Octagonal Gothic Stone Plinth
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rPlinth1, 0], [L.rPlinth1, L.plinthH1 * 0.78], [L.rPlinth1 * 0.96, L.plinthH1], [0, L.plinthH1]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('furnace_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.01 * S], [L.rPlinth2, L.plinthH1 - 0.01 * S],
    [L.rPlinth2, L.plinthTopY - 0.012 * S], [L.rPlinth2 * 0.96, L.plinthTopY], [0, L.plinthTopY]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('furnace_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // 2. Lower Stone & Iron Hearth Drum + Gothic Buttress Piers
  const hearthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthTopY - 0.015 * S],
    [L.rHearth * 1.04, L.plinthTopY - 0.015 * S],
    [L.rHearth * 1.02, L.plinthTopY + 0.05 * S],
    [L.rHearth * 0.96, L.plinthTopY + 0.10 * S],
    [L.rHearth * 0.94, L.hearthTopY - 0.08 * S],
    [L.rHearth * 1.05, L.hearthTopY - 0.03 * S],
    [L.rHearth * 1.07, L.hearthTopY],
    [0, L.hearthTopY]
  ], 8)));
  const hearthDrum = markNamedPart(makeMesh('furnace_hearth_drum', hearthGeo, matStone));
  hearthDrum.rotation.y = Math.PI / 8;
  animGroup.add(hearthDrum);
  hearthGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0],
    [0.085 * S, 0],
    [0.072 * S, L.hearthH * 0.55],
    [0.048 * S, L.hearthH + L.vatH * 0.34],
    [0, L.hearthH + L.vatH * 0.48],
    [-0.048 * S, L.hearthH + L.vatH * 0.34],
    [-0.072 * S, L.hearthH * 0.55]
  ], 0.14 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const buttressAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
  for (const [bIdx, ang] of buttressAngles.entries()) {
    const dist = L.rHearth * 0.95;
    const buttress = makeMesh(`gothic_buttress_${bIdx + 1}`, buttressGeo, matStone);
    buttress.position.set(Math.sin(ang) * dist, L.plinthTopY - 0.012 * S, Math.cos(ang) * dist);
    buttress.rotation.y = ang;
    animGroup.add(buttress);

    const clampBand = makeMesh(
      `buttress_clamp_${bIdx + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.042 * S, 0.165 * S, 0.008 * S, 1, 2.8)),
      matTrim
    );
    clampBand.position.set(Math.sin(ang) * (dist + 0.012 * S), L.hearthTopY - 0.01 * S, Math.cos(ang) * (dist + 0.012 * S));
    clampBand.rotation.y = ang;
    animGroup.add(clampBand);

    const clampRivet = makeMesh(`buttress_rivet_${bIdx + 1}`, rivetGeo, matBrass);
    clampRivet.position.set(Math.sin(ang) * (dist + 0.095 * S), L.hearthTopY - 0.01 * S, Math.cos(ang) * (dist + 0.095 * S));
    animGroup.add(clampRivet);
  }
  buttressGeo.dispose();

  // Front-left stone tool apron ledge (for slot_1)
  const toolLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.045 * S, 0.18 * S, 0.010 * S, 1, 2.8));
  const toolLedge = makeMesh('hearth_tool_ledge', toolLedgeGeo, matStone);
  toolLedge.position.set(L.rHearth * 0.68, L.plinthTopY + 0.018 * S, L.rHearth * 0.76);
  toolLedge.rotation.y = Math.PI * 0.22;
  animGroup.add(toolLedge);
  toolLedgeGeo.dispose();

  // 3. Recessed Gothic Firebox Alcove & Articulated Grate Door (+Z Front)
  const fireboxHousingGeo = makeRecessedPanel(
    L.fireboxW, L.fireboxH, L.fireboxD,
    0.045 * S, L.fireboxD * 0.68, 0.012 * S, { upAxis: '+z' }
  );
  const fireboxHousing = markNamedPart(makeMesh('furnace_firebox_housing', fireboxHousingGeo, matIron));
  fireboxHousing.position.set(0, L.fireboxCenterY, L.fireboxFrontZ - L.fireboxD * 0.5);
  animGroup.add(fireboxHousing);
  fireboxHousingGeo.dispose();

  const archFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.fireboxW * 0.56, -L.fireboxH * 0.50],
    [L.fireboxW * 0.56, -L.fireboxH * 0.50],
    [L.fireboxW * 0.56, L.fireboxH * 0.24],
    [L.fireboxW * 0.34, L.fireboxH * 0.54],
    [0, L.fireboxH * 0.74],
    [-L.fireboxW * 0.34, L.fireboxH * 0.54],
    [-L.fireboxW * 0.56, L.fireboxH * 0.24]
  ], 0.036 * S, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1,
    holes: [[
      [-L.fireboxW * 0.38, -L.fireboxH * 0.38],
      [-L.fireboxW * 0.38, L.fireboxH * 0.18],
      [-L.fireboxW * 0.20, L.fireboxH * 0.40],
      [0, L.fireboxH * 0.52],
      [L.fireboxW * 0.20, L.fireboxH * 0.40],
      [L.fireboxW * 0.38, L.fireboxH * 0.18],
      [L.fireboxW * 0.38, -L.fireboxH * 0.38]
    ]]
  }));
  const archFrame = markNamedPart(makeMesh('firebox_gothic_arch', archFrameGeo, matTrim));
  archFrame.position.set(0, L.fireboxCenterY, L.fireboxFrontZ + 0.012 * S);
  animGroup.add(archFrame);
  archFrameGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const keystone = makeMesh('firebox_keystone', keystoneGeo, matBrass);
  keystone.position.set(0, L.fireboxCenterY + L.fireboxH * 0.64, L.fireboxFrontZ + 0.022 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  // Glowing coal/ember mound inside firebox recess
  const coalMoundGeo = makeSmoothBlob(L.fireboxW * 0.26, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.22, scaleY: 0.55, scaleZ: 0.52, seed: 13
  });
  const coalMound = markNamedPart(makeMesh('firebox_ember_bed', coalMoundGeo, matEmber, false));
  coalMound.position.set(0, L.fireboxCenterY - L.fireboxH * 0.20, L.fireboxFrontZ - L.fireboxD * 0.42);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  // Hinged Firebox Grate Door (door_l_pivot at left jamb, opens outward -Y)
  const doorW = L.fireboxW * 0.78;
  const doorH = L.fireboxH * 0.80;
  const doorPivotX = -doorW * 0.5;
  const doorPivotZ = L.fireboxFrontZ + 0.028 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorPivotX, L.fireboxCenterY, doorPivotZ], {
    role: 'firebox_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.35, 0] });

  const doorFrameGeo = makeRecessedPanel(doorW, doorH, 0.026 * S, 0.032 * S, 0.018 * S, 0.005 * S, { upAxis: '+z', omitBack: true });
  const doorFrame = markNamedPart(makeMesh('firebox_door_frame', doorFrameGeo, matIron));
  doorFrame.position.set(doorW * 0.5, 0, 0);
  doorLOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const grateBarGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, doorH - 0.045 * S, 6);
  for (const [gIdx, gxFrac] of [0.24, 0.42, 0.58, 0.76].entries()) {
    const bar = makeMesh(`firebox_grate_bar_${gIdx + 1}`, grateBarGeo, matTrim);
    bar.position.set(doorW * gxFrac, 0, 0.002 * S);
    doorLOffset.add(bar);
  }
  grateBarGeo.dispose();

  const doorLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const doorLatch = makeMesh('firebox_door_latch', doorLatchGeo, matBrass);
  doorLatch.position.set(doorW - 0.022 * S, 0, 0.016 * S);
  doorLOffset.add(doorLatch);
  doorLatchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.042 * S, 8);
  for (const [hIdx, hy] of [-doorH * 0.30, doorH * 0.30].entries()) {
    const knuckle = makeMesh(`firebox_hinge_${hIdx + 1}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(0, hy, 0);
    doorLOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 4. Upper Hollow Cast-Iron Vat Crucible Bowl
  const vatBowlGeo = makeLatheProfile([
    [0, L.hearthTopY - 0.02 * S],
    [L.rHearth * 0.88, L.hearthTopY - 0.02 * S],
    [L.rVat * 0.98, L.hearthTopY + L.vatH * 0.24],
    [L.rVat * 1.03, L.hearthTopY + L.vatH * 0.56],
    [L.rVat * 0.99, L.vatTopY - 0.075 * S],
    [L.rVatRim, L.vatTopY - 0.032 * S],
    [L.rVatRim, L.vatTopY],
    [L.rVatInner, L.vatTopY],
    [L.rVatInner * 0.96, L.hearthTopY + L.vatH * 0.52],
    [L.rVatInner * 0.82, L.vatFloorY],
    [0, L.vatFloorY]
  ], 18);
  const vatBowl = markNamedPart(makeMesh('furnace_vat_bowl', vatBowlGeo, matIron));
  animGroup.add(vatBowl);
  vatBowlGeo.dispose();

  // Compression Iron Hoops & Chunky Brass Rivets around Vat Belly
  for (const [hoopIdx, hoopY, hoopR] of [
    [1, L.hearthTopY + L.vatH * 0.32, L.rVat * 1.015],
    [2, L.hearthTopY + L.vatH * 0.72, L.rVat * 1.028]
  ]) {
    const hoopGeo = makeLatheProfile([
      [hoopR - 0.012 * S, hoopY - 0.024 * S],
      [hoopR + 0.016 * S, hoopY - 0.020 * S],
      [hoopR + 0.016 * S, hoopY + 0.020 * S],
      [hoopR - 0.012 * S, hoopY + 0.024 * S]
    ], 18);
    const hoop = makeMesh(`vat_iron_hoop_${hoopIdx}`, hoopGeo, matTrim);
    animGroup.add(hoop);
    hoopGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
      const a = (ri / 8) * Math.PI * 2 + Math.PI / 8;
      const riv = makeMesh(`vat_hoop_${hoopIdx}_rivet_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(a) * (hoopR + 0.016 * S), hoopY, Math.cos(a) * (hoopR + 0.016 * S));
      animGroup.add(riv);
    }
  }

  // Front Cast-Iron Pouring Spout & Pressure Gauge Plaque (+Z)
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.082 * S, 0.042 * S],
    [-0.056 * S, -0.052 * S],
    [0.056 * S, -0.052 * S],
    [0.082 * S, 0.042 * S],
    [0.052 * S, 0.042 * S],
    [0.036 * S, -0.020 * S],
    [-0.036 * S, -0.020 * S],
    [-0.052 * S, 0.042 * S]
  ], 0.16 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const spout = markNamedPart(makeMesh('vat_pouring_spout', spoutGeo, matTrim));
  spout.position.set(0, L.vatTopY - 0.055 * S, L.rVatRim + 0.035 * S);
  spout.rotation.x = 0.20;
  animGroup.add(spout);
  spoutGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rGauge * 1.12, -0.024 * S],
    [L.rGauge * 1.16, 0.018 * S], [L.rGauge * 0.96, 0.026 * S], [0, 0.026 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('vat_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(L.rVat * 0.44, L.hearthTopY + L.vatH * 0.52, L.rVat * 0.94);
  gaugeBezel.rotation.y = 0.42;
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('vat_gauge_dial_decal', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeBezel
  });

  // Glowing Molten Liquid Surface & Bubbles inside Vat Cavity
  const liquidGeo = makeLatheProfile([
    [0, L.vatLiquidY - 0.05 * S],
    [L.rVatInner * 0.96, L.vatLiquidY - 0.04 * S],
    [L.rVatInner * 0.94, L.vatLiquidY],
    [L.rVatInner * 0.52, L.vatLiquidY + 0.018 * S],
    [0, L.vatLiquidY + 0.024 * S]
  ], 16);
  const liquidMesh = markNamedPart(makeMesh('vat_molten_pool', liquidGeo, matMolten, false));
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
  for (const [bi, bx, bz, bScale] of [
    [1, -0.14, 0.12, 1.05],
    [2, 0.16, -0.08, 0.85],
    [3, 0.04, 0.18, 0.72],
    [4, -0.08, -0.16, 0.92]
  ]) {
    const bub = makeMesh(`vat_molten_bubble_${bi}`, bubbleGeo, matMolten, false);
    bub.scale.set(bScale, bScale * 0.62, bScale);
    bub.position.set(bx * (L.rVat / 0.56), L.vatLiquidY + 0.014 * S, bz * (L.rVat / 0.56));
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 5. Left-Side Pressure Valve Handwheel (+X) & Rear Cleanout Hatch + Condenser Loop (-Z)
  const valveStem = makeStrutBetween(
    'side_valve_stem',
    [L.rHearth * 0.82, L.hearthTopY - 0.18 * S, 0.04 * S],
    [L.rHearth + 0.14 * S, L.hearthTopY - 0.18 * S, 0.04 * S],
    [0.026 * S, 0.020 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(valveStem);

  const wheelRim = markNamedPart(makeMesh('side_valve_wheel', new THREE.TorusGeometry(L.rWheel, 0.016 * S, 8, 16), matCopper));
  wheelRim.rotation.y = Math.PI * 0.5;
  wheelRim.position.set(L.rHearth + 0.14 * S, L.hearthTopY - 0.18 * S, 0.04 * S);
  animGroup.add(wheelRim);

  const spokeGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.rWheel * 1.92, 6);
  for (const [si, rotX] of [0, Math.PI * 0.5].entries()) {
    const spoke = makeMesh(`side_valve_spoke_${si + 1}`, spokeGeo, matBrass);
    spoke.rotation.x = rotX;
    spoke.position.set(L.rHearth + 0.14 * S, L.hearthTopY - 0.18 * S, 0.04 * S);
    animGroup.add(spoke);
  }
  spokeGeo.dispose();

  // Rear cleanout hatch plate (-Z Back-3/4 Detail)
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.042 * S, 0.009 * S, 1, 2.8));
  const rearHatch = markNamedPart(makeMesh('hearth_rear_cleanout_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.plinthTopY + L.hearthH * 0.48, -(L.rHearth + 0.012 * S));
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  for (const [rIdx, rx, ry] of [[1, -0.10, 0.08], [2, 0.10, 0.08], [3, -0.10, -0.08], [4, 0.10, -0.08]]) {
    const rr = makeMesh(`rear_hatch_rivet_${rIdx}`, rivetGeo, matBrass);
    rr.position.set(rx * S, L.plinthTopY + L.hearthH * 0.48 + ry * S, -(L.rHearth + 0.036 * S));
    animGroup.add(rr);
  }

  // Rear-left copper condenser pipe loop (back-3/4 & top-down detail)
  const condenserGeo = makeTaperedTube([
    [L.rHearth * 0.48, L.hearthTopY - 0.10 * S, -L.rHearth * 0.80],
    [L.rHearth * 0.62, L.hearthTopY - 0.04 * S, -L.rHearth * 1.06],
    [L.rHearth * 0.64, L.hearthTopY + L.vatH * 0.52, -L.rHearth * 1.04],
    [L.rVat * 0.48, L.hearthTopY + L.vatH * 0.62, -L.rVat * 0.84]
  ], [0.032 * S, 0.028 * S, 0.028 * S, 0.032 * S], 14, 8);
  const condenserPipe = markNamedPart(makeMesh('rear_condenser_pipe', condenserGeo, matCopper));
  animGroup.add(condenserPipe);
  condenserGeo.dispose();

  // 6. Articulated Hinged Hollow Gothic Domed Lid (lid_pivot at upper-rear rim -Z, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.vatTopY, -L.rVatRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const rLidOuter = L.rVatRim * 0.98;
  const rLidInner = L.rVatInner * 0.96;
  const lidDomeGeo = makeLatheProfile([
    [rLidInner, 0],
    [rLidOuter, 0],
    [rLidOuter, L.lidRimH],
    [rLidOuter * 0.86, L.lidRimH + L.lidDomeH * 0.36],
    [rLidOuter * 0.54, L.lidRimH + L.lidDomeH * 0.78],
    [rLidOuter * 0.18, L.lidRimH + L.lidDomeH],
    [0, L.lidRimH + L.lidDomeH],
    [0, L.lidRimH + L.lidDomeH - 0.038 * S],
    [rLidInner * 0.52, L.lidRimH + L.lidDomeH * 0.66],
    [rLidInner * 0.86, L.lidRimH + L.lidDomeH * 0.24],
    [rLidInner, 0]
  ], 16);
  const lidDome = markNamedPart(makeMesh('vat_gothic_lid', lidDomeGeo, matIron));
  lidDome.position.set(0, 0, L.rVatRim);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  // 4 Gothic Crown Ribs & Top Finial Spire on Lid
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ribGeo = makeTaperedTube([
      [Math.sin(a) * (rLidOuter * 0.96), L.lidRimH * 0.6, L.rVatRim + Math.cos(a) * (rLidOuter * 0.96)],
      [Math.sin(a) * (rLidOuter * 0.72), L.lidRimH + L.lidDomeH * 0.52, L.rVatRim + Math.cos(a) * (rLidOuter * 0.72)],
      [Math.sin(a) * (rLidOuter * 0.16), L.lidRimH + L.lidDomeH + 0.008 * S, L.rVatRim + Math.cos(a) * (rLidOuter * 0.16)]
    ], [0.022 * S, 0.018 * S, 0.014 * S], 8, 6, { profile: 'd_trim' });
    const rib = makeMesh(`vat_lid_rib_${i + 1}`, ribGeo, matTrim);
    lidOffset.add(rib);
    ribGeo.dispose();
  }

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.lidRimH + L.lidDomeH - 0.012 * S],
    [0.088 * S, L.lidRimH + L.lidDomeH - 0.012 * S],
    [0.068 * S, L.lidRimH + L.lidDomeH + 0.042 * S],
    [0.036 * S, L.lidRimH + L.lidDomeH + 0.095 * S],
    [0.048 * S, L.lidRimH + L.lidDomeH + 0.125 * S],
    [0, L.lidRimH + L.lidDomeH + 0.142 * S]
  ], 8));
  const lidFinial = markNamedPart(makeMesh('vat_lid_finial', finialGeo, matBrass));
  lidFinial.position.set(0, 0, L.rVatRim);
  lidOffset.add(lidFinial);
  finialGeo.dispose();

  const lidHandle = makeMesh('vat_lid_handle', new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 14, Math.PI), matBrass);
  lidHandle.position.set(0, L.lidRimH + 0.012 * S, L.rVatRim + rLidOuter * 0.94);
  lidHandle.rotation.x = Math.PI * 0.25;
  lidOffset.add(lidHandle);

  // Twin rear barrel hinge knuckles on lid_pivot
  const lidHingeGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.068 * S, 8);
  for (const [hIdx, hx] of [-0.14 * S, 0.14 * S].entries()) {
    const kn = makeMesh(`vat_lid_hinge_${hIdx + 1}`, lidHingeGeo, matBrass);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(hx, 0, 0);
    lidOffset.add(kn);
  }
  lidHingeGeo.dispose();

  // 7. Structure Toggle: Offset Rear-Right Gothic Flue Chimney Stack (100% clear of lid sweep arc)
  let chimneyGroup = null;
  if (hasFlueChimney) {
    chimneyGroup = new THREE.Group();
    chimneyGroup.name = 'gothic_flue_chimney_assembly';
    animGroup.add(chimneyGroup);

    const elbowFlueGeo = makeTaperedTube([
      [-L.rHearth * 0.72, L.hearthTopY - 0.16 * S, -L.rHearth * 0.42],
      [L.chimneyX + 0.04 * S, L.hearthTopY - 0.14 * S, L.chimneyZ],
      [L.chimneyX, L.hearthTopY + 0.06 * S, L.chimneyZ]
    ], [L.rChimney * 0.92, L.rChimney * 0.90, L.rChimney * 0.94], 12, 10);
    const elbowFlue = markNamedPart(makeMesh('chimney_elbow_duct', elbowFlueGeo, matIron));
    chimneyGroup.add(elbowFlue);
    elbowFlueGeo.dispose();

    const stackBaseY = L.hearthTopY + 0.02 * S;
    const stackGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, stackBaseY],
      [L.rChimney * 1.18, stackBaseY],
      [L.rChimney * 1.05, stackBaseY + 0.06 * S],
      [L.rChimney * 0.92, L.chimneyTopY - 0.16 * S],
      [L.rChimney * 1.24, L.chimneyTopY - 0.09 * S],
      [L.rChimney * 1.28, L.chimneyTopY],
      [L.rChimney * 0.78, L.chimneyTopY],
      [L.rChimney * 0.72, L.chimneyTopY - 0.14 * S],
      [0, L.chimneyTopY - 0.14 * S]
    ], 8)));
    const stackMesh = markNamedPart(makeMesh('chimney_gothic_stack', stackGeo, matIron));
    stackMesh.position.set(L.chimneyX, 0, L.chimneyZ);
    chimneyGroup.add(stackMesh);
    stackGeo.dispose();

    const collarGeo = makeLatheProfile([
      [L.rChimney * 0.88, -0.024 * S], [L.rChimney * 1.12, -0.020 * S],
      [L.rChimney * 1.12, 0.020 * S], [L.rChimney * 0.88, 0.024 * S]
    ], 8);
    for (const [ci, cy] of [[1, L.vatTopY - 0.10 * S], [2, L.vatTopY + 0.30 * S]]) {
      const col = makeMesh(`chimney_brass_collar_${ci}`, collarGeo, matBrass);
      col.position.set(L.chimneyX, cy, L.chimneyZ);
      chimneyGroup.add(col);
    }
    collarGeo.dispose();

    // 4 Gothic Crenellation Spikes on Chimney Crown
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.095 * S, 4)));
    for (let si = 0; si < 4; si++) {
      const a = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sp = makeMesh(`chimney_crown_spike_${si + 1}`, spikeGeo, matTrim);
      sp.position.set(
        L.chimneyX + Math.sin(a) * (L.rChimney * 1.10),
        L.chimneyTopY + 0.038 * S,
        L.chimneyZ + Math.cos(a) * (L.rChimney * 1.10)
      );
      chimneyGroup.add(sp);
    }
    spikeGeo.dispose();

    // Structural flying-buttress struts bracing chimney to vat & hearth
    makeStrutBetween(
      'chimney_brace_upper',
      [L.chimneyX + L.rChimney * 0.72, L.vatTopY - 0.10 * S, L.chimneyZ + 0.04 * S],
      [-L.rVat * 0.84, L.vatTopY - 0.14 * S, -L.rVat * 0.42],
      0.024 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: chimneyGroup }
    );
    makeStrutBetween(
      'chimney_brace_lower',
      [L.chimneyX, stackBaseY + 0.04 * S, L.chimneyZ],
      [L.chimneyX + 0.14 * S, L.plinthTopY + 0.02 * S, L.chimneyZ + 0.10 * S],
      [0.036 * S, 0.044 * S], matStone, { embed: 0.025 * S, radialSeg: 8, parent: chimneyGroup }
    );
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.vatLiquidY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidRimH + L.lidDomeH + 0.142 * S, L.rVatRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rHearth * 0.68, L.plinthTopY + 0.042 * S, L.rHearth * 0.76], [0, Math.PI * 0.22, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket(
    'slot_2',
    animGroup,
    hasFlueChimney ? [L.chimneyX, L.chimneyTopY + 0.02 * S, L.chimneyZ] : [0, L.vatTopY + 0.06 * S, 0],
    [0, 0, 0],
    { accepts: ['vfx_status', 'pipe_port'] }
  );

  addAutoCollider([plinthLower, hearthDrum, vatBowl, lidDome], {
    name: 'col_furnace_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (chimneyGroup) {
    addAutoCollider(chimneyGroup, {
      name: 'col_flue_chimney',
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