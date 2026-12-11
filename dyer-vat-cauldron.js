// Asset: dyer_vat_cauldron | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dyer_vat_cauldron',
  name: 'Dyer Vat Cauldron',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'dyer', 'vat', 'cauldron', 'workshop', 'medieval', 'cloth', 'alchemy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the simmering dye bath for fabric dips, ladles, or steam VFX',
    top_stack: 'Center of the hinged wooden vat lid for stacking small workshop props when closed',
    slot_1: 'Right hearth ledge slot for placing a dye bottle, brush, or lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_workshop',
      options: ['indigo_workshop', 'crimson_royal', 'emerald_alchemy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.16,
      step: 0.02
    },
    hasDryingRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Indigo Workshop Vat',
      values: { colorway: 'indigo_workshop', accentColor: '', vatDiameter: 0.94, hasDryingRack: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Hearth Cauldron',
      values: { colorway: 'crimson_royal', accentColor: '', vatDiameter: 0.76, hasDryingRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Dyer Station',
      values: { colorway: 'crimson_royal', accentColor: '', vatDiameter: 1.14, hasDryingRack: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Emerald Night Vat',
      values: { colorway: 'emerald_alchemy', accentColor: '#00E5FF', vatDiameter: 0.96, hasDryingRack: true, openAmount: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Field Cauldron',
      values: { colorway: 'indigo_workshop', accentColor: '#FF9E2C', vatDiameter: 1.06, hasDryingRack: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dyed_fabric_bolt_rack',
    'wooden_mortar_pestle',
    'alchemist_pigment_shelf',
    'cozy_firewood_chopping_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_workshop', 'crimson_royal', 'emerald_alchemy'], 'indigo_workshop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatDiameter = clamp(options.vatDiameter, 0.76, 1.16, 0.94);
  const hasDryingRack = options.hasDryingRack !== undefined ? Boolean(options.hasDryingRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vatDiameter, hasDryingRack, openAmount, nightMode, scale: scaleVal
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
    indigo_workshop: {
      stone: '#7A828E', wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A',
      brass: '#D4A24C', ceramic: '#B86A42', linen: '#F3E7D3',
      dye: '#2B5FD9', cloth: '#2F6FD6', clothAlt: '#4B8BF4', ember: '#FF7A24'
    },
    crimson_royal: {
      stone: '#76747D', wood: '#8B5A32', woodDark: '#5D381E', iron: '#363A42',
      brass: '#E2B44F', ceramic: '#A85C3C', linen: '#F7ECD8',
      dye: '#C9324A', cloth: '#C93B4B', clothAlt: '#E26A5A', ember: '#FF8C24'
    },
    emerald_alchemy: {
      stone: '#6D7A78', wood: '#7D5C3C', woodDark: '#4F3924', iron: '#333C42',
      brass: '#D4A850', ceramic: '#96684C', linen: '#EAE6D8',
      dye: '#28A66E', cloth: '#3B8C5A', clothAlt: '#52B788', ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_workshop;
  const dyeHex = resolveHex(accentColor, pal.dye);
  const emberHex = pal.ember;

  const S = scaleVal;
  const rVat = vatDiameter * 0.5 * S;
  const rBelly = rVat * 1.04;
  const rRim = rVat * 0.98;
  const rInner = rRim - 0.056 * S;
  const rHearth = rVat * 0.92;
  const hearthH = 0.26 * S;
  const vatBotY = hearthH - 0.055 * S;
  const vatH = 0.56 * S;
  const vatTopY = vatBotY + vatH;
  const dyeY = vatTopY - 0.072 * S;
  const rLid = rRim + 0.016 * S;
  const lidThick = 0.044 * S;
  const lidHingeY = vatTopY + 0.008 * S;
  const lidHingeZ = -rRim;
  const postX = rBelly + 0.16 * S;
  const rackTopY = vatTopY + rRim * 2.18 + 0.16 * S;
  const rJarA = 0.082 * S;
  const rJarB = 0.064 * S;
  const rLog = 0.042 * S;
  const rFlue = 0.068 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.4);

  const L = strictLayout({
    S, rVat, rBelly, rRim, rInner, rHearth, hearthH, vatBotY, vatH, vatTopY,
    dyeY, rLid, lidThick, lidHingeY, lidHingeZ, postX, rackTopY,
    rJarA, rJarB, rLog, rFlue, smooth, hasDryingRack
  });

  const matStone = makeMat('mat_vat_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_vat_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_vat_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_vat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_vat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_vat_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.04
  });
  const matCloth = makeMat('mat_vat_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matClothAlt = makeMat('mat_vat_cloth_alt', 'cloth_accent', {
    color: pal.clothAlt, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLinen = makeMat('mat_vat_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matDye = makeMat('mat_vat_dye', 'emissive_core', {
    color: dyeHex, roughness: 0.12, metalness: 0.12,
    emissive: dyeHex, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: dyeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: dyeHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_vat_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_workshop;
    const dHex = rHex(applied.accentColor, p.dye);
    if (matByName.mat_vat_stone) matByName.mat_vat_stone.color.set(p.stone);
    if (matByName.mat_vat_wood) matByName.mat_vat_wood.color.set(p.wood);
    if (matByName.mat_vat_wood_dark) matByName.mat_vat_wood_dark.color.set(p.woodDark);
    if (matByName.mat_vat_iron) matByName.mat_vat_iron.color.set(p.iron);
    if (matByName.mat_vat_brass) matByName.mat_vat_brass.color.set(p.brass);
    if (matByName.mat_vat_ceramic) matByName.mat_vat_ceramic.color.set(p.ceramic);
    if (matByName.mat_vat_cloth) matByName.mat_vat_cloth.color.set(p.cloth);
    if (matByName.mat_vat_cloth_alt) matByName.mat_vat_cloth_alt.color.set(p.clothAlt);
    if (matByName.mat_vat_linen) matByName.mat_vat_linen.color.set(p.linen);
    if (matByName.mat_vat_dye) {
      matByName.mat_vat_dye.color.set(dHex);
      setDayEmissive(matByName.mat_vat_dye, dHex, 0.14);
      setNightEmissive(matByName.mat_vat_dye, dHex, 0.95);
    }
    if (matByName.mat_vat_ember) {
      matByName.mat_vat_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_vat_ember, p.ember, 0.45);
      setNightEmissive(matByName.mat_vat_ember, p.ember, 1.55);
    }
  });

  // 1. Stone Furnace Hearth Base
  const hearthGeo = makeLatheProfile([
    [0, 0],
    [L.rHearth * 1.07, 0],
    [L.rHearth * 1.07, 0.045 * S],
    [L.rHearth * 1.01, 0.062 * S],
    [L.rHearth * 0.99, L.hearthH - 0.032 * S],
    [L.rHearth * 1.03, L.hearthH - 0.014 * S],
    [L.rHearth * 0.97, L.hearthH],
    [0, L.hearthH]
  ], 20, null, 38);
  const hearthMesh = markNamedPart(makeMesh('hearth_base', hearthGeo, matStone));
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const blockGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeRoundedBox(0.15 * S, 0.105 * S, 0.075 * S, 0.014 * S, 1, 2.6)
  ));
  const stoneCount = 12;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2;
    const deg = ((ang * 180) / Math.PI + 360) % 360;
    if (deg < 28 || deg > 332) continue;
    const bx = Math.sin(ang) * (L.rHearth * 0.985);
    const bz = Math.cos(ang) * (L.rHearth * 0.985);
    const stone = makeMesh(`hearth_stone_${i + 1}`, blockGeo, matStone);
    stone.position.set(bx, L.hearthH * 0.48 + (i % 2 === 0 ? 0.018 : -0.014) * S, bz);
    stone.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
    animGroup.add(stone);
  }
  blockGeo.dispose();

  // Front Firebox Archway, Embers & Iron Grate
  const fireboxW = 0.28 * S;
  const fireboxH = 0.19 * S;
  const fireboxD = 0.13 * S;
  const fireboxGeo = makeRecessedPanel(fireboxW, fireboxH, fireboxD, 0.038 * S, 0.088 * S, 0.012 * S, { upAxis: '+z' });
  const fireboxMesh = markNamedPart(makeMesh('hearth_firebox', fireboxGeo, matStone));
  fireboxMesh.position.set(0, fireboxH * 0.5 + 0.018 * S, L.rHearth * 0.96);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const emberBedGeo = makeSmoothBlob(0.085 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.45, scaleZ: 0.72, seed: 11
  });
  const emberBed = markNamedPart(makeMesh('hearth_embers', emberBedGeo, matEmber, false));
  emberBed.position.set(0, 0.068 * S, L.rHearth * 0.96 + 0.008 * S);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  for (const [gi, gx] of [-0.055 * S, 0, 0.055 * S].entries()) {
    makeStrutBetween(
      `firebox_grate_${gi + 1}`,
      [gx, 0.048 * S, L.rHearth * 0.96 + 0.052 * S],
      [gx, fireboxH - 0.012 * S, L.rHearth * 0.96 + 0.052 * S],
      0.009 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Rear-Left Iron Chimney Flue (Back-3/4 silhouette detail, clear of lid hinge)
  const flueBaseX = -L.rHearth * 0.58;
  const flueBaseZ = -L.rHearth * 0.86;
  const flueGeo = makeTaperedTube([
    [flueBaseX * 0.78, L.hearthH * 0.62, flueBaseZ * 0.78],
    [flueBaseX, L.hearthH * 0.68, flueBaseZ - 0.05 * S],
    [flueBaseX - 0.03 * S, L.hearthH + 0.24 * S, flueBaseZ - 0.07 * S],
    [flueBaseX - 0.03 * S, L.hearthH + 0.48 * S, flueBaseZ - 0.07 * S]
  ], [L.rFlue * 1.05, L.rFlue * 0.96, L.rFlue * 0.88, L.rFlue * 0.84], 16, 10, { capEnds: true });
  const flueMesh = markNamedPart(makeMesh('hearth_chimney_flue', flueGeo, matIron));
  animGroup.add(flueMesh);
  flueGeo.dispose();

  const flueCapGeo = makeLatheProfile([
    [0, 0],
    [L.rFlue * 1.45, 0],
    [L.rFlue * 1.45, 0.014 * S],
    [L.rFlue * 0.35, 0.068 * S],
    [0, 0.075 * S]
  ], 12);
  const flueCap = makeMesh('hearth_chimney_cap', flueCapGeo, matBrass);
  flueCap.position.set(flueBaseX - 0.03 * S, L.hearthH + 0.51 * S, flueBaseZ - 0.07 * S);
  animGroup.add(flueCap);
  flueCapGeo.dispose();
  for (const [ci, ca] of [0, 2.094, 4.189].entries()) {
    const cx = flueBaseX - 0.03 * S + Math.cos(ca) * L.rFlue * 0.68;
    const cz = flueBaseZ - 0.07 * S + Math.sin(ca) * L.rFlue * 0.68;
    makeStrutBetween(`flue_cap_strut_${ci + 1}`, [cx, L.hearthH + 0.46 * S, cz], [cx, L.hearthH + 0.525 * S, cz], 0.007 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
  }

  // 2. Sculpted Hollow Cast-Iron Dyer Cauldron
  const vatGeo = makeLatheProfile([
    [0, L.vatBotY],
    [L.rVat * 0.58, L.vatBotY],
    [L.rVat * 0.88, L.vatBotY + 0.08 * S],
    [L.rBelly, L.vatBotY + 0.24 * S],
    [L.rBelly * 0.99, L.vatBotY + 0.37 * S],
    [L.rVat * 0.91, L.vatTopY - 0.075 * S],
    [L.rRim + 0.024 * S, L.vatTopY - 0.032 * S],
    [L.rRim + 0.028 * S, L.vatTopY - 0.010 * S],
    [L.rRim, L.vatTopY],
    [L.rInner, L.vatTopY],
    [L.rInner - 0.006 * S, L.vatTopY - 0.026 * S],
    [L.rInner - 0.012 * S, L.dyeY - 0.085 * S],
    [0, L.dyeY - 0.095 * S]
  ], 24, null, 34);
  const vatMesh = markNamedPart(makeMesh('vat_body', vatGeo, matIron));
  animGroup.add(vatMesh);
  vatGeo.dispose();

  // Brass Rim Collar & Lower Iron Reinforcement Band + Chunky Rivets
  const collarGeo = new THREE.TorusGeometry(L.rRim + 0.012 * S, 0.021 * S, 10, 24);
  const collarMesh = markNamedPart(makeMesh('vat_brass_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.vatTopY - 0.024 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bellyBandGeo = new THREE.TorusGeometry(L.rBelly + 0.004 * S, 0.018 * S, 8, 24);
  const bellyBand = markNamedPart(makeMesh('vat_belly_band', bellyBandGeo, matBrass));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, L.vatBotY + 0.29 * S, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let ri = 0; ri < 8; ri++) {
    const ra = (ri / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`vat_rivet_${ri + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ra) * (L.rBelly + 0.018 * S), L.vatBotY + 0.29 * S, Math.cos(ra) * (L.rBelly + 0.018 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Side Forged Lift Handles
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.072 * S, 0.012 * S, 1, 2.5));
  const ringHandleGeo = new THREE.TorusGeometry(0.064 * S, 0.014 * S, 8, 16);
  for (const [si, sx] of [-1, 1].entries()) {
    const lug = makeMesh(`vat_handle_lug_${si === 0 ? 'r' : 'l'}`, lugGeo, matBrass);
    lug.position.set(sx * (L.rBelly + 0.008 * S), L.vatTopY - 0.14 * S, 0);
    animGroup.add(lug);

    const ring = makeMesh(`vat_handle_ring_${si === 0 ? 'r' : 'l'}`, ringHandleGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = 0.22;
    ring.position.set(sx * (L.rBelly + 0.042 * S), L.vatTopY - 0.18 * S, 0);
    animGroup.add(ring);
  }
  lugGeo.dispose();
  ringHandleGeo.dispose();

  // Front Brass Guild Crest Plate + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.125 * S, 0.032 * S, 0.012 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('vat_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.vatBotY + 0.29 * S, L.rBelly + 0.010 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matGuildDecal = makeCanvasDecal('mat_vat_guild_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7ECD8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DYER GUILD', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 04 VAT', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('vat_guild_decal', plaqueMesh, matGuildDecal, [0.20 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Simmering Dye Liquid Surface & Glossy Bubbles
  const dyeGeo = makeLatheProfile([
    [0, L.dyeY - 0.035 * S],
    [L.rInner - 0.004 * S, L.dyeY - 0.035 * S],
    [L.rInner - 0.004 * S, L.dyeY],
    [L.rInner * 0.65, L.dyeY + 0.012 * S],
    [L.rInner * 0.28, L.dyeY + 0.006 * S],
    [0, L.dyeY + 0.014 * S]
  ], 22);
  const dyeMesh = markNamedPart(makeMesh('vat_dye_liquid', dyeGeo, matDye, false));
  animGroup.add(dyeMesh);
  dyeGeo.dispose();

  const rippleGeo = new THREE.TorusGeometry(L.rInner * 0.52, 0.007 * S, 6, 20);
  const rippleMesh = makeMesh('vat_dye_ripple', rippleGeo, matClothAlt, false);
  rippleMesh.rotation.x = Math.PI / 2;
  rippleMesh.position.set(-0.02 * S, L.dyeY + 0.011 * S, 0.02 * S);
  animGroup.add(rippleMesh);
  rippleGeo.dispose();

  const bubbleCoords = [
    [-0.14, 0.09, 0.036], [0.11, -0.08, 0.042], [-0.04, -0.15, 0.028],
    [0.16, 0.11, 0.026], [-0.18, -0.05, 0.024], [0.02, 0.14, 0.031]
  ];
  for (const [bi, [bx, bz, br]] of bubbleCoords.entries()) {
    const bGeo = makeSmoothBlob(br * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleY: 0.72, seed: 20 + bi });
    const bubble = makeMesh(`vat_dye_bubble_${bi + 1}`, bGeo, matDye, false);
    bubble.position.set(bx * S * (L.rInner / 0.41), L.dyeY + br * 0.35 * S, bz * S * (L.rInner / 0.41));
    animGroup.add(bubble);
    bGeo.dispose();
  }

  // 4. Hinged Wooden Vat Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rLid, 0],
    [L.rLid, L.lidThick * 0.58],
    [L.rLid * 0.94, L.lidThick],
    [L.rLid * 0.52, L.lidThick + 0.022 * S],
    [0, L.lidThick + 0.028 * S]
  ], 22, null, 36);
  const lidMesh = markNamedPart(makeMesh('vat_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, L.rLid * 1.72, 0.006 * S, 1, 2.6));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.075 * S, 10);
  for (const [si, sx] of [-L.rLid * 0.38, L.rLid * 0.38].entries()) {
    const strap = makeMesh(`vat_lid_strap_${si + 1}`, strapGeo, matIron);
    strap.position.set(sx, L.lidThick + 0.018 * S, L.rRim);
    lidOffset.add(strap);

    const knuckle = makeMesh(`vat_lid_hinge_${si + 1}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx, 0, 0);
    animGroup.add(knuckle);
  }
  strapGeo.dispose();
  hingeKnuckleGeo.dispose();

  const lidHandleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.075 * S, 0.008 * S, 1, 2.4));
  const lidHandleBase = makeMesh('vat_lid_handle_plate', lidHandleBaseGeo, matBrass);
  lidHandleBase.position.set(0, L.lidThick + 0.024 * S, L.rRim + L.rLid * 0.45);
  lidOffset.add(lidHandleBase);
  lidHandleBaseGeo.dispose();

  const lidRingGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 16);
  const lidRing = makeMesh('vat_lid_handle_ring', lidRingGeo, matBrass);
  lidRing.rotation.x = 0.62;
  lidRing.position.set(0, L.lidThick + 0.062 * S, L.rRim + L.rLid * 0.48);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  // 5. Wooden Stirring Paddle (Inside Vat when Open, Side-Mounted when Closed)
  const paddleGroup = markNamedPart(K.makeGroup('vat_stir_paddle'));
  const handleGeo = makeTaperedTube([[0, 0, 0], [0, 0.72 * S, 0]], [0.020 * S, 0.017 * S], 8, 8, { capEnds: true });
  const handleMesh = makeMesh('paddle_shaft', handleGeo, matWood);
  paddleGroup.add(handleMesh);
  handleGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.024 * S, 0.009 * S, 1, 2.4));
  const bladeMesh = makeMesh('paddle_blade', bladeGeo, matCloth);
  bladeMesh.position.set(0, 0.11 * S, 0);
  paddleGroup.add(bladeMesh);
  bladeGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
  const pommelMesh = makeMesh('paddle_pommel', pommelGeo, matBrass);
  pommelMesh.position.set(0, 0.73 * S, 0);
  paddleGroup.add(pommelMesh);
  pommelGeo.dispose();

  if (openAmount >= 0.35) {
    paddleGroup.position.set(L.rInner * 0.22, L.dyeY - 0.04 * S, L.rInner * 0.12);
    paddleGroup.rotation.set(0.18, 0.25, -0.34);
  } else {
    paddleGroup.position.set(L.rBelly + 0.11 * S, 0.03 * S, -0.08 * S);
    paddleGroup.rotation.set(0.08, 0.0, 0.18);
  }
  animGroup.add(paddleGroup);

  // 6. Optional Overhead Timber Drying Rack & Asymmetric Dyed Fabric Drapes
  if (hasDryingRack) {
    const postW = 0.092 * S;
    const postH = L.rackTopY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, postH, postW, 0.014 * S, 2, L.smooth, 0.88));
    const footGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.17 * S, 0.085 * S, 0.17 * S, 0.014 * S, 1, 2.6)));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.11 * S, 0.12 * S, 0.012 * S, 1, 2.6));

    for (const [pi, sx] of [-1, 1].entries()) {
      const sideTag = pi === 0 ? 'r' : 'l';
      const foot = makeMesh(`rack_foot_${sideTag}`, footGeo, matStone);
      foot.position.set(sx * L.postX, 0.0425 * S, -0.02 * S);
      animGroup.add(foot);

      const post = markNamedPart(makeMesh(`rack_post_${sideTag}`, postGeo, matWood));
      post.position.set(sx * L.postX, postH * 0.5, -0.02 * S);
      animGroup.add(post);

      const bracket = makeMesh(`rack_bracket_${sideTag}`, bracketGeo, matIron);
      bracket.position.set(sx * L.postX, L.rackTopY - 0.02 * S, -0.02 * S);
      animGroup.add(bracket);

      makeStrutBetween(
        `rack_brace_${sideTag}`,
        [sx * L.postX, L.rackTopY - 0.28 * S, -0.02 * S],
        [sx * (L.postX - 0.24 * S), L.rackTopY, -0.02 * S],
        0.028 * S, matWoodDark, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
    postGeo.dispose();
    footGeo.dispose();
    bracketGeo.dispose();

    const beamSpan = L.postX * 2 + 0.56 * S;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamSpan, 0.088 * S, 0.092 * S, 0.014 * S, 2, L.smooth));
    const beamMesh = markNamedPart(makeMesh('rack_crossbar', beamGeo, matWood));
    beamMesh.position.set(0, L.rackTopY + 0.015 * S, -0.02 * S);
    animGroup.add(beamMesh);
    beamGeo.dispose();

    // Left Cantilever: Long Draped Dyed Fabric Sheet (Outside lid sweep!)
    const drapeX = -(L.postX + 0.165 * S);
    const drapeFrontGeo = makeSubdividedSheet(0.24 * S, 0.62 * S, 0.018 * S, {
      segX: 8, segY: 10, topWidthRatio: 0.96, bottomWidthRatio: 1.06,
      curveZ: 0.035 * S, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
    });
    const drapeFront = markNamedPart(makeMesh('rack_draped_cloth_front', drapeFrontGeo, matCloth));
    drapeFront.position.set(drapeX, L.rackTopY + 0.055 * S, 0.032 * S);
    animGroup.add(drapeFront);
    drapeFrontGeo.dispose();

    const drapeBackGeo = makeSubdividedSheet(0.22 * S, 0.46 * S, 0.018 * S, {
      segX: 8, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.04,
      curveZ: -0.032 * S, pleatAmp: 0.015 * S, pleatCount: 3, centered: false
    });
    const drapeBack = makeMesh('rack_draped_cloth_back', drapeBackGeo, matClothAlt);
    drapeBack.position.set(drapeX, L.rackTopY + 0.055 * S, -0.072 * S);
    animGroup.add(drapeBack);
    drapeBackGeo.dispose();

    const drapeRollGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.25 * S, 12);
    const drapeRoll = makeMesh('rack_draped_cloth_top', drapeRollGeo, matCloth);
    drapeRoll.rotation.z = Math.PI / 2;
    drapeRoll.position.set(drapeX, L.rackTopY + 0.018 * S, -0.02 * S);
    animGroup.add(drapeRoll);
    drapeRollGeo.dispose();

    // Right Cantilever: Hanging Linen Yarn Skein + Brass Pulley Hook (Asymmetry)
    const rightHangX = L.postX + 0.165 * S;
    const hookRingGeo = new THREE.TorusGeometry(0.038 * S, 0.010 * S, 8, 14);
    const hookRing = makeMesh('rack_right_hook', hookRingGeo, matBrass);
    hookRing.position.set(rightHangX, L.rackTopY - 0.058 * S, -0.02 * S);
    animGroup.add(hookRing);
    hookRingGeo.dispose();

    const skeinGeo = makeTaperedTube([
      [rightHangX - 0.025 * S, L.rackTopY - 0.08 * S, -0.02 * S],
      [rightHangX - 0.048 * S, L.rackTopY - 0.26 * S, -0.005 * S],
      [rightHangX, L.rackTopY - 0.42 * S, -0.02 * S],
      [rightHangX + 0.048 * S, L.rackTopY - 0.26 * S, -0.035 * S],
      [rightHangX + 0.025 * S, L.rackTopY - 0.08 * S, -0.02 * S]
    ], 0.028 * S, 18, 8, { closed: true });
    const skeinMesh = markNamedPart(makeMesh('rack_hanging_skein', skeinGeo, matLinen));
    animGroup.add(skeinMesh);
    skeinGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 6, 12);
    const tieMesh = makeMesh('rack_skein_tie', tieGeo, matCloth);
    tieMesh.rotation.x = Math.PI / 2;
    tieMesh.position.set(rightHangX, L.rackTopY - 0.25 * S, -0.02 * S);
    animGroup.add(tieMesh);
    tieGeo.dispose();
  }

  // 7. Grounded Side Clusters (Sum-of-Radii Spaced: Pigment Jars + Firewood Pyramid)
  const jarAx = -(L.rHearth + L.rJarA + 0.065 * S);
  const jarAz = 0.25 * S;
  const jarBx = jarAx + (L.rJarA + L.rJarB + 0.028 * S) * 0.72;
  const jarBz = jarAz + (L.rJarA + L.rJarB + 0.028 * S) * 0.70;

  const makeJarGeo = (rJ, hJ) => makeLatheProfile([
    [0, 0], [rJ * 0.78, 0], [rJ, hJ * 0.44], [rJ * 0.84, hJ * 0.78],
    [rJ * 0.62, hJ * 0.88], [rJ * 0.72, hJ], [rJ * 0.54, hJ], [rJ * 0.52, hJ * 0.82], [0, hJ * 0.80]
  ], 14);
  const jarAGeo = makeJarGeo(L.rJarA, 0.21 * S);
  const jarAMesh = markNamedPart(makeMesh('pigment_jar_large', jarAGeo, matCeramic));
  jarAMesh.position.set(jarAx, 0, jarAz);
  animGroup.add(jarAMesh);
  jarAGeo.dispose();

  const powderAGeo = makeSmoothBlob(L.rJarA * 0.54, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, scaleY: 0.6, seed: 31 });
  const powderA = makeMesh('pigment_powder_large', powderAGeo, matCloth);
  powderA.position.set(jarAx, 0.195 * S, jarAz);
  animGroup.add(powderA);
  powderAGeo.dispose();

  const jarBGeo = makeJarGeo(L.rJarB, 0.16 * S);
  const jarBMesh = makeMesh('pigment_jar_small', jarBGeo, matCeramic);
  jarBMesh.position.set(jarBx, 0, jarBz);
  animGroup.add(jarBMesh);
  jarBGeo.dispose();

  const powderBGeo = makeSmoothBlob(L.rJarB * 0.52, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, scaleY: 0.6, seed: 37 });
  const powderB = makeMesh('pigment_powder_small', powderBGeo, matClothAlt);
  powderB.position.set(jarBx, 0.148 * S, jarBz);
  animGroup.add(powderB);
  powderBGeo.dispose();

  // Right-Front Firewood Pyramid (Analytical Non-Overlapping Packing)
  const logX = L.rHearth + 0.17 * S;
  const logZ = 0.24 * S;
  const logLen = 0.30 * S;
  const logGeo = makeLatheProfile([
    [0, -logLen * 0.5], [L.rLog, -logLen * 0.5], [L.rLog * 1.03, 0], [L.rLog, logLen * 0.5], [0, logLen * 0.5]
  ], 10);
  const logOffsets = [
    [-L.rLog * 1.04, L.rLog],
    [L.rLog * 1.04, L.rLog],
    [0, L.rLog + L.rLog * Math.sqrt(3) + 0.002 * S]
  ];
  for (const [li, [ox, oy]] of logOffsets.entries()) {
    const logMesh = makeMesh(`hearth_firewood_${li + 1}`, logGeo, li === 2 ? matWood : matWoodDark);
    logMesh.rotation.set(Math.PI / 2, 0.32, 0);
    logMesh.position.set(logX + ox * Math.cos(0.32), oy, logZ - ox * Math.sin(0.32));
    animGroup.add(logMesh);
  }
  logGeo.dispose();

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.dyeY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.03 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rHearth + 0.17 * S, L.rLog * 3.1, 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_vat_hearth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.vatTopY * 0.5, 0],
    halfExtents: [L.rBelly + 0.05 * S, L.vatTopY * 0.5, L.rBelly + 0.05 * S],
    layer: 'prop'
  });
  if (hasDryingRack) {
    addCollider({
      name: 'col_drying_rack',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.rackTopY * 0.5, -0.02 * S],
      halfExtents: [L.postX + 0.26 * S, L.rackTopY * 0.52, 0.14 * S],
      layer: 'prop'
    });
  }
  addAutoCollider(lidOffset, {
    name: 'col_vat_lid',
    type: 'box',
    parentNode: lidOffset,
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