// Asset: fishing_kayak_paddle | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: #4 Handheld Weapon (Modular Tool) | Rig: handheld_showcase

export const meta = {
    id: 'fishing_kayak_paddle',
    name: 'Cozy Kayak Paddle',
    pack: 'fishing_cozy',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional'],
    sceneTags: ['weapon', 'tool', 'paddle', 'kayak', 'fishing', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        paddleLength: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.10 },
        bladeStyle: { type: 'select', group: 'structure', default: 'asymmetrical_spoon', options: ['asymmetrical_spoon', 'symmetric_touring', 'wide_dihedral'] },
        hasDripRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Touring Spoon Paddle', values: { rarity: 'rare', accentColor: '', paddleLength: 1.85, bladeStyle: 'asymmetrical_spoon', hasDripRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Creek Paddle', values: { rarity: 'common', accentColor: '', paddleLength: 1.55, bladeStyle: 'symmetric_touring', hasDripRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Wide Paddle', values: { rarity: 'legendary', accentColor: '', paddleLength: 2.15, bladeStyle: 'wide_dihedral', hasDripRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Deep-Water Paddle', values: { rarity: 'legendary', accentColor: '#00E5FF', paddleLength: 1.95, bladeStyle: 'wide_dihedral', hasDripRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'River Raider Blade', values: { rarity: 'rare', accentColor: '#FF9E2C', paddleLength: 1.75, bladeStyle: 'symmetric_touring', hasDripRings: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fishing_kayak_boat', 'cozy_life_vest', 'fishing_cozy_rod', 'wooden_dock_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const paddleLength = clamp(options.paddleLength, 1.55, 2.15, 1.85);
    const bladeStyle = pick(options.bladeStyle, ['asymmetrical_spoon', 'symmetric_touring', 'wide_dihedral'], 'asymmetrical_spoon');
    const hasDripRings = options.hasDripRings !== undefined ? Boolean(options.hasDripRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, paddleLength, bladeStyle, hasDripRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { shaft: '#6E4726', blade: '#525964', trim: '#3A414A', grip: '#3A414A', glow: '#FF9E2C' },
        rare: { shaft: '#9C6B3F', blade: '#2F6FD6', trim: '#D4A24C', grip: '#2E333B', glow: '#00E5FF' },
        legendary: { shaft: '#3A414A', blade: '#C93B4B', trim: '#D4A24C', grip: '#5A3A22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration
    const L = strictLayout({
        S,
        shaftLen: paddleLength * S,
        shaftR: 0.016 * S,
        gripLen: 0.28 * S,
        bladeLen: 0.42 * S,
        bladeW: 0.16 * S,
        bladeThick: 0.014 * S,
        dripRingW: 0.012 * S,
        dripRingR: 0.024 * S
    });

    // Material definitions
    const matShaft = makeMat('mat_pad_shaft', 'wood_natural', { color: pal.shaft, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matBlade = makeMat('mat_pad_blade', 'primary_surface', { color: pal.blade, roughness: 0.45, metalness: 0.06 });
    const matTrim = makeMat('mat_pad_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_pad_grip', 'metal_hardware', { color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matCore = makeMat('mat_pad_core', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.58 });
    const matEmissive = makeMat('mat_pad_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_shaft) matByName.mat_pad_shaft.color.set(p.shaft);
        if (matByName.mat_pad_blade) matByName.mat_pad_blade.color.set(p.blade);
        if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
        if (matByName.mat_pad_grip) matByName.mat_pad_grip.color.set(p.grip);
        if (matByName.mat_pad_glow) {
            matByName.mat_pad_glow.color.set(g);
            setDayEmissive(matByName.mat_pad_glow, g, 0.2);
            setNightEmissive(matByName.mat_pad_glow, g, 1.5);
        }
    });

    // Central core alignment group
    const mainGroup = makeOffsetGroup(animGroup, 'pad_assembly', { rot: [0, 0, 0], pos: [0, 0, 0] });

    // 1. Shaft structure
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2, L.shaftLen, L.shaftR * 2, L.shaftR * 0.98, 3, 2.5));
    const shaftMesh = markNamedPart(makeMesh('paddle_shaft', shaftGeo, matShaft));
    mainGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Center collar join
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2.5, 0.08 * S, L.shaftR * 2.5, L.shaftR * 0.4, 2, 2.5));
    const collarMesh = markNamedPart(makeMesh('paddle_center_collar', collarGeo, matTrim));
    collarMesh.position.set(0, 0, 0);
    mainGroup.add(collarMesh);
    collarGeo.dispose();

    // 2. Hand Grips (Ergonomic symmetrical dual-grips)
    const gripPositionsY = [L.shaftLen * 0.18, -L.shaftLen * 0.18];
    gripPositionsY.forEach((gY, idx) => {
        const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2.22, L.gripLen, L.shaftR * 2.22, L.shaftR * 0.25, 2, 2.5));
        const gripMesh = markNamedPart(makeMesh(`paddle_grip_${idx === 0 ? 'top' : 'bot'}`, gripGeo, matGrip));
        gripMesh.position.set(0, gY, 0);
        mainGroup.add(gripMesh);
        gripGeo.dispose();
    });

    // 3. Drip Rings (Sits on shaft just above the blade insertion point)
    const ringOffsetFromEnd = L.bladeLen + 0.06 * S;
    if (hasDripRings) {
        const ringPositionsY = [L.shaftLen * 0.5 - ringOffsetFromEnd, -L.shaftLen * 0.5 + ringOffsetFromEnd];
        ringPositionsY.forEach((rY, idx) => {
            const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dripRingR * 2, L.dripRingW, L.dripRingR * 2, L.dripRingR * 0.22, 2, 2.5));
            const ringMesh = markNamedPart(makeMesh(`paddle_drip_ring_${idx === 0 ? 'top' : 'bot'}`, ringGeo, matTrim));
            ringMesh.position.set(0, rY, 0);
            mainGroup.add(ringMesh);
            ringGeo.dispose();
        });
    }

    // 4. Custom Blade Sculpting (Symmetrical ends, optionally asymmetric/spoon orientation)
    // 2D Profile generation depending on the selected bladeStyle
    let bladePoints = [];
    const bw = L.bladeW * 0.5;
    const bl = L.bladeLen;

    if (bladeStyle === 'asymmetrical_spoon') {
        bladePoints = [
            [0, 0],
            [-bw * 0.42, bl * 0.12],
            [-bw * 0.88, bl * 0.34],
            [-bw * 1.00, bl * 0.62], // Asymmetric swell
            [-bw * 0.82, bl * 0.88],
            [0, bl],                  // Spoon tip center
            [bw * 0.64, bl * 0.88],
            [bw * 0.82, bl * 0.62],
            [bw * 0.72, bl * 0.34],
            [bw * 0.34, bl * 0.12]
        ];
    } else if (bladeStyle === 'symmetric_touring') {
        bladePoints = [
            [0, 0],
            [-bw * 0.56, bl * 0.15],
            [-bw * 0.88, bl * 0.45],
            [-bw * 0.88, bl * 0.75],
            [-bw * 0.42, bl * 0.95],
            [0, bl],
            [bw * 0.42, bl * 0.95],
            [bw * 0.88, bl * 0.75],
            [bw * 0.88, bl * 0.45],
            [bw * 0.56, bl * 0.15]
        ];
    } else { // wide_dihedral
        bladePoints = [
            [0, 0],
            [-bw * 0.72, bl * 0.10],
            [-bw * 1.05, bl * 0.40],
            [-bw * 1.05, bl * 0.70],
            [-bw * 0.62, bl * 0.95],
            [0, bl],
            [bw * 0.62, bl * 0.95],
            [bw * 1.05, bl * 0.70],
            [bw * 1.05, bl * 0.40],
            [bw * 0.72, bl * 0.10]
        ];
    }

    const bladeThickVal = L.bladeThick;

    // Extrude the paddle blade
    // Axis: 'x' rotates the plane so that width matches Z-axis, length sits on Y, thickness is flat along X.
    const bladeBaseGeo = makeBeveledExtrude(bladePoints, bladeThickVal, 0.006 * S, {
        axis: 'x',
        cornerRadius: 0.008 * S,
        bevelSegments: 2,
        creaseDeg: 35
    });
    const bladeGeo = bakeConvexEdgeHighlight(bladeBaseGeo, 0.15);

    // Assembly of top and bottom blades (offset symmetrically)
    const bladeConfigs = [
        { name: 'top', y: L.shaftLen * 0.5 - 0.04 * S, rotZ: 0 },
        { name: 'bot', y: -L.shaftLen * 0.5 + 0.04 * S, rotZ: Math.PI } // Flipped blade
    ];

    bladeConfigs.forEach((cfg) => {
        const bladeOffsetGroup = makeOffsetGroup(mainGroup, `blade_offset_${cfg.name}`, { rot: [0, 0, cfg.rotZ], pos: [0, cfg.y, 0] });
        
        // Solid molded socket attachment
        const socketCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2.8, 0.08 * S, L.shaftR * 2.8, L.shaftR * 0.35, 2, 2.5));
        const socketCollar = makeMesh(`blade_socket_${cfg.name}`, socketCollarGeo, matTrim);
        socketCollar.position.set(0, 0.02 * S, 0);
        bladeOffsetGroup.add(socketCollar);
        socketCollarGeo.dispose();

        // Main paddle blade mesh
        const bMesh = makeMesh(`blade_foil_${cfg.name}`, bladeGeo, matBlade);
        bMesh.position.set(0, 0, 0);
        bladeOffsetGroup.add(markNamedPart(bMesh));

        // Dihedral center spine reinforcing ridge (added on both front and back faces)
        const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 1.8, bl * 0.76, L.shaftR * 0.8, L.shaftR * 0.3, 2, 2.5));
        
        const spineFront = makeMesh(`blade_spine_f_${cfg.name}`, spineGeo, matCore);
        spineFront.position.set(bladeThickVal * 0.52, bl * 0.38, 0);
        bladeOffsetGroup.add(spineFront);

        const spineBack = makeMesh(`blade_spine_b_${cfg.name}`, spineGeo, matCore);
        spineBack.position.set(-bladeThickVal * 0.52, bl * 0.38, 0);
        bladeOffsetGroup.add(spineBack);
        spineGeo.dispose();

        // High fidelity decorative graphic decal on the paddle face
        const brandDecalMat = makeCanvasDecal(`mat_decal_brand_${cfg.name}`, (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.trim;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.shaft;
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(15, 15, w - 30, h - 30);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.35, metalness: 0.1 });

        mountSurfaceDecal(`blade_decal_${cfg.name}`, bMesh, brandDecalMat, [0.08 * S, 0.08 * S], {
            face: '+x',
            surfaceOffset: 0.005 * S,
            parent: mainGroup
        });
    });

    bladeGeo.dispose();

    // 5. Ambient glowing details under night mode / legend status
    if (roleProfile.enableEnergyCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('glowing_core_pivot', mainGroup, [0, 0, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2.8, 0.04 * S, L.shaftR * 2.8, L.shaftR * 0.35, 2, 2.5));
        corePivot.add(makeMesh('paddle_glowing_ring', gemGeo, matEmissive, false));
        gemGeo.dispose();
    }

    // Standard hand grip sockets for integration into Character system
    addSocket('grip', mainGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', mainGroup, [0, -0.15 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', mainGroup, [0, L.shaftLen * 0.5 + L.bladeLen - 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_splash'] });

    // Procedural collider for selection, raycasts and physics
    addAutoCollider(mainGroup, { name: 'col_paddle_main', type: 'capsule', axis: 'y', parentNode: mainGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}