// Asset: stone_chimney_stack | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tapered medieval stone chimney stack with corbeled crown, terracotta pots, recessed hearth, rear cleanout & optional firewood/ivy accents.
export const meta = {
    id: 'stone_chimney_stack',
    name: 'Stone Chimney Stack',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'hearth_glow', 'equippable_sockets'],
    sceneTags: ['chimney', 'stone', 'hearth', 'medieval', 'architecture', 'masonry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_hearth', options: ['granite_hearth', 'mossy_cottage', 'charred_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.5 },
        potCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasHearthAndIvy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Hearth Stack', values: { colorway: 'granite_hearth', accentColor: '', stackHeight: 4.4, potCount: 2, hasHearthAndIvy: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cottage Flue', values: { colorway: 'mossy_cottage', accentColor: '', stackHeight: 3.4, potCount: 1, hasHearthAndIvy: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Manor Triple-Flue', values: { colorway: 'charred_forge', accentColor: '', stackHeight: 5.4, potCount: 3, hasHearthAndIvy: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Lit Night Stack', values: { colorway: 'charred_forge', accentColor: '#FF6A1A', stackHeight: 4.9, potCount: 2, hasHearthAndIvy: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Triple-Pot Stack', values: { colorway: 'mossy_cottage', accentColor: '#FF9E2C', stackHeight: 4.4, potCount: 3, hasHearthAndIvy: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_hearth', 'timber_wood_shed', 'cobblestone_courtyard_well', 'wrought_iron_weathervane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_hearth', 'mossy_cottage', 'charred_forge'], 'granite_hearth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 3.4, 5.4, 4.4);
    const potCount = clampInt(options.potCount, 1, 3, 2);
    const hasHearthAndIvy = options.hasHearthAndIvy !== undefined ? Boolean(options.hasHearthAndIvy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeight, potCount, hasHearthAndIvy, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_hearth: {
            stone: '#7C8490', darkStone: '#535A64', terracotta: '#B85A3A',
            iron: '#383E48', brass: '#D4A24C', wood: '#7E5430',
            ivy: '#4D9644', ember: '#FF7E24', plaqueBg: '#4B525C'
        },
        mossy_cottage: {
            stone: '#828B80', darkStone: '#566056', terracotta: '#C46C46',
            iron: '#3C4246', brass: '#CFA252', wood: '#8A5E36',
            ivy: '#56A846', ember: '#FF9E2C', plaqueBg: '#4C564C'
        },
        charred_forge: {
            stone: '#666B74', darkStone: '#40444C', terracotta: '#9E4B32',
            iron: '#2E333B', brass: '#D4963C', wood: '#623F24',
            ivy: '#3E7E44', ember: '#FF5A1A', plaqueBg: '#3A3E46'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_hearth;
    const emberHex = resolveHex(accentColor, pal.ember);

    const breastHVal = 1.62;
    const shoulderHVal = 0.62;
    const shaftHVal = Math.max(1.15, stackHeight - breastHVal - shoulderHVal);
    const shaftWVal = potCount === 3 ? 1.24 : potCount === 2 ? 1.06 : 0.90;
    const breastWVal = Math.max(1.66, shaftWVal + 0.56);

    const L = strictLayout({
        S,
        potCount,
        hasHearthAndIvy,
        plinthW: (breastWVal + 1.08) * S,
        plinthH: 0.22 * S,
        plinthD: 2.30 * S,
        footingW: (breastWVal + 0.34) * S,
        footingH: 0.20 * S,
        footingD: 1.66 * S,
        breastW: breastWVal * S,
        breastH: breastHVal * S,
        breastD: 1.38 * S,
        breastTaper: 0.90,
        shoulderW: (breastWVal * 0.90) * S,
        shoulderH: shoulderHVal * S,
        shoulderD: 1.24 * S,
        shoulderTaper: 0.78,
        shaftW: shaftWVal * S,
        shaftH: shaftHVal * S,
        shaftD: 0.94 * S,
        shaftTaper: 0.92,
        corbelH: 0.20 * S,
        capH: 0.16 * S,
        potH: 0.52 * S,
        rPotBase: 0.145 * S,
        rPotTop: 0.115 * S,
        rCowl: 0.175 * S
    });

    const matStone = makeMat('mat_chimney_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_chimney_stone_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matTerracotta = makeMat('mat_chimney_terracotta', 'primary_surface', {
        color: pal.terracotta, roughness: 0.66, metalness: 0.04,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_chimney_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56,
        hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_chimney_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_chimney_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood'
    });
    const matIvy = makeMat('mat_chimney_ivy', 'primary_surface', {
        color: pal.ivy, roughness: 0.56, metalness: 0.02
    });
    const matEmber = makeMat('mat_chimney_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_hearth;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_chimney_stone) matByName.mat_chimney_stone.color.set(p.stone);
        if (matByName.mat_chimney_stone_dark) matByName.mat_chimney_stone_dark.color.set(p.darkStone);
        if (matByName.mat_chimney_terracotta) matByName.mat_chimney_terracotta.color.set(p.terracotta);
        if (matByName.mat_chimney_iron) matByName.mat_chimney_iron.color.set(p.iron);
        if (matByName.mat_chimney_brass) matByName.mat_chimney_brass.color.set(p.brass);
        if (matByName.mat_chimney_wood) matByName.mat_chimney_wood.color.set(p.wood);
        if (matByName.mat_chimney_ivy) matByName.mat_chimney_ivy.color.set(p.ivy);
        if (matByName.mat_chimney_ember) {
            matByName.mat_chimney_ember.color.set(g);
            setDayEmissive(matByName.mat_chimney_ember, g, 0.24);
            setNightEmissive(matByName.mat_chimney_ember, g, 1.55);
        }
    });

    // 1. Plinth & Stepped Stone Footing
    const plinth = markNamedPart(makeMesh('chimney_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footingBotY = L.plinthH - 0.02 * S;
    const footing = markNamedPart(makeMesh('chimney_footing', bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.05 * S, 2, 2.45)), matStone));
    footing.position.set(0, footingBotY + L.footingH * 0.5, -0.06 * S);
    animGroup.add(footing);

    // 2. Lower Battered Hearth Breast
    const breastBotY = footingBotY + L.footingH - 0.03 * S;
    const breastZ = -0.06 * S;
    const breast = markNamedPart(makeMesh('chimney_breast', makeRoundedBox(L.breastW, L.breastH, L.breastD, 0.06 * S, 2, 2.45, L.breastTaper), matStone));
    breast.position.set(0, breastBotY + L.breastH * 0.5, breastZ);
    animGroup.add(breast);

    // 3. Sloped Weathering Shoulder & Drip Ledge
    const shoulderBotY = breastBotY + L.breastH - 0.04 * S;
    const dripLedge = markNamedPart(makeMesh('chimney_drip_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.breastW * L.breastTaper + 0.14 * S, 0.11 * S, L.breastD * L.breastTaper + 0.14 * S, 0.03 * S, 2, 2.5)), matStoneDark));
    dripLedge.position.set(0, shoulderBotY + 0.03 * S, breastZ);
    animGroup.add(dripLedge);

    const shoulder = markNamedPart(makeMesh('chimney_shoulder', makeRoundedBox(L.shoulderW, L.shoulderH, L.shoulderD, 0.05 * S, 2, 2.45, L.shoulderTaper), matStone));
    shoulder.position.set(0, shoulderBotY + L.shoulderH * 0.5, breastZ);
    animGroup.add(shoulder);

    // 4. Upper Tapered Flue Shaft
    const shaftBotY = shoulderBotY + L.shoulderH - 0.04 * S;
    const shaft = markNamedPart(makeMesh('chimney_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.05 * S, 2, 2.45, L.shaftTaper), matStone));
    shaft.position.set(0, shaftBotY + L.shaftH * 0.5, breastZ);
    animGroup.add(shaft);

    // 5. Corbeled Crown & Cap Slab + Recessed Flue Bed
    const shaftTopY = shaftBotY + L.shaftH;
    const shaftTopW = L.shaftW * L.shaftTaper;
    const shaftTopD = L.shaftD * L.shaftTaper;

    const corbel = markNamedPart(makeMesh('chimney_corbel_tier', bakeConvexEdgeHighlight(makeRoundedBox(shaftTopW + 0.16 * S, L.corbelH, shaftTopD + 0.16 * S, 0.04 * S, 2, 2.45, 1.08)), matStoneDark));
    corbel.position.set(0, shaftTopY + L.corbelH * 0.5 - 0.03 * S, breastZ);
    animGroup.add(corbel);

    const capBotY = shaftTopY + L.corbelH - 0.05 * S;
    const capW = shaftTopW + 0.32 * S;
    const capD = shaftTopD + 0.32 * S;
    const crownCap = markNamedPart(makeMesh('chimney_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(capW, L.capH, capD, 0.04 * S, 2, 2.45)), matStone));
    crownCap.position.set(0, capBotY + L.capH * 0.5, breastZ);
    animGroup.add(crownCap);

    const capTopY = capBotY + L.capH;
    const flueBed = makeMesh('chimney_flue_bed', makeRecessedPanel(capW - 0.16 * S, 0.08 * S, capD - 0.16 * S, 0.07 * S, 0.05 * S, 0.015 * S, { face: '+y' }), matStoneDark);
    flueBed.position.set(0, capTopY + 0.02 * S, breastZ);
    animGroup.add(flueBed);

    // 6. Protruding Staggered Corner Quoins (Breast & Shaft)
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.20 * S, 0.035 * S, 1, 2.45));
    const breastQuoinTiers = [0.22, 0.52, 0.80];
    for (let ti = 0; ti < breastQuoinTiers.length; ti++) {
        const frac = breastQuoinTiers[ti];
        const qy = breastBotY + frac * L.breastH;
        const taper = 1 - (1 - L.breastTaper) * frac;
        const qx = L.breastW * 0.5 * taper - 0.04 * S;
        const qz = L.breastD * 0.5 * taper - 0.04 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`breast_quoin_${ti}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, ti % 2 === 0 ? matStoneDark : matStone);
                q.position.set(sx * qx, qy, breastZ + sz * qz);
                q.rotation.set((rand() - 0.5) * 0.04, (ti % 2 === 0 ? 0 : Math.PI * 0.5) + (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
                animGroup.add(q);
            }
        }
    }
    const shaftQuoinTiers = [0.25, 0.65];
    for (let ti = 0; ti < shaftQuoinTiers.length; ti++) {
        const frac = shaftQuoinTiers[ti];
        const qy = shaftBotY + frac * L.shaftH;
        const taper = 1 - (1 - L.shaftTaper) * frac;
        const qx = L.shaftW * 0.5 * taper - 0.03 * S;
        const qz = L.shaftD * 0.5 * taper - 0.03 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const q = makeMesh(`shaft_quoin_${ti}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                q.position.set(sx * qx, qy, breastZ + sz * qz);
                q.scale.set(0.82, 0.85, 0.82);
                q.rotation.set((rand() - 0.5) * 0.04, (ti % 2 === 0 ? Math.PI * 0.5 : 0), (rand() - 0.5) * 0.04);
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // 7. Wrought-Iron Shaft Tension Bands, Tie Plates & Brass Rivets
    const rivetGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.016 * S, 0.022 * S], [0, 0.024 * S]], 8);
    const bandFracs = [0.34, 0.78];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const frac = bandFracs[bi];
        const by = shaftBotY + frac * L.shaftH;
        const taper = 1 - (1 - L.shaftTaper) * frac;
        const bw = L.shaftW * taper + 0.06 * S;
        const bd = L.shaftD * taper + 0.06 * S;
        const band = markNamedPart(makeMesh(`iron_band_${bi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.08 * S, bd, 0.018 * S, 1, 2.5)), matIron));
        band.position.set(0, by, breastZ);
        animGroup.add(band);

        for (const sz of [-1, 1]) {
            const plate = makeMesh(`tie_plate_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.045 * S, 0.012 * S, 1, 2.5)), matIron);
            plate.position.set(0, by, breastZ + sz * (bd * 0.5 + 0.008 * S));
            animGroup.add(plate);

            const riv = makeMesh(`tie_rivet_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(0, by, breastZ + sz * (bd * 0.5 + 0.028 * S));
            riv.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 8. Front Recessed Hearth Firebox, Mantel, Apron, Grate & Glowing Embers (+Z)
    const hearthH = 0.88 * S;
    const hearthW = 0.96 * S;
    const hearthD = 0.34 * S;
    const hearthBotY = breastBotY + 0.06 * S;
    const breastFrontAtHearthBot = breastZ + L.breastD * 0.5 * (1 - (1 - L.breastTaper) * ((hearthBotY - breastBotY) / L.breastH));
    const hearthCenterZ = breastFrontAtHearthBot + hearthD * 0.5 - 0.08 * S;

    const hearthFrame = markNamedPart(makeMesh('chimney_hearth_frame', makeRecessedPanel(hearthW, hearthH, hearthD, 0.14 * S, 0.22 * S, 0.026 * S, { face: '+z' }), matStoneDark));
    hearthFrame.position.set(0, hearthBotY + hearthH * 0.5, hearthCenterZ);
    animGroup.add(hearthFrame);

    const mantel = markNamedPart(makeMesh('chimney_mantel_lintel', bakeConvexEdgeHighlight(makeRoundedBox(hearthW + 0.26 * S, 0.16 * S, 0.36 * S, 0.03 * S, 2, 2.45)), matStone));
    mantel.position.set(0, hearthBotY + hearthH + 0.06 * S, hearthCenterZ + 0.02 * S);
    animGroup.add(mantel);

    const apronD = 0.44 * S;
    const apronZ = Math.min(L.plinthD * 0.5 - apronD * 0.5 - 0.04 * S, breastFrontAtHearthBot + apronD * 0.5 - 0.04 * S);
    const apron = makeMesh('chimney_hearth_apron', bakeConvexEdgeHighlight(makeRoundedBox(hearthW + 0.22 * S, 0.12 * S, apronD, 0.025 * S, 2, 2.45)), matStoneDark);
    apron.position.set(0, L.plinthH + 0.04 * S, apronZ);
    animGroup.add(apron);

    const emberBed = markNamedPart(makeMesh('hearth_ember_bed', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.45, scaleY: 0.48, scaleZ: 0.72 }), matEmber, false));
    emberBed.position.set(0, hearthBotY + 0.18 * S, hearthCenterZ + 0.02 * S);
    animGroup.add(emberBed);

    const rHearthLog = 0.055 * S;
    const hearthLogGeo = makeLatheProfile([[0, -0.22 * S], [rHearthLog, -0.22 * S], [rHearthLog * 1.06, 0], [rHearthLog * 0.94, 0.22 * S], [0, 0.22 * S]], 8);
    for (const [li, lx, ly, lz, rz] of [
        [1, -0.05 * S, hearthBotY + 0.24 * S, hearthCenterZ + 0.04 * S, Math.PI * 0.5 + 0.16],
        [2, 0.06 * S, hearthBotY + 0.28 * S, hearthCenterZ + 0.02 * S, Math.PI * 0.5 - 0.22]
    ]) {
        const hl = makeMesh(`hearth_log_${li}`, hearthLogGeo, matWood);
        hl.position.set(lx, ly, lz);
        hl.rotation.set(0.12, 0.18 * (li === 1 ? 1 : -1), rz);
        animGroup.add(hl);
    }
    hearthLogGeo.dispose();

    const grateY = hearthBotY + 0.25 * S;
    const grateZ = hearthCenterZ + hearthD * 0.5 - 0.04 * S;
    const grateTopBar = makeMesh('hearth_grate_top', makeRoundedBox(hearthW - 0.24 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5), matIron);
    grateTopBar.position.set(0, grateY + 0.10 * S, grateZ);
    const grateBotBar = makeMesh('hearth_grate_bot', makeRoundedBox(hearthW - 0.24 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5), matIron);
    grateBotBar.position.set(0, grateY - 0.10 * S, grateZ);
    animGroup.add(grateTopBar, grateBotBar);
    for (const [gi, gx] of [-0.22 * S, 0, 0.22 * S].entries()) {
        makeStrutBetween(`hearth_grate_bar_${gi + 1}`, [gx, grateY - 0.10 * S, grateZ], [gx, grateY + 0.10 * S, grateZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    }

    // 9. Carved Heraldic Medallion Plaque above Mantel (+Z)
    const plaqueY = hearthBotY + hearthH + 0.36 * S;
    const breastFrontAtPlaque = breastZ + L.breastD * 0.5 * (1 - (1 - L.breastTaper) * ((plaqueY - breastBotY) / L.breastH));
    const crestTablet = markNamedPart(makeMesh('chimney_crest_tablet', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.42 * S, 0.08 * S, 0.025 * S, 2, 2.5)), matStoneDark));
    crestTablet.position.set(0, plaqueY, breastFrontAtPlaque + 0.025 * S);
    animGroup.add(crestTablet);

    const heraldryMat = makeCanvasDecal('mat_chimney_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.plaqueBg,
            primaryColor: pal.brass,
            accentColor: pal.terracotta
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('chimney_crest_decal', crestTablet, heraldryMat, [0.34 * S, 0.34 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 10. Rear Ash Cleanout Hatch (-Z) for Back-3/4 Polish
    const hatchH = 0.48 * S;
    const hatchW = 0.44 * S;
    const hatchD = 0.16 * S;
    const hatchY = breastBotY + 0.44 * S;
    const breastRearAtHatch = breastZ - L.breastD * 0.5 * (1 - (1 - L.breastTaper) * ((hatchY - breastBotY) / L.breastH));
    const cleanoutHatch = markNamedPart(makeMesh('rear_cleanout_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.06 * S, 0.08 * S, 0.018 * S, { face: '-z' }), matIron));
    cleanoutHatch.position.set(0, hatchY, breastRearAtHatch - hatchD * 0.5 + 0.05 * S);
    animGroup.add(cleanoutHatch);

    const rearDoorZ = breastRearAtHatch - hatchD + 0.04 * S;
    for (const [hi, hy] of [hatchY + 0.12 * S, hatchY - 0.12 * S].entries()) {
        const strap = makeMesh(`rear_hatch_hinge_${hi + 1}`, makeRoundedBox(0.28 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5), matIron);
        strap.position.set(-0.04 * S, hy, rearDoorZ);
        animGroup.add(strap);
    }
    const latchKnob = makeMesh('rear_hatch_latch', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.025 * S], [0.018 * S, 0.042 * S], [0, 0.045 * S]], 8), matBrass);
    latchKnob.position.set(0.11 * S, hatchY, rearDoorZ - 0.01 * S);
    latchKnob.rotation.x = -Math.PI * 0.5;
    animGroup.add(latchKnob);

    // 11. Terracotta Chimney Pots + Wrought-Iron Rain Cowls (1–3 driven by potCount)
    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rPotBase, 0],
        [L.rPotBase * 0.96, L.potH * 0.18],
        [L.rPotTop * 1.05, L.potH * 0.55],
        [L.rPotTop, L.potH * 0.84],
        [L.rPotTop * 1.18, L.potH * 0.92],
        [L.rPotTop * 1.18, L.potH],
        [0, L.potH]
    ], 12);
    const cowlGeo = makeLatheProfile([
        [0, 0],
        [L.rCowl, 0],
        [L.rCowl * 0.85, 0.055 * S],
        [0.03 * S, 0.11 * S],
        [0, 0.125 * S]
    ], 12);

    const potSpacing = potCount === 1 ? 0 : (capW - 0.56 * S) / (potCount - 1);
    const potBaseY = capTopY + 0.03 * S;
    for (let pi = 0; pi < potCount; pi++) {
        const px = potCount === 1 ? 0 : -potSpacing * (potCount - 1) * 0.5 + pi * potSpacing;
        const pot = markNamedPart(makeMesh(`chimney_pot_${pi + 1}`, potGeo, matTerracotta));
        pot.position.set(px, potBaseY, breastZ);
        animGroup.add(pot);

        const cowlY = potBaseY + L.potH + 0.13 * S;
        const cowl = makeMesh(`chimney_cowl_${pi + 1}`, cowlGeo, matIron);
        cowl.position.set(px, cowlY, breastZ);
        animGroup.add(cowl);

        for (let si = 0; si < 3; si++) {
            const ang = (si / 3) * Math.PI * 2 + 0.35;
            const rTop = L.rPotTop * 0.92;
            const rCap = L.rCowl * 0.68;
            makeStrutBetween(
                `cowl_strut_${pi + 1}_${si + 1}`,
                [px + Math.cos(ang) * rTop, potBaseY + L.potH - 0.02 * S, breastZ + Math.sin(ang) * rTop],
                [px + Math.cos(ang) * rCap, cowlY + 0.02 * S, breastZ + Math.sin(ang) * rCap],
                0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S }
            );
        }
    }
    potGeo.dispose();
    cowlGeo.dispose();

    const flueEmber = makeMesh('chimney_flue_ember', makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.1, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 }), matEmber, false);
    flueEmber.position.set(0, potBaseY + L.potH + 0.015 * S, breastZ);
    animGroup.add(flueEmber);

    // 12. Optional Asymmetric Firewood Rack, Damper Lever & Climbing Vinyl Ivy (hasHearthAndIvy)
    if (hasHearthAndIvy) {
        const rackW = 0.36 * S;
        const rackD = 0.62 * S;
        const rackH = 0.64 * S;
        const rackX = Math.min(L.plinthW * 0.5 - rackW * 0.5 - 0.06 * S, L.breastW * 0.5 + rackW * 0.5 - 0.04 * S);
        const rackZ = breastZ + 0.08 * S;
        const rackBotY = L.plinthH - 0.01 * S;

        for (const [ri, dz] of [-rackD * 0.46, rackD * 0.46].entries()) {
            makeStrutBetween(`wood_rack_post_in_${ri + 1}`, [rackX - rackW * 0.42, rackBotY, rackZ + dz], [rackX - rackW * 0.42, rackBotY + rackH, rackZ + dz], 0.02 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`wood_rack_post_out_${ri + 1}`, [rackX + rackW * 0.42, rackBotY, rackZ + dz], [rackX + rackW * 0.42, rackBotY + rackH, rackZ + dz], 0.02 * S, matIron, { parent: animGroup, embed: 0.015 * S });
            makeStrutBetween(`wood_rack_base_${ri + 1}`, [rackX - rackW * 0.42, rackBotY + 0.06 * S, rackZ + dz], [rackX + rackW * 0.42, rackBotY + 0.06 * S, rackZ + dz], 0.018 * S, matIron, { parent: animGroup, embed: 0.01 * S });
        }
        makeStrutBetween('wood_rack_rail_l', [rackX - rackW * 0.42, rackBotY + 0.06 * S, rackZ - rackD * 0.46], [rackX - rackW * 0.42, rackBotY + 0.06 * S, rackZ + rackD * 0.46], 0.018 * S, matIron, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('wood_rack_rail_r', [rackX + rackW * 0.42, rackBotY + 0.06 * S, rackZ - rackD * 0.46], [rackX + rackW * 0.42, rackBotY + 0.06 * S, rackZ + rackD * 0.46], 0.018 * S, matIron, { parent: animGroup, embed: 0.01 * S });

        const rStackLog = 0.072 * S;
        const stackLogGeo = makeLatheProfile([[0, -rackD * 0.52], [rStackLog, -rackD * 0.52], [rStackLog * 1.04, 0], [rStackLog * 0.96, rackD * 0.52], [0, rackD * 0.52]], 8);
        const logSlots = [
            [-0.08 * S, 0.14 * S], [0.08 * S, 0.14 * S],
            [-0.08 * S, 0.28 * S], [0.08 * S, 0.28 * S],
            [0.0, 0.41 * S]
        ];
        for (let li = 0; li < logSlots.length; li++) {
            const [ox, oy] = logSlots[li];
            const log = makeMesh(`stacked_firewood_${li + 1}`, stackLogGeo, matWood);
            log.position.set(rackX + ox, rackBotY + oy, rackZ);
            log.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, 0);
            animGroup.add(log);
        }
        stackLogGeo.dispose();

        // Side Damper Control Plate & Lever (-X)
        const damperY = breastBotY + 1.08 * S;
        const breastLeftAtDamper = -(L.breastW * 0.5 * (1 - (1 - L.breastTaper) * ((damperY - breastBotY) / L.breastH)));
        const damperPlate = markNamedPart(makeMesh('chimney_damper_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.26 * S, 0.22 * S, 0.015 * S, 1, 2.5)), matIron));
        damperPlate.position.set(breastLeftAtDamper - 0.015 * S, damperY, breastZ);
        animGroup.add(damperPlate);

        makeStrutBetween('damper_lever_arm', [breastLeftAtDamper - 0.03 * S, damperY, breastZ], [breastLeftAtDamper - 0.18 * S, damperY + 0.24 * S, breastZ + 0.06 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const leverKnob = makeMesh('damper_lever_knob', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
        leverKnob.position.set(breastLeftAtDamper - 0.18 * S, damperY + 0.24 * S, breastZ + 0.06 * S);
        animGroup.add(leverKnob);

        // Climbing Vinyl Ivy Clusters (-X / +Z corner up to drip ledge)
        const ivyGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.05 });
        const ivyNodes = [
            [-L.breastW * 0.48, footingBotY + L.footingH + 0.16 * S, breastZ + L.breastD * 0.44, 1.15],
            [-L.breastW * 0.46, breastBotY + 0.58 * S, breastZ + L.breastD * 0.42, 0.95],
            [-L.breastW * 0.44, breastBotY + 1.02 * S, breastZ + L.breastD * 0.40, 0.88],
            [-L.breastW * 0.42, shoulderBotY + 0.10 * S, breastZ + L.breastD * 0.36, 1.05],
            [-L.shoulderW * 0.36, shoulderBotY + 0.44 * S, breastZ + L.shoulderD * 0.34, 0.78]
        ];
        for (let ii = 0; ii < ivyNodes.length; ii++) {
            const [ix, iy, iz, isc] = ivyNodes[ii];
            const puff = makeMesh(`chimney_ivy_puff_${ii + 1}`, ivyGeo, matIvy);
            puff.position.set(ix, iy, iz);
            puff.scale.setScalar(isc);
            puff.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            animGroup.add(puff);
        }
        ivyGeo.dispose();
    }

    // 13. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, capTopY, breastZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [0, potBaseY + L.potH + 0.24 * S, breastZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    const lowerHalfH = (L.plinthH + L.footingH + L.breastH) * 0.5;
    addCollider({
        name: 'col_chimney_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, lowerHalfH, 0],
        halfExtents: [L.plinthW * 0.5, lowerHalfH, L.plinthD * 0.5],
        layer: 'architecture'
    });
    const upperBotY = shoulderBotY;
    const upperTopY = potBaseY + L.potH + 0.26 * S;
    addCollider({
        name: 'col_chimney_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, (upperBotY + upperTopY) * 0.5, breastZ],
        halfExtents: [capW * 0.5, (upperTopY - upperBotY) * 0.5, capD * 0.5],
        layer: 'architecture'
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