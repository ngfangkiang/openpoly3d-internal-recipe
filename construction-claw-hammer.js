// Asset: construction_claw_hammer | Pack: construction | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | default_rigClass: handheld_showcase

export const meta = {
    id: 'construction_claw_hammer',
    name: 'Chunky Claw Hammer',
    pack: 'construction',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'handtool', 'crafting'],
    sceneTags: ['tool', 'hammer', 'melee', 'construction', 'handheld', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'legendary'] },
        handleStyle: { type: 'select', group: 'style', default: 'fiberglass', options: ['hickory_wood', 'fiberglass', 'tactical_steel'] },
        gripLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.26, max: 0.38, step: 0.03 },
        headScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasNailPullerHole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Framers Hammer', values: { rarity: 'common', handleStyle: 'fiberglass', gripLength: 0.32, headScale: 1.0, hasNailPullerHole: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tack Hammer', values: { rarity: 'common', handleStyle: 'hickory_wood', gripLength: 0.26, headScale: 0.8, hasNailPullerHole: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dwarven Demolition Hammer', values: { rarity: 'legendary', handleStyle: 'tactical_steel', gripLength: 0.38, headScale: 1.3, hasNailPullerHole: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Kinetic Hammer', values: { rarity: 'legendary', handleStyle: 'tactical_steel', gripLength: 0.32, headScale: 1.1, hasNailPullerHole: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Veteran Blacksmith Tool', values: { rarity: 'rare', handleStyle: 'hickory_wood', gripLength: 0.35, headScale: 1.15, hasNailPullerHole: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['construction_utility_knife', 'construction_hand_saw', 'construction_toolbox', 'steel_nails_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'common');
    const handleStyle = pick(options.handleStyle, ['hickory_wood', 'fiberglass', 'tactical_steel'], 'fiberglass');
    const gripLength = clamp(options.gripLength, 0.26, 0.38, 0.32);
    const headScale = clamp(options.headScale, 0.8, 1.3, 1.0);
    const hasNailPullerHole = options.hasNailPullerHole !== undefined ? Boolean(options.hasNailPullerHole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, handleStyle, gripLength, headScale, hasNailPullerHole, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Palette Configurations
    const PALETTES = {
        common: { steel: '#8A95A5', hardware: '#4E5562', grip: '#E36422', core: '#21252D', glow: '#FF8A00' },
        rare: { steel: '#B8C4D0', hardware: '#6B7A8C', grip: '#2E3A4F', core: '#14181F', glow: '#00D2FF' },
        legendary: { steel: '#ECEFF4', hardware: '#D4A24C', grip: '#B44B36', core: '#232831', glow: '#E03C3C' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: gripLength * S,
        shaftR: 0.016 * S,
        headS: headScale * S,
        headW: 0.16 * S * headScale,
        headH: 0.052 * S * headScale,
        headD: 0.048 * S * headScale
    });

    // Material setups mapped directly to Semantic Material Slots
    const matSteel = makeMat('mat_ham_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matHardware = makeMat('mat_ham_hardware', 'secondary_trim', { color: pal.hardware, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84 });
    const matGrip = makeMat('mat_ham_grip', 'primary_surface', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: handleStyle === 'hickory_wood' ? 'wood' : 'rubber' });
    const matCore = makeMat('mat_ham_core', 'secondary_trim', { color: pal.core, roughness: 0.50, metalness: 0.02 });
    const matGlow = makeMat('mat_ham_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ham_steel) matByName.mat_ham_steel.color.set(p.steel);
        if (matByName.mat_ham_hardware) matByName.mat_ham_hardware.color.set(p.hardware);
        if (matByName.mat_ham_grip) {
            matByName.mat_ham_grip.color.set(p.grip);
            matByName.mat_ham_grip.roughness = applied.handleStyle === 'hickory_wood' ? 0.68 : 0.74;
        }
        if (matByName.mat_ham_glow) {
            matByName.mat_ham_glow.color.set(g);
            setDayEmissive(matByName.mat_ham_glow, g, 0.2);
            setNightEmissive(matByName.mat_ham_glow, g, 1.5);
        }
    });

    // 1. Shaft Construction (Hickory wood, Fiberglass, or Full-Steel Tang)
    const hiltPivot = markNamedPart(makeBonePivot('shaft_root_pivot', animGroup, [0, 0, 0], {
        role: 'equipment_grip', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-15, 15], z: [-15, 15] }
    }));

    // Ergononomic Grip / Shaft segment
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 1.6, L.shaftLen, L.shaftR * 2.2, L.shaftR * 0.7, 2, 2.5));
    const shaftMesh = makeMesh('hammer_shaft', shaftGeo, matGrip);
    shaftMesh.position.set(0, L.shaftLen * 0.5, 0);
    hiltPivot.add(shaftMesh);
    shaftGeo.dispose();

    // Secondary Trim: Rubber non-slip jacket collar
    const trimHeight = L.shaftLen * 0.45;
    const trimCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 1.8, trimHeight, L.shaftR * 2.4, L.shaftR * 0.8, 2, 2.5));
    const trimCollar = makeMesh('shaft_trim_grip_collar', trimCollarGeo, matHardware);
    trimCollar.position.set(0, trimHeight * 0.5, 0);
    hiltPivot.add(trimCollar);
    trimCollarGeo.dispose();

    // Bottom cap flare
    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2.0, 0.024 * S, L.shaftR * 2.6, L.shaftR * 0.9, 2, 2.5));
    const endCap = makeMesh('shaft_butt_cap', endCapGeo, matHardware);
    endCap.position.set(0, 0.012 * S, 0);
    hiltPivot.add(endCap);
    endCapGeo.dispose();

    // 2. Heavy Hammer Head
    const headY = L.shaftLen;
    const headPivot = markNamedPart(mountPivotAtLocal('hammer_head_pivot', hiltPivot, [0, headY, 0]));

    // Eye / Collar wrap to connect shaft to metal head
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftR * 2.2, 0.05 * S, L.shaftR * 2.6, L.shaftR * 0.6, 2, 2.5));
    const collarMesh = makeMesh('head_mounting_collar', collarGeo, matSteel);
    collarMesh.position.set(0, -0.015 * S, 0);
    headPivot.add(collarMesh);
    collarGeo.dispose();

    // Center Core Block (Secondary tier bounding box)
    const blockW = 0.046 * L.headS;
    const blockH = 0.048 * L.headS;
    const blockD = 0.048 * L.headS;
    const headCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockW, blockH, blockD, 0.008 * S, 2, 2.5));
    const headCore = makeMesh('head_center_block', headCoreGeo, matSteel);
    headPivot.add(headCore);
    headCoreGeo.dispose();

    // Front Striking Pole (Faceted Cylinder Lathe extending out +Z)
    // Closed watertight profile mapping +Y to +X (flipped via rotation)
    const polePairs = [
        [0, 0],
        [0.018 * L.headS, 0],
        [0.020 * L.headS, 0.012 * L.headS],
        [0.018 * L.headS, 0.042 * L.headS],
        [0.022 * L.headS, 0.055 * L.headS],
        [0, 0.055 * L.headS]
    ];
    const strikingPoleGeo = bakeConvexEdgeHighlight(makeLatheProfile(polePairs, 12, null, 15));
    const strikingPole = makeMesh('head_striking_pole', strikingPoleGeo, matSteel);
    strikingPole.rotation.x = Math.PI * 0.5; // Rotate to orient forward along +Z
    strikingPole.position.set(0, 0, 0.015 * L.headS);
    headPivot.add(strikingPole);
    strikingPoleGeo.dispose();

    // Tempered Face Ring rim
    const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * L.headS, 0.046 * L.headS, 0.008 * L.headS, 0.004 * S, 2, 2.5));
    const faceRing = makeMesh('striking_face_ring', ringGeo, matHardware);
    faceRing.position.set(0, 0, 0.07 * L.headS);
    headPivot.add(faceRing);
    ringGeo.dispose();

    // Textured checkered pattern inside Face decal
    const checkerMat = makeCanvasDecal('mat_face_texture', (ctx, w, h) => {
        ctx.fillStyle = pal.steel;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hardware;
        const sz = w / 8;
        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                if ((i + j) % 2 === 0) {
                    ctx.fillRect(i * sz, j * sz, sz, sz);
                }
            }
        }
    }, { width: 128, height: 128, roughness: 0.5, metalness: 0.2 });
    mountSurfaceDecal('striking_face_waffle_grip', faceRing, checkerMat, [0.038 * L.headS, 0.038 * L.headS], { face: '+z', surfaceOffset: 0.001 * S, parent: headPivot });

    // 3. Back Claw Extrusions (Curved asymmetric sweep extending out -Z)
    // Beveled extrusion defined on flat 2D plane
    const clawThickness = 0.038 * L.headS;
    const clawBevel = 0.006 * S;
    const clawPoints = [
        [0, 0.02 * L.headS],
        [-0.075 * L.headS, 0.01 * L.headS],
        [-0.082 * L.headS, -0.018 * L.headS],
        [-0.055 * L.headS, -0.012 * L.headS],
        [0, -0.018 * L.headS]
    ];
    // Split into Left and Right prongs to form claw slot
    for (const side of [-1, 1]) {
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPoints, clawThickness * 0.44, clawBevel, {
            axis: 'x',
            cornerRadius: 0.005 * S,
            bevelSegments: 2
        }));
        const prongMesh = makeMesh(`claw_prong_${side > 0 ? 'l' : 'r'}`, prongGeo, matSteel);
        // Translate prongs left/right from central split axis (X) and offset slightly to align with -Z sweep
        prongMesh.position.set(side * (clawThickness * 0.26), 0.002 * L.headS, -0.01 * L.headS);
        headPivot.add(prongMesh);
        prongGeo.dispose();
    }

    // Secondary Structural Nail Puller Hole Decal / Recessed relief on sides of the core block
    if (hasNailPullerHole) {
        const pullerOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.03 * L.headS, 0.02 * L.headS, 0.004 * S, 2, 2.5));
        const pullerSideL = makeMesh('nail_puller_pocket_l', pullerOuterGeo, matHardware);
        pullerSideL.position.set(blockW * 0.5, 0, -0.01 * L.headS);
        headPivot.add(pullerSideL);

        const pullerSideR = makeMesh('nail_puller_pocket_r', pullerOuterGeo, matHardware);
        pullerSideR.position.set(-blockW * 0.5, 0, -0.01 * L.headS);
        headPivot.add(pullerSideR);
        pullerOuterGeo.dispose();

        // Canvas decal detailing the nail slide taper inside the pocket
        const dropDecalMat = makeCanvasDecal('mat_nail_slide', (ctx, w, h) => {
            ctx.fillStyle = pal.hardware;
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = pal.steel;
            // Draw standard keyhole nail puller silhouette
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.35, w * 0.22, 0, Math.PI * 2);
            ctx.moveTo(w * 0.35, h * 0.35);
            ctx.lineTo(w * 0.42, h * 0.9);
            ctx.lineTo(w * 0.58, h * 0.9);
            ctx.lineTo(w * 0.65, h * 0.35);
            ctx.closePath();
            ctx.fill();
        }, { width: 128, height: 128, roughness: 0.38, metalness: 0.40 });
        mountSurfaceDecal('claw_nail_recess_decal_l', pullerSideL, dropDecalMat, [0.022 * L.headS, 0.022 * L.headS], { face: '+x', surfaceOffset: 0.001 * S, parent: headPivot });
        mountSurfaceDecal('claw_nail_recess_decal_r', pullerSideR, dropDecalMat, [0.022 * L.headS, 0.022 * L.headS], { face: '-x', surfaceOffset: 0.001 * S, parent: headPivot });
    }

    // 4. Kinetic Emissive Accent lines (Glows in Night Mode)
    const runeGrooveGeo = bakeConvexEdgeHighlight(makeRoundedBox(blockW * 1.05, 0.005 * S, 0.024 * L.headS, 0.001 * S, 2, 2.5));
    const runeGroove = makeMesh('kinetic_glow_inlay', runeGrooveGeo, matGlow);
    runeGroove.position.set(0, 0, 0);
    headPivot.add(runeGroove);
    runeGrooveGeo.dispose();

    // Sockets & Joints registration
    addSocket('grip', hiltPivot, [0, L.shaftLen * 0.22, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', headPivot, [0, 0, 0.085 * L.headS], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_hammer_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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