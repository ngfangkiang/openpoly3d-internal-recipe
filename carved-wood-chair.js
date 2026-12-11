// Asset: carved_wood_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Artisan carved hardwood chair with turned baluster legs, H-stretcher frame,
// arched scrollwork crest, pierced splat medallion, optional scroll armrests & tufted velvet cushion.

export const meta = {
    id: 'carved_wood_chair',
    name: 'Carved Wood Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'ergonomic_chair', 'artisan_woodwork'],
    sceneTags: ['chair', 'carved', 'wood', 'furniture', 'interior', 'dining', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_velvet', options: ['walnut_velvet', 'teak_crimson', 'ebony_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.20, step: 0.04 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Velvet Armchair', values: { colorway: 'walnut_velvet', accentColor: '', backHeight: 1.04, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Carved Side Chair', values: { colorway: 'teak_crimson', accentColor: '', backHeight: 0.88, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand High-Back Throne', values: { colorway: 'ebony_jade', accentColor: '', backHeight: 1.20, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Study Chair', values: { colorway: 'walnut_velvet', accentColor: '#FF9E2C', backHeight: 1.08, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Teak Dining Chair', values: { colorway: 'teak_crimson', accentColor: '#D4A24C', backHeight: 0.96, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_wood_dining_table', 'artisan_wood_sideboard', 'velvet_footstool_ottoman', 'brass_candelabra_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_velvet', 'teak_crimson', 'ebony_jade'], 'walnut_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 0.88, 1.20, 1.04);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_velvet: { wood: '#8B5A32', woodDark: '#5C381C', woodLight: '#B27C4E', cloth: '#2D5A4C', brass: '#D4A24C', glow: '#FF9E2C' },
        teak_crimson: { wood: '#A26334', woodDark: '#6A3B1B', woodLight: '#C98A54', cloth: '#9E2B38', brass: '#DFB15B', glow: '#FFB84D' },
        ebony_jade: { wood: '#4A3A32', woodDark: '#2E231E', woodLight: '#6E584B', cloth: '#2B6E63', brass: '#CFA052', glow: '#4DE8B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: 0.54 * S,
        seatD: 0.50 * S,
        seatH: 0.448 * S,
        seatThick: 0.044 * S,
        apronH: 0.072 * S,
        apronThick: 0.028 * S,
        legInsetX: 0.22 * S,
        legInsetZ: 0.20 * S,
        stretcherY: 0.145 * S,
        backH: backHeight * S,
        backRakeZ: -0.055 * S,
        cushionH: 0.036 * S,
        armH: 0.655 * S,
        rLeg: 0.025 * S,
        rSpindle: 0.013 * S,
        rMedallion: 0.056 * S,
        rJewel: 0.014 * S,
        seatPointY: 0.448 * S + (hasCushion ? 0.022 * S : 0),
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35),
        hasArmrests,
        hasCushion
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodLight = makeMat('mat_chair_wood_relief', 'primary_surface', {
        color: pal.woodLight, roughness: 0.56, metalness: 0.04, microKind: 'wood'
    });
    const matCloth = makeMat('mat_chair_velvet', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInlay = makeMat('mat_chair_inlay', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCarvingDecal = makeCanvasDecal('mat_chair_carving_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.woodLight;
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = pal.woodLight;
            ctx.beginPath();
            ctx.ellipse(0, -r * 0.44, r * 0.12, r * 0.24, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = pal.woodDark;
            ctx.lineWidth = w * 0.014;
            ctx.stroke();
            ctx.restore();
        }

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.62, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_wood_relief) matByName.mat_chair_wood_relief.color.set(p.woodLight);
        if (matByName.mat_chair_velvet) matByName.mat_chair_velvet.color.set(p.cloth);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_inlay) {
            matByName.mat_chair_inlay.color.set(g);
            setDayEmissive(matByName.mat_chair_inlay, g, 0.15);
            setNightEmissive(matByName.mat_chair_inlay, g, 1.35);
        }
    });

    const baseGroup = makeGroup('chair_base_group');
    const backGroup = makeGroup('chair_back_group');
    animGroup.add(baseGroup, backGroup);

    const legTopY = L.seatH - L.seatThick * 0.6;
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLeg * 0.72, 0],
        [L.rLeg * 0.92, 0.022 * S],
        [L.rLeg * 0.66, 0.052 * S],
        [L.rLeg * 1.18, 0.115 * S],
        [L.rLeg * 0.82, 0.165 * S],
        [L.rLeg * 1.08, 0.195 * S],
        [L.rLeg * 0.78, 0.245 * S],
        [L.rLeg * 1.12, 0.315 * S],
        [L.rLeg * 0.96, legTopY],
        [0, legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLeg * 0.76, 0],
        [L.rLeg * 0.96, 0.022 * S],
        [L.rLeg * 0.72, 0.048 * S],
        [0, 0.048 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            baseGroup.add(leg, ferrule);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `chair_stretcher_${tag}`,
            [sx * L.legInsetX, L.stretcherY, -L.legInsetZ],
            [sx * L.legInsetX, L.stretcherY, L.legInsetZ],
            L.rSpindle, matWoodDark, { parent: baseGroup, embed: 0.015 * S, radialSeg: 8 }
        );
    }
    makeStrutBetween(
        'chair_stretcher_front',
        [-L.legInsetX, L.stretcherY + 0.022 * S, L.legInsetZ],
        [L.legInsetX, L.stretcherY + 0.022 * S, L.legInsetZ],
        L.rSpindle * 1.05, matWood, { parent: baseGroup, embed: 0.015 * S, radialSeg: 8 }
    );
    makeStrutBetween(
        'chair_stretcher_rear',
        [-L.legInsetX, L.stretcherY + 0.022 * S, -L.legInsetZ],
        [L.legInsetX, L.stretcherY + 0.022 * S, -L.legInsetZ],
        L.rSpindle * 0.95, matWoodDark, { parent: baseGroup, embed: 0.015 * S, radialSeg: 8 }
    );

    const midSpindleLen = L.legInsetX * 2;
    const midSpindleGeo = makeLatheProfile([
        [0, -midSpindleLen * 0.5],
        [L.rSpindle * 0.9, -midSpindleLen * 0.5],
        [L.rSpindle * 1.15, -midSpindleLen * 0.22],
        [L.rSpindle * 0.78, -0.045 * S],
        [L.rSpindle * 1.55, 0],
        [L.rSpindle * 0.78, 0.045 * S],
        [L.rSpindle * 1.15, midSpindleLen * 0.22],
        [L.rSpindle * 0.9, midSpindleLen * 0.5],
        [0, midSpindleLen * 0.5]
    ], 10);
    const midSpindle = markNamedPart(makeMesh('chair_stretcher_mid', midSpindleGeo, matWoodLight));
    midSpindle.rotation.z = Math.PI * 0.5;
    midSpindle.position.set(0, L.stretcherY, 0);
    baseGroup.add(midSpindle);
    midSpindleGeo.dispose();

    const apronY = L.seatH - L.seatThick - L.apronH * 0.45;
    const apronFront = markNamedPart(makeMesh(
        'chair_apron_front',
        makeRecessedPanel(L.legInsetX * 2 - 0.032 * S, L.apronH, L.apronThick, 0.015 * S, 0.012 * S, 0.004 * S),
        matWood
    ));
    apronFront.position.set(0, apronY, L.legInsetZ);

    const apronBack = markNamedPart(makeMesh(
        'chair_apron_back',
        makeRecessedPanel(L.legInsetX * 2 - 0.032 * S, L.apronH, L.apronThick, 0.015 * S, 0.012 * S, 0.004 * S),
        matWoodDark
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.legInsetZ);
    baseGroup.add(apronFront, apronBack);

    const sideApronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronThick, L.apronH * 0.92, L.legInsetZ * 2 - 0.032 * S, 0.007 * S, 2, L.smoothness));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_${tag}`, sideApronGeo, matWood);
        sideApron.position.set(sx * L.legInsetX, apronY, 0);
        baseGroup.add(sideApron);
    }
    sideApronGeo.dispose();

    const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.apronH * 1.06, 0.056 * S, 0.010 * S, 2, L.smoothness));
    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const blk = makeMesh(`chair_corner_block_${tag}`, cornerBlockGeo, matWoodDark);
            blk.position.set(sx * L.legInsetX, apronY, sz * L.legInsetZ);
            const stud = makeMesh(`chair_corner_stud_${tag}`, studGeo, matBrass);
            stud.position.set(sx * L.legInsetX, apronY, sz * (L.legInsetZ + 0.029 * S));
            baseGroup.add(blk, stud);
        }
    }
    cornerBlockGeo.dispose();

    const seatBase = markNamedPart(makeMesh(
        'chair_seat_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.016 * S, 2, L.smoothness, 0.96)),
        matWood
    ));
    seatBase.position.set(0, L.seatH - L.seatThick * 0.5, 0);
    baseGroup.add(seatBase);

    if (L.hasCushion) {
        const cushW = L.seatW - 0.056 * S;
        const cushD = L.seatD - 0.068 * S;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(cushW, L.cushionH, cushD, 0.017 * S, 3, 2.2),
            matCloth
        ));
        cushion.position.set(0, L.seatH + L.cushionH * 0.44, 0.012 * S);
        baseGroup.add(cushion);

        const pipePts = [
            [-cushW * 0.47, L.seatH + L.cushionH * 0.46, cushD * 0.47 + 0.012 * S],
            [cushW * 0.47, L.seatH + L.cushionH * 0.46, cushD * 0.47 + 0.012 * S],
            [cushW * 0.47, L.seatH + L.cushionH * 0.46, -cushD * 0.47 + 0.012 * S],
            [-cushW * 0.47, L.seatH + L.cushionH * 0.46, -cushD * 0.47 + 0.012 * S]
        ];
        const piping = makeMesh(
            'chair_cushion_piping',
            makeTaperedTube(pipePts, 0.0065 * S, 28, 6, { closed: true, normalHint: [0, 1, 0] }),
            matBrass
        );
        baseGroup.add(piping);

        const tuftGeo = makeLatheProfile([[0, 0], [0.013 * S, 0.002 * S], [0.011 * S, 0.008 * S], [0, 0.009 * S]], 8);
        for (const sx of [-1, 1]) {
            const tuft = makeMesh(`chair_cushion_tuft_${sx > 0 ? 'l' : 'r'}`, tuftGeo, matBrass);
            tuft.position.set(sx * cushW * 0.22, L.seatH + L.cushionH * 0.88, 0.012 * S);
            baseGroup.add(tuft);
        }
        tuftGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tack = makeMesh(`chair_seat_tack_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
                tack.position.set(sx * (cushW * 0.46), L.seatH + 0.006 * S, sz * (cushD * 0.45) + 0.012 * S);
                baseGroup.add(tack);
            }
        }
    } else {
        const seatPanel = markNamedPart(makeMesh(
            'chair_seat_carved_inset',
            makeRecessedPanel(L.seatW - 0.072 * S, 0.014 * S, L.seatD - 0.076 * S, 0.036 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
            matWoodLight
        ));
        seatPanel.position.set(0, L.seatH + 0.004 * S, 0.006 * S);
        baseGroup.add(seatPanel);
    }
    studGeo.dispose();

    const stileBotY = L.seatH - 0.03 * S;
    const stileTopY = L.backH - 0.055 * S;
    const stileMidY = (stileBotY + stileTopY) * 0.5;
    const stileBotZ = -L.legInsetZ;
    const stileTopZ = -L.legInsetZ + L.backRakeZ;
    const stileMidZ = (stileBotZ + stileTopZ) * 0.5;

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.023 * S, 0.012 * S],
        [0.015 * S, 0.026 * S],
        [0.026 * S, 0.048 * S],
        [0.018 * S, 0.070 * S],
        [0.005 * S, 0.084 * S],
        [0, 0.088 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sxPos = sx * L.legInsetX;
        const stilePts = [
            [sxPos, stileBotY, stileBotZ],
            [sxPos, stileMidY, stileMidZ - 0.008 * S],
            [sxPos, stileTopY, stileTopZ]
        ];
        const stile = markNamedPart(makeMesh(
            `chair_stile_${tag}`,
            makeTaperedTube(stilePts, [0.022 * S, 0.020 * S, 0.018 * S], 12, 8, { profile: 'rect', squareness: 0.55, normalHint: [0, 0, 1] }),
            matWood
        ));
        const finial = markNamedPart(makeMesh(`chair_finial_${tag}`, finialGeo, matWoodLight));
        finial.position.set(sxPos, stileTopY - 0.004 * S, stileTopZ);
        finial.rotation.x = -0.10;
        const finialRing = makeMesh(`chair_finial_ring_${tag}`, new THREE.TorusGeometry(0.019 * S, 0.0045 * S, 6, 12), matBrass);
        finialRing.rotation.x = Math.PI * 0.5 - 0.10;
        finialRing.position.set(sxPos, stileTopY + 0.005 * S, stileTopZ);
        backGroup.add(stile, finial, finialRing);
    }
    finialGeo.dispose();

    const lowerRailY = L.seatH + 0.085 * S;
    const lowerRailT = (lowerRailY - stileBotY) / (stileTopY - stileBotY);
    const lowerRailZ = stileBotZ + (stileTopZ - stileBotZ) * lowerRailT;
    const lowerRail = markNamedPart(makeMesh(
        'chair_back_rail_low',
        bakeConvexEdgeHighlight(makeRoundedBox(L.legInsetX * 2 + 0.012 * S, 0.044 * S, 0.028 * S, 0.008 * S, 2, L.smoothness)),
        matWoodDark
    ));
    lowerRail.position.set(0, lowerRailY, lowerRailZ);
    backGroup.add(lowerRail);

    const rearPlaque = makeMesh(
        'chair_rear_makers_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    rearPlaque.position.set(0, lowerRailY, lowerRailZ - 0.016 * S);
    backGroup.add(rearPlaque);

    const crestW = L.legInsetX * 2 + 0.028 * S;
    const crestH = 0.125 * S;
    const crestPts = [
        [-crestW * 0.5, -crestH * 0.34],
        [-crestW * 0.32, -crestH * 0.22],
        [0, -crestH * 0.30],
        [crestW * 0.32, -crestH * 0.22],
        [crestW * 0.5, -crestH * 0.34],
        [crestW * 0.48, crestH * 0.12],
        [crestW * 0.28, crestH * 0.22],
        [crestW * 0.12, crestH * 0.54],
        [0, crestH * 0.64],
        [-crestW * 0.12, crestH * 0.54],
        [-crestW * 0.28, crestH * 0.22],
        [-crestW * 0.48, crestH * 0.12]
    ];
    const crestY = stileTopY - 0.032 * S;
    const crestZ = stileTopZ;
    const crestRail = markNamedPart(makeMesh(
        'chair_crest_rail',
        makeBeveledExtrude(crestPts, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2 }),
        matWood
    ));
    crestRail.position.set(0, crestY, crestZ);
    crestRail.rotation.x = -0.10;

    const crestInnerPts = crestPts.map(([px, py]) => [px * 0.76, py * 0.64]);
    const crestInner = makeMesh(
        'chair_crest_inner_relief',
        makeBeveledExtrude(crestInnerPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 1 }),
        matWoodLight
    );
    crestInner.position.set(0, crestY + 0.004 * S, crestZ + 0.018 * S);
    crestInner.rotation.x = -0.10;

    const crestBackRib = makeMesh(
        'chair_crest_back_rib',
        bakeConvexEdgeHighlight(makeRoundedBox(crestW * 0.72, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
        matWoodDark
    );
    crestBackRib.position.set(0, crestY, crestZ - 0.018 * S);
    crestBackRib.rotation.x = -0.10;
    backGroup.add(crestRail, crestInner, crestBackRib);

    const splatH = (crestY - lowerRailY) + 0.018 * S;
    const splatMidY = (crestY + lowerRailY) * 0.5;
    const splatMidZ = (crestZ + lowerRailZ) * 0.5;
    const splatPts = [
        [-0.048 * S, -splatH * 0.5],
        [0.048 * S, -splatH * 0.5],
        [0.034 * S, -splatH * 0.24],
        [0.088 * S, 0.02 * S],
        [0.046 * S, splatH * 0.28],
        [0.068 * S, splatH * 0.5],
        [-0.068 * S, splatH * 0.5],
        [-0.046 * S, splatH * 0.28],
        [-0.088 * S, 0.02 * S],
        [-0.034 * S, -splatH * 0.24]
    ];
    const backSplat = markNamedPart(makeMesh(
        'chair_back_splat',
        makeBeveledExtrude(splatPts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }),
        matWood
    ));
    backSplat.position.set(0, splatMidY, splatMidZ);
    backSplat.rotation.x = -0.095;
    backGroup.add(backSplat);

    const medPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medMesh = markNamedPart(makeMesh(
        'chair_splat_medallion',
        makeBeveledExtrude(medPts, 0.034 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }),
        matWoodDark
    ));
    medMesh.position.set(0, splatMidY + 0.016 * S, splatMidZ);
    medMesh.rotation.x = -0.095;
    backGroup.add(medMesh);

    const decalD = L.rMedallion * 1.72;
    mountSurfaceDecal('chair_medallion_decal_front', medMesh, matCarvingDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('chair_medallion_decal_back', medMesh, matCarvingDecal, [decalD, decalD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const crestJewel = markNamedPart(makeMesh(
        'chair_crest_inlay_jewel',
        new THREE.OctahedronGeometry(L.rJewel, 1),
        matInlay
    ));
    crestJewel.scale.set(1.0, 1.3, 0.55);
    crestJewel.position.set(0, crestY + 0.024 * S, crestZ + 0.026 * S);
    crestJewel.rotation.x = -0.10;
    backGroup.add(crestJewel);

    const balH = crestY - lowerRailY;
    const balGeo = makeLatheProfile([
        [0, 0],
        [L.rSpindle * 0.85, 0],
        [L.rSpindle * 1.25, balH * 0.16],
        [L.rSpindle * 0.72, balH * 0.34],
        [L.rSpindle * 1.38, balH * 0.52],
        [L.rSpindle * 0.75, balH * 0.72],
        [L.rSpindle * 1.18, balH * 0.86],
        [L.rSpindle * 0.85, balH],
        [0, balH]
    ], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bal = markNamedPart(makeMesh(`chair_back_baluster_${tag}`, balGeo, matWoodLight));
        bal.position.set(sx * L.legInsetX * 0.62, lowerRailY, lowerRailZ);
        bal.rotation.x = -0.095 + (rand() - 0.5) * 0.015;
        backGroup.add(bal);
    }
    balGeo.dispose();

    if (L.hasArmrests) {
        const armPostH = L.armH - L.seatH + 0.012 * S;
        const armPostGeo = makeLatheProfile([
            [0, 0],
            [0.017 * S, 0],
            [0.023 * S, armPostH * 0.22],
            [0.014 * S, armPostH * 0.45],
            [0.025 * S, armPostH * 0.68],
            [0.015 * S, armPostH * 0.88],
            [0.020 * S, armPostH],
            [0, armPostH]
        ], 10);
        const armCollarGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 6, 12);
        const scrollCapGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.044 * S, 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * (L.seatW * 0.5 - 0.026 * S);
            const armT = (L.armH - stileBotY) / (stileTopY - stileBotY);
            const armBackZ = stileBotZ + (stileTopZ - stileBotZ) * armT;
            const armFrontZ = L.seatD * 0.35;

            const armPts = [
                [sx * L.legInsetX, L.armH + 0.012 * S, armBackZ],
                [ax, L.armH + 0.004 * S, armBackZ * 0.35],
                [ax, L.armH - 0.004 * S, armFrontZ * 0.45],
                [ax, L.armH + 0.008 * S, armFrontZ],
                [ax, L.armH - 0.020 * S, armFrontZ + 0.032 * S]
            ];
            const armRail = markNamedPart(makeMesh(
                `chair_armrest_${tag}`,
                makeTaperedTube(armPts, [0.019 * S, 0.022 * S, 0.023 * S, 0.021 * S, 0.015 * S], 16, 8, {
                    profile: 'rect', squareness: 0.45, aspect: 0.72, normalHint: [0, 1, 0]
                }),
                matWood
            ));

            const armPost = markNamedPart(makeMesh(`chair_arm_post_${tag}`, armPostGeo, matWoodLight));
            armPost.position.set(ax, L.seatH - 0.012 * S, armFrontZ - 0.018 * S);

            const armCollar = makeMesh(`chair_arm_collar_${tag}`, armCollarGeo, matBrass);
            armCollar.rotation.x = Math.PI * 0.5;
            armCollar.position.set(ax, L.seatH + 0.008 * S, armFrontZ - 0.018 * S);

            const scrollRosette = makeMesh(`chair_arm_rosette_${tag}`, scrollCapGeo, matBrass);
            scrollRosette.rotation.z = Math.PI * 0.5;
            scrollRosette.position.set(ax, L.armH - 0.016 * S, armFrontZ + 0.022 * S);

            baseGroup.add(armRail, armPost, armCollar, scrollRosette);
        }
        armPostGeo.dispose();
        armCollarGeo.dispose();
        scrollCapGeo.dispose();
    }

    addSocket('seat_point', animGroup, [0, L.seatPointY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}