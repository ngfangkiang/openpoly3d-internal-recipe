// Asset: siege_grapple_hook | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi siege grapple hook with 3/4 barbed flukes, riveted iron crown,
// forge-ember core_pivot, leather-wrapped grip, and skinned hemp tether.

export const meta = {
    id: 'siege_grapple_hook',
    name: 'Siege Grapple Hook',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tool', 'energy_core'],
    sceneTags: ['weapon', 'grapple', 'hook', 'siege', 'medieval', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shankLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        flukeSpread: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.44, step: 0.04 },
        prongCount: { type: 'select', group: 'structure', default: '4', options: ['3', '4'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad Siege Hook', values: { rarity: 'legendary', accentColor: '', shankLength: 0.54, flukeSpread: 0.36, prongCount: '4', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Claw Grapple', values: { rarity: 'rare', accentColor: '', shankLength: 0.42, flukeSpread: 0.26, prongCount: '3', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Bastion Heavy Anchor', values: { rarity: 'legendary', accentColor: '', shankLength: 0.68, flukeSpread: 0.44, prongCount: '4', nightMode: false, scale: 1.16 } },
        night_or_state: { label: 'Ember Forge Grapple', values: { rarity: 'epic', accentColor: '#FF6B00', shankLength: 0.58, flukeSpread: 0.38, prongCount: '4', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tri-Hook Wallbreaker', values: { rarity: 'epic', accentColor: '#00E5FF', shankLength: 0.48, flukeSpread: 0.42, prongCount: '3', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['battering_ram_mallet', 'fortress_wall_ladder', 'siege_engineer_backpack', 'iron_winch_capstan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeDiamondBlade, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shankLength = clamp(options.shankLength, 0.42, 0.68, 0.54);
    const flukeSpread = clamp(options.flukeSpread, 0.26, 0.44, 0.36);
    const prongCount = pick(String(options.prongCount ?? '4'), ['3', '4'], '4');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shankLength, flukeSpread, prongCount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const nProngs = prongCount === '3' ? 3 : 4;

    const PALETTES = {
        rare: { steel: '#B8C4D0', iron: '#434B56', brass: '#9E8B68', leather: '#523826', rope: '#B89E72', glow: '#2F81F7' },
        epic: { steel: '#C2CCD8', iron: '#3A3E4C', brass: '#C4954A', leather: '#4A3024', rope: '#AD9164', glow: '#FF6B00' },
        legendary: { steel: '#D4DEE8', iron: '#353B45', brass: '#D4A24C', leather: '#5A3A22', rope: '#C5AA7A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        nProngs,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        shankLen: shankLength * S,
        rShank: 0.032 * S,
        rCrown: 0.072 * S,
        crownH: 0.098 * S,
        halfSpread: flukeSpread * 0.5 * S,
        flukeThick: 0.036 * S,
        spikeLen: 0.145 * S,
        rRivet: 0.010 * S
    });

    const matSteel = makeMat('mat_grapple_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_grapple_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_grapple_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_grapple_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matRope = makeMat('mat_grapple_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matEmber = makeMat('mat_grapple_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grapple_steel) matByName.mat_grapple_steel.color.set(p.steel);
        if (matByName.mat_grapple_iron) matByName.mat_grapple_iron.color.set(p.iron);
        if (matByName.mat_grapple_brass) matByName.mat_grapple_brass.color.set(p.brass);
        if (matByName.mat_grapple_leather) matByName.mat_grapple_leather.color.set(p.leather);
        if (matByName.mat_grapple_rope) matByName.mat_grapple_rope.color.set(p.rope);
        if (matByName.mat_grapple_ember) {
            matByName.mat_grapple_ember.color.set(g);
            setDayEmissive(matByName.mat_grapple_ember, g, 0.30);
            setNightEmissive(matByName.mat_grapple_ember, g, 1.45);
        }
    });

    // 1. Ergonomic wrapped grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Forged pommel shackle & skinned braided siege tether
    const shackleY = gripRes.pommelBottomY - 0.012 * S;
    const shackleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, 0.020 * S], [0.028 * S, 0.020 * S],
        [0.036 * S, -0.026 * S], [0.020 * S, -0.044 * S],
        [-0.020 * S, -0.044 * S], [-0.036 * S, -0.026 * S]
    ], 0.024 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2,
        holes: [[[-0.014 * S, -0.004 * S], [0.014 * S, -0.004 * S], [0.014 * S, -0.028 * S], [-0.014 * S, -0.028 * S]]]
    }), 0.14);
    const shackleMesh = markNamedPart(makeMesh('grapple_pommel_shackle', shackleGeo, matIron));
    shackleMesh.position.set(0, shackleY, 0);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.024 * S], [0.011 * S, -0.024 * S], [0.011 * S, -0.016 * S],
        [0.007 * S, -0.014 * S], [0.007 * S, 0.014 * S],
        [0.011 * S, 0.016 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const pinMesh = makeMesh('grapple_shackle_pin', pinGeo, matBrass);
    pinMesh.rotation.z = Math.PI * 0.5;
    pinMesh.position.set(0, shackleY - 0.016 * S, 0);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.028 * S, 0.0085 * S, 8, 16);
    const tetherRing = markNamedPart(makeMesh('grapple_tether_ring', ringGeo, matSteel));
    tetherRing.rotation.y = Math.PI * 0.5;
    tetherRing.position.set(0, shackleY - 0.046 * S, 0);
    animGroup.add(tetherRing);
    ringGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, -0.014 * S], [0.015 * S, -0.028 * S], [0, -0.028 * S]
    ], 10);
    const ferruleMesh = makeMesh('grapple_rope_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(0, shackleY - 0.062 * S, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, shackleY - 0.070 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const ropeTail = makeSkinnedTube('grapple_rope_tether', [
        [0, 0, 0], [0.010 * S, -0.052 * S, -0.012 * S],
        [0.018 * S, -0.105 * S, -0.018 * S], [0.012 * S, -0.148 * S, -0.010 * S]
    ], [0.014 * S, 0.013 * S, 0.012 * S, 0.015 * S], matRope, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round', radialSeg: 8
    });
    for (const b of ropeTail.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Hand-guard bolster & twin rope-cleat lugs
    const bolsterY = gripRes.topY + 0.012 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [0.044 * S, -0.018 * S], [0.062 * S, -0.004 * S],
        [0.064 * S, 0.020 * S], [0.046 * S, 0.036 * S], [0.038 * S, 0.048 * S], [0, 0.048 * S]
    ], 8), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('grapple_hand_bolster', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.016 * S], [0.048 * S, -0.010 * S], [0.062 * S, 0.016 * S],
        [0.038 * S, 0.028 * S], [-0.024 * S, 0.020 * S]
    ], 0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`grapple_cleat_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
        lug.position.set(0, bolsterY + 0.008 * S, sz * 0.056 * S);
        if (sz < 0) lug.rotation.y = Math.PI;
        animGroup.add(lug);
        const bolt = makeMesh(`grapple_bolster_bolt_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
        bolt.position.set(0, bolsterY + 0.010 * S, sz * 0.072 * S);
        animGroup.add(bolt);
    }
    lugGeo.dispose();

    // 4. Forged octagonal siege shank + recessed collar + guild crest decal + asymmetric ratchet pawl
    const shankBaseY = bolsterY + 0.038 * S;
    const crownY = shankBaseY + L.shankLen;
    const shankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rShank * 1.18, -0.015 * S], [L.rShank * 0.94, L.shankLen * 0.22],
        [L.rShank * 0.88, L.shankLen * 0.50], [L.rShank * 1.05, L.shankLen * 0.78],
        [L.rShank * 1.32, L.shankLen + 0.018 * S], [0, L.shankLen + 0.018 * S]
    ], 8), 0.12);
    const shankMesh = markNamedPart(makeMesh('grapple_forged_shank', shankGeo, matIron));
    shankMesh.position.set(0, shankBaseY, 0);
    animGroup.add(shankMesh);
    shankGeo.dispose();

    const midCollarY = shankBaseY + L.shankLen * 0.48;
    const midCollarW = L.rShank * 2.55;
    const midCollarH = 0.115 * S;
    const midCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(midCollarW, midCollarH, midCollarW * 1.08, 0.012 * S, 2, 2.5), 0.14);
    const midCollar = markNamedPart(makeMesh('grapple_mid_collar', midCollarGeo, matBrass));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const panelGeo = makeRecessedPanel(0.016 * S, midCollarH * 0.72, midCollarW * 0.78, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' });
    const sidePlates = [];
    for (const sx of [-1, 1]) {
        const plate = makeMesh(`grapple_collar_plate_${sx > 0 ? 'l' : 'r'}`, panelGeo, matIron);
        plate.position.set(sx * (midCollarW * 0.50 + 0.002 * S), midCollarY, 0);
        if (sx < 0) plate.rotation.y = Math.PI;
        animGroup.add(plate);
        sidePlates.push({ sx, mesh: plate });
    }
    panelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_grapple_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.moveTo(w * 0.24, h * 0.42);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.14, w * 0.76, h * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.steel;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.32, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('grapple_crest_l', midCollar, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.011 * S, parent: animGroup });
    mountSurfaceDecal('grapple_crest_r', midCollar, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.011 * S, parent: animGroup });

    // Asymmetric focal accent: forged side locking pawl & winch loop on +Z/-X flank
    const pawlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.022 * S], [0.052 * S, -0.008 * S], [0.058 * S, 0.026 * S],
        [0.032 * S, 0.034 * S], [0, 0.018 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const pawlMesh = markNamedPart(makeMesh('grapple_ratchet_pawl', pawlGeo, matSteel));
    pawlMesh.position.set(0.012 * S, midCollarY + 0.010 * S, midCollarW * 0.48);
    animGroup.add(pawlMesh);
    pawlGeo.dispose();

    const sideLoopGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14);
    const sideLoop = makeMesh('grapple_side_winch_loop', sideLoopGeo, matBrass);
    sideLoop.position.set(0.012 * S, midCollarY - 0.032 * S, midCollarW * 0.56);
    animGroup.add(sideLoop);
    sideLoopGeo.dispose();

    // 5. Heavy riveted crown hub, protective cage, energy core & apex bodkin spike
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.048 * S], [L.rCrown * 0.72, -0.048 * S], [L.rCrown * 1.04, -0.018 * S],
        [L.rCrown * 1.08, 0.028 * S], [L.rCrown * 0.86, 0.052 * S], [0, 0.052 * S]
    ], 8), 0.14);
    const crownMesh = markNamedPart(makeMesh('grapple_crown_hub', crownGeo, matIron));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const lockRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rCrown * 1.14, -0.014 * S], [L.rCrown * 1.18, 0],
        [L.rCrown * 1.14, 0.014 * S], [0, 0.014 * S]
    ], 8), 0.14);
    const lockRing = markNamedPart(makeMesh('grapple_crown_lock_ring', lockRingGeo, matBrass));
    lockRing.position.set(0, crownY - 0.028 * S, 0);
    animGroup.add(lockRing);
    lockRingGeo.dispose();

    const coreY = crownY + 0.088 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('grapple_ember_core', coreGeo, matEmber, false));
    coreGeo.dispose();

    const spikeBaseY = coreY + 0.048 * S;
    for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI * 0.5) + Math.PI * 0.25;
        const rBase = L.rCrown * 0.62;
        const rTop = 0.026 * S;
        makeStrutBetween(
            `grapple_cage_bar_${i}`,
            [Math.cos(a) * rBase, crownY + 0.038 * S, Math.sin(a) * rBase],
            [Math.cos(a) * rTop, spikeBaseY + 0.010 * S, Math.sin(a) * rTop],
            [0.010 * S, 0.008 * S],
            matBrass,
            { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const capCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.042 * S, -0.014 * S], [0.036 * S, 0.016 * S], [0, 0.016 * S]
    ], 8), 0.14);
    const capCollar = makeMesh('grapple_spike_collar', capCollarGeo, matIron);
    capCollar.position.set(0, spikeBaseY, 0);
    animGroup.add(capCollar);
    capCollarGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.spikeLen, 0.068 * S, 0.056 * S, 0.048 * S, 0.28), 0.16);
    const spikeMesh = markNamedPart(makeMesh('grapple_apex_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, spikeBaseY + 0.004 * S, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    // 6. Sculpted 3 or 4 barbed siege flukes with structural gussets & brass rivets
    const hs = L.halfSpread;
    const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.018 * S],
        [hs * 0.36, 0.018 * S],
        [hs * 0.68, 0.024 * S],
        [hs * 0.84, -0.032 * S],
        [hs * 0.62, -0.052 * S],
        [hs * 0.72, -0.095 * S],
        [hs * 0.98, -0.046 * S],
        [hs * 1.04, 0.030 * S],
        [hs * 0.76, 0.088 * S],
        [hs * 0.34, 0.084 * S],
        [-0.016 * S, 0.044 * S]
    ], L.flukeThick, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);

    for (let i = 0; i < L.nProngs; i++) {
        const ang = i * ((Math.PI * 2) / L.nProngs);
        const prongGroup = makeGroup(`grapple_prong_${i}`);
        prongGroup.position.set(0, crownY, 0);
        prongGroup.rotation.y = ang;

        const flukeMesh = makeMesh(`grapple_fluke_${i}`, flukeGeo, matSteel);
        flukeMesh.position.set(0, 0.004 * S, L.rCrown * 0.68);
        prongGroup.add(flukeMesh);

        makeStrutBetween(
            `grapple_gusset_${i}`,
            [0, -0.082 * S, L.rShank * 0.75],
            [0, 0.018 * S, L.rCrown * 0.68 + hs * 0.44],
            [0.015 * S, 0.012 * S],
            matBrass,
            { embed: 0.016 * S, radialSeg: 6, parent: prongGroup }
        );

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`grapple_fluke_rivet_${i}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.flukeThick * 0.50), 0.016 * S, L.rCrown * 0.92);
            prongGroup.add(riv);
        }

        animGroup.add(markNamedPart(prongGroup));
    }
    flukeGeo.dispose();
    rivetGeo.dispose();

    // 7. Standard sockets & analytical collider
    const apexTipY = spikeBaseY + 0.004 * S + L.spikeLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, apexTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_grapple_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}