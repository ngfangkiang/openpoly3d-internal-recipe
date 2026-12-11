// Asset: fantasy_elven_bench | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted elven garden bench with ogee filigree arch, optional velvet cushion & bolsters,
// and asymmetric moonstone vine lantern + bioluminescent blossom cluster.

export const meta = {
    id: 'fantasy_elven_bench',
    name: 'Fantasy Elven Bench',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'elven_garden_prop', 'night_lantern', 'surface_placement'],
    sceneTags: ['bench', 'elven', 'fantasy', 'garden', 'seating', 'filigree', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverleaf_marble', options: ['silverleaf_marble', 'autumn_heartwood', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchWidth: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.05, step: 0.20 },
        hasCanopyLantern: { type: 'boolean', group: 'structure', default: true },
        hasVelvetCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silverleaf Garden Bench', values: { colorway: 'silverleaf_marble', accentColor: '', benchWidth: 1.65, hasCanopyLantern: true, hasVelvetCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Heartwood Bench', values: { colorway: 'autumn_heartwood', accentColor: '', benchWidth: 1.25, hasCanopyLantern: false, hasVelvetCushion: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Moonlit Sanctuary', values: { colorway: 'moonlit_jade', accentColor: '', benchWidth: 2.05, hasCanopyLantern: true, hasVelvetCushion: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Lantern Bench', values: { colorway: 'moonlit_jade', accentColor: '#00E5FF', benchWidth: 1.65, hasCanopyLantern: true, hasVelvetCushion: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Cushioned Bench', values: { colorway: 'autumn_heartwood', accentColor: '#FF9E2C', benchWidth: 1.85, hasCanopyLantern: false, hasVelvetCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_moonwell_fountain', 'elven_starlight_lantern_post', 'elven_archway_pergola', 'elven_garden_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverleaf_marble', 'autumn_heartwood', 'moonlit_jade'], 'silverleaf_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchWidth = clamp(options.benchWidth, 1.25, 2.05, 1.65);
    const hasCanopyLantern = options.hasCanopyLantern !== undefined ? Boolean(options.hasCanopyLantern) : true;
    const hasVelvetCushion = options.hasVelvetCushion !== undefined ? Boolean(options.hasVelvetCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchWidth, hasCanopyLantern, hasVelvetCushion, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silverleaf_marble: { stone: '#E6E2D8', wood: '#9A7856', metal: '#D4A24C', cushion: '#2E6F5E', foliage: '#4E9A54', glow: '#7EE8FF' },
        autumn_heartwood: { stone: '#D6C4AA', wood: '#7A4A28', metal: '#D99B44', cushion: '#9A3442', foliage: '#C96B32', glow: '#FF9E2C' },
        moonlit_jade: { stone: '#CFDAD8', wood: '#485A60', metal: '#B8C8D4', cushion: '#325A92', foliage: '#3B8C6E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.silverleaf_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: benchWidth * S,
        seatD: 0.54 * S,
        seatY: 0.45 * S,
        seatThick: 0.056 * S,
        legH: 0.425 * S,
        legHalfX: (benchWidth * 0.5 - 0.11) * S,
        legFrontZ: 0.185 * S,
        legRearZ: -0.185 * S,
        armY: 0.66 * S,
        backTopY: 0.99 * S,
        backArchPeakY: 1.14 * S,
        backZ: -0.205 * S,
        cushionH: 0.072 * S,
        rMedallion: 0.132 * S,
        rBolster: 0.064 * S,
        rLantern: 0.072 * S
    });

    const matStone = makeMat('mat_elven_stone', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.02, microKind: 'stone' });
    const matWood = makeMat('mat_elven_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matMetal = makeMat('mat_elven_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCushion = makeMat('mat_elven_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_elven_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.48, metalness: 0.04 });
    const matGlow = makeMat('mat_elven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverleaf_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_metal) matByName.mat_elven_metal.color.set(p.metal);
        if (matByName.mat_elven_cushion) matByName.mat_elven_cushion.color.set(p.cushion);
        if (matByName.mat_elven_foliage) matByName.mat_elven_foliage.color.set(p.foliage);
        if (matByName.mat_elven_glow) {
            matByName.mat_elven_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_glow, g, 0.30);
            setNightEmissive(matByName.mat_elven_glow, g, 1.55);
        }
    });

    // Primary Seat Frame & Sculpted Deck Slats
    const seatFrameY = L.seatY - L.seatThick * 0.5;
    const seatFrame = markNamedPart(makeMesh('bench_seat_frame', makeRoundedBox(L.benchW, L.seatThick, L.seatD, 0.018 * S, 2, 2.45), matStone));
    seatFrame.position.set(0, seatFrameY, 0);
    animGroup.add(seatFrame);

    const apronH = 0.072 * S;
    const apronY = seatFrameY - L.seatThick * 0.5 - apronH * 0.38;
    const frontApron = markNamedPart(makeMesh('bench_apron_front', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.16 * S, apronH, 0.036 * S, 0.010 * S, 2, 2.5)), matWood));
    frontApron.position.set(0, apronY, L.legFrontZ);
    const rearApron = markNamedPart(makeMesh('bench_apron_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.16 * S, apronH, 0.036 * S, 0.010 * S, 2, 2.5)), matWood));
    rearApron.position.set(0, apronY, L.legRearZ);
    animGroup.add(frontApron, rearApron);

    const slatW = L.benchW - 0.14 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.45));
    for (let i = 0; i < 4; i++) {
        const sz = (-0.175 + i * 0.116) * S;
        const slat = makeMesh(`bench_seat_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(0, L.seatY + 0.009 * S, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Sculpted Turned Legs, Gilded Foot Shoes & Continuous Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.055 * S], [0.024 * S, 0.17 * S],
        [0.034 * S, 0.31 * S], [0.042 * S, L.legH], [0, L.legH]
    ], 10);
    const footGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.043 * S, 0.028 * S], [0.035 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.036 * S, 0.030 * S], [0.024 * S, 0.064 * S],
        [0.008 * S, 0.098 * S], [0, 0.108 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legHalfX;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz > 0 ? L.legFrontZ : L.legRearZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${sideTag}_${zTag}`, legGeo, matStone));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`bench_foot_${sideTag}_${zTag}`, footGeo, matMetal);
            foot.position.set(lx, 0, lz);
            animGroup.add(leg, foot);
        }

        // Arched side stretcher connecting front & rear legs
        const sideArchGeo = makeTaperedTube([
            [lx, 0.14 * S, L.legRearZ],
            [lx, 0.20 * S, 0],
            [lx, 0.14 * S, L.legFrontZ]
        ], [0.018 * S, 0.022 * S, 0.018 * S], 12, 8);
        animGroup.add(makeMesh(`bench_stretcher_side_${sideTag}`, sideArchGeo, matMetal));

        // Sweeping S-scroll armrest + front upright post
        makeStrutBetween(`bench_arm_post_${sideTag}`, [lx, L.seatY - 0.02 * S, L.legFrontZ], [lx, L.armY - 0.01 * S, L.legFrontZ + 0.015 * S], [0.024 * S, 0.020 * S], matStone, { parent: animGroup, embed: 0.015 * S });
        const armScrollGeo = makeTaperedTube([
            [lx, L.armY - 0.025 * S, L.legFrontZ + 0.085 * S],
            [lx, L.armY + 0.012 * S, L.legFrontZ + 0.03 * S],
            [lx, L.armY + 0.005 * S, 0],
            [lx, L.armY + 0.035 * S, L.legRearZ - 0.015 * S]
        ], [0.024 * S, 0.030 * S, 0.026 * S, 0.024 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const armMesh = markNamedPart(makeMesh(`bench_armrest_${sideTag}`, armScrollGeo, matWood));
        animGroup.add(armMesh);

        // Decorative gilded volute boss on armrest scroll tip
        const scrollBoss = makeMesh(`bench_arm_scroll_${sideTag}`, new THREE.SphereGeometry(0.028 * S, 8, 6), matMetal);
        scrollBoss.position.set(lx, L.armY - 0.024 * S, L.legFrontZ + 0.088 * S);
        animGroup.add(scrollBoss);

        // Curved rear backrest stile rising from rear leg
        const stileGeo = makeTaperedTube([
            [lx, L.seatY - 0.03 * S, L.legRearZ],
            [lx, L.armY + 0.04 * S, L.backZ],
            [lx - sx * 0.025 * S, L.backTopY, L.backZ - 0.025 * S]
        ], [0.032 * S, 0.028 * S, 0.024 * S], 12, 8);
        animGroup.add(markNamedPart(makeMesh(`bench_back_stile_${sideTag}`, stileGeo, matStone)));

        const stileFinial = makeMesh(`bench_back_finial_${sideTag}`, finialGeo, matMetal);
        stileFinial.position.set(lx - sx * 0.025 * S, L.backTopY - 0.008 * S, L.backZ - 0.025 * S);
        animGroup.add(stileFinial);
    }

    // Full-span lower rear stretcher rail + carved front apron rosette
    makeStrutBetween('bench_stretcher_rear', [-L.legHalfX, 0.14 * S, L.legRearZ], [L.legHalfX, 0.14 * S, L.legRearZ], 0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
    const apronBossGeo = makeRoundedBox(0.18 * S, 0.052 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const frontBoss = makeMesh('bench_apron_boss_front', apronBossGeo, matMetal);
    frontBoss.position.set(0, apronY, L.legFrontZ + 0.022 * S);
    const rearBoss = makeMesh('bench_apron_boss_rear', apronBossGeo, matMetal);
    rearBoss.position.set(0, apronY, L.legRearZ - 0.022 * S);
    animGroup.add(frontBoss, rearBoss);
    apronBossGeo.dispose();

    // Ogee Elven Backrest Arch, Lower Rail & Filigree Scroll Ribs
    const archSpanX = L.legHalfX - 0.025 * S;
    const backArchGeo = makeTaperedTube([
        [-archSpanX, L.backTopY - 0.01 * S, L.backZ - 0.025 * S],
        [-archSpanX * 0.55, L.backTopY + 0.03 * S, L.backZ - 0.028 * S],
        [-archSpanX * 0.18, L.backArchPeakY - 0.04 * S, L.backZ - 0.030 * S],
        [0, L.backArchPeakY, L.backZ - 0.030 * S],
        [archSpanX * 0.18, L.backArchPeakY - 0.04 * S, L.backZ - 0.030 * S],
        [archSpanX * 0.55, L.backTopY + 0.03 * S, L.backZ - 0.028 * S],
        [archSpanX, L.backTopY - 0.01 * S, L.backZ - 0.025 * S]
    ], [0.024 * S, 0.028 * S, 0.030 * S, 0.034 * S, 0.030 * S, 0.028 * S, 0.024 * S], 22, 8);
    animGroup.add(markNamedPart(makeMesh('bench_back_arch', backArchGeo, matWood)));

    const peakFinial = makeMesh('bench_arch_peak_finial', finialGeo, matMetal);
    peakFinial.position.set(0, L.backArchPeakY + 0.01 * S, L.backZ - 0.030 * S);
    animGroup.add(peakFinial);

    const backLowRail = makeMesh('bench_back_low_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.20 * S, 0.044 * S, 0.034 * S, 0.010 * S, 2, 2.5)), matWood);
    backLowRail.position.set(0, L.seatY + 0.13 * S, L.backZ);
    animGroup.add(backLowRail);

    // Central spine strut + gilded filigree medallion (detailed front & back)
    makeStrutBetween('bench_back_center_spine', [0, L.seatY + 0.13 * S, L.backZ], [0, L.backArchPeakY - 0.01 * S, L.backZ - 0.030 * S], 0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

    const medPts = [];
    for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * Math.PI * 2;
        medPts.push([Math.cos(ang) * L.rMedallion, Math.sin(ang) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.036 * S, 0.008 * S, { cornerRadius: 0.01 * S, bevelSegments: 2 }));
    const medY = L.backArchPeakY - 0.21 * S;
    const medZ = L.backZ - 0.024 * S;
    const medallion = markNamedPart(makeMesh('bench_elven_medallion', medGeo, matMetal));
    medallion.position.set(0, medY, medZ);
    animGroup.add(medallion);

    const filigreeDecalMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.wood, primaryColor: pal.metal, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.35, clipCircle: true });
    const decalDiam = L.rMedallion * 1.62;
    mountSurfaceDecal('bench_medallion_front', medallion, filigreeDecalMat, [decalDiam, decalDiam], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup });
    mountSurfaceDecal('bench_medallion_rear', medallion, filigreeDecalMat, [decalDiam, decalDiam], { face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup });

    // Symmetrical sweeping elven filigree ribs inside backrest
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const innerRibGeo = makeTaperedTube([
            [sx * archSpanX * 0.16, L.seatY + 0.13 * S, L.backZ],
            [sx * archSpanX * 0.36, L.seatY + 0.34 * S, L.backZ - 0.015 * S],
            [sx * archSpanX * 0.22, L.backArchPeakY - 0.07 * S, L.backZ - 0.028 * S]
        ], [0.013 * S, 0.015 * S, 0.012 * S], 12, 8);
        const outerRibGeo = makeTaperedTube([
            [sx * archSpanX * 0.44, L.seatY + 0.13 * S, L.backZ],
            [sx * archSpanX * 0.72, L.seatY + 0.36 * S, L.backZ - 0.015 * S],
            [sx * archSpanX * 0.56, L.backTopY + 0.02 * S, L.backZ - 0.026 * S]
        ], [0.013 * S, 0.015 * S, 0.012 * S], 12, 8);
        const cornerScrollGeo = makeTaperedTube([
            [sx * archSpanX * 0.72, L.seatY + 0.13 * S, L.backZ],
            [sx * archSpanX * 0.88, L.seatY + 0.28 * S, L.backZ - 0.012 * S],
            [sx * archSpanX * 0.96, L.backTopY - 0.06 * S, L.backZ - 0.022 * S]
        ], [0.012 * S, 0.014 * S, 0.012 * S], 10, 8);
        animGroup.add(
            makeMesh(`bench_filigree_in_${sideTag}`, innerRibGeo, matMetal),
            makeMesh(`bench_filigree_out_${sideTag}`, outerRibGeo, matMetal),
            makeMesh(`bench_filigree_side_${sideTag}`, cornerScrollGeo, matMetal)
        );
    }

    // Optional Plush Velvet Cushion & Bolster Pillows
    let seatSurfaceY = L.seatY + 0.020 * S;
    if (hasVelvetCushion) {
        const cushW = L.benchW - 0.24 * S;
        const cushD = L.seatD - 0.11 * S;
        const cushY = L.seatY + 0.012 * S + L.cushionH * 0.5;
        const cushion = markNamedPart(makeMesh('bench_velvet_cushion', makeRoundedBox(cushW, L.cushionH, cushD, 0.032 * S, 3, 2.2), matCushion));
        cushion.position.set(0, cushY, 0.015 * S);
        animGroup.add(cushion);

        const trimPipe = makeMesh('bench_cushion_piping', makeRoundedBox(cushW + 0.014 * S, 0.014 * S, cushD + 0.014 * S, 0.007 * S, 2, 2.5), matMetal);
        trimPipe.position.set(0, L.seatY + 0.024 * S, 0.015 * S);
        animGroup.add(trimPipe);

        const bolsterGeo = makeLatheProfile([
            [0, -0.175 * S], [L.rBolster * 0.72, -0.175 * S], [L.rBolster, -0.135 * S],
            [L.rBolster, 0.135 * S], [L.rBolster * 0.72, 0.175 * S], [0, 0.175 * S]
        ], 12);
        const buttonGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const bx = sx * (cushW * 0.5 - 0.08 * S);
            const by = cushY + L.cushionH * 0.5 + L.rBolster * 0.78;
            const bol = markNamedPart(makeMesh(`bench_bolster_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matCushion));
            bol.rotation.x = Math.PI * 0.5;
            bol.position.set(bx, by, 0.015 * S);
            const btnF = makeMesh(`bench_bolster_btn_${sx > 0 ? 'l' : 'r'}_f`, buttonGeo, matMetal);
            btnF.position.set(bx, by, 0.19 * S);
            const btnB = makeMesh(`bench_bolster_btn_${sx > 0 ? 'l' : 'r'}_b`, buttonGeo, matMetal);
            btnB.position.set(bx, by, -0.16 * S);
            animGroup.add(bol, btnF, btnB);
        }
        bolsterGeo.dispose(); buttonGeo.dispose();
        seatSurfaceY = cushY + L.cushionH * 0.5;
    }

    // Asymmetric Hero Accent: Left Arched Moonstone Lantern & Right Twining Vine Blossoms
    const leafPts = [[0, 0], [0.028 * S, 0.032 * S], [0.022 * S, 0.082 * S], [0, 0.115 * S], [-0.022 * S, 0.082 * S], [-0.028 * S, 0.032 * S]];
    const leafGeo = makeBeveledExtrude(leafPts, 0.010 * S, 0.003 * S, { cornerRadius: 0.004 * S });
    if (hasCanopyLantern) {
        const crookPts = [
            [L.legHalfX, L.armY + 0.02 * S, L.backZ],
            [L.legHalfX + 0.06 * S, L.backTopY + 0.18 * S, L.backZ - 0.04 * S],
            [L.legHalfX + 0.04 * S, L.backArchPeakY + 0.34 * S, -0.04 * S],
            [L.legHalfX - 0.04 * S, L.backArchPeakY + 0.44 * S, 0.12 * S]
        ];
        const crookMesh = markNamedPart(makeMesh('bench_lantern_crook', makeTaperedTube(crookPts, [0.026 * S, 0.022 * S, 0.018 * S, 0.014 * S], 18, 8), matWood));
        animGroup.add(crookMesh);

        const tip = crookPts[3];
        const lanternTopY = tip[1] - 0.12 * S;
        const lanternBotY = lanternTopY - 0.21 * S;
        makeStrutBetween('bench_lantern_chain', tip, [tip[0], lanternTopY + 0.05 * S, tip[2]], 0.008 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.82, 0.036 * S], [0.020 * S, 0.068 * S], [0, 0.082 * S]
        ], 8);
        const cupGeo = makeLatheProfile([
            [0, -0.056 * S], [0.016 * S, -0.038 * S], [L.rLantern * 0.76, -0.015 * S], [L.rLantern * 0.96, 0], [0, 0]
        ], 8);
        const crystalGeo = makeFaceted(makeLatheProfile([
            [0, -0.072 * S], [0.042 * S, -0.020 * S], [0.046 * S, 0.022 * S], [0, 0.072 * S]
        ], 6));

        const lCap = markNamedPart(makeMesh('bench_lantern_cap', capGeo, matMetal));
        lCap.position.set(tip[0], lanternTopY, tip[2]);
        const lCup = makeMesh('bench_lantern_cup', cupGeo, matMetal);
        lCup.position.set(tip[0], lanternBotY, tip[2]);
        const lCore = markNamedPart(makeMesh('bench_lantern_crystal', crystalGeo, matGlow, false));
        lCore.position.set(tip[0], (lanternTopY + lanternBotY) * 0.5, tip[2]);
        animGroup.add(lCap, lCup, lCore);

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
            const bx = tip[0] + Math.cos(ang) * L.rLantern * 0.84;
            const bz = tip[2] + Math.sin(ang) * L.rLantern * 0.84;
            makeStrutBetween(`bench_lantern_bar_${b + 1}`, [bx, lanternBotY, bz], [bx, lanternTopY, bz], 0.006 * S, matMetal, { parent: animGroup, embed: 0.01 * S });
        }
        capGeo.dispose(); cupGeo.dispose(); crystalGeo.dispose();

        // Crook accent leaves
        for (const [li, lx, ly, lz, ry, rz] of [
            [1, L.legHalfX + 0.055 * S, L.backTopY + 0.14 * S, L.backZ - 0.03 * S, 0.4, -0.65],
            [2, L.legHalfX + 0.045 * S, L.backArchPeakY + 0.28 * S, -0.06 * S, -0.5, -0.85],
            [3, L.legHalfX + 0.01 * S, L.backArchPeakY + 0.40 * S, 0.05 * S, 0.7, -1.10]
        ]) {
            const lf = makeMesh(`bench_crook_leaf_${li}`, leafGeo, matFoliage);
            lf.position.set(lx, ly, lz);
            lf.rotation.set(0.2 + (rand() - 0.5) * 0.12, ry, rz);
            animGroup.add(lf);
        }

        // Right-side twining elven vine + bioluminescent blossoms
        const vinePts = [
            [-L.legHalfX, 0.12 * S, L.legRearZ],
            [-L.legHalfX - 0.025 * S, 0.36 * S, L.legRearZ + 0.02 * S],
            [-L.legHalfX - 0.018 * S, L.armY + 0.02 * S, L.backZ + 0.02 * S],
            [-L.legHalfX - 0.012 * S, L.armY + 0.01 * S, 0.02 * S],
            [-L.legHalfX, L.armY - 0.01 * S, L.legFrontZ + 0.03 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('bench_right_vine', makeTaperedTube(vinePts, [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 16, 6), matFoliage)));

        const budGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
        for (const [bi, bx, by, bz] of [
            [1, -L.legHalfX - 0.02 * S, L.armY + 0.042 * S, L.backZ + 0.02 * S],
            [2, -L.legHalfX - 0.01 * S, L.armY + 0.025 * S, L.legFrontZ + 0.01 * S]
        ]) {
            const bud = makeMesh(`bench_blossom_bud_${bi}`, budGeo, matGlow, false);
            bud.position.set(bx, by, bz);
            const lf = makeMesh(`bench_vine_leaf_${bi}`, leafGeo, matFoliage);
            lf.position.set(bx, by - 0.02 * S, bz);
            lf.rotation.set(0.35, bi * 1.1, 0.75 + (rand() - 0.5) * 0.15);
            animGroup.add(bud, lf);
        }
        budGeo.dispose();
    }

    legGeo.dispose(); footGeo.dispose(); finialGeo.dispose(); leafGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('seat_point_1', animGroup, [L.benchW * 0.22, seatSurfaceY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.22, seatSurfaceY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.seatD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_elven_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}