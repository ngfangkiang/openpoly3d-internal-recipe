// Asset: woodland_ranger_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (Ranger Recurve Longbow with Elven Crystal Core)

export const meta = {
    id: 'woodland_ranger_longbow',
    name: 'Woodland Ranger Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_mandatory', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'longbow', 'ranger', 'elven', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.05 },
        limbThickness: { type: 'number', group: 'proportion', default: 0.048, min: 0.038, max: 0.058, step: 0.004 },
        hasReinforcements: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sylvan Recurve Bow', values: { rarity: 'epic', accentColor: '', bowSpan: 1.15, limbThickness: 0.048, hasReinforcements: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stalker Shortbow', values: { rarity: 'rare', accentColor: '', bowSpan: 0.95, limbThickness: 0.038, hasReinforcements: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Elven Greatbow', values: { rarity: 'legendary', accentColor: '', bowSpan: 1.35, limbThickness: 0.058, hasReinforcements: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Eclipse Bow', values: { rarity: 'legendary', accentColor: '#00E5FF', bowSpan: 1.20, limbThickness: 0.048, hasReinforcements: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wildwood Heavy Bow', values: { rarity: 'epic', accentColor: '#FF9E2C', bowSpan: 1.10, limbThickness: 0.054, hasReinforcements: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'sylvan_quiver_pack', 'starlight_arrow_ammo', 'ranger_stealth_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowSpan = clamp(options.bowSpan, 0.95, 1.35, 1.15);
    const limbThickness = clamp(options.limbThickness, 0.038, 0.058, 0.048);
    const hasReinforcements = options.hasReinforcements !== undefined ? Boolean(options.hasReinforcements) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bowSpan, limbThickness, hasReinforcements, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 60-30-10 Color Scheme (Woodland Elf Theme)
    const PALETTES = {
        rare: { wood: '#6E4726', trim: '#D4A24C', hardware: '#7A828E', grip: '#5A3A22', glow: '#56A846' },
        epic: { wood: '#9C6B3F', trim: '#3B8C5A', hardware: '#B8C4D0', grip: '#4A3222', glow: '#2F6FD6' },
        legendary: { wood: '#3A414A', trim: '#C93B4B', hardware: '#D4A24C', grip: '#2E333B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration mapped along Y axis (weapon length)
    const L = strictLayout({
        S,
        gripLen: 0.18 * S,
        gripR: 0.026 * S,
        bowH: bowSpan * S,
        limbThick: limbThickness * S,
        riserW: 0.075 * S,
        crystalR: 0.032 * S
    });

    // PBR Materials Ladder (Structured Spec)
    const matWood = makeMat('mat_bow_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark' });
    const matTrim = makeMat('mat_bow_trim', 'secondary_trim', { color: pal.trim, roughness: 0.45, metalness: 0.05, microKind: 'leather' });
    const matMetal = makeMat('mat_bow_metal', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', { color: pal.grip, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matCrystal = makeMat('mat_bow_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', { color: '#EEF5FB', roughness: 0.60, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_trim) matByName.mat_bow_trim.color.set(p.trim);
        if (matByName.mat_bow_metal) matByName.mat_bow_metal.color.set(p.hardware);
        if (matByName.mat_bow_crystal) {
            matByName.mat_bow_crystal.color.set(g);
            setDayEmissive(matByName.mat_bow_crystal, g, 0.4);
            setNightEmissive(matByName.mat_bow_crystal, g, 1.5);
        }
    });

    // 1. Central Ergonomic Grip & Riser Core
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbThick * 1.35, L.gripLen * 1.4, L.riserW * 1.1, 0.015 * S, 2, 2.5));
    const riser = markNamedPart(makeMesh('bow_riser', riserGeo, matWood));
    riser.position.set(0, 0, 0);
    animGroup.add(riser);
    riserGeo.dispose();

    // 2. Central Energy Crystal Core (Elven Soul Gem)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.crystalR, 0)));
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matCrystal, false));
    gemGeo.dispose();

    // 3. Asymmetric Ranger Forest Crest Decal on the Riser Face
    const forestCrestMat = makeCanvasDecal('mat_bow_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.wood;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 12;
        ctx.strokeRect(15, 15, w - 30, h - 30);
        ctx.fillStyle = glowHex;
        // Draw stylized Ranger Leaf/Arrow symbol
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.15);
        ctx.quadraticCurveTo(w * 0.8, h * 0.45, w * 0.5, h * 0.85);
        ctx.quadraticCurveTo(w * 0.2, h * 0.45, w * 0.5, h * 0.15);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.10 });
    mountSurfaceDecal('bow_riser_crest', riser, forestCrestMat, [0.065 * S, 0.065 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Elegant Swept Upper & Lower Limbs (Symmetrical Extrusions)
    const halfH = L.bowH * 0.5;
    const limbStep = 0.04 * S;
    const pointsUpper = [
        [0.0, L.gripLen * 0.6],
        [L.riserW * 0.32, L.gripLen * 0.8],
        [L.riserW * 0.56, halfH * 0.4],
        [L.riserW * 0.85, halfH * 0.75],
        [L.riserW * 0.32, halfH * 0.95],
        [-L.riserW * 0.18, halfH * 1.0]
    ];

    // Generatebeveled extrudes for elegant recurve arc curvature (thickened X spine)
    const limbUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        pointsUpper, L.limbThick, 0.012 * S,
        { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2 }
    ), 0.12);

    const limbUpper = markNamedPart(makeMesh('bow_limb_upper', limbUpperGeo, matWood));
    animGroup.add(limbUpper);
    limbUpperGeo.dispose();

    // Symmetrical lower limb mirrored across XZ plane (Y scale = -1)
    const pointsLower = pointsUpper.map(([z, y]) => [z, -y]);
    const limbLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        pointsLower, L.limbThick, 0.012 * S,
        { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2 }
    ), 0.12);

    const limbLower = markNamedPart(makeMesh('bow_limb_lower', limbLowerGeo, matWood));
    animGroup.add(limbLower);
    limbLowerGeo.dispose();

    // 5. Reinforcements & Metallic Limb Caps (Leaf Pattern accents)
    if (hasReinforcements) {
        const capThickness = L.limbThick * 1.15;
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);

        // Upper Limb Cap & String Ring
        const upperCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(capThickness, 0.045 * S, L.riserW * 0.45, 0.008 * S, 2, 2.5));
        const upperCap = makeMesh('bow_limb_cap_upper', upperCapGeo, matMetal);
        upperCap.position.set(0, halfH * 0.97, -L.riserW * 0.06);
        animGroup.add(upperCap);
        upperCapGeo.dispose();

        const upperRing = makeMesh('bow_string_ring_upper', ringGeo, matMetal);
        upperRing.position.set(0, halfH * 0.99, -L.riserW * 0.16);
        upperRing.rotation.y = Math.PI / 2;
        animGroup.add(upperRing);

        // Lower Limb Cap & String Ring
        const lowerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(capThickness, 0.045 * S, L.riserW * 0.45, 0.008 * S, 2, 2.5));
        const lowerCap = makeMesh('bow_limb_cap_lower', lowerCapGeo, matMetal);
        lowerCap.position.set(0, -halfH * 0.97, -L.riserW * 0.06);
        animGroup.add(lowerCap);
        lowerCapGeo.dispose();

        const lowerRing = makeMesh('bow_string_ring_lower', ringGeo, matMetal);
        lowerRing.position.set(0, -halfH * 0.99, -L.riserW * 0.16);
        lowerRing.rotation.y = Math.PI / 2;
        animGroup.add(lowerRing);

        ringGeo.dispose();
    }

    // 6. Skinned Bowstring (Hangs vertically between outer limb rings)
    // Anchors slightly offset in -Z direction to clear the grip
    const stringZ = -L.riserW * 0.18;
    const bowString = makeSkinnedTube('bow_string', [
        [0, halfH * 0.98, stringZ],
        [0, 0, stringZ + 0.012 * S], // rest position offset
        [0, -halfH * 0.98, stringZ]
    ], [0.004 * S, 0.004 * S, 0.004 * S], matString, {
        boneCount: 3, bonePrefix: 'string_joint', parent: animGroup, profile: 'round'
    });

    // 7. Sockets, Colliders, & Finalization
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('arrow_rest', animGroup, [0, 0.035 * S, 0.02 * S], [0, 0, 0], { accepts: ['projectile_ammo'] });
    addSocket('tip_fx', animGroup, [0, halfH, -L.riserW * 0.16], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_muzzle'] });

    addAutoCollider(animGroup, { name: 'col_bow_riser', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}