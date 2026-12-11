// Asset: card_mantis_carving | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted high-relief wooden praying mantis tabletop card carving with optional display stand & brass clasps.
// Faces +Z, bottom-center pivot (auto-bottom), handheld_showcase rig with core_pivot & pickup_center socket.

export const meta = {
    id: 'card_mantis_carving',
    name: 'Card Mantis Carving',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_card', 'carved_totem'],
    sceneTags: ['card', 'mantis', 'carving', 'boardgame', 'totem', 'woodcraft', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'aged_walnut', options: ['aged_walnut', 'imperial_jade', 'gilded_cedar', 'obsidian_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reliefDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasCornerClasps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Mantis Carving',
            values: { woodFinish: 'aged_walnut', accentColor: '', reliefDepth: 1.0, hasStand: true, hasCornerClasps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Cedar Card',
            values: { woodFinish: 'gilded_cedar', accentColor: '', reliefDepth: 0.75, hasStand: false, hasCornerClasps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jade Relic Card',
            values: { woodFinish: 'imperial_jade', accentColor: '', reliefDepth: 1.30, hasStand: true, hasCornerClasps: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Obsidian Night Sigil',
            values: { woodFinish: 'obsidian_ebony', accentColor: '#00E5FF', reliefDepth: 1.15, hasStand: true, hasCornerClasps: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Jade Plaque',
            values: { woodFinish: 'imperial_jade', accentColor: '#FF9E2C', reliefDepth: 1.10, hasStand: false, hasCornerClasps: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carved_wooden_dice_set', 'totem_beetle_token', 'tabletop_card_deck_box', 'gilded_dealer_bell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['aged_walnut', 'imperial_jade', 'gilded_cedar', 'obsidian_ebony'], 'aged_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reliefDepth = clamp(options.reliefDepth, 0.7, 1.35, 1.0);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasCornerClasps = options.hasCornerClasps !== undefined ? Boolean(options.hasCornerClasps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, reliefDepth, hasStand, hasCornerClasps, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aged_walnut: {
            wood: '#7A4E2D',
            bed: '#472B17',
            mantis: '#7BA85C',
            mantisTrim: '#D9BC82',
            hardware: '#D4A24C',
            stand: '#5E3B20',
            seal: '#B23A48',
            glow: '#9EFF3B'
        },
        imperial_jade: {
            wood: '#2F6A4F',
            bed: '#1A3E2E',
            mantis: '#8CE0AE',
            mantisTrim: '#E7D59C',
            hardware: '#E0B454',
            stand: '#4F3420',
            seal: '#C93B4B',
            glow: '#00E5FF'
        },
        gilded_cedar: {
            wood: '#9C6B3F',
            bed: '#5C391D',
            mantis: '#DFC592',
            mantisTrim: '#F3E5C2',
            hardware: '#C9963E',
            stand: '#6E4726',
            seal: '#9E343E',
            glow: '#FF9E2C'
        },
        obsidian_ebony: {
            wood: '#363B45',
            bed: '#1F232B',
            mantis: '#6E8F7B',
            mantisTrim: '#A8B7C5',
            hardware: '#B8C4D0',
            stand: '#282C34',
            seal: '#7A2E5C',
            glow: '#00E5FF'
        }
    };

    const pal = PALETTES[woodFinish] || PALETTES.aged_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        reliefDepth,
        cardW: 0.275 * S,
        cardH: 0.415 * S,
        cardD: (0.032 + 0.006 * reliefDepth) * S,
        frameBorder: 0.026 * S,
        recessDepth: 0.012 * S,
        standW: 0.255 * S,
        standH: 0.048 * S,
        standD: 0.132 * S,
        standSlotY: 0.026 * S,
        tiltRad: hasStand ? (7.5 * Math.PI) / 180 : 0,
        rEye: 0.0115 * S,
        rStud: 0.0058 * S,
        rGem: 0.013 * S,
        rSeal: 0.022 * S,
        rPin: 0.0075 * S
    });

    const cardCenterY = hasStand
        ? L.standSlotY + (L.cardH * 0.5) * Math.cos(L.tiltRad)
        : L.cardH * 0.5;

    const matWood = makeMat('mat_card_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matBed = makeMat('mat_card_bed', 'stone_mineral', {
        color: pal.bed,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matMantis = makeMat('mat_mantis_carving', 'organic_skin', {
        color: pal.mantis,
        roughness: 0.44,
        metalness: 0.06,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matMantisTrim = makeMat('mat_mantis_trim', 'secondary_trim', {
        color: pal.mantisTrim,
        roughness: 0.50,
        metalness: 0.08,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matHardware = makeMat('mat_card_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matStand = makeMat('mat_card_stand', 'wood_natural', {
        color: pal.stand,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matSeal = makeMat('mat_card_seal', 'cloth_accent', {
        color: pal.seal,
        roughness: 0.46,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matGlow = makeMat('mat_mantis_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrontPlaque = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A1B10';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#D8B268';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.fillStyle = '#F3DFB4';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MANTIS', w * 0.5, h * 0.34, w - 72);

        ctx.strokeStyle = '#D8B268';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.56);
        ctx.lineTo(w - 46, h * 0.56);
        ctx.stroke();

        ctx.fillStyle = '#E8C57B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('ATK 1', 48, h * 0.76, w * 0.34);

        ctx.textAlign = 'right';
        ctx.fillText('HP 1', w - 48, h * 0.76, w * 0.34);

        ctx.strokeStyle = '#9EFF3B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.5, h * 0.67);
        ctx.moveTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.43, h * 0.65);
        ctx.moveTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.57, h * 0.65);
        ctx.stroke();
    }, {
        width: 512,
        height: 256,
        roughness: 0.62,
        metalness: 0.14,
        transparent: true,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.35,
        nightUseAccent: true
    });

    const matBackEmblem = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24170E';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#C99B4E';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 4;
        ctx.strokeRect(34, 34, w - 68, h - 68);

        ctx.strokeStyle = '#DFBA73';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 62);
        ctx.lineTo(w - 64, h * 0.5);
        ctx.lineTo(w * 0.5, h - 62);
        ctx.lineTo(64, h * 0.5);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.20, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#9EFF3B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.66);
        ctx.moveTo(w * 0.5, h * 0.50);
        ctx.lineTo(w * 0.37, h * 0.39);
        ctx.moveTo(w * 0.5, h * 0.50);
        ctx.lineTo(w * 0.63, h * 0.39);
        ctx.stroke();

        ctx.fillStyle = '#E8C57B';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOTEM SERIES', w * 0.5, h * 0.85, w - 110);
    }, {
        width: 384,
        height: 512,
        roughness: 0.66,
        metalness: 0.12,
        transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.aged_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_card_wood) matByName.mat_card_wood.color.set(p.wood);
        if (matByName.mat_card_bed) matByName.mat_card_bed.color.set(p.bed);
        if (matByName.mat_mantis_carving) matByName.mat_mantis_carving.color.set(p.mantis);
        if (matByName.mat_mantis_trim) matByName.mat_mantis_trim.color.set(p.mantisTrim);
        if (matByName.mat_card_hardware) matByName.mat_card_hardware.color.set(p.hardware);
        if (matByName.mat_card_stand) matByName.mat_card_stand.color.set(p.stand);
        if (matByName.mat_card_seal) matByName.mat_card_seal.color.set(p.seal);
        if (matByName.mat_mantis_glow) {
            matByName.mat_mantis_glow.color.set(g);
            setDayEmissive(matByName.mat_mantis_glow, g, 0.28);
            setNightEmissive(matByName.mat_mantis_glow, g, 1.45);
        }
        if (matByName.mat_card_front_decal) {
            setDayEmissive(matByName.mat_card_front_decal, '#000000', 0);
            setNightEmissive(matByName.mat_card_front_decal, g, 0.35);
        }
    });

    // Optional carved wooden display stand at y = 0
    if (hasStand) {
        const standGroup = makeGroup('card_display_stand');
        animGroup.add(standGroup);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH * 0.56, L.standD, 0.008 * S, 2, 2.4, 0.92));
        const baseMesh = makeMesh('stand_base_plinth', baseGeo, matStand);
        baseMesh.position.set(0, L.standH * 0.28, 0);
        standGroup.add(markNamedPart(baseMesh));
        baseGeo.dispose();

        const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.88, L.standH * 0.62, 0.024 * S, 0.005 * S, 2, 2.3));
        const frontLip = makeMesh('stand_front_lip', frontLipGeo, matStand);
        frontLip.position.set(0, L.standH * 0.56, L.cardD * 0.5 + 0.022 * S);
        standGroup.add(frontLip);
        frontLipGeo.dispose();

        const rearSupportGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.84, L.standH * 0.92, 0.026 * S, 0.006 * S, 2, 2.3, 0.90));
        const rearSupport = makeMesh('stand_rear_cradle', rearSupportGeo, matStand);
        rearSupport.position.set(0, L.standH * 0.72, -L.cardD * 0.5 - 0.026 * S);
        rearSupport.rotation.x = -L.tiltRad;
        standGroup.add(rearSupport);
        rearSupportGeo.dispose();

        const pinGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rPin, -0.010 * S], [L.rPin * 1.15, 0], [L.rPin * 0.85, 0.008 * S], [0, 0.009 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const pin = makeMesh(`stand_brass_pin_${sgn < 0 ? 'r' : 'l'}`, pinGeo, matHardware);
            pin.position.set(sgn * (L.standW * 0.44), L.standH * 0.48, L.cardD * 0.5 + 0.022 * S);
            pin.rotation.z = sgn < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            standGroup.add(pin);
        }
        pinGeo.dispose();

        const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.62, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.3));
        const trimBar = makeMesh('stand_front_brass_inlay', trimBarGeo, matHardware);
        trimBar.position.set(0, L.standH * 0.28, L.standD * 0.5 + 0.002 * S);
        standGroup.add(trimBar);
        trimBarGeo.dispose();
    }

    // Main carved card host (tilted cleanly in stand, or upright flat on y = 0)
    const cardHost = makeGroup('card_slab_host');
    cardHost.position.set(0, cardCenterY, 0);
    cardHost.rotation.x = -L.tiltRad;
    animGroup.add(cardHost);

    // 1. Primary recessed card body
    const slabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.cardW, L.cardH, L.cardD, L.frameBorder, L.recessDepth, 0.006 * S, { face: '+z' }
    ));
    const slabMesh = makeMesh('card_carved_frame', slabGeo, matWood);
    cardHost.add(markNamedPart(slabMesh));
    slabGeo.dispose();

    // Inner dark carved background bed inside recess
    const zBed = L.cardD * 0.5 - L.recessDepth;
    const innerW = L.cardW - L.frameBorder * 2.08;
    const innerH = L.cardH - L.frameBorder * 2.08;
    const bedGeo = makeRoundedBox(innerW, innerH, 0.006 * S, 0.002 * S, 1, 2.2);
    const bedMesh = makeMesh('card_recess_bed', bedGeo, matBed);
    bedMesh.position.set(0, 0, zBed + 0.001 * S);
    cardHost.add(bedMesh);
    bedGeo.dispose();

    // Back relief frame plate + ornate tarot back decal for BACK 3/4 polish
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.84, L.cardH * 0.86, 0.009 * S, 0.004 * S, 2, 2.4));
    const backPlate = makeMesh('card_back_relief_plate', backPlateGeo, matWood);
    backPlate.position.set(0, 0, -L.cardD * 0.5 - 0.002 * S);
    cardHost.add(markNamedPart(backPlate));
    backPlateGeo.dispose();

    mountSurfaceDecal('card_back_emblem_decal', backPlate, matBackEmblem, [L.cardW * 0.74, L.cardH * 0.76], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: cardHost
    });

    // Lower front carved nameplate bar + MANTIS stat decal
    const plateW = innerW * 0.94;
    const plateH = 0.074 * S;
    const plateY = -L.cardH * 0.5 + L.frameBorder + plateH * 0.5 + 0.006 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.014 * S, 0.004 * S, 2, 2.3));
    const plaqueMesh = makeMesh('card_front_nameplate', plaqueGeo, matWood);
    plaqueMesh.position.set(0, plateY, zBed + 0.008 * S);
    cardHost.add(markNamedPart(plaqueMesh));
    plaqueGeo.dispose();

    mountSurfaceDecal('card_front_title_decal', plaqueMesh, matFrontPlaque, [plateW * 0.92, plateH * 0.88], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: cardHost
    });

    // Top sculpted wood arch crest finial
    const crestPts = [
        [-L.cardW * 0.30, 0],
        [-L.cardW * 0.22, 0.022 * S],
        [-L.cardW * 0.08, 0.036 * S],
        [0, 0.044 * S],
        [L.cardW * 0.08, 0.036 * S],
        [L.cardW * 0.22, 0.022 * S],
        [L.cardW * 0.30, 0]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.cardD * 0.78, 0.004 * S, {
        axis: 'z',
        bevelSegments: 2,
        cornerRadius: 0.005 * S
    }));
    const crestMesh = makeMesh('card_top_arch_crest', crestGeo, matWood);
    crestMesh.position.set(0, L.cardH * 0.5 - 0.006 * S, 0);
    cardHost.add(markNamedPart(crestMesh));
    crestGeo.dispose();

    // 2. High-Relief 3D Carved Praying Mantis Sculpture
    const mantisGroup = makeGroup('mantis_relief_sculpture');
    cardHost.add(mantisGroup);
    const zBase = zBed + 0.003 * S;
    const zLift = 0.022 * S * L.reliefDepth;

    // Carved leafy perch twig beneath the mantis inside the recess
    const twigGeo = makeTaperedTube([
        [-innerW * 0.44, -0.056 * S, zBase + 0.006 * S],
        [-0.028 * S, -0.044 * S, zBase + zLift * 0.58],
        [0.036 * S, -0.032 * S, zBase + zLift * 0.46],
        [innerW * 0.44, -0.020 * S, zBase + 0.006 * S]
    ], [0.006 * S, 0.009 * S, 0.008 * S, 0.005 * S], 14, 7);
    mantisGroup.add(makeMesh('mantis_carved_perch_twig', twigGeo, matMantisTrim));
    twigGeo.dispose();

    // Abdomen (plump segmented mantis gaster curving down-left)
    const abdGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.058 * S],
        [0.012 * S, -0.052 * S],
        [0.025 * S, -0.026 * S],
        [0.029 * S, 0.004 * S],
        [0.023 * S, 0.032 * S],
        [0.013 * S, 0.050 * S],
        [0, 0.055 * S]
    ], 14, [0.95, 1.0, 0.72 * L.reliefDepth]));
    const abdMesh = makeMesh('mantis_abdomen', abdGeo, matMantis);
    abdMesh.position.set(-0.022 * S, -0.008 * S, zBase + zLift * 0.65);
    abdMesh.rotation.set(0.18, 0.14, -0.34);
    mantisGroup.add(markNamedPart(abdMesh));
    abdGeo.dispose();

    // 3 carved abdominal ridge bands for tactile woodcut relief
    for (let i = 0; i < 3; i++) {
        const t = -0.022 * S + i * 0.020 * S;
        const rBand = (0.026 - Math.abs(i - 1) * 0.004) * S;
        const bandPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = -Math.PI * 0.48 + (k / 8) * Math.PI * 0.96;
            bandPts.push([Math.sin(a) * rBand, t, Math.cos(a) * rBand * 0.75 * L.reliefDepth]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.0042 * S, 8, 6);
        const bandMesh = makeMesh(`mantis_abdomen_ridge_${i + 1}`, bandGeo, matMantisTrim);
        bandMesh.position.copy(abdMesh.position);
        bandMesh.rotation.copy(abdMesh.rotation);
        mantisGroup.add(bandMesh);
        bandGeo.dispose();
    }

    // Paired folded leaf-wings along abdomen flanks
    const wingPts = [
        [0, 0],
        [0.018 * S, -0.018 * S],
        [0.024 * S, -0.062 * S],
        [0.010 * S, -0.096 * S],
        [-0.004 * S, -0.072 * S],
        [-0.006 * S, -0.018 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.008 * S * L.reliefDepth, 0.0025 * S, {
        axis: 'z',
        bevelSegments: 2,
        cornerRadius: 0.004 * S
    }));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const wing = makeMesh(`mantis_wing_${idx === 0 ? 'r' : 'l'}`, wingGeo, matMantisTrim);
        wing.position.set(-0.008 * S + sgn * 0.016 * S, 0.036 * S, zBase + zLift * 0.78);
        wing.rotation.set(0.14, sgn * 0.24, -0.28 + sgn * 0.16);
        wing.scale.x = sgn;
        mantisGroup.add(wing);
    }
    wingGeo.dispose();

    // Slender elongated prothorax curving upward & proud
    const thoraxGeo = makeTaperedTube([
        [-0.008 * S, 0.026 * S, zBase + zLift * 0.72],
        [0.002 * S, 0.066 * S, zBase + zLift * 1.05],
        [0.006 * S, 0.104 * S, zBase + zLift * 1.18]
    ], [0.014 * S, 0.0115 * S, 0.0135 * S], 12, 8);
    mantisGroup.add(markNamedPart(makeMesh('mantis_prothorax', thoraxGeo, matMantis)));
    thoraxGeo.dispose();

    // Central core_pivot hosting the carved glowing thorax sigil gem
    const corePivot = mountPivotAtLocal('core_pivot', cardHost, [0.002 * S, 0.064 * S, zBase + zLift * 1.16], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-30, 30], z: [-180, 180] },
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.002, bobHz: 0.85 }
    });
    const gemPts = [[0, L.rGem], [L.rGem * 0.72, 0], [0, -L.rGem], [-L.rGem * 0.72, 0]];
    const gemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gemPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    corePivot.add(markNamedPart(makeMesh('mantis_thorax_sigil_core', gemGeo, matGlow)));
    gemGeo.dispose();

    const gemBezelGeo = makeTaperedTube([
        [0, L.rGem * 1.16, -0.002 * S],
        [L.rGem * 0.86, 0, -0.002 * S],
        [0, -L.rGem * 1.16, -0.002 * S],
        [-L.rGem * 0.86, 0, -0.002 * S]
    ], 0.0036 * S, 12, 6, { closed: true });
    corePivot.add(makeMesh('mantis_sigil_bezel', gemBezelGeo, matHardware));
    gemBezelGeo.dispose();

    // Iconic triangular Praying Mantis Head
    const headPos = [0.008 * S, 0.118 * S, zBase + zLift * 1.24];
    const headPts = [
        [-0.032 * S, 0.018 * S],
        [0.032 * S, 0.018 * S],
        [0.014 * S, -0.018 * S],
        [0, -0.028 * S],
        [-0.014 * S, -0.018 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.018 * S * L.reliefDepth, 0.005 * S, {
        axis: 'z',
        bevelSegments: 2,
        cornerRadius: 0.006 * S
    }));
    const headMesh = makeMesh('mantis_triangular_head', headGeo, matMantis);
    headMesh.position.set(headPos[0], headPos[1], headPos[2]);
    headMesh.rotation.set(0.16, -0.08, -0.08);
    mantisGroup.add(markNamedPart(headMesh));
    headGeo.dispose();

    // Compound glowing mantis eyes on upper head corners
    const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.92, seed: 11 });
    for (const [idx, sgn] of [-1, 1].entries()) {
        const eye = makeMesh(`mantis_eye_${idx === 0 ? 'r' : 'l'}`, eyeGeo, matGlow);
        eye.position.set(
            headPos[0] + sgn * 0.028 * S,
            headPos[1] + 0.014 * S,
            headPos[2] + 0.008 * S * L.reliefDepth
        );
        mantisGroup.add(markNamedPart(eye));
    }
    eyeGeo.dispose();

    // Sweeping carved antennae staying strictly inside the top recessed border
    for (const [idx, sgn] of [-1, 1].entries()) {
        const antGeo = makeTaperedTube([
            [headPos[0] + sgn * 0.010 * S, headPos[1] + 0.016 * S, headPos[2] + 0.004 * S],
            [headPos[0] + sgn * 0.034 * S, headPos[1] + 0.042 * S, zBase + zLift * 0.92],
            [headPos[0] + sgn * 0.068 * S, headPos[1] + 0.048 * S, zBase + zLift * 0.56],
            [headPos[0] + sgn * 0.084 * S, headPos[1] + 0.034 * S, zBase + 0.006 * S]
        ], [0.0042 * S, 0.0032 * S, 0.0024 * S, 0.0018 * S], 12, 6);
        mantisGroup.add(makeMesh(`mantis_antenna_${idx === 0 ? 'r' : 'l'}`, antGeo, matMantisTrim));
        antGeo.dispose();
    }

    // Iconic raised Raptorial Forelegs (folded praying-strike scythes with carved spines)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const shoulder = [0.004 * S + sgn * 0.012 * S, 0.094 * S, zBase + zLift * 1.08];
        const elbow = [0.004 * S + sgn * 0.064 * S, 0.072 * S, zBase + zLift * 1.12];
        const wrist = [0.004 * S + sgn * 0.078 * S, 0.114 * S, zBase + zLift * 1.44];
        const clawTip = [0.004 * S + sgn * 0.048 * S, 0.066 * S, zBase + zLift * 1.50];

        const foreArmGeo = makeTaperedTube([shoulder, elbow, wrist], [0.0085 * S, 0.011 * S, 0.009 * S], 12, 7);
        mantisGroup.add(markNamedPart(makeMesh(`mantis_raptorial_femur_${tag}`, foreArmGeo, matMantis)));
        foreArmGeo.dispose();

        const scytheGeo = makeTaperedTube([
            wrist,
            [0.004 * S + sgn * 0.066 * S, 0.088 * S, zBase + zLift * 1.54],
            clawTip
        ], [0.0075 * S, 0.0058 * S, 0.0022 * S], 10, 6);
        mantisGroup.add(markNamedPart(makeMesh(`mantis_raptorial_scythe_${tag}`, scytheGeo, matMantisTrim)));
        scytheGeo.dispose();

        // 3 carved femoral spines along each raptorial arm
        const spineGeo = makeLatheProfile([[0, 0], [0.0038 * S, 0], [0, 0.013 * S]], 6);
        for (let k = 0; k < 3; k++) {
            const u = 0.25 + k * 0.26;
            const sx = elbow[0] + (wrist[0] - elbow[0]) * u;
            const sy = elbow[1] + (wrist[1] - elbow[1]) * u;
            const sz = elbow[2] + (wrist[2] - elbow[2]) * u;
            const spine = makeMesh(`mantis_spine_${tag}_${k + 1}`, spineGeo, matMantisTrim);
            spine.position.set(sx - sgn * 0.004 * S, sy - 0.004 * S, sz + 0.002 * S);
            spine.rotation.set(0.35, 0, sgn * 2.35);
            mantisGroup.add(spine);
        }
        spineGeo.dispose();
    }

    // 4 slender walking legs anchoring the mantis cleanly into the carved recess
    const legSpecs = [
        { name: 'mantis_midleg_r', pts: [[-0.010 * S, 0.036 * S, zBase + zLift * 0.70], [-0.066 * S, 0.032 * S, zBase + zLift * 0.62], [-0.094 * S, -0.010 * S, zBase + 0.006 * S]] },
        { name: 'mantis_midleg_l', pts: [[0.008 * S, 0.038 * S, zBase + zLift * 0.70], [0.068 * S, 0.036 * S, zBase + zLift * 0.62], [0.094 * S, -0.006 * S, zBase + 0.006 * S]] },
        { name: 'mantis_hindleg_r', pts: [[-0.016 * S, 0.010 * S, zBase + zLift * 0.64], [-0.072 * S, -0.006 * S, zBase + zLift * 0.56], [-0.096 * S, -0.056 * S, zBase + 0.006 * S]] },
        { name: 'mantis_hindleg_l', pts: [[0.006 * S, 0.012 * S, zBase + zLift * 0.64], [0.070 * S, -0.008 * S, zBase + zLift * 0.56], [0.092 * S, -0.052 * S, zBase + 0.006 * S]] }
    ];
    for (const spec of legSpecs) {
        const legGeo = makeTaperedTube(spec.pts, [0.0062 * S, 0.0046 * S, 0.0032 * S], 10, 6);
        mantisGroup.add(makeMesh(spec.name, legGeo, matMantis));
        legGeo.dispose();
    }

    // 3. Optional Gilded Brass Corner Clasps, Rivets, Top Ring & Asymmetric Wax Seal
    if (hasCornerClasps) {
        const claspLen = 0.052 * S;
        const claspArm = 0.018 * S;
        const claspPts = [
            [0, 0],
            [claspLen, 0],
            [claspLen, claspArm],
            [claspArm, claspArm],
            [claspArm, claspLen],
            [0, claspLen]
        ];
        const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, L.cardD + 0.008 * S, 0.003 * S, {
            axis: 'z',
            bevelSegments: 2,
            cornerRadius: 0.003 * S
        }));
        const corners = [
            { tag: 'bl', sx: 1, sy: 1, x: -L.cardW * 0.5 - 0.002 * S, y: -L.cardH * 0.5 - 0.002 * S },
            { tag: 'br', sx: -1, sy: 1, x: L.cardW * 0.5 + 0.002 * S, y: -L.cardH * 0.5 - 0.002 * S },
            { tag: 'tl', sx: 1, sy: -1, x: -L.cardW * 0.5 - 0.002 * S, y: L.cardH * 0.5 + 0.002 * S },
            { tag: 'tr', sx: -1, sy: -1, x: L.cardW * 0.5 + 0.002 * S, y: L.cardH * 0.5 + 0.002 * S }
        ];
        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (const c of corners) {
            const clasp = makeMesh(`card_corner_clasp_${c.tag}`, claspGeo, matHardware);
            clasp.position.set(c.x, c.y, 0);
            clasp.scale.set(c.sx, c.sy, 1);
            cardHost.add(markNamedPart(clasp));

            const studFront = makeMesh(`card_clasp_rivet_${c.tag}_f`, studGeo, matHardware);
            studFront.position.set(
                c.x + c.sx * (claspArm * 0.55),
                c.y + c.sy * (claspArm * 0.55),
                L.cardD * 0.5 + 0.005 * S
            );
            cardHost.add(studFront);

            const studBack = makeMesh(`card_clasp_rivet_${c.tag}_b`, studGeo, matHardware);
            studBack.position.set(
                c.x + c.sx * (claspArm * 0.55),
                c.y + c.sy * (claspArm * 0.55),
                -L.cardD * 0.5 - 0.005 * S
            );
            cardHost.add(studBack);
        }
        claspGeo.dispose();
        studGeo.dispose();

        // Top brass hanging ring
        const rRing = 0.018 * S;
        const ringPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, L.cardH * 0.5 + 0.044 * S + Math.sin(a) * rRing, 0]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0042 * S, 16, 7, { closed: true });
        cardHost.add(markNamedPart(makeMesh('card_top_brass_ring', ringGeo, matHardware)));
        ringGeo.dispose();

        // Asymmetric carved wax seal medallion on lower-right frame edge
        const sealGeo = makeLatheProfile([
            [0, 0],
            [L.rSeal * 0.92, 0],
            [L.rSeal * 1.04, 0.004 * S],
            [L.rSeal * 0.86, 0.009 * S],
            [L.rSeal * 0.65, 0.007 * S],
            [0, 0.008 * S]
        ], 12);
        const sealMesh = makeMesh('card_corner_wax_seal', sealGeo, matSeal);
        sealMesh.position.set(L.cardW * 0.5 - L.frameBorder * 0.55, -L.cardH * 0.5 + 0.072 * S, L.cardD * 0.5 + 0.002 * S);
        sealMesh.rotation.set(Math.PI * 0.5, 0, (rand() - 0.5) * 0.25);
        cardHost.add(markNamedPart(sealMesh));
        sealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mantis_card_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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