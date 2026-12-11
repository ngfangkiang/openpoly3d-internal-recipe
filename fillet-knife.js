// Asset: fillet_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Anatomy: Full-tang core, upswept trailing-point blade + recessed fullers, sculpted bolster guard, contoured scales + rubber inlays, maker decal + skinned lanyard.

export const meta = {
    id: 'fillet_knife',
    name: 'Angler Fillet Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'fishing_tool', 'culinary_blade'],
    sceneTags: ['weapon', 'knife', 'fillet_knife', 'dagger', 'fishing', 'culinary', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'angler_brass', options: ['angler_brass', 'nordic_birch', 'marine_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.03 },
        hasScalerSpine: { type: 'boolean', group: 'structure', default: true },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Angler Classic Fillet', values: { finish: 'angler_brass', accentColor: '', bladeLength: 0.32, hasScalerSpine: true, hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stream Trout Knife', values: { finish: 'nordic_birch', accentColor: '', bladeLength: 0.24, hasScalerSpine: false, hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Deep-Sea Tuna Blade', values: { finish: 'marine_tactical', accentColor: '', bladeLength: 0.42, hasScalerSpine: true, hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Dock Fillet', values: { finish: 'marine_tactical', accentColor: '#00E5FF', bladeLength: 0.35, hasScalerSpine: true, hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chef Boning Knife', values: { finish: 'nordic_birch', accentColor: '#FF9E2C', bladeLength: 0.29, hasScalerSpine: false, hasLanyard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tackle_box_chest', 'cozy_fishing_rod', 'wooden_fillet_board', 'dock_lantern_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['angler_brass', 'nordic_birch', 'marine_tactical'], 'angler_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.42, 0.32);
    const hasScalerSpine = options.hasScalerSpine !== undefined ? Boolean(options.hasScalerSpine) : true;
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, hasScalerSpine, hasLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        angler_brass: {
            blade: '#CFD9E4', bolster: '#D4A24C', tang: '#363E48',
            handle: '#8C5B34', gripPad: '#2E343D', cord: '#C93B4B', glow: '#00E5FF'
        },
        nordic_birch: {
            blade: '#DCE4EC', bolster: '#B8C4D0', tang: '#3A414A',
            handle: '#C99B63', gripPad: '#5A3A22', cord: '#3B8C5A', glow: '#FF9E2C'
        },
        marine_tactical: {
            blade: '#AEB9C6', bolster: '#525964', tang: '#272C34',
            handle: '#2F5578', gripPad: '#232830', cord: '#FF9E2C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.angler_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.168 * S,
        tangThickX: 0.014 * S,
        tangDepthZ: 0.044 * S,
        scaleThickX: 0.015 * S,
        scaleDepthZ: 0.034 * S,
        bolsterThickX: 0.048 * S,
        bolsterH: 0.036 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.018 * S,
        bladeHeelZ: 0.030 * S,
        bladeSpineZ: 0.022 * S,
        rRivet: 0.0075 * S,
        rPin: 0.0065 * S,
        rRing: 0.016 * S,
        rGem: 0.011 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBolster = makeMat('mat_knife_bolster', 'metal_hardware', {
        color: pal.bolster, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTang = makeMat('mat_knife_tang', 'metal_hardware', {
        color: pal.tang, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matHandle = makeMat('mat_knife_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGripPad = makeMat('mat_knife_grip_pad', 'secondary_trim', {
        color: pal.gripPad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCord = makeMat('mat_knife_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_knife_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.angler_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_bolster) matByName.mat_knife_bolster.color.set(p.bolster);
        if (matByName.mat_knife_tang) matByName.mat_knife_tang.color.set(p.tang);
        if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
        if (matByName.mat_knife_grip_pad) matByName.mat_knife_grip_pad.color.set(p.gripPad);
        if (matByName.mat_knife_cord) matByName.mat_knife_cord.color.set(p.cord);
        if (matByName.mat_knife_gem) {
            matByName.mat_knife_gem.color.set(g);
            setDayEmissive(matByName.mat_knife_gem, g, 0.30);
            setNightEmissive(matByName.mat_knife_gem, g, 1.45);
        }
    });

    const halfGrip = L.gripLen * 0.5;

    // Layer 1: Exposed Full-Tang Core (centered on grip [0, 0, 0])
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, -halfGrip - 0.010 * S],
        [0.022 * S, -halfGrip * 0.35],
        [0.019 * S, halfGrip * 0.45],
        [0.022 * S, halfGrip + 0.018 * S],
        [-0.020 * S, halfGrip + 0.018 * S],
        [-0.025 * S, halfGrip * 0.15],
        [-0.022 * S, -halfGrip * 0.55],
        [-0.024 * S, -halfGrip - 0.010 * S]
    ], L.tangThickX, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const tangMesh = markNamedPart(makeMesh('knife_tang_core', tangGeo, matTang));
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // Layer 4: Contoured Ergonomic Handle Scales, Rubber Inlays, Finger Ribs & Rivets
    const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, -halfGrip + 0.006 * S],
        [0.018 * S, -halfGrip * 0.25],
        [0.015 * S, halfGrip * 0.45],
        [0.017 * S, halfGrip - 0.004 * S],
        [-0.016 * S, halfGrip - 0.004 * S],
        [-0.021 * S, halfGrip * 0.12],
        [-0.018 * S, -halfGrip * 0.52],
        [-0.018 * S, -halfGrip + 0.006 * S]
    ], L.scaleThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.10);

    const inlayGeo = makeRoundedBox(0.009 * S, L.gripLen * 0.62, 0.016 * S, 0.0035 * S, 2, 2.5);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const scaleCenterX = L.tangThickX * 0.5 + L.scaleThickX * 0.5 - 0.003 * S;
    const scaleOuterX = scaleCenterX + L.scaleThickX * 0.5;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const scaleMesh = markNamedPart(makeMesh(`knife_handle_scale_${tag}`, scaleGeo, matHandle));
        scaleMesh.position.set(sx * scaleCenterX, 0, 0);
        animGroup.add(scaleMesh);

        const inlayMesh = makeMesh(`knife_grip_inlay_${tag}`, inlayGeo, matGripPad);
        inlayMesh.position.set(sx * (scaleOuterX + 0.0015 * S), -0.006 * S, -0.002 * S);
        animGroup.add(inlayMesh);

        const rivetYs = [-halfGrip * 0.62, 0.0, halfGrip * 0.62];
        for (let i = 0; i < rivetYs.length; i++) {
            const riv = makeMesh(`knife_handle_rivet_${tag}_${i + 1}`, rivetGeo, matBolster);
            riv.scale.set(0.55, 1.0, 1.0);
            riv.position.set(sx * (scaleOuterX + 0.0045 * S), rivetYs[i], 0.001 * S);
            animGroup.add(riv);
        }
    }
    scaleGeo.dispose();
    inlayGeo.dispose();
    rivetGeo.dispose();

    const ribGeo = makeRoundedBox(L.tangThickX + L.scaleThickX * 1.55, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.5);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`knife_finger_rib_${i + 1}`, ribGeo, matGripPad);
        rib.position.set(0, (-0.044 + i * 0.036) * S, 0.022 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const pommelY = -halfGrip - 0.016 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, -0.016 * S],
        [0.028 * S, 0.008 * S],
        [0.022 * S, 0.022 * S],
        [-0.024 * S, 0.022 * S],
        [-0.032 * S, 0.004 * S],
        [-0.028 * S, -0.018 * S]
    ], L.bolsterThickX * 0.90, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const pommelMesh = markNamedPart(makeMesh('knife_pommel_cap', pommelGeo, matBolster));
    pommelMesh.position.set(0, pommelY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
    const pommelRing = markNamedPart(makeMesh('knife_pommel_ring', ringGeo, matTang));
    pommelRing.position.set(0, pommelY - 0.022 * S, -0.004 * S);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    // Layer 3: Sculpted Ferrule, Oversized Bolster & Forward Finger Guard
    const ferruleY = halfGrip + 0.004 * S;
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.86, 0.018 * S, 0.052 * S, 0.006 * S, 2, 2.5));
    const ferruleMesh = markNamedPart(makeMesh('knife_ferrule_collar', ferruleGeo, matTang));
    ferruleMesh.position.set(0, ferruleY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bolsterY = ferruleY + 0.022 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.048 * S, -0.014 * S],
        [0.056 * S, 0.002 * S],
        [0.042 * S, 0.018 * S],
        [0.028 * S, 0.022 * S],
        [-0.028 * S, 0.022 * S],
        [-0.034 * S, 0.004 * S],
        [-0.028 * S, -0.016 * S]
    ], L.bolsterThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
    const bolsterMesh = markNamedPart(makeMesh('knife_bolster_guard', bolsterGeo, matBolster));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`knife_bolster_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBlade);
        pin.scale.set(0.55, 1.0, 1.0);
        pin.position.set(sx * (L.bolsterThickX * 0.50 + 0.002 * S), bolsterY + 0.003 * S, 0.026 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // Energy/Locator Core Jewel on Bolster Collar (<= 10% night accent)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.003 * S, -0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('knife_locator_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Ricasso Shoulder, Upswept Trailing-Point Fillet Blade, Fullers & Jimping
    const ricassoY = bolsterY + 0.036 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.45, 0.044 * S, 0.056 * S, 0.006 * S, 2, 2.5));
    const ricassoMesh = markNamedPart(makeMesh('knife_ricasso_block', ricassoGeo, matTang));
    ricassoMesh.position.set(0, ricassoY, 0.002 * S);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const markMat = makeCanvasDecal('mat_knife_maker_mark', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tang;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bolster;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.bolster;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.54, h * 0.44, w * 0.24, h * 0.13, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.44);
        ctx2d.lineTo(w * 0.16, h * 0.30);
        ctx2d.lineTo(w * 0.16, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.68, h * 0.42, 9, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FILLET', w * 0.5, h * 0.80, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('knife_ricasso_mark', ricassoMesh, markMat, [0.036 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bladeBaseY = ricassoY + 0.012 * S;
    const bl = L.bladeLen;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bladeHeelZ, 0],
        [L.bladeHeelZ * 0.90, bl * 0.24],
        [L.bladeHeelZ * 0.74, bl * 0.50],
        [L.bladeHeelZ * 0.46, bl * 0.74],
        [L.bladeHeelZ * 0.12, bl * 0.90],
        [-0.010 * S, bl],
        [-L.bladeSpineZ * 0.78, bl * 0.82],
        [-L.bladeSpineZ * 0.92, bl * 0.52],
        [-L.bladeSpineZ, bl * 0.18],
        [-L.bladeSpineZ, 0]
    ], L.bladeThickX, 0.0055 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Recessed Granton / Fuller Panels on both +X and -X blade faces
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(
            0.014 * S, bl * 0.44, 0.014 * S,
            0.003 * S, 0.0035 * S, 0.0015 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const fuller = makeMesh(`knife_fuller_${tag}`, fullerGeo, matTang);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.003 * S), bladeBaseY + bl * 0.34, -0.002 * S);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    // Thumb Jimping Traction Ridges along lower -Z spine
    const jimpGeo = makeRoundedBox(L.bladeThickX * 1.18, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const jimp = makeMesh(`knife_jimping_${i + 1}`, jimpGeo, matTang);
        jimp.position.set(0, bladeBaseY + (0.022 + i * 0.016) * S, -L.bladeSpineZ - 0.002 * S);
        animGroup.add(jimp);
    }
    jimpGeo.dispose();

    // Structure Knob 1: Dorsal Fish-Scaler Teeth along upper -Z spine
    if (hasScalerSpine) {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.006 * S, -0.010 * S],
            [0.006 * S, 0.010 * S],
            [-0.014 * S, 0.002 * S]
        ], L.bladeThickX * 0.72, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
        for (let i = 0; i < 5; i++) {
            const frac = 0.32 + i * 0.11;
            const spineZ = -L.bladeSpineZ * (0.96 - i * 0.045);
            const tooth = makeMesh(`knife_scaler_tooth_${i + 1}`, toothGeo, matBolster);
            tooth.position.set(0, bladeBaseY + bl * frac, spineZ - 0.002 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    // Structure Knob 2: Skinned Paracord Lanyard & Toggle Bead
    if (hasLanyard) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelY - 0.032 * S, -0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.5));
        const beadMesh = makeMesh('knife_lanyard_bead', beadGeo, matBolster);
        beadMesh.position.set(0, -0.016 * S, 0);
        tasselPivot.add(beadMesh);
        beadGeo.dispose();

        const cord = makeSkinnedTube('knife_lanyard_cord', [
            [0, 0, 0],
            [0.006 * S, -0.055 * S, -0.008 * S],
            [0.010 * S, -0.118 * S, -0.012 * S]
        ], [0.009 * S, 0.012 * S, 0.006 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.38
        });
        for (const b of cord.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bl, -0.010 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_fillet_knife', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}