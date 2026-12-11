// Asset: crosscut_hand_saw | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase
// Style: Vinyl Chibi chunky hardware - highly detailed crosscut hand saw tool.

export const meta = {
    id: 'crosscut_hand_saw',
    name: 'Crosscut Hand Saw',
    pack: 'crafting_resource',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'usable_tool', 'crafting_utility'],
    sceneTags: ['tool', 'saw', 'crafting', 'woodworking', 'lumberjack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.45, max: 0.82, step: 0.05 },
        teethChunkyScale: { type: 'number', group: 'structure', default: 1.0, min: 0.7, max: 1.5, step: 0.1 },
        handleWidth: { type: 'number', group: 'proportion', default: 0.18, min: 0.15, max: 0.22, step: 0.01 },
        hasBrassEmblem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Crosscut Saw', values: { rarity: 'rare', accentColor: '', bladeLength: 0.62, teethChunkyScale: 1.0, handleWidth: 0.18, hasBrassEmblem: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chibi Handy Saw', values: { rarity: 'rare', accentColor: '', bladeLength: 0.45, teethChunkyScale: 0.8, handleWidth: 0.15, hasBrassEmblem: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Logger Great Saw', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.82, teethChunkyScale: 1.4, handleWidth: 0.22, hasBrassEmblem: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Overdrive Saw', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.65, teethChunkyScale: 1.1, handleWidth: 0.19, hasBrassEmblem: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Duty Rip Saw', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.55, teethChunkyScale: 1.5, handleWidth: 0.20, hasBrassEmblem: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'wooden_workbench', 'lumberjack_axe', 'carpenter_hammer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.45, 0.82, 0.62);
    const teethChunkyScale = clamp(options.teethChunkyScale, 0.7, 1.5, 1.0);
    const handleWidth = clamp(options.handleWidth, 0.15, 0.22, 0.18);
    const hasBrassEmblem = options.hasBrassEmblem !== undefined ? Boolean(options.hasBrassEmblem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, teethChunkyScale, handleWidth, hasBrassEmblem, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#A8B4C0', plate: '#505864', handle: '#9C6B3F', hardware: '#D4A24C', glow: '#FF9E2C' },
        epic: { blade: '#8FA0B4', plate: '#343840', handle: '#4E3629', hardware: '#C0C0C0', glow: '#00E5FF' },
        legendary: { blade: '#D8E2EC', plate: '#202428', handle: '#5E2B15', hardware: '#E5C158', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripOffsetZ: -0.02 * S,
        sawBladeLen: bladeLength * S,
        sawBladeHBase: 0.16 * S,
        sawBladeHTip: 0.07 * S,
        sawBladeThickX: 0.012 * S,
        hiltW: handleWidth * S,
        hiltH: 0.24 * S,
        hiltThickX: 0.038 * S
    });

    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', { color: pal.blade, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matPlate = makeMat('mat_saw_plate', 'metal_hardware', { color: pal.plate, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.76 });
    const matHandle = makeMat('mat_saw_handle', 'wood_natural', { color: pal.handle, roughness: 0.70, metalness: 0.04, microKind: 'bark' });
    const matHardware = makeMat('mat_saw_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_saw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_blade) matByName.mat_saw_blade.color.set(p.blade);
        if (matByName.mat_saw_plate) matByName.mat_saw_plate.color.set(p.plate);
        if (matByName.mat_saw_handle) matByName.mat_saw_handle.color.set(p.handle);
        if (matByName.mat_saw_hardware) matByName.mat_saw_hardware.color.set(p.hardware);
        if (matByName.mat_saw_glow) {
            matByName.mat_saw_glow.color.set(g);
            setDayEmissive(matByName.mat_saw_glow, g, 0.2);
            setNightEmissive(matByName.mat_saw_glow, g, 1.5);
        }
    });

    // 1. Blade Geometry Construction using beveled extrude
    // Flat top edge goes along +Y, cutting tooth edge sits along -Z
    const buildSawBladePoints = () => {
        const pts = [];
        // Top spine edge of the saw
        pts.push([0, 0]);
        pts.push([0, L.sawBladeHBase]);
        pts.push([L.sawBladeLen, L.sawBladeHTip]);

        // Front snub-nosed tip of the saw
        pts.push([L.sawBladeLen, 0.02 * S]);

        // Tooth cutting edge from tip to base (marching along -Z direction)
        const numTeeth = 14;
        const toothPitch = L.sawBladeLen / numTeeth;
        const toothDepth = 0.018 * S * teethChunkyScale;

        for (let i = numTeeth; i >= 0; i--) {
            const zCoord = i * toothPitch;
            // Linear height interpolation from base to tip
            const ratio = i / numTeeth;
            const baselineY = 0;

            // Generate jagged crosscut triangular tooth point
            pts.push([zCoord, baselineY]);
            if (i > 0) {
                pts.push([zCoord - toothPitch * 0.4, baselineY - toothDepth]);
            }
        }
        return pts;
    };

    const bladePoints = buildSawBladePoints();
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bladePoints,
        L.sawBladeThickX,
        0.0035 * S,
        { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
    ), 0.12);

    const bladeMesh = markNamedPart(makeMesh('saw_blade', bladeGeo, matBlade));
    // Position blade slightly offset from the grip hilt slot
    bladeMesh.position.set(0, -L.sawBladeHBase * 0.35, L.gripOffsetZ + 0.04 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // 2. Closed D-Shaped Wood Handle (Chunky retro aesthetic)
    const buildHandlePoints = () => {
        const pts = [];
        const hw = L.hiltW * 0.5;
        const hh = L.hiltH * 0.5;

        // Outer contour of the D-handle
        pts.push([-hw, -hh]);
        pts.push([hw * 0.7, -hh]);
        pts.push([hw, -hh * 0.4]);
        pts.push([hw, hh * 0.6]);
        pts.push([hw * 0.5, hh]);
        pts.push([-hw, hh]);
        pts.push([-hw, hh * 0.3]);
        pts.push([-hw * 0.8, -hh * 0.3]);
        
        return pts;
    };

    const handlePoints = buildHandlePoints();
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        handlePoints,
        L.hiltThickX,
        0.008 * S,
        { axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 3 }
    ), 0.16);

    const handleMesh = markNamedPart(makeMesh('saw_handle', handleGeo, matHandle));
    handleMesh.position.set(0, 0, L.gripOffsetZ - 0.09 * S);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // D-Handle ergonomic inner grip cutout
    const cutPoints = [
        [-L.hiltW * 0.25, -L.hiltH * 0.32],
        [L.hiltW * 0.3, -L.hiltH * 0.22],
        [L.hiltW * 0.3, L.hiltH * 0.38],
        [-L.hiltW * 0.25, L.hiltH * 0.38]
    ];
    const cutoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        cutPoints,
        L.hiltThickX * 1.1,
        0.006 * S,
        { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
    ), 0.12);

    const cutoutMesh = makeMesh('saw_handle_cutout', cutoutGeo, matHandle);
    cutoutMesh.position.set(0, 0, L.gripOffsetZ - 0.09 * S);
    // Rendered visually with slightly darker tone or subtracted logic depth, here modeled as an ergonomic inlay/grip wrapping
    const gripInlayMat = makeMat('mat_saw_grip_inlay', 'secondary_trim', { color: pal.plate, roughness: 0.65, metalness: 0.1, microKind: 'leather' });
    const gripInlay = makeMesh('saw_handle_inlay', cutoutGeo, gripInlayMat);
    gripInlay.position.set(0, 0, L.gripOffsetZ - 0.09 * S);
    gripInlay.scale.set(0.95, 0.95, 1.05); // Thick cushion wrap overlay
    animGroup.add(gripInlay);
    cutoutGeo.dispose();

    // 3. Hardware Reinforcement Plates (Steel bracket coupling blade and handle)
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.hiltThickX * 1.04,
        L.sawBladeHBase * 0.88,
        0.09 * S,
        0.006 * S,
        2,
        2.5
    ));
    const plateLeft = makeMesh('coupling_plate_left', plateGeo, matPlate);
    plateLeft.position.set(L.hiltThickX * 0.02, -0.01 * S, L.gripOffsetZ - 0.01 * S);
    animGroup.add(plateLeft);
    plateGeo.dispose();

    // Hardware Brass Pins / Bolts holding handle and blade together
    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.hiltThickX * 1.15, 8);
    pinGeo.rotateZ(Math.PI / 2); // Orient along X-axis
    const pinHighlightGeo = bakeConvexEdgeHighlight(pinGeo, 0.1);

    const pinOffsets = [
        [0, 0.03 * S, L.gripOffsetZ - 0.03 * S],
        [0, -0.04 * S, L.gripOffsetZ - 0.02 * S],
        [0, -0.01 * S, L.gripOffsetZ - 0.04 * S]
    ];

    pinOffsets.forEach((pos, idx) => {
        const pin = makeMesh(`brass_bolt_${idx}`, pinHighlightGeo, matHardware);
        pin.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(pin);
    });
    pinHighlightGeo.dispose();

    // 4. Emblem/Decal on Wood Handle
    if (hasBrassEmblem) {
        const emblemDecalMat = makeCanvasDecal('mat_saw_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.hardware;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.plate;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);

            // Draw a cute gear/lumberjack motif
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
            ctx2d.closePath();
            ctx2d.fill();

            ctx2d.fillStyle = pal.plate;
            ctx2d.font = 'bold 36px Arial';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('RAW', w * 0.5, h * 0.56, w * 0.8);
        }, { width: 256, height: 256, roughness: 0.2, metalness: 0.5 });

        // Mount decal on wood handle's side flank
        mountSurfaceDecal('handle_brand_emblem', handleMesh, emblemDecalMat, [0.05 * S, 0.05 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    // Glowing core element inside the handle plate for Epic / Legendary night runic effects
    if (rarity === 'epic' || rarity === 'legendary') {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -0.01 * S, L.gripOffsetZ - 0.01 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 25, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hiltThickX * 1.15, 0.035 * S, 0.035 * S, 0.008 * S, 2, 2.5));
        corePivot.add(makeMesh('saw_emissive_core', gemGeo, matGlow, false));
        gemGeo.dispose();
    }

    // Sockets & Colliders matching equipment requirements
    addSocket('grip', animGroup, [0, 0, L.gripOffsetZ - 0.09 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.sawBladeLen, -L.sawBladeHBase * 0.35, L.gripOffsetZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_spark', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_saw_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}