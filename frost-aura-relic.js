// Asset: frost_aura_relic | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi runic frost plinth + faceted ice crystal core (core_pivot) + dual counter-tilted orbiting frost aura rings (ring_1_pivot, ring_2_pivot).
export const meta = {
    id: 'frost_aura_relic',
    name: 'Frost Aura Relic',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'aura_buff_relic'],
    sceneTags: ['frost', 'ice', 'aura', 'relic', 'powerup', 'pickup', 'crystal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        auraRingCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasRunicPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Aura Relic',
            values: { rarity: 'epic', accentColor: '', crystalHeight: 1.0, auraRingCount: 2, hasRunicPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Frost Shard',
            values: { rarity: 'rare', accentColor: '', crystalHeight: 0.80, auraRingCount: 0, hasRunicPlinth: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Sovereign Permafrost Relic',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 1.22, auraRingCount: 2, hasRunicPlinth: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Aurora Frost Surge',
            values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 1.06, auraRingCount: 2, hasRunicPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Single-Halo Rime Core',
            values: { rarity: 'legendary', accentColor: '#7CE8FF', crystalHeight: 0.94, auraRingCount: 1, hasRunicPlinth: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['glacial_mana_potion', 'frostbite_rune_blade', 'blizzard_ward_shield', 'frozen_totem_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, registerStyleUpdater, registerMaterialEffect,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.78, 1.24, 1.0);
    const auraRingCount = clampInt(options.auraRingCount, 0, 2, 2);
    const hasRunicPlinth = options.hasRunicPlinth !== undefined ? Boolean(options.hasRunicPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, auraRingCount, hasRunicPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#38D6FF', ice: '#B8ECFF', metal: '#A8B8C8', stone: '#687688', snow: '#EAF4FB' },
        epic: { core: '#00E5FF', ice: '#C6F2FF', metal: '#C8D4E2', stone: '#5E6D82', snow: '#EEF6FC' },
        legendary: { core: '#7DF3FF', ice: '#DCF8FF', metal: '#D4A24C', stone: '#546174', snow: '#F2F9FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const baseH = 0.056 * S;
    const rBase = 0.128 * S;
    const cryH = 0.255 * S * crystalHeight;
    const rCrystal = 0.088 * S;
    const rCrystalMax = rCrystal * 1.18;
    const coreY = baseH + 0.068 * S + cryH * 0.50;
    const rRing1 = rCrystalMax + 0.044 * S;
    const rRing2 = rRing1 + 0.036 * S;

    const L = strictLayout({
        S, baseH, rBase, cryH, rCrystal, rCrystalMax, coreY, rRing1, rRing2,
        auraRingCount, hasRunicPlinth
    });

    const matStone = makeMat('mat_relic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_relic_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_relic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingMetal = makeMat('mat_relic_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matIceShard = makeMat('mat_relic_ice_shard', 'secondary_trim', {
        color: pal.ice, roughness: 0.16, metalness: 0.10, aoAxis: 'radial_y'
    });
    const matIceGlass = makeMat('mat_relic_ice_glass', 'glass_clear', {
        color: pal.ice, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matCoreGlow = makeMat('mat_relic_core_glow', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const runeBandTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'repeat', seed: 42, colorRamp: [pal.ice, coreHex, '#FFFFFF']
    });
    const matAuraBand = makeMat('mat_relic_aura_band', 'emissive_core', {
        color: coreHex, map: runeBandTex, alphaTest: 0.35, transparent: false, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0, aoAxis: 'uniform',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    registerMaterialEffect(matAuraBand, { scrollUV: [0.22, 0], pulseHz: 0.9, pulseAmpRange: [0.82, 1.18] });

    const matPlinthRuneDecal = makeCanvasDecal('mat_relic_plinth_rune', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#B8F2FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
            ctx.lineTo(cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.94);
            ctx.stroke();
            const bx = cx + Math.cos(a) * r * 0.66;
            const by = cy + Math.sin(a) * r * 0.66;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * r * 0.22, by + Math.sin(ba) * r * 0.22);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.10,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matCrestSigil = makeCanvasDecal('mat_relic_crest_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#DFF8FF';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.12);
        ctx.lineTo(w * 0.84, cy);
        ctx.lineTo(cx, h * 0.88);
        ctx.lineTo(w * 0.16, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.28);
        ctx.lineTo(w * 0.68, cy);
        ctx.lineTo(cx, h * 0.72);
        ctx.lineTo(w * 0.32, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, roughness: 0.22, metalness: 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_relic_stone) matByName.mat_relic_stone.color.set(p.stone);
        if (matByName.mat_relic_snow) matByName.mat_relic_snow.color.set(p.snow);
        if (matByName.mat_relic_metal) matByName.mat_relic_metal.color.set(p.metal);
        if (matByName.mat_relic_ring_metal) matByName.mat_relic_ring_metal.color.set(p.metal);
        if (matByName.mat_relic_ice_shard) matByName.mat_relic_ice_shard.color.set(p.ice);
        if (matByName.mat_relic_ice_glass) matByName.mat_relic_ice_glass.color.set(p.ice);
        if (matByName.mat_relic_core_glow) {
            matByName.mat_relic_core_glow.color.set(g);
            setDayEmissive(matByName.mat_relic_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_relic_core_glow, g, 1.45);
        }
        if (matByName.mat_relic_aura_band) {
            matByName.mat_relic_aura_band.color.set(g);
            setDayEmissive(matByName.mat_relic_aura_band, g, 0.48);
            setNightEmissive(matByName.mat_relic_aura_band, g, 1.25);
        }
        if (matByName.mat_relic_plinth_rune) {
            setDayEmissive(matByName.mat_relic_plinth_rune, g, 0.28);
            setNightEmissive(matByName.mat_relic_plinth_rune, g, 1.15);
        }
        if (matByName.mat_relic_crest_sigil) {
            setDayEmissive(matByName.mat_relic_crest_sigil, g, 0.30);
            setNightEmissive(matByName.mat_relic_crest_sigil, g, 1.15);
        }
    });

    // 1. Grounded Runic Stone Base & Pedestal
    const footGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.36],
        [L.rBase * 0.88, L.baseH * 0.56],
        [L.rBase * 0.84, L.baseH * 0.90],
        [L.rBase * 0.74, L.baseH],
        [0, L.baseH]
    ], 8)));
    const footMesh = markNamedPart(makeMesh('relic_base_foot', footGeo, matStone));
    animGroup.add(footMesh);
    footGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.32],
        [L.rBase * 0.95, L.baseH * 0.32],
        [L.rBase * 0.98, L.baseH * 0.46],
        [L.rBase * 0.90, L.baseH * 0.62],
        [0, L.baseH * 0.62]
    ], 8));
    animGroup.add(makeMesh('relic_base_collar', collarGeo, matMetal));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`relic_base_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(a) * L.rBase * 0.94, L.baseH * 0.46, Math.sin(a) * L.rBase * 0.94);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const runeDecalDia = L.rBase * 1.28;
    mountSurfaceDecal('relic_plinth_rune_decal', footMesh, matPlinthRuneDecal, [runeDecalDia, runeDecalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.010 * S],
        [L.rBase * 0.32, L.baseH - 0.010 * S],
        [L.rBase * 0.20, L.baseH + 0.032 * S],
        [L.rBase * 0.14, L.baseH + 0.056 * S],
        [0, L.baseH + 0.064 * S]
    ], 8));
    animGroup.add(makeMesh('relic_pedestal_stem', stemGeo, matMetal));
    stemGeo.dispose();

    if (L.hasRunicPlinth) {
        const snowRimGeo = makeLatheProfile([
            [L.rBase * 0.78, 0.002 * S],
            [L.rBase * 1.10, 0.002 * S],
            [L.rBase * 1.14, L.baseH * 0.24],
            [L.rBase * 1.02, L.baseH * 0.38],
            [L.rBase * 0.82, L.baseH * 0.30],
            [L.rBase * 0.78, 0.002 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('relic_snow_rim', snowRimGeo, matSnow)));
        snowRimGeo.dispose();

        const clawTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const r0 = L.rBase * 0.76;
            const rMid = L.rCrystalMax + 0.022 * S;
            const rTop = L.rCrystalMax + 0.018 * S;
            const y0 = L.baseH * 0.55;
            const yTop = L.coreY - L.cryH * 0.12;
            const pts = [
                [ca * r0, y0, sa * r0],
                [ca * (r0 + 0.018 * S), y0 + (yTop - y0) * 0.35, sa * (r0 + 0.018 * S)],
                [ca * rMid, y0 + (yTop - y0) * 0.72, sa * rMid],
                [ca * rTop, yTop, sa * rTop]
            ];
            const clawGeo = makeTaperedTube(pts, [0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`relic_cradle_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();

            const tip = makeMesh(`relic_claw_finial_${i + 1}`, clawTipGeo, matIceShard);
            tip.position.set(ca * rTop, yTop + 0.006 * S, sa * rTop);
            animGroup.add(tip);
        }
        clawTipGeo.dispose();

        const baseShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.020 * S, 0.044 * S], [0, 0.072 * S]
        ], 5)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const sh = makeMesh(`relic_base_shard_${i + 1}`, baseShardGeo, matIceShard);
            const rPos = L.rBase * 0.92;
            sh.position.set(Math.cos(ang) * rPos, L.baseH * 0.24, Math.sin(ang) * rPos);
            sh.rotation.set((rand() - 0.5) * 0.12, -ang, -0.34 + (rand() - 0.5) * 0.08);
            const sc = 0.85 + (i % 2) * 0.28;
            sh.scale.set(sc, sc * 1.12, sc);
            animGroup.add(sh);
        }
        baseShardGeo.dispose();
    }

    // 2. Levitating Frost Crystal Core (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    });

    const halfCryH = L.cryH * 0.5;
    const outerCryGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfCryH],
        [L.rCrystal * 0.62, -halfCryH * 0.54],
        [L.rCrystal, 0],
        [L.rCrystal * 0.66, halfCryH * 0.56],
        [0, halfCryH]
    ], 6)));
    const outerCryMesh = markNamedPart(makeMesh('relic_crystal_shell', outerCryGeo, matIceGlass, false));
    outerCryMesh.userData.allowFloat = true;
    corePivot.add(outerCryMesh);
    outerCryGeo.dispose();

    const innerCryGeo = makeFaceted(makeLatheProfile([
        [0, -halfCryH * 0.64],
        [L.rCrystal * 0.42, -halfCryH * 0.32],
        [L.rCrystal * 0.62, 0],
        [L.rCrystal * 0.44, halfCryH * 0.34],
        [0, halfCryH * 0.66]
    ], 6));
    const innerCryMesh = markNamedPart(makeMesh('relic_crystal_heart', innerCryGeo, matCoreGlow, false));
    innerCryMesh.userData.allowFloat = true;
    corePivot.add(innerCryMesh);
    innerCryGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCrystal * 0.94, -0.016 * S],
        [L.rCrystal * 1.12, -0.012 * S],
        [L.rCrystal * 1.15, 0],
        [L.rCrystal * 1.12, 0.012 * S],
        [L.rCrystal * 0.94, 0.016 * S],
        [L.rCrystal * 0.94, -0.016 * S]
    ], 6));
    const bandMesh = markNamedPart(makeMesh('relic_core_band', bandGeo, matMetal));
    bandMesh.userData.allowFloat = true;
    corePivot.add(bandMesh);
    bandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const st = makeMesh(`relic_core_stud_${i + 1}`, studGeo, matMetal);
        st.position.set(Math.cos(a) * L.rCrystal * 1.13, 0, Math.sin(a) * L.rCrystal * 1.13);
        st.userData.allowFloat = true;
        corePivot.add(st);
    }
    studGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    for (const [tag, zSign, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const crest = makeMesh(`relic_crest_${tag}`, crestGeo, matMetal);
        crest.position.set(0, 0, zSign * (L.rCrystal * 1.08));
        crest.userData.allowFloat = true;
        corePivot.add(crest);
        const decal = mountSurfaceDecal(`relic_crest_${tag}_decal`, crest, matCrestSigil, [0.036 * S, 0.046 * S], {
            face: faceName, surfaceOffset: 0.0045
        });
        if (decal) decal.userData.allowFloat = true;
    }
    crestGeo.dispose();

    const capTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, halfCryH * 0.72],
        [L.rCrystal * 0.34, halfCryH * 0.72],
        [L.rCrystal * 0.16, halfCryH + 0.020 * S],
        [0, halfCryH + 0.032 * S]
    ], 6)));
    const capTop = makeMesh('relic_cap_top', capTopGeo, matMetal);
    capTop.userData.allowFloat = true;
    corePivot.add(capTop);
    capTopGeo.dispose();

    const capBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfCryH - 0.024 * S],
        [L.rCrystal * 0.14, -halfCryH - 0.014 * S],
        [L.rCrystal * 0.32, -halfCryH * 0.72],
        [0, -halfCryH * 0.72]
    ], 6)));
    const capBot = makeMesh('relic_cap_bot', capBotGeo, matMetal);
    capBot.userData.allowFloat = true;
    corePivot.add(capBot);
    capBotGeo.dispose();

    // 3. Orbiting Frost Aura Rings (ring_1_pivot, ring_2_pivot)
    if (L.auraRingCount >= 1) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.32, 0, 0.18] });

        const r1In = L.rRing1;
        const r1Out = L.rRing1 + 0.015 * S;
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [r1In, -0.008 * S], [r1Out, -0.005 * S], [r1Out, 0.005 * S],
            [r1In, 0.008 * S], [r1In, -0.008 * S]
        ], 24));
        const ring1Mesh = markNamedPart(makeMesh('relic_aura_ring_1', ring1Geo, matRingMetal));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const band1Geo = makeLatheProfile([
            [r1Out + 0.004 * S, -0.018 * S],
            [r1Out + 0.008 * S, 0],
            [r1Out + 0.004 * S, 0.018 * S]
        ], 24);
        const band1Mesh = makeMesh('relic_aura_rune_band_1', band1Geo, matAuraBand, false);
        band1Mesh.userData.allowFloat = true;
        ring1Offset.add(band1Mesh);
        band1Geo.dispose();

        const shard1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S], [0.012 * S, 0], [0, 0.028 * S]
        ], 5)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const sh = makeMesh(`relic_ring1_shard_${i + 1}`, shard1Geo, matIceShard);
            sh.position.set(Math.cos(a) * (r1Out + 0.004 * S), 0, Math.sin(a) * (r1Out + 0.004 * S));
            sh.rotation.set(0, -a, Math.PI * 0.5);
            sh.userData.allowFloat = true;
            ring1Offset.add(sh);
        }
        shard1Geo.dispose();
    }

    if (L.auraRingCount >= 2) {
        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0, -0.24] });

        const r2In = L.rRing2;
        const r2Out = L.rRing2 + 0.011 * S;
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [r2In, -0.006 * S], [r2Out, 0], [r2In, 0.006 * S], [r2In, -0.006 * S]
        ], 24));
        const ring2Mesh = markNamedPart(makeMesh('relic_aura_ring_2', ring2Geo, matIceShard));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const pip = makeMesh(`relic_ring2_pip_${i + 1}`, pipGeo, matCoreGlow, false);
            pip.position.set(Math.cos(a) * (r2Out + 0.004 * S), 0, Math.sin(a) * (r2Out + 0.004 * S));
            pip.userData.allowFloat = true;
            ring2Offset.add(pip);
        }
        pipGeo.dispose();
    }

    // 4. Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_relic_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}