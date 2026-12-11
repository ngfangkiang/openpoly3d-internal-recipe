// Asset: gothic_smelter_vat | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gothic_smelter_vat',
  name: 'Gothic Smelter Vat',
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
  affordances: [
    'placeable_floor',
    'crafting_station',
    'openable_lid',
    'light_emitter',
    'customizable_colorway'
  ],
  sceneTags: ['gothic', 'smelter', 'vat', 'forge', 'dungeon', 'molten', 'iron', 'foundry', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the molten crucible cavity for ore, crucibles, or bubbling VFX',
    slot_1: 'Front gothic pouring spout lip for ladle, molten stream VFX, or ingot mold',
    top_stack: 'Top center of the hinged gothic iron lid when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_iron',
      options: ['obsidian_iron', 'cathedral_bronze', 'bloodstone_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    buttressCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSlagChute: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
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
      label: 'Obsidian Cathedral Smelter',
      values: {
        colorway: 'obsidian_iron',
        accentColor: '',
        vatRadius: 0.48,
        buttressCount: 4,
        hasSlagChute: true,
        openAmount: 0.25,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Bronze Crucible',
      values: {
        colorway: 'cathedral_bronze',
        accentColor: '',
        vatRadius: 0.38,
        buttressCount: 3,
        hasSlagChute: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Bloodstone Foundry Vat',
      values: {
        colorway: 'bloodstone_forge',
        accentColor: '',
        vatRadius: 0.60,
        buttressCount: 6,
        hasSlagChute: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Nighttime Furnace Pour',
      values: {
        colorway: 'obsidian_iron',
        accentColor: '#FF4E1A',
        vatRadius: 0.50,
        buttressCount: 4,
        hasSlagChute: true,
        openAmount: 0.55,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Arcane Five-Rib Crucible',
      values: {
        colorway: 'cathedral_bronze',
        accentColor: '#00E5FF',
        vatRadius: 0.44,
        buttressCount: 5,
        hasSlagChute: false,
        openAmount: 0.85,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'gothic_ingot_mold_rack',
    'iron_foundry_tongs',
    'dungeon_bellows_hearth',
    'slag_ore_minecart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_iron', 'cathedral_bronze', 'bloodstone_forge'], 'obsidian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatRadius = clamp(options.vatRadius, 0.38, 0.60, 0.48);
  const buttressCount = clampInt(options.buttressCount, 3, 6, 4);
  const hasSlagChute = options.hasSlagChute !== undefined ? Boolean(options.hasSlagChute) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, vatRadius, buttressCount, hasSlagChute, openAmount, nightMode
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
    obsidian_iron: {
      stone: '#5E6470',
      iron: '#333942',
      brass: '#C99744',
      slag: '#2B2629',
      molten: '#FF7B1C',
      glass: '#8FD3F4'
    },
    cathedral_bronze: {
      stone: '#736E66',
      iron: '#423A36',
      brass: '#D8A852',
      slag: '#342B24',
      molten: '#FF9E2C',
      glass: '#A4D8E8'
    },
    bloodstone_forge: {
      stone: '#5B4E54',
      iron: '#2E2B33',
      brass: '#C48342',
      slag: '#3A2326',
      molten: '#FF4824',
      glass: '#E2A89B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
  const moltenHex = resolveHex(accentColor, pal.molten);

  const S = vatRadius / 0.48;
  const rVat = vatRadius;
  const rPlinth = rVat + 0.22 * S;
  const plinthH = 0.16 * S;
  const hearthH = 0.10 * S;
  const fireboxY0 = plinthH + hearthH - 0.015 * S;
  const fireboxH = 0.34 * S;
  const rFirebox = rVat * 0.80;
  const vatY0 = fireboxY0 + fireboxH - 0.03 * S;
  const vatH = 0.72 * S;
  const rimY = vatY0 + vatH;
  const rRim = rVat * 1.08;
  const rBelly = rVat * 1.16;
  const wallT = 0.068 * S;
  const moltenY = rimY - 0.14 * S;
  const lidDomeH = 0.24 * S;
  const rLid = rRim * 0.96;
  const rHingeZ = rRim + 0.015 * S;
  const rGauge = 0.072 * S;
  const rFlue = 0.068 * S;
  const basinDistX = rPlinth + 0.28 * S;
  const basinDistZ = 0.24 * S;

  const L = strictLayout({
    S, rVat, rPlinth, plinthH, hearthH, fireboxY0, fireboxH, rFirebox,
    vatY0, vatH, rimY, rRim, rBelly, wallT, moltenY, lidDomeH, rLid,
    rHingeZ, rGauge, rFlue, basinDistX, basinDistZ, buttressCount, hasSlagChute
  });

  const matStone = makeMat('mat_smelter_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_smelter_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_smelter_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSlag = makeMat('mat_smelter_slag', 'secondary_trim', {
    color: pal.slag,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matMolten = makeMat('mat_smelter_molten', 'emissive_core', {
    color: moltenHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: moltenHex,
    emissiveIntensity: nightMode ? 1.55 : 0.65,
    dayEmissive: moltenHex,
    dayEmissiveIntensity: 0.65,
    nightEmissive: moltenHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_smelter_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.50,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
    const mHex = rHex(applied.accentColor, p.molten);
    if (matByName.mat_smelter_stone) matByName.mat_smelter_stone.color.set(p.stone);
    if (matByName.mat_smelter_iron) matByName.mat_smelter_iron.color.set(p.iron);
    if (matByName.mat_smelter_brass) matByName.mat_smelter_brass.color.set(p.brass);
    if (matByName.mat_smelter_slag) matByName.mat_smelter_slag.color.set(p.slag);
    if (matByName.mat_smelter_glass) matByName.mat_smelter_glass.color.set(p.glass);
    if (matByName.mat_smelter_molten) {
      matByName.mat_smelter_molten.color.set(mHex);
      setDayEmissive(matByName.mat_smelter_molten, mHex, 0.65);
      setNightEmissive(matByName.mat_smelter_molten, mHex, 1.55);
    }
  });

  // 1. Stepped Octagonal Gothic Stone Hearth Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.94, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('smelter_plinth_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const hearthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rPlinth * 0.85, L.plinthH - 0.01 * S],
    [L.rPlinth * 0.82, L.plinthH + L.hearthH],
    [0, L.plinthH + L.hearthH]
  ], 8)));
  const hearthMesh = markNamedPart(makeMesh('smelter_hearth_tier', hearthGeo, matStone));
  hearthMesh.rotation.y = Math.PI / 8;
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  // 2. Recessed Firebox Core, Glowing Ember Chamber & Iron Grate Bars
  const fireboxGeo = makeLatheProfile([
    [0, L.fireboxY0],
    [L.rFirebox * 1.04, L.fireboxY0],
    [L.rFirebox, L.fireboxY0 + L.fireboxH * 0.16],
    [L.rFirebox * 0.96, L.fireboxY0 + L.fireboxH * 0.85],
    [L.rFirebox * 1.06, L.fireboxY0 + L.fireboxH],
    [0, L.fireboxY0 + L.fireboxH]
  ], lodSeg(16, 12));
  const fireboxMesh = markNamedPart(makeMesh('smelter_firebox', fireboxGeo, matIron));
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const emberGeo = makeLatheProfile([
    [0, L.fireboxY0 + 0.04 * S],
    [L.rFirebox * 0.99, L.fireboxY0 + 0.04 * S],
    [L.rFirebox * 0.99, L.fireboxY0 + L.fireboxH * 0.66],
    [0, L.fireboxY0 + L.fireboxH * 0.66]
  ], lodSeg(16, 12));
  const emberMesh = markNamedPart(makeMesh('smelter_ember_core', emberGeo, matMolten, false));
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.fireboxH * 0.72, 0.036 * S, 0.007 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const bar = makeMesh(`smelter_grate_bar_${i + 1}`, grateGeo, matIron);
    bar.position.set(
      Math.sin(ang) * (L.rFirebox + 0.012 * S),
      L.fireboxY0 + L.fireboxH * 0.36,
      Math.cos(ang) * (L.rFirebox + 0.012 * S)
    );
    bar.rotation.y = ang;
    animGroup.add(bar);
  }
  grateGeo.dispose();

  // 3. Sculpted Hollow Gothic Crucible Vat (Watertight Inner + Outer Wall)
  const vatGeo = makeLatheProfile([
    [0, L.vatY0],
    [L.rVat * 0.82, L.vatY0],
    [L.rVat * 1.04, L.vatY0 + L.vatH * 0.16],
    [L.rBelly, L.vatY0 + L.vatH * 0.48],
    [L.rVat * 1.03, L.vatY0 + L.vatH * 0.86],
    [L.rRim, L.vatY0 + L.vatH * 0.93],
    [L.rRim, L.rimY],
    [L.rRim - L.wallT, L.rimY],
    [L.rVat - L.wallT, L.vatY0 + L.vatH * 0.82],
    [L.rVat - L.wallT * 0.8, L.vatY0 + L.vatH * 0.28],
    [0, L.vatY0 + L.vatH * 0.25]
  ], lodSeg(22, 16));
  const vatMesh = markNamedPart(makeMesh('smelter_vat_shell', vatGeo, matIron));
  animGroup.add(vatMesh);
  vatGeo.dispose();

  // Chunky Forged Iron Hoops & Domed Brass Rivets
  const hoopLowerGeo = new THREE.TorusGeometry(L.rBelly + 0.008 * S, 0.024 * S, 8, lodSeg(20, 14));
  const hoopLower = markNamedPart(makeMesh('smelter_hoop_lower', hoopLowerGeo, matBrass));
  hoopLower.rotation.x = Math.PI / 2;
  hoopLower.position.set(0, L.vatY0 + L.vatH * 0.46, 0);
  animGroup.add(hoopLower);
  hoopLowerGeo.dispose();

  const hoopUpperGeo = new THREE.TorusGeometry(L.rVat * 1.05, 0.020 * S, 8, lodSeg(20, 14));
  const hoopUpper = markNamedPart(makeMesh('smelter_hoop_upper', hoopUpperGeo, matBrass));
  hoopUpper.rotation.x = Math.PI / 2;
  hoopUpper.position.set(0, L.vatY0 + L.vatH * 0.84, 0);
  animGroup.add(hoopUpper);
  hoopUpperGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const rv = makeMesh(`smelter_belly_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.sin(ang) * (L.rBelly + 0.026 * S),
      L.vatY0 + L.vatH * 0.46,
      Math.cos(ang) * (L.rBelly + 0.026 * S)
    );
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 4. Molten Metal Bath & Drifting Slag Islands (on energy_core pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.moltenY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.6 }
  }));

  const bathGeo = makeSmoothBlob(L.rVat - L.wallT * 0.95, {
    wSeg: 14, hSeg: 8, amp: 0.035, freq: 3.4, scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
  });
  const bathMesh = markNamedPart(makeMesh('smelter_molten_bath', bathGeo, matMolten, false));
  corePivot.add(bathMesh);
  bathGeo.dispose();

  const slagGeo = makeFaceted(makeSmoothBlob(0.075 * S, {
    wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.2, scaleX: 1.3, scaleY: 0.42, scaleZ: 0.95, seed: 19
  }));
  const slagOffsets = [
    [-0.14, 0.028, 0.10],
    [0.16, 0.030, -0.08],
    [-0.04, 0.026, -0.17],
    [0.10, 0.025, 0.15]
  ];
  for (let i = 0; i < slagOffsets.length; i++) {
    const [sx, sy, sz] = slagOffsets[i];
    const chunk = makeMesh(`smelter_slag_chunk_${i + 1}`, slagGeo, matSlag);
    chunk.position.set(sx * S, sy * S, sz * S);
    chunk.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    corePivot.add(chunk);
  }
  slagGeo.dispose();

  // 5. Gothic Pointed-Arch Buttress Cradles (buttressCount = 3..6)
  const ribPts = [
    [0.0, 0.0],
    [0.18 * S, 0.0],
    [0.17 * S, 0.24 * S],
    [0.13 * S, 0.58 * S],
    [0.09 * S, 0.92 * S],
    [0.04 * S, 1.08 * S],
    [-0.03 * S, 1.02 * S],
    [-0.02 * S, 0.72 * S],
    [0.05 * S, 0.32 * S],
    [0.02 * S, 0.0]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.064 * S, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.14 * S, 0.014 * S, 2, 2.4));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.044 * S, 0.035 * S],
    [0.018 * S, 0.095 * S],
    [0.028 * S, 0.125 * S],
    [0, 0.19 * S]
  ], 6));

  for (let i = 0; i < L.buttressCount; i++) {
    // Offset angles so front (+Z, 0) spout and rear (-Z, PI) lid hinge stay clear
    const ang = ((i + 0.5) / L.buttressCount) * Math.PI * 2;
    const bx = Math.sin(ang) * (L.rVat + 0.04 * S);
    const bz = Math.cos(ang) * (L.rVat + 0.04 * S);

    const rib = makeMesh(`smelter_buttress_rib_${i + 1}`, ribGeo, matIron);
    rib.position.set(bx, L.plinthH + L.hearthH - 0.02 * S, bz);
    rib.rotation.y = ang - Math.PI / 2;
    animGroup.add(rib);

    const pad = makeMesh(`smelter_buttress_foot_${i + 1}`, footPadGeo, matStone);
    pad.position.set(
      Math.sin(ang) * (L.rPlinth - 0.09 * S),
      L.plinthH + 0.028 * S,
      Math.cos(ang) * (L.rPlinth - 0.09 * S)
    );
    pad.rotation.y = ang;
    animGroup.add(pad);

    const finial = makeMesh(`smelter_buttress_finial_${i + 1}`, finialGeo, matBrass);
    finial.position.set(
      Math.sin(ang) * (L.rVat + 0.11 * S),
      L.plinthH + L.hearthH + 1.02 * S,
      Math.cos(ang) * (L.rVat + 0.11 * S)
    );
    animGroup.add(finial);
  }
  ribGeo.dispose();
  footPadGeo.dispose();
  finialGeo.dispose();

  // 6. Front Gothic Pouring Spout, Foundry Crest Decal & Pyrometer Gauge
  const spoutPts = [
    [-0.11 * S, 0.04 * S],
    [0.11 * S, 0.04 * S],
    [0.075 * S, -0.09 * S],
    [0.0, -0.14 * S],
    [-0.075 * S, -0.09 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.24 * S, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const spoutMesh = markNamedPart(makeMesh('smelter_pour_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, L.rimY - 0.045 * S, L.rRim + 0.055 * S);
  spoutMesh.rotation.x = 0.22;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const trickleGeo = makeTaperedTube(
    [
      [0, L.rimY - 0.03 * S, L.rRim - 0.05 * S],
      [0, L.rimY - 0.055 * S, L.rRim + 0.14 * S],
      [0, L.rimY - 0.11 * S, L.rRim + 0.175 * S]
    ],
    [0.032 * S, 0.026 * S, 0.014 * S],
    10, 8
  );
  const trickleMesh = makeMesh('smelter_spout_molten', trickleGeo, matMolten, false);
  animGroup.add(trickleMesh);
  trickleGeo.dispose();

  // Front Gothic Foundry Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.036 * S, 0.010 * S, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('smelter_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.plinthH * 0.56, L.rPlinth - 0.025 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_smelter_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8B85A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FOUNDRY IV', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('smelter_crest_decal', plaqueMesh, matCrestDecal, [0.23 * S, 0.10 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front Brass Pyrometer Dial Gauge (with circular clipCircle decal + glass lens)
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.16, 0],
    [L.rGauge * 1.18, 0.038 * S],
    [L.rGauge * 0.96, 0.052 * S],
    [0, 0.052 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('smelter_pyrometer_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(0, L.vatY0 + L.vatH * 0.30, L.rBelly - 0.02 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_smelter_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F3E8D2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#332C26';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = t >= 6 ? '#D93B2B' : '#2C2723';
      ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C9382B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-0.42) * r * 0.68, cy + Math.sin(-0.42) * r * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#332C26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.05, clipCircle: true });

  mountSurfaceDecal('smelter_pyrometer_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.92, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45);
  const lensMesh = makeMesh('smelter_pyrometer_lens', lensGeo, matGlass, false);
  lensMesh.rotation.x = Math.PI / 2;
  lensMesh.position.set(0, L.vatY0 + L.vatH * 0.30, L.rBelly + 0.032 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 7. Back-3/4 Polish: Rear-Left Gothic Iron Exhaust Flue (Outside Lid Sweep) & Rear Ash Hatch
  const flueAng = Math.PI * 0.76; // rear-left, cleanly outside hinged lid arc
  const flueBaseX = Math.sin(flueAng) * (L.rFirebox * 0.92);
  const flueBaseZ = Math.cos(flueAng) * (L.rFirebox * 0.92);
  const flueOutX = Math.sin(flueAng) * (L.rBelly + 0.14 * S);
  const flueOutZ = Math.cos(flueAng) * (L.rBelly + 0.14 * S);

  const fluePipeGeo = makeTaperedTube(
    [
      [flueBaseX, L.fireboxY0 + L.fireboxH * 0.68, flueBaseZ],
      [flueOutX, L.vatY0 + L.vatH * 0.25, flueOutZ],
      [flueOutX * 1.03, L.rimY + 0.32 * S, flueOutZ * 1.03]
    ],
    [L.rFlue * 1.15, L.rFlue, L.rFlue * 0.88],
    14, 12
  );
  const fluePipe = markNamedPart(makeMesh('smelter_exhaust_flue', fluePipeGeo, matIron));
  animGroup.add(fluePipe);
  fluePipeGeo.dispose();

  const flueCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlue * 1.48, 0],
    [L.rFlue * 1.38, 0.035 * S],
    [L.rFlue * 0.95, 0.08 * S],
    [0, 0.13 * S]
  ], 8));
  const flueCap = makeMesh('smelter_flue_cap', flueCapGeo, matBrass);
  flueCap.position.set(flueOutX * 1.03, L.rimY + 0.31 * S, flueOutZ * 1.03);
  animGroup.add(flueCap);
  flueCapGeo.dispose();

  const flueCollarGeo = new THREE.TorusGeometry(L.rFlue * 1.04, 0.015 * S, 8, 14);
  const flueCollar = makeMesh('smelter_flue_collar', flueCollarGeo, matBrass);
  flueCollar.rotation.x = Math.PI / 2;
  flueCollar.position.set(flueOutX * 1.01, L.vatY0 + L.vatH * 0.68, flueOutZ * 1.01);
  animGroup.add(flueCollar);
  flueCollarGeo.dispose();

  const ashDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.038 * S, 0.010 * S, 2, 2.4));
  const ashDoor = markNamedPart(makeMesh('smelter_rear_ash_hatch', ashDoorGeo, matIron));
  ashDoor.position.set(0, L.fireboxY0 + L.fireboxH * 0.44, -L.rFirebox - 0.008 * S);
  animGroup.add(ashDoor);
  ashDoorGeo.dispose();

  // 8. Articulated Gothic Vaulted Iron Lid (Zeroed Rest Pose via makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Twin Forged Hinge Knuckles on Rim
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.065 * S, 0.075 * S, 0.012 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`smelter_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    kn.position.set(sx * 0.11 * S, L.rimY - 0.01 * S, -L.rHingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const lidShellGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.035 * S],
    [L.rLid * 0.45, L.lidDomeH * 0.72],
    [L.rLid * 0.86, 0.02 * S],
    [L.rLid, 0.0],
    [L.rLid, 0.042 * S],
    [L.rLid * 0.84, L.lidDomeH * 0.56],
    [L.rLid * 0.44, L.lidDomeH * 0.92],
    [0, L.lidDomeH]
  ], lodSeg(20, 14));
  const lidMesh = markNamedPart(makeMesh('smelter_gothic_lid', lidShellGeo, matIron));
  lidMesh.position.set(0, 0, L.rHingeZ);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, L.rLid * 1.88, 0.008 * S, 1, 2.5));
  for (let r = 0; r < 2; r++) {
    const rib = makeMesh(`smelter_lid_rib_${r + 1}`, lidRibGeo, matBrass);
    rib.position.set(0, L.lidDomeH * 0.54, L.rHingeZ);
    rib.rotation.y = (r * Math.PI) / 2;
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const lidSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.085 * S, 0.032 * S],
    [0.036 * S, 0.085 * S],
    [0.052 * S, 0.115 * S],
    [0, 0.21 * S]
  ], 8));
  const lidSpire = markNamedPart(makeMesh('smelter_lid_spire', lidSpireGeo, matBrass));
  lidSpire.position.set(0, L.lidDomeH - 0.015 * S, L.rHingeZ);
  lidOffset.add(lidSpire);
  lidSpireGeo.dispose();

  const lidPullRing = makeMesh('smelter_lid_pull_ring', new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 14), matBrass);
  lidPullRing.position.set(0, 0.03 * S, L.rHingeZ + L.rLid + 0.02 * S);
  lidPullRing.rotation.x = 0.45;
  lidOffset.add(lidPullRing);

  // 9. Side Damper / Pour Control Lever (Left Side -X, Zeroed Rest Pose)
  const leverMountX = -(L.rBelly + 0.04 * S);
  const leverMountY = L.vatY0 + L.vatH * 0.44;
  const leverMountZ = 0.05 * S;

  const quadrantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.06 * S, -0.04 * S], [0.06 * S, -0.04 * S], [0.09 * S, 0.11 * S], [0, 0.14 * S], [-0.09 * S, 0.11 * S]],
    0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const quadrant = markNamedPart(makeMesh('smelter_lever_quadrant', quadrantGeo, matBrass));
  quadrant.position.set(leverMountX + 0.025 * S, leverMountY, leverMountZ);
  animGroup.add(quadrant);
  quadrantGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverMountX, leverMountY, leverMountZ], {
    role: 'damper_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [(openAmount - 0.5) * 0.95, 0, 0] });

  const leverShaft = makeStrutBetween('smelter_lever_arm', [0, 0, 0], [-0.04 * S, 0.34 * S, 0], [0.016 * S, 0.013 * S], matIron, {
    embed: 0.012 * S,
    radialSeg: 8,
    parent: leverOffset
  });
  void leverShaft;

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.028 * S, 0.04 * S],
    [0.025 * S, 0.11 * S],
    [0, 0.13 * S]
  ], 10);
  const leverGrip = markNamedPart(makeMesh('smelter_lever_grip', gripGeo, matSlag));
  leverGrip.position.set(-0.04 * S, 0.32 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const leverGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const leverGem = makeMesh('smelter_lever_indicator', leverGemGeo, matMolten, false);
  leverGem.position.set(-0.04 * S, 0.46 * S, 0);
  leverOffset.add(leverGem);
  leverGemGeo.dispose();

  // 10. Macro Asymmetric Side Slag Chute & Floor-Resting Ingot Catch Basin (hasSlagChute)
  let basinMesh = null;
  if (L.hasSlagChute) {
    const chuteStart = [L.rVat * 0.88, L.rimY - 0.18 * S, 0.16 * S];
    const chuteEnd = [L.basinDistX - 0.06 * S, 0.24 * S, L.basinDistZ];
    makeStrutBetween('smelter_slag_chute_rail_a', chuteStart, chuteEnd, [0.036 * S, 0.032 * S], matIron, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween(
      'smelter_slag_chute_stream',
      [chuteStart[0], chuteStart[1] + 0.015 * S, chuteStart[2]],
      [chuteEnd[0], chuteEnd[1] + 0.015 * S, chuteEnd[2]],
      [0.018 * S, 0.015 * S],
      matMolten,
      { embed: 0.01 * S, radialSeg: 6, shadow: false, parent: animGroup }
    );
    makeStrutBetween(
      'smelter_chute_brace',
      [L.rPlinth * 0.78, L.plinthH + L.hearthH * 0.6, 0.18 * S],
      [(chuteStart[0] + chuteEnd[0]) * 0.5, (chuteStart[1] + chuteEnd[1]) * 0.5, (chuteStart[2] + chuteEnd[2]) * 0.5],
      0.018 * S,
      matBrass,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    const basinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.28 * S, 0.018 * S, 2, 2.3, 1.08));
    basinMesh = markNamedPart(makeMesh('smelter_ingot_basin', basinGeo, matIron));
    basinMesh.position.set(L.basinDistX, 0.11 * S, L.basinDistZ);
    basinMesh.rotation.y = -0.28;
    animGroup.add(basinMesh);
    basinGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.15 * S, 0.010 * S, 1, 2.6, 0.86));
    const ingotMesh = markNamedPart(makeMesh('smelter_molten_ingot', ingotGeo, matMolten, false));
    ingotMesh.position.set(L.basinDistX, 0.225 * S, L.basinDistZ);
    ingotMesh.rotation.y = -0.28;
    animGroup.add(ingotMesh);
    ingotGeo.dispose();
  }

  // 11. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.moltenY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.rimY - 0.06 * S, L.rRim + 0.18 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.20 * S, L.rHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, fireboxMesh, vatMesh], {
    name: 'col_smelter_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_smelter_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (basinMesh) {
    addAutoCollider(basinMesh, {
      name: 'col_smelter_basin',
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