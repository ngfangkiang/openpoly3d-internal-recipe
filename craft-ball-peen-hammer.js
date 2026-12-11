// Asset: craft_ball_peen_hammer | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'craft_ball_peen_hammer',
    name: 'Craftsman Ball Peen Hammer',
    pack: 'crafting_resource',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tool_striking'],
    sceneTags: ['tool', 'weapon', 'hammer', 'crafting', 'construction', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        steelType: { type: 'select', group: 'style', default: 'forged', options: ['forged', 'rusted', 'brass_gilded'] },
        gripColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.46, step: 0.03 },
        peenSize: { type: 'number', group: 'proportion', default: 0.045, min: 0.035, max: 0.055, step: 0.005 },
        hasLeatherStrap: { type: 'boolean', group: 'structure', default: true },
        hardenedFinish: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Smith Hammer', values: { steelType: 'forged', gripColor: '', handleLength: 0.38, peenSize: 0.045, hasLeatherStrap: true, hardenedFinish: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Peen Hammer', values: { steelType: 'forged', gripColor: '', handleLength: 0.32, peenSize: 0.035, hasLeatherStrap: false, hardenedFinish: false, scale: 0.85 } },
        grand_max: { label: 'Sledge Peen Mallet', values: { steelType: 'forged', gripColor: '', handleLength: 0.46, peenSize: 0.055, hasLeatherStrap: true, hardenedFinish: true, scale: 1.15 } },
        night_or_state: { label: 'Hardened Shadow Hammer', values: { steelType: 'rusted', gripColor: '#C93B4B', handleLength: 0.40, peenSize: 0.045, hasLeatherStrap: true, hardenedFinish: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brass Machinist Tool', values: { steelType: 'brass_gilded', gripColor: '#EEF5FB', handleLength: 0.36, peenSize: 0.050, hasLeatherStrap: false, hardenedFinish: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_anvil_prop', 'crafting_forge_furnace', 'leather_welding_apron', 'machinist_vice_clamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const steelType = pick(options.steelType, ['forged', 'rusted', 'brass_gilded'], 'forged');
    const gripColor = typeof options.gripColor === 'string' ? options.gripColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.32, 0.46, 0.38);
    const peenSize = clamp(options.peenSize, 0.035, 0.055, 0.045);
    const hasLeatherStrap = options.hasLeatherStrap !== undefined ? Boolean(options.hasLeatherStrap) : true;
    const hardenedFinish = Boolean(options.hardenedFinish);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ steelType, gripColor, handleLength, peenSize, hasLeatherStrap, hardenedFinish, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'common' });

    // 60-30-10 Palette Configuration
    const MAT_PALETTES = {
        forged: { steel: '#525964', trim: '#3A414A', wood: '#9C6B3F', strap: '#5A3A22', accent: '#D4A24C' },
        rusted: { steel: '#8A533C', trim: '#33211B', wood: '#5A3A22', strap: '#3A281E', accent: '#FF3B6B' },
        brass_gilded: { steel: '#D4A24C', trim: '#5A3A22', wood: '#FFF6E5', strap: '#8FD3F4', accent: '#00E5FF' }
    };
    const pal = MAT_PALETTES[steelType] || MAT_PALETTES.forged;
    const resolvedGripHex = resolveHex(gripColor, pal.wood);

    const L = strictLayout({
        S,
        handleLen: handleLength * S,
        gripR: 0.024 * S,
        headWidth: 0.16 * S,
        faceRadius: 0.032 * S,
        peenRadius: peenSize * S,
        eyeHeight: 0.045 * S,
        eyeDepth: 0.035 * S
    });

    // PBR Roughness Ladder (Vinyl Chibi compliance: Smooth beveled faces, high tactile feel)
    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: hardenedFinish ? 0.18 : 0.28,
        metalness: 0.58,
        hdrMetalness: 0.90,
        surfaceFinish: hardenedFinish ? 'glossy' : 'satin'
    });
    const matSteelTrim = makeMat('mat_wpn_steel_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.35,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matHandleWood = makeMat('mat_wpn_handle', 'wood_natural', {
        color: resolvedGripHex,
        roughness: 0.68,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matStrap = makeMat('mat_wpn_strap', 'secondary_trim', {
        color: pal.strap,
        roughness: 0.74,
        metalness: 0.05,
        microKind: 'leather'
    });
    const matBrassAccent = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.accent,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = MAT_PALETTES[applied.steelType] || MAT_PALETTES.forged;
        const gripH = rHex(applied.gripColor, p.wood);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_steel_trim) matByName.mat_wpn_steel_trim.color.set(p.trim);
        if (matByName.mat_wpn_handle) matByName.mat_wpn_handle.color.set(gripH);
        if (matByName.mat_wpn_strap) matByName.mat_wpn_strap.color.set(p.strap);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.accent);
    });

    // --- STEP 1: Handle & Grips ---
    const handleGripRes = buildSculptedWeaponGrip({ grip: matHandleWood, metal: matSteelTrim }, {
        scale: S, length: L.handleLen, radius: L.gripR, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(handleGripRes.group));

    const headCenterY = handleGripRes.topY + 0.012 * S;

    // --- STEP 2: The Hammer Head (Ball Peen Construction) ---
    const headPivot = markNamedPart(mountPivotAtLocal('hammer_head_pivot', animGroup, [0, headCenterY, 0]));

    // Eye Block (Central sleeve connecting handle and head)
    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeDepth, L.eyeHeight, L.eyeDepth + 0.012 * S, 0.008 * S, 2, 2.3));
    const eyeMesh = makeMesh('hammer_eye', eyeGeo, matSteelTrim);
    headPivot.add(eyeMesh);
    eyeGeo.dispose();

    // Striking Face (Lathed flat head profile with subtle safety chamfer / soft crown)
    // Runs horizontally from Z = 0 to Z = +headWidth/2 (+Z is forward)
    const faceZLen = L.headWidth * 0.48;
    const faceLathePoints = [
        [0, 0],
        [L.faceRadius * 0.88, 0],
        [L.faceRadius, faceZLen * 0.22],
        [L.faceRadius, faceZLen * 0.88],
        [L.faceRadius * 0.94, faceZLen * 0.96],
        [0, faceZLen] // Sealed solid cap
    ];
    // Rotate +Y lathe profile onto horizontal +Z axis (Pitch -90 deg)
    const faceGeo = bakeConvexEdgeHighlight(makeLatheProfile(faceLathePoints, 16), 0.12);
    const faceMesh = makeMesh('hammer_striking_face', faceGeo, matSteel);
    faceMesh.rotation.set(-Math.PI * 0.5, 0, 0); // Rotates +Y to +Z
    headPivot.add(faceMesh);
    faceGeo.dispose();

    // Ball Peen (Spherical rear dome for rivet shaping / metal contouring)
    // Runs horizontally from Z = 0 to Z = -headWidth/2 (-Z is aft)
    const peenZLen = L.headWidth * 0.52;
    const peenLathePoints = [
        [0, 0],
        [L.eyeDepth * 0.5, 0],
        [L.eyeDepth * 0.55, peenZLen * 0.2],
        [L.peenRadius * 0.95, peenZLen * 0.6],
        [L.peenRadius, peenZLen * 0.84],
        [L.peenRadius * 0.62, peenZLen * 0.96],
        [0, peenZLen] // Rounded dome cap
    ];
    const peenGeo = bakeConvexEdgeHighlight(makeLatheProfile(peenLathePoints, 16), 0.15);
    const peenMesh = makeMesh('hammer_ball_peen', peenGeo, matSteel);
    peenMesh.rotation.set(Math.PI * 0.5, 0, 0); // Rotates +Y to -Z
    headPivot.add(peenMesh);
    peenGeo.dispose();

    // Brass Wedge / Accent Cap on Top of the Eye
    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeDepth * 0.72, 0.008 * S, L.eyeDepth * 0.42, 0.003 * S, 2, 2.1));
    const wedgeMesh = makeMesh('handle_wedge_pin', wedgeGeo, matBrassAccent);
    wedgeMesh.position.set(0, L.eyeHeight * 0.5 + 0.002 * S, 0);
    headPivot.add(wedgeMesh);
    wedgeGeo.dispose();

    // Decal on Side of the Eye Block (Craftsman / Trademark signifier)
    const markDecalMat = makeCanvasDecal('mat_wpn_logo', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);
        ctx2d.fillStyle = pal.steel;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRAFT', w * 0.5, h * 0.5, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.20 });
    mountSurfaceDecal('hammer_eye_brand', eyeMesh, markDecalMat, [L.eyeHeight * 0.68, L.eyeHeight * 0.68], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: headPivot
    });

    // --- STEP 3: Lanyard Leather Strap ---
    if (hasLeatherStrap) {
        const pinRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const strapRing = makeMesh('hammer_pommel_ring', pinRingGeo, matSteelTrim);
        strapRing.position.set(0, handleGripRes.pommelBottomY - 0.008 * S, 0);
        animGroup.add(strapRing);
        pinRingGeo.dispose();

        const strapPivot = markNamedPart(makeBonePivot('strap_pivot', animGroup, [0, handleGripRes.pommelBottomY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
        }));

        const strapRig = makeSkinnedTube('hammer_strap_loop', [
            [0, 0, 0],
            [-0.015 * S, -0.06 * S, 0.005 * S],
            [-0.024 * S, -0.12 * S, 0.010 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matStrap, {
            boneCount: 3, bonePrefix: 'strap', parent: strapPivot, profile: 'ribbon', aspect: 0.24
        });

        for (const b of strapRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
            });
        }
    }

    // --- STEP 4: Sockets and Colliders ---
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.065 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    // Placing the action tip FX socket directly at the center of the striking face
    addSocket('tip_fx', headPivot, [0, 0, faceZLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    // Standard physical collision wrapping
    addAutoCollider(animGroup, { name: 'col_hammer_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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