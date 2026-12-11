// Asset: royal_throne_chair | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'royal_throne_chair',
    name: 'Royal Throne Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'royal_furniture', 'focal_chair'],
    sceneTags: ['throne', 'chair', 'royal', 'furniture', 'seating', 'gilded', 'velvet', 'palace', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gold', options: ['crimson_gold', 'sapphire_silver', 'emerald_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.58, min: 1.32, max: 1.85, step: 0.10 },
        hasCandelabra: { type: 'boolean', group: 'structure', default: true },
        hasFootstool: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Sovereign Throne', values: { colorway: 'crimson_gold', accentColor: '', backHeight: 1.58, hasCandelabra: true, hasFootstool: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Noble Council Chair', values: { colorway: 'sapphire_silver', accentColor: '', backHeight: 1.32, hasCandelabra: false, hasFootstool: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Imperial Dais Throne', values: { colorway: 'crimson_gold', accentColor: '', backHeight: 1.85, hasCandelabra: true, hasFootstool: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Obsidian Throne', values: { colorway: 'emerald_obsidian', accentColor: '#FF9E2C', backHeight: 1.65, hasCandelabra: true, hasFootstool: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sapphire Regency Seat', values: { colorway: 'sapphire_silver', accentColor: '#00E5FF', backHeight: 1.50, hasCandelabra: false, hasFootstool: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_dais_carpet', 'gilded_palace_candelabra', 'carved_heraldic_banner', 'sovereign_council_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gold', 'sapphire_silver', 'emerald_obsidian'], 'crimson_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.32, 1.85, 1.58);
    const hasCandelabra = options.hasCandelabra !== undefined ? Boolean(options.hasCandelabra) : true;
    const hasFootstool = options.hasFootstool !== undefined ? Boolean(options.hasFootstool) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasCandelabra, hasFootstool, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gold: {
            wood: '#5E3320', velvet: '#9E1F2E', velvetDeep: '#6E1420',
            metal: '#D8A648', darkMetal: '#4A3623', wax: '#FFF3DC',
            gem: '#FF3B5C', glow: '#FF9E2C'
        },
        sapphire_silver: {
            wood: '#3E3642', velvet: '#214D9C', velvetDeep: '#16336B',
            metal: '#C4CED9', darkMetal: '#37414E', wax: '#F2F6FA',
            gem: '#38B6FF', glow: '#66E0FF'
        },
        emerald_obsidian: {
            wood: '#2B282E', velvet: '#1D6B4A', velvetDeep: '#124530',
            metal: '#CFA049', darkMetal: '#262B32', wax: '#F7ECD5',
            gem: '#2EE6A6', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatH = 0.46 * S;
    const seatW = 0.78 * S;
    const seatD = 0.68 * S;
    const apronH = 0.11 * S;
    const apronTopY = seatH - 0.065 * S;
    const apronCenterY = apronTopY - apronH * 0.5;
    const backTopY = backHeight * S;
    const legX = seatW * 0.5 - 0.068 * S;
    const legZFront = seatD * 0.5 - 0.068 * S;
    const legZBack = -seatD * 0.5 + 0.068 * S;
    const armY = seatH + 0.25 * S;

    const L = strictLayout({
        S, seatH, seatW, seatD, apronH, apronTopY, apronCenterY,
        legH: apronTopY + 0.016 * S,
        legX, legZFront, legZBack,
        stileX: legX,
        armY,
        backTopY,
        backSpanH: backTopY - seatH,
        backThick: 0.072 * S,
        cushionW: seatW - 0.07 * S,
        cushionH: 0.088 * S,
        cushionD: seatD - 0.08 * S,
        stretcherY: 0.145 * S,
        stoolW: 0.46 * S,
        stoolH: 0.22 * S,
        stoolD: 0.34 * S,
        stoolZ: seatD * 0.5 + 0.29 * S,
        hasCandelabra,
        hasFootstool
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const matWood = makeMat('mat_throne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.87, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matVelvetTrim = makeMat('mat_throne_velvet_deep', 'secondary_trim', {
        color: pal.velvetDeep, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_throne_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWax = makeMat('mat_throne_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.48, metalness: 0.01
    });
    const matGem = makeMat('mat_throne_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_throne_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvetDeep, primaryColor: pal.metal, accentColor: pal.wax
        });
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.42);
        ctx.lineTo(w * 0.36, h * 0.25);
        ctx.lineTo(w * 0.44, h * 0.36);
        ctx.lineTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.56, h * 0.36);
        ctx.lineTo(w * 0.64, h * 0.25);
        ctx.lineTo(w * 0.70, h * 0.42);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512, roughness: 0.38, metalness: 0.28, clipCircle: true, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_velvet_deep) matByName.mat_throne_velvet_deep.color.set(p.velvetDeep);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.metal);
        if (matByName.mat_throne_dark_metal) matByName.mat_throne_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_throne_wax) matByName.mat_throne_wax.color.set(p.wax);
        if (matByName.mat_throne_gem) {
            matByName.mat_throne_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_throne_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_throne_gem, g, 1.45);
        }
    });

    const throneBody = makeGroup('throne_chair_body');
    animGroup.add(throneBody);

    // 1. Turned Legs, Gilded Ferrules & H-Stretcher Frame
    const rSeg = lodSeg(12, 8);
    const legGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.028 * S], [0.024 * S, 0.055 * S],
        [0.034 * S, 0.125 * S], [0.042 * S, 0.165 * S], [0.030 * S, 0.215 * S],
        [0.040 * S, 0.305 * S], [0.044 * S, L.legH], [0, L.legH]
    ], rSeg);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.029 * S, 0], [0.035 * S, 0.032 * S], [0.027 * S, 0.062 * S], [0, 0.062 * S]
    ], rSeg);
    const legRingGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0.008 * S], [0.046 * S, 0.022 * S], [0, 0.030 * S]
    ], rSeg);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz > 0 ? L.legZFront : L.legZBack;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`throne_ferrule_${tag}`, ferruleGeo, matGold);
            ferrule.position.set(lx, 0, lz);
            const collar = makeMesh(`throne_leg_collar_${tag}`, legRingGeo, matGold);
            collar.position.set(lx, L.stretcherY - 0.015 * S, lz);
            throneBody.add(leg, ferrule, collar);
        }
        makeStrutBetween(
            `throne_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legX, L.stretcherY, L.legZBack],
            [sx * L.legX, L.stretcherY, L.legZFront],
            0.018 * S, matWood, { parent: throneBody, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'throne_stretcher_cross',
        [-L.legX, L.stretcherY, 0.0],
        [L.legX, L.stretcherY, 0.0],
        0.017 * S, matWood, { parent: throneBody, embed: 0.018 * S }
    );
    const stretcherBoss = makeMesh(
        'throne_stretcher_boss',
        makeLatheProfile([[0, -0.022 * S], [0.034 * S, -0.010 * S], [0.038 * S, 0.010 * S], [0.022 * S, 0.034 * S], [0, 0.048 * S]], rSeg),
        matGold
    );
    stretcherBoss.position.set(0, L.stretcherY, 0);
    throneBody.add(stretcherBoss);
    legGeo.dispose(); ferruleGeo.dispose(); legRingGeo.dispose();

    // 2. Carved Seat Apron, Seat Deck & Plump Tufted Velvet Cushion
    const frontApron = markNamedPart(makeMesh(
        'throne_apron_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.05 * S, L.apronH, 0.056 * S, 0.012 * S, 2, smoothVal)),
        matWood
    ));
    frontApron.position.set(0, L.apronCenterY, L.legZFront);

    const frontApronTrim = makeMesh(
        'throne_apron_front_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.15 * S, 0.026 * S, 0.020 * S, 0.008 * S, 2, smoothVal)),
        matGold
    );
    frontApronTrim.position.set(0, L.apronCenterY, L.legZFront + 0.028 * S);

    const backApron = makeMesh(
        'throne_apron_back',
        makeRoundedBox(L.seatW - 0.05 * S, L.apronH, 0.054 * S, 0.012 * S, 2, smoothVal),
        matWood
    );
    backApron.position.set(0, L.apronCenterY, L.legZBack);
    throneBody.add(frontApron, frontApronTrim, backApron);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `throne_apron_side_${tag}`,
            makeRoundedBox(0.052 * S, L.apronH - 0.008 * S, L.seatD - 0.14 * S, 0.010 * S, 2, smoothVal),
            matWood
        );
        sideApron.position.set(sx * L.legX, L.apronCenterY, 0);
        throneBody.add(sideApron);
    }

    const seatDeck = markNamedPart(makeMesh(
        'throne_seat_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.02 * S, 0.036 * S, L.seatD + 0.02 * S, 0.014 * S, 2, smoothVal)),
        matWood
    ));
    seatDeck.position.set(0, L.apronTopY + 0.010 * S, 0);

    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.038 * S, 3, 2.2),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatH - L.cushionH * 0.46, 0.018 * S);
    throneBody.add(seatDeck, seatCushion);

    const pipeX = L.cushionW * 0.47;
    const pipeZ = L.cushionD * 0.47;
    const pipeY = L.seatH - 0.052 * S;
    const cushionPiping = makeMesh(
        'throne_seat_piping',
        makeTaperedTube([
            [-pipeX, pipeY, -pipeZ + 0.018 * S],
            [pipeX, pipeY, -pipeZ + 0.018 * S],
            [pipeX, pipeY, pipeZ + 0.018 * S],
            [-pipeX, pipeY, pipeZ + 0.018 * S]
        ], 0.009 * S, 24, 8, { closed: true, profile: 'round' }),
        matGold
    );
    throneBody.add(cushionPiping);

    const tuftGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const tx of [-0.17 * S, 0, 0.17 * S]) {
        for (const tz of [-0.11 * S, 0.12 * S]) {
            const tuft = makeMesh(`throne_seat_tuft_${tx >= 0 ? 'p' : 'n'}_${tz >= 0 ? 'f' : 'b'}`, tuftGeo, matGold);
            tuft.scale.set(1.0, 0.55, 1.0);
            tuft.position.set(tx, L.seatH + 0.001 * S, tz + 0.02 * S);
            throneBody.add(tuft);
        }
    }

    // 3. Sculpted Armrests, Baluster Posts, Modesty Panels & Scroll Terminals
    const armPostH = L.armY - L.apronTopY + 0.012 * S;
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.030 * S], [0.026 * S, 0.075 * S],
        [0.036 * S, armPostH * 0.52], [0.025 * S, armPostH * 0.78],
        [0.038 * S, armPostH], [0, armPostH]
    ], rSeg);
    const scrollCapGeo = makeLatheProfile([
        [0, -0.036 * S], [0.044 * S, -0.028 * S], [0.048 * S, 0], [0.044 * S, 0.028 * S], [0, 0.036 * S]
    ], rSeg);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * L.stileX;

        const armPost = markNamedPart(makeMesh(`throne_arm_post_${tag}`, armPostGeo, matWood));
        armPost.position.set(ax, L.apronTopY - 0.008 * S, L.legZFront - 0.012 * S);

        const armRail = markNamedPart(makeMesh(
            `throne_arm_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, L.seatD - 0.02 * S, 0.016 * S, 2, smoothVal)),
            matWood
        ));
        armRail.position.set(ax, L.armY, 0.01 * S);

        const armPad = makeMesh(
            `throne_arm_pad_${tag}`,
            makeRoundedBox(0.064 * S, 0.030 * S, L.seatD * 0.62, 0.014 * S, 2, 2.2),
            matVelvet
        );
        armPad.position.set(ax, L.armY + 0.026 * S, -0.02 * S);

        const scrollCap = makeMesh(`throne_arm_scroll_${tag}`, scrollCapGeo, matGold);
        scrollCap.rotation.z = Math.PI * 0.5;
        scrollCap.position.set(ax, L.armY - 0.002 * S, L.legZFront + 0.048 * S);

        const sidePanel = makeMesh(
            `throne_arm_panel_${tag}`,
            makeRecessedPanel(0.034 * S, armPostH - 0.06 * S, L.seatD - 0.24 * S, 0.022 * S, 0.012 * S, 0.005 * S, {
                face: sx > 0 ? '+x' : '-x'
            }),
            matWood
        );
        sidePanel.position.set(ax, L.apronTopY + armPostH * 0.5, 0);

        throneBody.add(armPost, armRail, armPad, scrollCap, sidePanel);
    }
    armPostGeo.dispose(); scrollCapGeo.dispose();

    // 4. Tall Cathedral-Arch Backrest, Twin Stiles, Finials & Tufted Upholstery
    const stileH = L.backTopY - L.apronTopY - 0.14 * S;
    const stileGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.044 * S, 0.06 * S], [0.036 * S, stileH * 0.45],
        [0.042 * S, stileH * 0.52], [0.034 * S, stileH * 0.92], [0.042 * S, stileH], [0, stileH]
    ], rSeg);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0.012 * S], [0.028 * S, 0.034 * S],
        [0.048 * S, 0.088 * S], [0.030 * S, 0.135 * S], [0.012 * S, 0.168 * S], [0, 0.180 * S]
    ], rSeg);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`throne_back_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx * L.stileX, L.apronTopY, L.legZBack);
        const finial = makeMesh(`throne_back_finial_${tag}`, finialGeo, matGold);
        finial.position.set(sx * L.stileX, L.apronTopY + stileH - 0.006 * S, L.legZBack);
        throneBody.add(stile, finial);
    }
    stileGeo.dispose(); finialGeo.dispose();

    const archHalfW = L.stileX - 0.010 * S;
    const archBaseY = L.seatH - 0.03 * S;
    const archShoulderY = L.backTopY - 0.24 * S;
    const archPts = [
        [-archHalfW, archBaseY],
        [archHalfW, archBaseY],
        [archHalfW, archShoulderY],
        [archHalfW * 0.78, L.backTopY - 0.10 * S],
        [archHalfW * 0.42, L.backTopY - 0.02 * S],
        [0, L.backTopY + 0.03 * S],
        [-archHalfW * 0.42, L.backTopY - 0.02 * S],
        [-archHalfW * 0.78, L.backTopY - 0.10 * S],
        [-archHalfW, archShoulderY]
    ];
    const backFrame = markNamedPart(makeMesh(
        'throne_backrest_frame',
        bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.backThick, 0.014 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.022 * S
        })),
        matWood
    ));
    backFrame.position.set(0, 0, L.legZBack);
    throneBody.add(backFrame);

    const innerHalfW = archHalfW - 0.055 * S;
    const innerPts = [
        [-innerHalfW, archBaseY + 0.05 * S],
        [innerHalfW, archBaseY + 0.05 * S],
        [innerHalfW, archShoulderY - 0.02 * S],
        [innerHalfW * 0.74, L.backTopY - 0.14 * S],
        [innerHalfW * 0.36, L.backTopY - 0.07 * S],
        [0, L.backTopY - 0.035 * S],
        [-innerHalfW * 0.36, L.backTopY - 0.07 * S],
        [-innerHalfW * 0.74, L.backTopY - 0.14 * S],
        [-innerHalfW, archShoulderY - 0.02 * S]
    ];
    const backCushion = markNamedPart(makeMesh(
        'throne_backrest_cushion',
        makeBeveledExtrude(innerPts, 0.048 * S, 0.018 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.024 * S
        }),
        matVelvet
    ));
    backCushion.position.set(0, 0, L.legZBack + L.backThick * 0.42);
    throneBody.add(backCushion);

    // Tufted brass buttons on backrest cushion
    const backTuftRows = [0.26, 0.48, 0.70];
    for (const [rIdx, frac] of backTuftRows.entries()) {
        const ty = L.seatH + L.backSpanH * frac;
        const xs = rIdx === 1 ? [-0.15 * S, 0, 0.15 * S] : [-0.11 * S, 0.11 * S];
        for (const [cIdx, tx] of xs.entries()) {
            const btn = makeMesh(`throne_back_tuft_${rIdx}_${cIdx}`, tuftGeo, matGold);
            btn.scale.set(1.0, 1.0, 0.55);
            btn.position.set(tx, ty, L.legZBack + L.backThick * 0.42 + 0.024 * S);
            throneBody.add(btn);
        }
    }

    // Plush Cylindrical Lumbar Bolster
    const bolsterW = L.cushionW - 0.08 * S;
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterW * 0.5], [0.044 * S, -bolsterW * 0.48], [0.056 * S, -bolsterW * 0.32],
        [0.058 * S, 0], [0.056 * S, bolsterW * 0.32], [0.044 * S, bolsterW * 0.48], [0, bolsterW * 0.5]
    ], rSeg);
    const lumbarBolster = markNamedPart(makeMesh('throne_lumbar_bolster', bolsterGeo, matVelvetTrim));
    lumbarBolster.rotation.z = Math.PI * 0.5;
    lumbarBolster.position.set(0, L.seatH + 0.068 * S, L.legZBack + 0.105 * S);
    throneBody.add(lumbarBolster);
    bolsterGeo.dispose();

    // 5. Royal Crown Crest Finial & Heraldic Front Medallion
    const crownPts = [
        [-0.17 * S, 0], [0.17 * S, 0], [0.21 * S, 0.16 * S],
        [0.12 * S, 0.09 * S], [0.09 * S, 0.21 * S], [0.04 * S, 0.11 * S],
        [0, 0.25 * S], [-0.04 * S, 0.11 * S], [-0.09 * S, 0.21 * S],
        [-0.12 * S, 0.09 * S], [-0.21 * S, 0.16 * S]
    ];
    const crownCrest = markNamedPart(makeMesh(
        'throne_crown_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.042 * S, 0.008 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.008 * S
        })),
        matGold
    ));
    crownCrest.position.set(0, L.backTopY - 0.015 * S, L.legZBack + 0.004 * S);
    throneBody.add(crownCrest);

    const crownOrb = makeMesh('throne_crown_orb', new THREE.SphereGeometry(0.024 * S, 10, 8), matGold);
    crownOrb.position.set(0, L.backTopY + 0.245 * S, L.legZBack + 0.004 * S);
    const crownGem = makeMesh('throne_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matGem);
    crownGem.scale.set(0.9, 1.25, 0.65);
    crownGem.position.set(0, L.backTopY + 0.075 * S, L.legZBack + 0.030 * S);
    throneBody.add(crownOrb, crownGem);

    const rMedallion = 0.095 * S;
    const frontMedallionGeo = makeLatheProfile([
        [0, 0], [rMedallion + 0.016 * S, 0], [rMedallion + 0.014 * S, 0.018 * S],
        [rMedallion, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(18, 12));
    const frontMedallion = markNamedPart(makeMesh('throne_front_medallion', frontMedallionGeo, matGold));
    frontMedallion.rotation.x = Math.PI * 0.5;
    frontMedallion.position.set(0, L.backTopY - 0.16 * S, L.legZBack + L.backThick * 0.42 + 0.020 * S);
    throneBody.add(frontMedallion);
    mountSurfaceDecal('throne_front_crest_decal', frontMedallion, matCrestDecal, [rMedallion * 1.78, rMedallion * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 6. Back 3/4 Polish: Recessed Rear Wainscoting, Cross-Straps & Rear Heraldic Plaque
    const rearPanelH = L.backSpanH * 0.72;
    const rearPanelW = L.seatW - 0.22 * S;
    const rearWainscot = markNamedPart(makeMesh(
        'throne_back_wainscot',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.032 * S, 0.042 * S, 0.014 * S, 0.006 * S, { face: '-z' }),
        matWood
    ));
    rearWainscot.position.set(0, L.seatH + rearPanelH * 0.5 + 0.03 * S, L.legZBack - L.backThick * 0.5 - 0.010 * S);
    throneBody.add(rearWainscot);

    const rearMedallion = makeMesh('throne_rear_medallion', frontMedallionGeo, matGold);
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.seatH + rearPanelH * 0.54 + 0.03 * S, L.legZBack - L.backThick * 0.5 - 0.022 * S);
    throneBody.add(rearMedallion);
    mountSurfaceDecal('throne_rear_crest_decal', rearMedallion, matCrestDecal, [rMedallion * 1.78, rMedallion * 1.78], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });
    frontMedallionGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `throne_rear_brace_${tag}`,
            [sx * (rearPanelW * 0.42), L.seatH + 0.08 * S, L.legZBack - L.backThick * 0.5 - 0.012 * S],
            [-sx * (rearPanelW * 0.42), L.seatH + rearPanelH - 0.04 * S, L.legZBack - L.backThick * 0.5 - 0.012 * S],
            0.010 * S, matDarkMetal, { parent: throneBody, embed: 0.008 * S }
        );
    }

    // 7. Optional Twin Back-Stile Gilded Candelabra Sconces (Structure Knob)
    if (L.hasCandelabra) {
        const sconceY = L.seatH + L.backSpanH * 0.60;
        const dripCupGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0.008 * S], [0.048 * S, 0.026 * S], [0.044 * S, 0.036 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
        ], rSeg);
        const candleGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.017 * S, 0.115 * S], [0, 0.115 * S]
        ], rSeg);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sxBase = sx * (L.stileX + 0.025 * S);
            const sxTip = sx * (L.stileX + 0.145 * S);
            const armTube = markNamedPart(makeMesh(
                `throne_sconce_arm_${tag}`,
                makeTaperedTube([
                    [sxBase - sx * 0.02 * S, sconceY, L.legZBack],
                    [sx * (L.stileX + 0.085 * S), sconceY - 0.045 * S, L.legZBack + 0.02 * S],
                    [sxTip, sconceY + 0.015 * S, L.legZBack + 0.03 * S]
                ], [0.014 * S, 0.011 * S, 0.012 * S], 12, 8),
                matGold
            ));
            const cup = makeMesh(`throne_sconce_cup_${tag}`, dripCupGeo, matGold);
            cup.position.set(sxTip, sconceY + 0.012 * S, L.legZBack + 0.03 * S);
            const candle = makeMesh(`throne_sconce_candle_${tag}`, candleGeo, matWax);
            candle.position.set(sxTip, sconceY + 0.034 * S, L.legZBack + 0.03 * S);
            const flame = makeMesh(`throne_sconce_flame_${tag}`, flameGeo, matGem, false);
            flame.scale.set(0.75, 1.55, 0.75);
            flame.position.set(sxTip, sconceY + 0.172 * S, L.legZBack + 0.03 * S);
            throneBody.add(armTube, cup, candle, flame);
        }
        dripCupGeo.dispose(); candleGeo.dispose(); flameGeo.dispose();
    }

    // 8. Optional Matching Royal Footstool (Structure Knob)
    let footstoolGroup = null;
    if (L.hasFootstool) {
        footstoolGroup = makeGroup('throne_footstool_group');
        footstoolGroup.position.set(0, 0, L.stoolZ);
        animGroup.add(footstoolGroup);

        const sLegGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.026 * S, 0.035 * S], [0.019 * S, 0.075 * S],
            [0.028 * S, 0.135 * S], [0, 0.135 * S]
        ], 10);
        const sLx = L.stoolW * 0.5 - 0.045 * S;
        const sLz = L.stoolD * 0.5 - 0.045 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sLeg = makeMesh(`footstool_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sLegGeo, matWood);
                sLeg.position.set(sx * sLx, 0, sz * sLz);
                footstoolGroup.add(sLeg);
            }
        }
        sLegGeo.dispose();

        const stoolFrame = markNamedPart(makeMesh(
            'footstool_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(L.stoolW, 0.058 * S, L.stoolD, 0.012 * S, 2, smoothVal)),
            matWood
        ));
        stoolFrame.position.set(0, 0.138 * S, 0);

        const stoolTrim = makeMesh(
            'footstool_gold_trim',
            makeRoundedBox(L.stoolW + 0.010 * S, 0.016 * S, L.stoolD + 0.010 * S, 0.006 * S, 1, 2.5),
            matGold
        );
        stoolTrim.position.set(0, 0.166 * S, 0);

        const stoolCushion = markNamedPart(makeMesh(
            'footstool_cushion',
            makeRoundedBox(L.stoolW - 0.04 * S, 0.064 * S, L.stoolD - 0.04 * S, 0.028 * S, 3, 2.2),
            matVelvet
        ));
        stoolCushion.position.set(0, L.stoolH - 0.024 * S, 0);
        footstoolGroup.add(stoolFrame, stoolTrim, stoolCushion);

        for (const tx of [-0.095 * S, 0.095 * S]) {
            for (const tz of [-0.065 * S, 0.065 * S]) {
                const sTuft = makeMesh(`footstool_tuft_${tx > 0 ? 'l' : 'r'}_${tz > 0 ? 'f' : 'b'}`, tuftGeo, matGold);
                sTuft.scale.set(0.9, 0.5, 0.9);
                sTuft.position.set(tx, L.stoolH + 0.006 * S, tz);
                footstoolGroup.add(sTuft);
            }
        }
        addSocket('top_stack', footstoolGroup, [0, L.stoolH + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    tuftGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', throneBody, [0, L.seatH, 0.03 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });

    addAutoCollider([seatDeck, seatCushion, frontApron, backApron], {
        name: 'col_throne_seat', type: 'box', parentNode: throneBody, layer: 'prop'
    });
    addAutoCollider([backFrame, backCushion, crownCrest], {
        name: 'col_throne_backrest', type: 'box', parentNode: throneBody, layer: 'prop'
    });
    if (footstoolGroup) {
        addAutoCollider(footstoolGroup, {
            name: 'col_throne_footstool', type: 'box', parentNode: footstoolGroup, layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}