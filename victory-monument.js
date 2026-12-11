// Asset: victory_monument | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'victory_monument',
    name: 'Grand Victory Monument',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'civic_plaza'],
    sceneTags: ['landmark', 'monument', 'victory', 'column', 'triumph', 'city', 'plaza', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_marble', options: ['imperial_marble', 'bronze_granite', 'ivory_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Marble Column',
            values: { colorway: 'imperial_marble', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Civic Memorial Pillar',
            values: { colorway: 'ivory_emerald', accentColor: '', spireRatio: 0.88, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Triumphal Spire',
            values: { colorway: 'imperial_marble', accentColor: '', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Illuminated Night Monument',
            values: { colorway: 'bronze_granite', accentColor: '#FF9E2C', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Basalt Victory Tower',
            values: { colorway: 'bronze_granite', accentColor: '#00E5FF', spireRatio: 1.1, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['triumphal_plaza_arch', 'civic_fountain_plaza', 'ceremonial_street_lamp', 'city_boulevard_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_marble', 'bronze_granite', 'ivory_emerald'], 'imperial_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        imperial_marble: {
            stone: '#EAE4D8',
            darkStone: '#525964',
            gold: '#D4A24C',
            bronze: '#7C5D3B',
            banner: '#C93B4B',
            glow: '#FF9E2C'
        },
        bronze_granite: {
            stone: '#48505E',
            darkStone: '#2B303A',
            gold: '#CFA049',
            bronze: '#94A2B0',
            banner: '#2F6FD6',
            glow: '#00E5FF'
        },
        ivory_emerald: {
            stone: '#E5DEC9',
            darkStone: '#3E544C',
            gold: '#D6AA54',
            bronze: '#3B7A57',
            banner: '#3B8C5A',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        hasFloodlights,
        stepW: 11.4 * S,
        stepH: 0.55 * S,
        plinthW: 9.8 * S,
        plinthH: 1.55 * S,
        pedestalW: 7.2 * S,
        pedestalH: 4.3 * S,
        rotundaH: 3.1 * S,
        rRotundaCore: 2.35 * S,
        rRotundaColRing: 3.05 * S,
        columnH: 12.2 * S * spireRatio,
        rColumnBot: 1.68 * S,
        rColumnTop: 1.18 * S,
        capitalH: 1.55 * S,
        galleryR: 2.15 * S,
        statueH: 4.5 * S * spireRatio,
        rOrb: 0.62 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_vm_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_vm_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.89,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_vm_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_vm_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.30,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matBanner = makeMat('mat_vm_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_vm_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vm_stone) matByName.mat_vm_stone.color.set(p.stone);
        if (matByName.mat_vm_dark_stone) matByName.mat_vm_dark_stone.color.set(p.darkStone);
        if (matByName.mat_vm_gold) matByName.mat_vm_gold.color.set(p.gold);
        if (matByName.mat_vm_bronze) matByName.mat_vm_bronze.color.set(p.bronze);
        if (matByName.mat_vm_banner) matByName.mat_vm_banner.color.set(p.banner);
        if (matByName.mat_vm_beacon) {
            matByName.mat_vm_beacon.color.set(g);
            setDayEmissive(matByName.mat_vm_beacon, g, 0.35);
            setNightEmissive(matByName.mat_vm_beacon, g, 1.65);
        }
    });

    const baseStep = markNamedPart(makeMesh('monument_plaza_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.12 * S, 2, smooth), matStone));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthY = L.stepH - 0.03 * S;
    const plinth = markNamedPart(makeMesh('monument_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, smooth), matDarkStone));
    plinth.position.set(0, plinthY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pedestalBaseY = plinthY + L.plinthH - 0.04 * S;
    const dadoCap = makeMesh('monument_pedestal_dado', makeRoundedBox(L.pedestalW + 0.65 * S, 0.48 * S, L.pedestalW + 0.65 * S, 0.08 * S, 1, smooth), matStone);
    dadoCap.position.set(0, pedestalBaseY + 0.24 * S, 0);
    animGroup.add(dadoCap);

    const pedestal = markNamedPart(makeMesh(
        'monument_main_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.16 * S, 2, smooth, 0.94)),
        matStone
    ));
    pedestal.position.set(0, pedestalBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestal);

    const pedestalTopY = pedestalBaseY + L.pedestalH;
    const cornice = markNamedPart(makeMesh('monument_pedestal_cornice', makeRoundedBox(L.pedestalW + 0.52 * S, 0.46 * S, L.pedestalW + 0.52 * S, 0.10 * S, 2, smooth), matGold));
    cornice.position.set(0, pedestalTopY - 0.14 * S, 0);
    animGroup.add(cornice);

    const entryPortal = markNamedPart(makeMesh(
        'monument_entry_vestibule',
        makeRecessedPanel(2.6 * S, 2.2 * S, 0.68 * S, 0.30 * S, 0.46 * S, 0.06 * S, { upAxis: '+z' }),
        matDarkStone
    ));
    entryPortal.position.set(0, pedestalBaseY + 1.25 * S, L.pedestalW * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const rearRelief = markNamedPart(makeMesh(
        'monument_rear_relief',
        makeRecessedPanel(2.4 * S, 2.0 * S, 0.52 * S, 0.26 * S, 0.34 * S, 0.05 * S, { upAxis: '-z' }),
        matDarkStone
    ));
    rearRelief.position.set(0, pedestalBaseY + 1.45 * S, -L.pedestalW * 0.5 - 0.02 * S);
    animGroup.add(rearRelief);

    for (const sx of [-1, 1]) {
        const sideRelief = makeMesh(
            `monument_side_relief_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.46 * S, 1.9 * S, 2.5 * S, 0.24 * S, 0.28 * S, 0.05 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matDarkStone
        );
        sideRelief.position.set(sx * (L.pedestalW * 0.5 + 0.02 * S), pedestalBaseY + 1.55 * S, 0);
        animGroup.add(sideRelief);
    }

    const matPlaque = makeCanvasDecal('mat_vm_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242933';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VICTORIA', w * 0.5, h * 0.42, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CIVITAS TRIUMPHANS', w * 0.5, h * 0.72, w - 110);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('monument_front_plaque', pedestal, matPlaque, [3.1 * S, 0.92 * S], {
        face: '+z',
        offsetUV: [0, 1.25 * S],
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    const matMedallion = makeCanvasDecal('mat_vm_medallion', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#252A34';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 78px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V', cx, cy + 4, w * 0.55);
    }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('monument_rear_medallion', pedestal, matMedallion, [1.28 * S, 1.28 * S], {
        face: '-z',
        shape: 'circle',
        offsetUV: [0, 1.25 * S],
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    const pilasterGeo = makeRoundedBox(0.76 * S, L.pedestalH - 0.36 * S, 0.76 * S, 0.08 * S, 1, smooth);
    const urnGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.42 * S, 0.28 * S], [0.24 * S, 0.54 * S],
        [0.44 * S, 0.98 * S], [0.36 * S, 1.24 * S], [0.16 * S, 1.38 * S], [0, 1.46 * S]
    ], lodSeg(14, 10));
    const sconceGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`monument_corner_pilaster_${tag}`, pilasterGeo, matDarkStone);
            pil.position.set(sx * (L.pedestalW * 0.46), pedestalBaseY + L.pedestalH * 0.5 - 0.04 * S, sz * (L.pedestalW * 0.46));
            animGroup.add(pil);

            const urn = makeMesh(`monument_corner_urn_${tag}`, urnGeo, matBronze);
            urn.position.set(sx * (L.pedestalW * 0.44), pedestalTopY + 0.04 * S, sz * (L.pedestalW * 0.44));
            animGroup.add(urn);
        }
    }
    pilasterGeo.dispose();
    urnGeo.dispose();

    for (const sx of [-1, 1]) {
        const lantern = makeMesh(`monument_entry_lantern_${sx > 0 ? 'l' : 'r'}`, sconceGeo, matGlow, false);
        lantern.position.set(sx * 1.18 * S, pedestalBaseY + 2.08 * S, L.pedestalW * 0.5 + 0.38 * S);
        animGroup.add(lantern);
    }
    sconceGeo.dispose();

    const rotundaBaseY = pedestalTopY + 0.04 * S;
    const rotundaGeo = makeLatheProfile([
        [0, 0], [L.rRotundaCore + 0.18 * S, 0], [L.rRotundaCore + 0.14 * S, 0.32 * S],
        [L.rRotundaCore, 0.42 * S], [L.rRotundaCore * 0.96, L.rotundaH - 0.36 * S],
        [L.rRotundaCore + 0.16 * S, L.rotundaH - 0.24 * S], [L.rRotundaCore + 0.16 * S, L.rotundaH], [0, L.rotundaH]
    ], lodSeg(22, 14));
    const rotunda = markNamedPart(makeMesh('monument_rotunda_drum', rotundaGeo, matStone));
    rotunda.position.set(0, rotundaBaseY, 0);
    animGroup.add(rotunda);
    rotundaGeo.dispose();

    const entablatureGeo = makeLatheProfile([
        [0, 0], [L.rRotundaColRing + 0.38 * S, 0], [L.rRotundaColRing + 0.44 * S, 0.26 * S],
        [L.rRotundaColRing + 0.24 * S, 0.62 * S], [L.rColumnBot + 0.36 * S, 0.82 * S], [0, 0.82 * S]
    ], lodSeg(24, 16));
    const entablature = markNamedPart(makeMesh('monument_rotunda_entablature', entablatureGeo, matGold));
    entablature.position.set(0, rotundaBaseY + L.rotundaH - 0.16 * S, 0);
    animGroup.add(entablature);
    entablatureGeo.dispose();

    const rotColGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, 0.18 * S], [0.24 * S, 0.26 * S],
        [0.21 * S, L.rotundaH - 0.34 * S], [0.31 * S, L.rotundaH - 0.22 * S], [0.33 * S, L.rotundaH], [0, L.rotundaH]
    ], lodSeg(12, 8));
    const rotColCount = 8;
    for (let ci = 0; ci < rotColCount; ci++) {
        const ang = (ci / rotColCount) * Math.PI * 2 + Math.PI / rotColCount;
        const col = makeMesh(`monument_rotunda_col_${ci + 1}`, rotColGeo, matStone);
        col.position.set(Math.cos(ang) * L.rRotundaColRing, rotundaBaseY - 0.04 * S, Math.sin(ang) * L.rRotundaColRing);
        animGroup.add(col);
    }
    rotColGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pA = [sx * (L.pedestalW * 0.40), pedestalTopY - 0.05 * S, sz * (L.pedestalW * 0.40)];
            const pB = [sx * (L.rRotundaCore * 0.72), rotundaBaseY + L.rotundaH * 0.74, sz * (L.rRotundaCore * 0.72)];
            animGroup.add(makeStrutBetween(
                `monument_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                pA,
                pB,
                [0.22 * S, 0.15 * S],
                matBronze,
                { embed: 0.08 * S, radialSeg: 8 }
            ));
        }
    }

    const colBaseY = rotundaBaseY + L.rotundaH + 0.54 * S;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rColumnBot + 0.24 * S, 0],
        [L.rColumnBot + 0.16 * S, 0.48 * S],
        [L.rColumnBot, 0.85 * S],
        [L.rColumnBot * 0.94, L.columnH * 0.35],
        [L.rColumnBot * 0.84, L.columnH * 0.68],
        [L.rColumnTop, L.columnH - 0.42 * S],
        [L.rColumnTop + 0.18 * S, L.columnH],
        [0, L.columnH]
    ], lodSeg(24, 16));
    const columnShaft = markNamedPart(makeMesh('monument_column_shaft', bakeConvexEdgeHighlight(shaftGeo), matStone));
    columnShaft.position.set(0, colBaseY, 0);
    animGroup.add(columnShaft);
    shaftGeo.dispose();

    const evalColRadiusAtY = (y, t) => L.rColumnBot * (1 - t) + L.rColumnTop * t + 0.06 * S;
    const ribbonGeo = wrapRibbonOnSurface(evalColRadiusAtY, colBaseY + 1.2 * S, colBaseY + L.columnH - 1.2 * S, {
        turns: 1.75,
        samples: 34,
        thickness: 0.14 * S,
        width: 0.34 * S,
        embed: 0.03 * S
    });
    animGroup.add(markNamedPart(makeMesh('monument_laurel_ribbon', ribbonGeo, matGold)));
    ribbonGeo.dispose();

    const shieldGeo = makeRoundedBox(0.56 * S, 0.72 * S, 0.18 * S, 0.08 * S, 1, smooth, 0.78);
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const u = ti / (L.tierSegments + 1);
        const ty = colBaseY + L.columnH * u;
        const rBand = L.rColumnBot * (1 - u) + L.rColumnTop * u + 0.14 * S;
        const bandGeo = makeLatheProfile([
            [0, -0.24 * S], [rBand, -0.24 * S], [rBand + 0.08 * S, 0], [rBand, 0.24 * S], [0, 0.24 * S]
        ], lodSeg(20, 12));
        const band = makeMesh(`monument_tier_ring_${ti}`, bandGeo, matGold);
        band.position.set(0, ty, 0);
        animGroup.add(band);
        bandGeo.dispose();

        for (let si = 0; si < 4; si++) {
            const ang = si * Math.PI * 0.5 + (ti % 2) * (Math.PI * 0.25);
            const shield = makeMesh(`monument_trophy_shield_${ti}_${si + 1}`, shieldGeo, matBronze);
            shield.position.set(Math.sin(ang) * (rBand + 0.04 * S), ty, Math.cos(ang) * (rBand + 0.04 * S));
            shield.rotation.y = ang;
            animGroup.add(shield);
        }
    }
    shieldGeo.dispose();

    const capitalBaseY = colBaseY + L.columnH - 0.06 * S;
    const capGeo = makeLatheProfile([
        [0, 0], [L.rColumnTop + 0.14 * S, 0], [L.rColumnTop + 0.36 * S, L.capitalH * 0.42],
        [L.galleryR * 0.94, L.capitalH * 0.82], [L.galleryR, L.capitalH], [0, L.capitalH]
    ], lodSeg(22, 14));
    const capital = markNamedPart(makeMesh('monument_column_capital', capGeo, matGold));
    capital.position.set(0, capitalBaseY, 0);
    animGroup.add(capital);
    capGeo.dispose();

    const galleryTopY = capitalBaseY + L.capitalH;
    const deckGeo = makeLatheProfile([
        [0, 0], [L.galleryR + 0.16 * S, 0], [L.galleryR + 0.16 * S, 0.38 * S],
        [L.galleryR - 0.08 * S, 0.48 * S], [0, 0.48 * S]
    ], lodSeg(22, 14));
    const galleryDeck = markNamedPart(makeMesh('monument_gallery_deck', deckGeo, matDarkStone));
    galleryDeck.position.set(0, galleryTopY - 0.04 * S, 0);
    animGroup.add(galleryDeck);
    deckGeo.dispose();

    const galleryLanternGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
    for (let li = 0; li < 4; li++) {
        const ang = li * Math.PI * 0.5 + Math.PI * 0.25;
        const post = makeMesh(`monument_gallery_lantern_${li + 1}`, galleryLanternGeo, matGlow, false);
        post.position.set(Math.cos(ang) * (L.galleryR - 0.12 * S), galleryTopY + 0.54 * S, Math.sin(ang) * (L.galleryR - 0.12 * S));
        animGroup.add(post);
    }
    galleryLanternGeo.dispose();

    const statueBaseY = galleryTopY + 0.40 * S;
    const orb = markNamedPart(makeMesh('monument_victory_orb', new THREE.SphereGeometry(L.rOrb, 14, 10), matGold));
    orb.position.set(0, statueBaseY + L.rOrb * 0.78, 0);
    animGroup.add(orb);

    const robeBaseY = statueBaseY + L.rOrb * 1.45;
    const robeH = L.statueH * 0.64;
    const robeGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.50 * S, robeH * 0.28], [0.34 * S, robeH * 0.62],
        [0.44 * S, robeH * 0.86], [0.24 * S, robeH], [0, robeH]
    ], lodSeg(16, 12));
    const statueBody = markNamedPart(makeMesh('monument_victory_body', robeGeo, matGold));
    statueBody.position.set(0, robeBaseY, 0);
    animGroup.add(statueBody);
    robeGeo.dispose();

    const headY = robeBaseY + robeH + 0.26 * S;
    const statueHead = markNamedPart(makeMesh('monument_victory_head', new THREE.SphereGeometry(0.32 * S, 12, 10), matGold));
    statueHead.position.set(0, headY, 0.04 * S);
    animGroup.add(statueHead);

    const wingPts = [
        [0, 0],
        [0.32 * S, 0.52 * S],
        [1.15 * S, 1.42 * S],
        [2.05 * S, 1.88 * S],
        [1.82 * S, 1.18 * S],
        [1.26 * S, 0.56 * S],
        [0.54 * S, -0.18 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.16 * S, 0.04 * S, { bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const wing = markNamedPart(makeMesh(`monument_victory_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matGold));
        wing.position.set(sx * 0.16 * S, robeBaseY + robeH * 0.76, -0.14 * S);
        if (sx < 0) wing.rotation.y = Math.PI - 0.34;
        else wing.rotation.y = 0.34;
        wing.rotation.z = sx * -0.12;
        animGroup.add(wing);
    }
    wingGeo.dispose();

    const armStartR = [-0.28 * S, robeBaseY + robeH * 0.84, 0.06 * S];
    const torchPos = [-0.72 * S, headY + 1.18 * S, 0.34 * S];
    animGroup.add(makeStrutBetween('monument_victory_arm_r', armStartR, torchPos, [0.13 * S, 0.10 * S], matGold, { embed: 0.08 * S, radialSeg: 8 }));

    const torchCupGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.22 * S, 0.32 * S], [0.18 * S, 0.40 * S], [0, 0.40 * S]
    ], 10);
    const torchCup = makeMesh('monument_victory_torch_cup', torchCupGeo, matBronze);
    torchCup.position.set(torchPos[0], torchPos[1] - 0.06 * S, torchPos[2]);
    animGroup.add(torchCup);
    torchCupGeo.dispose();

    const rTorch = 0.28 * S;
    const beaconFlame = markNamedPart(makeMesh('monument_victory_flame', new THREE.SphereGeometry(rTorch, 10, 8), matGlow, false));
    beaconFlame.scale.set(0.85, 1.35, 0.85);
    beaconFlame.position.set(torchPos[0], torchPos[1] + 0.42 * S, torchPos[2]);
    animGroup.add(beaconFlame);

    const armStartL = [0.28 * S, robeBaseY + robeH * 0.82, 0.06 * S];
    const handPosL = [0.84 * S, robeBaseY + robeH * 0.66, 0.22 * S];
    animGroup.add(makeStrutBetween('monument_victory_arm_l', armStartL, handPosL, [0.13 * S, 0.10 * S], matGold, { embed: 0.08 * S, radialSeg: 8 }));
    animGroup.add(makeStrutBetween(
        'monument_victory_staff',
        [handPosL[0] + 0.06 * S, robeBaseY - 0.08 * S, handPosL[2]],
        [handPosL[0] + 0.14 * S, headY + 1.05 * S, handPosL[2]],
        [0.07 * S, 0.06 * S],
        matBronze,
        { embed: 0.05 * S, radialSeg: 8 }
    ));

    const pennantGeo = makeBeveledExtrude([[0, 0], [0.82 * S, -0.14 * S], [0.62 * S, -0.44 * S], [0.86 * S, -0.76 * S], [0, -0.68 * S]], 0.06 * S, 0.015 * S);
    const pennant = markNamedPart(makeMesh('monument_victory_pennant', pennantGeo, matBanner));
    pennant.position.set(handPosL[0] + 0.14 * S, headY + 0.94 * S, handPosL[2] - 0.03 * S);
    pennant.rotation.y = -0.25;
    animGroup.add(pennant);
    pennantGeo.dispose();

    const brazierBaseGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.46 * S, 0.28 * S], [0.26 * S, 0.68 * S],
        [0.54 * S, 1.05 * S], [0.48 * S, 1.18 * S], [0, 1.18 * S]
    ], 12);
    const brazier = markNamedPart(makeMesh('monument_plaza_brazier', brazierBaseGeo, matBronze));
    placeOnPlinth(brazier, plinth, { xRatio: 0.68, zRatio: 0.72, margin: 0.35 * S, embed: 0.04 * S });
    animGroup.add(brazier);
    brazierBaseGeo.dispose();

    const brazierFlame = makeMesh('monument_brazier_flame', new THREE.SphereGeometry(0.24 * S, 8, 6), matGlow, false);
    brazierFlame.scale.set(0.9, 1.25, 0.9);
    brazierFlame.position.set(brazier.position.x, plinthY + L.plinthH + 1.24 * S, brazier.position.z);
    animGroup.add(brazierFlame);

    if (L.hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.84 * S, 0.58 * S, 0.08 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`monument_floodlight_${tag}`, lampGeo, matDarkStone);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`monument_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    const totalTopY = torchPos[1] + 0.78 * S;
    addSocket('front_entry', animGroup, [0, plinthY + L.plinthH, L.pedestalW * 0.5 + 0.68 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, totalTopY + 0.25 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseStep, plinth, pedestal, rotunda], { name: 'col_monument_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([columnShaft, capital, galleryDeck, statueBody], { name: 'col_monument_column', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}