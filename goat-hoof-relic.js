// Asset: goat_hoof_relic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Cloven goat hoof arcane relic on a brass-bound stone plinth with core crystal, leather talisman wrap, and orbiting rune halo.

export const meta = {
    id: 'goat_hoof_relic',
    name: 'Goat Hoof Relic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic'],
    sceneTags: ['relic', 'goat', 'hoof', 'talisman', 'totem', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        relicHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasLeatherWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Goat Hoof',
            values: { rarity: 'epic', accentColor: '', relicHeight: 1.0, hasOrbitRing: true, hasLeatherWrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Totem',
            values: { rarity: 'rare', accentColor: '', relicHeight: 0.85, hasOrbitRing: false, hasLeatherWrap: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Relic',
            values: { rarity: 'legendary', accentColor: '', relicHeight: 1.20, hasOrbitRing: true, hasLeatherWrap: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Night Talisman',
            values: { rarity: 'epic', accentColor: '#00E5FF', relicHeight: 1.05, hasOrbitRing: true, hasLeatherWrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Bound Hoof',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', relicHeight: 0.95, hasOrbitRing: false, hasLeatherWrap: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ram_horn_chalice', 'bone_rune_pouch', 'cursed_shepherd_bell', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const relicHeight = clamp(options.relicHeight, 0.85, 1.20, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasLeatherWrap = options.hasLeatherWrap !== undefined ? Boolean(options.hasLeatherWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, relicHeight, hasOrbitRing, hasLeatherWrap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { hoof: '#3A3E46', bone: '#E8DFCF', brass: '#98A6B8', leather: '#5A3A22', stone: '#6E7682', glow: '#2F81F7' },
        epic: { hoof: '#342D38', bone: '#EFE5D1', brass: '#D4A24C', leather: '#633824', stone: '#686F7A', glow: '#A371F7' },
        legendary: { hoof: '#2B2428', bone: '#F7ECD8', brass: '#E6B84C', leather: '#7A2A2E', stone: '#5A606B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.068 * S;
    const hoofH = 0.145 * S * relicHeight;
    const shaftH = 0.165 * S * relicHeight;
    const collarH = 0.052 * S;
    const rPlinth = 0.145 * S;
    const rShaft = 0.056 * S;
    const rCollar = 0.068 * S;
    const maxBodyOuterR = 0.150 * S;

    const L = strictLayout({
        S,
        relicHeight,
        hasOrbitRing,
        hasLeatherWrap,
        plinthH,
        hoofH,
        shaftH,
        collarH,
        hoofBaseY: plinthH - 0.008 * S,
        shaftBaseY: plinthH + hoofH * 0.72,
        shaftTopY: plinthH + hoofH * 0.72 + shaftH,
        coreY: plinthH + hoofH * 0.56,
        rPlinth,
        rShaft,
        rCollar,
        toeOffsetX: 0.044 * S,
        toeHalfW: 0.036 * S,
        toeLenZ: 0.115 * S,
        rCore: 0.034 * S,
        rMedallion: 0.034 * S,
        maxBodyOuterR,
        rRingInner: maxBodyOuterR + 0.036 * S,
        rRingTube: 0.009 * S
    });

    const matStone = makeMat('mat_relic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matHoof = makeMat('mat_relic_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBone = makeMat('mat_relic_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matLeather = makeMat('mat_relic_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matCore = makeMat('mat_relic_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_relic_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3B1D26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = w * 0.04;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.34, cy - r * 0.22);
        ctx.quadraticCurveTo(cx - r * 0.44, cy - r * 0.52, cx - r * 0.16, cy - r * 0.46);
        ctx.moveTo(cx + r * 0.34, cy - r * 0.22);
        ctx.quadraticCurveTo(cx + r * 0.44, cy - r * 0.52, cx + r * 0.16, cy - r * 0.46);
        ctx.moveTo(cx - r * 0.26, cy - r * 0.10);
        ctx.lineTo(cx, cy + r * 0.42);
        ctx.lineTo(cx + r * 0.26, cy - r * 0.10);
        ctx.moveTo(cx, cy - r * 0.14);
        ctx.lineTo(cx, cy + r * 0.42);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_relic_hoof) matByName.mat_relic_hoof.color.set(p.hoof);
        if (matByName.mat_relic_bone) matByName.mat_relic_bone.color.set(p.bone);
        if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.brass);
        if (matByName.mat_relic_leather) matByName.mat_relic_leather.color.set(p.leather);
        if (matByName.mat_relic_stone) matByName.mat_relic_stone.color.set(p.stone);
        if (matByName.mat_relic_core) {
            matByName.mat_relic_core.color.set(g);
            setDayEmissive(matByName.mat_relic_core, g, 0.42);
            setNightEmissive(matByName.mat_relic_core, g, 1.45);
        }
        if (matByName.mat_relic_seal_decal) {
            setDayEmissive(matByName.mat_relic_seal_decal, g, 0.10);
            setNightEmissive(matByName.mat_relic_seal_decal, g, 0.55);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.98, L.plinthH * 0.34],
        [L.rPlinth * 0.86, L.plinthH * 0.58],
        [L.rPlinth * 0.80, L.plinthH * 0.92],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('relic_stone_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.04, 0],
        [L.rPlinth * 1.04, L.plinthH * 0.24],
        [L.rPlinth * 0.94, L.plinthH * 0.30],
        [0, L.plinthH * 0.20]
    ], 16));
    animGroup.add(makeMesh('relic_plinth_brass_rim', plinthRimGeo, matBrass));
    plinthRimGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.plinthH * 0.78, 0.036 * S, 0.005 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const br = makeMesh(`relic_plinth_bracket_${i + 1}`, bracketGeo, matBrass);
        br.position.set(Math.cos(ang) * L.rPlinth * 0.92, L.plinthH * 0.42, Math.sin(ang) * L.rPlinth * 0.92);
        br.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(br);
    }
    bracketGeo.dispose();

    const toePath = [
        [0, 0, -L.toeLenZ * 0.42],
        [0, L.hoofH * 0.16, L.toeLenZ * 0.18],
        [0, L.hoofH * 0.44, L.toeLenZ * 0.48],
        [0, L.hoofH * 0.82, L.toeLenZ * 0.12],
        [0, L.hoofH, -L.toeLenZ * 0.26]
    ];
    const toeStations = [
        { t: 0.0, profile: 'd_trim', scaleX: L.toeHalfW * 0.74, scaleY: L.hoofH * 0.30 },
        { t: 0.28, profile: 'd_trim', scaleX: L.toeHalfW * 1.05, scaleY: L.hoofH * 0.42 },
        { t: 0.58, profile: 'd_trim', scaleX: L.toeHalfW * 0.82, scaleY: L.hoofH * 0.34 },
        { t: 0.85, profile: 'circle', scaleX: L.toeHalfW * 0.92, scaleY: L.toeHalfW * 0.86 },
        { t: 1.0, profile: 'circle', scaleX: L.toeHalfW * 0.78, scaleY: L.toeHalfW * 0.72 }
    ];
    const hoofToeGeo = bakeConvexEdgeHighlight(makeLoftSurface(toePath, toeStations, {
        tubularSeg: 14,
        radialSeg: 12,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    }));

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.toeHalfW * 1.78, 0.018 * S, L.toeLenZ * 0.96, 0.006 * S, 1, 2.5));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const toeMesh = markNamedPart(makeMesh(`hoof_toe_${sideTag}`, hoofToeGeo, matHoof));
        toeMesh.position.set(sgn * L.toeOffsetX, L.hoofBaseY + 0.014 * S, 0.012 * S);
        toeMesh.rotation.y = sgn * 0.10;
        animGroup.add(toeMesh);

        const shoeMesh = makeMesh(`hoof_brass_shoe_${sideTag}`, shoeGeo, matBrass);
        shoeMesh.position.set(sgn * L.toeOffsetX, L.plinthH + 0.004 * S, 0.016 * S);
        shoeMesh.rotation.y = sgn * 0.10;
        animGroup.add(shoeMesh);
    }
    hoofToeGeo.dispose();
    shoeGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0.022 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    coreGeo.scale(0.72, 1.38, 0.72);
    corePivot.add(markNamedPart(makeMesh('relic_cleft_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hoofBaseY + L.hoofH * 0.18],
        [L.rCore * 1.12, L.hoofBaseY + L.hoofH * 0.22],
        [L.rCore * 0.92, L.hoofBaseY + L.hoofH * 0.34],
        [0, L.hoofBaseY + L.hoofH * 0.34]
    ], 10));
    const coreBezel = makeMesh('relic_core_socket_cup', coreBezelGeo, matBrass);
    coreBezel.position.set(0, 0, 0.022 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, L.shaftBaseY - 0.014 * S],
        [L.rShaft * 1.24, L.shaftBaseY],
        [L.rShaft * 1.10, L.shaftBaseY + L.shaftH * 0.22],
        [L.rShaft * 0.88, L.shaftBaseY + L.shaftH * 0.56],
        [L.rShaft * 0.96, L.shaftBaseY + L.shaftH * 0.86],
        [L.rShaft * 1.06, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('relic_fetlock_bone', shaftGeo, matBone));
    shaftMesh.position.set(0, 0, -0.014 * S);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const dewclawPts = [
        [0, 0.016 * S, 0.010 * S],
        [0, -0.004 * S, -0.016 * S],
        [0, -0.026 * S, -0.028 * S]
    ];
    const dewclawGeo = makeTaperedTube(dewclawPts, [0.015 * S, 0.012 * S, 0.005 * S], 8, 8);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const dc = makeMesh(`hoof_dewclaw_${sideTag}`, dewclawGeo, matHoof);
        dc.position.set(sgn * 0.032 * S, L.shaftBaseY + L.shaftH * 0.16, -L.rShaft - 0.008 * S);
        dc.rotation.y = sgn * 0.24;
        animGroup.add(dc);
    }
    dewclawGeo.dispose();

    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.012 * S],
        [L.rCollar * 0.94, L.shaftTopY - 0.012 * S],
        [L.rCollar * 1.12, L.shaftTopY + L.collarH * 0.28],
        [L.rCollar * 1.04, L.shaftTopY + L.collarH * 0.72],
        [L.rCollar * 0.86, L.shaftTopY + L.collarH],
        [L.rCollar * 0.42, L.shaftTopY + L.collarH + 0.018 * S],
        [0, L.shaftTopY + L.collarH + 0.022 * S]
    ], 16));
    const crownCollar = markNamedPart(makeMesh('relic_crown_collar', crownCollarGeo, matBrass));
    crownCollar.position.set(0, 0, -0.014 * S);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`relic_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rCollar * 1.08, L.shaftTopY + L.collarH * 0.42, -0.014 * S + Math.sin(a) * L.rCollar * 1.08);
        animGroup.add(stud);
    }
    studGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const hornPts = [
            [sgn * L.rCollar * 0.78, L.shaftTopY + L.collarH * 0.58, -0.014 * S],
            [sgn * (L.rCollar + 0.040 * S), L.shaftTopY + L.collarH * 1.18, -0.032 * S],
            [sgn * (L.rCollar + 0.056 * S), L.shaftTopY + L.collarH * 0.84, -0.068 * S],
            [sgn * (L.rCollar + 0.030 * S), L.shaftTopY + L.collarH * 0.48, -0.054 * S]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.015 * S, 0.013 * S, 0.009 * S, 0.004 * S], 12, 8));
        animGroup.add(makeMesh(`relic_crown_horn_${sideTag}`, hornGeo, matBrass));
        hornGeo.dispose();
    }

    const bailPts = [];
    const rBail = 0.026 * S;
    for (let k = 0; k < 12; k++) {
        const t = (k / 12) * Math.PI * 2;
        bailPts.push([Math.cos(t) * rBail, L.shaftTopY + L.collarH + 0.034 * S + Math.sin(t) * rBail, -0.014 * S]);
    }
    const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.006 * S, 16, 8, { closed: true }));
    animGroup.add(makeMesh('relic_finial_bail', bailGeo, matBrass));
    bailGeo.dispose();

    if (L.hasLeatherWrap) {
        const evalShaftR = (_y, t) => L.rShaft * (1.14 - 0.22 * Math.sin(t * Math.PI)) + 0.003 * S;
        const wrapGeo = wrapRibbonOnSurface(evalShaftR, L.shaftBaseY + 0.018 * S, L.shaftTopY - 0.018 * S, {
            turns: 2.5,
            samples: 44,
            thickness: 0.007 * S,
            width: 0.022 * S,
            embed: 0.002 * S,
            profile: 'strap'
        });
        const wrapMesh = markNamedPart(makeMesh('relic_leather_wrap', wrapGeo, matLeather));
        wrapMesh.position.set(0, 0, -0.014 * S);
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.007 * S],
            [L.rMedallion, -0.007 * S],
            [L.rMedallion * 1.06, 0],
            [L.rMedallion * 0.96, 0.007 * S],
            [0, 0.007 * S]
        ], 14));
        medallionGeo.rotateX(Math.PI * 0.5);
        const medallionMesh = markNamedPart(makeMesh('relic_wax_medallion', medallionGeo, matBrass));
        medallionMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.54, L.rShaft * 1.04);
        animGroup.add(medallionMesh);
        medallionGeo.dispose();

        mountSurfaceDecal('relic_rune_seal_decal', medallionMesh, matSealDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const cordPts = [
            [L.rShaft * 0.96, L.shaftBaseY + L.shaftH * 0.58, -0.010 * S],
            [L.rShaft * 1.34, L.shaftBaseY + L.shaftH * 0.34, 0.008 * S],
            [L.rShaft * 1.44, L.shaftBaseY + L.shaftH * 0.10, 0.014 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 8, 6);
        animGroup.add(makeMesh('relic_charm_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.026 * S],
            [0.009 * S, -0.016 * S],
            [0.014 * S, 0.008 * S],
            [0.008 * S, 0.022 * S],
            [0, 0.024 * S]
        ], 10));
        const charmMesh = makeMesh('relic_bone_charm', charmGeo, matBone);
        charmMesh.position.set(L.rShaft * 1.44, L.shaftBaseY + L.shaftH * 0.02, 0.014 * S);
        charmMesh.rotation.z = 0.16;
        animGroup.add(charmMesh);
        charmGeo.dispose();
    }

    if (L.hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY + 0.045 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.24, 0, 0.14] });

        const ringPts = [];
        for (let k = 0; k < 24; k++) {
            const t = (k / 24) * Math.PI * 2;
            ringPts.push([Math.cos(t) * L.rRingInner, 0, Math.sin(t) * L.rRingInner]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, 24, 8, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] }));
        ring1Offset.add(markNamedPart(makeMesh('relic_orbit_halo', haloGeo, matBrass)));
        haloGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`relic_halo_rune_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner);
            pip.rotation.y = -a;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_goat_hoof_relic', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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