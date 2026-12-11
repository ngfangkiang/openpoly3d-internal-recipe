// Asset: wooden_library_chair | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy artisan wooden library chair with turned baluster legs, H-stretchers,
// under-seat slatted book rack, curved spindle backrest, brass catalog plaque, and optional armrests/cushion.

export const meta = {
    id: 'wooden_library_chair',
    name: 'Wooden Library Chair',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'library_furniture', 'underseat_storage'],
    sceneTags: ['chair', 'library', 'wood', 'furniture', 'school', 'campus', 'reading', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'heritage_cherry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Oak Library Chair',
            values: { colorway: 'warm_oak', accentColor: '', seatWidth: 0.48, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Side Reading Chair',
            values: { colorway: 'warm_oak', accentColor: '', seatWidth: 0.42, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Walnut Scholar Chair',
            values: { colorway: 'dark_walnut', accentColor: '', seatWidth: 0.56, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late-Night Study Chair',
            values: { colorway: 'heritage_cherry', accentColor: '#FF9E2C', seatWidth: 0.50, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armless Cushioned Study Chair',
            values: { colorway: 'dark_walnut', accentColor: '#D4A24C', seatWidth: 0.46, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_library_table', 'library_bookcase_tall', 'brass_bankers_lamp', 'vintage_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'heritage_cherry'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#734B28', cushion: '#3B6E52', brass: '#D4A24C', bookA: '#8E3538', bookB: '#2F567D', glow: '#FF9E2C' },
        dark_walnut: { wood: '#5E3D24', woodDark: '#3E2716', cushion: '#6E2B32', brass: '#D8AC58', bookA: '#355E4B', bookB: '#7A542E', glow: '#FFB14A' },
        heritage_cherry: { wood: '#843E2B', woodDark: '#59271B', cushion: '#2E435A', brass: '#DFB460', bookA: '#4E6B3C', bookB: '#7C3E4A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.46 * S,
        seatH: 0.448 * S,
        seatThick: 0.036 * S,
        apronH: 0.064 * S,
        legX: (seatWidth * 0.5 - 0.048) * S,
        legZ: 0.182 * S,
        rLegBot: 0.015 * S,
        rLegTop: 0.023 * S,
        stretcherY: 0.148 * S,
        rStretcher: 0.013 * S,
        backH: 0.92 * S,
        backRakeZ: -0.056 * S,
        rStile: 0.017 * S,
        rSpindle: 0.0085 * S,
        crestH: 0.108 * S,
        lumbarH: 0.046 * S,
        armH: 0.658 * S,
        cushionH: 0.029 * S,
        plaqueW: 0.128 * S,
        plaqueH: 0.046 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBookA = makeMat('mat_chair_book_a', 'secondary_trim', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_chair_book_b', 'secondary_trim', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPages = makeMat('mat_chair_pages', 'primary_surface', {
        color: '#EFE5CE', roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1D12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B55C';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.06));
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#F3D084';
        for (const cx of [0.11, 0.89]) {
            for (const cy of [0.22, 0.78]) {
                ctx.beginPath();
                ctx.arc(w * cx, h * cy, h * 0.045, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = '#F7DF9E';
        ctx.font = `bold ${Math.round(h * 0.36)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIBRARY · 042', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_book_a) matByName.mat_chair_book_a.color.set(p.bookA);
        if (matByName.mat_chair_book_b) matByName.mat_chair_book_b.color.set(p.bookB);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.12);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // 1. Turned Baluster Legs & Brass Ferrules
    const legTopY = L.seatH - L.seatThick * 0.35;
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.12, 0.045 * S],
        [L.rLegBot * 1.24, L.stretcherY - 0.022 * S],
        [L.rLegTop * 0.96, L.stretcherY],
        [L.rLegBot * 1.26, L.stretcherY + 0.022 * S],
        [L.rLegTop * 0.86, L.stretcherY + 0.075 * S],
        [L.rLegTop * 1.06, L.stretcherY + 0.145 * S],
        [L.rLegTop * 0.92, legTopY - 0.065 * S],
        [L.rLegTop, legTopY],
        [0, legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot + 0.002 * S, 0],
        [L.rLegBot * 1.16 + 0.002 * S, 0.046 * S],
        [0, 0.046 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Continuous Seat Apron Rails & Brass Corner Gussets
    const apronY = L.seatH - L.seatThick - L.apronH * 0.5 + 0.010 * S;
    const apronFront = markNamedPart(makeMesh('chair_apron_front', makeRoundedBox(L.legX * 2 - 0.012 * S, L.apronH, 0.026 * S, 0.006 * S, 2, L.smooth), matWoodDark));
    apronFront.position.set(0, apronY, L.legZ);
    const apronBack = makeMesh('chair_apron_back', makeRoundedBox(L.legX * 2 - 0.012 * S, L.apronH, 0.026 * S, 0.006 * S, 2, L.smooth), matWoodDark);
    apronBack.position.set(0, apronY, -L.legZ);
    animGroup.add(apronFront, apronBack);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_${sideTag}`, makeRoundedBox(0.026 * S, L.apronH, L.legZ * 2 - 0.012 * S, 0.006 * S, 2, L.smooth), matWoodDark);
        sideApron.position.set(sx * L.legX, apronY, 0);
        animGroup.add(sideApron);

        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`chair_gusset_${sideTag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5), matBrass);
            gusset.position.set(sx * (L.legX - 0.024 * S), apronY - 0.012 * S, sz * (L.legZ - 0.024 * S));
            gusset.rotation.y = Math.PI * 0.25;
            animGroup.add(gusset);
        }
    }

    // 3. H-Stretchers & Under-Seat Slatted Library Book Rack
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `chair_stretcher_${tag}`,
            [sx * L.legX, L.stretcherY, -L.legZ],
            [sx * L.legX, L.stretcherY, L.legZ],
            L.rStretcher, matWoodDark, { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween('chair_stretcher_mid', [-L.legX, L.stretcherY, 0], [L.legX, L.stretcherY, 0], L.rStretcher * 0.95, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('chair_stretcher_rear', [-L.legX, L.stretcherY, -L.legZ], [L.legX, L.stretcherY, -L.legZ], L.rStretcher * 0.90, matWoodDark, { parent: animGroup, embed: 0.014 * S });

    const rackY = L.stretcherY + L.rStretcher * 0.72;
    const slatW = L.legX * 2 + 0.006 * S;
    const slatZList = [-0.115 * S, -0.042 * S, 0.032 * S, 0.105 * S];
    for (const [idx, sz] of slatZList.entries()) {
        const slat = makeMesh(`chair_rack_slat_${idx}`, makeRoundedBox(slatW, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5), matWood);
        slat.position.set(0, rackY, sz);
        animGroup.add(slat);
    }

    // Cozy library books resting on the under-seat rack
    const bookBaseY = rackY + 0.007 * S;
    const book1H = 0.034 * S;
    const book1 = markNamedPart(makeMesh('chair_rack_book_bottom', makeRoundedBox(0.175 * S, book1H, 0.23 * S, 0.006 * S, 2, 2.4), matBookA));
    book1.position.set(-0.028 * S, bookBaseY + book1H * 0.5 - 0.002 * S, -0.008 * S);
    book1.rotation.y = (rand() - 0.5) * 0.12 + 0.08;
    const pages1 = makeMesh('chair_rack_book_bottom_pages', makeRoundedBox(0.162 * S, book1H * 0.72, 0.218 * S, 0.003 * S, 1, 2.5), matPages);
    pages1.position.set(0.008 * S, 0, 0);
    book1.add(pages1);
    animGroup.add(book1);

    const book2H = 0.028 * S;
    const book2 = makeMesh('chair_rack_book_top', makeRoundedBox(0.148 * S, book2H, 0.195 * S, 0.005 * S, 2, 2.4), matBookB);
    book2.position.set(-0.015 * S, bookBaseY + book1H + book2H * 0.5 - 0.004 * S, -0.012 * S);
    book2.rotation.y = (rand() - 0.5) * 0.14 - 0.14;
    const pages2 = makeMesh('chair_rack_book_top_pages', makeRoundedBox(0.136 * S, book2H * 0.70, 0.184 * S, 0.003 * S, 1, 2.5), matPages);
    pages2.position.set(0.007 * S, 0, 0);
    book2.add(pages2);
    animGroup.add(book2);

    // 4. Sculpted Wooden Seat Pan & Optional Plump Leather Cushion
    const seatPan = markNamedPart(makeMesh('chair_seat_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.015 * S, 3, L.smooth)), matWood));
    seatPan.position.set(0, L.seatH - L.seatThick * 0.5, 0);
    animGroup.add(seatPan);

    const seatFrontTrim = makeMesh('chair_seat_front_bevel', makeRoundedBox(L.seatW - 0.036 * S, 0.014 * S, 0.022 * S, 0.006 * S, 2, 2.4), matWoodDark);
    seatFrontTrim.position.set(0, L.seatH - L.seatThick + 0.004 * S, L.seatD * 0.5 - 0.018 * S);
    animGroup.add(seatFrontTrim);

    if (hasCushion) {
        const cushW = L.seatW - 0.056 * S;
        const cushD = L.seatD - 0.068 * S;
        const cushY = L.seatH + L.cushionH * 0.5 - 0.008 * S;
        const cushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(cushW, L.cushionH, cushD, 0.014 * S, 3, 2.2), matCushion));
        cushion.position.set(0, cushY, 0.008 * S);
        animGroup.add(cushion);

        const tuftGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.009 * S, 0.006 * S], [0, 0.008 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tuft = makeMesh(`chair_cushion_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tuftGeo, matBrass);
                tuft.position.set(sx * cushW * 0.24, cushY + L.cushionH * 0.5 - 0.003 * S, 0.008 * S + sz * cushD * 0.22);
                animGroup.add(tuft);
            }
        }
        tuftGeo.dispose();
    }

    // 5. Ergonomic Raked Backrest Stiles, Curved Crest Rail, Spindles & Rear Catalog Plaque
    const backSpanY = L.backH - L.seatH;
    const backTiltRad = -Math.atan2(Math.abs(L.backRakeZ), backSpanY);
    const evalBackZ = (y) => -L.legZ + L.backRakeZ * ((y - L.seatH) / backSpanY);
    const evalStileX = (y) => L.legX + 0.014 * S * ((y - L.seatH) / backSpanY);

    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rStile * 0.96, 0],
        [L.rStile * 1.15, 0.012 * S],
        [L.rStile * 0.85, 0.024 * S],
        [L.rStile * 1.05, 0.038 * S],
        [0, 0.052 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stilePts = [
            [sx * L.legX, L.seatH - 0.022 * S, -L.legZ],
            [sx * evalStileX(L.seatH + backSpanY * 0.35), L.seatH + backSpanY * 0.35, evalBackZ(L.seatH + backSpanY * 0.35) - 0.006 * S],
            [sx * evalStileX(L.seatH + backSpanY * 0.72), L.seatH + backSpanY * 0.72, evalBackZ(L.seatH + backSpanY * 0.72) - 0.004 * S],
            [sx * evalStileX(L.backH), L.backH, evalBackZ(L.backH)]
        ];
        const stile = markNamedPart(makeMesh(`chair_back_stile_${tag}`, makeTaperedTube(stilePts, [L.rStile * 1.08, L.rStile, L.rStile * 0.95, L.rStile * 0.90], 12, 10, { capEnds: true }), matWood));
        animGroup.add(stile);

        const finial = makeMesh(`chair_stile_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sx * evalStileX(L.backH), L.backH - 0.006 * S, evalBackZ(L.backH));
        finial.rotation.x = backTiltRad;
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const crestY = L.backH - L.crestH * 0.56;
    const crestW = evalStileX(crestY) * 2 + 0.044 * S;
    const crestCurvX = -0.34;
    const crestRail = markNamedPart(makeMesh(
        'chair_crest_rail',
        bakeConvexEdgeHighlight(makeCurvedPatch(crestW, L.crestH, 0.030 * S, crestCurvX, 0.0, { segX: 12, segY: 4, oval: 0.14 })),
        matWood
    ));
    crestRail.position.set(0, crestY, evalBackZ(crestY) - 0.012 * S);
    crestRail.rotation.x = backTiltRad;
    animGroup.add(crestRail);

    const lumbarY = L.seatH + 0.125 * S;
    const lumbarW = evalStileX(lumbarY) * 2 - 0.010 * S;
    const lumbarRail = makeMesh(
        'chair_lumbar_rail',
        makeCurvedPatch(lumbarW, L.lumbarH, 0.022 * S, -0.30, 0.0, { segX: 10, segY: 2 }),
        matWoodDark
    );
    lumbarRail.position.set(0, lumbarY, evalBackZ(lumbarY) - 0.008 * S);
    lumbarRail.rotation.x = backTiltRad;
    animGroup.add(lumbarRail);

    // 5 Turned Back Spindles embedded cleanly between seat pan, lumbar rail, and crest rail
    const spindleCount = 5;
    const innerSpan = L.legX * 1.56;
    for (let i = 0; i < spindleCount; i++) {
        const u = (i / (spindleCount - 1)) * 2 - 1;
        const xBot = u * innerSpan * 0.5;
        const xTop = u * (innerSpan * 0.5 + 0.010 * S);
        const arcOffsetZ = (1 - u * u) * (-0.010 * S);
        const pBot = [xBot, L.seatH - 0.012 * S, -L.legZ + arcOffsetZ * 0.5];
        const pTop = [xTop, crestY, evalBackZ(crestY) + arcOffsetZ];
        makeStrutBetween(`chair_spindle_${i}`, pBot, pTop, [L.rSpindle * 1.05, L.rSpindle * 0.88], matWood, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
    }

    // Rear Brass Library Catalog Plaque & Cozy Night Indicator Gem (Back 3/4 Hero Focal)
    const plaqueFrame = markNamedPart(makeMesh('chair_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.014 * S, 0.004 * S, 2, 2.5)), matBrass));
    plaqueFrame.position.set(0, 0, -0.020 * S);
    crestRail.add(plaqueFrame);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.86, L.plaqueH * 0.78], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plaqueFrame
    });

    const gemBezel = makeMesh('chair_plaque_gem_bezel', makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matBrass);
    gemBezel.position.set(0, L.plaqueH * 0.5 + 0.006 * S, -0.020 * S);
    const gemCore = makeMesh('chair_plaque_gem_glow', makeRoundedBox(0.014 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
    gemCore.position.set(0, 0, -0.004 * S);
    gemBezel.add(gemCore);
    crestRail.add(gemBezel);

    // 6. Optional Sculpted Curved Wooden Armrests
    if (hasArmrests) {
        const armSupportH = L.armH - L.seatH + 0.020 * S;
        const armSupportGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.019 * S, 0.030 * S],
            [0.013 * S, armSupportH * 0.48],
            [0.017 * S, armSupportH * 0.78],
            [0.014 * S, armSupportH],
            [0, armSupportH]
        ], 10);
        const armCollarGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.016 * S], [0, 0.016 * S]], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const postX = sx * (L.legX + 0.008 * S);
            const postZ = L.legZ - 0.032 * S;
            const backX = sx * evalStileX(L.armH);
            const backZ = evalBackZ(L.armH);

            const armPts = [
                [backX, L.armH, backZ],
                [sx * (L.legX + 0.020 * S), L.armH + 0.006 * S, -0.02 * S],
                [postX, L.armH + 0.004 * S, postZ],
                [postX, L.armH - 0.004 * S, postZ + 0.045 * S]
            ];
            const armPad = markNamedPart(makeMesh(
                `chair_armrest_${tag}`,
                makeTaperedTube(armPts, [0.022 * S, 0.028 * S, 0.030 * S, 0.024 * S], 12, 10, { profile: 'd_trim', aspect: 0.45, normalHint: [0, 1, 0], capEnds: true }),
                matWood
            ));
            animGroup.add(armPad);

            const armSupport = makeMesh(`chair_arm_support_${tag}`, armSupportGeo, matWoodDark);
            armSupport.position.set(postX, L.seatH - 0.014 * S, postZ);
            const armCollar = makeMesh(`chair_arm_collar_${tag}`, armCollarGeo, matBrass);
            armCollar.position.set(postX, L.seatH - 0.002 * S, postZ);
            animGroup.add(armSupport, armCollar);
        }
        armSupportGeo.dispose();
        armCollarGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    const seatTopY = hasCushion ? L.seatH + L.cushionH - 0.008 * S : L.seatH;
    addSocket('seat_point', animGroup, [0, seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', animGroup, [0.06 * S, bookBaseY, 0], [0, 0, 0], {
        accepts: ['tome', 'prop_small', 'pickup']
    });

    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, seatTopY * 0.5, 0],
        halfExtents: [L.seatW * 0.52, seatTopY * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest', type: 'box', parentNode: animGroup,
        center: [0, L.seatH + backSpanY * 0.5, -L.legZ + L.backRakeZ * 0.5],
        rot: [backTiltRad, 0, 0],
        halfExtents: [L.seatW * 0.52, backSpanY * 0.52, 0.045 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}