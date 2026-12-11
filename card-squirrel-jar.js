// Asset: card_squirrel_jar | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Collectible vinyl-chibi tabletop jar housing a sculpted squirrel holding a playing card, framed backdrop card, cork stopper & brass cage.

export const meta = {
    id: 'card_squirrel_jar',
    name: 'Card Squirrel Jar',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_item', 'tabletop_piece'],
    sceneTags: ['card', 'squirrel', 'jar', 'boardgame', 'loot', 'pickup', 'tabletop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_oak', options: ['autumn_oak', 'royal_deck', 'mystic_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jarHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        hasBrassCage: { type: 'boolean', group: 'structure', default: true },
        hasCardPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Autumn Squirrel Jar',
            values: { colorway: 'autumn_oak', accentColor: '', jarHeight: 0.36, hasBrassCage: true, hasCardPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Specimen Jar',
            values: { colorway: 'royal_deck', accentColor: '', jarHeight: 0.30, hasBrassCage: false, hasCardPlinth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Collector Tall Jar',
            values: { colorway: 'autumn_oak', accentColor: '', jarHeight: 0.44, hasBrassCage: true, hasCardPlinth: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Firefly Dusk Jar',
            values: { colorway: 'mystic_moss', accentColor: '#FF9E2C', jarHeight: 0.38, hasBrassCage: true, hasCardPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Royal Card Jar',
            values: { colorway: 'royal_deck', accentColor: '#00E5FF', jarHeight: 0.34, hasBrassCage: false, hasCardPlinth: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['squirrel_playing_card', 'forest_squirrel_companion', 'empty_specimen_jar', 'wooden_card_deck_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        buildStylizedEye, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_oak', 'royal_deck', 'mystic_moss'], 'autumn_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jarHeight = clamp(options.jarHeight, 0.30, 0.44, 0.36);
    const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
    const hasCardPlinth = options.hasCardPlinth !== undefined ? Boolean(options.hasCardPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, jarHeight, hasBrassCage, hasCardPlinth, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        autumn_oak: {
            fur: '#C46833', brass: '#D4A24C', cork: '#9A693E',
            moss: '#568C43', seal: '#C93B4B', glow: '#FF9E2C', cardAccent: '#9B2D30'
        },
        royal_deck: {
            fur: '#B85D3B', brass: '#C8CFD8', cork: '#8A5C36',
            moss: '#3E7A56', seal: '#2F6FD6', glow: '#00E5FF', cardAccent: '#264E9B'
        },
        mystic_moss: {
            fur: '#A65432', brass: '#C99646', cork: '#7C5130',
            moss: '#3B7A4A', seal: '#8C3B7E', glow: '#FF9E2C', cardAccent: '#3B6E4C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyH: jarHeight * S,
        neckH: 0.064 * S,
        rBase: 0.118 * S,
        rBelly: 0.144 * S,
        rNeck: 0.078 * S,
        floorY: 0.022 * S,
        bedH: 0.026 * S,
        rHead: 0.036 * S,
        rEye: 0.0075 * S,
        rAcorn: 0.017 * S,
        hasBrassCage: hasBrassCage ? 1 : 0,
        hasCardPlinth: hasCardPlinth ? 1 : 0
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (u < 0.14) {
            const t = u / 0.14;
            return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
        }
        if (u <= 0.72) {
            return L.rBelly;
        }
        const t = (u - 0.72) / 0.28;
        const s = t * t * (3 - 2 * t);
        return L.rBelly + (L.rNeck - L.rBelly) * s;
    };

    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#DCF4FF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCork = makeMat('mat_jar_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFur = makeMat('mat_squirrel_fur', 'organic_skin', {
        color: pal.fur, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matBelly = makeMat('mat_squirrel_belly', 'organic_skin', {
        color: '#FFF2DC', roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matNose = makeMat('mat_squirrel_nose', 'primary_surface', {
        color: '#34201A', roughness: 0.16, metalness: 0.08
    });
    const matMoss = makeMat('mat_jar_moss', 'stone_mineral', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCard = makeMat('mat_card_stock', 'cloth_accent', {
        color: '#F5E9D0', roughness: 0.72, metalness: 0.02
    });
    const matSeal = makeMat('mat_wax_seal', 'secondary_trim', {
        color: pal.seal, roughness: 0.36, metalness: 0.06
    });
    const matAcornNut = makeMat('mat_acorn_nut', 'wood_natural', {
        color: '#B8763C', roughness: 0.42, metalness: 0.04
    });
    const matAcornCap = makeMat('mat_acorn_cap', 'wood_natural', {
        color: '#6E4726', roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matGlow = makeMat('mat_firefly_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCardFront = makeCanvasDecal('decal_squirrel_card_front', (ctx, w, h) => {
        ctx.fillStyle = '#F3E3C3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B281B';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = pal.cardAccent;
        ctx.lineWidth = 4;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#2B1B12';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('SQUIRREL', w * 0.5, 62, w - 56);
        ctx.fillStyle = '#DFC79E';
        ctx.fillRect(34, 80, w - 68, 175);
        ctx.strokeStyle = '#3B281B';
        ctx.lineWidth = 3;
        ctx.strokeRect(34, 80, w - 68, 175);
        ctx.fillStyle = '#8F4620';
        ctx.beginPath();
        ctx.arc(w * 0.52, 160, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.40, 198, 40, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(w * 0.66, 192, 26, 44, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B1B12';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('0', 38, h - 42, 60);
        ctx.textAlign = 'right';
        ctx.fillText('1', w - 38, h - 42, 60);
        ctx.textAlign = 'center';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillStyle = pal.cardAccent;
        ctx.fillText('WOODLAND', w * 0.5, h - 48, w - 120);
    }, { width: 256, height: 384, roughness: 0.72, metalness: 0.02, transparent: false });

    const decalCardBack = makeCanvasDecal('decal_squirrel_card_back', (ctx, w, h) => {
        ctx.fillStyle = '#3B281B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 48, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('SQ', w * 0.5, h * 0.5 + 10, 80);
    }, { width: 256, height: 384, roughness: 0.74, metalness: 0.04, transparent: false });

    const decalTag = makeCanvasDecal('decal_jar_hang_tag', (ctx, w, h) => {
        ctx.fillStyle = '#EFE0BE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3B2416';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CARD', w * 0.5, 86, w - 36);
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('SQUIRREL', w * 0.5, 134, w - 36);
        ctx.fillStyle = pal.cardAccent;
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('NO. 01', w * 0.5, 198, w - 40);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_squirrel_fur) matByName.mat_squirrel_fur.color.set(p.fur);
        if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
        if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
        if (matByName.mat_jar_moss) matByName.mat_jar_moss.color.set(p.moss);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_firefly_glow) {
            matByName.mat_firefly_glow.color.set(g);
            setDayEmissive(matByName.mat_firefly_glow, g, 0.35);
            setNightEmissive(matByName.mat_firefly_glow, g, 1.55);
        }
    });

    // ---- 1. Outer Glass Jar & Lid Assembly ----
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.88, 0],
        [L.rBase, 0.012 * S],
        [L.rBelly, L.bodyH * 0.14],
        [L.rBelly, L.bodyH * 0.72],
        [L.rBelly * 0.88, L.bodyH * 0.86],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.16, L.bodyH + L.neckH],
        [L.rNeck * 0.88, L.bodyH + L.neckH],
        [L.rNeck * 0.88, L.bodyH + L.neckH * 0.15]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const corkBotY = L.bodyH + L.neckH * 0.36;
    const corkTopY = L.bodyH + L.neckH + 0.052 * S;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.84, corkBotY],
        [L.rNeck * 0.96, L.bodyH + L.neckH + 0.014 * S],
        [L.rNeck * 1.04, corkTopY - 0.008 * S],
        [L.rNeck * 0.94, corkTopY],
        [0, corkTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('jar_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 0.56, corkTopY - 0.004 * S],
        [L.rNeck * 0.44, corkTopY + 0.014 * S],
        [0, corkTopY + 0.016 * S]
    ], 14));
    animGroup.add(makeMesh('jar_cork_finial_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const pullRingGeo = makeTaperedTube([
        [-0.014 * S, corkTopY + 0.012 * S, 0],
        [-0.018 * S, corkTopY + 0.032 * S, 0],
        [0, corkTopY + 0.042 * S, 0],
        [0.018 * S, corkTopY + 0.032 * S, 0],
        [0.014 * S, corkTopY + 0.012 * S, 0]
    ], 0.0045 * S, 12, 8);
    animGroup.add(makeMesh('jar_cork_pull_ring', pullRingGeo, matBrass));
    pullRingGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.99, L.bodyH + 0.008 * S],
        [L.rNeck * 1.18, L.bodyH + 0.012 * S],
        [L.rNeck * 1.18, L.bodyH + 0.036 * S],
        [L.rNeck * 0.99, L.bodyH + 0.040 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('jar_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`jar_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.17, L.bodyH + 0.024 * S, Math.sin(a) * L.rNeck * 1.17);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // ---- 2. Interior Moss Bedding Floor ----
    const bedTopY = L.floorY + L.bedH;
    const bedGeo = makeLatheProfile([
        [0, L.floorY],
        [L.rBase * 0.84, L.floorY],
        [L.rBase * 0.88, L.floorY + L.bedH * 0.55],
        [L.rBase * 0.76, bedTopY],
        [0, bedTopY + 0.004 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('jar_moss_bed', bedGeo, matMoss)));
    bedGeo.dispose();

    for (const [ti, tx, tz, tr] of [
        [1, -0.058, -0.038, 0.024],
        [2, 0.062, 0.036, 0.022],
        [3, -0.022, -0.068, 0.020]
    ]) {
        const tuftGeo = makeSmoothBlob(tr * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleY: 0.55, seed: ti * 13 });
        const tuft = makeMesh(`jar_moss_tuft_${ti}`, tuftGeo, matMoss);
        tuft.position.set(tx * S, bedTopY - 0.002 * S, tz * S);
        animGroup.add(tuft);
        tuftGeo.dispose();
    }

    // ---- 3. Vinyl-Chibi Squirrel Figure (Seated Inside Jar) ----
    const sqX = hasCardPlinth ? -0.016 * S : 0;
    const sqZ = 0.022 * S;
    const sqBaseY = bedTopY - 0.006 * S;

    const sqBodyGeo = makeLatheProfile([
        [0, 0],
        [0.038 * S, 0.004 * S],
        [0.044 * S, 0.034 * S],
        [0.034 * S, 0.072 * S],
        [0.024 * S, 0.092 * S],
        [0, 0.098 * S]
    ], 16, [1.0, 1.0, 0.94]);
    const sqBody = makeMesh('squirrel_body', sqBodyGeo, matFur);
    sqBody.position.set(sqX, sqBaseY, sqZ);
    animGroup.add(markNamedPart(sqBody));
    sqBodyGeo.dispose();

    const sqBellyGeo = makeRoundedBox(0.048 * S, 0.062 * S, 0.026 * S, 0.012 * S, 2, 2.4);
    const sqBelly = makeMesh('squirrel_belly_patch', sqBellyGeo, matBelly);
    sqBelly.position.set(sqX, sqBaseY + 0.044 * S, sqZ + 0.028 * S);
    animGroup.add(sqBelly);
    sqBellyGeo.dispose();

    const headCenterY = sqBaseY + 0.118 * S;
    const sqHeadGeo = makeSmoothBlob(L.rHead, { wSeg: 14, hSeg: 12, amp: 0.05, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.02, seed: 7 });
    const sqHead = makeMesh('squirrel_head', sqHeadGeo, matFur);
    sqHead.position.set(sqX, headCenterY, sqZ + 0.006 * S);
    animGroup.add(markNamedPart(sqHead));
    sqHeadGeo.dispose();

    const snoutGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const snout = makeMesh('squirrel_snout', snoutGeo, matBelly);
    snout.position.set(sqX, headCenterY - 0.008 * S, sqZ + L.rHead + 0.004 * S);
    animGroup.add(snout);
    snoutGeo.dispose();

    const noseGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const nose = makeMesh('squirrel_nose', noseGeo, matNose);
    nose.position.set(sqX, headCenterY - 0.003 * S, sqZ + L.rHead + 0.016 * S);
    animGroup.add(nose);
    noseGeo.dispose();

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const eyeRes = buildStylizedEye(`squirrel_eye_${tag}`, {
            radius: L.rEye, irisColor: '#2B1B14', scleraColor: '#FFFDF8',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: false
        });
        eyeRes.group.position.set(sqX + sgn * 0.018 * S, headCenterY + 0.004 * S, sqZ + L.rHead * 0.94);
        eyeRes.group.rotation.y = sgn * 0.28;
        animGroup.add(eyeRes.group);

        const earGeo = makeRoundedBox(0.018 * S, 0.028 * S, 0.012 * S, 0.006 * S, 2, 2.3, 0.65);
        const ear = makeMesh(`squirrel_ear_${tag}`, earGeo, matFur);
        ear.position.set(sqX + sgn * 0.024 * S, headCenterY + 0.030 * S, sqZ + 0.002 * S);
        ear.rotation.z = -sgn * 0.24;
        animGroup.add(ear);
        earGeo.dispose();

        const innerEarGeo = makeRoundedBox(0.009 * S, 0.016 * S, 0.006 * S, 0.003 * S, 1, 2.2, 0.65);
        const innerEar = makeMesh(`squirrel_inner_ear_${tag}`, innerEarGeo, matBelly);
        innerEar.position.set(sqX + sgn * 0.024 * S, headCenterY + 0.029 * S, sqZ + 0.007 * S);
        innerEar.rotation.z = -sgn * 0.24;
        animGroup.add(innerEar);
        innerEarGeo.dispose();

        const pawGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.024 * S, 0.007 * S, 2, 2.4);
        const paw = makeMesh(`squirrel_paw_${tag}`, pawGeo, matFur);
        paw.position.set(sqX + sgn * 0.026 * S, sqBaseY + 0.056 * S, sqZ + 0.036 * S);
        paw.rotation.y = -sgn * 0.35;
        animGroup.add(paw);
        pawGeo.dispose();

        const footGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.030 * S, 0.006 * S, 2, 2.4);
        const foot = makeMesh(`squirrel_foot_${tag}`, footGeo, matFur);
        foot.position.set(sqX + sgn * 0.026 * S, sqBaseY + 0.009 * S, sqZ + 0.028 * S);
        foot.rotation.y = sgn * 0.22;
        animGroup.add(foot);
        footGeo.dispose();
    }

    const tailPts = [
        [sqX, sqBaseY + 0.020 * S, sqZ - 0.024 * S],
        [sqX - 0.008 * S, sqBaseY + 0.038 * S, sqZ - 0.068 * S],
        [sqX - 0.012 * S, sqBaseY + 0.100 * S, sqZ - 0.082 * S],
        [sqX - 0.004 * S, sqBaseY + 0.156 * S, sqZ - 0.056 * S],
        [sqX + 0.004 * S, sqBaseY + 0.162 * S, sqZ - 0.028 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.018 * S, 0.032 * S, 0.036 * S, 0.028 * S, 0.016 * S], 18, 12);
    animGroup.add(markNamedPart(makeMesh('squirrel_fluffy_tail', tailGeo, matFur)));
    tailGeo.dispose();

    const tailTipGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.10, seed: 21 });
    const tailTip = makeMesh('squirrel_tail_tip', tailTipGeo, matBelly);
    tailTip.position.set(sqX + 0.004 * S, sqBaseY + 0.160 * S, sqZ - 0.028 * S);
    animGroup.add(tailTip);
    tailTipGeo.dispose();

    // Mini playing card held tightly in squirrel's paws (always present across all presets)
    const heldCardGeo = makeRoundedBox(0.042 * S, 0.058 * S, 0.005 * S, 0.002 * S, 1, 2.4);
    const heldCard = makeMesh('squirrel_held_card', heldCardGeo, matCard);
    heldCard.position.set(sqX, sqBaseY + 0.056 * S, sqZ + 0.048 * S);
    heldCard.rotation.x = -0.14;
    animGroup.add(markNamedPart(heldCard));
    heldCardGeo.dispose();
    mountSurfaceDecal('decal_held_card_front', heldCard, decalCardFront, [0.036 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0035, conformToSurface: 'auto' });

    // ---- 4. Optional Upright Hero Card & Acorn Inside Jar ----
    if (hasCardPlinth) {
        const cardStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.026 * S, 0.004 * S, 2, 2.3));
        const cardStand = makeMesh('jar_card_stand', cardStandGeo, matAcornCap);
        cardStand.position.set(0.048 * S, bedTopY + 0.005 * S, -0.024 * S);
        cardStand.rotation.y = -0.34;
        animGroup.add(cardStand);
        cardStandGeo.dispose();

        const heroCardGeo = makeRoundedBox(0.074 * S, 0.112 * S, 0.007 * S, 0.003 * S, 1, 2.4);
        const heroCard = makeMesh('jar_hero_squirrel_card', heroCardGeo, matCard);
        heroCard.position.set(0.048 * S, bedTopY + 0.064 * S, -0.024 * S);
        heroCard.rotation.y = -0.34;
        animGroup.add(markNamedPart(heroCard));
        heroCardGeo.dispose();

        mountSurfaceDecal('decal_hero_card_front', heroCard, decalCardFront, [0.066 * S, 0.102 * S], { face: '+z', surfaceOffset: 0.004, conformToSurface: 'auto' });
        mountSurfaceDecal('decal_hero_card_back', heroCard, decalCardBack, [0.066 * S, 0.102 * S], { face: '-z', surfaceOffset: 0.004, conformToSurface: 'auto' });

        const acornNutGeo = makeLatheProfile([
            [0, 0], [L.rAcorn * 0.45, 0.004 * S], [L.rAcorn, 0.016 * S], [L.rAcorn * 0.92, 0.028 * S], [0, 0.028 * S]
        ], 12);
        const acornNut = makeMesh('jar_acorn_nut', acornNutGeo, matAcornNut);
        acornNut.position.set(-0.064 * S, bedTopY + 0.006 * S, 0.042 * S);
        acornNut.rotation.z = 0.42;
        animGroup.add(acornNut);
        acornNutGeo.dispose();

        const acornCapGeo = makeLatheProfile([
            [0, 0.024 * S], [L.rAcorn * 1.12, 0.024 * S], [L.rAcorn * 0.95, 0.036 * S], [0.003 * S, 0.044 * S], [0, 0.044 * S]
        ], 12);
        const acornCap = makeMesh('jar_acorn_cap', acornCapGeo, matAcornCap);
        acornCap.position.copy(acornNut.position);
        acornCap.rotation.copy(acornNut.rotation);
        animGroup.add(acornCap);
        acornCapGeo.dispose();
    }

    // ---- 5. Firefly Energy Core Suspended From Cork Underside ----
    const lanternY = L.bodyH - 0.052 * S;
    const wireGeo = makeTaperedTube([
        [0.032 * S, corkBotY + 0.010 * S, 0.022 * S],
        [0.036 * S, L.bodyH - 0.018 * S, 0.026 * S],
        [0.038 * S, lanternY, 0.028 * S]
    ], 0.0024 * S, 8, 6);
    animGroup.add(makeMesh('jar_firefly_wire', wireGeo, matBrass));
    wireGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.038 * S, lanternY, 0.028 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
    });
    const orbGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    corePivot.add(markNamedPart(makeMesh('jar_firefly_core_orb', orbGeo, matGlow, false)));
    orbGeo.dispose();

    // ---- 6. Optional External Brass Cage & Hanging Card Tag ----
    if (hasBrassCage) {
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase + 0.008 * S, 0], [L.rBase + 0.010 * S, 0.022 * S],
            [L.rBase - 0.006 * S, 0.022 * S], [0, 0.008 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('jar_brass_base_ring', footRingGeo, matBrass)));
        footRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.018 * S + (k / 8) * (L.bodyH + 0.012 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`jar_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        const tagTopY = L.bodyH * 0.68;
        const tagBotY = L.bodyH * 0.44;
        const maxTagSpanR = Math.max(evalOuterR(tagBotY), evalOuterR((tagBotY + tagTopY) * 0.5), evalOuterR(tagTopY));
        const tagZ = maxTagSpanR + 0.011 * S;
        const tagH = tagTopY - tagBotY;

        const cordGeo = makeTaperedTube([
            [0, L.bodyH + 0.022 * S, L.rNeck * 1.15],
            [0, L.bodyH * 0.84, evalOuterR(L.bodyH * 0.84) + 0.012 * S],
            [0, tagTopY - 0.004 * S, tagZ]
        ], 0.003 * S, 10, 6);
        animGroup.add(makeMesh('jar_tag_cord', cordGeo, matBrass));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.064 * S, tagH, 0.008 * S, 0.003 * S, 1, 2.4);
        const tagMesh = makeMesh('jar_hang_tag', tagGeo, matCard);
        tagMesh.position.set(0, (tagBotY + tagTopY) * 0.5, tagZ);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('decal_hang_tag_front', tagMesh, decalTag, [0.056 * S, tagH * 0.88], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        const sealGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.015 * S, 0.004 * S], [0.011 * S, 0.007 * S], [0, 0.006 * S]
        ], 12);
        const sealMesh = makeMesh('jar_wax_seal', sealGeo, matSeal);
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(0.022 * S, tagTopY - 0.010 * S, tagZ + 0.004 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_squirrel_jar', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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