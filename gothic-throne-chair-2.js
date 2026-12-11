// Asset: gothic_throne_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-stylized gothic throne with lancet arch backrest, tufted velvet upholstery,
// optional cathedral spire crown, and wrought-iron side candle sconces.

export const meta = {
    id: 'gothic_throne_chair',
    name: 'Gothic Throne Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'royal_furniture', 'gothic_decor'],
    sceneTags: ['throne', 'chair', 'gothic', 'royal', 'furniture', 'interior', 'velvet', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ebony', options: ['crimson_ebony', 'obsidian_amethyst', 'ivory_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.50, max: 2.25, step: 0.15 },
        hasSpireCrown: { type: 'boolean', group: 'structure', default: true },
        hasSideSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Sovereign Throne', values: { colorway: 'crimson_ebony', accentColor: '', backHeight: 1.85, hasSpireCrown: true, hasSideSconces: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ivory Council Chair', values: { colorway: 'ivory_gilded', accentColor: '', backHeight: 1.50, hasSpireCrown: false, hasSideSconces: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cathedral Throne', values: { colorway: 'obsidian_amethyst', accentColor: '', backHeight: 2.25, hasSpireCrown: true, hasSideSconces: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Candlelit Midnight Throne', values: { colorway: 'crimson_ebony', accentColor: '#FF9E2C', backHeight: 1.95, hasSpireCrown: true, hasSideSconces: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amethyst Spire Throne', values: { colorway: 'obsidian_amethyst', accentColor: '#C864FF', backHeight: 1.70, hasSpireCrown: true, hasSideSconces: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gothic_candelabra_stand', 'gothic_velvet_footstool', 'gothic_stone_hearth', 'gothic_stained_glass_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ebony', 'obsidian_amethyst', 'ivory_gilded'], 'crimson_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.50, 2.25, 1.85);
    const hasSpireCrown = options.hasSpireCrown !== undefined ? Boolean(options.hasSpireCrown) : true;
    const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasSpireCrown, hasSideSconces, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_ebony: { wood: '#3A2820', velvet: '#8E1F2D', iron: '#343A44', brass: '#D4A24C', wax: '#F5EBD6', glow: '#FF9E2C' },
        obsidian_amethyst: { wood: '#2B2934', velvet: '#5A2D78', iron: '#3A404D', brass: '#C8B89A', wax: '#EDE8F4', glow: '#C864FF' },
        ivory_gilded: { wood: '#D8CEBE', velvet: '#274C77', iron: '#4A515E', brass: '#E0B454', wax: '#FFF8EB', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: 0.78 * S,
        seatD: 0.68 * S,
        seatTopY: 0.48 * S,
        apronH: 0.14 * S,
        apronTopY: 0.44 * S,
        apronBotY: 0.30 * S,
        cushionH: 0.08 * S,
        legInsetX: 0.315 * S,
        legInsetZ: 0.265 * S,
        stretcherY: 0.14 * S,
        armY: 0.72 * S,
        armW: 0.095 * S,
        armH: 0.065 * S,
        backTopY: backHeight * S,
        backW: 0.66 * S,
        backThick: 0.085 * S,
        backZ: -0.265 * S,
        stileW: 0.082 * S,
        rMedallion: 0.085 * S,
        rStud: 0.015 * S,
        rCandle: 0.022 * S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.40)
    });

    const matWood = makeMat('mat_throne_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03 });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_throne_iron', 'secondary_trim', { color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal' });
    const matBrass = makeMat('mat_throne_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matWax = makeMat('mat_throne_wax', 'primary_surface', { color: pal.wax, roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet,
            primaryColor: pal.brass,
            accentColor: pal.wood,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_brass) matByName.mat_throne_brass.color.set(p.brass);
        if (matByName.mat_throne_wax) matByName.mat_throne_wax.color.set(p.wax);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.25);
            setNightEmissive(matByName.mat_throne_glow, g, 1.75);
        }
    });

    const seatGroup = makeGroup('throne_seat_assembly');
    const backGroup = makeGroup('throne_back_assembly');
    animGroup.add(seatGroup, backGroup);

    // 1. Turned Gothic Legs, Brass Claw Feet & Structural H-Stretchers
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0.004 * S],
        [0.044 * S, 0.045 * S],
        [0.032 * S, 0.085 * S],
        [0.046 * S, 0.145 * S],
        [0.034 * S, 0.215 * S],
        [0.048 * S, 0.295 * S],
        [0.046 * S, L.apronTopY],
        [0, L.apronTopY]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0.006 * S],
        [0.048 * S, 0.032 * S],
        [0.038 * S, 0.062 * S],
        [0, 0.062 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`throne_claw_foot_${tag}`, footGeo, matBrass);
            foot.position.set(lx, 0, lz);
            seatGroup.add(leg, foot);
        }
        makeStrutBetween(
            `throne_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.stretcherY, -L.legInsetZ],
            [sx * L.legInsetX, L.stretcherY, L.legInsetZ],
            [0.022 * S, 0.022 * S],
            matWood,
            { parent: seatGroup, embed: 0.022 * S, radialSeg: 8 }
        );
    }
    makeStrutBetween(
        'throne_stretcher_cross',
        [-L.legInsetX, L.stretcherY, 0],
        [L.legInsetX, L.stretcherY, 0],
        [0.024 * S, 0.024 * S],
        matIron,
        { parent: seatGroup, embed: 0.022 * S, radialSeg: 8 }
    );
    legGeo.dispose();
    footGeo.dispose();

    // 2. Seat Box, Recessed Gothic Aprons & Plush Tufted Velvet Cushion
    const seatDeck = markNamedPart(makeMesh(
        'throne_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.06 * S, L.apronH, L.seatD - 0.06 * S, 0.018 * S, 2, L.smooth)),
        matWood
    ));
    seatDeck.position.set(0, L.apronBotY + L.apronH * 0.5, 0);
    seatGroup.add(seatDeck);

    const frontApron = markNamedPart(makeMesh(
        'throne_apron_front',
        makeRecessedPanel(L.seatW - 0.14 * S, L.apronH - 0.014 * S, 0.036 * S, 0.024 * S, 0.016 * S, 0.006 * S),
        matWood
    ));
    frontApron.position.set(0, L.apronBotY + L.apronH * 0.5, L.seatD * 0.5 - 0.022 * S);
    const backApron = makeMesh(
        'throne_apron_back',
        makeRecessedPanel(L.seatW - 0.14 * S, L.apronH - 0.014 * S, 0.036 * S, 0.024 * S, 0.016 * S, 0.006 * S),
        matWood
    );
    backApron.rotation.y = Math.PI;
    backApron.position.set(0, L.apronBotY + L.apronH * 0.5, -L.seatD * 0.5 + 0.022 * S);
    seatGroup.add(frontApron, backApron);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `throne_apron_side_${tag}`,
            makeRecessedPanel(0.036 * S, L.apronH - 0.014 * S, L.seatD - 0.14 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        );
        sideApron.position.set(sx * (L.seatW * 0.5 - 0.022 * S), L.apronBotY + L.apronH * 0.5, 0);
        seatGroup.add(sideApron);
    }

    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(L.seatW - 0.12 * S, L.cushionH, L.seatD - 0.12 * S, 0.034 * S, 3, 2.2),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, 0.015 * S);
    seatGroup.add(seatCushion);

    const pipingPts = [
        [-L.seatW * 0.41, L.apronTopY + 0.008 * S, -L.seatD * 0.36],
        [-L.seatW * 0.41, L.apronTopY + 0.008 * S, L.seatD * 0.40],
        [L.seatW * 0.41, L.apronTopY + 0.008 * S, L.seatD * 0.40],
        [L.seatW * 0.41, L.apronTopY + 0.008 * S, -L.seatD * 0.36]
    ];
    const seatPiping = makeMesh('throne_seat_piping', makeTaperedTube(pipingPts, 0.012 * S, 18, 8, { closed: true }), matBrass);
    seatGroup.add(seatPiping);

    const studGeo = makeLatheProfile([
        [0, 0],
        [L.rStud, 0.002 * S],
        [L.rStud * 0.72, 0.011 * S],
        [0, 0.014 * S]
    ], 8);
    const seatTufts = [
        [0, 0.015 * S],
        [-0.16 * S, -0.10 * S], [0.16 * S, -0.10 * S],
        [-0.16 * S, 0.13 * S], [0.16 * S, 0.13 * S]
    ];
    for (const [idx, [tx, tz]] of seatTufts.entries()) {
        const tuft = makeMesh(`throne_seat_tuft_${idx + 1}`, studGeo, matBrass);
        tuft.position.set(tx, L.seatTopY - 0.004 * S, tz);
        seatGroup.add(tuft);
    }

    // 3. Sculpted Gothic Armrests, Balusters, Volute Finials & Side Skirts
    const balusterGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0.006 * S],
        [0.034 * S, 0.045 * S],
        [0.044 * S, 0.12 * S],
        [0.028 * S, 0.21 * S],
        [0.042 * S, 0.28 * S],
        [0.044 * S, 0.31 * S],
        [0, 0.31 * S]
    ], 12);
    const voluteGeo = makeLatheProfile([
        [0, -0.048 * S],
        [0.044 * S, -0.044 * S],
        [0.052 * S, 0],
        [0.044 * S, 0.044 * S],
        [0, 0.048 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armX = sx * L.legInsetX;

        const baluster = markNamedPart(makeMesh(`throne_arm_baluster_${tag}`, balusterGeo, matWood));
        baluster.position.set(armX, L.apronTopY - 0.02 * S, L.legInsetZ);
        seatGroup.add(baluster);

        const armPad = markNamedPart(makeMesh(
            `throne_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.seatD * 0.88, 0.020 * S, 2, L.smooth)),
            matWood
        ));
        armPad.position.set(armX, L.armY, 0.01 * S);
        seatGroup.add(armPad);

        const armCushion = makeMesh(
            `throne_arm_pad_${tag}`,
            makeRoundedBox(L.armW * 0.72, 0.022 * S, L.seatD * 0.56, 0.010 * S, 2, 2.2),
            matVelvet
        );
        armCushion.position.set(armX, L.armY + L.armH * 0.5 + 0.004 * S, -0.01 * S);
        seatGroup.add(armCushion);

        const volute = makeMesh(`throne_arm_volute_${tag}`, voluteGeo, matBrass);
        volute.rotation.z = Math.PI * 0.5;
        volute.position.set(armX, L.armY - 0.004 * S, L.legInsetZ + 0.048 * S);
        seatGroup.add(volute);

        const skirtH = L.armY - L.apronTopY - 0.01 * S;
        const skirt = makeMesh(
            `throne_arm_skirt_${tag}`,
            makeRecessedPanel(0.044 * S, skirtH, L.seatD * 0.70, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        );
        skirt.position.set(armX, L.apronTopY + skirtH * 0.5 - 0.005 * S, 0);
        seatGroup.add(skirt);
    }
    balusterGeo.dispose();
    voluteGeo.dispose();

    // 4. Towering Gothic Pointed-Arch Backrest, Rear Stiles, Velvet Pad & Back 3/4 Polish
    const backSpanH = L.backTopY - L.apronBotY;
    const archSpringY = backSpanH * 0.68;
    const halfBW = L.backW * 0.5;
    const ogivePts = [
        [-halfBW, 0],
        [halfBW, 0],
        [halfBW, archSpringY]
    ];
    for (let i = 1; i <= 4; i++) {
        const t = i / 5;
        const x = halfBW * Math.pow(1 - t, 1.35);
        const y = archSpringY + (backSpanH - archSpringY) * Math.sin(t * Math.PI * 0.5);
        ogivePts.push([x, y]);
    }
    ogivePts.push([0, backSpanH]);
    for (let i = 4; i >= 1; i--) {
        const t = i / 5;
        const x = -halfBW * Math.pow(1 - t, 1.35);
        const y = archSpringY + (backSpanH - archSpringY) * Math.sin(t * Math.PI * 0.5);
        ogivePts.push([x, y]);
    }
    ogivePts.push([-halfBW, archSpringY]);

    const backFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ogivePts, L.backThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2, smoothBevel: true
    }));
    const backFrame = markNamedPart(makeMesh('throne_backrest_frame', backFrameGeo, matWood));
    backFrame.position.set(0, L.apronBotY, L.backZ);
    backGroup.add(backFrame);

    // Velvet pointed-arch backrest cushion stepped cleanly forward (+Z)
    const padHalfW = halfBW * 0.78;
    const padBotY = L.seatTopY - 0.02 * S;
    const padSpanH = (L.backTopY - padBotY) * 0.84;
    const padSpringY = padSpanH * 0.66;
    const padPts = [
        [-padHalfW, 0],
        [padHalfW, 0],
        [padHalfW, padSpringY]
    ];
    for (let i = 1; i <= 4; i++) {
        const t = i / 5;
        const x = padHalfW * Math.pow(1 - t, 1.35);
        const y = padSpringY + (padSpanH - padSpringY) * Math.sin(t * Math.PI * 0.5);
        padPts.push([x, y]);
    }
    padPts.push([0, padSpanH]);
    for (let i = 4; i >= 1; i--) {
        const t = i / 5;
        const x = -padHalfW * Math.pow(1 - t, 1.35);
        const y = padSpringY + (padSpanH - padSpringY) * Math.sin(t * Math.PI * 0.5);
        padPts.push([x, y]);
    }
    padPts.push([-padHalfW, padSpringY]);

    const backPadGeo = makeBeveledExtrude(padPts, 0.052 * S, 0.020 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 3, smoothBevel: true
    });
    const backPad = markNamedPart(makeMesh('throne_backrest_cushion', backPadGeo, matVelvet));
    backPad.position.set(0, padBotY, L.backZ + L.backThick * 0.5 + 0.022 * S);
    backGroup.add(backPad);

    const backTuftZ = L.backZ + L.backThick * 0.5 + 0.044 * S;
    const backTufts = [
        [-0.12 * S, padBotY + padSpanH * 0.22], [0.12 * S, padBotY + padSpanH * 0.22],
        [0, padBotY + padSpanH * 0.42],
        [-0.12 * S, padBotY + padSpanH * 0.60], [0.12 * S, padBotY + padSpanH * 0.60],
        [0, padBotY + padSpanH * 0.76]
    ];
    for (const [idx, [tx, ty]] of backTufts.entries()) {
        const bTuft = makeMesh(`throne_back_tuft_${idx + 1}`, studGeo, matBrass);
        bTuft.rotation.x = Math.PI * 0.5;
        bTuft.position.set(tx, ty, backTuftZ);
        backGroup.add(bTuft);
    }
    studGeo.dispose();

    // Flanking Vertical Gothic Stiles & Turned Caps
    const stileH = L.backTopY - L.apronTopY - 0.16 * S;
    const stileCapGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0.008 * S],
        [0.036 * S, 0.055 * S],
        [0.044 * S, 0.095 * S],
        [0.024 * S, 0.145 * S],
        [0, 0.175 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stileX = sx * L.legInsetX;
        const stile = markNamedPart(makeMesh(
            `throne_back_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, stileH, L.stileW, 0.016 * S, 2, L.smooth)),
            matWood
        ));
        stile.position.set(stileX, L.apronTopY + stileH * 0.5 - 0.015 * S, L.backZ);
        const stileCap = makeMesh(`throne_stile_cap_${tag}`, stileCapGeo, matBrass);
        stileCap.position.set(stileX, L.apronTopY + stileH - 0.02 * S, L.backZ);
        backGroup.add(stile, stileCap);
    }
    stileCapGeo.dispose();

    // Front & Rear Heraldic Medallions + Back 3/4 Carved Wainscoting & Iron Straps
    const medallionGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0.004 * S],
        [L.rMedallion * 0.96, 0.022 * S],
        [L.rMedallion * 0.88, 0.026 * S],
        [0, 0.026 * S]
    ], 16);

    const frontBoss = markNamedPart(makeMesh('throne_front_crest_boss', medallionGeo, matBrass));
    frontBoss.rotation.x = Math.PI * 0.5;
    frontBoss.position.set(0, L.backTopY - 0.24 * S, L.backZ + L.backThick * 0.5 + 0.008 * S);
    backGroup.add(frontBoss);
    mountSurfaceDecal('throne_front_crest_decal', frontBoss, matCrestDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: backGroup
    });

    const rearPanelH = stileH * 0.82;
    const rearPanel = markNamedPart(makeMesh(
        'throne_rear_wainscot',
        makeRecessedPanel(L.backW * 0.74, rearPanelH, 0.032 * S, 0.034 * S, 0.016 * S, 0.006 * S),
        matWood
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.apronTopY + rearPanelH * 0.5 + 0.04 * S, L.backZ - L.backThick * 0.5 - 0.012 * S);
    backGroup.add(rearPanel);

    const rearStrapZ = L.backZ - L.backThick * 0.5 - 0.032 * S;
    for (const [idx, yRatio] of [0.28, 0.72].entries()) {
        const sy = L.apronTopY + rearPanelH * yRatio + 0.04 * S;
        const strap = makeMesh(
            `throne_rear_iron_strap_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.82, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matIron
        );
        strap.position.set(0, sy, rearStrapZ);
        backGroup.add(strap);
    }

    const rearBoss = markNamedPart(makeMesh('throne_rear_crest_boss', medallionGeo, matBrass));
    rearBoss.rotation.x = -Math.PI * 0.5;
    rearBoss.position.set(0, L.apronTopY + rearPanelH * 0.5 + 0.04 * S, L.backZ - L.backThick * 0.5 - 0.024 * S);
    backGroup.add(rearBoss);
    mountSurfaceDecal('throne_rear_crest_decal', rearBoss, matCrestDecal, [L.rMedallion * 1.56, L.rMedallion * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: backGroup
    });
    medallionGeo.dispose();

    // 5. Structure Knob 1: Cathedral Spire Crown & Gothic Tracery Arch Ribs
    if (hasSpireCrown) {
        const centralSpireGeo = makeLatheProfile([
            [0, 0],
            [0.056 * S, 0.012 * S],
            [0.042 * S, 0.075 * S],
            [0.052 * S, 0.115 * S],
            [0.028 * S, 0.22 * S],
            [0.012 * S, 0.34 * S],
            [0, 0.38 * S]
        ], 10);
        const centralSpire = markNamedPart(makeMesh('throne_crown_spire_center', centralSpireGeo, matBrass));
        centralSpire.position.set(0, L.backTopY - 0.02 * S, L.backZ);
        backGroup.add(centralSpire);
        centralSpireGeo.dispose();

        const crownGem = makeMesh('throne_crown_gem', makeRoundedBox(0.044 * S, 0.068 * S, 0.036 * S, 0.016 * S, 2, 2.2), matGlow);
        crownGem.position.set(0, L.backTopY + 0.055 * S, L.backZ + 0.036 * S);
        backGroup.add(crownGem);

        const sideSpireGeo = makeLatheProfile([
            [0, 0],
            [0.038 * S, 0.010 * S],
            [0.026 * S, 0.11 * S],
            [0.032 * S, 0.14 * S],
            [0.014 * S, 0.26 * S],
            [0, 0.29 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sSpire = makeMesh(`throne_crown_spire_${tag}`, sideSpireGeo, matIron);
            sSpire.position.set(sx * L.legInsetX, L.apronTopY + stileH + 0.12 * S, L.backZ);
            backGroup.add(sSpire);

            const ribPts = [
                [sx * L.legInsetX, L.apronTopY + stileH - 0.04 * S, L.backZ + 0.015 * S],
                [sx * L.legInsetX * 0.65, L.backTopY - 0.06 * S, L.backZ + 0.020 * S],
                [0, L.backTopY + 0.04 * S, L.backZ + 0.015 * S]
            ];
            const rib = makeMesh(`throne_tracery_rib_${tag}`, makeTaperedTube(ribPts, [0.020 * S, 0.018 * S, 0.016 * S], 12, 8), matIron);
            backGroup.add(rib);
        }
        sideSpireGeo.dispose();
    }

    // 6. Structure Knob 2: Twin Wrought-Iron Gothic Side Candle Sconces
    if (hasSideSconces) {
        const sconceY = L.apronTopY + stileH * 0.76;
        const dripPanGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0.008 * S],
            [0.058 * S, 0.022 * S],
            [0.052 * S, 0.030 * S],
            [0.024 * S, 0.018 * S],
            [0, 0.016 * S]
        ], 12);
        const candleGeo = makeLatheProfile([
            [0, 0],
            [L.rCandle, 0.004 * S],
            [L.rCandle * 0.96, 0.145 * S],
            [L.rCandle * 0.82, 0.155 * S],
            [0, 0.150 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0],
            [0.013 * S, 0.014 * S],
            [0.011 * S, 0.032 * S],
            [0, 0.056 * S]
        ], 8);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const mountX = sx * (L.legInsetX + L.stileW * 0.42);
            const panX = sx * (L.legInsetX + 0.18 * S);
            const panZ = L.backZ + 0.10 * S;

            const bracketPts = [
                [mountX - sx * 0.015 * S, sconceY - 0.04 * S, L.backZ],
                [sx * (L.legInsetX + 0.12 * S), sconceY - 0.07 * S, L.backZ + 0.04 * S],
                [panX, sconceY, panZ]
            ];
            const bracket = markNamedPart(makeMesh(`throne_sconce_arm_${tag}`, makeTaperedTube(bracketPts, [0.015 * S, 0.013 * S, 0.012 * S], 12, 8), matIron));
            const pan = makeMesh(`throne_sconce_pan_${tag}`, dripPanGeo, matBrass);
            pan.position.set(panX, sconceY - 0.004 * S, panZ);
            const candle = makeMesh(`throne_sconce_candle_${tag}`, candleGeo, matWax);
            candle.position.set(panX, sconceY + 0.012 * S, panZ);
            const flame = makeMesh(`throne_sconce_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(panX, sconceY + 0.162 * S, panZ);
            backGroup.add(bracket, pan, candle, flame);
        }
        dripPanGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();
    }

    // 7. Standard Ergonomic Socket & Split Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.03 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addAutoCollider(seatGroup, { name: 'col_throne_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_throne_back', type: 'box', parentNode: animGroup, layer: 'prop' });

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