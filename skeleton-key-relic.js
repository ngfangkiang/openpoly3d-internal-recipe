// Asset: skeleton_key_relic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'skeleton_key_relic',
    name: 'Skeleton Key Relic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'unlock_relic'],
    sceneTags: ['key', 'skeleton_key', 'relic', 'loot', 'pickup', 'dungeon', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasRuneRing: { type: 'boolean', group: 'structure', default: true },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Vault Key', values: { rarity: 'epic', accentColor: '', shaftLength: 1.0, hasRuneRing: true, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Silver Crypt Key', values: { rarity: 'rare', accentColor: '', shaftLength: 0.80, hasRuneRing: false, hasTassel: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Master Relic', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.25, hasRuneRing: true, hasTassel: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Spectral Night Relic', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.05, hasRuneRing: true, hasTassel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Abbey Key', values: { rarity: 'legendary', accentColor: '#FF3B6B', shaftLength: 0.90, hasRuneRing: false, hasTassel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'dungeon_iron_gate', 'arcane_rune_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.80, 1.25, 1.0);
    const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, hasRuneRing, hasTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { primary: '#9AA8B8', iron: '#38414C', cloth: '#2F6FD6', gem: '#00E5FF', stone: '#424956' },
        epic: { primary: '#D4A24C', iron: '#3A414A', cloth: '#7A359C', gem: '#A371F7', stone: '#3E4450' },
        legendary: { primary: '#E5B44A', iron: '#363942', cloth: '#B83042', gem: '#FF9E2C', stone: '#393E4A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthHVal = 0.068 * S;
    const shaftSpanVal = 0.210 * S * shaftLength;
    const shaftTopYVal = plinthHVal + shaftSpanVal;
    const rBowVal = 0.086 * S;
    const bowCenterYVal = shaftTopYVal + rBowVal * 1.02;
    const skullCenterYVal = bowCenterYVal + rBowVal + 0.026 * S;

    const L = strictLayout({
        S,
        rPlinth: 0.118 * S,
        plinthH: plinthHVal,
        rShaft: 0.017 * S,
        shaftBotY: plinthHVal - 0.016 * S,
        shaftSpan: shaftSpanVal,
        shaftTopY: shaftTopYVal,
        bitCenterY: plinthHVal + shaftSpanVal * 0.44,
        bitLen: 0.096 * S,
        bitH: 0.084 * S,
        bitThick: 0.016 * S,
        rBow: rBowVal,
        bowCenterY: bowCenterYVal,
        rGem: 0.028 * S,
        rSkull: 0.030 * S,
        skullCenterY: skullCenterYVal,
        rHalo: rBowVal + 0.052 * S,
        totalH: skullCenterYVal + 0.044 * S
    });

    const matStone = makeMat('mat_relic_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matPrimary = makeMat('mat_key_brass', 'primary_surface', {
        color: pal.primary, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matIron = makeMat('mat_key_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBone = makeMat('mat_skull_ivory', 'organic_skin', {
        color: '#EDE3CF', roughness: 0.50, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_tassel_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_soul_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.38,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHalo = makeMat('mat_rune_halo', 'metal_hardware', {
        color: pal.primary, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });

    const matCrestDecal = makeCanvasDecal('mat_plinth_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B44A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E5B44A';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.06, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.06, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.10, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F5E7C6';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RELIC', cx, cy + h * 0.33, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.primary);
        if (matByName.mat_rune_halo) matByName.mat_rune_halo.color.set(p.primary);
        if (matByName.mat_key_iron) matByName.mat_key_iron.color.set(p.iron);
        if (matByName.mat_tassel_cloth) matByName.mat_tassel_cloth.color.set(p.cloth);
        if (matByName.mat_relic_stone) matByName.mat_relic_stone.color.set(p.stone);
        if (matByName.mat_soul_gem) {
            matByName.mat_soul_gem.color.set(g);
            setDayEmissive(matByName.mat_soul_gem, g, 0.38);
            setNightEmissive(matByName.mat_soul_gem, g, 1.45);
        }
    });

    // 1. Grounded Octagonal Stone Pedestal & Brass Socket Escutcheon
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.88, L.plinthH * 0.54], [L.rPlinth * 0.84, L.plinthH * 0.88],
        [L.rPlinth * 0.74, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('relic_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const socketCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S], [L.rShaft * 2.25, L.plinthH - 0.008 * S],
        [L.rShaft * 2.15, L.plinthH + 0.012 * S], [L.rShaft * 1.55, L.plinthH + 0.022 * S],
        [0, L.plinthH + 0.022 * S]
    ], 12));
    animGroup.add(makeMesh('plinth_socket_collar', socketCollarGeo, matPrimary));
    socketCollarGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const escutcheonFront = makeMesh('plinth_front_escutcheon', escutcheonGeo, matIron);
    escutcheonFront.position.set(0, L.plinthH * 0.48, L.rPlinth * 0.84);
    animGroup.add(escutcheonFront);
    const escutcheonBack = makeMesh('plinth_back_escutcheon', escutcheonGeo, matIron);
    escutcheonBack.position.set(0, L.plinthH * 0.48, -L.rPlinth * 0.84);
    animGroup.add(escutcheonBack);
    escutcheonGeo.dispose();

    mountSurfaceDecal('plinth_crest_decal', escutcheonFront, matCrestDecal, [0.036 * S, 0.036 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.034 * S, 0.026 * S, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cl = makeMesh(`plinth_corner_clamp_${i + 1}`, clampGeo, matPrimary);
        cl.position.set(Math.cos(ang) * L.rPlinth * 0.82, L.plinthH * 0.46, Math.sin(ang) * L.rPlinth * 0.82);
        cl.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // 2. Sculpted Key Barrel Shaft, Rings & Fluted Spine Ribs
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY], [L.rShaft * 0.85, L.shaftBotY], [L.rShaft * 1.15, L.plinthH + 0.020 * S],
        [L.rShaft * 0.96, L.plinthH + L.shaftSpan * 0.18], [L.rShaft * 1.04, L.plinthH + L.shaftSpan * 0.52],
        [L.rShaft * 0.92, L.plinthH + L.shaftSpan * 0.82], [L.rShaft * 1.48, L.shaftTopY - 0.012 * S],
        [L.rShaft * 1.72, L.shaftTopY + 0.006 * S], [L.rShaft * 1.35, L.shaftTopY + 0.020 * S],
        [0, L.shaftTopY + 0.020 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('key_barrel_shaft', shaftGeo, matPrimary)));
    shaftGeo.dispose();

    for (const [ri, frac, radMul] of [[1, 0.22, 1.46], [2, 0.72, 1.54], [3, 0.90, 1.68]]) {
        const ry = L.plinthH + L.shaftSpan * frac;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rShaft * 0.85, ry - 0.008 * S], [L.rShaft * radMul, ry - 0.005 * S],
            [L.rShaft * radMul, ry + 0.005 * S], [L.rShaft * 0.85, ry + 0.008 * S]
        ], 14));
        animGroup.add(makeMesh(`key_shaft_ring_${ri}`, ringGeo, ri === 2 ? matIron : matPrimary));
        ringGeo.dispose();
    }

    const fluteGeo = makeRoundedBox(0.006 * S, L.shaftSpan * 0.62, 0.008 * S, 0.002 * S, 1, 2.2);
    for (const [fi, zSign] of [[1, 1], [2, -1]]) {
        const flute = makeMesh(`key_shaft_flute_${fi}`, fluteGeo, matIron);
        flute.position.set(0, L.plinthH + L.shaftSpan * 0.50, zSign * L.rShaft * 0.88);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // 3. Gothic Warded Key Bit (+X) & Counterweight Spur (-X)
    const bL = L.bitLen;
    const bH = L.bitH;
    const bitPts = [
        [0, -bH * 0.50],
        [bL * 0.34, -bH * 0.50], [bL * 0.34, -bH * 0.16],
        [bL * 0.54, -bH * 0.16], [bL * 0.54, -bH * 0.44],
        [bL * 0.76, -bH * 0.44], [bL * 0.76, -bH * 0.10],
        [bL, -bH * 0.10], [bL, bH * 0.50],
        [bL * 0.64, bH * 0.50], [bL * 0.64, bH * 0.22],
        [bL * 0.38, bH * 0.22], [bL * 0.38, bH * 0.50],
        [0, bH * 0.50]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitThick, 0.003 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S
    }));
    const bitMesh = markNamedPart(makeMesh('key_warded_bit', bitGeo, matPrimary));
    bitMesh.position.set(L.rShaft * 0.45, L.bitCenterY, 0);
    animGroup.add(bitMesh);
    bitGeo.dispose();

    const inlayGeo = makeRoundedBox(bL * 0.62, bH * 0.18, L.bitThick + 0.006 * S, 0.002 * S, 1, 2.2);
    const bitInlay = makeMesh('key_bit_iron_spine', inlayGeo, matIron);
    bitInlay.position.set(L.rShaft * 0.45 + bL * 0.50, L.bitCenterY + bH * 0.06, 0);
    animGroup.add(bitInlay);
    inlayGeo.dispose();

    const spurPts = [
        [0, -0.020 * S], [-0.034 * S, -0.008 * S], [-0.040 * S, 0.004 * S],
        [-0.026 * S, 0.018 * S], [0, 0.020 * S]
    ];
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spurPts, L.bitThick * 0.82, 0.0025 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S
    }));
    const spurMesh = makeMesh('key_balance_spur', spurGeo, matIron);
    spurMesh.position.set(-L.rShaft * 0.45, L.bitCenterY + 0.018 * S, 0);
    animGroup.add(spurMesh);
    spurGeo.dispose();

    // 4. Ornate Gothic Quatrefoil Bow, Side Scrolls & Carved Ivory Relic Skull
    const bowPts = [];
    const bowSegs = 28;
    for (let i = 0; i < bowSegs; i++) {
        const a = (i / bowSegs) * Math.PI * 2;
        const lobe = 1.0 + 0.11 * Math.cos(a * 4) + 0.06 * Math.max(0, Math.sin(a));
        const rx = L.rBow * 0.96 * lobe;
        const ry = L.rBow * 1.04 * lobe;
        bowPts.push([Math.cos(a) * rx, L.bowCenterY + Math.sin(a) * ry, 0]);
    }
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, 0.0135 * S, 32, 8, { closed: true, profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh('key_ornate_bow', bowGeo, matPrimary)));
    bowGeo.dispose();

    const innerRimPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        innerRimPts.push([Math.cos(a) * L.rBow * 0.66, L.bowCenterY + Math.sin(a) * L.rBow * 0.70, 0]);
    }
    const innerRimGeo = makeTaperedTube(innerRimPts, 0.0075 * S, 24, 6, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('key_bow_inner_rim', innerRimGeo, matIron));
    innerRimGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const scrollPts = [
            [sgn * L.rShaft * 1.10, L.shaftTopY + 0.006 * S, 0],
            [sgn * L.rBow * 0.72, L.bowCenterY - L.rBow * 0.78, 0],
            [sgn * L.rBow * 1.12, L.bowCenterY - L.rBow * 0.28, 0],
            [sgn * L.rBow * 0.98, L.bowCenterY + L.rBow * 0.12, 0]
        ];
        const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [0.009 * S, 0.010 * S, 0.008 * S, 0.005 * S], 14, 6));
        animGroup.add(makeMesh(`key_bow_scroll_${side}`, scrollGeo, matPrimary));
        scrollGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rBow * 0.42, 0.011 * S, 0.011 * S, 0.003 * S, 1, 2.2);
        const spoke = makeMesh(`key_bow_spoke_${side}`, spokeGeo, matIron);
        spoke.position.set(sgn * L.rBow * 0.56, L.bowCenterY, 0);
        animGroup.add(spoke);
        spokeGeo.dispose();
    }

    // Carved Vinyl-Chibi Ivory Relic Skull crowning the bow apex
    const skullCranGeo = makeSmoothBlob(L.rSkull, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.06, scaleY: 0.96, scaleZ: 0.94, seed: 19 });
    const skullCran = markNamedPart(makeMesh('relic_skull_cranium', skullCranGeo, matBone));
    skullCran.position.set(0, L.skullCenterY, 0);
    animGroup.add(skullCran);
    skullCranGeo.dispose();

    const jawGeo = makeRoundedBox(L.rSkull * 1.18, L.rSkull * 0.62, L.rSkull * 0.92, 0.006 * S, 2, 2.4);
    const skullJaw = makeMesh('relic_skull_jaw', jawGeo, matBone);
    skullJaw.position.set(0, L.skullCenterY - L.rSkull * 0.64, L.rSkull * 0.14);
    animGroup.add(skullJaw);
    jawGeo.dispose();

    const socketGeo = new THREE.SphereGeometry(L.rSkull * 0.28, 10, 8);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const eyeSock = makeMesh(`relic_skull_eye_${side}`, socketGeo, matIron);
        eyeSock.position.set(sgn * L.rSkull * 0.38, L.skullCenterY - L.rSkull * 0.06, L.rSkull * 0.78);
        eyeSock.scale.set(1.0, 1.08, 0.48);
        animGroup.add(eyeSock);
    }
    socketGeo.dispose();

    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSkull * 0.62, L.skullCenterY + L.rSkull * 0.70],
        [L.rSkull * 0.94, L.skullCenterY + L.rSkull * 0.76],
        [L.rSkull * 0.82, L.skullCenterY + L.rSkull * 1.06],
        [0, L.skullCenterY + L.rSkull * 1.24]
    ], 8));
    animGroup.add(makeMesh('relic_skull_crown', crownBandGeo, matPrimary));
    crownBandGeo.dispose();

    // Back-face sculpted crest medallion on skull occiput so back_34 reads cleanly
    const backCrestGeo = makeRoundedBox(L.rSkull * 0.72, L.rSkull * 0.72, 0.010 * S, 0.003 * S, 1, 2.3);
    const backCrest = makeMesh('relic_skull_back_crest', backCrestGeo, matPrimary);
    backCrest.position.set(0, L.skullCenterY - L.rSkull * 0.08, -L.rSkull * 0.88);
    backCrest.rotation.z = Math.PI * 0.25;
    animGroup.add(backCrest);
    backCrestGeo.dispose();

    // 5. Central Arcane Soul-Gem on core_pivot (visible from both +Z and -Z)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 18,
            spinAxis: 'y',
            bobAmpMeters: 0.005 * S,
            bobHz: 1.1
        }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('relic_soul_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.88, 1.32, 0.78);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const prongGeo = makeRoundedBox(0.006 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const prong = makeMesh(`core_gem_prong_${i + 1}`, prongGeo, matPrimary);
        prong.position.set(Math.cos(a) * L.rGem * 0.92, 0, Math.sin(a) * L.rGem * 0.82);
        prong.rotation.z = -Math.cos(a) * 0.28;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    // 6. Optional Structure 1: Orbiting Arcane Rune Halo on ring_1_pivot
    if (hasRuneRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bowCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.20, 0, 0.14], pos: [0, 0, 0] });
        const haloPts = [];
        const hSeg = 28;
        for (let i = 0; i < hSeg; i++) {
            const a = (i / hSeg) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.0055 * S, 32, 6, { closed: true, profile: 'strap' }));
        const haloMesh = markNamedPart(makeMesh('relic_rune_halo', haloGeo, matHalo, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`relic_halo_pip_${i + 1}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(a) * (L.rHalo + 0.007 * S), 0, Math.sin(a) * (L.rHalo + 0.007 * S));
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    // 7. Optional Structure 2: Skinned Silk Ribbon & Brass Bell Tassel
    if (hasTassel) {
        const tasselAnchor = [-L.rShaft * 1.48, L.shaftTopY - 0.004 * S, 0.006 * S];
        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, tasselAnchor, {
            role: 'cloth_chain',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-24, 24] }
        });
        const knotGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        tasselPivot.add(makeMesh('tassel_knot', knotGeo, matCloth));
        knotGeo.dispose();

        const ribbonPts = [
            [0, 0, 0],
            [-0.022 * S, -0.042 * S, 0.010 * S],
            [-0.038 * S, -0.095 * S, 0.018 * S],
            [-0.046 * S, -0.148 * S, 0.012 * S]
        ];
        const ribbonRadii = [0.007 * S, 0.009 * S, 0.011 * S, 0.013 * S];
        const tasselRig = makeSkinnedTube('relic_tassel_ribbon', ribbonPts, ribbonRadii, matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 6
        });

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.009 * S, -0.018 * S], [0.014 * S, -0.028 * S], [0, -0.028 * S]
        ], 10));
        const bellMesh = makeMesh('tassel_brass_bell', bellGeo, matPrimary);
        bellMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(bellMesh);
        bellGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', animGroup, [0, L.bowCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_relic_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addCollider({
        name: 'col_relic_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.rPlinth, L.plinthH * 0.5, L.rPlinth], layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}