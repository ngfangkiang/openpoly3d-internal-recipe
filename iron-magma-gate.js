// Asset: iron_magma_gate | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Volcanic fortress archway with obsidian piers, forged iron double doors, magma veins & braziers.

export const meta = {
  id: 'iron_magma_gate',
  name: 'Iron Magma Gate',
  pack: 'volcanic_lava',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.8,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['building_exterior', 'openable_gate', 'night_glow', 'equippable_sockets'],
  sceneTags: ['volcanic', 'lava', 'magma', 'gate', 'fortress', 'iron', 'obsidian', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front threshold entry point facing outward along +Z',
    roof_mount: 'Top center of the crenellated gatehouse crown for banners or beacons',
    wall_mount: 'Front keystone crest mount above the archway'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_forge',
      options: ['obsidian_forge', 'ash_basalt', 'crimson_caldera']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 4.2,
      min: 3.4,
      max: 5.0,
      step: 0.2
    },
    hasBraziersAndChains: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Forge Gate',
      values: { colorway: 'obsidian_forge', accentColor: '', gateWidth: 4.2, hasBraziersAndChains: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ash Bastion',
      values: { colorway: 'ash_basalt', accentColor: '', gateWidth: 3.4, hasBraziersAndChains: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Caldera Citadel',
      values: { colorway: 'crimson_caldera', accentColor: '', gateWidth: 5.0, hasBraziersAndChains: true, openAmount: 0.75, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Molten Night Watch',
      values: { colorway: 'obsidian_forge', accentColor: '#FF5A1F', gateWidth: 4.4, hasBraziersAndChains: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Ironway',
      values: { colorway: 'ash_basalt', accentColor: '#FF9E2C', gateWidth: 4.6, hasBraziersAndChains: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'volcanic_lava_brazier',
    'obsidian_bridge_span',
    'basalt_watchtower',
    'magma_forge_anvil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_forge', 'ash_basalt', 'crimson_caldera'], 'obsidian_forge');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 3.4, 5.0, 4.2);
  const hasBraziersAndChains = options.hasBraziersAndChains !== undefined ? Boolean(options.hasBraziersAndChains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, gateWidth, hasBraziersAndChains, openAmount, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_forge:  { stone: '#3E424B', stoneDark: '#2A2D34', iron: '#343A44', bronze: '#C48E44', magma: '#FF5A1F', ember: '#FF9E2C' },
    ash_basalt:      { stone: '#5C616B', stoneDark: '#3F444D', iron: '#5B6573', bronze: '#D4A24C', magma: '#FF8C24', ember: '#FFC44D' },
    crimson_caldera: { stone: '#4B393D', stoneDark: '#312327', iron: '#2C2F37', bronze: '#C96E45', magma: '#FF2E4D', ember: '#FF7A2F' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_forge;
  const magmaHex = resolveHex(accentColor, pal.magma);
  const emberHex = resolveHex(accentColor, pal.ember);

  const plinthH = 0.24 * S;
  const wallBaseY = plinthH - 0.02 * S;
  const totalW = gateWidth * S;
  const pierW = 0.94 * S;
  const pierH = 3.22 * S;
  const pierD = 1.38 * S;
  const clearW = Math.max(1.50 * S, totalW - pierW * 2);
  const clearH = 2.48 * S;
  const pierCenterX = clearW * 0.5 + pierW * 0.5;
  const plinthW = totalW + 1.35 * S;
  const plinthD = 2.55 * S;
  const archSpanW = clearW + 0.36 * S;
  const archH = 1.18 * S;
  const archD = pierD - 0.14 * S;
  const archBaseY = wallBaseY + clearH - 0.18 * S;
  const crownBaseY = wallBaseY + pierH - 0.04 * S;
  const crownH = 0.26 * S;
  const crownTopY = crownBaseY + crownH;
  const doorH = clearH - 0.12 * S;
  const doorW = clearW * 0.5 - 0.03 * S;
  const doorThick = 0.14 * S;
  const openRad = openAmount * 1.48;

  const L = strictLayout({
    S, plinthH, wallBaseY, totalW, pierW, pierH, pierD,
    clearW, clearH, pierCenterX, plinthW, plinthD,
    archSpanW, archH, archD, archBaseY, crownBaseY, crownH, crownTopY,
    doorH, doorW, doorThick, openRad,
    archMidY: archBaseY + archH * 0.52,
    hasBraziersAndChains: hasBraziersAndChains ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBasalt = makeMat('mat_gate_basalt', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_gate_obsidian', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.06, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matBronze = makeMat('mat_gate_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matMagma = makeMat('mat_gate_magma', 'emissive_core', {
    color: magmaHex, roughness: 0.14, metalness: 0.08,
    emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: magmaHex, dayEmissiveIntensity: 0.36,
    nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_gate_ember', 'emissive_core', {
    color: emberHex, roughness: 0.18, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.38 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_forge;
    const mHex = rHex(applied.accentColor, p.magma);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_gate_basalt) matByName.mat_gate_basalt.color.set(p.stone);
    if (matByName.mat_gate_obsidian) matByName.mat_gate_obsidian.color.set(p.stoneDark);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_bronze) matByName.mat_gate_bronze.color.set(p.bronze);
    if (matByName.mat_gate_magma) {
      matByName.mat_gate_magma.color.set(mHex);
      setDayEmissive(matByName.mat_gate_magma, mHex, 0.36);
      setNightEmissive(matByName.mat_gate_magma, mHex, 1.55);
    }
    if (matByName.mat_gate_ember) {
      matByName.mat_gate_ember.color.set(eHex);
      setDayEmissive(matByName.mat_gate_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_gate_ember, eHex, 1.38);
    }
  });

  // 1. Stepped Basalt Plinth & Recessed Magma Grate Threshold
  const plinth = markNamedPart(makeMesh(
    'gate_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, smooth),
    matStoneDark
  ));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const threshH = 0.075 * S;
  const threshW = L.clearW + 0.36 * S;
  const threshD = L.plinthD - 0.36 * S;
  const threshFrame = markNamedPart(makeMesh(
    'gate_threshold_slab',
    makeRoundedBox(threshW, threshH, threshD, 0.025 * S, 2, 2.5),
    matIron
  ));
  threshFrame.position.set(0, L.plinthH + threshH * 0.5 - 0.01 * S, 0);
  animGroup.add(threshFrame);

  const lavaTrenchW = L.clearW - 0.36 * S;
  const lavaTrenchD = threshD - 0.34 * S;
  const lavaTrench = makeMesh(
    'gate_magma_trench',
    makeRoundedBox(lavaTrenchW, 0.024 * S, lavaTrenchD, 0.008 * S, 1, 2.6),
    matMagma,
    false
  );
  lavaTrench.position.set(0, L.plinthH + threshH - 0.006 * S, 0);
  animGroup.add(lavaTrench);

  const grateCount = 5;
  for (let i = 0; i < grateCount; i++) {
    const gz = -lavaTrenchD * 0.42 + (i / (grateCount - 1)) * lavaTrenchD * 0.84;
    makeStrutBetween(
      `threshold_grate_bar_${i + 1}`,
      [-lavaTrenchW * 0.5 - 0.03 * S, L.plinthH + threshH + 0.012 * S, gz],
      [lavaTrenchW * 0.5 + 0.03 * S, L.plinthH + threshH + 0.012 * S, gz],
      0.022 * S,
      matIron,
      { parent: animGroup, embed: 0.02 * S }
    );
  }

  // 2. Twin Tapered Obsidian Bastion Piers + Iron Armor Straps + Magma Veins
  const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.065 * S, 2, smooth, 0.90);
  const pierBaseGeo = makeRoundedBox(L.pierW + 0.14 * S, 0.42 * S, L.pierD + 0.14 * S, 0.045 * S, 2, 2.5, 0.95);
  const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.12 * S, 0.22 * S, L.pierD + 0.12 * S, 0.038 * S, 2, 2.5));
  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.06 * S, 0.14 * S, L.pierD + 0.06 * S, 0.022 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  const rVeinW = 0.075 * S;
  const veinGeo = makeRoundedBox(rVeinW, L.pierH * 0.52, 0.036 * S, 0.012 * S, 1, 2.6);

  const pierMeshes = {};
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const px = sgn * L.pierCenterX;
    const pier = markNamedPart(makeMesh(`gate_pier_${side}`, pierGeo, matBasalt));
    pier.position.set(px, L.wallBaseY + L.pierH * 0.5, 0);
    animGroup.add(pier);
    pierMeshes[side] = pier;

    const pBase = makeMesh(`gate_pier_base_${side}`, pierBaseGeo, matStoneDark);
    pBase.position.set(px, L.wallBaseY + 0.21 * S, 0);
    animGroup.add(pBase);

    const pCap = makeMesh(`gate_pier_cap_${side}`, pierCapGeo, matIron);
    pCap.position.set(px, L.wallBaseY + L.pierH + 0.06 * S, 0);
    animGroup.add(pCap);

    for (const [bi, byFrac] of [[1, 0.34], [2, 0.72]]) {
      const taperAtY = 1 - 0.10 * byFrac;
      const band = makeMesh(`gate_pier_band_${side}_${bi}`, collarBandGeo, matIron);
      band.position.set(px, L.wallBaseY + L.pierH * byFrac, 0);
      band.scale.set(taperAtY, 1, taperAtY);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        for (const rxOff of [-0.28 * S, 0.28 * S]) {
          const rv = makeMesh(`pier_rivet_${side}_${bi}_${sz > 0 ? 'f' : 'b'}_${rxOff > 0 ? 'a' : 'b'}`, rivetGeo, matBronze);
          rv.position.set(px + rxOff * taperAtY, L.wallBaseY + L.pierH * byFrac, sz * ((L.pierD * 0.5 + 0.035 * S) * taperAtY));
          animGroup.add(rv);
        }
      }
    }

    // Front & Back Magma Fissure Inlays (protruding cleanly from tapered face)
    const veinY = L.wallBaseY + L.pierH * 0.54;
    const taperMid = 1 - 0.10 * 0.54;
    const slopeZ = Math.atan2(L.pierD * 0.5 * 0.10, L.pierH);
    for (const sz of [1, -1]) {
      const vein = makeMesh(`pier_magma_vein_${side}_${sz > 0 ? 'f' : 'b'}`, veinGeo, matMagma, false);
      vein.position.set(px, veinY, sz * (L.pierD * 0.5 * taperMid + 0.012 * S));
      vein.rotation.x = sz * (-slopeZ);
      animGroup.add(vein);
    }

    // Rear angled buttress strut for strong back_34 silhouette
    makeStrutBetween(
      `pier_rear_buttress_${side}`,
      [px, L.wallBaseY + 0.20 * S, -L.pierD * 0.5 - 0.34 * S],
      [px, L.wallBaseY + L.pierH * 0.68, -L.pierD * 0.44],
      [0.11 * S, 0.08 * S],
      matStoneDark,
      { parent: animGroup, embed: 0.04 * S }
    );
  }
  pierGeo.dispose();
  pierBaseGeo.dispose();
  pierCapGeo.dispose();
  collarBandGeo.dispose();
  veinGeo.dispose();

  // 3. Vaulted Iron-Bound Archway Header, Keystone, Rune Crest & Crenellated Crown
  const archHalfW = L.archSpanW * 0.5;
  const openHalfW = L.clearW * 0.5 - 0.02 * S;
  const archPts = [
    [-archHalfW, 0],
    [-archHalfW, L.archH],
    [archHalfW, L.archH],
    [archHalfW, 0],
    [openHalfW, 0],
    [openHalfW * 0.86, L.archH * 0.44],
    [openHalfW * 0.42, L.archH * 0.68],
    [0, L.archH * 0.74],
    [-openHalfW * 0.42, L.archH * 0.68],
    [-openHalfW * 0.86, L.archH * 0.44],
    [-openHalfW, 0]
  ];
  const archGeo = makeBeveledExtrude(archPts, L.archD, 0.04 * S, {
    axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2
  });
  const archHeader = markNamedPart(makeMesh('gate_arch_header', archGeo, matBasalt));
  archHeader.position.set(0, L.archBaseY, 0);
  animGroup.add(archHeader);
  archGeo.dispose();

  const keystonePts = [
    [-0.28 * S, 0.28 * S],
    [0.28 * S, 0.28 * S],
    [0.20 * S, -0.32 * S],
    [0, -0.44 * S],
    [-0.20 * S, -0.32 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.archD + 0.14 * S, 0.028 * S, {
    axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const keystone = markNamedPart(makeMesh('gate_arch_keystone', keystoneGeo, matIron));
  keystone.position.set(0, L.archBaseY + L.archH * 0.78, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_gate_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    ctx2d.fillStyle = '#241B1E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.stroke();
    ctx2d.strokeStyle = magmaHex;
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.62);
    ctx2d.lineTo(cx + rad * 0.46, cy + rad * 0.12);
    ctx2d.lineTo(cx, cy + rad * 0.62);
    ctx2d.lineTo(cx - rad * 0.46, cy + rad * 0.12);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = emberHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.30,
    dayEmissive: magmaHex, dayEmissiveIntensity: 0.25,
    nightEmissive: magmaHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('gate_keystone_rune', keystone, matRuneDecal, [0.36 * S, 0.36 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.02 * S], surfaceOffset: 0.008 * S, parent: animGroup
  });

  // Stepped Crenellated Crown & Iron Horn Fins
  const crownW = L.totalW + 0.18 * S;
  const crownD = L.pierD + 0.18 * S;
  const crownBeam = markNamedPart(makeMesh(
    'gate_crown_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(crownW, L.crownH, crownD, 0.04 * S, 2, 2.5)),
    matIron
  ));
  crownBeam.position.set(0, L.crownBaseY + L.crownH * 0.5, 0);
  animGroup.add(crownBeam);

  const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.38 * S, 0.26 * S, 0.03 * S, 1, 2.6, 0.88));
  const merlonCount = 5;
  for (let m = 0; m < merlonCount; m++) {
    const mx = -crownW * 0.38 + (m / (merlonCount - 1)) * crownW * 0.76;
    for (const sz of [1, -1]) {
      const merlon = makeMesh(`gate_merlon_${m + 1}_${sz > 0 ? 'f' : 'b'}`, merlonGeo, matBasalt);
      merlon.position.set(mx, L.crownTopY + 0.17 * S, sz * (crownD * 0.5 - 0.16 * S));
      animGroup.add(merlon);
    }
  }
  merlonGeo.dispose();

  const hornPts = [
    [0, 0],
    [0.34 * S, 0.08 * S],
    [0.58 * S, 0.62 * S],
    [0.44 * S, 0.66 * S],
    [0.14 * S, 0.34 * S],
    [-0.08 * S, 0.24 * S]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.16 * S, 0.024 * S, {
    axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const horn = markNamedPart(makeMesh(`gate_crown_horn_${side}`, hornGeo, matIron));
    horn.position.set(sgn * (crownW * 0.44), L.crownTopY - 0.04 * S, 0);
    horn.rotation.y = sgn > 0 ? 0 : Math.PI;
    animGroup.add(horn);
  }
  hornGeo.dispose();

  // 4. Articulated Double Iron Magma Doors (Zeroed Rest Pose Pivots + Offset Groups)
  const hingeY = L.wallBaseY + 0.08 * S;
  const doorOffsets = {};
  const ringGeo = new THREE.TorusGeometry(0.11 * S, 0.024 * S, 8, 16);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.18 * S, 0.22 * S, 0.02 * S, 1, 2.6));

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const hingeX = sgn * (L.clearW * 0.5);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, hingeY, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 100] } : { y: [-100, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, sgn * L.openRad, 0]
    });
    doorOffsets[side] = doorOffset;

    const leafCenterX = -sgn * (L.doorW * 0.5);
    const frameThick = 0.13 * S;
    const innerW = L.doorW - frameThick * 1.8;
    const innerH = L.doorH - frameThick * 1.8;

    // Outer forged iron stiles & rails
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.doorH, L.doorThick, 0.02 * S, 1, 2.6));
    const outerStile = makeMesh(`door_${side}_outer_stile`, stileGeo, matIron);
    outerStile.position.set(-sgn * (frameThick * 0.5), L.doorH * 0.5, 0);
    const innerStile = makeMesh(`door_${side}_inner_stile`, stileGeo, matIron);
    innerStile.position.set(-sgn * (L.doorW - frameThick * 0.5), L.doorH * 0.5, 0);
    doorOffset.add(outerStile, innerStile);
    stileGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - frameThick * 0.4, frameThick, L.doorThick + 0.014 * S, 0.02 * S, 1, 2.6));
    for (const [ri, ry] of [[1, frameThick * 0.5], [2, L.doorH * 0.48], [3, L.doorH - frameThick * 0.5]]) {
      const rail = makeMesh(`door_${side}_rail_${ri}`, railGeo, matIron);
      rail.position.set(leafCenterX, ry, 0);
      doorOffset.add(rail);
    }
    railGeo.dispose();

    // Recessed obsidian slab + vertical forged bars + magma glow core slit
    const slabGeo = makeRoundedBox(innerW + 0.04 * S, innerH + 0.04 * S, L.doorThick * 0.52, 0.014 * S, 1, 2.6);
    const slab = markNamedPart(makeMesh(`door_${side}_panel`, slabGeo, matStoneDark));
    slab.position.set(leafCenterX, L.doorH * 0.5, 0);
    doorOffset.add(slab);
    slabGeo.dispose();

    const coreGlowGeo = makeRoundedBox(0.065 * S, innerH * 0.78, L.doorThick * 0.68, 0.012 * S, 1, 2.6);
    const coreGlow = makeMesh(`door_${side}_magma_slit`, coreGlowGeo, matMagma, false);
    coreGlow.position.set(leafCenterX, L.doorH * 0.5, 0);
    doorOffset.add(coreGlow);
    coreGlowGeo.dispose();

    for (const barOff of [-innerW * 0.28, innerW * 0.28]) {
      makeStrutBetween(
        `door_${side}_bar_${barOff > 0 ? 'a' : 'b'}`,
        [leafCenterX + barOff, frameThick * 0.8, 0],
        [leafCenterX + barOff, L.doorH - frameThick * 0.8, 0],
        0.026 * S,
        matIron,
        { parent: doorOffset, embed: 0.02 * S }
      );
    }

    // Hinge knuckles bridging into pier
    for (const [hi, hy] of [[1, L.doorH * 0.22], [2, L.doorH * 0.78]]) {
      const knuckle = makeMesh(`door_${side}_hinge_${hi}`, hingeKnuckleGeo, matBronze);
      knuckle.position.set(0, hy, 0);
      doorOffset.add(knuckle);
    }

    // Front & back pull rings
    for (const sz of [1, -1]) {
      const ring = makeMesh(`door_${side}_ring_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBronze);
      ring.position.set(-sgn * (L.doorW - frameThick * 1.45), L.doorH * 0.42, sz * (L.doorThick * 0.5 + 0.045 * S));
      ring.rotation.x = sz * 0.18;
      doorOffset.add(ring);
    }
  }
  ringGeo.dispose();
  hingeKnuckleGeo.dispose();
  rivetGeo.dispose();

  // 5. Optional Structure: Twin Volcanic Braziers, Asymmetric Side Winch & Obsidian Crystal Cluster
  if (hasBraziersAndChains) {
    const bowlProfile = [
      [0, 0],
      [0.14 * S, 0],
      [0.24 * S, 0.10 * S],
      [0.34 * S, 0.28 * S],
      [0.31 * S, 0.34 * S],
      [0.22 * S, 0.26 * S],
      [0, 0.20 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 14);
    const emberCoreGeo = makeFaceted(makeSmoothBlob(0.18 * S, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 19
    }));
    const pedestalGeo = makeRoundedBox(0.36 * S, 0.26 * S, 0.36 * S, 0.03 * S, 1, 2.5, 0.85);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const bx = sgn * (L.pierCenterX + 0.04 * S);
      const bz = L.pierD * 0.5 + 0.34 * S;
      const clampedBx = clamp(bx, -(L.plinthW * 0.5 - 0.36 * S), L.plinthW * 0.5 - 0.36 * S, bx);
      const clampedBz = clamp(bz, -(L.plinthD * 0.5 - 0.36 * S), L.plinthD * 0.5 - 0.36 * S, bz);

      const ped = markNamedPart(makeMesh(`brazier_pedestal_${side}`, pedestalGeo, matStoneDark));
      ped.position.set(clampedBx, L.plinthH + 0.12 * S, clampedBz);
      animGroup.add(ped);

      const bowlY = L.plinthH + 0.44 * S;
      for (let leg = 0; leg < 3; leg++) {
        const ang = (leg / 3) * Math.PI * 2 + 0.4;
        makeStrutBetween(
          `brazier_leg_${side}_${leg + 1}`,
          [clampedBx + Math.cos(ang) * 0.14 * S, L.plinthH + 0.22 * S, clampedBz + Math.sin(ang) * 0.14 * S],
          [clampedBx + Math.cos(ang) * 0.22 * S, bowlY + 0.14 * S, clampedBz + Math.sin(ang) * 0.22 * S],
          0.024 * S,
          matIron,
          { parent: animGroup, embed: 0.02 * S }
        );
      }

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${side}`, bowlGeo, matIron));
      bowl.position.set(clampedBx, bowlY, clampedBz);
      animGroup.add(bowl);

      const ember = makeMesh(`brazier_ember_${side}`, emberCoreGeo, matEmber, false);
      ember.position.set(clampedBx, bowlY + 0.27 * S, clampedBz);
      animGroup.add(ember);
    }
    bowlGeo.dispose();
    emberCoreGeo.dispose();
    pedestalGeo.dispose();

    // Hero Asymmetry 1: Left-pier iron chain winch & hanging signal gong
    const winchX = L.pierCenterX + L.pierW * 0.5 + 0.14 * S;
    const winchY = L.wallBaseY + L.pierH * 0.66;
    const winchArmEnd = [winchX + 0.26 * S, winchY + 0.16 * S, 0.12 * S];
    makeStrutBetween(
      'winch_bracket_arm',
      [L.pierCenterX + L.pierW * 0.42, winchY, 0.12 * S],
      winchArmEnd,
      0.036 * S,
      matIron,
      { parent: animGroup, embed: 0.04 * S }
    );
    makeStrutBetween(
      'winch_bracket_brace',
      [L.pierCenterX + L.pierW * 0.44, winchY - 0.34 * S, 0.12 * S],
      [winchX + 0.16 * S, winchY + 0.10 * S, 0.12 * S],
      0.026 * S,
      matIron,
      { parent: animGroup, embed: 0.03 * S }
    );
    const gongY = winchY - 0.38 * S;
    makeStrutBetween(
      'winch_chain_link',
      [winchX + 0.22 * S, winchY + 0.14 * S, 0.12 * S],
      [winchX + 0.22 * S, gongY + 0.14 * S, 0.12 * S],
      0.016 * S,
      matBronze,
      { parent: animGroup, embed: 0.02 * S }
    );
    const gongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, 0.34 * S, 0.025 * S, 2, 2.5));
    const gong = markNamedPart(makeMesh('gate_signal_gong', gongGeo, matBronze));
    gong.position.set(winchX + 0.22 * S, gongY, 0.12 * S);
    animGroup.add(gong);
    gongGeo.dispose();

    // Hero Asymmetry 2: Right-corner jagged obsidian & magma crystal cluster (clamped inside plinth)
    const crysBaseX = clamp(-(L.pierCenterX + L.pierW * 0.46), -(L.plinthW * 0.5 - 0.30 * S), L.plinthW * 0.5 - 0.30 * S, -(L.pierCenterX + L.pierW * 0.46));
    const crysBaseZ = -L.pierD * 0.32;
    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.02 * S, 0.13 * S, 0.72 * S, 6)));
    for (const [ci, dx, dz, sy, rx, rz] of [
      [1, 0, 0, 1.0, 0.12, 0.18],
      [2, -0.14 * S, 0.14 * S, 0.68, -0.18, 0.28],
      [3, 0.12 * S, -0.12 * S, 0.55, 0.22, -0.14]
    ]) {
      const shard = makeMesh(`obsidian_crystal_${ci}`, crysGeo, ci === 2 ? matMagma : matStoneDark, ci !== 2);
      shard.scale.set(1, sy, 1);
      shard.position.set(crysBaseX + dx, L.plinthH + 0.26 * S * sy, crysBaseZ + dz);
      shard.rotation.set(rx + (rand() - 0.5) * 0.06, ci * 0.9, rz);
      animGroup.add(shard);
    }
    crysGeo.dispose();
  }

  // 6. Standard Architecture Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH + threshH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.archBaseY + L.archH * 0.78, L.archD * 0.5 + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pierMeshes.l, { name: 'col_gate_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierMeshes.r, { name: 'col_gate_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(archHeader, { name: 'col_gate_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOffsets.l, { name: 'col_gate_door_l', type: 'box', parentNode: doorOffsets.l, layer: 'architecture' });
  addAutoCollider(doorOffsets.r, { name: 'col_gate_door_r', type: 'box', parentNode: doorOffsets.r, layer: 'architecture' });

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