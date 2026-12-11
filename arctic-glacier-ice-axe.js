// Asset: arctic_glacier_ice_axe | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'arctic_glacier_ice_axe',
    name: 'Arctic Glacier Ice Axe',
    pack: 'camping_outdoor',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'climbing_tool', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'ice_axe', 'climbing', 'survival', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.65, min: 0.50, max: 0.85, step: 0.05 },
        axeHeadWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasTetherWristStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Mountaineer', values: { rarity: 'rare', accentColor: '', shaftLength: 0.65, axeHeadWidth: 0.28, hasTetherWristStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Ice Pick', values: { rarity: 'rare', accentColor: '', shaftLength: 0.50, axeHeadWidth: 0.22, hasTetherWristStrap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tundra Breaker Pick', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.85, axeHeadWidth: 0.36, hasTetherWristStrap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Frost Pick', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.70, axeHeadWidth: 0.30, hasTetherWristStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Serrated Crevasse Pick', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.60, axeHeadWidth: 0.34, hasTetherWristStrap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'stylized_treasure_chest', 'arctic_climbing_boots', 'outdoor_sleeping_bag'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.50, 0.85, 0.65);
    const axeHeadWidth = clamp(options.axeHeadWidth, 0.22, 0.36, 0.28);
    const hasTetherWristStrap = options.hasTetherWristStrap !== undefined ? Boolean(options.hasTetherWristStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, axeHeadWidth, hasTetherWristStrap, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 60-30-10 Color Palettes matching our Chibi Vinyl aesthetics
    const PALETTES = {
        rare: { shaft: '#7A828E', head: '#B8C4D0', trim: '#525964', grip: '#5A3A22', strap: '#C93B4B', glow: '#00E5FF' },
        epic: { shaft: '#3A414A', head: '#DCE4EC', trim: '#D4A24C', grip: '#3A2838', strap: '#A371F7', glow: '#A371F7' },
        legendary: { shaft: '#5A3A22', head: '#E2C285', trim: '#EEF5FB', grip: '#2E333B', strap: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        gripLen: 0.22 * S,
        gripR: 0.024 * S,
        headW: axeHeadWidth * S,
        headThickX: 0.046 * S,
        collarH: 0.08 * S,
        spikeH: 0.05 * S
    });

    // PBR Roughness Ladder
    const matShaft = makeMat('mat_axe_shaft', 'primary_surface', { color: pal.shaft, roughness: 0.70, metalness: 0.05, microKind: 'wood' });
    const matHead = makeMat('mat_axe_head', 'metal_hardware', { color: pal.head, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_axe_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85 });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matStrap = makeMat('mat_axe_strap', 'cloth_accent', { color: pal.strap, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matCoreGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_shaft) matByName.mat_axe_shaft.color.set(p.shaft);
        if (matByName.mat_axe_head) matByName.mat_axe_head.color.set(p.head);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_strap) matByName.mat_axe_strap.color.set(p.strap);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.2);
            setNightEmissive(matByName.mat_axe_gem, g, 1.5);
        }
    });

    // 1. Grip & Shaft Base (Zero at Grip-Center)
    // Grip uses buildSculptedWeaponGrip starting from Y=-L.gripLen*0.5 to Y=L.gripLen*0.5
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCoreGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    // Center gripRes group at [0,0,0]
    gripRes.group.position.set(0, 0, 0);
    animGroup.add(markNamedPart(gripRes.group));

    const shaftTopY = L.shaftLen * 0.5;
    const shaftBottomY = -L.shaftLen * 0.5;

    // Shaft extension (from top of grip to bottom of head collar)
    const shaftExtLength = (shaftTopY - L.collarH) - gripRes.topY;
    if (shaftExtLength > 0.01) {
        const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 1.6, shaftExtLength, L.gripR * 2.1, 0.008 * S, 2, 2.5));
        const shaftMesh = markNamedPart(makeMesh('axe_shaft_extension', shaftGeo, matShaft));
        shaftMesh.position.set(0, gripRes.topY + shaftExtLength * 0.5, 0);
        animGroup.add(shaftMesh);
        shaftGeo.dispose();
    }

    // Bottom Steel Spike / Pick Counterweight
    const bottomCapY = gripRes.pommelBottomY;
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0], [0, -L.spikeH], [0.012 * S, 0], [0.016 * S, 0.02 * S], [-0.016 * S, 0.02 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const bottomSpike = markNamedPart(makeMesh('axe_bottom_spike', spikeGeo, matTrim));
    bottomSpike.position.set(0, bottomCapY, 0);
    animGroup.add(bottomSpike);
    spikeGeo.dispose();

    // 2. Climbing Head Collar (Top-heavy transition anchor)
    const headPivotY = shaftTopY - L.collarH * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.15, L.collarH, L.headThickX * 1.6, 0.012 * S, 2, 2.2));
    const collarMesh = markNamedPart(makeMesh('axe_head_collar', collarGeo, matTrim));
    collarMesh.position.set(0, headPivotY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 3. Sculpted Ice Axe Head (Curved Pick + Flat Adze)
    // Oriented: +Z = Pick (Curved, pointed), -Z = Adze (Flat, flared shovel)
    const hw = L.headW * 0.5;
    const pickXPoints = [
        [0.014 * S, headPivotY + 0.018 * S], // Top flat anchor
        [hw * 0.2, headPivotY + 0.024 * S],
        [hw * 0.6, headPivotY + 0.014 * S],
        [hw * 0.95, headPivotY - 0.038 * S], // Lower pick tip
        [hw, headPivotY - 0.065 * S],       // Sharp pointed tip
        [hw * 0.88, headPivotY - 0.06 * S], // Under-pick curved blade
        [hw * 0.6, headPivotY - 0.015 * S], // Serrated teeth area start
        [hw * 0.4, headPivotY - 0.01 * S],
        [hw * 0.1, headPivotY - 0.012 * S], // Throat
        [-hw * 0.2, headPivotY - 0.012 * S], // Adze neck transition bottom
        [-hw * 0.85, headPivotY - 0.024 * S], // Flat shovel flare bottom
        [-hw, headPivotY - 0.015 * S],       // Adze rear tip bottom
        [-hw, headPivotY + 0.012 * S],       // Adze rear tip top
        [-hw * 0.8, headPivotY + 0.018 * S], // Adze neck top
        [-hw * 0.1, headPivotY + 0.018 * S]  // Transition collar top
    ];

    const axeHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickXPoints, L.headThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);
    const axeHeadMesh = markNamedPart(makeMesh('axe_sculpted_head', axeHeadGeo, matHead));
    axeHeadMesh.position.set(0, 0, 0);
    animGroup.add(axeHeadMesh);
    axeHeadGeo.dispose();

    // Secondary Detail: Adze Shovel Flared Wing (Tilted cross-flange)
    const adzeFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.5, 0.008 * S, 0.064 * S, 0.004 * S, 2, 2.2));
    const adzeFlange = markNamedPart(makeMesh('axe_adze_flange', adzeFlangeGeo, matTrim));
    adzeFlange.position.set(0, headPivotY + 0.002 * S, -hw * 0.92);
    adzeFlange.rotation.x = Math.PI * 0.12; // Slight ergonomic tilt
    animGroup.add(adzeFlange);
    adzeFlangeGeo.dispose();

    // Decorative Rivets & Mountaineer Emblem Decal
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const sideOffsets = [-0.5, 0.5];
    for (const sx of sideOffsets) {
        const riv1 = makeMesh(`axe_collar_rivet_f_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matTrim);
        riv1.position.set(sx * (L.headThickX * 1.2), headPivotY + 0.025 * S, 0.02 * S);
        animGroup.add(riv1);

        const riv2 = makeMesh(`axe_collar_rivet_b_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matTrim);
        riv2.position.set(sx * (L.headThickX * 1.2), headPivotY - 0.025 * S, -0.02 * S);
        animGroup.add(riv2);
    }
    rivetGeo.dispose();

    const compassDecal = makeCanvasDecal('mat_axe_emblem', (ctx, w, h) => {
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.head;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        
        ctx.fillStyle = glowHex;
        // Draw a clean Chibi Mountain / Compass star hybrid
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2);
        ctx.lineTo(w * 0.8, h * 0.75);
        ctx.lineTo(w * 0.5, h * 0.6);
        ctx.lineTo(w * 0.2, h * 0.75);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.40 });
    mountSurfaceDecal('axe_collar_emblem', collarMesh, compassDecal, [0.048 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0055 * S, parent: animGroup
    });

    // 4. Energy Core Core Gem (Rotary Glowing Gem inside Adze-head transition)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headPivotY + 0.004 * S, hw * 0.24], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.002 * S, bobHz: 0.8 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const coreGemMesh = makeMesh('axe_core_gem', gemGeo, matCoreGem, false);
    corePivot.add(coreGemMesh);
    gemGeo.dispose();

    // 5. Wrist Strap & Leash (Skinned Tube)
    if (hasTetherWristStrap) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
        const tetherRing = makeMesh('axe_tether_ring', ringGeo, matTrim);
        tetherRing.position.set(0, headPivotY - 0.052 * S, 0.035 * S);
        tetherRing.rotation.x = Math.PI * 0.5;
        animGroup.add(tetherRing);
        ringGeo.dispose();

        const strapPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, headPivotY - 0.052 * S, 0.045 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-55, 55], z: [-55, 55] }
        }));

        const strapRig = makeSkinnedTube('axe_wrist_strap', [
            [0, 0, 0],
            [-0.012 * S, -0.05 * S, 0.025 * S],
            [-0.025 * S, -0.11 * S, 0.045 * S]
        ], [0.012 * S, 0.016 * S, 0.006 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: strapPivot, profile: 'ribbon', aspect: 0.24
        });

        for (const b of strapRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Sockets, Colliders & Finalization
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -L.gripLen * 0.35, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headPivotY - 0.065 * S, hw], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}