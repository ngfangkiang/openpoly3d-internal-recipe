// Asset: dining_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Splayed turned-wood artisan dining chair with H-stretchers, plump cushion, 3 backrest styles & optional armrests

export const meta = {
    id: 'dining_chair',
    name: 'Artisan Dining Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'dining_furniture', 'interior_prop'],
    sceneTags: ['chair', 'dining', 'furniture', 'interior', 'seating', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_linen', options: ['walnut_linen', 'nordic_oak', 'espresso_leather'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: false },
        backStyle: { type: 'select', group: 'structure', default: 'spindle', options: ['spindle', 'slat', 'upholstered'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Spindle Chair', values: { colorway: 'walnut_linen', accentColor: '', seatWidth: 0.48, hasArmrests: false, backStyle: 'spindle', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Slat', values: { colorway: 'nordic_oak', accentColor: '', seatWidth: 0.42, hasArmrests: false, backStyle: 'slat', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Carver Armchair', values: { colorway: 'espresso_leather', accentColor: '', seatWidth: 0.56, hasArmrests: true, backStyle: 'upholstered', nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelight Dining', values: { colorway: 'walnut_linen', accentColor: '#FF9E2C', seatWidth: 0.50, hasArmrests: true, backStyle: 'spindle', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Slat Armchair', values: { colorway: 'nordic_oak', accentColor: '#2F6FD6', seatWidth: 0.52, hasArmrests: true, backStyle: 'slat', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_dining_table', 'dining_sideboard_cabinet', 'pendant_dining_lamp', 'dining_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_linen', 'nordic_oak', 'espresso_leather'], 'walnut_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : false;
    const backStyle = pick(options.backStyle, ['spindle', 'slat', 'upholstered'], 'spindle');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, backStyle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_linen: { wood: '#7E522E', woodDark: '#5B391E', fabric: '#E8DFCF', piping: '#B98C56', brass: '#D4A24C', glide: '#2C2F36', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D5B58A', woodDark: '#B38F62', fabric: '#5E7C8A', piping: '#3A525E', brass: '#C4CDD6', glide: '#3B4048', glow: '#FFE599' },
        espresso_leather: { wood: '#463022', woodDark: '#2E1E14', fabric: '#6A3A28', piping: '#8F573C', brass: '#D4A24C', glide: '#23262C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_linen;
    const pipingHex = resolveHex(accentColor, pal.piping);
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.46 * S,
        seatFrameTopY: 0.422 * S,
        apronH: 0.056 * S,
        apronThick: 0.024 * S,
        cushionH: 0.050 * S,
        seatTopY: 0.462 * S,
        backTopY: 0.885 * S,
        lumbarY: 0.548 * S,
        backReclineZ: -0.055 * S,
        legFootSpreadX: seatWidth * 0.5 * S - 0.022 * S,
        legTopSpreadX: seatWidth * 0.5 * S - 0.044 * S,
        legFootSpreadZ: 0.215 * S,
        legTopSpreadZ: 0.190 * S,
        stretcherY: 0.165 * S,
        armY: 0.655 * S,
        rLegBot: 0.015 * S,
        rLegTop: 0.022 * S,
        rStileTop: 0.017 * S
    });

    const fabricMicro = colorway === 'espresso_leather' ? 'leather' : 'cloth_fold';
    const fabricRough = colorway === 'espresso_leather' ? 0.68 : 0.86;

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: fabricRough, metalness: 0.01, microKind: fabricMicro
    });
    const matPiping = makeMat('mat_chair_piping', 'primary_surface', {
        color: pipingHex, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlide = makeMat('mat_chair_glide', 'secondary_trim', {
        color: pal.glide, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C9963E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3112';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3A240C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN', w * 0.5, h * 0.38, w - 40);
        ctx.font = '600 22px sans-serif';
        ctx.fillText('EST. NO. 04', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_linen;
        const pip = rHex(applied.accentColor, p.piping);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_fabric) {
            matByName.mat_chair_fabric.color.set(p.fabric);
            setBasePbr(matByName.mat_chair_fabric, { roughness: applied.colorway === 'espresso_leather' ? 0.68 : 0.86 });
        }
        if (matByName.mat_chair_piping) matByName.mat_chair_piping.color.set(pip);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_glide) matByName.mat_chair_glide.color.set(p.glide);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(glw);
            setDayEmissive(matByName.mat_chair_glow, glw, 0.08);
            setNightEmissive(matByName.mat_chair_glow, glw, 1.45);
        }
    });

    const apronCenterY = L.seatFrameTopY - L.apronH * 0.5;
    const apronBotY = L.seatFrameTopY - L.apronH;

    // 1. Splayed Legs, Brass Ferrules, Floor Glides & H-Stretchers
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.08, 0], [L.rLegBot * 1.05, 0.010 * S], [0, 0.010 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.04, 0], [L.rLegBot * 1.16, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const collarGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rLegBot * 1.05, -0.010 * S], [L.rLegBot * 1.18, 0], [L.rLegBot * 1.05, 0.010 * S], [0, 0.010 * S]
    ], 10);

    const stretcherPts = {};
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const botX = sx * L.legFootSpreadX;
            const botZ = sz * L.legFootSpreadZ;
            const topX = sx * L.legTopSpreadX;
            const topZ = sz * L.legTopSpreadZ;
            const topY = apronCenterY + 0.012 * S;

            const leg = markNamedPart(makeStrutBetween(`chair_leg_${tag}`, [botX, 0.008 * S, botZ], [topX, topY, topZ], [L.rLegBot, L.rLegTop], matWood, {
                parent: animGroup, embedA: 0.002 * S, embedB: 0.014 * S, radialSeg: 10
            }));
            const glide = makeMesh(`chair_glide_${tag}`, glideGeo, matGlide);
            glide.position.set(botX, 0, botZ);
            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(botX, 0.008 * S, botZ);
            ferrule.lookAt(topX, topY, topZ);
            ferrule.rotateX(Math.PI * 0.5);
            animGroup.add(glide, ferrule);

            const tS = L.stretcherY / topY;
            stretcherPts[tag] = [
                botX + (topX - botX) * tS,
                L.stretcherY,
                botZ + (topZ - botZ) * tS
            ];
            void leg;
        }

        const sideTag = sx > 0 ? 'l' : 'r';
        const pF = stretcherPts[`${sideTag}_f`];
        const pB = stretcherPts[`${sideTag}_b`];
        markNamedPart(makeStrutBetween(`chair_stretcher_side_${sideTag}`, pB, pF, 0.012 * S, matWoodDark, {
            parent: animGroup, embed: 0.014 * S, radialSeg: 8
        }));

        for (const endTag of ['f', 'b']) {
            const pt = stretcherPts[`${sideTag}_${endTag}`];
            const col = makeMesh(`chair_stretcher_collar_${sideTag}_${endTag}`, collarGeo, matBrass);
            col.position.set(pt[0], pt[1], pt[2]);
            col.rotation.x = Math.PI * 0.5;
            animGroup.add(col);
        }
    }

    const midL = [
        (stretcherPts.l_f[0] + stretcherPts.l_b[0]) * 0.5,
        L.stretcherY,
        (stretcherPts.l_f[2] + stretcherPts.l_b[2]) * 0.5 - 0.015 * S
    ];
    const midR = [
        (stretcherPts.r_f[0] + stretcherPts.r_b[0]) * 0.5,
        L.stretcherY,
        (stretcherPts.r_f[2] + stretcherPts.r_b[2]) * 0.5 - 0.015 * S
    ];
    markNamedPart(makeStrutBetween('chair_stretcher_center', midR, midL, 0.013 * S, matWoodDark, {
        parent: animGroup, embed: 0.014 * S, radialSeg: 8
    }));
    for (const [idx, mp] of [midL, midR].entries()) {
        const col = makeMesh(`chair_stretcher_mid_collar_${idx === 0 ? 'l' : 'r'}`, collarGeo, matBrass);
        col.position.set(mp[0], mp[1], mp[2]);
        col.rotation.z = Math.PI * 0.5;
        animGroup.add(col);
    }

    glideGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    // 2. Seat Apron Rails, Corner Gussets & Sculpted Seat Pan
    const apronFront = markNamedPart(makeMesh('chair_apron_front', makeRoundedBox(L.legTopSpreadX * 2 + 0.02 * S, L.apronH, L.apronThick, 0.006 * S, 2, smoothVal), matWood));
    apronFront.position.set(0, apronCenterY, L.legTopSpreadZ);
    const apronBack = makeMesh('chair_apron_back', makeRoundedBox(L.legTopSpreadX * 2 + 0.02 * S, L.apronH, L.apronThick, 0.006 * S, 2, smoothVal), matWood);
    apronBack.position.set(0, apronCenterY, -L.legTopSpreadZ);
    animGroup.add(apronFront, apronBack);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const apronSide = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(L.apronThick, L.apronH, L.legTopSpreadZ * 2 + 0.01 * S, 0.006 * S, 2, smoothVal), matWood);
        apronSide.position.set(sx * L.legTopSpreadX, apronCenterY, 0);
        animGroup.add(apronSide);
        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`chair_corner_gusset_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.044 * S, 0.030 * S, 0.044 * S, 0.005 * S, 1, 2.5), matWoodDark);
            gusset.position.set(sx * (L.legTopSpreadX - 0.020 * S), apronCenterY - 0.008 * S, sz * (L.legTopSpreadZ - 0.020 * S));
            animGroup.add(gusset);
        }
    }

    const seatPan = markNamedPart(makeMesh('chair_seat_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, 0.024 * S, L.seatD, 0.010 * S, 2, smoothVal)), matWood));
    seatPan.position.set(0, L.seatFrameTopY + 0.004 * S, 0.008 * S);
    animGroup.add(seatPan);

    // 3. Plump Upholstered Cushion, Perimeter Piping & Tufted Buttons
    const cushW = L.seatW - 0.024 * S;
    const cushD = L.seatD - 0.032 * S;
    const cushY = L.seatFrameTopY + 0.012 * S + L.cushionH * 0.5;
    const cushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(cushW, L.cushionH, cushD, 0.022 * S, 3, 2.2), matFabric));
    cushion.position.set(0, cushY, 0.016 * S);
    animGroup.add(cushion);

    const pipHW = cushW * 0.48;
    const pipHD = cushD * 0.47;
    const pipY = cushY + L.cushionH * 0.22;
    const pipZ0 = 0.016 * S;
    const pipingPts = [
        [-pipHW, pipY, pipZ0 + pipHD * 0.85],
        [-pipHW * 0.82, pipY, pipZ0 + pipHD],
        [pipHW * 0.82, pipY, pipZ0 + pipHD],
        [pipHW, pipY, pipZ0 + pipHD * 0.85],
        [pipHW, pipY, pipZ0 - pipHD * 0.85],
        [pipHW * 0.82, pipY, pipZ0 - pipHD],
        [-pipHW * 0.82, pipY, pipZ0 - pipHD],
        [-pipHW, pipY, pipZ0 - pipHD * 0.85]
    ];
    const piping = makeMesh('chair_seat_piping', makeTaperedTube(pipingPts, 0.0055 * S, 32, 6, { closed: true }), matPiping);
    animGroup.add(piping);

    const buttonGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.002 * S], [0.007 * S, 0.006 * S], [0, 0.007 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const btn = makeMesh(`chair_cushion_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttonGeo, matPiping);
            btn.position.set(sx * cushW * 0.24, cushY + L.cushionH * 0.46, pipZ0 + sz * cushD * 0.22);
            animGroup.add(btn);
        }
    }
    buttonGeo.dispose();

    // 4. Continuous Rear Backrest Stiles, Lower Lumbar Rail & Curved Crest Rail
    const stileBotY = apronCenterY;
    const stileTopY = L.backTopY - 0.022 * S;
    const stileBotZ = -L.legTopSpreadZ;
    const stileTopZ = stileBotZ + L.backReclineZ;
    const evalStileZ = (y) => stileBotZ + (stileTopZ - stileBotZ) * ((y - stileBotY) / (stileTopY - stileBotY));

    const finialGeo = makeLatheProfile([[0, 0], [L.rStileTop * 1.05, 0], [L.rStileTop * 0.85, 0.016 * S], [0, 0.022 * S]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xPos = sx * L.legTopSpreadX;
        markNamedPart(makeStrutBetween(`chair_back_stile_${tag}`, [xPos, stileBotY, stileBotZ], [xPos, stileTopY, stileTopZ], [L.rLegTop * 0.96, L.rStileTop], matWood, {
            parent: animGroup, embedA: 0.012 * S, embedB: 0.008 * S, radialSeg: 10
        }));
        const finial = makeMesh(`chair_stile_cap_${tag}`, finialGeo, matBrass);
        finial.position.set(xPos, stileTopY + 0.002 * S, stileTopZ);
        animGroup.add(finial);
    }
    finialGeo.dispose();

    const lumbarZ = evalStileZ(L.lumbarY);
    const lumbarRail = markNamedPart(makeMesh('chair_lumbar_rail', makeRoundedBox(L.legTopSpreadX * 2 + 0.01 * S, 0.036 * S, 0.026 * S, 0.008 * S, 2, smoothVal), matWood));
    lumbarRail.position.set(0, L.lumbarY, lumbarZ);
    animGroup.add(lumbarRail);

    const crestW = L.legTopSpreadX * 2 + 0.044 * S;
    const crestH = 0.078 * S;
    const crestY = L.backTopY - crestH * 0.44;
    const crestZ = evalStileZ(crestY) - 0.006 * S;
    const crestRail = markNamedPart(makeMesh('chair_crest_rail', bakeConvexEdgeHighlight(makeCurvedPatch(crestW, crestH, 0.028 * S, -0.34 / S, 0, { segX: 12, segY: 4 })), matWood));
    crestRail.position.set(0, crestY, crestZ);
    crestRail.rotation.x = -0.10;
    animGroup.add(crestRail);

    // 5. Structure Knob: Backrest Style ('spindle' | 'slat' | 'upholstered')
    const backSpanW = L.legTopSpreadX * 2 - 0.05 * S;
    if (backStyle === 'spindle') {
        const spindleCount = 5;
        const spLen = (crestY - L.lumbarY) + 0.016 * S;
        const spindleGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.009 * S, spLen * 0.25], [0.0125 * S, spLen * 0.50],
            [0.009 * S, spLen * 0.75], [0.008 * S, spLen], [0, spLen]
        ], 8);
        for (let i = 0; i < spindleCount; i++) {
            const frac = (i / (spindleCount - 1)) - 0.5;
            const sx = frac * backSpanW;
            const zCurve = -Math.cos(frac * Math.PI) * 0.014 * S;
            const sp = makeMesh(`chair_back_spindle_${i + 1}`, spindleGeo, matWoodDark);
            sp.position.set(sx, L.lumbarY - 0.006 * S, lumbarZ + zCurve);
            sp.rotation.x = -0.125;
            animGroup.add(sp);
        }
        spindleGeo.dispose();
    } else if (backStyle === 'slat') {
        const slatCount = 3;
        for (let i = 0; i < slatCount; i++) {
            const frac = (i + 0.65) / (slatCount + 0.3);
            const sy = L.lumbarY + (crestY - L.lumbarY) * frac;
            const sz = evalStileZ(sy) - 0.005 * S;
            const slat = makeMesh(`chair_back_slat_${i + 1}`, makeCurvedPatch(L.legTopSpreadX * 2 + 0.01 * S, 0.052 * S, 0.018 * S, -0.32 / S, 0, { segX: 10, segY: 2 }), matWoodDark);
            slat.position.set(0, sy, sz);
            slat.rotation.x = -0.10;
            animGroup.add(slat);
            for (const sgn of [-1, 1]) {
                const pin = makeMesh(`chair_slat_pin_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
                pin.position.set(sgn * L.legTopSpreadX, sy, sz - 0.014 * S);
                animGroup.add(pin);
            }
        }
    } else {
        const padH = (crestY - L.lumbarY) - 0.024 * S;
        const padY = (crestY + L.lumbarY) * 0.5;
        const padZ = evalStileZ(padY);
        const backPad = markNamedPart(makeMesh('chair_back_cushion', makeRoundedBox(backSpanW + 0.02 * S, padH, 0.044 * S, 0.018 * S, 3, 2.2), matFabric));
        backPad.position.set(0, padY, padZ + 0.012 * S);
        backPad.rotation.x = -0.11;
        const backShell = makeMesh('chair_back_wood_shell', makeRecessedPanel(backSpanW + 0.032 * S, padH + 0.012 * S, 0.022 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark);
        backShell.position.set(0, padY, padZ - 0.012 * S);
        backShell.rotation.x = -0.11;
        animGroup.add(backPad, backShell);
    }

    // 6. Rear Artisan Brass Maker Plaque & Night Inlay Studs (Back 3/4 Polish)
    const plaqueFrame = markNamedPart(makeMesh('chair_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass));
    plaqueFrame.position.set(0, crestY, crestZ - 0.018 * S);
    plaqueFrame.rotation.x = -0.10;
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.082 * S, 0.032 * S], {
        face: '-z', surfaceOffset: 0.0035, alignToNormal: true, parent: plaqueFrame
    });

    for (const sx of [-1, 1]) {
        const stud = makeMesh(`chair_night_inlay_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.004 * S, 1, 2.5), matGlow, false);
        stud.position.set(sx * 0.068 * S, crestY, crestZ - 0.018 * S);
        stud.rotation.x = -0.10;
        animGroup.add(stud);
    }

    // 7. Structure Knob: Optional Sculpted Armrests & Front Arm Uprights
    if (hasArmrests) {
        const armPostCollarGeo = makeLatheProfile([[0, -0.008 * S], [0.016 * S, -0.008 * S], [0.018 * S, 0], [0.016 * S, 0.008 * S], [0, 0.008 * S]], 8);
        const armRearZ = evalStileZ(L.armY);
        const armFrontZ = L.legTopSpreadZ - 0.025 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * (L.legTopSpreadX + 0.016 * S);
            const armPts = [
                [sx * L.legTopSpreadX, L.armY, armRearZ],
                [ax, L.armY + 0.006 * S, (armRearZ + armFrontZ) * 0.5],
                [ax, L.armY, armFrontZ + 0.025 * S]
            ];
            const armRail = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeTaperedTube(armPts, [0.017 * S, 0.020 * S, 0.018 * S], 14, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] }), matWood));
            animGroup.add(armRail);

            const postBotX = sx * (L.legTopSpreadX + 0.004 * S);
            makeStrutBetween(`chair_arm_post_${tag}`, [postBotX, L.seatFrameTopY - 0.005 * S, armFrontZ], [ax, L.armY - 0.004 * S, armFrontZ], [0.015 * S, 0.012 * S], matWoodDark, {
                parent: animGroup, embed: 0.012 * S, radialSeg: 8
            });

            const cBot = makeMesh(`chair_arm_collar_bot_${tag}`, armPostCollarGeo, matBrass);
            cBot.position.set(postBotX, L.seatFrameTopY + 0.016 * S, armFrontZ);
            const cTop = makeMesh(`chair_arm_collar_top_${tag}`, armPostCollarGeo, matBrass);
            cTop.position.set(ax, L.armY - 0.024 * S, armFrontZ);
            animGroup.add(cBot, cTop);
        }
        armPostCollarGeo.dispose();
    }

    // 8. Ergonomic Seat Socket & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });

    const colW = (hasArmrests ? L.seatW + 0.06 * S : L.seatW) * 0.5;
    addCollider({
        name: 'col_chair_base_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatTopY * 0.5, 0],
        halfExtents: [colW, L.seatTopY * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatTopY + L.backTopY) * 0.5, stileTopZ + 0.025 * S],
        halfExtents: [colW, (L.backTopY - L.seatTopY) * 0.5, 0.055 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}