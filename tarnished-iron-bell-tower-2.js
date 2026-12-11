// Asset: tarnished_iron_bell_tower | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian Gothic Tarnished Iron Bell Tower (Nature Structure · Static Diorama + Swinging Bell Joint)
export const meta = {
    id: 'tarnished_iron_bell_tower',
    name: 'Tarnished Iron Bell Tower',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'swinging_bell'],
    sceneTags: ['building', 'tower', 'bell_tower', 'gothic', 'victorian', 'iron', 'tarnished', 'belfry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxidized_iron', options: ['oxidized_iron', 'verdigris_bronze', 'soot_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasClockAndButtresses: { type: 'boolean', group: 'structure', default: true },
        bellSwing: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oxidized Iron Belfry',
            values: { colorway: 'oxidized_iron', accentColor: '', towerHeight: 1.0, hasClockAndButtresses: true, bellSwing: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Soot Watch Belfry',
            values: { colorway: 'soot_obsidian', accentColor: '', towerHeight: 0.85, hasClockAndButtresses: false, bellSwing: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Verdigris Spire',
            values: { colorway: 'verdigris_bronze', accentColor: '', towerHeight: 1.15, hasClockAndButtresses: true, bellSwing: 0.25, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Toll Tower',
            values: { colorway: 'oxidized_iron', accentColor: '#FF9E2C', towerHeight: 1.05, hasClockAndButtresses: true, bellSwing: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Patina Campanile',
            values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', towerHeight: 1.0, hasClockAndButtresses: false, bellSwing: -0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['victorian_wrought_iron_gate', 'gothic_gaslight_lamppost', 'cobbled_cathedral_plaza', 'tarnished_clockwork_orrery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxidized_iron', 'verdigris_bronze', 'soot_obsidian'], 'oxidized_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.85, 1.15, 1.0);
    const hasClockAndButtresses = options.hasClockAndButtresses !== undefined ? Boolean(options.hasClockAndButtresses) : true;
    const bellSwing = clamp(options.bellSwing, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasClockAndButtresses, bellSwing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxidized_iron: {
            stone: '#5E646E', iron: '#3B4048', patina: '#4F6E65', bronze: '#9E7B48', timber: '#4E3524', glow: '#FF9E2C'
        },
        verdigris_bronze: {
            stone: '#666B70', iron: '#434A4E', patina: '#3E7A6E', bronze: '#B68C52', timber: '#573B26', glow: '#FFB84D'
        },
        soot_obsidian: {
            stone: '#484D56', iron: '#2C3038', patina: '#4A525C', bronze: '#8C6D46', timber: '#3D2A1E', glow: '#FF7B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxidized_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = towerHeight;
    const L = strictLayout({
        S, H,
        plinthW: 4.8 * S, plinthH: 0.36 * S, plinthD: 4.8 * S,
        stepW: 3.85 * S, stepH: 0.42 * S,
        baseW: 3.16 * S, baseH: 3.05 * S * H, baseTaper: 0.92,
        corniceW: 3.28 * S, corniceH: 0.28 * S,
        midW: 2.66 * S, midH: 2.85 * S * H, midTaper: 0.93,
        belfryW: 2.86 * S, belfryDeckH: 0.26 * S, belfryH: 2.15 * S * H, belfryCrownH: 0.30 * S,
        spireH: 3.15 * S * H,
        rBell: 0.52 * S, bellH: 0.96 * S,
        rClock: 0.58 * S,
        rTurret: 0.56 * S,
        rCol: 0.16 * S
    });

    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: weatherMode, aoBottom: 0.58
    });
    const matIron = makeMat('mat_tower_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal', weathering: weatherMode
    });
    const matPatina = makeMat('mat_tower_patina', 'secondary_trim', {
        color: pal.patina, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.68, microKind: 'roof_tiles', weathering: weatherMode
    });
    const matBronze = makeMat('mat_tower_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal', weathering: weatherMode
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxidized_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_patina) matByName.mat_tower_patina.color.set(p.patina);
        if (matByName.mat_tower_bronze) matByName.mat_tower_bronze.color.set(p.bronze);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.22);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
        if (matByName.mat_clock_face) {
            setDayEmissive(matByName.mat_clock_face, g, 0.18);
            setNightEmissive(matByName.mat_clock_face, g, 1.15);
        }
    });

    // --- Tier 0: Stepped Stone Foundation Plinth ---
    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepY = L.plinthH - 0.02 * S;
    const plinthStep = markNamedPart(makeMesh('tower_plinth_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.07 * S, 2, 2.45, 0.94), matStone));
    plinthStep.position.set(0, stepY + L.stepH * 0.5, 0);
    animGroup.add(plinthStep);

    const stair1 = makeMesh('tower_entry_step_low', makeRoundedBox(1.88 * S, 0.18 * S, 0.44 * S, 0.03 * S, 1, 2.5), matStone);
    stair1.position.set(0, L.plinthH + 0.08 * S, L.stepW * 0.5 + 0.20 * S);
    const stair2 = makeMesh('tower_entry_step_high', makeRoundedBox(1.56 * S, 0.34 * S, 0.26 * S, 0.03 * S, 1, 2.5), matStone);
    stair2.position.set(0, L.plinthH + 0.17 * S, L.stepW * 0.5 + 0.06 * S);
    animGroup.add(stair1, stair2);

    // --- Tier 1: Lower Stone-Iron Base & Recessed Gothic Portal ---
    const baseY = stepY + L.stepH - 0.03 * S;
    const lowerShaft = markNamedPart(makeMesh(
        'tower_lower_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.08 * S, 2, 2.45, L.baseTaper)),
        matStone
    ));
    lowerShaft.position.set(0, baseY + L.baseH * 0.5, 0);
    animGroup.add(lowerShaft);

    const lowerDado = makeMesh('tower_iron_dado', makeRoundedBox(L.baseW + 0.14 * S, 0.44 * S, L.baseW + 0.14 * S, 0.05 * S, 2, 2.5), matIron);
    lowerDado.position.set(0, baseY + 0.22 * S, 0);
    animGroup.add(lowerDado);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.baseH + 0.04 * S, 0.36 * S, 0.04 * S, 1, 2.5, 0.90));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`tower_corner_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matIron);
            pier.position.set(sx * (L.baseW * 0.47), baseY + L.baseH * 0.5, sz * (L.baseW * 0.47));
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    const portalD = 0.38 * S;
    const portalRecess = 0.24 * S;
    const portalZ = L.baseW * 0.5 + (portalD * 0.5 - (portalD - portalRecess)) + 0.02 * S;
    const entryPortal = markNamedPart(makeMesh(
        'tower_entry_portal',
        makeRecessedPanel(1.32 * S, 1.92 * S, portalD, 0.16 * S, portalRecess, 0.03 * S),
        matIron
    ));
    entryPortal.position.set(0, baseY + 0.96 * S, portalZ);
    animGroup.add(entryPortal);

    const doorPanel = makeMesh('tower_oak_door', makeRoundedBox(0.96 * S, 1.56 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    doorPanel.position.set(0, baseY + 0.94 * S, portalZ - portalD * 0.5 + (portalD - portalRecess) + 0.03 * S);
    animGroup.add(doorPanel);

    const strapGeo = makeRoundedBox(0.88 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const sy of [0.56 * S, 1.32 * S]) {
        const strap = makeMesh(`tower_door_strap_${sy > S ? 'top' : 'bot'}`, strapGeo, matBronze);
        strap.position.set(0, baseY + sy, doorPanel.position.z + 0.045 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const portalGable = makeMesh('tower_portal_lintel', makeRoundedBox(1.56 * S, 0.22 * S, 0.46 * S, 0.04 * S, 2, 2.45), matIron);
    portalGable.position.set(0, baseY + 2.02 * S, portalZ + 0.02 * S);
    animGroup.add(portalGable);

    const crestMat = makeCanvasDecal('mat_tower_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B3038', primaryColor: pal.bronze, accentColor: pal.patina });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('tower_lintel_crest', lowerShaft, crestMat, [0.58 * S, 0.58 * S], {
        face: '+z', offsetUV: [0, 0.96 * S], surfaceOffset: 0.015 * S, parent: animGroup
    });

    // Lower lancet windows on back (-Z) and sides (+X, -X)
    const lancetFrameGeo = makeRecessedPanel(0.56 * S, 1.24 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const lancetGlassGeo = makeRoundedBox(0.36 * S, 1.02 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const lancetY = baseY + L.baseH * 0.54;
    const baseTaperAtWin = 1 - (1 - L.baseTaper) * ((lancetY - baseY) / L.baseH);
    const baseSlope = Math.atan2(L.baseW * 0.5 * (1 - L.baseTaper), L.baseH);
    for (const [wi, wx, wz, ry] of [
        [1, 0, -(L.baseW * 0.5 * baseTaperAtWin + 0.04 * S), Math.PI],
        [2, L.baseW * 0.5 * baseTaperAtWin + 0.04 * S, 0, Math.PI * 0.5],
        [3, -(L.baseW * 0.5 * baseTaperAtWin + 0.04 * S), 0, -Math.PI * 0.5]
    ]) {
        const lf = makeMesh(`tower_lower_lancet_frame_${wi}`, lancetFrameGeo, matIron);
        lf.position.set(wx, lancetY, wz);
        lf.rotation.set(0, ry, 0);
        lf.rotateX(-baseSlope);
        const lg = makeMesh(`tower_lower_lancet_glass_${wi}`, lancetGlassGeo, matGlow, false);
        lg.position.set(wx + Math.sin(ry) * 0.015 * S, lancetY, wz + Math.cos(ry) * 0.015 * S);
        lg.rotation.set(0, ry, 0);
        lg.rotateX(-baseSlope);
        animGroup.add(lf, lg);
    }
    lancetFrameGeo.dispose();
    lancetGlassGeo.dispose();

    // --- Tier 2: Mid Iron-Clad Shaft, Gallery Cornice & Optional Clock/Buttresses ---
    const corniceY = baseY + L.baseH - 0.04 * S;
    const midCornice = markNamedPart(makeMesh('tower_mid_cornice', makeRoundedBox(L.corniceW, L.corniceH, L.corniceW, 0.05 * S, 2, 2.5), matIron));
    midCornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
    animGroup.add(midCornice);

    const corbelGeo = makeRoundedBox(0.20 * S, 0.28 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const ci of [-0.92 * S, 0, 0.92 * S]) {
        for (const [side, sx, sz, ry] of [
            ['f', ci, L.baseW * 0.47, 0],
            ['b', ci, -L.baseW * 0.47, Math.PI],
            ['l', L.baseW * 0.47, ci, Math.PI * 0.5],
            ['r', -L.baseW * 0.47, ci, -Math.PI * 0.5]
        ]) {
            const cb = makeMesh(`tower_corbel_${side}_${Math.round(ci * 10)}`, corbelGeo, matBronze);
            cb.position.set(sx, corniceY - 0.09 * S, sz);
            cb.rotation.y = ry;
            animGroup.add(cb);
        }
    }
    corbelGeo.dispose();

    const midBaseY = corniceY + L.corniceH - 0.03 * S;
    const midShaft = markNamedPart(makeMesh(
        'tower_mid_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.midW, L.midH, L.midW, 0.07 * S, 2, 2.48, L.midTaper)),
        matIron
    ));
    midShaft.position.set(0, midBaseY + L.midH * 0.5, 0);
    animGroup.add(midShaft);

    const bandGeo = makeRoundedBox(1, 0.16 * S, 1, 0.03 * S, 1, 2.5);
    for (const [bi, frac] of [[1, 0.26], [2, 0.74]]) {
        const bw = L.midW * (1 - (1 - L.midTaper) * frac) + 0.16 * S;
        const band = makeMesh(`tower_iron_band_${bi}`, bandGeo, matBronze);
        band.scale.set(bw, 1, bw);
        band.position.set(0, midBaseY + L.midH * frac, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const midRibGeo = makeRoundedBox(0.24 * S, L.midH * 0.94, 0.24 * S, 0.03 * S, 1, 2.5, 0.92);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`tower_mid_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, midRibGeo, matPatina);
            rib.position.set(sx * (L.midW * 0.47), midBaseY + L.midH * 0.5, sz * (L.midW * 0.47));
            animGroup.add(rib);
        }
    }
    midRibGeo.dispose();

    // Optional Flying Buttresses & Illuminated Clock Faces
    if (hasClockAndButtresses) {
        const buttressFootGeo = makeRoundedBox(0.56 * S, 1.85 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.88);
        const buttressCapGeo = makeFaceted(new THREE.ConeGeometry(0.32 * S, 0.56 * S, 4));
        buttressCapGeo.rotateY(Math.PI * 0.25);
        for (const [bxRatio, bzRatio, sx, sz] of [
            [-0.78, 0.78, -1, 1],
            [0.78, 0.78, 1, 1],
            [-0.78, -0.78, -1, -1],
            [0.78, -0.78, 1, -1]
        ]) {
            const foot = makeMesh(`tower_buttress_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressFootGeo, matStone);
            placeOnPlinth(foot, plinth, { xRatio: bxRatio, zRatio: bzRatio, margin: 0.14 * S, embed: 0.04 * S });
            animGroup.add(foot);
            const cap = makeMesh(`tower_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressCapGeo, matPatina);
            cap.position.set(foot.position.x, foot.position.y + 1.18 * S, foot.position.z);
            animGroup.add(cap);
            makeStrutBetween(
                `tower_flying_arch_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [foot.position.x, foot.position.y + 0.72 * S, foot.position.z],
                [sx * (L.midW * 0.44), midBaseY + L.midH * 0.34, sz * (L.midW * 0.44)],
                [0.10 * S, 0.08 * S],
                matIron,
                { parent: animGroup, embed: 0.05 * S }
            );
        }
        buttressFootGeo.dispose();
        buttressCapGeo.dispose();

        const clockBezelGeo = makeLatheProfile([
            [0, -0.09 * S], [L.rClock * 1.12, -0.09 * S], [L.rClock * 1.14, 0.02 * S],
            [L.rClock * 1.02, 0.09 * S], [L.rClock * 0.94, 0.09 * S], [L.rClock * 0.90, 0.04 * S],
            [0, 0.04 * S]
        ], lodSeg(20, 12));
        clockBezelGeo.rotateX(Math.PI * 0.5);

        const clockMat = makeCanvasDecal('mat_clock_face', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
            ctx2d.fillStyle = '#252830';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.bronze;
            ctx2d.lineWidth = 18;
            ctx2d.stroke();
            ctx2d.fillStyle = '#EFE6D2';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#20242C';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
                ctx2d.fillText(numerals[i], cx + Math.cos(a) * rOuter * 0.66, cy + Math.sin(a) * rOuter * 0.66, 48);
            }
            ctx2d.strokeStyle = '#1B1F26';
            ctx2d.lineWidth = 14;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx, cy - rOuter * 0.48);
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + rOuter * 0.34, cy + rOuter * 0.16);
            ctx2d.stroke();
            ctx2d.fillStyle = pal.bronze;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });

        const clockY = midBaseY + L.midH * 0.52;
        const midTaperAtClock = 1 - (1 - L.midTaper) * 0.52;
        const clockDist = L.midW * 0.5 * midTaperAtClock + 0.08 * S;
        const clockDiam = L.rClock * 1.72;
        for (const [side, cz, faceDir] of [['f', clockDist, '+z'], ['b', -clockDist, '-z']]) {
            const bezel = markNamedPart(makeMesh(`tower_clock_bezel_${side}`, clockBezelGeo, matBronze));
            bezel.position.set(0, clockY, cz);
            if (side === 'b') bezel.rotation.y = Math.PI;
            animGroup.add(bezel);
            mountSurfaceDecal(`tower_clock_dial_${side}`, bezel, clockMat, [clockDiam, clockDiam], {
                face: faceDir, shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
            });
        }
        clockBezelGeo.dispose();
    } else {
        const slitGeo = makeRoundedBox(0.32 * S, 1.35 * S, 0.12 * S, 0.03 * S, 1, 2.5);
        const midSlitDist = L.midW * 0.5 * 0.96 + 0.03 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`tower_mid_slit_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, midBaseY + L.midH * 0.52, sz * midSlitDist);
            animGroup.add(slit);
        }
        slitGeo.dispose();
    }

    // --- Tier 3: Open Belfry Chamber & Articulated Swinging Iron Bell ---
    const belfryDeckY = midBaseY + L.midH - 0.04 * S;
    const belfryDeck = markNamedPart(makeMesh('tower_belfry_deck', makeRoundedBox(L.belfryW, L.belfryDeckH, L.belfryW, 0.05 * S, 2, 2.5), matIron));
    belfryDeck.position.set(0, belfryDeckY + L.belfryDeckH * 0.5, 0);
    animGroup.add(belfryDeck);

    const belfryFloorY = belfryDeckY + L.belfryDeckH - 0.02 * S;
    const colOffset = L.belfryW * 0.40;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCol * 2, L.belfryH, L.rCol * 2, 0.04 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`belfry_column_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matIron);
            col.position.set(sx * colOffset, belfryFloorY + L.belfryH * 0.5, sz * colOffset);
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    // Belfry low parapet railings cleanly bridged between corner columns (zero coplanar overlap)
    const railSpan = colOffset * 2 - L.rCol * 2.1;
    const railTopGeo = makeRoundedBox(railSpan, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    const balusterGeo = makeRoundedBox(0.06 * S, 0.44 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const [side, rx, rz, ry] of [
        ['f', 0, colOffset, 0],
        ['b', 0, -colOffset, Math.PI],
        ['l', colOffset, 0, Math.PI * 0.5],
        ['r', -colOffset, 0, -Math.PI * 0.5]
    ]) {
        const rail = makeMesh(`belfry_rail_${side}`, railTopGeo, matBronze);
        rail.position.set(rx, belfryFloorY + 0.48 * S, rz);
        rail.rotation.y = ry;
        animGroup.add(rail);
        for (const bi of [-0.52 * S, 0, 0.52 * S]) {
            const bal = makeMesh(`belfry_baluster_${side}_${Math.round(bi * 10)}`, balusterGeo, matIron);
            bal.position.set(rx + Math.cos(ry) * bi, belfryFloorY + 0.24 * S, rz - Math.sin(ry) * bi);
            animGroup.add(bal);
        }
    }
    railTopGeo.dispose();
    balusterGeo.dispose();

    const belfryCrownY = belfryFloorY + L.belfryH - 0.04 * S;
    const belfryCrown = markNamedPart(makeMesh('tower_belfry_crown', makeRoundedBox(L.belfryW + 0.14 * S, L.belfryCrownH, L.belfryW + 0.14 * S, 0.06 * S, 2, 2.5), matIron));
    belfryCrown.position.set(0, belfryCrownY + L.belfryCrownH * 0.5, 0);
    animGroup.add(belfryCrown);

    // Belfry headstock beam & articulated bell_pivot (Zeroed Rest Pose)
    const bellPivotY = belfryFloorY + L.belfryH * 0.78;
    const yokeBeam = makeMesh('belfry_headstock_beam', makeRoundedBox(colOffset * 2 + 0.10 * S, 0.18 * S, 0.20 * S, 0.03 * S, 1, 2.5), matTimber);
    yokeBeam.position.set(0, bellPivotY + 0.06 * S, 0);
    animGroup.add(yokeBeam);

    const bellPivot = mountPivotAtLocal('bell_pivot', animGroup, [0, bellPivotY, 0], {
        role: 'bell_swing',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-38, 38] },
        idleMotion: { swayAmpDeg: 18, swayHz: 0.55 }
    });
    const bellOffset = makeOffsetGroup(bellPivot, 'bell_offset', { rot: [bellSwing * 0.45, 0, 0] });

    const bellYoke = makeMesh('bell_yoke_cap', makeRoundedBox(0.68 * S, 0.22 * S, 0.28 * S, 0.04 * S, 2, 2.5), matTimber);
    bellYoke.position.set(0, 0.02 * S, 0);
    bellOffset.add(bellYoke);

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.bellH * 0.88],
        [L.rBell * 0.78, -L.bellH * 0.88],
        [L.rBell * 1.04, -L.bellH * 0.96],
        [L.rBell * 0.96, -L.bellH * 0.80],
        [L.rBell * 0.66, -L.bellH * 0.56],
        [L.rBell * 0.56, -L.bellH * 0.28],
        [L.rBell * 0.42, -L.bellH * 0.08],
        [0, -L.bellH * 0.04]
    ], lodSeg(22, 14)));
    const bellMesh = markNamedPart(makeMesh('tarnished_iron_bell', bellGeo, matBronze));
    bellMesh.position.set(0, -0.04 * S, 0);
    bellOffset.add(bellMesh);
    bellGeo.dispose();

    const clapperRod = makeMesh('bell_clapper_rod', makeLatheProfile([
        [0, -L.bellH * 0.98], [0.03 * S, -L.bellH * 0.98], [0.025 * S, -0.14 * S], [0, -0.14 * S]
    ], 8), matIron);
    const clapperBall = makeMesh('bell_clapper_ball', new THREE.SphereGeometry(0.11 * S, 10, 8), matIron);
    clapperBall.position.set(0, -L.bellH * 0.96, 0);
    bellOffset.add(clapperRod, clapperBall);

    // --- Tier 4: Faceted Patina Spire, Lucarne Dormers & Finial ---
    const spireBaseY = belfryCrownY + L.belfryCrownH - 0.05 * S;
    const spireRadius = L.belfryW * 0.54;
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(spireRadius, L.spireH, 8)));
    spireGeo.rotateY(Math.PI / 8);
    const spireMesh = markNamedPart(makeMesh('tower_patina_spire', spireGeo, matPatina));
    spireMesh.position.set(0, spireBaseY + L.spireH * 0.5, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => spireRadius * 0.92 * (1 - t) + 0.06 * S,
        spireBaseY + 0.35 * S,
        spireBaseY + L.spireH * 0.78,
        { turns: 1.5, samples: 24, thickness: 0.06 * S, width: 0.14 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('tower_spire_iron_ribbon', spireRibbonGeo, matIron)));
    spireRibbonGeo.dispose();

    // 4 Gothic Lucarne Dormers on spire faces
    const dormerGeo = makeRoundedBox(0.46 * S, 0.68 * S, 0.42 * S, 0.04 * S, 1, 2.5);
    const dormerCapGeo = makeFaceted(new THREE.ConeGeometry(0.32 * S, 0.52 * S, 4));
    dormerCapGeo.rotateY(Math.PI * 0.25);
    const dormerGlassGeo = makeRoundedBox(0.24 * S, 0.42 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    const dormerY = spireBaseY + L.spireH * 0.22;
    const dormerR = spireRadius * 0.66;
    for (const [di, dx, dz, ry] of [
        ['f', 0, dormerR, 0],
        ['b', 0, -dormerR, Math.PI],
        ['l', dormerR, 0, Math.PI * 0.5],
        ['r', -dormerR, 0, -Math.PI * 0.5]
    ]) {
        const dBox = makeMesh(`spire_dormer_${di}`, dormerGeo, matIron);
        dBox.position.set(dx, dormerY, dz);
        dBox.rotation.y = ry;
        const dCap = makeMesh(`spire_dormer_cap_${di}`, dormerCapGeo, matPatina);
        dCap.position.set(dx, dormerY + 0.56 * S, dz);
        const dGlass = makeMesh(`spire_dormer_glow_${di}`, dormerGlassGeo, matGlow, false);
        dGlass.position.set(dx + Math.sin(ry) * 0.20 * S, dormerY, dz + Math.cos(ry) * 0.20 * S);
        dGlass.rotation.y = ry;
        animGroup.add(dBox, dCap, dGlass);
    }
    dormerGeo.dispose();
    dormerCapGeo.dispose();
    dormerGlassGeo.dispose();

    const spireTipY = spireBaseY + L.spireH;
    const finialGeo = makeLatheProfile([
        [0, -0.08 * S], [0.16 * S, -0.08 * S], [0.12 * S, 0.14 * S],
        [0.20 * S, 0.30 * S], [0.06 * S, 0.48 * S], [0.04 * S, 1.08 * S], [0, 1.18 * S]
    ], lodSeg(14, 10));
    const finial = markNamedPart(makeMesh('tower_spire_finial', finialGeo, matBronze));
    finial.position.set(0, spireTipY - 0.06 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const crossBar = makeMesh('tower_finial_crossbar', makeRoundedBox(0.56 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.5), matBronze);
    crossBar.position.set(0, spireTipY + 0.72 * S, 0);
    animGroup.add(crossBar);

    // --- Hero Asymmetric Accents: Rear-Right Stair Turret & Left Cantilevered Gaslight Lantern ---
    const turretH = L.baseH + L.midH * 0.72;
    const turretX = -(L.baseW * 0.44);
    const turretZ = -(L.baseW * 0.44);
    const turretGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 1.06, 0], [L.rTurret * 0.96, turretH * 0.92],
        [L.rTurret * 1.08, turretH], [0, turretH]
    ], lodSeg(14, 10));
    const sideTurret = markNamedPart(makeMesh('tower_asymmetric_stair_turret', turretGeo, matStone));
    sideTurret.position.set(turretX, baseY - 0.02 * S, turretZ);
    animGroup.add(sideTurret);
    turretGeo.dispose();

    const turretCapGeo = makeFaceted(new THREE.ConeGeometry(L.rTurret * 1.24, 1.25 * S, 8));
    const turretCap = makeMesh('tower_turret_cap', turretCapGeo, matPatina);
    turretCap.position.set(turretX, baseY + turretH + 0.56 * S, turretZ);
    animGroup.add(turretCap);
    turretCapGeo.dispose();

    // Cantilevered Wrought-Iron Wall Lantern on +X front-left flank
    const lanternArmY = baseY + 2.38 * S;
    const lanternX = L.baseW * 0.46 + 0.62 * S;
    const lanternZ = L.baseW * 0.24;
    makeStrutBetween('lantern_crane_top', [L.baseW * 0.44, lanternArmY, lanternZ], [lanternX + 0.08 * S, lanternArmY, lanternZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('lantern_crane_brace', [L.baseW * 0.44, lanternArmY - 0.46 * S, lanternZ], [lanternX - 0.14 * S, lanternArmY, lanternZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lanternX, lanternArmY, lanternZ], [lanternX, lanternArmY - 0.28 * S, lanternZ], 0.016 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

    const lanternCap = makeMesh('tower_lantern_cap', makeFaceted(new THREE.ConeGeometry(0.22 * S, 0.20 * S, 6)), matIron);
    lanternCap.position.set(lanternX, lanternArmY - 0.34 * S, lanternZ);
    const lanternGlass = markNamedPart(makeMesh('tower_lantern_glow', makeLatheProfile([
        [0, -0.18 * S], [0.11 * S, -0.18 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 6), matGlow, false));
    lanternGlass.position.set(lanternX, lanternArmY - 0.54 * S, lanternZ);
    const lanternBase = makeMesh('tower_lantern_base', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternX, lanternArmY - 0.74 * S, lanternZ);
    animGroup.add(lanternCap, lanternGlass, lanternBase);

    // --- Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.stepW * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + 1.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('bell_fx', bellOffset, [0, -L.bellH * 0.96, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider([plinth, plinthStep, lowerShaft, midShaft, belfryDeck, belfryCrown], {
        name: 'col_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([spireMesh, finial], {
        name: 'col_tower_spire', type: 'box', parentNode: animGroup, layer: 'architecture'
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