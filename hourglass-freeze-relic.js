// Asset: hourglass_freeze_relic | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'hourglass_freeze_relic',
    name: 'Hourglass Freeze Relic',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'time_freeze_powerup', 'arcane_relic'],
    sceneTags: ['hourglass', 'freeze', 'chrono', 'relic', 'powerup', 'pickup', 'ice', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frostProgress: { type: 'number', group: 'proportion', default: 0.62, min: 0.25, max: 0.85, step: 0.10 },
        hasFrostRing: { type: 'boolean', group: 'structure', default: true },
        pillarCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chrono Frost Relic',
            values: { rarity: 'epic', accentColor: '', frostProgress: 0.62, hasFrostRing: true, pillarCount: 4, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Stasis Glass',
            values: { rarity: 'rare', accentColor: '', frostProgress: 0.35, hasFrostRing: false, pillarCount: 3, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Glacier Relic',
            values: { rarity: 'legendary', accentColor: '', frostProgress: 0.80, hasFrostRing: true, pillarCount: 4, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Midnight Deep-Freeze',
            values: { rarity: 'epic', accentColor: '#00E5FF', frostProgress: 0.65, hasFrostRing: true, pillarCount: 4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tri-Pillar Astral Glass',
            values: { rarity: 'legendary', accentColor: '#7CE8FF', frostProgress: 0.50, hasFrostRing: false, pillarCount: 3, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['chrono_frost_crystal_orb', 'arcane_frost_grimoire', 'gilded_timekeeper_lantern', 'frost_rune_floor_sigil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frostProgress = clamp(options.frostProgress, 0.25, 0.85, 0.62);
    const hasFrostRing = options.hasFrostRing !== undefined ? Boolean(options.hasFrostRing) : true;
    const pillarCount = clampInt(options.pillarCount, 3, 4, 4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, frostProgress, hasFrostRing, pillarCount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { metal: '#A8B8CC', trim: '#2A405C', stone: '#4A5568', ice: '#7CE0FF', glow: '#38D4FF' },
        epic: { metal: '#D4A24C', trim: '#23395B', stone: '#3F4A5C', ice: '#6CE5FF', glow: '#00E5FF' },
        legendary: { metal: '#E6B84C', trim: '#2F2654', stone: '#3A4256', ice: '#A6F2FF', glow: '#5CEEFF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const iceHex = resolveHex(accentColor, pal.ice);

    const L = strictLayout({
        S,
        pillarCount,
        hasFrostRing,
        frostProgress,
        rBaseFoot: 0.148 * S,
        rCap: 0.140 * S,
        baseTopY: 0.068 * S,
        glassBotY: 0.062 * S,
        glassTopY: 0.398 * S,
        midY: 0.230 * S,
        glassHalfH: 0.168 * S,
        topBotY: 0.392 * S,
        topCapY: 0.456 * S,
        rBulb: 0.098 * S,
        rWaist: 0.022 * S,
        rPillar: 0.126 * S,
        rPillarCol: 0.0115 * S,
        rRingInner: 0.180 * S,
        rRingOuter: 0.200 * S,
        rCore: 0.015 * S,
        rMedallion: 0.024 * S
    });

    const matMetal = makeMat('mat_relic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_relic_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matStone = makeMat('mat_relic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matIce = makeMat('mat_relic_ice', 'primary_surface', {
        color: iceHex, roughness: 0.16, metalness: 0.18,
        clearcoat: 0.45, clearcoatRoughness: 0.12
    });
    const matGlass = makeMat('mat_relic_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matSand = makeMat('mat_chrono_sand', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRing = makeMat('mat_frost_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });

    const matCrestDecal = makeCanvasDecal('mat_chrono_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(a) * r * 0.64;
            const y1 = cy + Math.sin(a) * r * 0.64;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            const bx = cx + Math.cos(a) * r * 0.42;
            const by = cy + Math.sin(a) * r * 0.42;
            for (const da of [-0.55, 0.55]) {
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(a + da) * r * 0.18, by + Math.sin(a + da) * r * 0.18);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        const ic = rHex(applied.accentColor, p.ice);
        if (matByName.mat_relic_metal) matByName.mat_relic_metal.color.set(p.metal);
        if (matByName.mat_frost_ring) matByName.mat_frost_ring.color.set(p.metal);
        if (matByName.mat_relic_trim) matByName.mat_relic_trim.color.set(p.trim);
        if (matByName.mat_relic_stone) matByName.mat_relic_stone.color.set(p.stone);
        if (matByName.mat_relic_ice) matByName.mat_relic_ice.color.set(ic);
        if (matByName.mat_chrono_sand) {
            matByName.mat_chrono_sand.color.set(g);
            setDayEmissive(matByName.mat_chrono_sand, g, 0.35);
            setNightEmissive(matByName.mat_chrono_sand, g, 1.45);
        }
        if (matByName.mat_chrono_crest_decal) {
            setDayEmissive(matByName.mat_chrono_crest_decal, g, 0.18);
            setNightEmissive(matByName.mat_chrono_crest_decal, g, 0.85);
        }
    });

    const evalGlassR = (y) => {
        const u = Math.max(0, Math.min(1, Math.abs(y - L.midY) / L.glassHalfH));
        const s = u * u * (3 - 2 * u);
        const swell = Math.sin(u * Math.PI) * 0.34;
        return L.rWaist + (L.rBulb - L.rWaist) * Math.min(1, s * 0.82 + swell);
    };

    // ---- 1. Base Plinth & Pedestal ----
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBaseFoot * 0.94, 0], [L.rBaseFoot, 0.014 * S],
        [L.rBaseFoot * 0.95, 0.030 * S], [L.rCap, 0.044 * S],
        [L.rCap, 0.058 * S], [L.rCap * 0.86, L.baseTopY], [0, L.baseTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('relic_base_plinth', baseGeo, matMetal)));
    baseGeo.dispose();

    const baseSlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.022 * S], [L.rCap * 0.92, 0.022 * S], [L.rCap * 0.92, 0.046 * S], [0, 0.046 * S]
    ], 16));
    animGroup.add(makeMesh('relic_base_slate_band', baseSlateGeo, matStone));
    baseSlateGeo.dispose();

    const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseTopY - 0.006 * S], [L.rBulb * 0.90, L.baseTopY - 0.006 * S],
        [L.rBulb * 0.86, L.baseTopY + 0.012 * S], [0, L.baseTopY + 0.012 * S]
    ], 16));
    animGroup.add(makeMesh('relic_base_glass_seat', baseCollarGeo, matTrim));
    baseCollarGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.036 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i * Math.PI * 2) / L.pillarCount + Math.PI * 0.25;
        const foot = makeMesh(`relic_base_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(Math.cos(ang) * L.rBaseFoot * 0.88, 0.010 * S, Math.sin(ang) * L.rBaseFoot * 0.88);
        foot.rotation.y = -ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // ---- 2. Upper Crown Cap & Finial Spire ----
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topBotY], [L.rCap * 0.86, L.topBotY], [L.rCap, L.topBotY + 0.014 * S],
        [L.rCap, L.topBotY + 0.034 * S], [L.rCap * 0.84, L.topCapY - 0.012 * S],
        [L.rCap * 0.66, L.topCapY], [0, L.topCapY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('relic_crown_cap', crownGeo, matMetal)));
    crownGeo.dispose();

    const crownSlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topBotY + 0.016 * S], [L.rCap * 0.94, L.topBotY + 0.016 * S],
        [L.rCap * 0.94, L.topBotY + 0.032 * S], [0, L.topBotY + 0.032 * S]
    ], 16));
    animGroup.add(makeMesh('relic_crown_slate_band', crownSlateGeo, matStone));
    crownSlateGeo.dispose();

    const crownSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topBotY - 0.012 * S], [L.rBulb * 0.86, L.topBotY - 0.012 * S],
        [L.rBulb * 0.90, L.topBotY + 0.006 * S], [0, L.topBotY + 0.006 * S]
    ], 16));
    animGroup.add(makeMesh('relic_crown_glass_seat', crownSeatGeo, matTrim));
    crownSeatGeo.dispose();

    const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapY - 0.008 * S], [0.044 * S, L.topCapY - 0.008 * S],
        [0.034 * S, L.topCapY + 0.014 * S], [0.022 * S, L.topCapY + 0.024 * S], [0, L.topCapY + 0.024 * S]
    ], 12));
    animGroup.add(makeMesh('relic_finial_pedestal', finialBaseGeo, matMetal));
    finialBaseGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.topCapY + 0.014 * S], [0.024 * S, L.topCapY + 0.038 * S],
        [0.016 * S, L.topCapY + 0.062 * S], [0, L.topCapY + 0.086 * S]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('relic_finial_frost_gem', finialGemGeo, matIce)));
    finialGemGeo.dispose();

    // ---- 3. Twin-Bulb Hourglass Glass & Opaque Frozen Chrono-Sand ----
    const glassPts = [[0, L.glassBotY]];
    const glassSteps = 22;
    for (let i = 0; i <= glassSteps; i++) {
        const y = L.glassBotY + (i / glassSteps) * (L.glassTopY - L.glassBotY);
        glassPts.push([evalGlassR(y), y]);
    }
    glassPts.push([0, L.glassTopY]);
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('relic_hourglass_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const sandBotY = L.glassBotY + 0.016 * S;
    const loMaxY = L.midY - 0.022 * S;
    const loRimY = sandBotY + (loMaxY - sandBotY) * L.frostProgress;
    const loPeakY = Math.min(L.midY - 0.008 * S, loRimY + 0.026 * S);
    const loSandPts = [[0, sandBotY]];
    for (let i = 0; i <= 6; i++) {
        const y = sandBotY + (i / 6) * (loRimY - sandBotY);
        loSandPts.push([evalGlassR(y) * 0.80, y]);
    }
    loSandPts.push([evalGlassR(loRimY) * 0.36, loRimY + (loPeakY - loRimY) * 0.58]);
    loSandPts.push([0, loPeakY]);
    const loSandGeo = makeLatheProfile(loSandPts, 16);
    animGroup.add(markNamedPart(makeMesh('relic_lower_frost_sand', loSandGeo, matSand, false)));
    loSandGeo.dispose();

    const hiBotY = L.midY + 0.016 * S;
    const hiMaxY = L.glassTopY - 0.020 * S;
    const hiTopY = hiBotY + (hiMaxY - hiBotY) * Math.max(0.22, 1.06 - L.frostProgress);
    const hiSandPts = [[0, hiBotY]];
    for (let i = 0; i <= 6; i++) {
        const y = hiBotY + (i / 6) * (hiTopY - hiBotY);
        hiSandPts.push([evalGlassR(y) * 0.78, y]);
    }
    hiSandPts.push([evalGlassR(hiTopY) * 0.42, hiTopY - 0.008 * S]);
    hiSandPts.push([0, hiTopY - 0.014 * S]);
    const hiSandGeo = makeLatheProfile(hiSandPts, 16);
    animGroup.add(markNamedPart(makeMesh('relic_upper_frost_sand', hiSandGeo, matSand, false)));
    hiSandGeo.dispose();

    const streamGeo = makeLatheProfile([
        [0, loPeakY - 0.008 * S], [0.0055 * S, loPeakY - 0.004 * S],
        [0.0042 * S, L.midY], [0.0055 * S, hiBotY + 0.006 * S], [0, hiBotY + 0.008 * S]
    ], 8);
    animGroup.add(makeMesh('relic_frozen_sand_stream', streamGeo, matSand, false));
    streamGeo.dispose();

    const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
    for (const [si, sx, sy, sz, ss] of [
        [1, 0.026, -0.055, 0.020, 1.0],
        [2, -0.028, -0.042, -0.018, 0.85],
        [3, 0.018, 0.058, -0.024, 0.90],
        [4, -0.022, 0.048, 0.022, 0.80]
    ]) {
        const sh = makeMesh(`relic_suspended_shard_${si}`, shardGeo, matIce, false);
        sh.position.set(sx * S, L.midY + sy * S, sz * S);
        sh.scale.set(ss * 0.7, ss * 1.45, ss * 0.7);
        sh.rotation.set(si * 0.4, si * 0.9, si * 0.3);
        sh.userData.allowFloat = true;
        animGroup.add(sh);
    }
    shardGeo.dispose();

    // ---- 4. Waist Energy Core Pivot & Astrolabe Collar ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.midY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.022 * S], [L.rCore, 0], [0, 0.022 * S]
    ], 6)));
    const coreMesh = markNamedPart(makeMesh('relic_waist_energy_core', coreGemGeo, matSand, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGemGeo.dispose();

    const waistRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist + 0.010 * S, L.midY - 0.012 * S], [L.rWaist + 0.024 * S, L.midY - 0.008 * S],
        [L.rWaist + 0.024 * S, L.midY + 0.008 * S], [L.rWaist + 0.010 * S, L.midY + 0.012 * S],
        [L.rWaist + 0.010 * S, L.midY - 0.012 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('relic_waist_collar', waistRingGeo, matMetal)));
    waistRingGeo.dispose();

    // ---- 5. Sculpted Frame Pillars & Waist Struts ----
    const colBotY = L.baseTopY - 0.014 * S;
    const colTopY = L.topBotY + 0.014 * S;
    const colH = colTopY - colBotY;
    const pillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, colBotY], [L.rPillarCol * 1.45, colBotY], [L.rPillarCol * 1.35, colBotY + 0.024 * S],
        [L.rPillarCol * 0.92, colBotY + 0.042 * S], [L.rPillarCol * 0.88, colBotY + colH * 0.44],
        [L.rPillarCol * 1.32, colBotY + colH * 0.50], [L.rPillarCol * 0.88, colBotY + colH * 0.56],
        [L.rPillarCol * 0.92, colTopY - 0.042 * S], [L.rPillarCol * 1.35, colTopY - 0.024 * S],
        [L.rPillarCol * 1.45, colTopY], [0, colTopY]
    ], 12));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, L.rPillar - L.rWaist - 0.012 * S, 0.003 * S, 1, 2.2));

    for (let i = 0; i < L.pillarCount; i++) {
        const ang = (i * Math.PI * 2) / L.pillarCount + Math.PI * 0.25;
        const cx = Math.cos(ang) * L.rPillar;
        const cz = Math.sin(ang) * L.rPillar;

        const pil = makeMesh(`relic_frame_pillar_${i + 1}`, pillarGeo, matMetal);
        pil.position.set(cx, 0, cz);
        animGroup.add(pil);

        const strut = makeMesh(`relic_waist_strut_${i + 1}`, strutGeo, matTrim);
        const midR = (L.rPillar + L.rWaist + 0.014 * S) * 0.5;
        strut.position.set(Math.cos(ang) * midR, L.midY, Math.sin(ang) * midR);
        strut.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
        animGroup.add(strut);

        for (const [tag, ry] of [['bot', 0.048 * S], ['top', L.topBotY + 0.024 * S]]) {
            const riv = makeMesh(`relic_cap_rivet_${tag}_${i + 1}`, rivetGeo, matMetal);
            riv.position.set(Math.cos(ang) * (L.rCap + 0.003 * S), ry, Math.sin(ang) * (L.rCap + 0.003 * S));
            animGroup.add(riv);
        }
    }
    pillarGeo.dispose();
    rivetGeo.dispose();
    strutGeo.dispose();

    // ---- 6. Front & Back Medallion Crests (Unobstructed Decals for Front & Back 3/4) ----
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMedallion * 2.15, L.rMedallion * 2.15, 0.018 * S, 0.005 * S, 2, 2.5));
    for (const [sideTag, zSign, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const boss = makeMesh(`relic_crown_medallion_${sideTag}`, bossGeo, matMetal);
        boss.position.set(0, L.topBotY + 0.024 * S, zSign * (L.rCap + 0.004 * S));
        animGroup.add(boss);
        mountSurfaceDecal(`relic_crest_decal_${sideTag}`, boss, matCrestDecal, [L.rMedallion * 1.80, L.rMedallion * 1.80], {
            face: faceName,
            shape: 'circle',
            surfaceOffset: 0.0045
        });
    }
    bossGeo.dispose();

    // ---- 7. Asymmetric Hanging Frost Seal Charm (Anchored to Front-Right Pillar Capital) ----
    const charmAng = -Math.PI * 0.25;
    const charmR = L.rPillar + 0.020 * S;
    const charmX = Math.cos(charmAng) * charmR;
    const charmZ = Math.sin(charmAng) * charmR;
    const linkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.2));
    const linkMesh = makeMesh('relic_charm_link', linkGeo, matMetal);
    linkMesh.position.set(Math.cos(charmAng) * (L.rPillar + 0.012 * S), L.topBotY - 0.014 * S, Math.sin(charmAng) * (L.rPillar + 0.012 * S));
    linkMesh.rotation.z = -0.35;
    animGroup.add(linkMesh);
    linkGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.026 * S], [0.014 * S, -0.006 * S], [0.010 * S, 0.018 * S], [0, 0.024 * S]
    ], 6)));
    const charmMesh = markNamedPart(makeMesh('relic_frost_charm_pendant', charmGeo, matIce));
    charmMesh.position.set(charmX, L.topBotY - 0.042 * S, charmZ);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    // ---- 8. Optional Orbiting Frost-Rune Astrolabe Ring (ring_1_pivot) ----
    if (L.hasFrostRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.midY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', [0.22, 0, -0.16]);

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -0.009 * S], [L.rRingOuter, -0.006 * S],
            [L.rRingOuter, 0.006 * S], [L.rRingInner, 0.009 * S],
            [L.rRingInner, -0.009 * S]
        ], 24));
        const ringMesh = markNamedPart(makeMesh('relic_orbit_frost_ring', ringGeo, matRing));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S], [0.013 * S, 0], [0, 0.022 * S]
        ], 6)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const nodeGem = makeMesh(`relic_ring_crystal_${i + 1}`, nodeGemGeo, matIce);
            nodeGem.position.set(Math.cos(a) * (L.rRingOuter + 0.004 * S), 0, Math.sin(a) * (L.rRingOuter + 0.004 * S));
            nodeGem.rotation.z = Math.cos(a) * 0.35;
            nodeGem.rotation.x = -Math.sin(a) * 0.35;
            nodeGem.userData.allowFloat = true;
            ringOffset.add(nodeGem);
        }
        nodeGemGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.midY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_hourglass_relic_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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