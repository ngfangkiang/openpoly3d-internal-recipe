// Asset: bone_harpoon | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bone_harpoon',
    name: 'Bone Harpoon',
    pack: 'fishing_cozy',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'thrown', 'rope_tether'],
    sceneTags: ['weapon', 'spear', 'harpoon', 'bone', 'fishing', 'tribal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.45, step: 0.10 },
        headWidth: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.16, step: 0.02 },
        hasRopeWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tidal Bone Harpoon', values: { rarity: 'rare', accentColor: '', shaftLength: 1.15, headWidth: 0.12, hasRopeWrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scavenger Skewer', values: { rarity: 'rare', accentColor: '', shaftLength: 0.95, headWidth: 0.08, hasRopeWrap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Leviathan Spine Harpoon', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.45, headWidth: 0.16, hasRopeWrap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Glow Piercer', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.20, headWidth: 0.13, hasRopeWrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Hunter Spike', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 1.10, headWidth: 0.15, hasRopeWrap: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_fishing_boat', 'stylized_tackle_box', 'sea_serpent_skull', 'fishing_pier_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.95, 1.45, 1.15);
    const headWidth = clamp(options.headWidth, 0.08, 0.16, 0.12);
    const hasRopeWrap = options.hasRopeWrap !== undefined ? Boolean(options.hasRopeWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headWidth, hasRopeWrap, nightMode, scale: S });

    const PALETTES = {
        rare: { bone: '#EEEDE4', wood: '#6E4726', rope: '#C6A15C', wraps: '#805E3F', glow: '#FF9E2C' },
        epic: { bone: '#D6E2E6', wood: '#2C313A', rope: '#7B8E8A', wraps: '#4C566A', glow: '#00E5FF' },
        legendary: { bone: '#FFFDF0', wood: '#1E222A', rope: '#D4A24C', wraps: '#8B2635', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, shaftLen: shaftLength * S, shaftR: 0.016 * S,
        gripLen: 0.24 * S, gripR: 0.022 * S,
        headLen: 0.32 * S, headW: headWidth * S, headThickX: 0.038 * S
    });

    const matBone = makeMat('mat_harpoon_bone', 'organic_skin', { color: pal.bone, roughness: 0.76, metalness: 0.02, microKind: 'horn_bone' });
    const matWood = makeMat('mat_harpoon_wood', 'wood_natural', { color: pal.wood, roughness: 0.82, metalness: 0.04 });
    const matRope = makeMat('mat_harpoon_rope', 'cloth_accent', { color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matWraps = makeMat('mat_harpoon_wraps', 'secondary_trim', { color: pal.wraps, roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_harpoon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_harpoon_bone) matByName.mat_harpoon_bone.color.set(p.bone);
        if (matByName.mat_harpoon_wood) matByName.mat_harpoon_wood.color.set(p.wood);
        if (matByName.mat_harpoon_rope) matByName.mat_harpoon_rope.color.set(p.rope);
        if (matByName.mat_harpoon_wraps) matByName.mat_harpoon_wraps.color.set(p.wraps);
        if (matByName.mat_harpoon_glow) {
            matByName.mat_harpoon_glow.color.set(g);
            setDayEmissive(matByName.mat_harpoon_glow, g, 0.25);
            setNightEmissive(matByName.mat_harpoon_glow, g, 1.5);
        }
    });

    // 1. Shaft (Spear body)
    const shaftPivot = markNamedPart(mountPivotAtLocal('shaft_pivot', animGroup, [0, 0, 0], { role: 'machinery_pivot' }));
    const cylGeo = new THREE.CylinderGeometry(L.shaftR, L.shaftR * 0.9, L.shaftLen, 8, 4);
    const shaftMesh = makeMesh('harpoon_shaft', cylGeo, matWood);
    // Align so grip-center is at [0,0,0]
    shaftMesh.position.set(0, L.shaftLen * 0.15, 0);
    shaftPivot.add(shaftMesh);
    cylGeo.dispose();

    // 2. Leather Wrap Grip Area
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.1, L.gripLen, L.gripR * 2.1, 0.006 * S, 2, 2));
    const gripMesh = makeMesh('harpoon_grip_wrap', gripGeo, matWraps);
    gripMesh.position.set(0, 0, 0); // centered at main socket
    shaftPivot.add(gripMesh);
    gripGeo.dispose();

    // 3. Bone Pointy Harpoon Head
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', shaftPivot, [0, L.shaftLen * 0.65, 0], { role: 'equipment_head' }));
    
    // Barbed Bone head design (chunky tribal shape)
    const hw = L.headW * 0.5;
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],                         // Base
        [hw * 0.45, 0.04 * S],          // Widening flare
        [hw * 0.95, 0.12 * S],          // Sharp primary barb outer point
        [hw * 0.25, 0.10 * S],          // Inner barb recess
        [hw * 0.55, 0.18 * S],          // Secondary barb outer point
        [hw * 0.15, 0.16 * S],          // Inner recess
        [0, L.headLen],                 // Piercing tip
        [-hw * 0.15, 0.16 * S],
        [-hw * 0.55, 0.18 * S],
        [-hw * 0.25, 0.10 * S],
        [-hw * 0.95, 0.12 * S],
        [-hw * 0.45, 0.04 * S]
    ], L.headThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    
    const headMesh = makeMesh('harpoon_bone_head', headGeo, matBone);
    headMesh.position.set(0, 0, 0);
    headPivot.add(headMesh);
    headGeo.dispose();

    // 4. Bone-to-Shaft Bindings (Socket socket sleeves & rope)
    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2.8, 0.075 * S, L.shaftR * 2.8, 0.005 * S, 2, 2));
    const sleeveMesh = makeMesh('harpoon_shaft_sleeve', sleeveGeo, matWraps);
    sleeveMesh.position.set(0, -0.015 * S, 0);
    headPivot.add(sleeveMesh);
    sleeveGeo.dispose();

    // Rope wrap visual at the neck
    if (hasRopeWrap) {
        const ropeGeo = new THREE.TorusGeometry(L.shaftR * 1.5, 0.007 * S, 6, 12);
        for (let i = 0; i < 3; i++) {
            const wrap = makeMesh(`rope_wrap_${i}`, ropeGeo, matRope);
            wrap.position.set(0, -0.04 * S + (i * 0.012 * S), 0);
            wrap.rotation.x = Math.PI / 2 + (0.1 * (i - 1));
            headPivot.add(wrap);
        }
        ropeGeo.dispose();
    }

    // 5. Tribal Engravings (Decal)
    const engravingMat = makeCanvasDecal('mat_harpoon_engravings', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.bone;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.lineJoin = 'round';
        
        // Tribal swirl / waves
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.1);
        ctx2d.bezierCurveTo(w * 0.8, h * 0.3, w * 0.2, h * 0.6, w * 0.5, h * 0.9);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.1 });
    
    mountSurfaceDecal('bone_head_decal_l', headMesh, engravingMat, [0.08 * S, 0.15 * S], { face: '+x', surfaceOffset: 0.0035 * S, parent: headPivot });
    mountSurfaceDecal('bone_head_decal_r', headMesh, engravingMat, [0.08 * S, 0.15 * S], { face: '-x', surfaceOffset: 0.0035 * S, parent: headPivot });

    // 6. Glowing Gem Socket (for abyssal and epic/legendary versions)
    const gemPivot = markNamedPart(mountPivotAtLocal('gem_pivot', headPivot, [0, 0.09 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.016 * S, 0)));
    const gemMesh = makeMesh('harpoon_gem', gemGeo, matGlow);
    gemPivot.add(gemMesh);
    gemGeo.dispose();

    // 7. Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -L.shaftLen * 0.25, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.shaftLen * 0.65 + L.headLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_harpoon_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}