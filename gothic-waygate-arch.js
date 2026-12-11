// Asset: gothic_waygate_arch | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Monumental pointed-ogive Gothic Waygate Arch on a stepped vinyl diorama plinth with wrought-iron lanterns, heraldic keystone & asymmetric banner/moss.
export const meta = {
    id: 'gothic_waygate_arch',
    name: 'Gothic Waygate Arch',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['gothic', 'victorian', 'arch', 'waygate', 'portal', 'monument', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_amber', options: ['obsidian_amber', 'moonstone_cyan', 'cathedral_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasIronworkAndLanterns: { type: 'boolean', group: 'structure', default: true },
        hasBannerAndMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Amber Waygate', values: { colorway: 'obsidian_amber', accentColor: '', archSpan: 3.2, hasIronworkAndLanterns: true, hasBannerAndMoss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Ruin Arch', values: { colorway: 'moonstone_cyan', accentColor: '', archSpan: 2.6, hasIronworkAndLanterns: false, hasBannerAndMoss: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cathedral Gate', values: { colorway: 'cathedral_crimson', accentColor: '', archSpan: 3.8, hasIronworkAndLanterns: true, hasBannerAndMoss: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Arcane Gate', values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', archSpan: 3.2, hasIronworkAndLanterns: true, hasBannerAndMoss: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bannered Moonstone Gate', values: { colorway: 'moonstone_cyan', accentColor: '#FF3B6B', archSpan: 3.5, hasIronworkAndLanterns: false, hasBannerAndMoss: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_wrought_iron_lamp', 'victorian_clocktower_spire', 'gothic_crypt_mausoleum', 'gothic_gargoyle_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_amber', 'moonstone_cyan', 'cathedral_crimson'], 'obsidian_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const hasIronworkAndLanterns = options.hasIronworkAndLanterns !== undefined ? Boolean(options.hasIronworkAndLanterns) : true;
    const hasBannerAndMoss = options.hasBannerAndMoss !== undefined ? Boolean(options.hasBannerAndMoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasIronworkAndLanterns, hasBannerAndMoss, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_amber: { stone: '#58606E', darkStone: '#3B414D', trim: '#7A8392', iron: '#2A2F38', brass: '#D4A24C', banner: '#8E293A', moss: '#3F7D47', glow: '#FF9E2C' },
        moonstone_cyan: { stone: '#7C8798', darkStone: '#4B5566', trim: '#A3AEBD', iron: '#303744', brass: '#C8B074', banner: '#2E4E7E', moss: '#4C8A5C', glow: '#00E5FF' },
        cathedral_crimson: { stone: '#68646C', darkStone: '#423E46', trim: '#8E858C', iron: '#2E2B33', brass: '#DCA648', banner: '#A62B3E', moss: '#467342', glow: '#FF7B3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = archSpan * S;
    const pierW = 1.12 * S;
    const pierD = 1.32 * S;
    const pierH = 3.15 * S;
    const plinthH = 0.28 * S;
    const threshH = 0.14 * S;
    const pedH = 0.44 * S;
    const capH = 0.34 * S;
    const pierX = spanS * 0.5 + pierW * 0.5;
    const plinthW = spanS + pierW * 2 + 1.85 * S;
    const plinthD = 2.95 * S;
    const pierBaseY = plinthH + pedH - 0.02 * S;
    const springY = pierBaseY + pierH + capH - 0.08 * S;
    const archInnerH = spanS * 0.62;
    const archOuterH = archInnerH + 1.18 * S;
    const apexY = springY + archOuterH;
    const finialH = 1.15 * S;

    const L = strictLayout({
        S, spanS, pierW, pierD, pierH, pierX,
        plinthW, plinthH, plinthD, threshH, pedH, capH,
        pierBaseY, springY, archInnerH, archOuterH, apexY, finialH,
        wallTaper: roleProfile.wallTaper || 0.94,
        hasIronworkAndLanterns, hasBannerAndMoss
    });

    const matStone = makeMat('mat_wg_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matDarkStone = makeMat('mat_wg_dark_stone', 'stone_mineral', { color: pal.darkStone, roughness: 0.90, metalness: 0.03, weathering: 'subtle' });
    const matTrim = makeMat('mat_wg_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'stone' });
    const matIron = makeMat('mat_wg_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wg_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_wg_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matMoss = makeMat('mat_wg_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_wg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wg_stone) matByName.mat_wg_stone.color.set(p.stone);
        if (matByName.mat_wg_dark_stone) matByName.mat_wg_dark_stone.color.set(p.darkStone);
        if (matByName.mat_wg_trim) matByName.mat_wg_trim.color.set(p.trim);
        if (matByName.mat_wg_iron) matByName.mat_wg_iron.color.set(p.iron);
        if (matByName.mat_wg_brass) matByName.mat_wg_brass.color.set(p.brass);
        if (matByName.mat_wg_banner) matByName.mat_wg_banner.color.set(p.banner);
        if (matByName.mat_wg_moss) matByName.mat_wg_moss.color.set(p.moss);
        if (matByName.mat_wg_glow) {
            matByName.mat_wg_glow.color.set(g);
            setDayEmissive(matByName.mat_wg_glow, g, 0.28);
            setNightEmissive(matByName.mat_wg_glow, g, 1.65);
        }
    });

    // 1. Stepped Plinth, Cobblestone Threshold & Front/Back Entry Steps
    const plinth = markNamedPart(makeMesh('waygate_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const threshSlab = markNamedPart(makeMesh('waygate_threshold_slab', makeRoundedBox(L.spanS + 0.32 * S, L.threshH, L.plinthD - 0.56 * S, 0.04 * S, 2, 2.5), matTrim));
    threshSlab.position.set(0, L.plinthH + L.threshH * 0.5 - 0.015 * S, 0);
    animGroup.add(threshSlab);

    const stepGeo = makeRoundedBox(L.spanS - 0.16 * S, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    for (const sz of [1, -1]) {
        const step = makeMesh(`waygate_step_${sz > 0 ? 'front' : 'back'}`, stepGeo, matStone);
        step.position.set(0, L.plinthH + 0.055 * S, sz * (L.plinthD * 0.5 - 0.26 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 2. Twin Tapered Gothic Piers, Pedestals, Capitals, Buttresses & Pinnacles
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.26 * S, L.pedH, L.pierD + 0.26 * S, 0.06 * S, 2, 2.45, 0.94));
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.07 * S, 2, 2.45, L.wallTaper));
    const dadoGeo = makeRoundedBox(L.pierW + 0.08 * S, 0.56 * S, L.pierD + 0.08 * S, 0.04 * S, 1, 2.5);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.28 * S, L.capH, L.pierD + 0.28 * S, 0.06 * S, 2, 2.45, 1.08));
    const buttressPts = [
        [0, 0],
        [0.72 * S, 0],
        [0.58 * S, 1.25 * S],
        [0.34 * S, 1.65 * S],
        [0.26 * S, 2.45 * S],
        [0, 2.85 * S]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.48 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S });
    const butCapGeo = makeRoundedBox(0.46 * S, 0.14 * S, 0.58 * S, 0.03 * S, 1, 2.5);
    const pinBaseGeo = makeRoundedBox(0.56 * S, 0.42 * S, 0.56 * S, 0.05 * S, 2, 2.5, 0.88);
    const pinSpireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.27 * S, 1.32 * S, 4)));
    pinSpireGeo.rotateY(Math.PI * 0.25);
    const rOrb = 0.095 * S;
    const pinOrbGeo = new THREE.SphereGeometry(rOrb, 10, 8);

    const nicheW = 0.44 * S, nicheH = 1.28 * S, nicheD = 0.20 * S, nicheRecess = 0.12 * S;
    const nicheGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.065 * S, nicheRecess, 0.018 * S);
    const runeGlassGeo = makeRoundedBox(nicheW - 0.16 * S, nicheH - 0.18 * S, 0.04 * S, 0.012 * S, 1, 2.6);
    const nicheY = L.pierBaseY + L.pierH * 0.50;
    const taperAtNiche = 1 - (1 - L.wallTaper) * ((nicheY - L.pierBaseY) / L.pierH);
    const pierWallZ = L.pierD * 0.5 * taperAtNiche;
    const slopeZ = Math.atan2(L.pierD * 0.5 * (1 - L.wallTaper), L.pierH);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.pierX;

        const ped = markNamedPart(makeMesh(`waygate_pier_pedestal_${tag}`, pedGeo, matDarkStone));
        ped.position.set(px, L.plinthH + L.pedH * 0.5 - 0.015 * S, 0);
        animGroup.add(ped);

        const pier = markNamedPart(makeMesh(`waygate_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.pierBaseY + L.pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`waygate_pier_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px, L.pierBaseY + 0.30 * S, 0);
        animGroup.add(dado);

        const cap = markNamedPart(makeMesh(`waygate_pier_capital_${tag}`, capGeo, matTrim));
        cap.position.set(px, L.pierBaseY + L.pierH + L.capH * 0.5 - 0.04 * S, 0);
        animGroup.add(cap);

        const but = markNamedPart(makeMesh(`waygate_buttress_${tag}`, buttressGeo, matDarkStone));
        but.position.set(px + sx * (L.pierW * 0.44), L.plinthH - 0.015 * S, 0);
        if (sx < 0) but.rotation.y = Math.PI;
        animGroup.add(but);

        const butCap = makeMesh(`waygate_buttress_cap_${tag}`, butCapGeo, matTrim);
        butCap.position.set(px + sx * (L.pierW * 0.44 + 0.42 * S), L.plinthH + 1.48 * S, 0);
        butCap.rotation.z = -sx * 0.36;
        animGroup.add(butCap);

        const pinX = px + sx * (L.pierW * 0.24);
        const pinBaseY = L.pierBaseY + L.pierH + L.capH - 0.06 * S;
        const pinBase = makeMesh(`waygate_pinnacle_base_${tag}`, pinBaseGeo, matStone);
        pinBase.position.set(pinX, pinBaseY + 0.21 * S, 0);
        const pinSpire = markNamedPart(makeMesh(`waygate_pinnacle_spire_${tag}`, pinSpireGeo, matDarkStone));
        pinSpire.position.set(pinX, pinBaseY + 0.42 * S + 0.62 * S, 0);
        const pinOrb = makeMesh(`waygate_pinnacle_orb_${tag}`, pinOrbGeo, matBrass);
        pinOrb.position.set(pinX, pinBaseY + 0.42 * S + 1.28 * S, 0);
        animGroup.add(pinBase, pinSpire, pinOrb);

        for (const sz of [1, -1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const ry = sz > 0 ? 0 : Math.PI;
            const nCenterZ = sz * (pierWallZ + nicheD * 0.5 - (nicheD - nicheRecess) + 0.015 * S);
            const niche = makeMesh(`waygate_niche_${tag}_${fTag}`, nicheGeo, matDarkStone);
            niche.position.set(px, nicheY, nCenterZ);
            niche.rotation.set(0, ry, 0);
            niche.rotateX(-slopeZ);

            const rGlass = makeMesh(`waygate_rune_glass_${tag}_${fTag}`, runeGlassGeo, matGlow, false);
            rGlass.position.set(px, nicheY, nCenterZ - sz * 0.018 * S);
            rGlass.rotation.set(0, ry, 0);
            rGlass.rotateX(-slopeZ);
            animGroup.add(niche, rGlass);
        }
    }
    pedGeo.dispose(); pierGeo.dispose(); dadoGeo.dispose(); capGeo.dispose();
    buttressGeo.dispose(); butCapGeo.dispose(); pinBaseGeo.dispose(); pinSpireGeo.dispose();
    pinOrbGeo.dispose(); nicheGeo.dispose(); runeGlassGeo.dispose();

    // 3. Pointed Gothic Ogive Arch, Molded Trim Ribs & Gable Coping
    const innerHalfW = L.spanS * 0.5;
    const outerHalfW = innerHalfW + L.pierW * 0.88;
    const archPts = [];
    archPts.push([innerHalfW, -0.06 * S]);
    archPts.push([outerHalfW, -0.06 * S]);
    archPts.push([outerHalfW, 0.28 * S]);
    const outerSteps = 8;
    for (let i = 1; i <= outerSteps; i++) {
        const u = i / outerSteps;
        const ox = outerHalfW * (1 - u);
        const oy = 0.28 * S + (L.archOuterH - 0.28 * S) * Math.pow(u, 0.86);
        archPts.push([ox, oy]);
    }
    for (let i = outerSteps - 1; i >= 0; i--) {
        const u = i / outerSteps;
        const ox = -outerHalfW * (1 - u);
        const oy = 0.28 * S + (L.archOuterH - 0.28 * S) * Math.pow(u, 0.86);
        archPts.push([ox, oy]);
    }
    archPts.push([-outerHalfW, -0.06 * S]);
    archPts.push([-innerHalfW, -0.06 * S]);
    const innerSteps = 10;
    for (let i = 1; i <= innerSteps; i++) {
        const u = i / innerSteps;
        const ix = -innerHalfW * (1 - u);
        const iy = L.archInnerH * Math.sin(u * Math.PI * 0.5) * (0.80 + 0.20 * u);
        archPts.push([ix, iy]);
    }
    for (let i = innerSteps - 1; i >= 1; i--) {
        const u = i / innerSteps;
        const ix = innerHalfW * (1 - u);
        const iy = L.archInnerH * Math.sin(u * Math.PI * 0.5) * (0.80 + 0.20 * u);
        archPts.push([ix, iy]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.pierD * 0.90, 0.045 * S, { axis: 'z', cornerRadius: 0.025 * S }));
    const ogiveArch = markNamedPart(makeMesh('waygate_ogive_arch', archGeo, matStone));
    ogiveArch.position.set(0, L.springY, 0);
    animGroup.add(ogiveArch);
    archGeo.dispose();

    const trimInnerW = innerHalfW + 0.04 * S;
    const trimOuterW = innerHalfW + 0.28 * S;
    const trimPts = [];
    trimPts.push([trimInnerW, 0]);
    trimPts.push([trimOuterW, 0]);
    for (let i = 1; i <= innerSteps; i++) {
        const u = i / innerSteps;
        const tx = trimOuterW * (1 - u);
        const ty = (L.archInnerH + 0.28 * S) * Math.sin(u * Math.PI * 0.5) * (0.80 + 0.20 * u);
        trimPts.push([tx, ty]);
    }
    for (let i = innerSteps - 1; i >= 0; i--) {
        const u = i / innerSteps;
        const tx = -trimOuterW * (1 - u);
        const ty = (L.archInnerH + 0.28 * S) * Math.sin(u * Math.PI * 0.5) * (0.80 + 0.20 * u);
        trimPts.push([tx, ty]);
    }
    trimPts.push([-trimInnerW, 0]);
    for (let i = 1; i <= innerSteps; i++) {
        const u = i / innerSteps;
        const ix = -trimInnerW * (1 - u);
        const iy = L.archInnerH * Math.sin(u * Math.PI * 0.5) * (0.80 + 0.20 * u);
        trimPts.push([ix, iy]);
    }
    for (let i = innerSteps - 1; i >= 1; i--) {
        const u = i / innerSteps;
        const ix = trimInnerW * (1 - u);
        const iy = L.archInnerH * Math.sin(u * Math.PI * 0.5) * (0.80 + 0.20 * u);
        trimPts.push([ix, iy]);
    }
    const trimArchGeo = makeBeveledExtrude(trimPts, 0.14 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.015 * S });
    for (const sz of [1, -1]) {
        const archTrim = makeMesh(`waygate_arch_trim_${sz > 0 ? 'front' : 'back'}`, trimArchGeo, matTrim);
        archTrim.position.set(0, L.springY, sz * (L.pierD * 0.45 + 0.025 * S));
        animGroup.add(archTrim);
    }
    trimArchGeo.dispose();

    const copingLen = Math.hypot(outerHalfW + 0.14 * S, L.archOuterH - 0.16 * S);
    const copingAngle = Math.atan2(L.archOuterH - 0.16 * S, outerHalfW + 0.14 * S);
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingLen, 0.22 * S, L.pierD * 1.06, 0.04 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const coping = markNamedPart(makeMesh(`waygate_gable_coping_${sx > 0 ? 'l' : 'r'}`, copingGeo, matDarkStone));
        coping.position.set(sx * (outerHalfW * 0.50), L.springY + 0.26 * S + (L.archOuterH - 0.16 * S) * 0.50, 0);
        coping.rotation.z = -sx * copingAngle;
        animGroup.add(coping);
    }
    copingGeo.dispose();

    // 4. Carved Keystone Crest, 512px Heraldic Rose Decals & Gothic Apex Spire Finial
    const keystoneSize = 0.72 * S;
    const keystone = markNamedPart(makeMesh('waygate_keystone_block', bakeConvexEdgeHighlight(makeRoundedBox(keystoneSize, keystoneSize * 1.08, L.pierD * 1.08, 0.05 * S, 2, 2.5, 1.12)), matTrim));
    keystone.position.set(0, L.springY + L.archInnerH + 0.44 * S, 0);
    animGroup.add(keystone);

    const crestMat = makeCanvasDecal('mat_wg_crest_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    for (const [face, suffix] of [['+z', 'f'], ['-z', 'b']]) {
        mountSurfaceDecal(`waygate_crest_decal_${suffix}`, keystone, crestMat, [keystoneSize * 0.80, keystoneSize * 0.80], {
            face, shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });
    }

    const finialBase = makeMesh('waygate_apex_finial_base', makeRoundedBox(0.46 * S, 0.32 * S, 0.46 * S, 0.04 * S, 1, 2.5, 0.82), matDarkStone);
    finialBase.position.set(0, L.apexY + 0.14 * S, 0);
    const finialSpireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.11 * S, L.finialH, 6)));
    const finialSpire = markNamedPart(makeMesh('waygate_apex_finial_spire', finialSpireGeo, matIron));
    finialSpire.position.set(0, L.apexY + 0.24 * S + L.finialH * 0.5, 0);
    const finialCross = makeMesh('waygate_apex_finial_cross', makeRoundedBox(0.54 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matBrass);
    finialCross.position.set(0, L.apexY + 0.24 * S + L.finialH * 0.62, 0);
    animGroup.add(finialBase, finialSpire, finialCross);
    finialSpireGeo.dispose();

    // 5. Structure Knob A: Wrought-Iron Archway Grille, Hanging Gothic Lanterns & Asymmetric Brazier
    if (L.hasIronworkAndLanterns) {
        const spikeCount = 5;
        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.048 * S, 0.34 * S, 4));
        const spikeBar = makeMesh('waygate_iron_transom_bar', makeRoundedBox(L.spanS * 0.66, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5), matIron);
        spikeBar.position.set(0, L.springY + L.archInnerH * 0.66, 0);
        animGroup.add(spikeBar);

        for (let si = 0; si < spikeCount; si++) {
            const frac = (si / (spikeCount - 1)) * 2 - 1;
            const sxPos = frac * (L.spanS * 0.27);
            const uCurve = 1 - Math.abs(sxPos) / innerHalfW;
            const soffitY = L.springY + L.archInnerH * Math.sin(uCurve * Math.PI * 0.5) * (0.80 + 0.20 * uCurve);
            makeStrutBetween(`waygate_grille_bar_${si + 1}`, [sxPos, L.springY + L.archInnerH * 0.66, 0], [sxPos, soffitY + 0.04 * S, 0], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            const spike = makeMesh(`waygate_grille_spike_${si + 1}`, spikeGeo, matIron);
            spike.position.set(sxPos, L.springY + L.archInnerH * 0.66 - 0.16 * S, 0);
            spike.rotation.x = Math.PI;
            animGroup.add(spike);
        }
        spikeGeo.dispose();

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.19 * S, 0.08 * S], [0.09 * S, 0.20 * S], [0, 0.25 * S]
        ], 8);
        const lanternCoreGeo = makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.03 * S, 1, 2.5);
        const lanternBaseGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5);
        const lanternY = L.pierBaseY + L.pierH * 0.78;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (L.pierX - L.pierW * 0.42);
            const armEndX = sx * (L.spanS * 0.5 - 0.28 * S);
            const lz = L.pierD * 0.5 + 0.24 * S;

            makeStrutBetween(`waygate_lantern_arm_${tag}`, [lx, lanternY + 0.34 * S, L.pierD * 0.42], [armEndX, lanternY + 0.34 * S, lz], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`waygate_lantern_brace_${tag}`, [lx, lanternY + 0.08 * S, L.pierD * 0.42], [armEndX, lanternY + 0.34 * S, lz], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`waygate_lantern_chain_${tag}`, [armEndX, lanternY + 0.34 * S, lz], [armEndX, lanternY + 0.12 * S, lz], 0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

            const lCap = makeMesh(`waygate_lantern_cap_${tag}`, lanternCapGeo, matIron);
            lCap.position.set(armEndX, lanternY - 0.06 * S, lz);
            const lCore = markNamedPart(makeMesh(`waygate_lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(armEndX, lanternY - 0.18 * S, lz);
            const lBase = makeMesh(`waygate_lantern_base_${tag}`, lanternBaseGeo, matIron);
            lBase.position.set(armEndX, lanternY - 0.32 * S, lz);
            animGroup.add(lCap, lCore, lBase);
        }
        lanternCapGeo.dispose(); lanternCoreGeo.dispose(); lanternBaseGeo.dispose();

        // Asymmetric Right-Plinth Gothic Brazier (Clamped strictly inside plinth)
        const brazierGroup = new THREE.Group();
        brazierGroup.name = 'waygate_brazier_group';
        const bStand = makeMesh('waygate_brazier_stand', makeRoundedBox(0.38 * S, 0.56 * S, 0.38 * S, 0.04 * S, 1, 2.5, 0.78), matIron);
        bStand.position.set(0, 0.28 * S, 0);
        const bBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.30 * S, 0.16 * S], [0.28 * S, 0.24 * S], [0.22 * S, 0.24 * S], [0.18 * S, 0.14 * S], [0, 0.12 * S]
        ], 10);
        const bBowl = markNamedPart(makeMesh('waygate_brazier_bowl', bBowlGeo, matBrass));
        bBowl.position.set(0, 0.52 * S, 0);
        const bEmber = makeMesh('waygate_brazier_ember', makeSmoothBlob(0.17 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 19 }), matGlow, false);
        bEmber.position.set(0, 0.70 * S, 0);
        brazierGroup.add(bStand, bBowl, bEmber);
        placeOnPlinth(brazierGroup, plinth, { xRatio: -0.78, zRatio: 0.62, margin: 0.26 * S, embed: 0.02 * S });
        animGroup.add(brazierGroup);
        bBowlGeo.dispose();
    }

    // 6. Structure Knob B: Hero Asymmetric Left Hanging Banner & Vinyl Moss Clusters
    if (L.hasBannerAndMoss) {
        const banX = L.pierX + L.pierW * 0.44;
        const banBarY = L.pierBaseY + L.pierH * 0.84;
        const banZ = L.pierD * 0.5 + 0.16 * S;

        makeStrutBetween('waygate_banner_pole', [L.pierX + L.pierW * 0.10, banBarY, L.pierD * 0.42], [banX + 0.46 * S, banBarY, banZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('waygate_banner_brace', [L.pierX + L.pierW * 0.10, banBarY - 0.34 * S, L.pierD * 0.42], [banX + 0.30 * S, banBarY, banZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const bannerW = 0.56 * S, bannerH = 1.42 * S;
        const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.028 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.86, curveZ: 0.04 * S, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('waygate_hanging_banner', bannerGeo, matBanner));
        bannerMesh.position.set(banX + 0.12 * S, banBarY - 0.04 * S, banZ);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`waygate_banner_ring_${dx > 0 ? 'l' : 'r'}`, [banX + 0.12 * S + dx, banBarY, banZ], [banX + 0.12 * S + dx, banBarY - 0.06 * S, banZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        const mossGeo1 = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.72, scaleZ: 1.15, seed: 31 });
        const mossGeo2 = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.18, scaleY: 0.76, scaleZ: 1.08, seed: 47 });
        const moss1 = makeMesh('waygate_moss_cluster_1', mossGeo1, matMoss);
        placeOnPlinth(moss1, plinth, { xRatio: 0.80, zRatio: -0.58, margin: 0.24 * S, embed: 0.04 * S });
        const moss2 = makeMesh('waygate_moss_cluster_2', mossGeo2, matMoss);
        placeOnPlinth(moss2, plinth, { xRatio: 0.66, zRatio: 0.68, margin: 0.22 * S, embed: 0.04 * S });
        const moss3 = makeMesh('waygate_moss_ledge', mossGeo2, matMoss);
        moss3.position.set(-L.pierX - L.pierW * 0.44 - 0.36 * S, L.plinthH + 1.56 * S, 0.06 * S);
        animGroup.add(moss1, moss2, moss3);
        mossGeo1.dispose(); mossGeo2.dispose();
    }

    // 7. Standard Building Sockets & Walk-Through Analytical Box Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.threshH, L.plinthD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.apexY + 0.24 * S + L.finialH + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pierX, L.pierBaseY + L.pierH * 0.50, pierWallZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({ name: 'col_waygate_plinth', type: 'box', parentNode: animGroup, center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_waygate_pier_l', type: 'box', parentNode: animGroup, center: [L.pierX + 0.18 * S, L.plinthH + (L.pedH + L.pierH + L.capH) * 0.5, 0], halfExtents: [L.pierW * 0.72, (L.pedH + L.pierH + L.capH) * 0.5, L.pierD * 0.56], layer: 'architecture' });
    addCollider({ name: 'col_waygate_pier_r', type: 'box', parentNode: animGroup, center: [-(L.pierX + 0.18 * S), L.plinthH + (L.pedH + L.pierH + L.capH) * 0.5, 0], halfExtents: [L.pierW * 0.72, (L.pedH + L.pierH + L.capH) * 0.5, L.pierD * 0.56], layer: 'architecture' });
    addCollider({ name: 'col_waygate_arch_lintel', type: 'box', parentNode: animGroup, center: [0, L.springY + L.archInnerH + (L.archOuterH - L.archInnerH) * 0.5, 0], halfExtents: [outerHalfW * 0.85, (L.archOuterH - L.archInnerH) * 0.5 + 0.22 * S, L.pierD * 0.54], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}