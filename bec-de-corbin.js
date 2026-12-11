// Asset: bec_de_corbin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed medieval polehammer featuring crow's-beak fluke (+Z), 4-prong hammer (-Z), awl-spike (+Y), and skinned pennon tassel.
// Rig: handheld_showcase (grip-center locked at [0,0,0], core_pivot + tassel_pivot 3-bone chain).

export const meta = {
    id: 'bec_de_corbin',
    name: 'Bec de Corbin Polehammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'polearm', 'bec_de_corbin', 'warhammer', 'medieval', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.12, max: 1.60, step: 0.08 },
        beakSpan: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.04 },
        hasRondelGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Crow-Beak', values: { rarity: 'legendary', accentColor: '', haftLength: 1.36, beakSpan: 0.38, hasRondelGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Polehammer', values: { rarity: 'rare', accentColor: '', haftLength: 1.12, beakSpan: 0.30, hasRondelGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Tournament Bec', values: { rarity: 'legendary', accentColor: '', haftLength: 1.60, beakSpan: 0.48, hasRondelGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Vigil', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 1.44, beakSpan: 0.40, hasRondelGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Breaker', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 1.28, beakSpan: 0.46, hasRondelGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_halberd', 'knights_lucerne_hammer', 'aegis_kite_shield', 'armory_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 1.12, 1.60, 1.36);
    const beakSpan = clamp(options.beakSpan, 0.30, 0.48, 0.38);
    const hasRondelGuard = options.hasRondelGuard !== undefined ? Boolean(options.hasRondelGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, beakSpan, hasRondelGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#C2CEDB', iron: '#3A424D', brass: '#98A4B2', wood: '#7D5434', grip: '#4A3121', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#BAC6DA', iron: '#2A2D3A', brass: '#68548A', wood: '#5B3E2E', grip: '#392836', tassel: '#8E5CE6', glow: '#A371F7' },
        legendary: { steel: '#DCE4EC', iron: '#38404A', brass: '#D4A24C', wood: '#8A5B36', grip: '#523420', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftLen = haftLength * S;
    const spanLen = beakSpan * S;
    const yBot = -haftLen * 0.42;
    const yTop = haftLen * 0.58;
    const yHead = yTop - 0.045 * S;
    const headH = 0.172 * S;
    const coreY = yHead + headH * 0.66;
    const topSpikeBaseY = coreY + 0.048 * S;
    const topSpikeLen = 0.29 * S;

    const L = strictLayout({
        S,
        haftLen,
        spanLen,
        yBot,
        yTop,
        yHead,
        rShaft: 0.023 * S,
        rFerrule: 0.030 * S,
        rRondel: 0.086 * S,
        rRivet: 0.0085 * S,
        headW: 0.084 * S,
        headH,
        headD: 0.094 * S,
        beakReach: spanLen * 0.59,
        hammerReach: spanLen * 0.41,
        langetLen: 0.27 * S,
        coreY,
        topSpikeBaseY,
        topSpikeLen,
        buttSpikeLen: 0.115 * S,
        offhandY: -0.31 * S,
        rondelY: 0.23 * S,
        hasRondelGuard
    });

    const matSteel = makeMat('mat_bec_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_bec_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bec_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_bec_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_bec_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_bec_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bec_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bec_steel) matByName.mat_bec_steel.color.set(p.steel);
        if (matByName.mat_bec_iron) matByName.mat_bec_iron.color.set(p.iron);
        if (matByName.mat_bec_brass) matByName.mat_bec_brass.color.set(p.brass);
        if (matByName.mat_bec_wood) matByName.mat_bec_wood.color.set(p.wood);
        if (matByName.mat_bec_grip) matByName.mat_bec_grip.color.set(p.grip);
        if (matByName.mat_bec_tassel) matByName.mat_bec_tassel.color.set(p.tassel);
        if (matByName.mat_bec_gem) {
            matByName.mat_bec_gem.color.set(g);
            setDayEmissive(matByName.mat_bec_gem, g, 0.35);
            setNightEmissive(matByName.mat_bec_gem, g, 1.45);
        }
    });

    // 1. Hardwood Polearm Haft & Ergonomic Leather Wraps
    const haftGeo = makeLatheProfile([
        [0, L.yBot],
        [L.rShaft * 0.90, L.yBot],
        [L.rShaft * 0.96, L.offhandY],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 1.02, L.yHead - L.headH * 0.45],
        [L.rShaft * 1.08, L.yHead],
        [0, L.yHead]
    ], 12);
    const haftMesh = markNamedPart(makeMesh('pole_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.05, -0.125 * S, 0.125 * S, {
        turns: 5, samples: 44, width: 0.036 * S, thickness: 0.008 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_wrap_primary', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 0.98, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 4, samples: 36, width: 0.034 * S, thickness: 0.0075 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('grip_wrap_offhand', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rFerrule * 0.94, -0.015 * S], [L.rFerrule * 1.06, -0.005 * S],
        [L.rFerrule * 1.06, 0.005 * S], [L.rFerrule * 0.94, 0.015 * S], [0, 0.015 * S]
    ], 12), 0.12);
    for (const [idx, fy] of [0.132 * S, -0.132 * S, L.offhandY + 0.102 * S, L.offhandY - 0.102 * S].entries()) {
        const fer = makeMesh(`grip_ferrule_${idx + 1}`, ferruleGeo, matBrass);
        fer.position.set(0, fy, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // 2. Butt-Cap Counterweight Socket & Spike (-Y)
    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.075 * S], [L.rShaft * 0.72, -0.075 * S], [L.rFerrule * 1.18, -0.035 * S],
        [L.rFerrule * 1.05, 0.025 * S], [L.rShaft * 1.06, 0.055 * S], [0, 0.055 * S]
    ], 12), 0.12);
    const buttCap = markNamedPart(makeMesh('butt_cap_socket', buttCapGeo, matIron));
    buttCap.position.set(0, L.yBot + 0.01 * S, 0);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.buttSpikeLen, 0.036 * S, 0.044 * S, 0.032 * S, 0.34), 0.14);
    const buttSpike = markNamedPart(makeMesh('butt_counterweight_spike', buttSpikeGeo, matSteel));
    buttSpike.position.set(0, L.yBot - 0.055 * S, 0);
    buttSpike.rotation.x = Math.PI;
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    // 3. Optional Flanged Rondel Hand-Guard (Structure Knob)
    if (L.hasRondelGuard) {
        const rondelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.020 * S], [L.rFerrule * 1.12, -0.020 * S], [L.rRondel * 0.92, -0.011 * S],
            [L.rRondel, -0.004 * S], [L.rRondel, 0.008 * S], [L.rRondel * 0.88, 0.014 * S],
            [L.rFerrule * 1.14, 0.022 * S], [0, 0.022 * S]
        ], 12), 0.14);
        const rondelDisc = markNamedPart(makeMesh('rondel_hand_guard', rondelGeo, matIron));
        rondelDisc.position.set(0, L.rondelY, 0);
        animGroup.add(rondelDisc);
        rondelGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRondel * 0.90, -0.009 * S], [L.rRondel * 1.07, -0.006 * S],
            [L.rRondel * 1.07, 0.009 * S], [L.rRondel * 0.90, 0.012 * S]
        ], 12), 0.12);
        const rondelRim = makeMesh('rondel_brass_rim', rimGeo, matBrass);
        rondelRim.position.set(0, L.rondelY, 0);
        animGroup.add(rondelRim);
        rimGeo.dispose();

        const studGeo = new THREE.SphereGeometry(L.rRivet * 1.05, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const stud = makeMesh(`rondel_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.cos(ang) * L.rRondel * 0.64, L.rondelY + 0.014 * S, Math.sin(ang) * L.rRondel * 0.64);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // 4. Forged Head Socket Housing, Collars & Riveted Langets
    const headSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.014 * S, 2, 2.45), 0.14);
    const headSocket = markNamedPart(makeMesh('head_socket_housing', headSocketGeo, matIron));
    headSocket.position.set(0, L.yHead, 0);
    animGroup.add(headSocket);
    headSocketGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaft * 1.48, -0.022 * S], [L.headW * 0.58, -0.008 * S],
        [L.headW * 0.60, 0.014 * S], [L.headW * 0.52, 0.022 * S], [0, 0.022 * S]
    ], 12), 0.12);
    const collarLo = makeMesh('head_collar_lower', neckCollarGeo, matBrass);
    collarLo.position.set(0, L.yHead - L.headH * 0.50, 0);
    animGroup.add(collarLo);
    const collarHi = makeMesh('head_collar_upper', neckCollarGeo, matBrass);
    collarHi.position.set(0, L.yHead + L.headH * 0.48, 0);
    collarHi.rotation.x = Math.PI;
    animGroup.add(collarHi);
    neckCollarGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, L.langetLen, 0.032 * S, 0.004 * S, 2, 2.35), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const langetCenterY = L.yHead - L.headH * 0.46 - L.langetLen * 0.44;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strap = markNamedPart(makeMesh(`langet_strap_${tag}`, langetGeo, matSteel));
        strap.position.set(sx * (L.rShaft + 0.002 * S), langetCenterY, 0);
        animGroup.add(strap);
        for (let i = 0; i < 3; i++) {
            const ry = langetCenterY + L.langetLen * (0.30 - i * 0.30);
            const riv = makeMesh(`langet_rivet_${tag}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rShaft + 0.0085 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();
    rivetGeo.dispose();

    // 5. Signature Crow's-Beak Fluke (+Z) with Reinforced Spine & Brass Root Collar
    const br = L.beakReach;
    const beakPts = [
        [0.015 * S, 0.056 * S],
        [br * 0.36, 0.052 * S],
        [br * 0.68, 0.030 * S],
        [br * 0.90, -0.006 * S],
        [br, -0.048 * S],
        [br * 0.84, -0.056 * S],
        [br * 0.56, -0.022 * S],
        [br * 0.28, -0.026 * S],
        [0.015 * S, -0.048 * S]
    ];
    const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakPts, L.headW * 0.54, 0.010 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.16);
    const beakMesh = markNamedPart(makeMesh('crows_beak_fluke', beakGeo, matSteel));
    beakMesh.position.set(0, L.yHead + 0.006 * S, 0);
    animGroup.add(beakMesh);
    beakGeo.dispose();

    const beakRibPts = [
        [0.025 * S, 0.036 * S],
        [br * 0.42, 0.030 * S],
        [br * 0.72, 0.006 * S],
        [br * 0.60, -0.012 * S],
        [br * 0.30, -0.006 * S],
        [0.025 * S, -0.022 * S]
    ];
    const beakRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakRibPts, 0.012 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.12);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`beak_spine_rib_${sx > 0 ? 'l' : 'r'}`, beakRibGeo, matIron);
        rib.position.set(sx * (L.headW * 0.28), L.yHead + 0.006 * S, 0);
        animGroup.add(rib);
    }
    beakRibGeo.dispose();

    const beakCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.76, 0.118 * S, 0.030 * S, 0.008 * S, 2, 2.4), 0.12);
    const beakCollar = makeMesh('beak_root_collar', beakCollarGeo, matBrass);
    beakCollar.position.set(0, L.yHead + 0.004 * S, L.headD * 0.48);
    animGroup.add(beakCollar);
    beakCollarGeo.dispose();

    // 6. Heavy 4-Prong War Hammer Head (-Z)
    const hr = L.hammerReach;
    const hammerPts = [
        [-0.015 * S, 0.044 * S],
        [-hr * 0.45, 0.036 * S],
        [-hr * 0.72, 0.056 * S],
        [-hr * 0.90, 0.054 * S],
        [-hr * 0.90, -0.054 * S],
        [-hr * 0.72, -0.056 * S],
        [-hr * 0.45, -0.036 * S],
        [-0.015 * S, -0.044 * S]
    ];
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hammerPts, L.headW * 0.86, 0.010 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);
    const hammerMesh = markNamedPart(makeMesh('war_hammer_head', hammerGeo, matSteel));
    hammerMesh.position.set(0, L.yHead, 0);
    animGroup.add(hammerMesh);
    hammerGeo.dispose();

    const hammerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.96, 0.094 * S, 0.028 * S, 0.008 * S, 2, 2.4), 0.12);
    const hammerCollar = makeMesh('hammer_neck_collar', hammerCollarGeo, matBrass);
    hammerCollar.position.set(0, L.yHead, -L.headD * 0.56);
    animGroup.add(hammerCollar);
    hammerCollarGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.016 * S, -0.008 * S], [0.014 * S, 0.008 * S],
        [0.006 * S, 0.028 * S], [0, 0.030 * S]
    ], 6), 0.16);
    const prongFaceZ = -hr * 0.88;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const prong = makeMesh(`hammer_prong_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, prongGeo, matIron);
            prong.position.set(sx * 0.022 * S, L.yHead + sy * 0.024 * S, prongFaceZ);
            prong.rotation.x = -Math.PI * 0.5;
            animGroup.add(prong);
        }
    }
    prongGeo.dispose();

    // 7. Heraldic Cheek Decals (+X / -X Faces of Head Socket)
    const crestMat = makeCanvasDecal('mat_bec_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.15);
        ctx2d.lineTo(w * 0.76, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.24, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('head_crest_l', headSocket, crestMat, [0.056 * S, 0.092 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('head_crest_r', headSocket, crestMat, [0.056 * S, 0.092 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Relic Lantern Cradle (core_pivot) & Top Thrusting Awl-Spike (+Y)
    const cradleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.042 * S, -0.012 * S], [0.048 * S, 0], [0.036 * S, 0.014 * S], [0, 0.014 * S]
    ], 8), 0.14);
    const cradleCap = makeMesh('top_spike_plinth', cradleCapGeo, matBrass);
    cradleCap.position.set(0, L.topSpikeBaseY, 0);
    animGroup.add(cradleCap);
    cradleCapGeo.dispose();

    const cradleBotY = L.yHead + L.headH * 0.48;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang) * 0.034 * S;
        const cz = Math.sin(ang) * 0.034 * S;
        makeStrutBetween(`core_cage_strut_${i + 1}`, [cx, cradleBotY, cz], [cx * 0.92, L.topSpikeBaseY, cz * 0.92], 0.006 * S, matBrass, {
            embed: 0.008 * S, radialSeg: 6, parent: animGroup
        });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const topSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.topSpikeLen, 0.056 * S, 0.066 * S, 0.044 * S, 0.30), 0.16);
    const topSpike = markNamedPart(makeMesh('top_awl_spike', topSpikeGeo, matSteel));
    topSpike.position.set(0, L.topSpikeBaseY + 0.006 * S, 0);
    animGroup.add(topSpike);
    topSpikeGeo.dispose();

    // 9. Skinned Heraldic Collar Tassel (tassel_pivot -> tassel_1..3_bone)
    const ringY = L.yHead - L.headH * 0.54;
    const ringZ = -(L.rShaft + 0.022 * S);
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const tasselRing = makeMesh('collar_tassel_ring', ringGeo, matBrass);
    tasselRing.position.set(0, ringY, ringZ);
    tasselRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - 0.008 * S, ringZ - 0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.068 * S, -0.018 * S],
        [0.012 * S, -0.142 * S, -0.032 * S]
    ], [0.014 * S, 0.024 * S, 0.009 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        });
    }

    // 10. Strongly-Bound Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.topSpikeBaseY + 0.006 * S + L.topSpikeLen, 0], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, { name: 'col_bec_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([headSocket, beakMesh, hammerMesh], { name: 'col_bec_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}