// Asset: giant_wooden_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Monumental artisan timber bench with recessed joinery, forged iron hardware, brass plaque, cushions & optional side lantern.

export const meta = {
    id: 'giant_wooden_bench',
    name: 'Giant Wooden Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'public_seating', 'surface_placement'],
    sceneTags: ['bench', 'giant', 'wooden', 'timber', 'seating', 'furniture', 'campus', 'park', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'aged_oak', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.60, min: 2.00, max: 3.20, step: 0.20 },
        backrestStyle: { type: 'select', group: 'structure', default: 'slatted', options: ['slatted', 'grand_arch', 'backless'] },
        hasSideLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Campus Bench',
            values: { colorway: 'warm_cedar', accentColor: '', widthSpan: 2.60, backrestStyle: 'slatted', hasSideLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Backless Pine Bench',
            values: { colorway: 'nordic_pine', accentColor: '', widthSpan: 2.00, backrestStyle: 'backless', hasSideLantern: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Arched Oak Bench',
            values: { colorway: 'aged_oak', accentColor: '', widthSpan: 3.20, backrestStyle: 'grand_arch', hasSideLantern: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Evening Lantern Bench',
            values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', widthSpan: 2.60, backrestStyle: 'grand_arch', hasSideLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Courtyard Bench',
            values: { colorway: 'aged_oak', accentColor: '#00E5FF', widthSpan: 2.80, backrestStyle: 'slatted', hasSideLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['campus_timber_pergola', 'vintage_park_lamppost', 'wooden_picnic_table', 'campus_notice_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'aged_oak', 'nordic_pine'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 2.00, 3.20, 2.60);
    const backrestStyle = pick(options.backrestStyle, ['slatted', 'grand_arch', 'backless'], 'slatted');
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, backrestStyle, hasSideLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cushion: '#3B6E52', pillow: '#C93B4B', glow: '#FF9E2C' },
        aged_oak: { wood: '#7D5836', darkWood: '#4E341E', iron: '#2F353E', brass: '#C79645', cushion: '#2F5588', pillow: '#D4A24C', glow: '#FFB85C' },
        nordic_pine: { wood: '#C9A16B', darkWood: '#8F6A3F', iron: '#444C56', brass: '#B8C4D0', cushion: '#4F6D7A', pillow: '#D96B43', glow: '#FFE58F' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterTrestle = widthSpan >= 2.40;
    const hasBackrest = backrestStyle !== 'backless';
    const isGrandArch = backrestStyle === 'grand_arch';

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        seatD: 0.72 * S,
        seatH: 0.46 * S,
        plankThick: 0.068 * S,
        plankGap: 0.014 * S,
        apronH: 0.145 * S,
        apronThick: 0.052 * S,
        legW: 0.125 * S,
        legD: 0.125 * S,
        legInsetX: 0.24 * S,
        legInsetZ: 0.115 * S,
        stretcherY: 0.175 * S,
        armH: 0.24 * S,
        armW: 0.11 * S,
        armThick: 0.064 * S,
        backH: (isGrandArch ? 0.64 : 0.54) * S,
        backTilt: -0.15,
        stanchionW: 0.095 * S,
        stanchionD: 0.085 * S,
        lanternPostH: 1.56 * S,
        smooth: roleProfile.smoothness || 2.4,
        bevelSeg: roleProfile.bevelSegments || 2,
        hasCenterTrestle,
        hasBackrest,
        isGrandArch
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_bench_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCushion = makeMat('mat_bench_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_bench_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bench_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#8F6B32';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F2D08B';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CENTENNIAL TIMBER', w * 0.5, h * 0.42, w - 80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('HERITAGE BENCH · EST. 1924', w * 0.5, h * 0.70, w - 90);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_dark_wood) matByName.mat_bench_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_pillow) matByName.mat_bench_pillow.color.set(p.pillow);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.25);
            setNightEmissive(matByName.mat_bench_glow, g, 1.60);
        }
    });

    const seatBotY = L.seatH - L.plankThick;
    const legH = seatBotY + 0.015 * S;
    const legZ = L.seatD * 0.5 - L.legInsetZ;
    const endLegX = L.benchW * 0.5 - L.legInsetX;
    const trestleXs = L.hasCenterTrestle ? [-endLegX, 0, endLegX] : [-endLegX, endLegX];
    const trestleTags = L.hasCenterTrestle ? ['r', 'c', 'l'] : ['r', 'l'];

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, legH, L.legD, 0.020 * S, { segments: L.bevelSeg, smoothness: L.smooth, taper: 0.90 }));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.024 * S, 0.055 * S, L.legD + 0.024 * S, 0.012 * S, L.bevelSeg, 2.5));
    const bearerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.016 * S, 0.095 * S, L.seatD - 0.06 * S, 0.014 * S, L.bevelSeg, L.smooth));
    const sideTieGeo = makeRoundedBox(L.legW * 0.72, 0.082 * S, legZ * 2 + 0.04 * S, 0.012 * S, L.bevelSeg, L.smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.008 * S], [0.012 * S, 0.016 * S], [0, 0.018 * S]], 8);

    for (let i = 0; i < trestleXs.length; i++) {
        const tx = trestleXs[i];
        const tag = trestleTags[i];

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const leg = markNamedPart(makeMesh(`bench_leg_${tag}_${zTag}`, legGeo, matDarkWood));
            leg.position.set(tx, legH * 0.5, sz * legZ);
            const shoe = makeMesh(`bench_foot_shoe_${tag}_${zTag}`, shoeGeo, matIron);
            shoe.position.set(tx, 0.0275 * S, sz * legZ);
            animGroup.add(leg, shoe);
        }

        const bearer = markNamedPart(makeMesh(`bench_bearer_${tag}`, bearerGeo, matDarkWood));
        bearer.position.set(tx, seatBotY - 0.040 * S, 0);
        const sideTie = makeMesh(`bench_side_tie_${tag}`, sideTieGeo, matDarkWood);
        sideTie.position.set(tx, L.stretcherY, 0);
        animGroup.add(bearer, sideTie);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const bracket = makeMesh(`bench_leg_strap_${tag}_${zTag}`, makeRoundedBox(L.legW + 0.022 * S, 0.065 * S, 0.020 * S, 0.005 * S, 1, 2.5), matIron);
            bracket.position.set(tx, seatBotY - 0.055 * S, sz * (legZ + L.legD * 0.5 + 0.004 * S));
            animGroup.add(bracket);
        }
    }
    legGeo.dispose();
    shoeGeo.dispose();
    bearerGeo.dispose();
    sideTieGeo.dispose();

    const stretcherSpan = endLegX * 2 + L.legW * 0.6;
    const mainStretcher = markNamedPart(makeMesh('bench_stretcher_main', bakeConvexEdgeHighlight(makeRoundedBox(stretcherSpan, 0.092 * S, 0.095 * S, 0.014 * S, L.bevelSeg, L.smooth)), matDarkWood));
    mainStretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(mainStretcher);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const braceX0 = sx * (endLegX - 0.02 * S);
        const braceX1 = sx * (endLegX - 0.36 * S);
        makeStrutBetween(`bench_knee_brace_${sTag}`, [braceX0, L.stretcherY + 0.01 * S, 0], [braceX1, seatBotY - 0.03 * S, 0], 0.034 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        const wedge = makeMesh(`bench_tenon_wedge_${sTag}`, makeRoundedBox(0.036 * S, 0.056 * S, 0.058 * S, 0.006 * S, 1, 2.4), matBrass);
        wedge.position.set(sx * (endLegX + L.legW * 0.5 + 0.010 * S), L.stretcherY, 0);
        animGroup.add(wedge);
    }

    const apronW = endLegX * 2 - L.legW * 0.7;
    const apronY = seatBotY - L.apronH * 0.5 + 0.008 * S;
    const apronFront = markNamedPart(makeMesh('bench_apron_front', makeRecessedPanel(apronW, L.apronH, L.apronThick, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }), matDarkWood));
    apronFront.position.set(0, apronY, legZ - 0.010 * S);
    const apronRear = markNamedPart(makeMesh('bench_apron_rear', makeRecessedPanel(apronW, L.apronH, L.apronThick, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }), matDarkWood));
    apronRear.position.set(0, apronY, -legZ + 0.010 * S);
    animGroup.add(apronFront, apronRear);

    for (const sx of [-0.62, 0.62]) {
        const rearRib = makeMesh(`bench_rear_rib_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, L.apronH - 0.016 * S, 0.026 * S, 0.006 * S, 1, 2.5), matIron);
        rearRib.position.set(sx * (apronW * 0.5), apronY, -legZ - 0.012 * S);
        animGroup.add(rearRib);
    }

    const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.125 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaque, [0.355 * S, 0.095 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    const plankCount = 4;
    const plankD = (L.seatD - (plankCount - 1) * L.plankGap) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.plankThick, plankD, 0.016 * S, L.bevelSeg, L.smooth));
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.seatD * 0.5 + plankD * 0.5 + i * (plankD + L.plankGap);
        const plank = markNamedPart(makeMesh(`bench_seat_plank_${i}`, plankGeo, matWood));
        plank.position.set(0, L.seatH - L.plankThick * 0.5, pz);
        plank.rotation.x = (rand() - 0.5) * 0.012;
        animGroup.add(plank);

        for (let t = 0; t < trestleXs.length; t++) {
            const bolt = makeMesh(`bench_seat_bolt_${i}_${t}`, boltGeo, matBrass);
            bolt.position.set(trestleXs[t], L.seatH - 0.003 * S, pz);
            animGroup.add(bolt);
        }
    }
    plankGeo.dispose();

    const rPost = 0.044 * S;
    const armPostH = L.armH - L.armThick * 0.5 + 0.015 * S;
    const armPostGeo = makeLatheProfile([
        [0, 0], [rPost * 1.15, 0], [rPost * 1.15, 0.03 * S], [rPost * 0.86, 0.065 * S],
        [rPost * 1.05, armPostH * 0.52], [rPost * 0.84, armPostH - 0.04 * S],
        [rPost * 1.12, armPostH], [0, armPostH]
    ], 10);
    const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, L.seatD + 0.04 * S, 0.020 * S, L.bevelSeg, L.smooth));
    const armClampGeo = makeRoundedBox(L.armW + 0.022 * S, L.armThick + 0.014 * S, 0.048 * S, 0.008 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armX = sx * (L.benchW * 0.5 - L.armW * 0.5 - 0.04 * S);
        const armY = L.seatH + L.armH;

        const armBeam = markNamedPart(makeMesh(`bench_armrest_${tag}`, armBeamGeo, matDarkWood));
        armBeam.position.set(armX, armY, 0.01 * S);
        animGroup.add(armBeam);

        const frontPost = makeMesh(`bench_arm_post_f_${tag}`, armPostGeo, matDarkWood);
        frontPost.position.set(armX, L.seatH - 0.012 * S, legZ);
        animGroup.add(frontPost);

        const rearPost = makeMesh(`bench_arm_post_b_${tag}`, armPostGeo, matDarkWood);
        rearPost.position.set(armX, L.seatH - 0.012 * S, -legZ);
        animGroup.add(rearPost);

        const frontClamp = makeMesh(`bench_arm_clamp_${tag}`, armClampGeo, matIron);
        frontClamp.position.set(armX, armY, legZ);
        animGroup.add(frontClamp);
    }
    armPostGeo.dispose();
    armBeamGeo.dispose();
    armClampGeo.dispose();

    if (L.hasBackrest) {
        const backBaseZ = -L.seatD * 0.5 + 0.08 * S;
        const stanchionH = L.backH + 0.14 * S;
        const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, stanchionH, L.stanchionD, 0.018 * S, L.bevelSeg, L.smooth));
        const spineStrapGeo = makeRoundedBox(0.046 * S, stanchionH * 0.74, 0.018 * S, 0.005 * S, 1, 2.5);

        for (let i = 0; i < trestleXs.length; i++) {
            const tx = trestleXs[i];
            const tag = trestleTags[i];
            const st = markNamedPart(makeMesh(`bench_stanchion_${tag}`, stanchionGeo, matDarkWood));
            st.position.set(tx, L.seatH + L.backH * 0.5 - 0.05 * S, backBaseZ + Math.sin(L.backTilt) * (L.backH * 0.5));
            st.rotation.x = L.backTilt;
            animGroup.add(st);

            const strap = makeMesh(`bench_back_strap_${tag}`, spineStrapGeo, matIron);
            strap.position.set(tx, L.seatH + L.backH * 0.48, backBaseZ + Math.sin(L.backTilt) * (L.backH * 0.48) - L.stanchionD * 0.5 - 0.006 * S);
            strap.rotation.x = L.backTilt;
            animGroup.add(strap);
        }
        stanchionGeo.dispose();
        spineStrapGeo.dispose();

        const slatCount = 3;
        const slatH = 0.105 * S;
        const slatThick = 0.046 * S;
        const slatW = L.benchW - 0.12 * S;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, slatThick, 0.014 * S, L.bevelSeg, L.smooth));
        for (let i = 0; i < slatCount; i++) {
            const frac = 0.28 + i * 0.27;
            const sy = L.seatH + L.backH * frac;
            const sz = backBaseZ + Math.sin(L.backTilt) * (L.backH * frac) + L.stanchionD * 0.5 + slatThick * 0.35;
            const slat = markNamedPart(makeMesh(`bench_back_slat_${i}`, slatGeo, matWood));
            slat.position.set(0, sy, sz);
            slat.rotation.x = L.backTilt;
            slat.rotation.z = (rand() - 0.5) * 0.008;
            animGroup.add(slat);

            for (let t = 0; t < trestleXs.length; t++) {
                const rearBolt = makeMesh(`bench_back_bolt_${i}_${t}`, boltGeo, matBrass);
                rearBolt.position.set(trestleXs[t], sy, sz - slatThick * 0.5 - L.stanchionD - 0.008 * S);
                rearBolt.rotation.x = -Math.PI * 0.5 + L.backTilt;
                animGroup.add(rearBolt);
            }
        }
        slatGeo.dispose();

        if (L.isGrandArch) {
            const halfArchW = slatW * 0.5;
            const archPts = [];
            const archSteps = 12;
            for (let i = 0; i <= archSteps; i++) {
                const u = -1 + (2 * i) / archSteps;
                const x = u * halfArchW;
                const topY = 0.095 * S + (1 - u * u) * 0.145 * S;
                archPts.push([x, topY]);
            }
            for (let i = archSteps; i >= 0; i--) {
                const u = -1 + (2 * i) / archSteps;
                const x = u * halfArchW;
                const botY = (1 - u * u) * 0.055 * S;
                archPts.push([x, botY]);
            }
            const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.062 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 }));
            const archCrest = markNamedPart(makeMesh('bench_arch_crest', archGeo, matDarkWood));
            const crestY = L.seatH + L.backH * 0.94;
            const crestZ = backBaseZ + Math.sin(L.backTilt) * (L.backH * 0.94);
            archCrest.position.set(0, crestY, crestZ);
            archCrest.rotation.x = L.backTilt;
            animGroup.add(archCrest);

            const medallionGeo = makeLatheProfile([
                [0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S], [0.052 * S, 0.032 * S], [0, 0.036 * S]
            ], 12);
            const medallion = makeMesh('bench_crest_medallion', medallionGeo, matBrass);
            medallion.position.set(0, crestY + 0.14 * S, crestZ + 0.032 * S);
            medallion.rotation.x = Math.PI * 0.5 + L.backTilt;
            animGroup.add(medallion);
            medallionGeo.dispose();

            const finialGeo = makeLatheProfile([
                [0, 0], [0.044 * S, 0], [0.048 * S, 0.025 * S], [0.028 * S, 0.052 * S],
                [0.046 * S, 0.092 * S], [0.026 * S, 0.128 * S], [0, 0.148 * S]
            ], 10);
            for (const sx of [-1, 1]) {
                const fin = makeMesh(`bench_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
                fin.position.set(sx * endLegX, L.seatH + L.backH + 0.015 * S, backBaseZ + Math.sin(L.backTilt) * (L.backH + 0.015 * S));
                fin.rotation.x = L.backTilt;
                animGroup.add(fin);
            }
            finialGeo.dispose();
        }
    }
    boltGeo.dispose();

    const cushionW = Math.min(0.82 * S, L.benchW * 0.34);
    const cushionX = L.benchW * 0.5 - L.armW - cushionW * 0.5 - 0.10 * S;
    const cushion = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(cushionW, 0.072 * S, L.seatD * 0.72, 0.032 * S, 3, 2.2), matCushion));
    cushion.position.set(cushionX, L.seatH + 0.032 * S, 0.01 * S);
    cushion.rotation.y = 0.035;
    animGroup.add(cushion);

    const pillow = makeMesh('bench_throw_pillow', makeRoundedBox(0.32 * S, 0.24 * S, 0.105 * S, 0.042 * S, 3, 2.15), matPillow);
    pillow.position.set(cushionX + cushionW * 0.22, L.seatH + 0.175 * S, -L.seatD * 0.18);
    pillow.rotation.set(-0.26, -0.34, 0.14);
    animGroup.add(pillow);

    if (hasSideLantern) {
        const postX = -(L.benchW * 0.5 + 0.048 * S);
        const postZ = -legZ;
        const postMesh = markNamedPart(makeMesh('bench_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.lanternPostH, 0.095 * S, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.86 })), matDarkWood));
        postMesh.position.set(postX, L.lanternPostH * 0.5, postZ);
        animGroup.add(postMesh);

        const postShoe = makeMesh('bench_lantern_post_shoe', makeRoundedBox(0.125 * S, 0.065 * S, 0.125 * S, 0.012 * S, 2, 2.5), matIron);
        postShoe.position.set(postX, 0.0325 * S, postZ);
        animGroup.add(postShoe);

        const postCollarA = makeMesh('bench_lantern_collar_low', makeRoundedBox(0.116 * S, 0.055 * S, 0.116 * S, 0.008 * S, 1, 2.5), matIron);
        postCollarA.position.set(postX, seatBotY, postZ);
        const postCollarB = makeMesh('bench_lantern_collar_mid', makeRoundedBox(0.112 * S, 0.055 * S, 0.112 * S, 0.008 * S, 1, 2.5), matIron);
        postCollarB.position.set(postX, L.seatH + L.armH, postZ);
        animGroup.add(postCollarA, postCollarB);

        makeStrutBetween('bench_lantern_tie_low', [postX, seatBotY, postZ], [-endLegX, seatBotY, postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bench_lantern_tie_arm', [postX, L.seatH + L.armH, postZ], [-(L.benchW * 0.5 - L.armW * 0.5 - 0.04 * S), L.seatH + L.armH, postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const topCapGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.058 * S, 0.026 * S], [0.030 * S, 0.058 * S], [0, 0.072 * S]], 8);
        const postCap = makeMesh('bench_lantern_post_cap', topCapGeo, matBrass);
        postCap.position.set(postX, L.lanternPostH - 0.005 * S, postZ);
        animGroup.add(postCap);
        topCapGeo.dispose();

        const armPts = [
            [postX, L.lanternPostH - 0.16 * S, postZ],
            [postX + 0.02 * S, L.lanternPostH - 0.04 * S, postZ + 0.11 * S],
            [postX + 0.06 * S, L.lanternPostH + 0.02 * S, postZ + 0.24 * S],
            [postX + 0.08 * S, L.lanternPostH - 0.05 * S, postZ + 0.34 * S]
        ];
        const gallows = makeMesh('bench_lantern_gallows', makeTaperedTube(armPts, [0.020 * S, 0.017 * S, 0.015 * S, 0.013 * S], 14, 8), matIron);
        animGroup.add(gallows);

        const lx = postX + 0.08 * S;
        const lz = postZ + 0.34 * S;
        const lyTop = L.lanternPostH - 0.05 * S;
        const lanH = 0.24 * S;
        const rLantern = 0.085 * S;

        const lanRoofGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.28, 0], [rLantern * 1.12, 0.024 * S],
            [rLantern * 0.45, 0.078 * S], [rLantern * 0.22, 0.105 * S], [0, 0.115 * S]
        ], 8);
        const lanRoof = markNamedPart(makeMesh('bench_lantern_roof', lanRoofGeo, matIron));
        lanRoof.position.set(lx, lyTop - 0.11 * S, lz);
        animGroup.add(lanRoof);
        lanRoofGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.45, 0.012 * S], [rLantern * 1.02, 0.036 * S],
            [rLantern * 1.02, 0.056 * S], [0, 0.056 * S]
        ], 8);
        const lanBase = makeMesh('bench_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lx, lyTop - 0.11 * S - lanH - 0.042 * S, lz);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassY = lyTop - 0.11 * S - lanH * 0.5;
        const lanGlass = makeMesh('bench_lantern_glass', makeRoundedBox(rLantern * 1.55, lanH, rLantern * 1.55, 0.016 * S, 2, 2.4), matGlass, false);
        lanGlass.position.set(lx, lanGlassY, lz);
        animGroup.add(lanGlass);

        const lanCoreGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0.012 * S], [0.036 * S, 0.055 * S], [0.024 * S, 0.095 * S], [0, 0.110 * S]
        ], 10);
        const lanCore = markNamedPart(makeMesh('bench_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lx, lanGlassY - 0.055 * S, lz);
        animGroup.add(lanCore);
        lanCoreGeo.dispose();

        const cornerOff = rLantern * 0.82;
        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                makeStrutBetween(
                    `bench_lantern_bar_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`,
                    [lx + cx * cornerOff, lyTop - 0.11 * S, lz + cz * cornerOff],
                    [lx + cx * cornerOff * 0.88, lyTop - 0.11 * S - lanH, lz + cz * cornerOff * 0.88],
                    0.008 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
                );
            }
        }
    }

    const seatSlotSpan = Math.min(0.76 * S, L.benchW * 0.28);
    addSocket('seat_point', animGroup, [0, L.seatH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [seatSlotSpan, L.seatH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-seatSlotSpan, L.seatH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({
        name: 'col_bench_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatH + L.armH * 0.5) * 0.5, 0],
        halfExtents: [L.benchW * 0.5, (L.seatH + L.armH * 0.5) * 0.5, L.seatD * 0.52],
        layer: 'prop'
    });

    if (L.hasBackrest) {
        addCollider({
            name: 'col_bench_backrest',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.seatH + L.backH * 0.52, -L.seatD * 0.44],
            rot: [L.backTilt, 0, 0],
            halfExtents: [L.benchW * 0.48, L.backH * 0.54, 0.085 * S],
            layer: 'prop'
        });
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