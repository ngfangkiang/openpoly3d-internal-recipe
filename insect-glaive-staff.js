// Asset: insect_glaive_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi Insect Glaive Staff with chitin thorax guard, spinning pheromone core, optional elytra wing-guards, and skinned stinger tassel.

export const meta = {
    id: 'insect_glaive_staff',
    name: 'Insect Glaive Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_staff', 'energy_core', 'kinsect_perch'],
    sceneTags: ['weapon', 'glaive', 'staff', 'insect', 'chitin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.74, min: 1.48, max: 1.96, step: 0.08 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.20, min: 0.15, max: 0.26, step: 0.02 },
        hasWingGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Scarab Glaive', values: { rarity: 'legendary', accentColor: '', staffLength: 1.74, bladeWidth: 0.20, hasWingGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Mantis Pike', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, bladeWidth: 0.15, hasWingGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Monarch Chitin Halberd', values: { rarity: 'legendary', accentColor: '', staffLength: 1.96, bladeWidth: 0.26, hasWingGuard: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Bioluminescent Swarm', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.78, bladeWidth: 0.22, hasWingGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stalker Carapace Lance', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.66, bladeWidth: 0.24, hasWingGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chitin_kinsect_drone', 'mantis_ranger_hero', 'scarab_elytra_wings', 'nectar_extract_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, wrapRibbonOnSurface, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.96, 1.74);
    const bladeWidth = clamp(options.bladeWidth, 0.15, 0.26, 0.20);
    const hasWingGuard = options.hasWingGuard !== undefined ? Boolean(options.hasWingGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, bladeWidth, hasWingGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chitin: '#2E6F52', blade: '#C6D4DC', brass: '#9CA8B6', core: '#28313A', grip: '#4D3320', wood: '#6B4829', tassel: '#3B8C5A', wing: '#7EE8C8', glow: '#38E89E' },
        epic: { chitin: '#543A78', blade: '#C2CCE0', brass: '#B58AD6', core: '#222434', grip: '#3A2738', wood: '#5A3A48', tassel: '#A371F7', wing: '#8AD8FF', glow: '#C864FF' },
        legendary: { chitin: '#255B66', blade: '#DCE6EE', brass: '#D4A24C', core: '#2A3038', grip: '#5A3A22', wood: '#724B28', tassel: '#C93B4B', wing: '#8FD3F4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = staffLength * S;
    const L = strictLayout({
        S,
        totalLen,
        rShaft: 0.023 * S,
        rGrip: 0.028 * S,
        rButt: 0.052 * S,
        rCore: 0.042 * S,
        rRing: 0.105 * S,
        offhandY: -0.205 * totalLen,
        shaftBotY: -0.355 * totalLen,
        stingerTipY: -0.445 * totalLen,
        shaftTopY: 0.285 * totalLen,
        thoraxY: 0.275 * totalLen,
        thoraxThickX: 0.072 * S,
        thoraxSpanZ: 0.24 * S,
        bladeBaseY: 0.275 * totalLen + 0.055 * S,
        bladeLen: 0.275 * totalLen,
        bladeW: bladeWidth * S,
        bladeThickX: 0.044 * S,
        tipY: 0.275 * totalLen + 0.055 * S + 0.275 * totalLen,
        perchY: 0.275 * totalLen - 0.055 * S,
        perchZ: -0.105 * S
    });

    const matChitin = makeMat('mat_glaive_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.34,
        clearcoat: 0.32, clearcoatRoughness: 0.26, microKind: 'scales'
    });
    const matBlade = makeMat('mat_glaive_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_glaive_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.27, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_glaive_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_glaive_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_glaive_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matTassel = makeMat('mat_glaive_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWingGlass = makeMat('mat_glaive_wing_glass', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matGem = makeMat('mat_glaive_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glaive_chitin) matByName.mat_glaive_chitin.color.set(p.chitin);
        if (matByName.mat_glaive_blade) matByName.mat_glaive_blade.color.set(p.blade);
        if (matByName.mat_glaive_brass) matByName.mat_glaive_brass.color.set(p.brass);
        if (matByName.mat_glaive_tassel) matByName.mat_glaive_tassel.color.set(p.tassel);
        if (matByName.mat_glaive_wing_glass) matByName.mat_glaive_wing_glass.color.set(p.wing);
        if (matByName.mat_glaive_gem) {
            matByName.mat_glaive_gem.color.set(g);
            setDayEmissive(matByName.mat_glaive_gem, g, 0.36);
            setNightEmissive(matByName.mat_glaive_gem, g, 1.50);
        }
    });

    // 1. Continuous segmented insect-carapace pole & twin leather grips (grip center locked at [0, 0, 0])
    const shaftPairs = [
        [0, L.shaftBotY - 0.02 * S],
        [L.rShaft * 1.18, L.shaftBotY],
        [L.rShaft * 0.96, L.offhandY - 0.11 * S],
        [L.rShaft * 1.05, L.offhandY],
        [L.rShaft * 0.92, -0.15 * S],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 0.96, 0.15 * S],
        [L.rShaft * 1.12, L.shaftTopY - 0.08 * S],
        [L.rShaft * 1.38, L.shaftTopY + 0.02 * S],
        [0, L.shaftTopY + 0.03 * S]
    ];
    const shaftGeo = makeLatheProfile(shaftPairs, 14, [1.0, 1.0, 1.08]);
    animGroup.add(markNamedPart(makeMesh('glaive_shaft_core', shaftGeo, matWood)));
    shaftGeo.dispose();

    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip, -0.125 * S, 0.125 * S, {
        turns: 5.5, samples: 44, thickness: 0.008 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('glaive_grip_main_wrap', mainWrapGeo, matGrip)));
    mainWrapGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rGrip * 0.96, L.offhandY - 0.10 * S, L.offhandY + 0.10 * S, {
        turns: 4.5, samples: 36, thickness: 0.007 * S, width: 0.022 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('glaive_grip_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const collarYs = [
        { name: 'collar_main_top', y: 0.135 * S, r: L.rGrip * 1.32, h: 0.036 * S },
        { name: 'collar_main_bot', y: -0.135 * S, r: L.rGrip * 1.28, h: 0.034 * S },
        { name: 'collar_off_top', y: L.offhandY + 0.108 * S, r: L.rGrip * 1.24, h: 0.030 * S },
        { name: 'collar_off_bot', y: L.offhandY - 0.108 * S, r: L.rGrip * 1.24, h: 0.030 * S },
        { name: 'collar_upper_chitin', y: L.thoraxY - 0.12 * S, r: L.rShaft * 1.65, h: 0.052 * S }
    ];
    for (const c of collarYs) {
        const hh = c.h * 0.5;
        const cGeo = makeLatheProfile([
            [0, -hh], [c.r * 0.85, -hh], [c.r, -hh * 0.45],
            [c.r * 1.08, 0], [c.r, hh * 0.45], [c.r * 0.85, hh], [0, hh]
        ], 14, [1.0, 1.0, 1.12]);
        const cMesh = makeMesh(c.name, cGeo, c.name === 'collar_upper_chitin' ? matChitin : matBrass);
        cMesh.position.set(0, c.y, 0);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // 2. Rear pheromone stinger counterweight & skinned silk tassel (-Y end)
    const buttBulbH = L.shaftBotY - L.stingerTipY;
    const buttGeo = makeLatheProfile([
        [0, 0], [L.rButt * 0.22, buttBulbH * 0.16], [L.rButt * 0.68, buttBulbH * 0.42],
        [L.rButt, buttBulbH * 0.68], [L.rButt * 0.92, buttBulbH * 0.88], [L.rShaft * 1.35, buttBulbH], [0, buttBulbH]
    ], 14, [0.92, 1.0, 1.14]);
    const buttMesh = markNamedPart(makeMesh('glaive_stinger_bulb', buttGeo, matChitin));
    buttMesh.position.set(0, L.stingerTipY, 0);
    animGroup.add(buttMesh);
    buttGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rButt * 0.52, 0)));
    const buttGem = makeMesh('glaive_stinger_vial', buttGemGeo, matGem, false);
    buttGem.scale.set(0.75, 1.35, 0.95);
    buttGem.position.set(0, L.stingerTipY + buttBulbH * 0.56, L.rButt * 0.62);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    const buttFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.02 * S], [0.068 * S, 0.055 * S], [0.052 * S, 0.115 * S], [0.012 * S, 0.135 * S], [-0.015 * S, 0.09 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`glaive_stinger_fin_${sz > 0 ? 'f' : 'b'}`, buttFinGeo, matBrass);
        fin.position.set(0, L.stingerTipY + 0.018 * S, 0);
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    buttFinGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('glaive_stinger_ring', ringGeo, matBrass);
    pommelRing.position.set(0, L.stingerTipY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.stingerTipY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('glaive_stinger_tassel', [
        [0, 0, 0], [0.008 * S, -0.065 * S, -0.012 * S], [0.014 * S, -0.140 * S, -0.018 * S]
    ], [0.015 * S, 0.024 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Sculpted chitin thorax guard, mandible prongs & scarab guild crest decal
    const hz = L.thoraxSpanZ * 0.5;
    const thoraxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hz * 0.92, -0.048 * S], [-hz * 0.45, -0.072 * S], [hz * 0.48, -0.068 * S],
        [hz, -0.022 * S], [hz * 1.08, 0.036 * S], [hz * 0.62, 0.072 * S],
        [0, 0.088 * S], [-hz * 0.64, 0.066 * S], [-hz * 1.02, 0.018 * S]
    ], L.thoraxThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const thoraxMesh = markNamedPart(makeMesh('glaive_thorax_guard', thoraxGeo, matChitin));
    thoraxMesh.position.set(0, L.thoraxY, 0);
    animGroup.add(thoraxMesh);
    thoraxGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thoraxThickX * 0.88, 0.115 * S, L.bladeW * 0.92, 0.014 * S, 2, 2.5));
    const cradleMesh = markNamedPart(makeMesh('glaive_blade_cradle', cradleGeo, matCore));
    cradleMesh.position.set(0, L.thoraxY + 0.068 * S, 0.012 * S);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const mandibleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.02 * S], [0.078 * S, -0.015 * S], [0.105 * S, 0.042 * S],
        [0.068 * S, 0.095 * S], [0.042 * S, 0.048 * S], [0.015 * S, 0.028 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const mand = makeMesh(`glaive_mandible_${sx > 0 ? 'l' : 'r'}`, mandibleGeo, matBrass);
        mand.position.set(sx * (L.thoraxThickX * 0.44), L.thoraxY + 0.026 * S, hz * 0.48);
        mand.rotation.y = sx * 0.24;
        animGroup.add(mand);
    }
    mandibleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`thorax_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.thoraxThickX * 0.50), L.thoraxY - 0.012 * S, sz * (hz * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_glaive_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.54, w * 0.15, h * 0.24, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 7;
        for (const s of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.42);
            ctx2d.quadraticCurveTo(w * (0.5 + s * 0.30), h * 0.26, w * (0.5 + s * 0.24), h * 0.64);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('glaive_crest_l', thoraxMesh, crestMat, [0.088 * S, 0.088 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('glaive_crest_r', thoraxMesh, crestMat, [0.088 * S, 0.088 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Spinning pheromone energy core (core_pivot) & asymmetric Kinsect Perch
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.thoraxY + 0.018 * S, hz * 0.12], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('glaive_pheromone_core', coreGeo, matGem, false));
    coreGeo.dispose();

    const perchLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.034 * S, 0.095 * S, 0.009 * S, 2, 2.4));
    const perchLug = markNamedPart(makeMesh('glaive_kinsect_perch_lug', perchLugGeo, matBrass));
    perchLug.position.set(0, L.perchY, L.perchZ * 0.62);
    animGroup.add(perchLug);
    perchLugGeo.dispose();

    animGroup.add(makeStrutBetween('glaive_perch_strut', [0, L.perchY - 0.035 * S, -L.rShaft * 0.8], [0, L.perchY, L.perchZ * 0.86], 0.010 * S, matCore, { embed: 0.012 * S }));

    // 5. Optional Elytra Wing-Guards & Rotating Pheromone Halo Ring (structure knob)
    if (hasWingGuard) {
        const wingFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.042 * S, 0.085 * S], [0.135 * S, 0.215 * S],
            [0.092 * S, 0.245 * S], [0.022 * S, 0.145 * S], [-0.014 * S, 0.032 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const wingVeinGeo = makeBeveledExtrude([
            [0.016 * S, 0.045 * S], [0.048 * S, 0.105 * S], [0.112 * S, 0.205 * S],
            [0.082 * S, 0.222 * S], [0.026 * S, 0.132 * S]
        ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 });

        for (const sx of [-1, 1]) {
            const elytra = markNamedPart(makeMesh(`glaive_elytra_guard_${sx > 0 ? 'l' : 'r'}`, wingFrameGeo, matChitin));
            elytra.position.set(sx * (L.thoraxThickX * 0.42), L.thoraxY + 0.024 * S, -hz * 0.36);
            elytra.rotation.set(0.18, Math.PI + sx * 0.36, sx * -0.26);
            animGroup.add(elytra);

            const inlay = makeMesh(`glaive_elytra_glass_${sx > 0 ? 'l' : 'r'}`, wingVeinGeo, matWingGlass, false);
            inlay.position.set(sx * (L.thoraxThickX * 0.46), L.thoraxY + 0.026 * S, -hz * 0.36);
            inlay.rotation.set(0.18, Math.PI + sx * 0.36, sx * -0.26);
            animGroup.add(inlay);
        }
        wingFrameGeo.dispose();
        wingVeinGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.thoraxY - 0.12 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 24);
        const haloMesh = makeMesh('glaive_pheromone_halo', haloGeo, matBrass);
        haloMesh.rotation.x = Math.PI * 0.5;
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const node = makeMesh(`glaive_halo_node_${i}`, nodeGeo, matGem, false);
            node.position.set(Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing);
            ringPivot.add(node);
        }
        nodeGeo.dispose();

        const perchBarGeo = makeTaperedTube([
            [-0.045 * S, L.perchY + 0.012 * S, L.perchZ],
            [0, L.perchY + 0.020 * S, L.perchZ - 0.014 * S],
            [0.045 * S, L.perchY + 0.012 * S, L.perchZ]
        ], [0.009 * S, 0.012 * S, 0.009 * S], 12, 8);
        animGroup.add(makeMesh('glaive_perch_cradle_bar', perchBarGeo, matBrass));
        perchBarGeo.dispose();
    }

    // 6. Curved Mantis-Wing Glaive Blade, Dark Spine Fuller & Pheromone Vein (+Y tip, +Z cutting edge)
    const bw = L.bladeW;
    const bl = L.bladeLen;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.34, 0],
        [bw * 0.38, 0.015 * S],
        [bw * 0.64, bl * 0.28],
        [bw * 0.72, bl * 0.58],
        [bw * 0.44, bl * 0.84],
        [bw * 0.06, bl],
        [-bw * 0.24, bl * 0.78],
        [-bw * 0.16, bl * 0.52],
        [-bw * 0.46, bl * 0.38],
        [-bw * 0.28, bl * 0.20]
    ], L.bladeThickX, 0.013 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('glaive_main_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bw * 0.36, -0.01 * S],
        [-bw * 0.08, 0.01 * S],
        [-bw * 0.04, bl * 0.64],
        [-bw * 0.20, bl * 0.72],
        [-bw * 0.42, bl * 0.36]
    ], L.bladeThickX * 1.18, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.12);
    const spineMesh = markNamedPart(makeMesh('glaive_blade_spine', spineGeo, matCore));
    spineMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const fullerGeo = makeRecessedPanel(L.bladeThickX * 1.24, bl * 0.36, bw * 0.22, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: '+x' });
    const fullerMesh = makeMesh('glaive_blade_fuller', fullerGeo, matChitin);
    fullerMesh.position.set(0, L.bladeBaseY + bl * 0.36, bw * 0.14);
    animGroup.add(fullerMesh);
    fullerGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const veinGeo = makeTaperedTube([
            [0, L.bladeBaseY + bl * 0.10, bw * 0.06],
            [0, L.bladeBaseY + bl * 0.38, bw * 0.18],
            [0, L.bladeBaseY + bl * 0.70, bw * 0.14]
        ], [0.009 * S, 0.012 * S, 0.006 * S], 12, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [1, 0, 0] });
        for (const sx of [-1, 1]) {
            const vein = makeMesh(`glaive_blade_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false);
            vein.position.x = sx * (L.bladeThickX * 0.46);
            animGroup.add(vein);
        }
        veinGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('familiar_perch', animGroup, [0, L.perchY + 0.025 * S, L.perchZ], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_glaive_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([thoraxMesh, bladeMesh], { name: 'col_glaive_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}