// Asset: bottled_fairy_jar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'bottled_fairy_jar',
    name: 'Bottled Fairy Jar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'ambient_light'],
    sceneTags: ['fairy', 'jar', 'bottle', 'potion', 'loot', 'pickup', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        fairyElement: { type: 'select', group: 'style', default: 'sylph_pink', options: ['sylph_pink', 'wisp_cyan', 'sun_amber', 'forest_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jarHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.44, step: 0.02 },
        hasBrassCradle: { type: 'boolean', group: 'structure', default: true },
        hasOrbitingDust: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sylph Fairy Jar',
            values: { fairyElement: 'sylph_pink', accentColor: '', jarHeight: 0.34, hasBrassCradle: true, hasOrbitingDust: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Sprite Vial',
            values: { fairyElement: 'forest_emerald', accentColor: '', jarHeight: 0.28, hasBrassCradle: false, hasOrbitingDust: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sanctuary Jar',
            values: { fairyElement: 'sun_amber', accentColor: '', jarHeight: 0.42, hasBrassCradle: true, hasOrbitingDust: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Moon Wisp',
            values: { fairyElement: 'wisp_cyan', accentColor: '#00E5FF', jarHeight: 0.36, hasBrassCradle: true, hasOrbitingDust: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Apothecary Jar',
            values: { fairyElement: 'sylph_pink', accentColor: '#FF5CE1', jarHeight: 0.38, hasBrassCradle: false, hasOrbitingDust: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'fairy_wing_lantern', 'healing_herb_pouch', 'enchanted_butterfly_net'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fairyElement = pick(options.fairyElement, ['sylph_pink', 'wisp_cyan', 'sun_amber', 'forest_emerald'], 'sylph_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jarHeight = clamp(options.jarHeight, 0.28, 0.44, 0.34);
    const hasBrassCradle = options.hasBrassCradle !== undefined ? Boolean(options.hasBrassCradle) : true;
    const hasOrbitingDust = options.hasOrbitingDust !== undefined ? Boolean(options.hasOrbitingDust) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ fairyElement, accentColor, jarHeight, hasBrassCradle, hasOrbitingDust, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        sylph_pink: { glow: '#FF6EC7', wing: '#FFE4F5', brass: '#D4A24C', cap: '#E85D75', wax: '#C93B4B' },
        wisp_cyan: { glow: '#00E5FF', wing: '#DCF9FF', brass: '#B8C4D0', cap: '#3B9EE8', wax: '#2F6FD6' },
        sun_amber: { glow: '#FFB732', wing: '#FFF3C4', brass: '#E0AE4E', cap: '#E8833A', wax: '#B84A24' },
        forest_emerald: { glow: '#4CE88A', wing: '#DCFFE8', brass: '#C99B4E', cap: '#D95B5B', wax: '#3B8C5A' }
    };
    const pal = PALETTES[fairyElement] || PALETTES.sylph_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBelly: 0.138 * S,
        rBase: 0.102 * S,
        bodyH: jarHeight * S,
        neckH: 0.072 * S,
        rNeck: 0.068 * S,
        rLip: 0.082 * S,
        mossY: 0.022 * S,
        fairyY: jarHeight * 0.56 * S,
        rFairyCore: 0.036 * S,
        rOrbit: 0.138 * S + 0.036 * S,
        rSeal: 0.019 * S,
        hasBrassCradle,
        hasOrbitingDust
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (u <= 0.12) {
            const t = u / 0.12;
            return L.rBase + (L.rBelly * 0.90 - L.rBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (u <= 0.72) {
            const t = (u - 0.12) / 0.60;
            return L.rBelly * (0.90 + 0.10 * Math.sin(t * Math.PI));
        }
        const t = (u - 0.72) / 0.28;
        return L.rNeck + (L.rBelly * 0.90 - L.rNeck) * Math.cos(t * Math.PI * 0.5);
    };

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#DCF4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matFairyCore = makeMat('mat_fairy_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matFairyWings = makeMat('mat_fairy_wings', 'emissive_core', {
        color: pal.wing, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });
    const matCork = makeMat('mat_jar_cork', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matTwine = makeMat('mat_jar_twine', 'cloth_accent', {
        color: '#C9A875', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_jar_moss', 'organic_skin', {
        color: '#4E9A46', roughness: 0.88, metalness: 0.0, microKind: 'bark', aoMode: 'warm'
    });
    const matStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: '#FFF4DF', roughness: 0.64, metalness: 0.0, aoMode: 'warm'
    });
    const matCap = makeMat('mat_mushroom_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.40, metalness: 0.04, aoMode: 'warm'
    });
    const matParchment = makeMat('mat_jar_parchment', 'cloth_accent', {
        color: '#F5E7C8', roughness: 0.82, metalness: 0.0, aoMode: 'warm'
    });
    const matWax = makeMat('mat_jar_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });

    const matTagDecal = makeCanvasDecal('mat_jar_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#7A542E';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#B87C2A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.quadraticCurveTo(w * 0.54, h * 0.44, w * 0.74, h * 0.46);
        ctx.quadraticCurveTo(w * 0.54, h * 0.48, w * 0.5, h * 0.70);
        ctx.quadraticCurveTo(w * 0.46, h * 0.48, w * 0.26, h * 0.46);
        ctx.quadraticCurveTo(w * 0.46, h * 0.44, w * 0.5, h * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#5C3D21';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('FAE', w * 0.5, h * 0.84, w - 56);
    }, { size: 256, roughness: 0.72, metalness: 0.05 });

    const matSealDecal = makeCanvasDecal('mat_jar_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F6D78B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE4A3';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.58, h * 0.42);
        ctx.lineTo(w * 0.82, h * 0.5);
        ctx.lineTo(w * 0.58, h * 0.58);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.lineTo(w * 0.42, h * 0.58);
        ctx.lineTo(w * 0.18, h * 0.5);
        ctx.lineTo(w * 0.42, h * 0.42);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.fairyElement] || PALETTES.sylph_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.cap);
        if (matByName.mat_jar_wax) matByName.mat_jar_wax.color.set(p.wax);
        if (matByName.mat_fairy_core) {
            matByName.mat_fairy_core.color.set(g);
            setDayEmissive(matByName.mat_fairy_core, g, 0.45);
            setNightEmissive(matByName.mat_fairy_core, g, 1.50);
        }
        if (matByName.mat_fairy_wings) {
            matByName.mat_fairy_wings.color.set(p.wing);
            setDayEmissive(matByName.mat_fairy_wings, g, 0.22);
            setNightEmissive(matByName.mat_fairy_wings, g, 0.90);
        }
    });

    // Primary: Glass Jar Shell
    const jarPts = [[0, 0], [L.rBase * 0.82, 0]];
    for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * L.bodyH;
        jarPts.push([evalOuterR(y), y]);
    }
    jarPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.72],
        [L.rLip, L.bodyH + L.neckH * 0.86],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(jarPts, 20);
    animGroup.add(markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Primary: Cork Stopper + Top Brass Hardware
    const corkY0 = L.bodyH + L.neckH * 0.36;
    const corkY1 = L.bodyH + L.neckH + 0.052 * S;
    const corkGeo = makeLatheProfile([
        [0, corkY0], [L.rNeck * 0.78, corkY0],
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 1.04, corkY1 - 0.008 * S],
        [L.rNeck * 0.96, corkY1],
        [0, corkY1 + 0.005 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('jar_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkY1 + 0.002 * S], [L.rNeck * 0.66, corkY1 + 0.002 * S],
        [L.rNeck * 0.54, corkY1 + 0.018 * S], [0, corkY1 + 0.022 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('jar_cork_brass_cap', corkCapGeo, matBrass)));
    corkCapGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        bailPts.push([Math.cos(a) * 0.022 * S, corkY1 + 0.036 * S + Math.sin(a) * 0.020 * S, 0]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 12, 6, { closed: true });
    animGroup.add(makeMesh('jar_cork_bail_ring', bailGeo, matBrass));
    bailGeo.dispose();

    // Interior Diorama Base: Moss Cushion & Two Mini Toadstools
    const mossGeo = makeSmoothBlob(L.rBase * 0.82, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 3.1, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 17 });
    const mossMesh = markNamedPart(makeMesh('jar_moss_bed', mossGeo, matMoss));
    mossMesh.position.set(0, L.mossY + 0.014 * S, 0);
    animGroup.add(mossMesh);
    mossGeo.dispose();

    const mushConfigs = [
        { name: '1', x: -0.036 * S, z: 0.024 * S, h: 0.044 * S, rCap: 0.024 * S, rz: 0.11, rx: 0.06 },
        { name: '2', x: 0.032 * S, z: -0.026 * S, h: 0.032 * S, rCap: 0.018 * S, rz: -0.14, rx: -0.05 }
    ];
    for (const mc of mushConfigs) {
        const stemGeo = makeLatheProfile([
            [0, 0], [mc.rCap * 0.34, 0], [mc.rCap * 0.24, mc.h * 0.6], [mc.rCap * 0.28, mc.h], [0, mc.h]
        ], 10);
        const stem = makeMesh(`jar_mushroom_stem_${mc.name}`, stemGeo, matStem);
        stem.position.set(mc.x, L.mossY + 0.012 * S, mc.z);
        stem.rotation.set(mc.rx, 0, mc.rz);
        animGroup.add(stem);
        stemGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, mc.h * 0.84], [mc.rCap * 0.82, mc.h * 0.84], [mc.rCap, mc.h * 0.94],
            [mc.rCap * 0.65, mc.h * 1.24], [0, mc.h * 1.34]
        ], 12);
        const cap = makeMesh(`jar_mushroom_cap_${mc.name}`, capGeo, matCap);
        cap.position.set(mc.x, L.mossY + 0.012 * S, mc.z);
        cap.rotation.set(mc.rx, 0, mc.rz);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // Core Pivot: Luminous Bottled Fairy
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.fairyY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.1 }
    });

    const coreGeo = makeSmoothBlob(L.rFairyCore, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.0, scaleY: 1.06, scaleZ: 1.0, seed: 42 });
    const coreMesh = markNamedPart(makeMesh('fairy_core_body', coreGeo, matFairyCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const upperWingPts = [
        [0.0, 0.0], [0.022 * S, 0.026 * S], [0.056 * S, 0.046 * S],
        [0.072 * S, 0.032 * S], [0.064 * S, 0.008 * S], [0.032 * S, -0.006 * S]
    ];
    const lowerWingPts = [
        [0.0, -0.004 * S], [0.026 * S, -0.008 * S], [0.048 * S, -0.028 * S],
        [0.038 * S, -0.046 * S], [0.014 * S, -0.036 * S]
    ];
    const upperWingGeo = makeBeveledExtrude(upperWingPts, 0.005 * S, 0.0018 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
    const lowerWingGeo = makeBeveledExtrude(lowerWingPts, 0.0045 * S, 0.0016 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const uWing = markNamedPart(makeMesh(`fairy_wing_upper_${side}`, upperWingGeo, matFairyWings, false));
        uWing.position.set(sgn * L.rFairyCore * 0.42, 0.006 * S, -0.010 * S);
        uWing.rotation.set(0.14, sgn === 1 ? -0.48 : Math.PI + 0.48, 0);
        uWing.userData.allowFloat = true;
        corePivot.add(uWing);

        const lWing = makeMesh(`fairy_wing_lower_${side}`, lowerWingGeo, matFairyWings, false);
        lWing.position.set(sgn * L.rFairyCore * 0.36, -0.006 * S, -0.012 * S);
        lWing.rotation.set(-0.10, sgn === 1 ? -0.58 : Math.PI + 0.58, 0);
        lWing.userData.allowFloat = true;
        corePivot.add(lWing);
    }
    upperWingGeo.dispose();
    lowerWingGeo.dispose();

    // Secondary: Neck Lip Rim + Wrapped Hemp Twine + Rear Tails
    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + L.neckH - 0.016 * S],
        [L.rLip * 1.05, L.bodyH + L.neckH - 0.012 * S],
        [L.rLip * 1.05, L.bodyH + L.neckH + 0.004 * S],
        [L.rNeck * 0.96, L.bodyH + L.neckH + 0.004 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_lip_brass_ring', lipRingGeo, matBrass)));
    lipRingGeo.dispose();

    for (let t = 0; t < 3; t++) {
        const ty = L.bodyH + (0.016 + t * 0.013) * S;
        const rCoil = L.rNeck + 0.0055 * S;
        const coilPts = [];
        for (let k = 0; k <= 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            coilPts.push([Math.cos(a) * rCoil, ty + Math.sin(a * 2 + t) * 0.0018 * S, Math.sin(a) * rCoil]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.0055 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh(`jar_neck_twine_${t + 1}`, coilGeo, matTwine));
        coilGeo.dispose();
    }

    // Back-3/4 Polish: Rear Neck Twine Knot & Dual Trailing Cords
    const rearKnotGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const rearKnot = makeMesh('jar_rear_twine_knot', rearKnotGeo, matTwine);
    rearKnot.position.set(0, L.bodyH + 0.028 * S, -(L.rNeck + 0.009 * S));
    animGroup.add(rearKnot);
    rearKnotGeo.dispose();

    for (const [ti, xSpread, dropFrac] of [[1, -0.026, 0.72], [2, 0.022, 0.64]]) {
        const tailPts = [];
        const yTop = L.bodyH + 0.024 * S;
        const yBot = L.bodyH * dropFrac;
        for (let k = 0; k <= 5; k++) {
            const f = k / 5;
            const y = yTop + (yBot - yTop) * f;
            const r = evalOuterR(Math.min(y, L.bodyH)) + 0.009 * S;
            const x = xSpread * S * Math.sin(f * Math.PI * 0.65);
            const z = -Math.sqrt(Math.max(0.0001, r * r - x * x));
            tailPts.push([x, y, z]);
        }
        const tailGeo = makeTaperedTube(tailPts, [0.0045 * S, 0.0038 * S, 0.0032 * S], 8, 6);
        animGroup.add(makeMesh(`jar_rear_twine_tail_${ti}`, tailGeo, matTwine));
        tailGeo.dispose();
    }

    // Structure Knob 1: Brass Cradle Cage, Neck Rivets & Hanging Parchment Star Tag
    if (hasBrassCradle) {
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase * 1.08, 0], [L.rBase * 1.12, 0.024 * S],
            [L.rBase * 0.98, 0.026 * S], [L.rBase * 0.88, 0.010 * S], [0, 0.010 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('jar_base_cradle_ring', baseRingGeo, matBrass)));
        baseRingGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 0.98, L.bodyH - 0.002 * S], [L.rNeck * 1.18, L.bodyH + 0.002 * S],
            [L.rNeck * 1.18, L.bodyH + 0.016 * S], [L.rNeck * 0.98, L.bodyH + 0.018 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('jar_neck_brass_collar', collarGeo, matBrass)));
        collarGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`jar_collar_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.cos(a) * L.rNeck * 1.17, L.bodyH + 0.009 * S, Math.sin(a) * L.rNeck * 1.17);
            animGroup.add(stud);
        }
        studGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH - 0.008 * S);
                const r = evalOuterR(Math.min(y, L.bodyH)) + 0.008 * S;
                ribPts.push([ca * r, y, sa * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`jar_cradle_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        // Hanging Tag staggered at 0 deg (+Z), clearing full vertical glass span
        const tagH = 0.072 * S;
        const tagW = 0.054 * S;
        const tagD = 0.008 * S;
        const tagCenterY = L.bodyH * 0.58;
        let maxGlassRInTagSpan = L.rNeck;
        for (let k = 0; k <= 6; k++) {
            const ySample = (tagCenterY - tagH * 0.5) + (k / 6) * tagH;
            maxGlassRInTagSpan = Math.max(maxGlassRInTagSpan, evalOuterR(ySample));
        }
        const tagZ = maxGlassRInTagSpan + 0.012 * S;

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('jar_hanging_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('jar_tag_emblem_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045
        });

        animGroup.add(makeStrutBetween(
            'jar_tag_cord',
            [0, L.bodyH + 0.028 * S, L.rNeck + 0.008 * S],
            [0, tagCenterY + tagH * 0.48, tagZ],
            0.0032 * S, matTwine, { embed: 0.004 * S }
        ));

        // Wax Seal at Front Neck Twine Knot
        const sealGeo = makeLatheProfile([
            [0, -0.005 * S], [L.rSeal, -0.005 * S], [L.rSeal * 1.04, 0],
            [L.rSeal * 0.94, 0.005 * S], [0, 0.005 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = markNamedPart(makeMesh('jar_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0, L.bodyH + 0.030 * S, L.rNeck + 0.013 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('jar_wax_seal_decal', sealMesh, matSealDecal, [L.rSeal * 1.72, L.rSeal * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // Structure Knob 2: Orbiting Fairy Dust Ring + Inner Firefly Motes
    if (hasOrbitingDust) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.fairyY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
        });

        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + 0.35;
            const yOff = ((i % 2 === 0 ? 1 : -1) * 0.042 + (rand() - 0.5) * 0.012) * S;
            const mote = makeMesh(`fairy_orbit_mote_${i + 1}`, moteGeo, matFairyCore, false);
            mote.position.set(Math.cos(ang) * L.rOrbit, yOff, Math.sin(ang) * L.rOrbit);
            mote.scale.setScalar(0.85 + (i % 3) * 0.16);
            mote.userData.allowFloat = true;
            ring1Pivot.add(mote);
        }

        const innerMotes = [
            [1, 0.056, 0.048, 0.032, 0.62],
            [2, -0.052, -0.038, 0.038, 0.54],
            [3, 0.018, -0.052, -0.048, 0.58]
        ];
        for (const [mi, mx, my, mz, ms] of innerMotes) {
            const im = makeMesh(`fairy_inner_mote_${mi}`, moteGeo, matFairyWings, false);
            im.position.set(mx * S, my * S, mz * S);
            im.scale.setScalar(ms);
            im.userData.allowFloat = true;
            corePivot.add(im);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.fairyY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_fairy_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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