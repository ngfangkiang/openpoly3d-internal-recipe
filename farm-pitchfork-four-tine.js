// Asset: farm_pitchfork_four_tine | Pack: farm | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'farm_pitchfork_four_tine',
    name: 'Four-Tine Farm Pitchfork',
    pack: 'farm',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'pitchfork', 'polearm', 'farm', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'rare'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.05 },
        tineSpread: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.02 },
        hasPommelWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Harvester', values: { rarity: 'uncommon', accentColor: '', shaftLength: 1.15, tineSpread: 0.28, hasPommelWrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stable Pitchfork', values: { rarity: 'common', accentColor: '', shaftLength: 0.95, tineSpread: 0.22, hasPommelWrap: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Giant Iron Fork', values: { rarity: 'rare', accentColor: '', shaftLength: 1.35, tineSpread: 0.34, hasPommelWrap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Hayfork', values: { rarity: 'rare', accentColor: '#FF9E2C', shaftLength: 1.15, tineSpread: 0.30, hasPommelWrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Fork', values: { rarity: 'uncommon', accentColor: '#56A846', shaftLength: 1.05, tineSpread: 0.32, hasPommelWrap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_farmer', 'harvest_scythe', 'wooden_wheelbarrow', 'stylized_hay_bale'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.95, 1.35, 1.15);
    const tineSpread = clamp(options.tineSpread, 0.22, 0.34, 0.28);
    const hasPommelWrap = options.hasPommelWrap !== undefined ? Boolean(options.hasPommelWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, tineSpread, hasPommelWrap, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { metal: '#7A828E', shaft: '#9C6B3F', wrap: '#5A3A22', gem: '#525964', glow: '#525964' },
        uncommon: { metal: '#B8C4D0', shaft: '#6E4726', wrap: '#3A414A', gem: '#D4A24C', glow: '#FF9E2C' },
        rare: { metal: '#DCE4EC', shaft: '#3A414A', wrap: '#C93B4B', gem: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        shaftR: 0.024 * S,
        gripLen: 0.32 * S,
        headW: tineSpread * S,
        headH: 0.12 * S,
        headThickX: 0.056 * S,
        tineLen: 0.28 * S,
        tineR: 0.012 * S
    });

    // 5-Tier PBR Materials matching art bible
    const matMetal = makeMat('mat_fork_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86 });
    const matWood = makeMat('mat_fork_wood', 'wood_natural', { color: pal.shaft, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matWrap = makeMat('mat_fork_wrap', 'secondary_trim', { color: pal.wrap, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGem = makeMat('mat_fork_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_metal) matByName.mat_fork_metal.color.set(p.metal);
        if (matByName.mat_fork_wood) matByName.mat_fork_wood.color.set(p.shaft);
        if (matByName.mat_fork_wrap) matByName.mat_fork_wrap.color.set(p.wrap);
        if (matByName.mat_fork_gem) {
            matByName.mat_fork_gem.color.set(g);
            setDayEmissive(matByName.mat_fork_gem, g, 0.2);
            setNightEmissive(matByName.mat_fork_gem, g, 1.5);
        }
    });

    // 1. Shaft (Handle Grip & Wood Core) - Zeroed Pivot strictly centered around [0,0,0]
    // Base grip is positioned below [0,0,0] to simulate comfortable hand gripping height
    const gripYOffset = -L.shaftLen * 0.35;
    const gripRes = buildSculptedWeaponGrip({ grip: matWrap, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.shaftR * 1.08, wrapStyle: 'leather_spiral'
    });
    gripRes.group.position.set(0, gripYOffset, 0);
    animGroup.add(markNamedPart(gripRes.group));

    // Wooden shaft extending from bottom to top
    const lowerShaftLen = Math.abs(gripYOffset + gripRes.pommelBottomY);
    const upperShaftLen = L.shaftLen - lowerShaftLen;

    // Build the wooden shaft
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2, L.shaftLen, L.shaftR * 2, L.shaftR * 0.42, 2));
    const shaftMesh = markNamedPart(makeMesh('fork_shaft_wood', shaftGeo, matWood));
    shaftMesh.position.set(0, gripYOffset + L.shaftLen * 0.5 + (gripRes.pommelBottomY * 0.5), 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Head Collar & Socket Bridge (Primary Transition)
    const collarY = gripYOffset + L.shaftLen;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.shaftR * 1.6, 0], [L.shaftR * 1.4, 0.04 * S],
        [L.shaftR * 1.8, 0.09 * S], [L.shaftR * 1.3, 0.11 * S], [0, 0.11 * S]
    ], 12));
    const collarMesh = markNamedPart(makeMesh('fork_collar_socket', collarGeo, matMetal));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Secondary decorative rivets on the collar socket
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const riv = makeMesh(`collar_rivet_${i}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(angle) * L.shaftR * 1.45, collarY + 0.05 * S, Math.sin(angle) * L.shaftR * 1.45);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 3. Central Energy Core (Optional / Leveling Visuals)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY + 0.075 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.8 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0, 0.02 * S, 0.045 * S, 6, 1)));
    corePivot.add(makeMesh('fork_core_crystal', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Heavy Cross-Bar (Beveled Extrude)
    const bridgeY = collarY + 0.10 * S;
    const hbW = L.headW * 0.5;
    const crossbarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hbW, -0.015 * S], [hbW, -0.015 * S], [hbW * 0.85, 0.035 * S],
        [0, 0.055 * S], [-hbW * 0.85, 0.035 * S], [-hbW, -0.015 * S]
    ], L.headThickX, 0.01 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const crossbarMesh = markNamedPart(makeMesh('fork_crossbar', crossbarGeo, matMetal));
    crossbarMesh.position.set(0, bridgeY, 0);
    animGroup.add(crossbarMesh);
    crossbarGeo.dispose();

    // 5. Four Tines (Melengkung halus ke hadapan +Z)
    // Tines are distributed evenly along the crossbar width
    const tineZOffset = 0.025 * S; // Melengkung ke arah hadapan (+Z)
    const tinesCount = 4;
    const stepX = L.headW / (tinesCount - 1);

    for (let i = 0; i < tinesCount; i++) {
        const localX = -hbW + i * stepX;
        
        // Let us define a curved spline path for each tine bending forward slightly
        const p0 = [localX, bridgeY + 0.01 * S, 0];
        const p1 = [localX * 0.96, bridgeY + L.tineLen * 0.35, tineZOffset * 0.3];
        const p2 = [localX * 0.94, bridgeY + L.tineLen * 0.72, tineZOffset * 0.85];
        const p3 = [localX * 0.92, bridgeY + L.tineLen, tineZOffset];

        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube([p0, p1, p2, p3], [L.tineR, L.tineR * 0.85, L.tineR * 0.55, 0.002 * S], 6, 6, {
            profile: 'round',
            capEnds: true
        }), 0.14);

        const tineMesh = markNamedPart(makeMesh(`fork_tine_${i}`, tineGeo, matMetal));
        animGroup.add(tineMesh);
    }

    // 6. Sockets & Interactive Affordances
    // Bottom primary grip socket
    addSocket('grip', animGroup, [0, gripYOffset, 0], [0, 0, 0], { provides: 'weapon_melee' });
    // Hand grip off-center for high-stability two-handed holding
    addSocket('grip_offhand', animGroup, [0, gripYOffset + 0.35 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    // Attack VFX tip socket on the leading middle tine
    addSocket('tip_fx', animGroup, [stepX * 0.5, bridgeY + L.tineLen, tineZOffset], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    // Rig auto-collider wrapping the entire fork mass
    addAutoCollider(animGroup, { name: 'col_fork_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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