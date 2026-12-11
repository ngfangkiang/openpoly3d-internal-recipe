// Asset: crystal_flail | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'crystal_flail',
    name: 'Crystal Flail',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'flail', 'crystal', 'arcane', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        headSize: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.26, step: 0.02 },
        spikeCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prism Archon Flail', values: { rarity: 'legendary', accentColor: '', haftLength: 0.56, headSize: 0.20, spikeCount: 8, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Crystal Flail', values: { rarity: 'rare', accentColor: '', haftLength: 0.44, headSize: 0.16, spikeCount: 6, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Starbreaker Flail', values: { rarity: 'legendary', accentColor: '', haftLength: 0.72, headSize: 0.26, spikeCount: 12, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Flail', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.60, headSize: 0.22, spikeCount: 10, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Geode Mace', values: { rarity: 'epic', accentColor: '#FF3B6B', haftLength: 0.48, headSize: 0.24, spikeCount: 12, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['prism_kite_shield', 'arcane_crystal_staff', 'crystal_sentinel_helm', 'crystal_reliquary_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup,
        makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.44, 0.72, 0.56);
    const headSize = clamp(options.headSize, 0.16, 0.26, 0.20);
    const spikeCount = clampInt(options.spikeCount, 6, 12, 8);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headSize, spikeCount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#64D2FF', core: '#00E5FF', trim: '#9AA8B8', steel: '#C2CEDB', iron: '#353C46', grip: '#4B3626', tassel: '#2F6FD6' },
        epic: { crystal: '#C084FC', core: '#D946EF', trim: '#B89AD8', steel: '#B9C3D6', iron: '#2A2738', grip: '#3D2940', tassel: '#9333EA' },
        legendary: { crystal: '#7BE8FF', core: '#00E5FF', trim: '#D4A24C', steel: '#DCE4EC', iron: '#303640', grip: '#5A3A22', tassel: '#C93B4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.core);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const rHeadVal = headSize * 0.5 * S;
    const spikeLenVal = rHeadVal * 0.74;
    const swingRadVal = 0.72;
    const minChainVal = ((rHeadVal + spikeLenVal + 0.075 * S) / Math.sin(swingRadVal)) - rHeadVal * 0.92;
    const chainLenVal = Math.max(0.24 * S, minChainVal);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: 0.21 * S,
        guardThickX: 0.064 * S,
        haftLen: haftLength * S,
        rShaftBase: 0.026 * S,
        rShaftTop: 0.034 * S,
        rHead: rHeadVal,
        spikeLen: spikeLenVal,
        rSpikeBase: rHeadVal * 0.26,
        swingRad: swingRadVal,
        chainLen: chainLenVal,
        linkCount: 5,
        rLink: 0.025 * S,
        rLinkTube: 0.0085 * S,
        spikeCount
    });

    const matCrystal = makeMat('mat_flail_crystal', 'primary_surface', {
        color: crystalHex, roughness: 0.12, metalness: 0.16,
        clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matCore = makeMat('mat_flail_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matTrim = makeMat('mat_flail_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_flail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_flail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_flail_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_flail_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_flail_crystal) {
            matByName.mat_flail_crystal.color.set(c);
            setDayEmissive(matByName.mat_flail_crystal, g, 0.08);
            setNightEmissive(matByName.mat_flail_crystal, g, 0.42);
        }
        if (matByName.mat_flail_core) {
            matByName.mat_flail_core.color.set(g);
            setDayEmissive(matByName.mat_flail_core, g, 0.38);
            setNightEmissive(matByName.mat_flail_core, g, 1.50);
        }
        if (matByName.mat_flail_trim) matByName.mat_flail_trim.color.set(p.trim);
        if (matByName.mat_flail_steel) matByName.mat_flail_steel.color.set(p.steel);
        if (matByName.mat_flail_iron) matByName.mat_flail_iron.color.set(p.iron);
        if (matByName.mat_flail_tassel) matByName.mat_flail_tassel.color.set(p.tassel);
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.65, -0.026 * S], [0, -0.036 * S],
        [hw * 0.65, -0.026 * S], [hw, 0.022 * S], [hw * 0.84, 0.048 * S],
        [hw * 0.36, 0.034 * S], [0, 0.052 * S], [-hw * 0.36, 0.034 * S], [-hw * 0.84, 0.048 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('flail_handguard', guardGeo, matTrim));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.042 * S, 0.042 * S, 0.010 * S, 2, 2.5));
        const cap = makeMesh(`guard_finial_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
        cap.position.set(0, guardY + 0.026 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        capGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.52));
            animGroup.add(riv);
        }
    }

    const shaftBaseY = guardY + 0.028 * S;
    const shaftTopY = shaftBaseY + L.haftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.15, 0],
        [L.rShaftBase * 1.05, L.haftLen * 0.08],
        [L.rShaftBase * 0.94, L.haftLen * 0.36],
        [L.rShaftTop * 1.06, L.haftLen * 0.52],
        [L.rShaftTop * 0.95, L.haftLen * 0.74],
        [L.rShaftTop * 1.24, L.haftLen * 0.92],
        [L.rShaftTop * 1.32, L.haftLen],
        [0, L.haftLen]
    ], 8), 0.12);
    const shaftMesh = markNamedPart(makeMesh('flail_haft_shaft', shaftGeo, matIron));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midBandY = shaftBaseY + L.haftLen * 0.50;
    const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftTop * 2.45, 0.092 * S, L.rShaftTop * 2.55, 0.012 * S, 2, 2.5));
    const midBandMesh = markNamedPart(makeMesh('flail_haft_collar', midBandGeo, matTrim));
    midBandMesh.position.set(0, midBandY, 0);
    animGroup.add(midBandMesh);
    midBandGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_flail_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.66, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.lineTo(w * 0.34, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });

    mountSurfaceDecal('flail_collar_sigil_l', midBandMesh, sigilMat, [0.056 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('flail_collar_sigil_r', midBandMesh, sigilMat, [0.056 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const crownY = shaftTopY + 0.014 * S;
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.062 * S, -0.022 * S], [0.074 * S, -0.022 * S], [0.088 * S, 0.024 * S],
        [0.052 * S, 0.058 * S], [-0.046 * S, 0.058 * S], [-0.072 * S, 0.024 * S]
    ], 0.078 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const crownMesh = markNamedPart(makeMesh('flail_swivel_crown', crownGeo, matTrim));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.024 * S, 0.012 * S], [0.018 * S, 0.058 * S], [0, 0.088 * S]
    ], 6)), 0.16);
    const crestSpike = makeMesh('flail_crown_crest_crystal', crestGeo, matCrystal);
    crestSpike.position.set(0, crownY + 0.044 * S, -0.024 * S);
    crestSpike.rotation.x = -0.32;
    animGroup.add(crestSpike);
    crestGeo.dispose();

    const yokeY = crownY + 0.054 * S;
    const yokeCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.052 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`flail_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, yokeCheekGeo, matSteel);
        cheek.position.set(sx * 0.028 * S, yokeY, 0.016 * S);
        animGroup.add(cheek);
        const capRiv = makeMesh(`flail_yoke_pin_cap_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
        capRiv.position.set(sx * 0.040 * S, yokeY + 0.014 * S, 0.016 * S);
        animGroup.add(capRiv);
    }
    yokeCheekGeo.dispose();

    const swivelPinGeo = makeLatheProfile([[0, -0.040 * S], [0.010 * S, -0.040 * S], [0.010 * S, 0.040 * S], [0, 0.040 * S]], 8);
    const swivelPin = makeMesh('flail_swivel_axle', swivelPinGeo, matIron);
    swivelPin.position.set(0, yokeY + 0.014 * S, 0.016 * S);
    swivelPin.rotation.z = Math.PI * 0.5;
    animGroup.add(swivelPin);
    swivelPinGeo.dispose();

    const swivelOriginY = yokeY + 0.014 * S;
    const swivelOriginZ = 0.016 * S;
    const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', animGroup, [0, swivelOriginY, swivelOriginZ], {
        role: 'pendulum_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-85, 85], z: [-65, 65] }
    }));
    const chainPoseOffset = makeOffsetGroup(chainPivot, 'chain_pose_offset', { rot: [-L.swingRad, 0, 0] });

    const linkStep = L.chainLen / L.linkCount;
    const linkGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rLink, L.rLinkTube, 8, 16), 0.10);
    for (let i = 0; i < L.linkCount; i++) {
        const linkMat = i % 2 === 0 ? matSteel : matTrim;
        const link = makeMesh(`flail_chain_link_${i + 1}`, linkGeo, linkMat);
        link.position.set(0, -(i + 0.45) * linkStep, 0);
        link.scale.set(0.84, 1.32, 0.84);
        link.rotation.y = (i % 2) * (Math.PI * 0.5);
        chainPoseOffset.add(link);
    }
    linkGeo.dispose();

    const headCenterY = -(L.chainLen + L.rHead * 0.90);
    const headGroup = markNamedPart(makeGroup('flail_crystal_head'));
    headGroup.position.set(0, headCenterY, 0);
    chainPoseOffset.add(headGroup);

    const bailBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHead * 0.44, 0], [L.rHead * 0.38, 0.026 * S], [L.rHead * 0.24, 0.044 * S], [0, 0.048 * S]
    ], 8), 0.12);
    const bailBase = makeMesh('flail_head_shackle_cap', bailBaseGeo, matTrim);
    bailBase.position.set(0, L.rHead * 0.74, 0);
    headGroup.add(bailBase);
    bailBaseGeo.dispose();

    const bailRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rLink * 1.06, L.rLinkTube * 1.08, 8, 16), 0.10);
    const bailRing = makeMesh('flail_head_shackle_ring', bailRingGeo, matSteel);
    bailRing.position.set(0, L.rHead * 0.90 + L.rLink * 0.48, 0);
    bailRing.rotation.y = (L.linkCount % 2) * (Math.PI * 0.5);
    headGroup.add(bailRing);
    bailRingGeo.dispose();

    const cageCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rHead * 0.84, 1)), 0.12);
    headGroup.add(makeMesh('flail_head_iron_core', cageCoreGeo, matIron));
    cageCoreGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHead * 0.86, 0.015 * S, 8, 20), 0.12);
    const eqBand = makeMesh('flail_cage_band_eq', bandGeo, matTrim);
    eqBand.rotation.x = Math.PI * 0.5;
    headGroup.add(eqBand);
    const merBandA = makeMesh('flail_cage_band_mer_a', bandGeo, matTrim);
    headGroup.add(merBandA);
    const merBandB = makeMesh('flail_cage_band_mer_b', bandGeo, matTrim);
    merBandB.rotation.y = Math.PI * 0.5;
    headGroup.add(merBandB);
    bandGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHead * 0.96, 0)), 0.16);
    corePivot.add(makeMesh('flail_arcane_core_gem', heartGeo, matCore, false));
    heartGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpikeBase, 0.008 * S],
        [L.rSpikeBase * 0.92, L.spikeLen * 0.52],
        [L.rSpikeBase * 0.56, L.spikeLen * 0.78],
        [0, L.spikeLen]
    ], 6)), 0.16);

    const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rSpikeBase * 1.28, -0.006 * S],
        [L.rSpikeBase * 1.22, 0.016 * S],
        [L.rSpikeBase * 1.06, 0.028 * S],
        [0, 0.028 * S]
    ], 6), 0.12);

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const upperRingCount = Math.floor(L.spikeCount * 0.5);
    const lowerRingCount = L.spikeCount - upperRingCount;

    for (let i = 0; i < L.spikeCount; i++) {
        const isUpper = i < upperRingCount;
        const ringIdx = isUpper ? i : (i - upperRingCount);
        const ringTotal = isUpper ? upperRingCount : lowerRingCount;
        const az = (ringIdx / ringTotal) * Math.PI * 2 + (isUpper ? 0 : Math.PI / ringTotal);
        const elev = isUpper ? 0.30 : -0.34;
        dirVec.set(
            Math.cos(elev) * Math.cos(az),
            Math.sin(elev),
            Math.cos(elev) * Math.sin(az)
        ).normalize();
        quat.setFromUnitVectors(upVec, dirVec);

        const seatR = L.rHead * 0.78;
        const collet = makeMesh(`flail_collet_${i + 1}`, colletGeo, matTrim);
        collet.position.copy(dirVec).multiplyScalar(seatR);
        collet.quaternion.copy(quat);
        headGroup.add(collet);

        const spike = makeMesh(`flail_crystal_spike_${i + 1}`, spikeGeo, matCrystal);
        spike.position.copy(dirVec).multiplyScalar(seatR + 0.012 * S);
        spike.quaternion.copy(quat);
        headGroup.add(spike);
    }

    const apexCollet = makeMesh('flail_apex_collet', colletGeo, matTrim);
    apexCollet.position.set(0, -L.rHead * 0.78, 0);
    apexCollet.rotation.x = Math.PI;
    headGroup.add(apexCollet);

    const apexSpike = makeMesh('flail_apex_crystal_spike', spikeGeo, matCrystal);
    apexSpike.position.set(0, -(L.rHead * 0.78 + 0.012 * S), 0);
    apexSpike.rotation.x = Math.PI;
    apexSpike.scale.set(1.16, 1.24, 1.16);
    headGroup.add(apexSpike);

    spikeGeo.dispose();
    colletGeo.dispose();
    rivetGeo.dispose();

    if (roleProfile.enableTasselOrPlume) {
        const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('flail_pommel_ring', pommelRingGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('flail_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.064 * S, -0.010 * S], [0.012 * S, -0.132 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', headGroup, [0, -(L.rHead * 0.78 + L.spikeLen * 1.24), 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, guardMesh, shaftMesh, midBandMesh, crownMesh], {
        name: 'col_flail_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(headGroup, {
        name: 'col_flail_head', type: 'sphere', parentNode: headGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}