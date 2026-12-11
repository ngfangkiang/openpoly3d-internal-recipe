// Asset: poker_chip_rack | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop luxury poker chip rack with sculpted U-channel lanes, striped casino chips,
// brass hardware, denomination decals, integrated dealer button dock, and VIP night accent.

export const meta = {
  id: 'poker_chip_rack',
  name: 'Poker Chip Rack',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['boardgame', 'poker', 'casino', 'chip', 'rack', 'tray', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the poker chip rack on a game table'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_casino',
      options: ['mahogany_casino', 'acrylic_vegas', 'ebony_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rowCount: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    chipFillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.45,
      max: 1.0,
      step: 0.05
    },
    hasDealerButtonAndHandles: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Casino Rack',
      values: {
        colorway: 'mahogany_casino',
        accentColor: '',
        rowCount: 5,
        chipFillRatio: 0.85,
        hasDealerButtonAndHandles: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Travel Tray',
      values: {
        colorway: 'acrylic_vegas',
        accentColor: '',
        rowCount: 3,
        chipFillRatio: 0.50,
        hasDealerButtonAndHandles: false,
        nightMode: false,
        scale: 0.82
      }
    },
    grand_max: {
      label: 'High-Roller Full Rack',
      values: {
        colorway: 'ebony_vip',
        accentColor: '',
        rowCount: 5,
        chipFillRatio: 1.0,
        hasDealerButtonAndHandles: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'VIP Neon Lounge Rack',
      values: {
        colorway: 'ebony_vip',
        accentColor: '#00E5FF',
        rowCount: 4,
        chipFillRatio: 0.80,
        hasDealerButtonAndHandles: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimalist Open Rack',
      values: {
        colorway: 'acrylic_vegas',
        accentColor: '#FF9E2C',
        rowCount: 4,
        chipFillRatio: 0.65,
        hasDealerButtonAndHandles: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'casino_dealer_button',
    'velvet_poker_card_deck',
    'wooden_dice_cup',
    'felt_card_shoe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_casino', 'acrylic_vegas', 'ebony_vip'], 'mahogany_casino');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rowCount = clampInt(options.rowCount, 3, 5, 5);
  const chipFillRatio = clamp(options.chipFillRatio, 0.45, 1.0, 0.85);
  const hasDealerButtonAndHandles = options.hasDealerButtonAndHandles !== undefined ? Boolean(options.hasDealerButtonAndHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    rowCount,
    chipFillRatio,
    hasDealerButtonAndHandles,
    nightMode,
    scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    mahogany_casino: {
      rack: '#6E3B23',
      felt: '#1F6B43',
      metal: '#D4A24C',
      neon: '#FF9E2C',
      rackRough: 0.66,
      rackMetal: 0.04,
      plaqueBg: '#2C1B12'
    },
    acrylic_vegas: {
      rack: '#C8DCEB',
      felt: '#235A8C',
      metal: '#B8C4D0',
      neon: '#00E5FF',
      rackRough: 0.22,
      rackMetal: 0.12,
      plaqueBg: '#1C2A3A'
    },
    ebony_vip: {
      rack: '#2E323A',
      felt: '#7A2232',
      metal: '#E2B44F',
      neon: '#FF3B6B',
      rackRough: 0.54,
      rackMetal: 0.08,
      plaqueBg: '#1B1E24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_casino;
  const neonHex = resolveHex(accentColor, pal.neon);

  const CHIP_DENOMS = [
    { label: '5', color: '#C93B4B', spot: '#FFF6E5' },
    { label: '25', color: '#2E7D4F', spot: '#FFF6E5' },
    { label: '100', color: '#333942', spot: '#E6B84C' },
    { label: '500', color: '#6F42C1', spot: '#FFF6E5' },
    { label: '1K', color: '#D98A2B', spot: '#2C241E' }
  ];

  const S = scaleVal;
  const rChip = 0.038 * S;
  const chipThick = 0.0135 * S;
  const chipGap = 0.0018 * S;
  const chipPitch = chipThick + chipGap;
  const maxChipsPerRow = 12;
  const chipsPerRow = Math.max(4, Math.min(maxChipsPerRow, Math.round(maxChipsPerRow * chipFillRatio)));

  const laneW = rChip * 2.0 + 0.010 * S;
  const divThick = 0.011 * S;
  const borderW = 0.022 * S;
  const innerW = rowCount * laneW + (rowCount - 1) * divThick;
  const trayW = innerW + borderW * 2.0;

  const innerD = maxChipsPerRow * chipPitch + 0.024 * S;
  const trayD = innerD + borderW * 2.0;
  const footH = 0.018 * S;
  const trayH = 0.078 * S;
  const recessDepth = 0.056 * S;
  const cavityFloorY = footH + (trayH - recessDepth);
  const feltH = 0.005 * S;
  const feltTopY = cavityFloorY + feltH;
  const trayTopY = footH + trayH;
  const chipCenterY = feltTopY + rChip + 0.003 * S;
  const rDealer = 0.032 * S;

  const L = strictLayout({
    S,
    rowCount,
    chipsPerRow,
    rChip,
    chipThick,
    chipPitch,
    laneW,
    divThick,
    borderW,
    innerW,
    trayW,
    innerD,
    trayD,
    footH,
    trayH,
    recessDepth,
    cavityFloorY,
    feltH,
    feltTopY,
    trayTopY,
    chipCenterY,
    rDealer
  });

  const matRack = makeMat('mat_rack_body', 'wood_natural', {
    color: pal.rack,
    roughness: pal.rackRough,
    metalness: pal.rackMetal
  });
  const matFelt = makeMat('mat_rack_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: '#2A2E35',
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matDealer = makeMat('mat_dealer_ivory', 'primary_surface', {
    color: '#FFF6E5',
    roughness: 0.22,
    metalness: 0.05
  });
  const matNeon = makeMat('mat_rack_neon', 'emissive_core', {
    color: neonHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: neonHex,
    emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: neonHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: neonHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const chipMats = CHIP_DENOMS.map((d, idx) => ({
    body: makeMat(`mat_chip_body_${idx + 1}`, 'primary_surface', {
      color: d.color,
      roughness: 0.42,
      metalness: 0.04
    }),
    spot: makeMat(`mat_chip_spot_${idx + 1}`, 'secondary_trim', {
      color: d.spot,
      roughness: 0.46,
      metalness: 0.02
    })
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_casino;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_rack_body) {
      matByName.mat_rack_body.color.set(p.rack);
      setBasePbr(matByName.mat_rack_body, { roughness: p.rackRough, metalness: p.rackMetal });
    }
    if (matByName.mat_rack_felt) matByName.mat_rack_felt.color.set(p.felt);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_neon) {
      matByName.mat_rack_neon.color.set(nHex);
      setDayEmissive(matByName.mat_rack_neon, nHex, 0.14);
      setNightEmissive(matByName.mat_rack_neon, nHex, 1.40);
    }
  });

  // Primary tray housing (true hollow cavity)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.borderW, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_tray_base', trayGeo, matRack));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Felt baize floor liner inset inside cavity
  const feltGeo = makeRoundedBox(L.innerW - 0.006 * S, L.feltH, L.innerD - 0.006 * S, 0.002 * S, 1, 2.2);
  const feltMesh = markNamedPart(makeMesh('rack_felt_liner', feltGeo, matFelt));
  feltMesh.position.set(0, L.cavityFloorY + L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // 4 rubberized feet with brass collars
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, L.footH * 0.55],
    [0.019 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.trayW * 0.5 - 0.036 * S),
        0,
        sz * (L.trayD * 0.5 - 0.036 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front & rear top accent strips (localized VIP night emissive <= 10%)
  const neonBarGeo = makeRoundedBox(L.trayW * 0.58, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const frontNeon = markNamedPart(makeMesh('rack_front_accent_strip', neonBarGeo, matNeon, false));
  frontNeon.position.set(0, L.trayTopY - 0.014 * S, L.trayD * 0.5 + 0.002 * S);
  animGroup.add(frontNeon);

  const rearNeon = makeMesh('rack_rear_accent_strip', neonBarGeo, matNeon, false);
  rearNeon.position.set(0, L.trayTopY - 0.014 * S, -L.trayD * 0.5 - 0.002 * S);
  animGroup.add(rearNeon);
  neonBarGeo.dispose();

  // Front brass nameplate decal & rear serial badge decal
  const matFrontPlaque = makeCanvasDecal('mat_rack_front_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL CASINO', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('rack_front_plaque', trayMesh, matFrontPlaque, [Math.min(0.18 * S, L.trayW * 0.46), 0.034 * S], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matRearBadge = makeCanvasDecal('mat_rack_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERIES V • VIP', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.32 });
  mountSurfaceDecal('rack_rear_badge', trayMesh, matRearBadge, [Math.min(0.14 * S, L.trayW * 0.38), 0.028 * S], {
    face: '-z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Lane dividers & U-channel chip cradle rails
  const divH = L.recessDepth - 0.008 * S;
  const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.divThick, divH, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4));
  for (let dIdx = 0; dIdx < L.rowCount - 1; dIdx++) {
    const divX = -L.innerW * 0.5 + (dIdx + 1) * L.laneW + (dIdx + 0.5) * L.divThick;
    const divMesh = makeMesh(`rack_lane_divider_${dIdx + 1}`, divGeo, matRack);
    divMesh.position.set(divX, L.cavityFloorY + divH * 0.5 + 0.002 * S, 0);
    animGroup.add(divMesh);
  }
  divGeo.dispose();

  const railGeo = makeRoundedBox(0.009 * S, 0.011 * S, L.innerD - 0.012 * S, 0.003 * S, 1, 2.2);
  const chipGeo = makeLatheProfile([
    [0, -L.chipThick * 0.5],
    [L.rChip * 0.90, -L.chipThick * 0.5],
    [L.rChip, -L.chipThick * 0.32],
    [L.rChip, L.chipThick * 0.32],
    [L.rChip * 0.90, L.chipThick * 0.5],
    [0, L.chipThick * 0.5]
  ], 14);
  const spotBarGeo = makeRoundedBox(L.rChip * 2.025, L.rChip * 0.24, L.chipThick * 0.80, 0.0015 * S, 1, 2.0);

  // Build each poker chip lane + denomination inlays
  for (let rIdx = 0; rIdx < L.rowCount; rIdx++) {
    const laneCenterX = -L.innerW * 0.5 + (rIdx + 0.5) * L.laneW + rIdx * L.divThick;
    const denom = CHIP_DENOMS[rIdx % CHIP_DENOMS.length];
    const mats = chipMats[rIdx % chipMats.length];

    // Twin cradle rails supporting the curved lower edge of each chip
    for (const sideSgn of [-1, 1]) {
      const rail = makeMesh(`rack_cradle_rail_${rIdx + 1}_${sideSgn > 0 ? 'l' : 'r'}`, railGeo, matMetal);
      rail.position.set(laneCenterX + sideSgn * (L.rChip * 0.54), L.feltTopY + 0.005 * S, 0);
      animGroup.add(rail);
    }

    const denomDecalMat = makeCanvasDecal(`mat_chip_denom_${rIdx + 1}`, (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = denom.spot;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = denom.color;
      ctx2d.lineWidth = 10;
      ctx2d.setLineDash([12, 8]);
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.fillStyle = denom.color;
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(denom.label, cx, cy + 2, w * 0.62);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.04 });

    // Start chip stack near the front wall and fill toward the rear
    const stackSpan = (L.chipsPerRow - 1) * L.chipPitch;
    const startZ = L.innerD * 0.5 - 0.016 * S - L.chipThick * 0.5;
    let frontChipMesh = null;
    let rearChipMesh = null;

    for (let cIdx = 0; cIdx < L.chipsPerRow; cIdx++) {
      const cz = startZ - cIdx * L.chipPitch;
      const isHeroEnd = cIdx === 0 || cIdx === L.chipsPerRow - 1;
      const chip = makeMesh(`poker_chip_r${rIdx + 1}_c${cIdx + 1}`, chipGeo, mats.body);
      chip.position.set(laneCenterX, L.chipCenterY, cz);
      chip.rotation.x = Math.PI * 0.5;
      if (!isHeroEnd) {
        chip.rotation.y = (rand() - 0.5) * 0.04;
      }
      animGroup.add(chip);

      if (cIdx === 0) frontChipMesh = markNamedPart(chip);
      if (cIdx === L.chipsPerRow - 1) rearChipMesh = chip;

      // Contrasting casino edge-spot bar (visible from top_down & 3/4 views)
      const spot = makeMesh(`poker_chip_spot_r${rIdx + 1}_c${cIdx + 1}`, spotBarGeo, mats.spot, false);
      spot.position.set(laneCenterX, L.chipCenterY, cz);
      spot.rotation.z = isHeroEnd ? 0.0 : (cIdx * 0.52 + (rand() - 0.5) * 0.35);
      animGroup.add(spot);
    }

    // Denomination circular decals on front-most (+Z) and rear-most (-Z) chips of each lane
    const decalDiam = L.rChip * 1.48;
    if (frontChipMesh) {
      mountSurfaceDecal(`chip_front_inlay_${rIdx + 1}`, frontChipMesh, denomDecalMat, [decalDiam, decalDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0028 * S,
        parent: animGroup
      });
    }
    if (rearChipMesh && stackSpan > 0) {
      mountSurfaceDecal(`chip_rear_inlay_${rIdx + 1}`, rearChipMesh, denomDecalMat, [decalDiam, decalDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0028 * S,
        parent: animGroup
      });
    }
  }
  railGeo.dispose();
  chipGeo.dispose();
  spotBarGeo.dispose();

  // Structural knob: Brass carry handles, corner L-guards, and integrated Dealer Button side dock
  if (hasDealerButtonAndHandles) {
    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.trayH + 0.004 * S, 0.028 * S, 0.005 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const guard = makeMesh(`rack_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matMetal);
        guard.position.set(
          sx * (L.trayW * 0.5 - 0.008 * S),
          L.footH + L.trayH * 0.5,
          sz * (L.trayD * 0.5 - 0.008 * S)
        );
        animGroup.add(guard);

        const rivet = makeMesh(`rack_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
        rivet.position.set(
          sx * (L.trayW * 0.5 - 0.007 * S),
          L.footH + L.trayH * 0.72,
          sz * (L.trayD * 0.5 + 0.006 * S)
        );
        animGroup.add(rivet);
      }
    }
    cornerGuardGeo.dispose();
    rivetGeo.dispose();

    // Sculpted brass side carry handles (-X and +X, positioned slightly aft of center so front-right dealer dock clears)
    const handleEscGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.022 * S, 0.003 * S, 1, 2.5));
    const handleCenterZ = -0.022 * S;
    const handleHalfSpan = 0.046 * S;
    const handleY = L.footH + L.trayH * 0.60;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wallX = sx * (L.trayW * 0.5);
      for (const sz of [-1, 1]) {
        const esc = makeMesh(`rack_handle_mount_${sideTag}_${sz > 0 ? 'f' : 'b'}`, handleEscGeo, matMetal);
        esc.position.set(wallX + sx * 0.002 * S, handleY, handleCenterZ + sz * handleHalfSpan);
        animGroup.add(esc);
      }
      const handlePts = [
        [wallX - sx * 0.006 * S, handleY, handleCenterZ - handleHalfSpan],
        [wallX + sx * 0.024 * S, handleY + 0.004 * S, handleCenterZ - handleHalfSpan * 0.85],
        [wallX + sx * 0.028 * S, handleY + 0.006 * S, handleCenterZ],
        [wallX + sx * 0.024 * S, handleY + 0.004 * S, handleCenterZ + handleHalfSpan * 0.85],
        [wallX - sx * 0.006 * S, handleY, handleCenterZ + handleHalfSpan]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 14, 8, { profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`rack_carry_handle_${sideTag}`, handleGeo, matMetal)));
      handleGeo.dispose();
    }
    handleEscGeo.dispose();

    // Integrated front-right brass Dealer Button dock + sculpted Dealer Puck
    const dockX = L.trayW * 0.5 + L.rDealer + 0.006 * S;
    const dockZ = L.trayD * 0.5 - L.rDealer - 0.008 * S;
    const dockBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, L.rDealer * 1.35, 0.004 * S, 1, 2.5));
    const dockBridge = makeMesh('dealer_dock_bridge', dockBridgeGeo, matMetal);
    dockBridge.position.set(L.trayW * 0.5 + 0.006 * S, L.footH + 0.016 * S, dockZ);
    animGroup.add(dockBridge);
    dockBridgeGeo.dispose();

    const dockCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rDealer + 0.006 * S, 0],
      [L.rDealer + 0.008 * S, 0.018 * S],
      [L.rDealer + 0.002 * S, 0.018 * S],
      [L.rDealer + 0.002 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 16));
    const dockCup = makeMesh('dealer_dock_coaster', dockCupGeo, matMetal);
    dockCup.position.set(dockX, L.footH + 0.007 * S, dockZ);
    animGroup.add(dockCup);
    dockCupGeo.dispose();

    const dealerGeo = makeLatheProfile([
      [0, 0],
      [L.rDealer * 0.92, 0],
      [L.rDealer, 0.003 * S],
      [L.rDealer, 0.015 * S],
      [L.rDealer * 0.90, 0.018 * S],
      [0, 0.018 * S]
    ], 16);
    const dealerPuck = markNamedPart(makeMesh('dealer_button_puck', dealerGeo, matDealer));
    dealerPuck.position.set(dockX, L.footH + 0.014 * S, dockZ);
    animGroup.add(dealerPuck);
    dealerGeo.dispose();

    const matDealerDecal = makeCanvasDecal('mat_dealer_button_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A2E35';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2A2E35';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DEALER', cx, cy + 1, w * 0.72);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.05 });

    mountSurfaceDecal('dealer_button_label', dealerPuck, matDealerDecal, [L.rDealer * 1.72, L.rDealer * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_poker_chip_rack',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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