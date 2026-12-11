// Asset: giant_skeleton_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright dungeon boss skeleton key with sculpted vinyl skull bow, arcane soul crystal core, warded bit teeth, and optional skinned ribbon tassel.

export const meta = {
    id: 'giant_skeleton_key',
    name: 'Giant Skeleton Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boss_key', 'dungeon_unlock'],
    sceneTags: ['key', 'skeleton_key', 'skull', 'loot', 'pickup', 'dungeon', 'boss_key', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        toothCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3', '4'] },
        hasChainTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Master Key', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.32, toothCount: '3', hasChainTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Iron Cell Key', values: { rarity: 'rare', accentColor: '', shaftLength: 0.24, toothCount: '2', hasChainTassel: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Vault Key', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.40, toothCount: '4', hasChainTassel: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Spectral Soul Key', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.36, toothCount: '3', hasChainTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Crypt Key', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.28, toothCount: '4', hasChainTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'dungeon_iron_gate', 'cursed_boss_padlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, mountPivotAtLocal, makeSkinnedTube, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.24, 0.40, 0.32);
    const toothCount = pick(String(options.toothCount ?? '3'), ['2', '3', '4'], '3');
    const hasChainTassel = options.hasChainTassel !== undefined ? Boolean(options.hasChainTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, toothCount, hasChainTassel, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#4A5568', trim: '#B8C4D0', cloth: '#2F6FD6', gem: '#00E5FF', bone: '#EDE5D5' },
        epic: { metal: '#3B354A', trim: '#D4A24C', cloth: '#7B3FA0', gem: '#C05CFF', bone: '#EFE4CE' },
        legendary: { metal: '#3A322C', trim: '#E0AE48', cloth: '#B83242', gem: '#FF9E2C', bone: '#F3E8D2' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);
    const teethNum = parseInt(toothCount, 10);

    const L = strictLayout({
        S,
        teethNum,
        hasChainTassel,
        baseH: 0.052 * S,
        rBase: 0.054 * S,
        shaftLen: shaftLength * S,
        rShaft: 0.022 * S,
        guardY: (0.052 + shaftLength) * S,
        guardH: 0.036 * S,
        rGuard: 0.048 * S,
        bowBaseY: (0.052 + shaftLength + 0.030) * S,
        bowH: 0.215 * S,
        bowW: 0.195 * S,
        bowCenterY: (0.052 + shaftLength + 0.030 + 0.115) * S,
        coreY: (0.052 + shaftLength + 0.030 + 0.048) * S,
        skullY: (0.052 + shaftLength + 0.030 + 0.132) * S,
        rSkull: 0.058 * S,
        bitBotY: 0.072 * S,
        bitTopY: (0.072 + Math.min(0.145, shaftLength * 0.48)) * S,
        bitReachX: 0.135 * S,
        bitThickZ: 0.020 * S,
        gripBotY: (0.052 + shaftLength * 0.56) * S,
        gripTopY: (0.052 + shaftLength * 0.90) * S,
        gripMidY: (0.052 + shaftLength * 0.73) * S,
        totalH: (0.052 + shaftLength + 0.030 + 0.245) * S
    });

    const matMetal = makeMat('mat_key_metal', 'primary_surface', {
        color: pal.metal, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_key_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matBone = makeMat('mat_skull_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.52, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBoneDark = makeMat('mat_skull_cavity', 'stone_mineral', {
        color: '#231D1B', roughness: 0.88, metalness: 0.04
    });
    const matLeather = makeMat('mat_grip_leather', 'secondary_trim', {
        color: '#4E3220', roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matCloth = makeMat('mat_tassel_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_soul_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.25,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.40,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('decal_key_rune', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#2A231E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E0AE48';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = gemHex;
        ctx2d.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = gemHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_metal) matByName.mat_key_metal.color.set(p.metal);
        if (matByName.mat_key_trim) matByName.mat_key_trim.color.set(p.trim);
        if (matByName.mat_tassel_cloth) matByName.mat_tassel_cloth.color.set(p.cloth);
        if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
        if (matByName.mat_soul_gem) {
            matByName.mat_soul_gem.color.set(g);
            setDayEmissive(matByName.mat_soul_gem, g, 0.40);
            setNightEmissive(matByName.mat_soul_gem, g, 1.55);
        }
        if (matByName.decal_key_rune) {
            setDayEmissive(matByName.decal_key_rune, g, 0.18);
            setNightEmissive(matByName.decal_key_rune, g, 0.95);
        }
    });

    // 1. Turned Base Tip Foot & Main Shaft (Watertight Lathe)
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 1.04, 0.012 * S], [L.rBase * 0.84, 0.026 * S],
        [L.rBase * 0.62, 0.036 * S], [L.rShaft * 1.38, L.baseH], [0, L.baseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_base_finial', baseGeo, matTrim)));
    baseGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rShaft * 1.15, L.baseH - 0.008 * S],
        [L.rShaft * 1.02, L.baseH + 0.018 * S],
        [L.rShaft * 0.94, L.bitBotY],
        [L.rShaft * 0.96, L.bitTopY],
        [L.rShaft * 1.34, L.bitTopY + 0.014 * S],
        [L.rShaft * 1.34, L.bitTopY + 0.028 * S],
        [L.rShaft * 0.92, L.gripBotY],
        [L.rShaft * 1.02, L.gripTopY],
        [L.rShaft * 1.25, L.guardY],
        [0, L.guardY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_main_shaft', shaftGeo, matMetal)));
    shaftGeo.dispose();

    // Leather spiral grip wrap on upper shaft
    const wrapGeo = wrapRibbonOnSurface(L.rShaft * 1.03, L.gripBotY + 0.006 * S, L.gripTopY - 0.006 * S, {
        turns: 3.5, samples: 32, thickness: 0.006 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('key_grip_wrap', wrapGeo, matLeather)));
    wrapGeo.dispose();

    // Decorative shaft collar rings
    for (const [ci, cy, cr] of [
        [1, L.gripBotY, L.rShaft * 1.32],
        [2, L.gripTopY, L.rShaft * 1.36]
    ]) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, cy - 0.008 * S], [cr, cy - 0.006 * S], [cr * 1.08, cy],
            [cr, cy + 0.006 * S], [0, cy + 0.008 * S]
        ], 14));
        animGroup.add(makeMesh(`key_shaft_collar_${ci}`, collarGeo, matTrim));
        collarGeo.dispose();
    }

    // 2. Warded Bit Teeth Assembly (+X side)
    const bitH = L.bitTopY - L.bitBotY;
    const bitSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bitReachX * 0.86, 0.024 * S, L.bitThickZ, 0.005 * S, 2, 2.3
    ));
    const bitSpineTop = makeMesh('key_bit_spine_top', bitSpineGeo, matMetal);
    bitSpineTop.position.set(L.bitReachX * 0.43, L.bitTopY - 0.012 * S, 0);
    animGroup.add(markNamedPart(bitSpineTop));
    bitSpineGeo.dispose();

    const bitBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.026 * S, bitH * 0.92, L.bitThickZ * 1.15, 0.005 * S, 2, 2.3
    ));
    const bitBridge = makeMesh('key_bit_bridge', bitBridgeGeo, matTrim);
    bitBridge.position.set(L.rShaft * 1.28, (L.bitBotY + L.bitTopY) * 0.5, 0);
    animGroup.add(bitBridge);
    bitBridgeGeo.dispose();

    const toothStep = (L.bitReachX * 0.72) / L.teethNum;
    for (let i = 0; i < L.teethNum; i++) {
        const tx = L.rShaft * 1.65 + (i + 0.5) * toothStep;
        const tLen = bitH * (i === L.teethNum - 1 ? 0.96 : (i % 2 === 0 ? 0.78 : 0.62));
        const tW = Math.max(0.014 * S, toothStep * 0.56);
        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(tW, tLen, L.bitThickZ * 0.92, 0.004 * S, 2, 2.2));
        const tooth = makeMesh(`key_bit_tooth_${i + 1}`, toothGeo, i === L.teethNum - 1 ? matTrim : matMetal);
        tooth.position.set(tx, L.bitTopY - tLen * 0.5 - 0.006 * S, 0);
        animGroup.add(markNamedPart(tooth));
        toothGeo.dispose();

        // Cross-ward notch cap on bottom of tooth
        const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(tW * 1.32, 0.014 * S, L.bitThickZ * 1.18, 0.003 * S, 1, 2.4));
        const notch = makeMesh(`key_bit_ward_${i + 1}`, notchGeo, matTrim);
        notch.position.set(tx, L.bitTopY - tLen + 0.006 * S, 0);
        animGroup.add(notch);
        notchGeo.dispose();
    }

    // 3. Octagonal Guard Collar beneath Bow
    const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.guardY - 0.006 * S], [L.rGuard * 0.85, L.guardY - 0.006 * S],
        [L.rGuard, L.guardY + L.guardH * 0.45], [L.rGuard * 1.08, L.guardY + L.guardH * 0.75],
        [L.rGuard * 0.82, L.guardY + L.guardH], [0, L.guardY + L.guardH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('key_bow_guard', guardGeo, matTrim)));
    guardGeo.dispose();

    // 4. Ornate Gothic Bow Frame (Symmetrical Double-Scroll Arches)
    for (const [sideIdx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const archPts = [
            [sgn * 0.022 * S, L.bowBaseY - 0.006 * S, 0],
            [sgn * L.bowW * 0.46, L.bowBaseY + L.bowH * 0.16, 0],
            [sgn * L.bowW * 0.54, L.bowBaseY + L.bowH * 0.50, 0],
            [sgn * L.bowW * 0.44, L.bowBaseY + L.bowH * 0.84, 0],
            [sgn * 0.014 * S, L.bowBaseY + L.bowH, 0]
        ];
        const archGeo = makeTaperedTube(archPts, [0.016 * S, 0.018 * S, 0.017 * S, 0.015 * S, 0.014 * S], 18, 8, {
            profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`key_bow_arch_${tag}`, archGeo, matMetal)));
        archGeo.dispose();

        // Outer ornamental scroll cusp
        const scrollPts = [
            [sgn * L.bowW * 0.48, L.bowBaseY + L.bowH * 0.34, 0],
            [sgn * L.bowW * 0.62, L.bowBaseY + L.bowH * 0.48, 0],
            [sgn * L.bowW * 0.52, L.bowBaseY + L.bowH * 0.68, 0]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.010 * S, 0.013 * S, 0.009 * S], 10, 8, { profile: 'round' });
        animGroup.add(makeMesh(`key_bow_scroll_${tag}`, scrollGeo, matTrim));
        scrollGeo.dispose();

        // Front & Back chunky brass rivets on bow shoulders
        const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const [zi, zDir] of [-1, 1].entries()) {
            const riv = makeMesh(`key_bow_rivet_${tag}_${zi + 1}`, rivetGeo, matTrim);
            riv.position.set(sgn * L.bowW * 0.48, L.bowBaseY + L.bowH * 0.50, zDir * 0.015 * S);
            animGroup.add(riv);
        }
        rivetGeo.dispose();
        void sideIdx;
    }

    // 5. Central Arcane Soul Crystal (core_pivot) nestled in lower bow arch
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.1 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.030 * S], [0.020 * S, 0], [0, 0.032 * S]
    ], 6)), 0.16);
    const crystalMesh = makeMesh('key_soul_crystal', crystalGeo, matGem, false);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(crystalMesh));
    crystalGeo.dispose();

    // 6. Hero Stylized Vinyl Skull Medallion in Upper Bow
    const craniumGeo = makeSmoothBlob(L.rSkull, {
        wSeg: 18, hSeg: 14, amp: 0.04, freq: 2.2, scaleX: 1.06, scaleY: 0.98, scaleZ: 0.92, seed: 17
    });
    const cranium = makeMesh('key_skull_cranium', craniumGeo, matBone);
    cranium.position.set(0, L.skullY, 0);
    animGroup.add(markNamedPart(cranium));
    craniumGeo.dispose();

    // Sculpted maxilla / upper jaw block
    const jawGeo = makeRoundedBox(L.rSkull * 1.10, L.rSkull * 0.56, L.rSkull * 0.92, 0.012 * S, 2, 2.4);
    const jaw = makeMesh('key_skull_maxilla', jawGeo, matBone);
    jaw.position.set(0, L.skullY - L.rSkull * 0.62, L.rSkull * 0.14);
    animGroup.add(jaw);
    jawGeo.dispose();

    // 4 chunky chibi skull teeth on front face
    const toothBlockGeo = makeRoundedBox(0.011 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const tx = (-1.5 + i) * 0.0135 * S;
        const st = makeMesh(`key_skull_tooth_${i + 1}`, toothBlockGeo, matBone);
        st.position.set(tx, L.skullY - L.rSkull * 0.88, L.rSkull * 0.44);
        animGroup.add(st);
    }
    toothBlockGeo.dispose();

    // Sculpted brow ridge + cheek arches + dark nasal cavity
    const browGeo = makeRoundedBox(L.rSkull * 1.48, 0.018 * S, 0.026 * S, 0.007 * S, 2, 2.3);
    const brow = makeMesh('key_skull_brow', browGeo, matBone);
    brow.position.set(0, L.skullY + L.rSkull * 0.24, L.rSkull * 0.68);
    animGroup.add(brow);
    browGeo.dispose();

    const noseGeo = makeBeveledExtrude([
        [0, 0.012 * S], [-0.009 * S, -0.010 * S], [0.009 * S, -0.010 * S]
    ], 0.012 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S });
    const nose = makeMesh('key_skull_nasal', noseGeo, matBoneDark);
    nose.position.set(0, L.skullY - L.rSkull * 0.28, L.rSkull * 0.72);
    animGroup.add(nose);
    noseGeo.dispose();

    // Dual Eye Sockets + Glowing Faceted Eye Gems
    const socketGeo = new THREE.SphereGeometry(0.017 * S, 12, 10);
    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0125 * S, 0)), 0.14);
    for (const [ei, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const sock = makeMesh(`key_skull_socket_${tag}`, socketGeo, matBoneDark);
        sock.position.set(sgn * L.rSkull * 0.42, L.skullY - L.rSkull * 0.02, L.rSkull * 0.68);
        sock.scale.set(1.05, 0.95, 0.65);
        animGroup.add(sock);

        const gem = makeMesh(`key_skull_eye_gem_${tag}`, eyeGemGeo, matGem, false);
        gem.position.set(sgn * L.rSkull * 0.42, L.skullY - L.rSkull * 0.02, L.rSkull * 0.78);
        animGroup.add(markNamedPart(gem));
        void ei;
    }
    socketGeo.dispose();
    eyeGemGeo.dispose();

    // Rear Circular Brass Rune Plate + Decal (back_34 polish)
    const backPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.044 * S, -0.008 * S], [0.046 * S, 0.006 * S], [0, 0.006 * S]
    ], 18));
    backPlateGeo.rotateX(Math.PI * 0.5);
    const backPlate = makeMesh('key_skull_backplate', backPlateGeo, matTrim);
    backPlate.position.set(0, L.skullY, -L.rSkull * 0.84);
    animGroup.add(markNamedPart(backPlate));
    backPlateGeo.dispose();

    mountSurfaceDecal('key_back_rune_decal', backPlate, matRuneDecal, [0.072 * S, 0.072 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 7. Crown Finial & Top Keyring Loop
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bowBaseY + L.bowH - 0.012 * S], [0.034 * S, L.bowBaseY + L.bowH - 0.012 * S],
        [0.040 * S, L.bowBaseY + L.bowH + 0.014 * S], [0.028 * S, L.bowBaseY + L.bowH + 0.018 * S],
        [0, L.bowBaseY + L.bowH + 0.016 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('key_crown_base', crownBandGeo, matTrim)));
    crownBandGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
    const crownGem = makeMesh('key_crown_gem', crownGemGeo, matGem, false);
    crownGem.position.set(0, L.bowBaseY + L.bowH + 0.026 * S, 0);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    // 8. Optional Asymmetric Swivel Ring & Skinned Velvet Ribbon Tassel
    if (L.hasChainTassel) {
        const ringPts = [];
        const rLoop = 0.028 * S;
        const loopX = -L.bowW * 0.54;
        const loopY = L.bowBaseY + L.bowH * 0.52;
        for (let k = 0; k <= 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([loopX - rLoop * 0.65 + Math.cos(a) * rLoop, loopY + Math.sin(a) * rLoop, 0]);
        }
        const loopGeo = makeTaperedTube(ringPts, 0.0065 * S, 16, 8, { closed: true });
        animGroup.add(markNamedPart(makeMesh('key_swivel_ring', loopGeo, matTrim)));
        loopGeo.dispose();

        const tasselAnchor = [loopX - rLoop * 1.45, loopY - rLoop * 0.55, 0];
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, tasselAnchor, {
            role: 'tassel_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        });

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S], [0.012 * S, 0.004 * S], [0.018 * S, -0.020 * S], [0, -0.022 * S]
        ], 12));
        tasselPivot.add(makeMesh('key_tassel_cap', capGeo, matTrim));
        capGeo.dispose();

        const ribbonLen = Math.min(0.22 * S, loopY - 0.10 * S);
        const ribbonPts = [
            [0, -0.016 * S, 0],
            [-0.012 * S, -ribbonLen * 0.35, -0.008 * S],
            [-0.006 * S, -ribbonLen * 0.72, 0.006 * S],
            [-0.018 * S, -ribbonLen, -0.004 * S]
        ];
        const tasselRig = makeSkinnedTube('key_tassel_ribbon', ribbonPts, [0.010 * S, 0.014 * S, 0.016 * S, 0.008 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 8
        });
        for (const b of tasselRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
            });
        }
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.gripMidY, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_skeleton_key_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}