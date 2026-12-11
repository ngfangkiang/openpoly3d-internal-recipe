// Asset: elixir_flask | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center
export const meta = {
    id: 'elixir_flask',
    name: 'Elixir Flask',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['elixir', 'flask', 'potion', 'alchemy', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.42, max: 0.88, step: 0.06 },
        hasBrassCage: { type: 'boolean', group: 'structure', default: true },
        hasHangingTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Elixir',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.72, hasBrassCage: true, hasHangingTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mana Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.42, hasBrassCage: false, hasHangingTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Philosopher Flask',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasBrassCage: true, hasHangingTag: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Night Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasBrassCage: true, hasHangingTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Crimson Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.66, hasBrassCage: false, hasHangingTag: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alchemist_mortar_pestle', 'mana_crystal_shard', 'scroll_of_haste', 'travelers_potion_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, sat, smooth01, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.72);
    const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
    const hasHangingTag = options.hasHangingTag !== undefined ? Boolean(options.hasHangingTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBrassCage, hasHangingTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#2F81F7', core: '#7DD3FC', cage: '#9BA6B5', cork: '#9C6B3F', leather: '#5A3A22', wax: '#2F6FD6', parchment: '#F3E5C8' },
        epic: { liquid: '#A371F7', core: '#E0C3FC', cage: '#D4A24C', cork: '#8E5E36', leather: '#523420', wax: '#C93B4B', parchment: '#F5E8CE' },
        legendary: { liquid: '#FF3B6B', core: '#FFD166', cage: '#E6B84C', cork: '#7A4A28', leather: '#472B19', wax: '#D97706', parchment: '#F7EBD2' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const bodyH = 0.285 * S;
    const neckH = 0.105 * S;
    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (bodyH - 0.036 * S) * fillRatio;

    const L = strictLayout({
        S,
        rBase: 0.094 * S,
        rBelly: 0.148 * S,
        rNeck: 0.044 * S,
        rLip: 0.060 * S,
        bodyH,
        neckH,
        liqBotY,
        liqTopY,
        coreY: liqBotY + (liqTopY - liqBotY) * 0.48,
        bellyY: bodyH * 0.48,
        collarY: bodyH + 0.028 * S,
        lipY: bodyH + neckH,
        corkTopY: bodyH + neckH + 0.064 * S,
        tagTopY: bodyH * 0.84,
        tagBotY: bodyH * 0.50
    });

    const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.38,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCore = makeMat('mat_flask_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.65,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCork = makeMat('mat_flask_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_flask_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matCage = makeMat('mat_flask_cage', 'metal_hardware', {
        color: pal.cage, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matWax = makeMat('mat_flask_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matParchment = makeMat('mat_flask_parchment', 'cloth_accent', {
        color: pal.parchment, roughness: 0.82, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });

    const matCrestDecal = makeCanvasDecal('mat_flask_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.56 : r * 0.22;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    const matTagDecal = makeCanvasDecal('mat_flask_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5E8CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#3A2414';
        ctx.font = `bold ${Math.round(w * 0.18)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ELIXIR', w * 0.5, h * 0.30, w * 0.72);
        ctx.strokeStyle = '#8B5A32';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.44);
        ctx.lineTo(w * 0.80, h * 0.44);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.66, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.74);
        ctx.lineTo(w * 0.38, h * 0.74);
        ctx.closePath();
        ctx.stroke();
    }, { width: 256, height: 320, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const gLiq = rHex(applied.accentColor, p.liquid);
        const gCore = rHex(applied.accentColor, p.core);
        if (matByName.mat_flask_cage) matByName.mat_flask_cage.color.set(p.cage);
        if (matByName.mat_flask_cork) matByName.mat_flask_cork.color.set(p.cork);
        if (matByName.mat_flask_leather) matByName.mat_flask_leather.color.set(p.leather);
        if (matByName.mat_flask_wax) matByName.mat_flask_wax.color.set(p.wax);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(gLiq);
            setDayEmissive(matByName.mat_flask_liquid, gLiq, 0.38);
            setNightEmissive(matByName.mat_flask_liquid, gLiq, 1.45);
        }
        if (matByName.mat_flask_core) {
            matByName.mat_flask_core.color.set(gCore);
            setDayEmissive(matByName.mat_flask_core, gCore, 0.65);
            setNightEmissive(matByName.mat_flask_core, gCore, 1.85);
        }
    });

    const evalOuterR = (y) => {
        const u = sat(y / L.bodyH);
        if (u <= 0.12) {
            const t = smooth01(u / 0.12);
            return L.rBase + (L.rBelly * 0.88 - L.rBase) * t;
        }
        if (u <= 0.48) {
            const t = (u - 0.12) / 0.36;
            return L.rBelly * (0.88 + 0.12 * Math.sin(t * Math.PI * 0.5));
        }
        const t = smooth01((u - 0.48) / 0.52);
        return L.rBelly * (1 - t) + L.rNeck * t;
    };

    const glassPts = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
        const y = (i / 12) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.40],
        [L.rNeck * 1.02, L.bodyH + L.neckH * 0.78],
        [L.rLip, L.lipY - 0.008 * S],
        [L.rLip, L.lipY],
        [L.rNeck * 0.84, L.lipY],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.42],
        [0, L.bodyH + L.neckH * 0.42]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqPts = [[0, L.liqBotY]];
    const liqSteps = 10;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (L.liqTopY - L.liqBotY);
        const rIn = Math.max(0.018 * S, evalOuterR(y) - 0.014 * S);
        liqPts.push([rIn, y]);
    }
    const rMeniscus = Math.max(0.018 * S, evalOuterR(L.liqTopY) - 0.014 * S);
    liqPts.push([rMeniscus * 0.94, L.liqTopY + 0.004 * S], [rMeniscus * 0.68, L.liqTopY - 0.002 * S], [0, L.liqTopY - 0.003 * S]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.65, L.liqTopY - 0.001 * S],
        [rMeniscus * 0.96, L.liqTopY + 0.004 * S],
        [rMeniscus * 0.90, L.liqTopY + 0.008 * S],
        [rMeniscus * 0.65, L.liqTopY + 0.003 * S]
    ], 16);
    animGroup.add(makeMesh('flask_meniscus_ring', meniscusGeo, matCore, false));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 14,
            spinAxis: 'y',
            bobAmpMeters: 0.005 * S,
            bobHz: 0.9
        }
    });
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    coreCrystalGeo.scale(0.85, 1.35, 0.85);
    corePivot.add(markNamedPart(makeMesh('flask_core_crystal', coreCrystalGeo, matCore, false)));
    coreCrystalGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.034, -0.022, 0.026, 1.05],
        [2, -0.036, 0.012, -0.024, 0.88],
        [3, 0.018, 0.028, -0.032, 0.74],
        [4, -0.024, -0.030, 0.030, 0.92],
        [5, 0.006, 0.036, 0.028, 0.66]
    ];
    for (const [bi, bx, by, bz, bs] of bubbleSpecs) {
        const absY = clamp(L.coreY + by * S, L.liqBotY + 0.018 * S, L.liqTopY - 0.018 * S, L.coreY);
        const maxBubR = Math.max(0.012 * S, evalOuterR(absY) - 0.028 * S);
        const radXZ = Math.hypot(bx * S, bz * S);
        const clampScale = radXZ > maxBubR ? maxBubR / radXZ : 1;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S * clampScale, absY - L.coreY, bz * S * clampScale);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.44],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.44],
        [L.rNeck * 0.90, L.lipY - 0.004 * S],
        [L.rNeck * 1.16, L.lipY + 0.048 * S],
        [L.rNeck * 1.08, L.corkTopY],
        [0, L.corkTopY + 0.005 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.86, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.82, L.corkTopY + 0.014 * S],
        [L.rNeck * 0.56, L.corkTopY + 0.022 * S],
        [0, L.corkTopY + 0.024 * S]
    ], 12));
    animGroup.add(makeMesh('flask_cork_cap', corkCapGeo, matCage));
    corkCapGeo.dispose();

    const pullRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        pullRingPts.push([Math.cos(a) * 0.020 * S, L.corkTopY + 0.036 * S + Math.sin(a) * 0.018 * S, 0]);
    }
    const pullRingGeo = makeTaperedTube(pullRingPts, 0.0045 * S, 14, 6, { closed: true });
    const pullRingMesh = makeMesh('flask_cork_pull_ring', pullRingGeo, matCage);
    pullRingMesh.rotation.z = 0.08;
    animGroup.add(pullRingMesh);
    pullRingGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.collarY - 0.016 * S],
        [L.rNeck * 1.28, L.collarY - 0.012 * S],
        [L.rNeck * 1.30, L.collarY + 0.014 * S],
        [L.rNeck * 0.96, L.collarY + 0.018 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matCage)));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.90, L.lipY - 0.014 * S],
        [L.rLip * 1.08, L.lipY - 0.008 * S],
        [L.rLip * 1.08, L.lipY + 0.007 * S],
        [L.rNeck * 0.86, L.lipY + 0.007 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipRingGeo, matCage));
    lipRingGeo.dispose();

    for (let w = 0; w < 2; w++) {
        const yTw = L.collarY + 0.026 * S + w * 0.016 * S;
        const twPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const rTw = L.rNeck * 1.07;
            twPts.push([Math.cos(a) * rTw, yTw + Math.sin(a * 2) * 0.002 * S, Math.sin(a) * rTw]);
        }
        const twGeo = makeTaperedTube(twPts, 0.006 * S, 16, 6, { closed: true });
        animGroup.add(makeMesh(`flask_neck_twine_${w + 1}`, twGeo, matLeather));
        twGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matCage);
        stud.position.set(Math.cos(a) * L.rNeck * 1.28, L.collarY, Math.sin(a) * L.rNeck * 1.28);
        animGroup.add(stud);
    }

    const bellyBandGeo = makeLatheProfile([
        [L.rBelly * 0.97, L.bellyY - 0.018 * S],
        [L.rBelly + 0.006 * S, L.bellyY - 0.015 * S],
        [L.rBelly + 0.006 * S, L.bellyY + 0.015 * S],
        [L.rBelly * 0.97, L.bellyY + 0.018 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('flask_belly_band', bellyBandGeo, matLeather)));
    bellyBandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    const buckleMesh = makeMesh('flask_back_buckle', buckleGeo, matCage);
    buckleMesh.position.set(0, L.bellyY, -(L.rBelly + 0.006 * S));
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const bucklePinGeo = makeRoundedBox(0.006 * S, 0.032 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    const bucklePin = makeMesh('flask_back_buckle_pin', bucklePinGeo, matCage);
    bucklePin.position.set(0, L.bellyY, -(L.rBelly + 0.009 * S));
    animGroup.add(bucklePin);
    bucklePinGeo.dispose();

    const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.008 * S], [0.036 * S, 0.014 * S], [0, 0.014 * S]
    ], 16));
    medalGeo.rotateX(Math.PI * 0.5);
    const medalMesh = markNamedPart(makeMesh('flask_front_medallion', medalGeo, matCage));
    medalMesh.position.set(0, L.bellyY, L.rBelly + 0.002 * S);
    animGroup.add(medalMesh);
    medalGeo.dispose();

    const waxDiskGeo = makeLatheProfile([
        [0, 0], [0.031 * S, 0], [0.033 * S, 0.006 * S], [0.029 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    waxDiskGeo.rotateX(Math.PI * 0.5);
    const waxDiskMesh = makeMesh('flask_wax_seal', waxDiskGeo, matWax);
    waxDiskMesh.position.set(0, L.bellyY, L.rBelly + 0.010 * S);
    animGroup.add(waxDiskMesh);
    waxDiskGeo.dispose();

    mountSurfaceDecal('flask_crest_decal', waxDiskMesh, matCrestDecal, [0.052 * S, 0.052 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    if (hasBrassCage) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase + 0.014 * S, 0],
            [L.rBase + 0.018 * S, 0.012 * S],
            [L.rBase + 0.012 * S, 0.026 * S],
            [L.rBase * 0.92, 0.026 * S],
            [L.rBase * 0.85, 0.009 * S],
            [0, 0.009 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('flask_base_ring', footRingGeo, matCage)));
        footRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.collarY - 0.018 * S);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 0.72 });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matCage));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.012 * S + (k / 4) * (L.bodyH * 0.24);
                const r = evalOuterR(y) + 0.012 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.014 * S, 0.012 * S, 0.009 * S, 0.007 * S, 0.004 * S], 8, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matCage));
            clawGeo.dispose();

            const shY = L.bodyH * 0.86;
            const shR = evalOuterR(shY) + 0.011 * S;
            const shStud = makeMesh(`flask_shoulder_stud_${i + 1}`, studGeo, matCage);
            shStud.position.set(c * shR, shY, s * shR);
            animGroup.add(shStud);
        }
    }
    studGeo.dispose();

    if (hasHangingTag) {
        let maxRInTagSpan = L.rBelly;
        for (let k = 0; k <= 6; k++) {
            const ySample = L.tagBotY + (k / 6) * (L.tagTopY - L.tagBotY);
            maxRInTagSpan = Math.max(maxRInTagSpan, evalOuterR(ySample));
        }
        const rTagClear = maxRInTagSpan + 0.020 * S;
        const tagMidY = (L.tagTopY + L.tagBotY) * 0.5;
        const tagH = L.tagTopY - L.tagBotY;
        const tagW = 0.064 * S;

        const cordPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = L.collarY + (L.tagTopY - L.collarY) * t;
            const rCord = Math.max(evalOuterR(y) + 0.012 * S, L.rNeck * 1.24 * (1 - t) + rTagClear * t);
            cordPts.push([rCord, y, 0]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 10, 6);
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.008 * S, 0.0028 * S, 6, 12);
        eyeletGeo.rotateY(Math.PI * 0.5);
        const eyeletMesh = makeMesh('flask_tag_eyelet', eyeletGeo, matCage);
        eyeletMesh.position.set(rTagClear, L.tagTopY, 0);
        animGroup.add(eyeletMesh);
        eyeletGeo.dispose();

        const tagGeo = makeRoundedBox(0.009 * S, tagH, tagW, 0.0028 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('flask_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(rTagClear + 0.004 * S, tagMidY, 0);
        tagMesh.rotation.z = 0.09;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.86], {
            face: '+x', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bellyY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flask_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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