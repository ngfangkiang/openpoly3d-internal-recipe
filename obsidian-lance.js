// Asset: obsidian_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Faceted volcanic obsidian jousting lance with conical vamplate, spinning magma core, and skinned pennant tassel.

export const meta = {
    id: 'obsidian_lance',
    name: 'Obsidian Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'polearm', 'obsidian', 'volcanic', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.30, step: 0.05 },
        vamplateRadius: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasGuardFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Obsidian Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.05, vamplateRadius: 0.16, hasGuardFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Jousting Pike', values: { rarity: 'rare', accentColor: '', lanceLength: 0.80, vamplateRadius: 0.12, hasGuardFins: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Cataclysm Greatlance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.30, vamplateRadius: 0.22, hasGuardFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Molten Night Lance', values: { rarity: 'epic', accentColor: '#FF4500', lanceLength: 1.10, vamplateRadius: 0.18, hasGuardFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tourney Striker', values: { rarity: 'epic', accentColor: '#A371F7', lanceLength: 0.95, vamplateRadius: 0.20, hasGuardFins: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_tower_shield', 'volcanic_plate_knight', 'magma_crystal_helm', 'obsidian_war_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.80, 1.30, 1.05);
    const vamplateRadius = clamp(options.vamplateRadius, 0.12, 0.22, 0.16);
    const hasGuardFins = options.hasGuardFins !== undefined ? Boolean(options.hasGuardFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, vamplateRadius, hasGuardFins, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252936', trim: '#8E9AA8', core: '#343A46', grip: '#3F2D22', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { obsidian: '#221C30', trim: '#745E96', core: '#2A2538', grip: '#382534', tassel: '#8B4FD9', glow: '#B86BFF' },
        legendary: { obsidian: '#1C1E26', trim: '#CE9946', core: '#30343E', grip: '#4D2F1E', tassel: '#B8333E', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        rShaft: 0.026 * S,
        shaftBotY: -0.50 * S,
        offhandY: -0.26 * S,
        rVamplate: vamplateRadius * S,
        vamplateH: 0.20 * S,
        rCore: 0.042 * S,
        lanceLen: lanceLength * S,
        headWBase: 0.165 * S,
        headWShoulder: 0.188 * S,
        headThickX: 0.082 * S,
        hasGuardFins: hasGuardFins ? 1 : 0
    });

    const matObsidian = makeMat('mat_lance_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.28, hdrMetalness: 0.45,
        clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_lance_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_lance_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_lance_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lance_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_obsidian) matByName.mat_lance_obsidian.color.set(p.obsidian);
        if (matByName.mat_lance_trim) matByName.mat_lance_trim.color.set(p.trim);
        if (matByName.mat_lance_core) matByName.mat_lance_core.color.set(p.core);
        if (matByName.mat_lance_tassel) matByName.mat_lance_tassel.color.set(p.tassel);
        if (matByName.mat_lance_gem) {
            matByName.mat_lance_gem.color.set(g);
            setDayEmissive(matByName.mat_lance_gem, g, 0.38);
            setNightEmissive(matByName.mat_lance_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'lance_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const rearShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 1.48, L.shaftBotY + 0.045 * S],
        [L.rShaft * 1.15, L.shaftBotY + 0.085 * S],
        [L.rShaft * 0.92, L.offhandY - 0.09 * S],
        [L.rShaft * 0.88, L.offhandY + 0.09 * S],
        [L.rShaft * 1.06, gripRes.pommelBottomY + 0.015 * S],
        [0, gripRes.pommelBottomY + 0.015 * S]
    ], 12), 0.10);
    animGroup.add(markNamedPart(makeMesh('lance_rear_shaft', rearShaftGeo, matCore)));
    rearShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 0.90, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 5, samples: 40, thickness: 0.008 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('lance_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrapGeo.dispose();

    const buttCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftBotY + 0.025 * S],
        [L.rShaft * 1.72, L.shaftBotY + 0.042 * S],
        [L.rShaft * 1.78, L.shaftBotY + 0.068 * S],
        [L.rShaft * 1.38, L.shaftBotY + 0.088 * S],
        [0, L.shaftBotY + 0.088 * S]
    ], 10), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_butt_collar', buttCollarGeo, matTrim)));
    buttCollarGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shaftBotY - 0.115 * S],
        [L.rShaft * 0.65, L.shaftBotY - 0.055 * S],
        [L.rShaft * 1.35, L.shaftBotY + 0.015 * S],
        [L.rShaft * 1.10, L.shaftBotY + 0.045 * S],
        [0, L.shaftBotY + 0.045 * S]
    ], 6)), 0.16);
    animGroup.add(markNamedPart(makeMesh('lance_butt_spike', buttSpikeGeo, matObsidian)));
    buttSpikeGeo.dispose();

    const vamplateBaseY = gripRes.topY - 0.012 * S;
    const vamplateTopY = vamplateBaseY + L.vamplateH;
    const vamplateGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, vamplateBaseY],
        [L.rVamplate * 0.96, vamplateBaseY + 0.010 * S],
        [L.rVamplate, vamplateBaseY + 0.032 * S],
        [L.rVamplate * 0.80, vamplateBaseY + L.vamplateH * 0.44],
        [L.rVamplate * 0.56, vamplateBaseY + L.vamplateH * 0.80],
        [L.rVamplate * 0.42, vamplateTopY],
        [0, vamplateTopY]
    ], 10)), 0.16);
    const vamplateMesh = markNamedPart(makeMesh('lance_vamplate', vamplateGeo, matObsidian));
    animGroup.add(vamplateMesh);
    vamplateGeo.dispose();

    const vamplateRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vamplateBaseY - 0.008 * S],
        [L.rVamplate * 1.04, vamplateBaseY + 0.004 * S],
        [L.rVamplate * 1.05, vamplateBaseY + 0.036 * S],
        [L.rVamplate * 0.94, vamplateBaseY + 0.048 * S],
        [0, vamplateBaseY + 0.048 * S]
    ], 10), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_vamplate_rim', vamplateRimGeo, matTrim)));
    vamplateRimGeo.dispose();

    const vamplateCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vamplateTopY - 0.025 * S],
        [L.rVamplate * 0.58, vamplateTopY - 0.015 * S],
        [L.rVamplate * 0.62, vamplateTopY + 0.030 * S],
        [L.rVamplate * 0.48, vamplateTopY + 0.052 * S],
        [0, vamplateTopY + 0.052 * S]
    ], 10), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_throat_collar', vamplateCollarGeo, matTrim)));
    vamplateCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const riv = makeMesh(`vamplate_rivet_${i}`, rivetGeo, matCore);
        riv.position.set(
            Math.cos(ang) * (L.rVamplate * 0.98),
            vamplateBaseY + 0.022 * S,
            Math.sin(ang) * (L.rVamplate * 0.98)
        );
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.090 * S, 0.088 * S, 0.008 * S, 2, 2.4));
    const crestPlate = markNamedPart(makeMesh('lance_heraldic_plate', crestPlateGeo, matCore));
    crestPlate.position.set(L.rVamplate * 0.64, vamplateBaseY + L.vamplateH * 0.52, 0);
    crestPlate.rotation.z = 0.34;
    animGroup.add(crestPlate);
    crestPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_lance_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.64, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.36, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('lance_crest_decal', crestPlate, crestMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: crestPlate
    });

    const coreY = vamplateTopY + 0.095 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.96, 0.135 * S, L.headWBase * 0.96, 0.016 * S, 2, 2.5));
    const cradleMesh = markNamedPart(makeMesh('lance_core_cradle', cradleGeo, matCore));
    cradleMesh.position.set(0, coreY, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const clawPts = [
        [0.015 * S, -0.065 * S], [0.062 * S, -0.048 * S], [0.088 * S, 0.015 * S],
        [0.058 * S, 0.082 * S], [0.025 * S, 0.068 * S], [0.048 * S, 0.012 * S], [0.015 * S, -0.032 * S]
    ];
    for (const sz of [-1, 1]) {
        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, L.headThickX * 0.78, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const claw = makeMesh(`lance_core_claw_${sz > 0 ? 'f' : 'b'}`, clawGeo, matTrim);
        claw.position.set(0, coreY + 0.010 * S, sz * (L.headWBase * 0.32));
        if (sz < 0) claw.rotation.y = Math.PI;
        animGroup.add(claw);
        clawGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('lance_magma_core', gemGeo, matGem, false));
    gemGeo.dispose();

    const headBaseY = coreY + 0.052 * S;
    const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(
        L.lanceLen, L.headWBase, L.headWShoulder, L.headThickX, 0.24
    )), 0.18);
    const headMesh = markNamedPart(makeMesh('lance_obsidian_head', headGeo, matObsidian));
    headMesh.position.set(0, headBaseY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const chevronPts = [
        [-L.headWShoulder * 0.56, 0], [-L.headWShoulder * 0.42, 0.15 * S],
        [0, 0.24 * S], [L.headWShoulder * 0.42, 0.15 * S], [L.headWShoulder * 0.56, 0],
        [L.headWShoulder * 0.28, 0.055 * S], [0, 0.115 * S], [-L.headWShoulder * 0.28, 0.055 * S]
    ];
    for (const sx of [-1, 1]) {
        const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, 0.022 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const chev = makeMesh(`lance_chevron_armor_${sx > 0 ? 'l' : 'r'}`, chevGeo, matTrim);
        chev.position.set(sx * (L.headThickX * 0.46), headBaseY + 0.025 * S, 0);
        animGroup.add(chev);
        chevGeo.dispose();

        const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.lanceLen * 0.54, 0.038 * S, 0.006 * S, 2, 2.4));
        const spineRib = makeMesh(`lance_fuller_rib_${sx > 0 ? 'l' : 'r'}`, spineRibGeo, matCore);
        spineRib.position.set(sx * (L.headThickX * 0.42), headBaseY + L.lanceLen * 0.36, 0);
        animGroup.add(spineRib);
        spineRibGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            const veinGeo = makeRoundedBox(0.010 * S, L.lanceLen * 0.38, 0.016 * S, 0.003 * S, 2, 2.2);
            const vein = makeMesh(`lance_magma_vein_${sx > 0 ? 'l' : 'r'}`, veinGeo, matGem, false);
            vein.position.set(sx * (L.headThickX * 0.50), headBaseY + L.lanceLen * 0.36, 0);
            animGroup.add(vein);
            veinGeo.dispose();
        }
    }

    if (hasGuardFins) {
        const finPts = [
            [0, -0.03 * S], [0.145 * S, 0.04 * S], [0.185 * S, 0.19 * S],
            [0.105 * S, 0.15 * S], [0.055 * S, 0.27 * S], [0, 0.18 * S]
        ];
        const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (const sz of [-1, 1]) {
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.036 * S, 0.008 * S, {
                axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
            }), 0.16);
            const fin = markNamedPart(makeMesh(`lance_guard_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matObsidian));
            fin.position.set(0, vamplateTopY + 0.035 * S, sz * (L.headWBase * 0.40));
            if (sz < 0) fin.rotation.y = Math.PI;
            animGroup.add(fin);
            finGeo.dispose();

            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.052 * S, 0.010 * S, 2, 2.4));
            const clampMesh = makeMesh(`lance_fin_clamp_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrim);
            clampMesh.position.set(0, vamplateTopY + 0.072 * S, sz * (L.headWBase * 0.54));
            animGroup.add(clampMesh);
            clampGeo.dispose();

            for (const sx of [-1, 1]) {
                const stud = makeMesh(`lance_fin_stud_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, studGeo, matGem, false);
                stud.position.set(sx * 0.024 * S, vamplateTopY + 0.145 * S, sz * (L.headWBase * 0.56 + 0.068 * S));
                animGroup.add(stud);
            }
        }
        studGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('lance_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, L.shaftBotY - 0.118 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.shaftBotY - 0.128 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('lance_pennant_tassel', [
        [0, 0, 0], [0.008 * S, -0.072 * S, -0.012 * S], [0.015 * S, -0.148 * S, -0.018 * S]
    ], [0.018 * S, 0.028 * S, 0.010 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headBaseY + L.lanceLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_obsidian_lance', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}