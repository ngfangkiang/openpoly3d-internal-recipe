// Asset: arena_mana_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Grounded arena mana orb pickup with faceted spinning core, curved claw cradle, and gyroscopic rune rings.

export const meta = {
    id: 'arena_mana_orb',
    name: 'Arena Mana Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'mana_restore_orb'],
    sceneTags: ['mana', 'orb', 'arena', 'powerup', 'pickup', 'relic', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'arcane', options: ['azure', 'arcane', 'mythic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.135, min: 0.105, max: 0.165, step: 0.01 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasPedestalCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Arena Orb',
            values: { tier: 'arcane', accentColor: '', orbRadius: 0.135, hasOrbitRings: true, hasPedestalCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mana Spark',
            values: { tier: 'azure', accentColor: '', orbRadius: 0.105, hasOrbitRings: false, hasPedestalCradle: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Mythic Sovereign Orb',
            values: { tier: 'mythic', accentColor: '', orbRadius: 0.165, hasOrbitRings: true, hasPedestalCradle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Overcharged Night Orb',
            values: { tier: 'arcane', accentColor: '#00E5FF', orbRadius: 0.145, hasOrbitRings: true, hasPedestalCradle: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cradled Crimson Relic',
            values: { tier: 'mythic', accentColor: '#FF3B6B', orbRadius: 0.135, hasOrbitRings: false, hasPedestalCradle: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_health_orb', 'arena_speed_sigil', 'arena_shield_prism', 'arcane_pedestal_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['azure', 'arcane', 'mythic'], 'arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.105, 0.165, 0.135);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasPedestalCradle = options.hasPedestalCradle !== undefined ? Boolean(options.hasPedestalCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, orbRadius, hasOrbitRings, hasPedestalCradle, nightMode, scale: S });

    const rarityMap = { azure: 'rare', arcane: 'epic', mythic: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[tier] || 'epic'
    });

    const PALETTES = {
        azure: { core: '#00D4FF', rune: '#5CE6FF', stone: '#687382', trim: '#3D4552', metal: '#B8C4D0', glass: '#C8F0FF' },
        arcane: { core: '#2F81F7', rune: '#00E5FF', stone: '#5F6778', trim: '#373D4B', metal: '#D4A24C', glass: '#D0ECFF' },
        mythic: { core: '#A348F5', rune: '#FF4F9A', stone: '#545866', trim: '#323542', metal: '#E6B84C', glass: '#E5D8FF' }
    };
    const pal = PALETTES[tier] || PALETTES.arcane;
    const coreHex = resolveHex(accentColor, pal.core);
    const runeHex = resolveHex(accentColor, pal.rune);

    const rOrbVal = orbRadius * S;
    const baseHVal = (hasPedestalCradle ? 0.088 : 0.056) * S;
    const orbCenterYVal = baseHVal + rOrbVal + (hasPedestalCradle ? 0.056 : 0.036) * S;

    const L = strictLayout({
        S,
        rOrb: rOrbVal,
        rCore: rOrbVal * 0.44,
        rBase: (hasPedestalCradle ? 0.145 : 0.108) * S,
        baseH: baseHVal,
        rStem: 0.036 * S,
        orbCenterY: orbCenterYVal,
        rRing1: rOrbVal + 0.048 * S,
        rRing2: rOrbVal + 0.068 * S,
        hasOrbitRings,
        hasPedestalCradle
    });

    const matStone = makeMat('mat_orb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_orb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.08, microKind: 'stone'
    });
    const matMetal = makeMat('mat_orb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    const matRune = makeMat('mat_orb_rune_glow', 'emissive_core', {
        color: runeHex, roughness: 0.18, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    const matCrest = makeCanvasDecal('mat_orb_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#242A36';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.46, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.46, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, transparent: true, alphaTest: 0.25,
        roughness: 0.32, metalness: 0.20,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.arcane;
        const cHex = rHex(applied.accentColor, p.core);
        const rColor = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orb_stone) matByName.mat_orb_stone.color.set(p.stone);
        if (matByName.mat_orb_trim) matByName.mat_orb_trim.color.set(p.trim);
        if (matByName.mat_orb_metal) matByName.mat_orb_metal.color.set(p.metal);
        if (matByName.mat_orb_glass) matByName.mat_orb_glass.color.set(p.glass);
        if (matByName.mat_orb_core) {
            matByName.mat_orb_core.color.set(cHex);
            setDayEmissive(matByName.mat_orb_core, cHex, 0.45);
            setNightEmissive(matByName.mat_orb_core, cHex, 1.55);
        }
        if (matByName.mat_orb_rune_glow) {
            matByName.mat_orb_rune_glow.color.set(rColor);
            setDayEmissive(matByName.mat_orb_rune_glow, rColor, 0.30);
            setNightEmissive(matByName.mat_orb_rune_glow, rColor, 1.35);
        }
        if (matByName.mat_orb_crest_decal) {
            setDayEmissive(matByName.mat_orb_crest_decal, rColor, 0.20);
            setNightEmissive(matByName.mat_orb_crest_decal, rColor, 0.95);
        }
    });

    const evalOrbR = (y) => {
        const dy = y - L.orbCenterY;
        const sq = L.rOrb * L.rOrb - dy * dy;
        return sq > 0 ? Math.sqrt(sq) : 0;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.24], [L.rBase * 0.88, L.baseH * 0.48],
        [L.rBase * 0.78, L.baseH * 0.84], [L.rBase * 0.66, L.baseH], [0, L.baseH]
    ], L.hasPedestalCradle ? 8 : 6));
    animGroup.add(markNamedPart(makeMesh('orb_base_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const baseTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.76, L.baseH * 0.72], [L.rBase * 0.86, L.baseH * 0.76],
        [L.rBase * 0.84, L.baseH * 0.94], [L.rBase * 0.68, L.baseH + 0.006 * S],
        [L.rStem * 0.95, L.baseH + 0.006 * S], [L.rStem * 0.95, L.baseH * 0.72]
    ], L.hasPedestalCradle ? 16 : 12));
    animGroup.add(markNamedPart(makeMesh('orb_base_trim_ring', baseTrimGeo, matMetal)));
    baseTrimGeo.dispose();

    const orbBotY = L.orbCenterY - L.rOrb;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.65], [L.rStem * 1.18, L.baseH * 0.65],
        [L.rStem * 0.82, L.baseH + (orbBotY - L.baseH) * 0.45],
        [L.rStem * 1.12, orbBotY + 0.016 * S], [0, orbBotY + 0.016 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('orb_center_stem', stemGeo, matTrim)));
    stemGeo.dispose();

    const conduitY = L.baseH + (orbBotY - L.baseH) * 0.48;
    const conduitGeo = makeLatheProfile([
        [L.rStem * 0.84, conduitY - 0.007 * S], [L.rStem * 1.06, conduitY - 0.005 * S],
        [L.rStem * 1.06, conduitY + 0.005 * S], [L.rStem * 0.84, conduitY + 0.007 * S]
    ], 14);
    animGroup.add(makeMesh('orb_conduit_ring', conduitGeo, matRune, false));
    conduitGeo.dispose();

    const cupTopY = orbBotY + L.rOrb * 0.24;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, orbBotY - 0.014 * S], [L.rStem * 1.24, orbBotY - 0.014 * S],
        [evalOrbR(cupTopY) + 0.010 * S, cupTopY], [evalOrbR(cupTopY) + 0.003 * S, cupTopY + 0.006 * S],
        [L.rStem * 0.70, orbBotY + 0.006 * S], [0, orbBotY + 0.006 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_bottom_cup', cupGeo, matMetal)));
    cupGeo.dispose();

    const glassPts = [];
    const latSteps = 16;
    for (let i = 0; i <= latSteps; i++) {
        const theta = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
        const r = Math.max(0, Math.cos(theta) * L.rOrb);
        const y = L.orbCenterY + Math.sin(theta) * L.rOrb;
        glassPts.push([i === 0 || i === latSteps ? 0 : r, y]);
    }
    const glassGeo = makeLatheProfile(glassPts, 24);
    animGroup.add(markNamedPart(makeMesh('orb_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const coreRaw = new THREE.OctahedronGeometry(L.rCore, 1);
    coreRaw.scale(0.92, 1.18, 0.92);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw));
    corePivot.add(markNamedPart(makeMesh('orb_mana_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const shardRaw = new THREE.OctahedronGeometry(L.rCore * 0.24, 0);
    shardRaw.scale(0.75, 1.45, 0.75);
    const shardGeo = makeFaceted(shardRaw);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rOrbit = L.rOrb * 0.68;
        const yOff = (i % 2 === 0 ? 0.018 : -0.018) * S;
        const sx = Math.cos(ang) * rOrbit;
        const sz = Math.sin(ang) * rOrbit;
        const filGeo = makeTaperedTube([
            [Math.cos(ang) * L.rCore * 0.45, 0, Math.sin(ang) * L.rCore * 0.45],
            [sx * 0.62, yOff * 0.5, sz * 0.62],
            [sx, yOff, sz]
        ], [0.0045 * S, 0.003 * S], 6, 6);
        corePivot.add(makeMesh(`orb_core_filament_${i + 1}`, filGeo, matRune, false));
        filGeo.dispose();

        const shard = makeMesh(`orb_core_shard_${i + 1}`, shardGeo, matCore, false);
        shard.position.set(sx, yOff, sz);
        shard.rotation.set(0.28, -ang, 0.22);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    const orbTopY = L.orbCenterY + L.rOrb;
    const crownBotY = orbTopY - L.rOrb * 0.14;
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, crownBotY + 0.004 * S], [evalOrbR(crownBotY) + 0.008 * S, crownBotY],
        [evalOrbR(crownBotY) * 0.78 + 0.010 * S, orbTopY + 0.014 * S],
        [0.024 * S, orbTopY + 0.026 * S], [0, orbTopY + 0.026 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('orb_top_crown', crownGeo, matMetal)));
    crownGeo.dispose();

    const crownGemRaw = new THREE.OctahedronGeometry(0.024 * S, 0);
    crownGemRaw.scale(0.85, 1.35, 0.85);
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(crownGemRaw));
    const crownGem = makeMesh('orb_crown_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, orbTopY + 0.036 * S, 0);
    animGroup.add(markNamedPart(crownGem));
    crownGemGeo.dispose();

    const plaqueW = 0.056 * S, plaqueH = 0.056 * S, plaqueD = 0.016 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006 * S, 2, 2.4));
    const plaqueY = L.baseH * 0.50;
    const plaqueZ = L.rBase * 0.84;

    const frontPlaque = makeMesh('orb_front_medallion', plaqueGeo, matMetal);
    frontPlaque.position.set(0, plaqueY, plaqueZ);
    animGroup.add(markNamedPart(frontPlaque));
    mountSurfaceDecal('orb_front_crest_decal', frontPlaque, matCrest, [plaqueW * 0.86, plaqueH * 0.86], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backPlaque = makeMesh('orb_back_medallion', plaqueGeo, matTrim);
    backPlaque.position.set(0, plaqueY, -plaqueZ);
    animGroup.add(backPlaque);
    plaqueGeo.dispose();

    if (L.hasPedestalCradle) {
        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.72, 0.064 * S, 0.008 * S, 2, 2.3, 0.78));
        const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);

            const foot = makeMesh(`orb_buttress_foot_${i + 1}`, footGeo, matTrim);
            foot.position.set(c * (L.rBase * 0.88), L.baseH * 0.36, s * (L.rBase * 0.88));
            foot.rotation.y = Math.atan2(c, s);
            animGroup.add(foot);

            const rivet = makeMesh(`orb_base_rivet_${i + 1}`, rivetGeo, matMetal);
            rivet.position.set(c * (L.rBase * 1.02), L.baseH * 0.44, s * (L.rBase * 1.02));
            animGroup.add(rivet);

            const clawPts = [];
            const yStart = L.baseH * 0.80;
            const yEnd = L.orbCenterY + L.rOrb * 0.36;
            for (let k = 0; k <= 7; k++) {
                const t = k / 7;
                const y = yStart + t * (yEnd - yStart);
                const rSurface = y >= orbBotY ? evalOrbR(y) : L.rBase * (0.76 - 0.14 * ((y - yStart) / Math.max(0.001, orbBotY - yStart)));
                const rClear = Math.max(rSurface + 0.008 * S, L.rStem * 1.25);
                clawPts.push([c * rClear, y, s * rClear]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.0085 * S, 0.0055 * S], 12, 6, { profile: 'strap', aspect: 1.4 });
            animGroup.add(markNamedPart(makeMesh(`orb_cradle_claw_${i + 1}`, clawGeo, matMetal)));
            clawGeo.dispose();
        }
        footGeo.dispose();
        rivetGeo.dispose();
    } else {
        const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.3, 0.72));
        const petalY = orbBotY + L.rOrb * 0.28;
        const rPetal = evalOrbR(petalY) + 0.008 * S;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const c = Math.cos(ang), s = Math.sin(ang);
            const petal = makeMesh(`orb_lotus_clasp_${i + 1}`, petalGeo, matMetal);
            petal.position.set(c * rPetal, petalY, s * rPetal);
            petal.rotation.set(0, Math.atan2(c, s), 0);
            petal.rotateX(-0.34);
            animGroup.add(petal);
        }
        petalGeo.dispose();
    }

    if (L.hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.22] });

        const ring1Pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = makeTaperedTube(ring1Pts, 0.0075 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.5 });
        const ring1Mesh = makeMesh('orb_gyro_ring_inner', ring1Geo, matMetal);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(markNamedPart(ring1Mesh));
        ring1Geo.dispose();

        const nodeRaw = new THREE.OctahedronGeometry(0.014 * S, 0);
        const nodeGeo = makeFaceted(nodeRaw);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`orb_ring1_node_${i + 1}`, nodeGeo, matRune, false);
            pip.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0.60, -0.28] });

        const ring2Pts = [];
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = makeTaperedTube(ring2Pts, 0.006 * S, 28, 6, { closed: true, profile: 'd_trim', aspect: 1.3 });
        const ring2Mesh = makeMesh('orb_gyro_ring_outer', ring2Geo, matMetal);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(markNamedPart(ring2Mesh));
        ring2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const node = makeMesh(`orb_ring2_node_${i + 1}`, nodeGeo, matCore, false);
            node.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            node.scale.setScalar(1.15);
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mana_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}