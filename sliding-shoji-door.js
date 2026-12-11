// Asset: sliding_shoji_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular Japanese sliding shoji door with dual bypassing tracks,
// kumiko lattice panels, carved ranma transom, and warm backlit night mode.

export const meta = {
    id: 'sliding_shoji_door',
    name: 'Sliding Shoji Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_shoji_door', 'tiling_wall'],
    sceneTags: ['japanese', 'shoji', 'sliding_door', 'modular', 'interior', 'wood', 'washi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_classic', options: ['hinoki_classic', 'charred_yakisugi', 'vermilion_ryokan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        latticeRows: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasRanmaTransom: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Hinoki Classic Shoji',
            values: { colorway: 'hinoki_classic', accentColor: '', wallHeight: 2.8, latticeRows: 5, hasRanmaTransom: true, openAmount: 0.25, nightMode: false }
        },
        compact_min: {
            label: 'Compact Minimal Shoji',
            values: { colorway: 'hinoki_classic', accentColor: '', wallHeight: 2.4, latticeRows: 3, hasRanmaTransom: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Ryokan Shoji',
            values: { colorway: 'vermilion_ryokan', accentColor: '', wallHeight: 3.2, latticeRows: 7, hasRanmaTransom: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Ryokan Night',
            values: { colorway: 'hinoki_classic', accentColor: '#FF9E2C', wallHeight: 2.8, latticeRows: 6, hasRanmaTransom: true, openAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Yakisugi Tea Room',
            values: { colorway: 'charred_yakisugi', accentColor: '#FFB85C', wallHeight: 3.0, latticeRows: 4, hasRanmaTransom: false, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['tatami_floor_mat', 'low_chabudai_table', 'andon_floor_lantern', 'modular_shoji_corner_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_classic', 'charred_yakisugi', 'vermilion_ryokan'], 'hinoki_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
    const latticeRows = clampInt(options.latticeRows, 3, 7, 5);
    const hasRanmaTransom = options.hasRanmaTransom !== undefined ? Boolean(options.hasRanmaTransom) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, latticeRows, hasRanmaTransom, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_classic: {
            wood: '#B98A58', woodDark: '#6E4726', plaster: '#E6DEC8',
            washi: '#FAF3E3', bronze: '#4A3B2C', glow: '#FF9E2C'
        },
        charred_yakisugi: {
            wood: '#463A34', woodDark: '#2A2320', plaster: '#C9C2B4',
            washi: '#F4ECDC', bronze: '#B89048', glow: '#FFB85C'
        },
        vermilion_ryokan: {
            wood: '#9A382C', woodDark: '#4A241C', plaster: '#EFE6D5',
            washi: '#FFF8EB', bronze: '#D4A24C', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const postW = 0.14;
    const innerSpan = 2.0 - postW * 2;
    const panelW = innerSpan * 0.5 + 0.02;
    const sillH = 0.075;
    const trackRailH = 0.014;
    const topBeamH = 0.13;
    const lintelH = 0.105;
    const doorOpeningH = Math.min(2.04, wallHeight - sillH - topBeamH - lintelH - 0.30);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.22,
        postW,
        innerSpan,
        innerHalfW: innerSpan * 0.5,
        sillH,
        trackRailH,
        topBeamH,
        lintelH,
        doorOpeningH,
        panelBaseY: sillH + trackRailH,
        panelH: doorOpeningH - trackRailH * 2,
        panelW,
        panelD: 0.038,
        panelRestX: innerSpan * 0.25 - 0.01,
        maxSlide: innerSpan - panelW - 0.02,
        trackFrontZ: 0.032,
        trackBackZ: -0.032,
        lintelBottomY: sillH + doorOpeningH,
        lintelTopY: sillH + doorOpeningH + lintelH,
        transomH: wallHeight - topBeamH - (sillH + doorOpeningH + lintelH),
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_shoji_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_shoji_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.66, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matPlaster = makeMat('mat_shoji_plaster', 'stone_mineral', {
        color: pal.plaster, roughness: 0.90, metalness: 0.01, aoYRange: [0, L.wallH]
    });
    const matWashi = makeMat('mat_shoji_washi', 'cloth_accent', {
        color: pal.washi, roughness: 0.84, metalness: 0.0, microKind: 'cloth',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.24 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.24, nightUseAccent: true
    });
    const matBronze = makeMat('mat_shoji_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLanternCore = makeMat('mat_shoji_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matKoshitaDecal = makeCanvasDecal('mat_shoji_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(62, 42, 24, 0.42)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const cx = w * 0.5 + Math.cos(ang) * w * 0.16;
            const cy = h * 0.5 + Math.sin(ang) * h * 0.16;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(62, 42, 24, 0.38)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shoji_wood) matByName.mat_shoji_wood.color.set(p.wood);
        if (matByName.mat_shoji_wood_dark) matByName.mat_shoji_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shoji_plaster) matByName.mat_shoji_plaster.color.set(p.plaster);
        if (matByName.mat_shoji_bronze) matByName.mat_shoji_bronze.color.set(p.bronze);
        if (matByName.mat_shoji_washi) {
            matByName.mat_shoji_washi.color.set(p.washi);
            setDayEmissive(matByName.mat_shoji_washi, '#000000', 0.0);
            setNightEmissive(matByName.mat_shoji_washi, g, 0.24);
        }
        if (matByName.mat_shoji_lantern_core) {
            matByName.mat_shoji_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_shoji_lantern_core, g, 0.22);
            setNightEmissive(matByName.mat_shoji_lantern_core, g, 1.55);
        }
    });

    // 1. Primary Structural 2.0m Frame (Shikii sill, Hashira posts, Kamoi lintel, Top beam)
    const sillBase = markNamedPart(makeMesh(
        'shikii_sill_base',
        makeRoundedBox(L.wallW, L.sillH, L.wallD + 0.02, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    sillBase.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillBase);

    const railGeo = makeRoundedBox(L.innerSpan - 0.004, L.trackRailH, 0.018, 0.004, 1, L.smoothness);
    const railZCoords = [-0.068, 0.0, 0.068];
    for (let i = 0; i < railZCoords.length; i++) {
        const botRail = makeMesh(`shikii_track_rail_${i + 1}`, railGeo, matWood);
        botRail.position.set(0, L.sillH + L.trackRailH * 0.5, railZCoords[i]);
        animGroup.add(botRail);

        const topRail = makeMesh(`kamoi_guide_rail_${i + 1}`, railGeo, matWood);
        topRail.position.set(0, L.lintelBottomY - L.trackRailH * 0.5, railZCoords[i]);
        animGroup.add(topRail);
    }
    railGeo.dispose();

    const postH = L.wallH - L.sillH - L.topBeamH;
    const postGeo = makeRoundedBox(L.postW, postH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const postL = markNamedPart(makeMesh('hashira_post_l', postGeo, matWood));
    postL.position.set(-L.wallW * 0.5 + L.postW * 0.5, L.sillH + postH * 0.5, 0);
    const postR = markNamedPart(makeMesh('hashira_post_r', postGeo, matWood));
    postR.position.set(L.wallW * 0.5 - L.postW * 0.5, L.sillH + postH * 0.5, 0);
    animGroup.add(postL, postR);
    postGeo.dispose();

    const kamoiLintel = markNamedPart(makeMesh(
        'kamoi_lintel_beam',
        makeRoundedBox(L.innerSpan, L.lintelH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    kamoiLintel.position.set(0, L.lintelBottomY + L.lintelH * 0.5, 0);
    animGroup.add(kamoiLintel);

    const nageshiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.095, 0.026, 0.006, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const faceTag = sgn > 0 ? 'front' : 'back';
        const nageshi = markNamedPart(makeMesh(`nageshi_beam_${faceTag}`, nageshiGeo, matWood));
        nageshi.position.set(0, L.lintelBottomY + L.lintelH * 0.5 + 0.01, sgn * (L.wallD * 0.5 + 0.011));
        animGroup.add(nageshi);
    }
    nageshiGeo.dispose();

    // Sculpted bronze Kugikakushi decorative nail covers on front & back Nageshi beams
    const kugiShape = [
        [0, 0.034], [0.024, 0.018], [0.024, -0.018],
        [0, -0.034], [-0.024, -0.018], [-0.024, 0.018]
    ];
    const kugiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kugiShape, 0.014, 0.004, { axis: 'z', cornerRadius: 0.004 }));
    for (const sgn of [-1, 1]) {
        const faceTag = sgn > 0 ? 'front' : 'back';
        for (const [idx, kx] of [-0.93, 0.0, 0.93].entries()) {
            const kugi = makeMesh(`kugikakushi_${faceTag}_${idx + 1}`, kugiGeo, matBronze);
            kugi.position.set(kx, L.lintelBottomY + L.lintelH * 0.5 + 0.01, sgn * (L.wallD * 0.5 + 0.026));
            animGroup.add(kugi);
        }
    }
    kugiGeo.dispose();

    const topBeam = markNamedPart(makeMesh(
        'top_cornice_beam',
        makeRoundedBox(L.wallW, L.topBeamH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    topBeam.position.set(0, L.wallH - L.topBeamH * 0.5, 0);
    animGroup.add(topBeam);

    // 2. Upper Transom (Carved Ranma Fretwork vs. Minimalist Shikkui Plaster Header)
    const transomCenterY = L.lintelTopY + L.transomH * 0.5;
    const transomGroup = markNamedPart(new THREE.Group());
    transomGroup.name = 'transom_assembly';
    animGroup.add(transomGroup);

    if (hasRanmaTransom) {
        const frameRailH = 0.036;
        const ranmaTop = makeMesh('ranma_frame_top', makeRoundedBox(L.innerSpan - 0.004, frameRailH, 0.072, 0.006, 1, L.smoothness), matWoodDark);
        ranmaTop.position.set(0, L.wallH - L.topBeamH - frameRailH * 0.5, 0);
        const ranmaBot = makeMesh('ranma_frame_bot', makeRoundedBox(L.innerSpan - 0.004, frameRailH, 0.072, 0.006, 1, L.smoothness), matWoodDark);
        ranmaBot.position.set(0, L.lintelTopY + frameRailH * 0.5, 0);
        transomGroup.add(ranmaTop, ranmaBot);

        const slatH = Math.max(0.08, L.transomH - frameRailH * 2 + 0.012);
        const slatGeo = makeRoundedBox(0.024, slatH, 0.032, 0.004, 1, L.smoothness);
        const slatCount = 9;
        for (let i = 0; i < slatCount; i++) {
            const frac = (i + 0.5) / slatCount - 0.5;
            const sx = frac * (L.innerSpan - 0.14);
            if (Math.abs(sx) < 0.14) continue;
            const slat = makeMesh(`ranma_slat_${i + 1}`, slatGeo, matWood);
            slat.position.set(sx, transomCenterY, 0);
            transomGroup.add(slat);
        }
        slatGeo.dispose();

        const ranmaMidBar = makeMesh('ranma_cross_bar', makeRoundedBox(L.innerSpan - 0.008, 0.022, 0.022, 0.004, 1, L.smoothness), matWoodDark);
        ranmaMidBar.position.set(0, transomCenterY, 0);
        transomGroup.add(ranmaMidBar);

        const medH = Math.min(0.11, slatH * 0.42);
        const diamondPts = [[0, medH], [medH * 1.35, 0], [0, -medH], [-medH * 1.35, 0]];
        const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, 0.044, 0.005, { axis: 'z', cornerRadius: 0.005 }));
        const medallion = markNamedPart(makeMesh('ranma_center_medallion', medGeo, matBronze));
        medallion.position.set(0, transomCenterY, 0);
        transomGroup.add(medallion);
        medGeo.dispose();
    } else {
        const plasterHeader = markNamedPart(makeMesh(
            'transom_shikkui_plaster',
            makeRoundedBox(L.innerSpan, L.transomH, L.wallD - 0.028, 0.006, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matPlaster
        ));
        plasterHeader.position.set(0, transomCenterY, 0);
        transomGroup.add(plasterHeader);
    }

    // 3. Localized Wall-Mounted Andon Accent Lantern (Right Hashira Post, +Z front)
    const lanternY = Math.min(1.82, L.lintelBottomY - 0.22);
    const lanternX = L.wallW * 0.5 - L.postW * 0.5;
    const lanternZ = L.wallD * 0.5 + 0.075;
    const andonBracket = makeMesh('andon_wall_bracket', makeRoundedBox(0.042, 0.14, 0.085, 0.006, 1, L.smoothness), matBronze);
    andonBracket.position.set(lanternX, lanternY, L.wallD * 0.5 + 0.032);
    const andonCapTop = makeMesh('andon_cap_top', makeRoundedBox(0.115, 0.022, 0.115, 0.006, 1, L.smoothness), matWoodDark);
    andonCapTop.position.set(lanternX, lanternY + 0.095, lanternZ);
    const andonCapBot = makeMesh('andon_cap_bot', makeRoundedBox(0.108, 0.022, 0.108, 0.006, 1, L.smoothness), matWoodDark);
    andonCapBot.position.set(lanternX, lanternY - 0.095, lanternZ);
    const andonCore = markNamedPart(makeMesh('andon_glow_core', makeRoundedBox(0.082, 0.168, 0.082, 0.010, 1, 2.4), matLanternCore, false));
    andonCore.position.set(lanternX, lanternY, lanternZ);
    animGroup.add(andonBracket, andonCapTop, andonCapBot, andonCore);

    // 4. Twin Bypassing Sliding Shoji Door Panels (Prismatic Slide Joints)
    const buildShojiPanel = (tag, hostGroup) => {
        const stileW = 0.056;
        const railTopH = 0.058;
        const railBotH = 0.068;
        const railMidH = 0.046;
        const koshitaH = L.panelH * 0.24;
        const innerW = L.panelW - stileW * 2;
        const windowBotY = railBotH + koshitaH + railMidH;
        const windowTopY = L.panelH - railTopH;
        const windowH = windowTopY - windowBotY;

        const stileGeo = makeRoundedBox(stileW, L.panelH, L.panelD, 0.006, 1, L.smoothness);
        const stileL = makeMesh(`shoji_${tag}_stile_l`, stileGeo, matWood);
        stileL.position.set(-L.panelW * 0.5 + stileW * 0.5, L.panelH * 0.5, 0);
        const stileR = makeMesh(`shoji_${tag}_stile_r`, stileGeo, matWood);
        stileR.position.set(L.panelW * 0.5 - stileW * 0.5, L.panelH * 0.5, 0);
        hostGroup.add(stileL, stileR);
        stileGeo.dispose();

        const railTop = makeMesh(`shoji_${tag}_rail_top`, makeRoundedBox(innerW + 0.012, railTopH, L.panelD - 0.004, 0.005, 1, L.smoothness), matWood);
        railTop.position.set(0, L.panelH - railTopH * 0.5, 0);
        const railBot = makeMesh(`shoji_${tag}_rail_bot`, makeRoundedBox(innerW + 0.012, railBotH, L.panelD - 0.004, 0.005, 1, L.smoothness), matWoodDark);
        railBot.position.set(0, railBotH * 0.5, 0);
        const railMid = makeMesh(`shoji_${tag}_rail_mid`, makeRoundedBox(innerW + 0.012, railMidH, L.panelD - 0.006, 0.005, 1, L.smoothness), matWood);
        railMid.position.set(0, railBotH + koshitaH + railMidH * 0.5, 0);
        hostGroup.add(railTop, railBot, railMid);

        const koshita = markNamedPart(makeMesh(
            `shoji_${tag}_koshita`,
            makeRoundedBox(innerW + 0.008, koshitaH + 0.008, 0.020, 0.004, 1, L.smoothness),
            matWoodDark
        ));
        koshita.position.set(0, railBotH + koshitaH * 0.5, 0);
        hostGroup.add(koshita);

        mountSurfaceDecal(`shoji_${tag}_crest_front`, koshita, matKoshitaDecal, [0.22, 0.22], {
            face: '+z', surfaceOffset: 0.0045, parent: hostGroup
        });
        mountSurfaceDecal(`shoji_${tag}_crest_back`, koshita, matKoshitaDecal, [0.22, 0.22], {
            face: '-z', surfaceOffset: 0.0045, parent: hostGroup
        });

        const washi = markNamedPart(makeMesh(
            `shoji_${tag}_washi`,
            new THREE.BoxGeometry(innerW + 0.008, windowH + 0.008, 0.006),
            matWashi,
            false
        ));
        washi.position.set(0, windowBotY + windowH * 0.5, 0);
        hostGroup.add(washi);

        // Kumiko lattice muntins (offset Z thickness between vertical & horizontal to prevent Z-fighting)
        const vBarGeo = new THREE.BoxGeometry(0.014, windowH + 0.008, 0.022);
        for (let vi = 1; vi <= 2; vi++) {
            const vx = -innerW * 0.5 + (innerW * vi) / 3;
            const vBar = makeMesh(`shoji_${tag}_kumiko_v_${vi}`, vBarGeo, matWood);
            vBar.position.set(vx, windowBotY + windowH * 0.5, 0);
            hostGroup.add(vBar);
        }
        vBarGeo.dispose();

        const hBarGeo = new THREE.BoxGeometry(innerW + 0.008, 0.013, 0.016);
        for (let hi = 1; hi <= latticeRows; hi++) {
            const hy = windowBotY + (windowH * hi) / (latticeRows + 1);
            const hBar = makeMesh(`shoji_${tag}_kumiko_h_${hi}`, hBarGeo, matWood);
            hBar.position.set(0, hy, 0);
            hostGroup.add(hBar);
        }
        hBarGeo.dispose();

        // Recessed metallic Hikite finger pulls on both +Z and -Z faces
        const pullX = (tag === 'l' ? 1 : -1) * (L.panelW * 0.5 - stileW * 0.5);
        const pullY = Math.min(0.96, L.panelH * 0.52);
        const rHikite = 0.022;
        const ringGeo = new THREE.TorusGeometry(rHikite, 0.0055, 6, 14);
        const cupGeo = new THREE.CylinderGeometry(rHikite * 0.86, rHikite * 0.86, 0.008, 12);
        cupGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const fTag = sgn > 0 ? 'front' : 'back';
            const bezel = makeMesh(`shoji_${tag}_hikite_${fTag}`, ringGeo, matBronze);
            bezel.position.set(pullX, pullY, sgn * (L.panelD * 0.5 + 0.003));
            const cup = makeMesh(`shoji_${tag}_hikite_cup_${fTag}`, cupGeo, matWoodDark);
            cup.position.set(pullX, pullY, sgn * (L.panelD * 0.5 - 0.001));
            hostGroup.add(bezel, cup);
        }
        ringGeo.dispose();
        cupGeo.dispose();
    };

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.panelRestX, L.panelBaseY, L.trackFrontZ], {
        role: 'sliding_door', kind: 'prismatic_slide', axes: ['x'], slideAxis: [1, 0, 0],
        limitsMeters: { x: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_slide_offset', { rot: [0, 0, 0], pos: [openAmount * L.maxSlide, 0, 0] });
    buildShojiPanel('l', doorLOff);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.panelRestX, L.panelBaseY, L.trackBackZ], {
        role: 'sliding_door', kind: 'prismatic_slide', axes: ['x'], slideAxis: [1, 0, 0],
        limitsMeters: { x: [-L.maxSlide, 0] }, defaultOpenRatio: 0
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    buildShojiPanel('r', doorROff);

    // 5. Standard Modular Sockets & Analytical Walkthrough Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-L.wallW * 0.5 + L.postW * 0.5, 1.68, L.wallD * 0.5 + 0.005], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(postL, { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(postR, { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([kamoiLintel, transomGroup, topBeam], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}