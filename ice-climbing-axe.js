// Asset: ice_climbing_axe | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase
// Style: Vinyl Chibi Mountaineering Utility

export const meta = {
    id: 'ice_climbing_axe',
    name: 'Glacial Ice Climbing Axe',
    pack: 'camping_outdoor',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'climbing_tool', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'tool', 'climbing', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.58, max: 0.86, step: 0.04 },
        pickWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.02 },
        hasSafetyLeash: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Explorer Pick', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.72, pickWidth: 0.36, hasSafetyLeash: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handy Ice Dagger', values: { rarity: 'rare', accentColor: '', shaftLength: 0.58, pickWidth: 0.28, hasSafetyLeash: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Titan Ice Breaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.86, pickWidth: 0.44, hasSafetyLeash: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sub-Zero Frostbite', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.76, pickWidth: 0.38, hasSafetyLeash: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Alpine Axe', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.68, pickWidth: 0.42, hasSafetyLeash: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_mountaineer_boots', 'climbing_carabiner_pack', 'arctic_survival_backpack', 'expedition_tent_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Resolve Knobs & Establish applied metadata
    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.86, 0.72);
    const pickWidth = clamp(options.pickWidth, 0.28, 0.44, 0.36);
    const hasSafetyLeash = options.hasSafetyLeash !== undefined ? Boolean(options.hasSafetyLeash) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, pickWidth, hasSafetyLeash, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 2. Multi-Tiered Stylized PBR Palette & Material Hierarchy
    const PALETTES = {
        rare: { steel: '#B0C4DE', mount: '#4F5D73', insulation: '#1E2530', cloth: '#CD5C5C', core: '#4682B4', glow: '#4682B4' },
        epic: { steel: '#9FAFC1', mount: '#2D3540', insulation: '#3C223A', cloth: '#FF8C00', core: '#8A2BE2', glow: '#8A2BE2' },
        legendary: { steel: '#E0EEEE', mount: '#2B313B', insulation: '#5C4033', cloth: '#B22222', core: '#00CED1', glow: '#00F5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        gripR: 0.024 * S,
        shaftLen: shaftLength * S,
        pickW: pickWidth * S,
        headH: 0.098 * S,
        headThick: 0.056 * S,
        spikeSize: 0.076 * S
    });

    const matSteel = makeMat('mat_axe_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matMount = makeMat('mat_axe_mount', 'metal_hardware', { color: pal.mount, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', { color: pal.insulation, roughness: 0.76, metalness: 0.04, microKind: 'rubber' });
    const matCloth = makeMat('mat_axe_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_steel) matByName.mat_axe_steel.color.set(p.steel);
        if (matByName.mat_axe_mount) matByName.mat_axe_mount.color.set(p.mount);
        if (matByName.mat_axe_cloth) matByName.mat_axe_cloth.color.set(p.cloth);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.30);
            setNightEmissive(matByName.mat_axe_gem, g, 1.45);
        }
    });

    // 3. Ergonomic Shaft & Handgrip (Grip Center Locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMount, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Curved Upper Shaft (Alaskan-curved neck for climbing clearance)
    const shaftTopY = L.shaftLen * 0.72;
    const shaftBotY = gripRes.topY;
    const shaftPoints = [
        [0, shaftBotY, 0],
        [0, shaftBotY + 0.10 * S, 0],
        [0.012 * S, shaftBotY + 0.20 * S, -0.006 * S],
        [0.034 * S, shaftBotY + 0.34 * S, -0.024 * S],
        [0.052 * S, shaftTopY, -0.048 * S]
    ];
    
    // Extrude the shaft sleeve
    const shaftGeo = bakeConvexEdgeHighlight(makeSkinnedTube('shaft_core', shaftPoints, 0.022 * S, matMount, {
        boneCount: 1, parent: animGroup, profile: 'round'
    }).mesh.geometry);
    const shaftMesh = markNamedPart(makeMesh('weapon_shaft_sleeve', shaftGeo, matMount));
    animGroup.add(shaftMesh);

    // Decorative structural metal brace cuffs on the shaft
    const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, 2.5));
    const braceCuff1 = makeMesh('shaft_brace_cuff_bottom', cuffGeo, matSteel);
    braceCuff1.position.set(0.010 * S, shaftBotY + 0.12 * S, -0.005 * S);
    animGroup.add(braceCuff1);

    const braceCuff2 = makeMesh('shaft_brace_cuff_top', cuffGeo, matSteel);
    braceCuff2.position.set(0.044 * S, shaftTopY - 0.024 * S, -0.040 * S);
    animGroup.add(braceCuff2);
    cuffGeo.dispose();

    // 4. Double-Sided Alpine Head Assembly (Pick & Adze)
    const headPivotY = shaftTopY + 0.040 * S;
    const headPivotZ = -0.052 * S;
    const headCenter = new THREE.Vector3(0.052 * S, headPivotY, headPivotZ);

    // Pick (Front curved spike with climbing serrated notches on the bottom)
    const px = L.pickW * 0.62;
    const py = L.headH * 0.42;
    const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.022 * S],
        [-px * 0.35, 0.026 * S],
        [-px * 0.72, 0.016 * S],
        [-px, -0.012 * S],          // Extreme point of the front pick
        [-px * 0.84, -0.018 * S],
        [-px * 0.68, -0.012 * S],    // Secondary tooth hook
        [-px * 0.52, -0.022 * S],    // Primary tooth hook
        [-px * 0.35, -0.016 * S],
        [0, -0.024 * S],
        [px * 0.28, -0.026 * S],
        [px * 0.56, -0.012 * S],     // Rear hammer/adze wedge point
        [px * 0.48, 0.018 * S],
        [px * 0.22, 0.024 * S]
    ], L.headThick * 0.64, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);

    const pickMesh = markNamedPart(makeMesh('weapon_head_pick', pickGeo, matSteel));
    pickMesh.position.copy(headCenter);
    pickMesh.rotation.y = Math.PI; // Face +Z cutting forward
    animGroup.add(pickMesh);
    pickGeo.dispose();

    // Reinforced central mounting clamp enclosing the pick to the shaft
    const headClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThick * 1.15, 0.076 * S, 0.088 * S, 0.014 * S, 2, 2.5));
    const headClamp = markNamedPart(makeMesh('weapon_head_clamp', headClampGeo, matMount));
    headClamp.position.copy(headCenter);
    animGroup.add(headClamp);
    headClampGeo.dispose();

    // Rivets locking head assembly together (chunky, Pop Mart style)
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`head_clamp_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.headThick * 0.55), headPivotY + sz * 0.022 * S, headPivotZ + sz * 0.018 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Emblem Decal on the mount head clamp
    const emblemMat = makeCanvasDecal('mat_axe_emblem', (ctx, w, h) => {
        ctx.fillStyle = pal.insulation;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.steel;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        
        // Ice crystal emblem geometry
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.15);
        ctx.lineTo(w * 0.75, h * 0.35);
        ctx.lineTo(w * 0.5, h * 0.85);
        ctx.lineTo(w * 0.25, h * 0.35);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('axe_mount_emblem', headClamp, emblemMat, [0.048 * S, 0.048 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Dynamic Cryogenic Energy Gem Core (Cryo Chamber inside Axe Head)
    const cryoChamberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThick * 0.84, 0.034 * S, 0.048 * S, 0.008 * S, 2, 2.5));
    const cryoChamber = makeMesh('head_cryo_chamber', cryoChamberGeo, matMount);
    cryoChamber.position.set(headCenter.x, headCenter.y, headCenter.z - 0.024 * S);
    animGroup.add(cryoChamber);
    cryoChamberGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [headCenter.x, headCenter.y, headCenter.z - 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.002 * S, bobHz: 1.2 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Bottom Anchoring Spike (Spike Pommel)
    const pommelY = gripRes.pommelBottomY;
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [-0.018 * S, 0.048 * S],
        [0.018 * S, 0.048 * S]
    ], L.headThick * 0.52, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const bottomSpike = markNamedPart(makeMesh('weapon_bottom_spike', spikeGeo, matSteel));
    bottomSpike.position.set(0, pommelY - 0.016 * S, 0);
    animGroup.add(bottomSpike);
    spikeGeo.dispose();

    // Heavy locking steel collar for the spike pommel
    const pommelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThick * 0.72, 0.032 * S, 0.038 * S, 0.008 * S, 2, 2.5));
    const pommelCollar = makeMesh('weapon_pommel_collar', pommelCollarGeo, matMount);
    pommelCollar.position.set(0, pommelY + 0.008 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    // 7. Safety Mountaineering Wrist Tether (Cloth Rig)
    if (hasSafetyLeash) {
        // Carabiner harness anchor ring sitting at top of grip
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
        const anchorRing = makeMesh('weapon_harness_ring', ringGeo, matSteel);
        anchorRing.position.set(0.012 * S, shaftBotY + 0.024 * S, 0.010 * S);
        anchorRing.rotation.y = Math.PI / 4;
        animGroup.add(anchorRing);
        ringGeo.dispose();

        // Skinned tether dangling naturally using bone pivots
        const leashPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.016 * S, shaftBotY + 0.018 * S, 0.014 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-55, 55], z: [-55, 55] }
        }));
        
        // Safety rope coordinates dangling down
        const leash = makeSkinnedTube('weapon_safety_leash', [
            [0, 0, 0],
            [-0.010 * S, -0.060 * S, 0.012 * S],
            [-0.006 * S, -0.125 * S, 0.024 * S]
        ], [0.012 * S, 0.015 * S, 0.006 * S], matCloth, {
            boneCount: 3, bonePrefix: 'leash', parent: leashPivot, profile: 'ribbon', aspect: 0.28
        });

        for (const b of leash.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] } });
        }
    }

    // 8. Weapon Rig Sockets & Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [headCenter.x - px * 0.80, headCenter.y - 0.012 * S, headCenter.z], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_ice_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}