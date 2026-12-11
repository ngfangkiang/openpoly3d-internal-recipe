// Asset: vip_velvet_sofa_booth | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'vip_velvet_sofa_booth',
    name: 'VIP Velvet Sofa Booth',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lounge_seating', 'vip_booth', 'surface_placement'],
    sceneTags: ['sofa', 'booth', 'velvet', 'vip', 'lounge', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_brass', options: ['crimson_brass', 'emerald_gold', 'midnight_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        hasBackSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson VIP Alcove', values: { colorway: 'crimson_brass', accentColor: '', boothWidth: 2.10, hasSideWings: true, hasBackSconces: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Emerald Banquette', values: { colorway: 'emerald_gold', accentColor: '', boothWidth: 1.70, hasSideWings: false, hasBackSconces: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Midnight Suite', values: { colorway: 'midnight_rose', accentColor: '', boothWidth: 2.50, hasSideWings: true, hasBackSconces: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Lounge', values: { colorway: 'crimson_brass', accentColor: '#FF9E2C', boothWidth: 2.30, hasSideWings: true, hasBackSconces: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Straight Banquette', values: { colorway: 'emerald_gold', accentColor: '#FFD56B', boothWidth: 1.90, hasSideWings: false, hasBackSconces: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['marble_lounge_table', 'brass_velvet_stanchion', 'art_deco_cocktail_bar', 'vintage_floor_candelabra'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_brass', 'emerald_gold', 'midnight_rose'], 'crimson_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 1.70, 2.50, 2.10);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const hasBackSconces = options.hasBackSconces !== undefined ? Boolean(options.hasBackSconces) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, hasSideWings, hasBackSconces, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_brass: { velvet: '#8C1D2C', velvetDeep: '#5C101B', wood: '#3D2518', brass: '#D4A24C', metal: '#2A2D34', glow: '#FF9E2C', glass: '#FFE8C2' },
        emerald_gold: { velvet: '#1A5E48', velvetDeep: '#103D2E', wood: '#4A2F1D', brass: '#DFB15B', metal: '#262B30', glow: '#FFD56B', glass: '#FFF2CC' },
        midnight_rose: { velvet: '#27345C', velvetDeep: '#1A223D', wood: '#2E2228', brass: '#D69A82', metal: '#252832', glow: '#FF7EB6', glass: '#FFE0EE' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boothW: boothWidth * S,
        boothD: 0.86 * S,
        boothH: 1.18 * S,
        footH: 0.065 * S,
        plinthY: 0.05 * S,
        plinthH: 0.21 * S,
        seatDeckH: 0.07 * S,
        cushionH: 0.14 * S,
        seatY: 0.45 * S,
        backThick: 0.16 * S,
        armW: 0.17 * S,
        armH: 0.64 * S,
        wingLen: 0.56 * S,
        wingW: 0.54 * S,
        wingBackH: 0.94 * S,
        rFoot: 0.032 * S,
        rBolster: 0.072 * S,
        rCrest: 0.022 * S,
        rGlobe: 0.068 * S,
        hasSideWings,
        hasBackSconces
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matVelvet = makeMat('mat_booth_velvet', 'primary_surface', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matVelvetDeep = makeMat('mat_booth_velvet_deep', 'cloth_accent', {
        color: pal.velvetDeep, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMetal = makeMat('mat_booth_dark_metal', 'secondary_trim', {
        color: pal.metal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalVipMat = makeCanvasDecal('decal_vip_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#241812';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB15B';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F2CA78';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V.I.P.', w * 0.5, h * 0.42, w - 90);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('LOUNGE BOOTH 01', w * 0.5, h * 0.74, w - 90);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_velvet) matByName.mat_booth_velvet.color.set(p.velvet);
        if (matByName.mat_booth_velvet_deep) matByName.mat_booth_velvet_deep.color.set(p.velvetDeep);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_glass) matByName.mat_booth_glass.color.set(p.glass);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.25);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    const mainGroup = makeGroup('booth_main_body');
    animGroup.add(mainGroup);

    const backZ = -L.boothD * 0.5;
    const frontZ = L.boothD * 0.5;

    // 1. Turned brass feet & dark walnut plinth base
    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.72, 0],
        [L.rFoot * 0.85, L.footH * 0.35],
        [L.rFoot * 1.05, L.footH * 0.85],
        [L.rFoot * 1.12, L.footH + 0.025 * S],
        [0, L.footH + 0.025 * S]
    ], 10);
    const footXs = [-L.boothW * 0.44, 0, L.boothW * 0.44];
    const footZs = [backZ + 0.10 * S, frontZ - 0.10 * S];
    for (let xi = 0; xi < footXs.length; xi++) {
        for (let zi = 0; zi < footZs.length; zi++) {
            const foot = makeMesh(`booth_foot_${xi}_${zi}`, footGeo, matBrass);
            foot.position.set(footXs[xi], 0, footZs[zi]);
            mainGroup.add(foot);
        }
    }

    const plinthCenterY = L.plinthY + L.plinthH * 0.5;
    const basePlinth = markNamedPart(makeMesh(
        'booth_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, L.plinthH, L.boothD, 0.018 * S, 2, smooth)),
        matWood
    ));
    basePlinth.position.set(0, plinthCenterY, 0);
    mainGroup.add(basePlinth);

    const kickH = 0.055 * S;
    const brassKick = markNamedPart(makeMesh(
        'booth_brass_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.016 * S, kickH, L.boothD + 0.016 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    brassKick.position.set(0, L.plinthY + kickH * 0.5 + 0.012 * S, 0);
    mainGroup.add(brassKick);

    const underGlow = makeMesh(
        'booth_under_glow_front',
        makeRoundedBox(L.boothW * 0.84, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matGlow,
        false
    );
    underGlow.position.set(0, L.plinthY + 0.004 * S, frontZ - 0.025 * S);
    mainGroup.add(underGlow);

    // 2. Upholstered seat deck & 3 plump velvet seat cushions
    const deckY = L.plinthY + L.plinthH + L.seatDeckH * 0.5 - 0.01 * S;
    const seatDeck = markNamedPart(makeMesh(
        'booth_seat_deck',
        makeRoundedBox(L.boothW - 0.02 * S, L.seatDeckH, L.boothD - 0.02 * S, 0.020 * S, 2, 2.3),
        matVelvetDeep
    ));
    seatDeck.position.set(0, deckY, 0);
    mainGroup.add(seatDeck);

    const frontPiping = makeMesh(
        'booth_front_brass_trim',
        makeRoundedBox(L.boothW - 0.06 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    frontPiping.position.set(0, L.plinthY + L.plinthH + 0.004 * S, frontZ + 0.002 * S);
    mainGroup.add(frontPiping);

    const innerSeatW = L.boothW - L.armW * 2 - 0.02 * S;
    const cushionCount = 3;
    const cushionGap = 0.014 * S;
    const singleCushionW = (innerSeatW - cushionGap * (cushionCount - 1)) / cushionCount;
    const cushionD = L.boothD - L.backThick - 0.02 * S;
    const cushionCenterY = L.seatY - L.cushionH * 0.5;
    const cushionCenterZ = backZ + L.backThick + cushionD * 0.5 + 0.01 * S;

    for (let i = 0; i < cushionCount; i++) {
        const cx = -innerSeatW * 0.5 + singleCushionW * 0.5 + i * (singleCushionW + cushionGap);
        const cushion = markNamedPart(makeMesh(
            `booth_seat_cushion_${i}`,
            makeRoundedBox(singleCushionW, L.cushionH, cushionD, 0.055 * S, 3, 2.15),
            matVelvet
        ));
        cushion.position.set(cx, cushionCenterY, cushionCenterZ);
        mainGroup.add(cushion);
    }

    // 3. Sculpted high-back walnut shell + channel-tufted velvet backrest flutes
    const backShellH = L.boothH - L.plinthY - 0.04 * S;
    const backShell = markNamedPart(makeMesh(
        'booth_back_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, backShellH, L.backThick, 0.026 * S, 2, 2.4)),
        matWood
    ));
    backShell.position.set(0, L.plinthY + 0.04 * S + backShellH * 0.5, backZ + L.backThick * 0.5);
    mainGroup.add(backShell);

    const fluteCount = boothWidth >= 2.2 ? 9 : 7;
    const fluteAreaW = L.boothW - 0.14 * S;
    const fluteW = fluteAreaW / fluteCount;
    const fluteH = L.boothH - L.seatY + 0.04 * S;
    const fluteD = 0.13 * S;
    const fluteCenterY = L.seatY + fluteH * 0.5 - 0.05 * S;
    const fluteCenterZ = backZ + L.backThick + fluteD * 0.35;

    for (let i = 0; i < fluteCount; i++) {
        const fx = -fluteAreaW * 0.5 + fluteW * 0.5 + i * fluteW;
        const flute = makeMesh(
            `booth_back_flute_${i}`,
            makeRoundedBox(fluteW * 0.94, fluteH, fluteD, Math.min(fluteW * 0.42, 0.058 * S), 3, 2.1),
            matVelvet
        );
        flute.position.set(fx, fluteCenterY, fluteCenterZ);
        flute.rotation.x = -0.09;
        mainGroup.add(flute);
    }

    const lumbarRoll = makeMesh(
        'booth_lumbar_piping',
        makeRoundedBox(fluteAreaW, 0.055 * S, 0.075 * S, 0.024 * S, 2, 2.2),
        matVelvetDeep
    );
    lumbarRoll.position.set(0, L.seatY + 0.015 * S, fluteCenterZ + 0.025 * S);
    mainGroup.add(lumbarRoll);

    // Arched top brass crest rail
    const crestPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const x = (t - 0.5) * (L.boothW - 0.08 * S);
        const arch = Math.sin(t * Math.PI) * 0.055 * S;
        crestPts.push([x, L.boothH + arch, backZ + L.backThick * 0.52]);
    }
    const crestRail = markNamedPart(makeMesh(
        'booth_brass_crest_rail',
        makeTaperedTube(crestPts, L.rCrest, 16, 8, { capEnds: true }),
        matBrass
    ));
    mainGroup.add(crestRail);

    // Rear wainscoting panels & brass pilasters for rich BACK 3/4 view
    const rearPanelW = (L.boothW - 0.24 * S) * 0.5;
    const rearPanelH = backShellH * 0.64;
    const rearPanelY = L.plinthY + L.plinthH + rearPanelH * 0.5 + 0.06 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearPanel = markNamedPart(makeMesh(
            `booth_rear_wainscot_${tag}`,
            makeRecessedPanel(rearPanelW, rearPanelH, 0.036 * S, 0.045 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }),
            matWood
        ));
        rearPanel.position.set(sgn * (rearPanelW * 0.5 + 0.035 * S), rearPanelY, backZ - 0.012 * S);
        mainGroup.add(rearPanel);
    }

    const pilasterXs = [-L.boothW * 0.48, 0, L.boothW * 0.48];
    for (let i = 0; i < pilasterXs.length; i++) {
        const pilaster = makeMesh(
            `booth_rear_pilaster_${i}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, backShellH * 0.88, 0.028 * S, 0.008 * S, 2, 2.5)),
            matBrass
        );
        pilaster.position.set(pilasterXs[i], L.plinthY + 0.06 * S + backShellH * 0.44, backZ - 0.010 * S);
        mainGroup.add(pilaster);
    }

    const rearVent = makeMesh(
        'booth_rear_service_grille',
        makeRecessedPanel(L.boothW * 0.42, 0.11 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matMetal
    );
    rearVent.position.set(0, L.plinthY + L.plinthH * 0.55, backZ - 0.010 * S);
    mainGroup.add(rearVent);

    // 4. Sculpted armrests (or full U-shaped side wings when hasSideWings is active)
    const bolsterGeo = makeLatheProfile([
        [0, 0],
        [L.rBolster * 0.88, 0.012 * S],
        [L.rBolster, 0.04 * S],
        [L.rBolster, L.boothD - 0.08 * S],
        [L.rBolster * 0.88, L.boothD - 0.052 * S],
        [0, L.boothD - 0.04 * S]
    ], 12);

    const wingGroups = { l: null, r: null };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.boothW * 0.5 - L.armW * 0.5);

        const armBase = markNamedPart(makeMesh(
            `booth_arm_base_${tag}`,
            makeRoundedBox(L.armW, L.armH - L.plinthY - L.plinthH, L.boothD - 0.04 * S, 0.022 * S, 2, 2.3),
            matVelvetDeep
        ));
        armBase.position.set(armX, L.plinthY + L.plinthH + (L.armH - L.plinthY - L.plinthH) * 0.5 - 0.01 * S, 0.01 * S);
        mainGroup.add(armBase);

        const bolster = makeMesh(`booth_arm_bolster_${tag}`, bolsterGeo, matVelvet);
        bolster.rotation.x = Math.PI * 0.5;
        bolster.position.set(armX, L.armH, backZ + 0.03 * S);
        mainGroup.add(bolster);

        const armFrontCap = makeMesh(
            `booth_arm_brass_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW * 0.82, 0.026 * S, 0.14 * S, 0.008 * S, 2, 2.5)),
            matBrass
        );
        armFrontCap.position.set(armX, L.armH + L.rBolster * 0.82, frontZ - 0.12 * S);
        mainGroup.add(armFrontCap);

        const outerSidePanel = makeMesh(
            `booth_outer_side_panel_${tag}`,
            makeRecessedPanel(0.032 * S, L.armH - L.plinthY - 0.08 * S, L.boothD - 0.18 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        outerSidePanel.position.set(sgn * (L.boothW * 0.5 + 0.008 * S), L.plinthY + (L.armH - L.plinthY) * 0.5, 0);
        mainGroup.add(outerSidePanel);

        if (hasSideWings) {
            const wGrp = makeGroup(`booth_wing_${tag}`);
            animGroup.add(wGrp);
            wingGroups[tag] = wGrp;

            const wingCenterX = sgn * (L.boothW * 0.5 - L.wingW * 0.5);
            const wingCenterZ = frontZ + L.wingLen * 0.5 - 0.02 * S;
            const wingFrontZ = frontZ + L.wingLen - 0.02 * S;

            const wFootFront = makeMesh(`booth_wing_foot_f_${tag}`, footGeo, matBrass);
            wFootFront.position.set(wingCenterX + sgn * (L.wingW * 0.34), 0, wingFrontZ - 0.08 * S);
            const wFootInner = makeMesh(`booth_wing_foot_i_${tag}`, footGeo, matBrass);
            wFootInner.position.set(wingCenterX - sgn * (L.wingW * 0.34), 0, wingFrontZ - 0.08 * S);
            wGrp.add(wFootFront, wFootInner);

            const wPlinth = markNamedPart(makeMesh(
                `booth_wing_plinth_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.plinthH, L.wingLen + 0.04 * S, 0.018 * S, 2, smooth)),
                matWood
            ));
            wPlinth.position.set(wingCenterX, plinthCenterY, wingCenterZ);
            wGrp.add(wPlinth);

            const wKick = makeMesh(
                `booth_wing_kick_${tag}`,
                makeRoundedBox(L.wingW + 0.014 * S, kickH, L.wingLen + 0.052 * S, 0.008 * S, 2, 2.5),
                matBrass
            );
            wKick.position.set(wingCenterX, L.plinthY + kickH * 0.5 + 0.012 * S, wingCenterZ);
            wGrp.add(wKick);

            const wGlow = makeMesh(
                `booth_wing_glow_${tag}`,
                makeRoundedBox(0.018 * S, 0.014 * S, L.wingLen * 0.78, 0.005 * S, 1, 2.5),
                matGlow,
                false
            );
            wGlow.position.set(wingCenterX - sgn * (L.wingW * 0.45), L.plinthY + 0.004 * S, wingCenterZ);
            wGrp.add(wGlow);

            const wCushionW = L.wingW - L.armW * 0.85;
            const wCushion = markNamedPart(makeMesh(
                `booth_wing_cushion_${tag}`,
                makeRoundedBox(wCushionW, L.cushionH + L.seatDeckH * 0.6, L.wingLen - 0.04 * S, 0.055 * S, 3, 2.15),
                matVelvet
            ));
            wCushion.position.set(wingCenterX - sgn * (L.armW * 0.36), L.seatY - (L.cushionH + L.seatDeckH * 0.6) * 0.5, wingCenterZ);
            wGrp.add(wCushion);

            const wWallX = sgn * (L.boothW * 0.5 - L.backThick * 0.5);
            const wWallH = L.wingBackH - L.plinthY - 0.04 * S;
            const wBackWall = markNamedPart(makeMesh(
                `booth_wing_shell_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.backThick, wWallH, L.wingLen + 0.04 * S, 0.024 * S, 2, 2.4)),
                matWood
            ));
            wBackWall.position.set(wWallX, L.plinthY + 0.04 * S + wWallH * 0.5, wingCenterZ);
            wGrp.add(wBackWall);

            const wOuterWainscot = makeMesh(
                `booth_wing_wainscot_${tag}`,
                makeRecessedPanel(0.032 * S, wWallH * 0.72, L.wingLen * 0.74, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matWood
            );
            wOuterWainscot.position.set(sgn * (L.boothW * 0.5 + 0.008 * S), L.plinthY + L.plinthH + wWallH * 0.36, wingCenterZ);
            wGrp.add(wOuterWainscot);

            const wFluteCount = 3;
            const wFluteLen = (L.wingLen - 0.08 * S) / wFluteCount;
            const wFluteH = L.wingBackH - L.seatY + 0.02 * S;
            for (let fi = 0; fi < wFluteCount; fi++) {
                const fz = frontZ + 0.04 * S + wFluteLen * 0.5 + fi * wFluteLen;
                const wFlute = makeMesh(
                    `booth_wing_flute_${tag}_${fi}`,
                    makeRoundedBox(0.11 * S, wFluteH, wFluteLen * 0.92, 0.042 * S, 3, 2.1),
                    matVelvet
                );
                wFlute.position.set(wWallX - sgn * (L.backThick * 0.5 + 0.035 * S), L.seatY + wFluteH * 0.5 - 0.04 * S, fz);
                wFlute.rotation.z = sgn * 0.08;
                wGrp.add(wFlute);
            }

            const postGeo = makeLatheProfile([
                [0, 0],
                [0.036 * S, 0],
                [0.028 * S, 0.04 * S],
                [0.024 * S, L.wingBackH - L.plinthY - 0.06 * S],
                [0.038 * S, L.wingBackH - L.plinthY],
                [0.042 * S, L.wingBackH - L.plinthY + 0.04 * S],
                [0, L.wingBackH - L.plinthY + 0.075 * S]
            ], 12);
            const cornerPost = markNamedPart(makeMesh(`booth_wing_post_${tag}`, postGeo, matBrass));
            cornerPost.position.set(wWallX, L.plinthY + 0.02 * S, wingFrontZ - 0.02 * S);
            wGrp.add(cornerPost);
            postGeo.dispose();
        }
    }
    footGeo.dispose();
    bolsterGeo.dispose();

    // 5. VIP Brass Crest Plaque, Twin Art-Deco Sconces & Velvet Throw Pillows
    if (hasBackSconces) {
        const plaqueFrame = markNamedPart(makeMesh(
            'booth_vip_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.036 * S, 0.012 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, backShell, '+z', -0.008 * S, [0, backShellH * 0.42, 0], mainGroup);
        mountSurfaceDecal('booth_vip_plaque_decal', plaqueFrame, decalVipMat, [0.31 * S, 0.125 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: false
        });

        const globeGeo = makeLatheProfile([
            [0, 0],
            [L.rGlobe * 0.55, 0.008 * S],
            [L.rGlobe, L.rGlobe * 0.95],
            [L.rGlobe * 0.88, L.rGlobe * 1.75],
            [L.rGlobe * 0.42, L.rGlobe * 2.10],
            [0, L.rGlobe * 2.18]
        ], 12);
        const plateGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.048 * S, 0.018 * S],
            [0, 0.022 * S]
        ], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.boothW * 0.42);
            const sy = L.boothH - 0.12 * S;
            const sz = backZ + L.backThick + 0.01 * S;

            const backplate = makeMesh(`booth_sconce_plate_${tag}`, plateGeo, matBrass);
            backplate.rotation.x = Math.PI * 0.5;
            backplate.position.set(sx, sy, sz);
            mainGroup.add(backplate);

            const armPts = [
                [sx, sy, sz + 0.01 * S],
                [sx, sy - 0.03 * S, sz + 0.09 * S],
                [sx, sy + 0.03 * S, sz + 0.13 * S]
            ];
            const sconceArm = makeMesh(`booth_sconce_arm_${tag}`, makeTaperedTube(armPts, 0.012 * S, 10, 8, { capEnds: true }), matBrass);
            mainGroup.add(sconceArm);

            const globe = markNamedPart(makeMesh(`booth_sconce_globe_${tag}`, globeGeo, matGlass, false));
            globe.position.set(sx, sy + 0.025 * S, sz + 0.13 * S);
            mainGroup.add(globe);

            const filament = makeMesh(`booth_sconce_bulb_${tag}`, new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
            filament.position.set(sx, sy + 0.088 * S, sz + 0.13 * S);
            mainGroup.add(filament);

            // Plush corner velvet throw pillow with organic micro-tilt
            const tiltJitter = (rand() - 0.5) * 0.08;
            const pillow = markNamedPart(makeMesh(
                `booth_throw_pillow_${tag}`,
                makeRoundedBox(0.32 * S, 0.30 * S, 0.12 * S, 0.052 * S, 3, 2.05),
                matVelvetDeep
            ));
            pillow.position.set(
                sgn * (innerSeatW * 0.41),
                L.seatY + 0.135 * S,
                fluteCenterZ + 0.11 * S
            );
            pillow.rotation.set(-0.24 + tiltJitter, -sgn * 0.46, sgn * 0.12);
            mainGroup.add(pillow);

            const button = makeMesh(`booth_pillow_button_${tag}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
            button.position.set(0, 0, 0.058 * S);
            pillow.add(button);
        }
        globeGeo.dispose();
        plateGeo.dispose();
    }

    // 6. Standard Ergonomic Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, cushionCenterZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [singleCushionW + cushionGap, L.seatY, cushionCenterZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-(singleCushionW + cushionGap), L.seatY, cushionCenterZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cup_slot', animGroup, [-(L.boothW * 0.5 - L.armW * 0.5), L.armH + L.rBolster * 0.96, frontZ - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(mainGroup, { name: 'col_booth_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasSideWings && wingGroups.l && wingGroups.r) {
        addAutoCollider(wingGroups.l, { name: 'col_booth_wing_l', type: 'box', parentNode: animGroup, layer: 'prop' });
        addAutoCollider(wingGroups.r, { name: 'col_booth_wing_r', type: 'box', parentNode: animGroup, layer: 'prop' });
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