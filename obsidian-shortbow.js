// Asset: obsidian_shortbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted volcanic-glass recurve shortbow with faceted limbs, glowing magma core, arrow rest, and optional shard fins & charm tassel.

export const meta = {
    id: 'obsidian_shortbow',
    name: 'Obsidian Shortbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'shortbow', 'obsidian', 'ranger', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.86, max: 1.22, step: 0.06 },
        hasObsidianBlades: { type: 'boolean', group: 'structure', default: true },
        hasCharmTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Recurve', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.04, hasObsidianBlades: true, hasCharmTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { rarity: 'rare', accentColor: '', bowHeight: 0.86, hasObsidianBlades: false, hasCharmTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Obsidian Warbow', values: { rarity: 'legendary', accentColor: '', bowHeight: 1.22, hasObsidianBlades: true, hasCharmTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Nightbow', values: { rarity: 'epic', accentColor: '#00E5FF', bowHeight: 1.08, hasObsidianBlades: true, hasCharmTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Razor Stalker', values: { rarity: 'epic', accentColor: '#FF9E2C', bowHeight: 0.96, hasObsidianBlades: true, hasCharmTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_arrow_quiver', 'obsidian_hunting_arrow', 'golden_vinyl_ranger', 'volcanic_obsidian_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 0.86, 1.22, 1.04);
    const hasObsidianBlades = options.hasObsidianBlades !== undefined ? Boolean(options.hasObsidianBlades) : true;
    const hasCharmTassel = options.hasCharmTassel !== undefined ? Boolean(options.hasCharmTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowHeight, hasObsidianBlades, hasCharmTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252B36', metal: '#8E99A8', core: '#323844', grip: '#4A3424', string: '#D8CCB8', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { obsidian: '#241F30', metal: '#9E82B8', core: '#2C2638', grip: '#3C2838', string: '#D4C8DC', tassel: '#7C3AED', glow: '#A855F7' },
        legendary: { obsidian: '#1E2026', metal: '#D4A24C', core: '#2E323B', grip: '#5A3A22', string: '#E2D4BC', tassel: '#C93B4B', glow: '#FF6B2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const L = strictLayout({
        S,
        halfH,
        gripLen: 0.21 * S,
        rGrip: 0.023 * S,
        riserThickX: 0.052 * S,
        riserFrontZ: 0.064 * S,
        limbThickX: 0.040 * S,
        tipY: halfH,
        tipZ: -0.156 * S,
        stringZ: -0.186 * S,
        rString: 0.0045 * S,
        arrowY: 0.052 * S,
        rRivet: 0.0085 * S
    });

    const matObsidian = makeMat('mat_bow_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.24, metalness: 0.22, hdrMetalness: 0.50,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_bow_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_bow_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_obsidian) matByName.mat_bow_obsidian.color.set(p.obsidian);
        if (matByName.mat_bow_metal) matByName.mat_bow_metal.color.set(p.metal);
        if (matByName.mat_bow_core) matByName.mat_bow_core.color.set(p.core);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.35);
            setNightEmissive(matByName.mat_bow_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'bow_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserPts = [
        [0.018 * S, -0.152 * S],
        [0.056 * S, -0.108 * S],
        [L.riserFrontZ, -0.025 * S],
        [L.riserFrontZ * 0.96, 0.032 * S],
        [0.044 * S, 0.046 * S],
        [0.044 * S, 0.072 * S],
        [0.062 * S, 0.105 * S],
        [0.028 * S, 0.160 * S],
        [-0.028 * S, 0.154 * S],
        [-0.016 * S, 0.088 * S],
        [-0.030 * S, 0.035 * S],
        [-0.024 * S, -0.095 * S],
        [-0.032 * S, -0.148 * S]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(riserPts, L.riserThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    })), 0.15);
    const riserMesh = markNamedPart(makeMesh('bow_riser_body', riserGeo, matCore));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    for (const sx of [-1, 1]) {
        const panelGeo = makeRecessedPanel(0.014 * S, 0.072 * S, 0.052 * S, 0.009 * S, 0.007 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const panel = makeMesh(`bow_riser_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matObsidian);
        panel.position.set(sx * (L.riserThickX * 0.5 + 0.003 * S), 0.116 * S, 0.012 * S);
        animGroup.add(panel);
        panelGeo.dispose();
    }

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.044 * S, 0.004 * S, 2, 2.4));
    const shelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matMetal));
    shelf.position.set(0.022 * S, L.arrowY - 0.010 * S, 0.038 * S);
    animGroup.add(shelf);
    shelfGeo.dispose();

    const sightGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 6, 14);
    const sightRing = makeMesh('bow_sight_ring', sightGeo, matMetal);
    sightRing.position.set(0.030 * S, L.arrowY + 0.018 * S, 0.046 * S);
    animGroup.add(sightRing);
    sightGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bow_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('bow_riser_crest', riserMesh, crestMat, [0.042 * S, 0.056 * S], {
        face: '+x', offsetUV: [0.004 * S, -0.068 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -0.006 * S, L.riserFrontZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.14);
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.030 * S, 0.004 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        const prong = makeMesh(`bow_core_prong_${sy > 0 ? 'u' : 'd'}`, prongGeo, matMetal);
        prong.position.set(0, -0.006 * S + sy * 0.028 * S, L.riserFrontZ + 0.004 * S);
        prong.rotation.x = sy * 0.24;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.12);

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'upper' : 'lower';
        const limbPtsRaw = [
            [0.026 * S, 0.132 * S],
            [-0.016 * S, 0.22 * L.halfH + 0.09 * S],
            [-0.105 * S, 0.56 * L.halfH],
            [-0.158 * S, 0.78 * L.halfH],
            [-0.138 * S, 0.96 * L.halfH],
            [L.tipZ + 0.014 * S, L.tipY],
            [L.tipZ - 0.016 * S, L.tipY - 0.022 * S],
            [-0.186 * S, 0.80 * L.halfH],
            [-0.146 * S, 0.54 * L.halfH],
            [-0.068 * S, 0.24 * L.halfH + 0.07 * S],
            [-0.026 * S, 0.132 * S]
        ];
        const limbPts = sy > 0
            ? limbPtsRaw
            : limbPtsRaw.slice().reverse().map(([u, v]) => [u, -v]);

        const limbGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(limbPts, L.limbThickX, 0.007 * S, {
            axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
        })), 0.16);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matObsidian));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX + 0.012 * S, 0.044 * S, 0.074 * S, 0.009 * S, 2, 2.5));
        const collar = makeMesh(`bow_collar_${tag}`, collarGeo, matMetal);
        collar.position.set(0, sy * 0.150 * S, -0.002 * S);
        collar.rotation.x = sy * 0.24;
        animGroup.add(collar);
        collarGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matObsidian);
            riv.position.set(sx * (L.riserThickX * 0.5 + 0.008 * S), sy * 0.150 * S, 0.004 * S);
            animGroup.add(riv);
        }

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbThickX + 0.012 * S, 0.030 * S, 0.056 * S, 0.007 * S, 2, 2.4));
        const band = makeMesh(`bow_mid_band_${tag}`, bandGeo, matMetal);
        band.position.set(0, sy * (0.55 * L.halfH), -0.125 * S);
        band.rotation.x = sy * 0.42;
        animGroup.add(band);
        bandGeo.dispose();

        const siyahGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbThickX * 0.88, 0.054 * S, 0.048 * S, 0.010 * S, 2, 2.4));
        const siyah = markNamedPart(makeMesh(`bow_siyah_${tag}`, siyahGeo, matMetal));
        siyah.position.set(0, sy * (L.tipY - 0.012 * S), L.tipZ - 0.012 * S);
        siyah.rotation.x = -sy * 0.28;
        animGroup.add(siyah);
        siyahGeo.dispose();

        const pip = makeMesh(`bow_tip_rune_${tag}`, pipGeo, matGem, false);
        pip.position.set(0, sy * (L.tipY - 0.016 * S), L.tipZ + 0.014 * S);
        animGroup.add(pip);

        if (hasObsidianBlades) {
            const finPtsRaw = [
                [-0.012 * S, 0.28 * L.halfH],
                [0.018 * S, 0.44 * L.halfH],
                [-0.048 * S, 0.72 * L.halfH],
                [-0.106 * S, 0.86 * L.halfH],
                [-0.148 * S, 0.74 * L.halfH],
                [-0.095 * S, 0.50 * L.halfH],
                [-0.045 * S, 0.28 * L.halfH]
            ];
            const finPts = sy > 0
                ? finPtsRaw
                : finPtsRaw.slice().reverse().map(([u, v]) => [u, -v]);
            const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, {
                axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
            })), 0.18);
            const fin = markNamedPart(makeMesh(`bow_obsidian_fin_${tag}`, finGeo, matObsidian));
            animGroup.add(fin);
            finGeo.dispose();

            const stud = makeMesh(`bow_fin_rune_${tag}`, pipGeo, matGem, false);
            stud.position.set(0, sy * (0.48 * L.halfH), -0.020 * S);
            animGroup.add(stud);
        }
    }
    rivetGeo.dispose();
    pipGeo.dispose();

    if (hasObsidianBlades) {
        const guardPts = [
            [0.044 * S, -0.125 * S],
            [0.102 * S, -0.088 * S],
            [0.112 * S, -0.010 * S],
            [0.086 * S, 0.022 * S],
            [0.046 * S, 0.016 * S],
            [0.084 * S, -0.018 * S],
            [0.076 * S, -0.074 * S],
            [0.034 * S, -0.104 * S]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(guardPts, 0.024 * S, 0.005 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
        })), 0.16);
        const knuckleGuard = markNamedPart(makeMesh('bow_knuckle_guard', guardGeo, matObsidian));
        animGroup.add(knuckleGuard);
        guardGeo.dispose();
    }

    const stringGeo = makeTaperedTube([
        [0, L.tipY - 0.014 * S, L.stringZ],
        [0, 0, L.stringZ],
        [0, -(L.tipY - 0.014 * S), L.stringZ]
    ], [L.rString, L.rString * 1.15, L.rString], 16, 8, { capEnds: true });
    const bowString = markNamedPart(makeMesh('bow_string', stringGeo, matString));
    animGroup.add(bowString);
    stringGeo.dispose();

    const servingGeo = makeLatheProfile([
        [0, -0.052 * S], [0.0085 * S, -0.048 * S], [0.0105 * S, -0.032 * S],
        [0.0105 * S, 0.032 * S], [0.0085 * S, 0.048 * S], [0, 0.052 * S]
    ], 10);
    const serving = makeMesh('bow_string_serving', servingGeo, matGrip);
    serving.position.set(0, 0.012 * S, L.stringZ);
    animGroup.add(serving);
    servingGeo.dispose();

    const nockBeadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const nockBead = makeMesh('bow_nock_bead', nockBeadGeo, matMetal);
    nockBead.position.set(0, L.arrowY, L.stringZ);
    animGroup.add(nockBead);
    nockBeadGeo.dispose();

    for (const sy of [1, -1]) {
        const silGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: sy > 0 ? 11 : 29 });
        const silencer = makeMesh(`bow_string_silencer_${sy > 0 ? 'u' : 'd'}`, silGeo, matGrip);
        silencer.position.set(0, sy * (L.tipY * 0.66), L.stringZ);
        animGroup.add(silencer);
        silGeo.dispose();
    }

    if (hasCharmTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const charmRing = makeMesh('bow_charm_ring', ringGeo, matMetal);
        charmRing.position.set(0, -0.156 * S, -0.020 * S);
        animGroup.add(charmRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.164 * S, -0.020 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_charm_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.018 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowY, L.riserFrontZ + 0.055 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}