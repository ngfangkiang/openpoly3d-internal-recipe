// Asset: wooden_greataxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi handcrafted hardwood greataxe with iron-banded socket, spiral leather two-handed grip, carved clan crests, amber sap core, and skinned tassel.
export const meta = {
    id: 'wooden_greataxe',
    name: 'Wooden Greataxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'greataxe', 'wooden', 'fantasy', 'dwarf', 'druid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodStyle: { type: 'select', group: 'style', default: 'oak_heartwood', options: ['oak_heartwood', 'ironwood_dark', 'elder_grove'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.14, min: 0.94, max: 1.34, step: 0.10 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.20, step: 0.08 },
        doubleBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heartwood Greataxe', values: { woodStyle: 'oak_heartwood', accentColor: '', shaftLength: 1.14, headScale: 1.0, doubleBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Woodsman Cleaver', values: { woodStyle: 'oak_heartwood', accentColor: '', shaftLength: 0.94, headScale: 0.84, doubleBit: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Titan Ironwood Axe', values: { woodStyle: 'ironwood_dark', accentColor: '', shaftLength: 1.34, headScale: 1.20, doubleBit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Elderwood', values: { woodStyle: 'elder_grove', accentColor: '#56E39F', shaftLength: 1.18, headScale: 1.06, doubleBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Bit Forge Poll', values: { woodStyle: 'ironwood_dark', accentColor: '#FF9E2C', shaftLength: 1.06, headScale: 1.12, doubleBit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_round_shield', 'carved_oak_warhammer', 'ranger_hunting_bow', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodStyle = pick(options.woodStyle, ['oak_heartwood', 'ironwood_dark', 'elder_grove'], 'oak_heartwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.94, 1.34, 1.14);
    const headScale = clamp(options.headScale, 0.84, 1.20, 1.0);
    const doubleBit = options.doubleBit !== undefined ? Boolean(options.doubleBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ woodStyle, accentColor, shaftLength, headScale, doubleBit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        oak_heartwood: { wood: '#9C6B3F', darkWood: '#633E20', edge: '#D2A66D', leather: '#4D301C', metal: '#C69648', iron: '#4B525C', tassel: '#3B8C5A', glow: '#FF9E2C' },
        ironwood_dark: { wood: '#6E4B32', darkWood: '#3F281A', edge: '#A8825C', leather: '#3A2318', metal: '#8A94A2', iron: '#353B45', tassel: '#C93B4B', glow: '#FF6B2B' },
        elder_grove: { wood: '#8B6A49', darkWood: '#523C28', edge: '#C9B382', leather: '#433022', metal: '#D4A24C', iron: '#47524C', tassel: '#2E7D5B', glow: '#56E39F' }
    };
    const pal = PALETTES[woodStyle] || PALETTES.oak_heartwood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hs = headScale * S;
    const headYVal = (shaftLength - 0.56) * S;
    const headSocketHVal = 0.175 * hs;
    const L = strictLayout({
        S,
        hs,
        shaftBotY: -0.38 * S,
        offhandY: -0.22 * S,
        headY: headYVal,
        shaftTopY: headYVal + 0.125 * hs,
        rShaft: 0.025 * S,
        rPommel: 0.044 * S,
        headThickX: 0.068 * hs,
        headSocketH: headSocketHVal,
        headSocketD: 0.126 * hs,
        coreY: headYVal + headSocketHVal * 0.5 + 0.052 * hs,
        tipY: headYVal + headSocketHVal * 0.5 + 0.118 * hs,
        doubleBit
    });

    const matWood = makeMat('mat_axe_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matDarkWood = makeMat('mat_axe_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.80, metalness: 0.02, microKind: 'bark', aoMode: 'warm' });
    const matEdge = makeMat('mat_axe_edge', 'wood_natural', { color: pal.edge, roughness: 0.44, metalness: 0.06, microKind: 'wood', aoMode: 'warm' });
    const matLeather = makeMat('mat_axe_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_axe_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_axe_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodStyle] || PALETTES.oak_heartwood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_dark_wood) matByName.mat_axe_dark_wood.color.set(p.darkWood);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_metal) matByName.mat_axe_metal.color.set(p.metal);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_core) {
            matByName.mat_axe_core.color.set(g);
            setDayEmissive(matByName.mat_axe_core, g, 0.32);
            setNightEmissive(matByName.mat_axe_core, g, 1.45);
        }
    });

    // 1. Sculpted hardwood haft (ergonomic swells, pommel flare, socket shoulder)
    const haftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY],
        [L.rPommel * 0.72, L.shaftBotY + 0.008 * S],
        [L.rPommel, L.shaftBotY + 0.036 * S],
        [L.rShaft * 0.90, L.shaftBotY + 0.082 * S],
        [L.rShaft * 1.06, L.offhandY],
        [L.rShaft * 0.92, L.offhandY + 0.11 * S],
        [L.rShaft * 1.10, 0],
        [L.rShaft * 0.94, 0.13 * S],
        [L.rShaft * 1.05, L.headY - 0.18 * S],
        [L.rShaft * 1.28, L.headY - 0.085 * hs],
        [L.rShaft * 1.34, L.headY + 0.06 * hs],
        [L.rShaft * 0.94, L.shaftTopY - 0.025 * hs],
        [0, L.shaftTopY]
    ], 14, [0.92, 1.0, 1.14]), 0.10);
    const haftMesh = markNamedPart(makeMesh('axe_wooden_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    // 2. Dual spiral leather grip wraps (primary grip at y = 0, offhand grip at L.offhandY)
    const mainWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.14, -0.088 * S, 0.088 * S, {
        turns: 5.5, samples: 44, thickness: 0.007 * S, width: 0.028 * S, embed: 0.003 * S, profile: 'strap'
    });
    const mainWrap = markNamedPart(makeMesh('axe_grip_wrap_main', mainWrapGeo, matLeather));
    animGroup.add(mainWrap);
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.09, L.offhandY - 0.072 * S, L.offhandY + 0.072 * S, {
        turns: 4.5, samples: 38, thickness: 0.0065 * S, width: 0.026 * S, embed: 0.003 * S, startDeg: 60, profile: 'strap'
    });
    const offWrap = markNamedPart(makeMesh('axe_grip_wrap_offhand', offWrapGeo, matLeather));
    animGroup.add(offWrap);
    offWrapGeo.dispose();

    // 3. Sculpted pommel cap and forged ferrule collars
    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY - 0.022 * S],
        [L.rPommel * 0.56, L.shaftBotY - 0.016 * S],
        [L.rPommel * 1.12, L.shaftBotY + 0.016 * S],
        [L.rPommel * 1.04, L.shaftBotY + 0.048 * S],
        [0, L.shaftBotY + 0.052 * S]
    ], 12, [0.95, 1.0, 1.12]), 0.14);
    animGroup.add(markNamedPart(makeMesh('axe_pommel_cap', pommelCapGeo, matMetal)));
    pommelCapGeo.dispose();

    const ferruleYList = [L.offhandY + 0.082 * S, -0.098 * S, 0.098 * S, L.headY - 0.112 * hs];
    for (let i = 0; i < ferruleYList.length; i++) {
        const fy = ferruleYList[i];
        const rF = i === 3 ? L.rShaft * 1.38 : L.rShaft * 1.24;
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.015 * S], [rF * 0.94, -0.014 * S], [rF, 0], [rF * 0.94, 0.014 * S], [0, 0.015 * S]
        ], 12, [0.95, 1.0, 1.14]), 0.12);
        const fMesh = makeMesh(`axe_ferrule_${i + 1}`, fGeo, i === 3 ? matIron : matMetal);
        fMesh.position.set(0, fy, 0);
        fMesh.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // 4. Chunky dark-wood & iron-banded axe eye socket
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 1.24, L.headSocketH, L.headSocketD, 0.014 * hs, 2, 2.5
    ), 0.12);
    const socketMesh = markNamedPart(makeMesh('axe_socket_core', socketGeo, matDarkWood));
    socketMesh.position.set(0, L.headY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const sy of [-1, 1]) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 1.36, 0.026 * hs, L.headSocketD * 1.08, 0.008 * hs, 2, 2.5
        ), 0.14);
        const bandMesh = makeMesh(`axe_socket_band_${sy > 0 ? 'top' : 'bot'}`, bandGeo, matIron);
        bandMesh.position.set(0, L.headY + sy * (L.headSocketH * 0.39), 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    // Diagonal handcrafted leather lashings crossing the socket neck
    const lashOffsetX = L.headThickX * 0.64;
    const lashOffsetZ = L.headSocketD * 0.51;
    for (const sx of [-1, 1]) {
        const lashGeo = makeTaperedTube([
            [sx * lashOffsetX, L.headY - L.headSocketH * 0.34, -lashOffsetZ],
            [sx * (lashOffsetX + 0.006 * hs), L.headY, 0],
            [sx * lashOffsetX, L.headY + L.headSocketH * 0.34, lashOffsetZ]
        ], 0.0075 * hs, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [sx, 0, 0] });
        animGroup.add(makeMesh(`axe_socket_lash_${sx > 0 ? 'l' : 'r'}`, lashGeo, matLeather));
        lashGeo.dispose();
    }

    // 5. Primary Front Wooden Axe Blade (+Z cutting edge) + hardened edge bevel + cheek brace
    const frontBodyPts = [
        [0.015 * hs, -0.072 * hs],
        [0.11 * hs, -0.105 * hs],
        [0.215 * hs, -0.215 * hs],
        [0.268 * hs, -0.135 * hs],
        [0.282 * hs, 0.0],
        [0.262 * hs, 0.135 * hs],
        [0.205 * hs, 0.195 * hs],
        [0.105 * hs, 0.095 * hs],
        [0.015 * hs, 0.072 * hs]
    ];
    const frontBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontBodyPts, L.headThickX * 0.88, 0.012 * hs, {
        axis: 'x', cornerRadius: 0.015 * hs, bevelSegments: 2
    }), 0.15);
    const frontBody = markNamedPart(makeMesh('axe_blade_body_front', frontBodyGeo, matWood));
    frontBody.position.set(0, L.headY, 0);
    animGroup.add(frontBody);
    frontBodyGeo.dispose();

    const frontEdgePts = [
        [0.175 * hs, -0.185 * hs],
        [0.225 * hs, -0.228 * hs],
        [0.296 * hs, -0.145 * hs],
        [0.318 * hs, 0.0],
        [0.290 * hs, 0.145 * hs],
        [0.215 * hs, 0.208 * hs],
        [0.172 * hs, 0.165 * hs],
        [0.225 * hs, 0.0]
    ];
    const frontEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontEdgePts, L.headThickX * 0.44, 0.009 * hs, {
        axis: 'x', cornerRadius: 0.010 * hs, bevelSegments: 2
    }), 0.18);
    const frontEdge = markNamedPart(makeMesh('axe_blade_edge_front', frontEdgeGeo, matEdge));
    frontEdge.position.set(0, L.headY, 0);
    animGroup.add(frontEdge);
    frontEdgeGeo.dispose();

    const frontBracePts = [
        [0.032 * hs, -0.062 * hs],
        [0.132 * hs, -0.092 * hs],
        [0.158 * hs, 0.0],
        [0.132 * hs, 0.088 * hs],
        [0.032 * hs, 0.062 * hs]
    ];
    const frontBraceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontBracePts, L.headThickX * 1.02, 0.007 * hs, {
        axis: 'x', cornerRadius: 0.008 * hs, bevelSegments: 2
    }), 0.14);
    const frontBrace = markNamedPart(makeMesh('axe_cheek_brace_front', frontBraceGeo, matDarkWood));
    frontBrace.position.set(0, L.headY, 0);
    animGroup.add(frontBrace);
    frontBraceGeo.dispose();

    // 6. Structure Knob: Double-Bit Rear Blade (-Z) vs Heavy Forge Hammer Poll
    const rivetGeo = new THREE.SphereGeometry(0.0115 * hs, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivF = makeMesh(`axe_rivet_f_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            rivF.position.set(sx * (L.headThickX * 0.52), L.headY + sy * 0.044 * hs, 0.102 * hs);
            animGroup.add(rivF);
        }
    }

    if (L.doubleBit) {
        const backBodyPts = [
            [-0.015 * hs, 0.072 * hs],
            [-0.105 * hs, 0.092 * hs],
            [-0.195 * hs, 0.182 * hs],
            [-0.248 * hs, 0.125 * hs],
            [-0.264 * hs, 0.0],
            [-0.250 * hs, -0.125 * hs],
            [-0.200 * hs, -0.195 * hs],
            [-0.105 * hs, -0.098 * hs],
            [-0.015 * hs, -0.072 * hs]
        ];
        const backBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backBodyPts, L.headThickX * 0.88, 0.012 * hs, {
            axis: 'x', cornerRadius: 0.015 * hs, bevelSegments: 2
        }), 0.15);
        const backBody = markNamedPart(makeMesh('axe_blade_body_back', backBodyGeo, matWood));
        backBody.position.set(0, L.headY, 0);
        animGroup.add(backBody);
        backBodyGeo.dispose();

        const backEdgePts = [
            [-0.165 * hs, 0.155 * hs],
            [-0.205 * hs, 0.194 * hs],
            [-0.276 * hs, 0.132 * hs],
            [-0.298 * hs, 0.0],
            [-0.278 * hs, -0.132 * hs],
            [-0.210 * hs, -0.208 * hs],
            [-0.165 * hs, -0.168 * hs],
            [-0.212 * hs, 0.0]
        ];
        const backEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backEdgePts, L.headThickX * 0.44, 0.009 * hs, {
            axis: 'x', cornerRadius: 0.010 * hs, bevelSegments: 2
        }), 0.18);
        const backEdge = markNamedPart(makeMesh('axe_blade_edge_back', backEdgeGeo, matEdge));
        backEdge.position.set(0, L.headY, 0);
        animGroup.add(backEdge);
        backEdgeGeo.dispose();

        const backBracePts = [
            [-0.032 * hs, 0.060 * hs],
            [-0.126 * hs, 0.084 * hs],
            [-0.150 * hs, 0.0],
            [-0.126 * hs, -0.086 * hs],
            [-0.032 * hs, -0.060 * hs]
        ];
        const backBraceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backBracePts, L.headThickX * 1.02, 0.007 * hs, {
            axis: 'x', cornerRadius: 0.008 * hs, bevelSegments: 2
        }), 0.14);
        const backBrace = markNamedPart(makeMesh('axe_cheek_brace_back', backBraceGeo, matDarkWood));
        backBrace.position.set(0, L.headY, 0);
        animGroup.add(backBrace);
        backBraceGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const rivB = makeMesh(`axe_rivet_b_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
                rivB.position.set(sx * (L.headThickX * 0.52), L.headY + sy * 0.042 * hs, -0.098 * hs);
                animGroup.add(rivB);
            }
        }
    } else {
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 1.06, 0.118 * hs, 0.105 * hs, 0.014 * hs, 2, 2.5
        ), 0.14);
        const pollMesh = markNamedPart(makeMesh('axe_rear_poll', pollGeo, matDarkWood));
        pollMesh.position.set(0, L.headY, -0.092 * hs);
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 0.94, 0.102 * hs, 0.042 * hs, 0.010 * hs, 2, 2.4
        ), 0.16);
        const capMesh = markNamedPart(makeMesh('axe_poll_cap', capGeo, matIron));
        capMesh.position.set(0, L.headY, -0.152 * hs);
        animGroup.add(capMesh);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const rivP = makeMesh(`axe_poll_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
            rivP.position.set(sx * (L.headThickX * 0.54), L.headY, -0.108 * hs);
            animGroup.add(rivP);
        }
    }
    rivetGeo.dispose();

    // 7. Carved wood-grain clan crest decals on both +X and -X socket cheeks
    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.quadraticCurveTo(w * 0.80, h * 0.42, w * 0.5, h * 0.86);
        ctx2d.quadraticCurveTo(w * 0.20, h * 0.42, w * 0.5, h * 0.14);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.darkWood;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('axe_crest_l', socketMesh, crestMat, [0.068 * hs, 0.068 * hs], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_crest_r', socketMesh, crestMat, [0.068 * hs, 0.068 * hs], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 8. Top wooden crown prongs & floating sap/rune energy core
    for (const sz of [-1, 1]) {
        const prongPts = [
            [sz * 0.016 * hs, 0],
            [sz * 0.044 * hs, 0.022 * hs],
            [sz * 0.048 * hs, 0.072 * hs],
            [sz * 0.028 * hs, 0.094 * hs],
            [sz * 0.014 * hs, 0.056 * hs]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.headThickX * 0.58, 0.006 * hs, {
            axis: 'x', cornerRadius: 0.006 * hs, bevelSegments: 2
        }), 0.14);
        const prong = makeMesh(`axe_crown_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matDarkWood);
        prong.position.set(0, L.headY + L.headSocketH * 0.44, 0);
        animGroup.add(prong);
        prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * hs, 0)), 0.16);
    corePivot.add(makeMesh('axe_sap_core_gem', gemGeo, matCore, false));
    gemGeo.dispose();

    // 9. Macro asymmetry: carved charm talisman hanging off upper-left collar
    const charmCordGeo = makeTaperedTube([
        [L.rShaft * 1.25, L.headY - 0.115 * hs, 0.012 * S],
        [L.rShaft * 1.68, L.headY - 0.165 * hs, 0.020 * S],
        [L.rShaft * 1.55, L.headY - 0.225 * hs, 0.016 * S]
    ], 0.0045 * S, 10, 6);
    animGroup.add(makeMesh('axe_charm_cord', charmCordGeo, matLeather));
    charmCordGeo.dispose();

    const charmBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
    const charmBead = makeMesh('axe_charm_bead', charmBeadGeo, matMetal);
    charmBead.position.set(L.rShaft * 1.55, L.headY - 0.232 * hs, 0.016 * S);
    animGroup.add(charmBead);
    charmBeadGeo.dispose();

    // 10. Pommel ring & 3-bone skinned cloth tassel
    if (roleProfile.enableTasselOrPlume !== false) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matMetal);
        pommelRing.position.set(0, L.shaftBotY - 0.026 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.shaftBotY - 0.034 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}