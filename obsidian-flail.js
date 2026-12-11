// Asset: obsidian_flail | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'obsidian_flail',
    name: 'Obsidian Flail',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'flail', 'obsidian', 'volcanic', 'mace', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.50, min: 0.38, max: 0.68, step: 0.06 },
        headRadius: { type: 'number', group: 'proportion', default: 0.135, min: 0.105, max: 0.165, step: 0.015 },
        hasSpikedGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Obsidian Flail', values: { rarity: 'legendary', accentColor: '', haftLength: 0.50, headRadius: 0.135, hasSpikedGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basalt Morning Star', values: { rarity: 'rare', accentColor: '', haftLength: 0.38, headRadius: 0.105, hasSpikedGuard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Magma Flail', values: { rarity: 'legendary', accentColor: '', haftLength: 0.68, headRadius: 0.165, hasSpikedGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Voidfire Night Flail', values: { rarity: 'epic', accentColor: '#FF3B6B', haftLength: 0.54, headRadius: 0.145, hasSpikedGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Executioner Flail', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 0.44, headRadius: 0.155, hasSpikedGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['volcanic_obsidian_shield', 'ember_knight_chibi', 'magma_rune_greataxe', 'obsidian_dungeon_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.38, 0.68, 0.50);
    const headRadius = clamp(options.headRadius, 0.105, 0.165, 0.135);
    const hasSpikedGuard = options.hasSpikedGuard !== undefined ? Boolean(options.hasSpikedGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headRadius, hasSpikedGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252A36', iron: '#4B5563', trim: '#9AA6B8', grip: '#443228', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { obsidian: '#241D30', iron: '#3B364A', trim: '#9B72CF', grip: '#3A2634', tassel: '#8E44AD', glow: '#B366FF' },
        legendary: { obsidian: '#1C1B22', iron: '#3A414A', trim: '#D4A24C', grip: '#523422', tassel: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        haftLen: haftLength * S,
        rHaftBase: 0.024 * S,
        rHaftTop: 0.032 * S,
        guardW: 0.28 * S,
        guardThickX: 0.062 * S,
        rHead: headRadius * S,
        spikeLen: headRadius * 0.68 * S,
        rSpikeBase: headRadius * 0.28 * S,
        linkCount: 4,
        linkHalfLen: 0.034 * S,
        linkHalfW: 0.018 * S,
        rLinkWire: 0.0085 * S,
        linkStep: 0.046 * S,
        hasSpikedGuard
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.14,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12, microKind: 'stone'
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_wpn_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_ember) {
            matByName.mat_wpn_ember.color.set(g);
            setDayEmissive(matByName.mat_wpn_ember, g, 0.38);
            setNightEmissive(matByName.mat_wpn_ember, g, 1.55);
        }
    });

    // 1. Ergonomic leather-wrapped grip & pommel anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'flail_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Forged collar & optional sculpted volcanic flange guard
    const guardY = gripRes.topY + 0.018 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S], [0.036 * S, -0.030 * S], [0.048 * S, -0.010 * S],
        [0.052 * S, 0.014 * S], [0.042 * S, 0.036 * S], [0.030 * S, 0.044 * S], [0, 0.045 * S]
    ], 8), 0.14);
    const collarMesh = markNamedPart(makeMesh('flail_collar_base', collarGeo, matIron));
    collarMesh.position.set(0, guardY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wpn_volcanic_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.48);
        ctx2d.lineTo(w * 0.62, h * 0.86);
        ctx2d.lineTo(w * 0.50, h * 0.68);
        ctx2d.lineTo(w * 0.38, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });

    if (L.hasSpikedGuard) {
        const hw = L.guardW * 0.5;
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw, 0.034 * S], [-hw * 0.68, -0.022 * S], [0, -0.036 * S],
            [hw * 0.68, -0.022 * S], [hw, 0.034 * S], [hw * 0.84, 0.056 * S],
            [hw * 0.34, 0.028 * S], [0, 0.048 * S], [-hw * 0.34, 0.028 * S], [-hw * 0.84, 0.056 * S]
        ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
        const guardMesh = markNamedPart(makeMesh('flail_guard_wings', guardGeo, matTrim));
        guardMesh.position.set(0, guardY + 0.004 * S, 0);
        animGroup.add(guardMesh);
        guardGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.016 * S, 0.072 * S, 0.088 * S, 0.012 * S, 2, 2.5));
        const plateMesh = markNamedPart(makeMesh('flail_guard_plate', plateGeo, matObsidian));
        plateMesh.position.set(0, guardY + 0.006 * S, 0);
        animGroup.add(plateMesh);
        plateGeo.dispose();

        mountSurfaceDecal('flail_guard_crest_l', plateMesh, sigilMat, [0.052 * S, 0.052 * S], {
            face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
        mountSurfaceDecal('flail_guard_crest_r', plateMesh, sigilMat, [0.052 * S, 0.052 * S], {
            face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const guardSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.014 * S], [0.018 * S, -0.010 * S], [0.014 * S, 0.018 * S], [0, 0.058 * S]
        ], 4)), 0.16);
        const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const sz of [-1, 1]) {
            const gSpike = makeMesh(`flail_guard_spike_${sz > 0 ? 'f' : 'b'}`, guardSpikeGeo, matObsidian);
            gSpike.position.set(0, guardY + 0.042 * S, sz * (hw * 0.88));
            gSpike.rotation.x = sz * 0.55;
            animGroup.add(gSpike);
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`flail_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.58));
                animGroup.add(riv);
            }
        }
        guardSpikeGeo.dispose();
        rivetGeo.dispose();
    }

    // 3. Tapered reinforced iron haft, mid-band, and forged crown clevis
    const haftStartY = guardY + 0.024 * S;
    const haftBodyLen = Math.max(0.22 * S, L.haftLen - 0.14 * S);
    const crownY = haftStartY + haftBodyLen;

    const haftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHaftBase * 1.15, 0.005 * S],
        [L.rHaftBase, haftBodyLen * 0.25],
        [L.rHaftBase * 1.08, haftBodyLen * 0.52],
        [L.rHaftTop * 0.96, haftBodyLen * 0.82],
        [L.rHaftTop * 1.18, haftBodyLen],
        [0, haftBodyLen + 0.006 * S]
    ], 8), 0.12);
    const haftMesh = markNamedPart(makeMesh('flail_haft_shaft', haftGeo, matIron));
    haftMesh.position.set(0, haftStartY, 0);
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const midBandY = haftStartY + haftBodyLen * 0.48;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [L.rHaftBase * 1.32, -0.025 * S], [L.rHaftBase * 1.44, 0],
        [L.rHaftBase * 1.32, 0.025 * S], [0, 0.028 * S]
    ], 8), 0.14);
    const midBand = markNamedPart(makeMesh('flail_haft_band_mid', midBandGeo, matTrim));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const stud = makeMesh(`flail_band_stud_${i}`, studGeo, matObsidian);
        stud.position.set(Math.cos(ang) * (L.rHaftBase * 1.42), midBandY, Math.sin(ang) * (L.rHaftBase * 1.42));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S], [L.rHaftTop * 1.18, -0.028 * S], [L.rHaftTop * 1.56, 0.006 * S],
        [L.rHaftTop * 1.66, 0.032 * S], [L.rHaftTop * 1.34, 0.054 * S], [0, 0.056 * S]
    ], 8), 0.15);
    const crownMesh = markNamedPart(makeMesh('flail_haft_crown', crownGeo, matTrim));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.022 * S, 0.007 * S, 2, 2.4));
    const escutcheon = makeMesh('flail_crown_escutcheon', escutcheonGeo, matObsidian);
    escutcheon.position.set(0, crownY + 0.014 * S, L.rHaftTop * 1.48);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();
    mountSurfaceDecal('flail_crown_sigil', escutcheon, sigilMat, [0.034 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const yokeCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.016 * S], [0.026 * S, -0.016 * S],
        [0.020 * S, 0.052 * S], [0, 0.064 * S], [-0.020 * S, 0.052 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`flail_clevis_cheek_${sx > 0 ? 'l' : 'r'}`, yokeCheekGeo, matIron);
        cheek.position.set(sx * 0.025 * S, crownY + 0.044 * S, 0);
        animGroup.add(cheek);
    }
    yokeCheekGeo.dispose();

    const shackleY = crownY + 0.088 * S;
    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.040 * S], [0.011 * S, -0.038 * S], [0.011 * S, 0.038 * S], [0, 0.040 * S]
    ], 8), 0.12);
    const pinMesh = makeMesh('flail_clevis_pin', pinGeo, matTrim);
    pinMesh.position.set(0, shackleY, 0);
    pinMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(pinMesh);
    pinGeo.dispose();

    // 4. Articulated chain assembly under zeroed flail_chain_pivot
    const chainPivot = markNamedPart(mountPivotAtLocal('flail_chain_pivot', animGroup, [0, shackleY, 0], {
        role: 'weapon_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-55, 55], z: [-55, 55] }
    }));

    const linkPts = [];
    const segPerArc = 5;
    const straightHalf = Math.max(0.004 * S, L.linkHalfLen - L.linkHalfW);
    for (let k = 0; k <= segPerArc; k++) {
        const a = (k / segPerArc) * Math.PI;
        linkPts.push([Math.cos(a) * L.linkHalfW, straightHalf + Math.sin(a) * L.linkHalfW, 0]);
    }
    for (let k = 0; k <= segPerArc; k++) {
        const a = Math.PI + (k / segPerArc) * Math.PI;
        linkPts.push([Math.cos(a) * L.linkHalfW, -straightHalf + Math.sin(a) * L.linkHalfW, 0]);
    }
    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, L.rLinkWire, 18, 8, { closed: true }), 0.14);
    for (let i = 0; i < L.linkCount; i++) {
        const linkMesh = makeMesh(`flail_chain_link_${i}`, linkGeo, i % 2 === 0 ? matIron : matTrim);
        linkMesh.position.set(0, 0.026 * S + i * L.linkStep, 0);
        linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5);
        chainPivot.add(linkMesh);
    }

    // 5. Articulated faceted obsidian spiked head under flail_head_pivot
    const headPivotLocalY = 0.026 * S + (L.linkCount - 1) * L.linkStep + 0.024 * S;
    const headPivot = markNamedPart(mountPivotAtLocal('flail_head_pivot', chainPivot, [0, headPivotLocalY, 0], {
        role: 'weapon_head', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-45, 45], y: [-180, 180], z: [-45, 45] }
    }));

    const headEye = makeMesh('flail_head_eye', linkGeo, matTrim);
    headEye.position.set(0, 0.016 * S, 0);
    headEye.rotation.y = (L.linkCount % 2) * (Math.PI * 0.5);
    headPivot.add(headEye);
    linkGeo.dispose();

    const headNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.022 * S], [0.028 * S, 0.024 * S], [0.044 * S, 0.048 * S],
        [0.056 * S, 0.070 * S], [0, 0.072 * S]
    ], 8), 0.14);
    const headNeck = makeMesh('flail_head_neck_collar', headNeckGeo, matIron);
    headPivot.add(headNeck);
    headNeckGeo.dispose();

    const headCenterLocalY = 0.054 * S + L.rHead;
    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rHead, 1)), 0.18);
    const orbMesh = markNamedPart(makeMesh('flail_head_obsidian_orb', orbGeo, matObsidian));
    orbMesh.position.set(0, headCenterLocalY, 0);
    headPivot.add(orbMesh);
    orbGeo.dispose();

    // Forged brass cage bands stepped radially to avoid coplanar overlap
    const buildRingPts = (r, plane) => {
        const pts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            if (plane === 'xz') pts.push([Math.cos(a) * r, 0, Math.sin(a) * r]);
            else if (plane === 'xy') pts.push([Math.cos(a) * r, Math.sin(a) * r, 0]);
            else pts.push([0, Math.sin(a) * r, Math.cos(a) * r]);
        }
        return pts;
    };
    const cageSpecs = [
        { name: 'flail_cage_eq', plane: 'xz', r: L.rHead * 1.005, tubeR: 0.012 * S },
        { name: 'flail_cage_meridian_xy', plane: 'xy', r: L.rHead * 1.022, tubeR: 0.010 * S },
        { name: 'flail_cage_meridian_zy', plane: 'zy', r: L.rHead * 1.038, tubeR: 0.009 * S }
    ];
    for (const cs of cageSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeTaperedTube(buildRingPts(cs.r, cs.plane), cs.tubeR, 20, 6, { closed: true, profile: 'd_trim' }), 0.14);
        const cMesh = makeMesh(cs.name, cGeo, matTrim);
        cMesh.position.set(0, headCenterLocalY, 0);
        headPivot.add(cMesh);
        cGeo.dispose();
    }

    // Core pivot with localized volcanic magma / void crystal fissures
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headPivot, [0, headCenterLocalY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHead * 0.62, 0)), 0.10);
    corePivot.add(makeMesh('flail_core_crystal', coreGemGeo, matEmber, false));
    coreGemGeo.dispose();

    if (roleProfile.enableEnergyCore) {
        const fissureGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHead * 0.24, 0)), 0.12);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const shard = makeMesh(`flail_ember_fissure_${i}`, fissureGeo, matEmber, false);
            shard.position.set(Math.cos(ang) * (L.rHead * 0.88), 0, Math.sin(ang) * (L.rHead * 0.88));
            shard.scale.set(0.85, 1.35, 0.85);
            corePivot.add(shard);
        }
        fissureGeo.dispose();
    }

    // 9 faceted obsidian spikes seated inside forged socket collars
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.024 * S],
        [L.rSpikeBase, -0.018 * S],
        [L.rSpikeBase * 0.72, L.spikeLen * 0.36],
        [L.rSpikeBase * 0.24, L.spikeLen * 0.82],
        [0, L.spikeLen]
    ], 4)), 0.18);
    const spikeSocketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S],
        [L.rSpikeBase * 1.24, -0.016 * S],
        [L.rSpikeBase * 1.18, 0.010 * S],
        [L.rSpikeBase * 0.92, 0.018 * S],
        [0, 0.020 * S]
    ], 6), 0.14);

    const spikeDirs = [
        [0, 1, 0],
        [0.60, 0.54, 0.60], [-0.60, 0.54, 0.60], [0.60, 0.54, -0.60], [-0.60, 0.54, -0.60],
        [0.96, -0.26, 0], [-0.96, -0.26, 0], [0, -0.26, 0.96], [0, -0.26, -0.96]
    ];
    const upVec = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < spikeDirs.length; i++) {
        const dir = new THREE.Vector3(spikeDirs[i][0], spikeDirs[i][1], spikeDirs[i][2]).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dir);
        const surfDist = L.rHead * 0.94;
        const pos = [dir.x * surfDist, headCenterLocalY + dir.y * surfDist, dir.z * surfDist];

        const spk = makeMesh(`flail_spike_${i}`, spikeGeo, matObsidian);
        spk.position.set(pos[0], pos[1], pos[2]);
        spk.quaternion.copy(quat);
        headPivot.add(spk);

        const sock = makeMesh(`flail_spike_collar_${i}`, spikeSocketGeo, matIron);
        sock.position.set(pos[0], pos[1], pos[2]);
        sock.quaternion.copy(quat);
        headPivot.add(sock);
    }
    spikeGeo.dispose();
    spikeSocketGeo.dispose();

    // 6. Optional skinned pommel tassel (toggled with spiked guard structure)
    if (L.hasSpikedGuard) {
        const pomRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pomRing = makeMesh('flail_pommel_ring', pomRingGeo, matTrim);
        pomRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pomRing);
        pomRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('flail_pommel_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.140 * S, -0.015 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard sockets & analytical colliders
    const tipWorldY = shackleY + headPivotLocalY + headCenterLocalY + L.rHead * 0.94 + L.spikeLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipWorldY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_flail_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_flail_head', type: 'sphere', parentNode: headPivot,
        center: [0, headCenterLocalY, 0], radius: L.rHead + L.spikeLen * 0.72, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}