// Asset: culinary_peel_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi artisan peel knife with bird's-beak & paring silhouettes, full-tang riveted wood handle, forged bolster, and optional skinned lanyard.
// Pivot: grip-center (locked) | Tip: +Y | Cutting Edge: +Z | Spine: -Z | Rig: handheld_showcase

export const meta = {
    id: 'culinary_peel_knife',
    name: 'Artisan Peel Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'culinary_tool', 'curved_peeling_blade'],
    sceneTags: ['knife', 'peel_knife', 'paring_knife', 'kitchen', 'culinary', 'blade', 'tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        handleFinish: { type: 'select', group: 'style', default: 'walnut', options: ['walnut', 'cherry', 'ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        bladeProfile: { type: 'select', group: 'structure', default: 'birds_beak', options: ['birds_beak', 'paring_drop'] },
        hasHangingLoop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Bird-Beak', values: { handleFinish: 'walnut', accentColor: '', bladeLength: 0.24, bladeProfile: 'birds_beak', hasHangingLoop: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tourne', values: { handleFinish: 'cherry', accentColor: '', bladeLength: 0.18, bladeProfile: 'birds_beak', hasHangingLoop: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Chef Paring Pro', values: { handleFinish: 'ebony', accentColor: '', bladeLength: 0.30, bladeProfile: 'paring_drop', hasHangingLoop: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge Ember Edition', values: { handleFinish: 'ebony', accentColor: '#FF9E2C', bladeLength: 0.24, bladeProfile: 'birds_beak', hasHangingLoop: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Orchard Drop-Point', values: { handleFinish: 'cherry', accentColor: '#56A846', bladeLength: 0.27, bladeProfile: 'paring_drop', hasHangingLoop: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_cutting_board', 'chef_cleaver_knife', 'citrus_fruit_basket', 'wooden_knife_block'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const handleFinish = pick(options.handleFinish, ['walnut', 'cherry', 'ebony'], 'walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.18, 0.30, 0.24);
    const bladeProfile = pick(options.bladeProfile, ['birds_beak', 'paring_drop'], 'birds_beak');
    const hasHangingLoop = options.hasHangingLoop !== undefined ? Boolean(options.hasHangingLoop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ handleFinish, accentColor, bladeLength, bladeProfile, hasHangingLoop, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        walnut: { wood: '#8C5B36', blade: '#D2DCE6', bolster: '#D4A24C', tang: '#3E4550', lanyard: '#C93B4B', glow: '#FF9E2C' },
        cherry: { wood: '#A44D36', blade: '#D8E2EC', bolster: '#C89B54', tang: '#444B56', lanyard: '#3B8C5A', glow: '#56A846' },
        ebony: { wood: '#3A3230', blade: '#C6D2DE', bolster: '#B8C4D0', tang: '#2A2F38', lanyard: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[handleFinish] || PALETTES.walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        tangThickX: 0.016 * S,
        tangDepthZ: 0.052 * S,
        scaleThickX: 0.015 * S,
        handleHalfX: 0.021 * S,
        bolsterThickX: 0.048 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.018 * S,
        rRivet: 0.0085 * S,
        rPin: 0.0075 * S,
        rInlay: 0.014 * S,
        rRing: 0.018 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matBolster = makeMat('mat_knife_bolster', 'metal_hardware', {
        color: pal.bolster, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTang = makeMat('mat_knife_tang', 'metal_hardware', {
        color: pal.tang, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_knife_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLanyard = makeMat('mat_knife_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matInlay = makeMat('mat_knife_inlay', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.handleFinish] || PALETTES.walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_wood) matByName.mat_knife_wood.color.set(p.wood);
        if (matByName.mat_knife_blade) matByName.mat_knife_blade.color.set(p.blade);
        if (matByName.mat_knife_bolster) matByName.mat_knife_bolster.color.set(p.bolster);
        if (matByName.mat_knife_tang) matByName.mat_knife_tang.color.set(p.tang);
        if (matByName.mat_knife_lanyard) matByName.mat_knife_lanyard.color.set(p.lanyard);
        if (matByName.mat_knife_inlay) {
            matByName.mat_knife_inlay.color.set(g);
            setDayEmissive(matByName.mat_knife_inlay, g, 0.22);
            setNightEmissive(matByName.mat_knife_inlay, g, 1.35);
        }
    });

    const halfGripY = L.gripLen * 0.5;

    // Layer 1: Full-tang forged steel core running through the grip
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tangThickX, L.gripLen + 0.016 * S, L.tangDepthZ, 0.006 * S, 2, 2.4), 0.12);
    const tangMesh = markNamedPart(makeMesh('knife_full_tang', tangGeo, matTang));
    tangMesh.position.set(0, 0, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // Layer 2: Contoured ergonomic wooden handle scales (+X and -X)
    const scalePts = [
        [-0.022 * S, -halfGripY + 0.004 * S],
        [0.020 * S, -halfGripY + 0.004 * S],
        [0.024 * S, -halfGripY * 0.45],
        [0.020 * S, 0.0],
        [0.025 * S, halfGripY * 0.55],
        [0.021 * S, halfGripY - 0.004 * S],
        [-0.021 * S, halfGripY - 0.004 * S],
        [-0.024 * S, halfGripY * 0.28],
        [-0.022 * S, -halfGripY * 0.35]
    ];
    const scaleGeo = makeBeveledExtrude(scalePts, L.scaleThickX, 0.005 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    });
    const scaleOffsetX = L.tangThickX * 0.5 + L.scaleThickX * 0.5 - 0.002 * S;
    for (const sx of [-1, 1]) {
        const scaleMesh = markNamedPart(makeMesh(`handle_scale_${sx > 0 ? 'l' : 'r'}`, scaleGeo, matWood));
        scaleMesh.position.set(sx * scaleOffsetX, 0, 0);
        animGroup.add(scaleMesh);
    }
    scaleGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleHalfX * 2 + 0.008 * S, 0.014 * S, L.tangDepthZ + 0.008 * S, 0.004 * S, 2, 2.4), 0.12);
    const bandTop = makeMesh('handle_grip_band_top', bandGeo, matBolster);
    bandTop.position.set(0, halfGripY - 0.020 * S, 0);
    animGroup.add(bandTop);
    const bandBot = makeMesh('handle_grip_band_bot', bandGeo, matBolster);
    bandBot.position.set(0, -halfGripY + 0.020 * S, 0);
    animGroup.add(bandBot);
    bandGeo.dispose();

    // Chunky domed brass tang rivets (3 pairs)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    rivetGeo.scale(0.55, 1.0, 1.0);
    const rivetYs = [-0.056 * S, 0.0, 0.056 * S];
    for (let i = 0; i < rivetYs.length; i++) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`handle_rivet_${sx > 0 ? 'l' : 'r'}_${i}`, rivetGeo, matBolster);
            riv.position.set(sx * (L.handleHalfX + 0.001 * S), rivetYs[i], 0.001 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Sculpted ferrule & watertight lathe pommel butt cap
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleHalfX * 2 + 0.004 * S, 0.018 * S, L.tangDepthZ + 0.004 * S, 0.005 * S, 2, 2.4), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('handle_pommel_ferrule', ferruleGeo, matTang));
    ferruleMesh.position.set(0, -halfGripY - 0.006 * S, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.004 * S],
        [0.024 * S, 0.004 * S],
        [0.027 * S, -0.008 * S],
        [0.024 * S, -0.022 * S],
        [0.015 * S, -0.032 * S],
        [0, -0.036 * S]
    ], 16, [0.92, 1.0, 1.12]), 0.14);
    const pommelMesh = markNamedPart(makeMesh('handle_pommel_cap', pommelGeo, matBolster));
    pommelMesh.position.set(0, -halfGripY - 0.008 * S, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();
    const pommelBottomY = -halfGripY - 0.044 * S;

    // Layer 3: Forged bolster & finger choil guard
    const bolsterCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleHalfX * 2 + 0.006 * S, 0.018 * S, L.tangDepthZ + 0.008 * S, 0.005 * S, 2, 2.4), 0.12);
    const bolsterCollar = makeMesh('knife_bolster_collar', bolsterCollarGeo, matTang);
    bolsterCollar.position.set(0, halfGripY + 0.006 * S, 0);
    animGroup.add(bolsterCollar);
    bolsterCollarGeo.dispose();

    const bolsterY = halfGripY + 0.026 * S;
    const bolsterPts = [
        [-0.030 * S, -0.022 * S],
        [0.030 * S, -0.022 * S],
        [0.048 * S, -0.004 * S],
        [0.044 * S, 0.016 * S],
        [0.026 * S, 0.028 * S],
        [-0.028 * S, 0.028 * S],
        [-0.034 * S, 0.006 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, L.bolsterThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);
    const bolsterMesh = markNamedPart(makeMesh('knife_bolster_main', bolsterGeo, matBolster));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.78, 0.028 * S, 0.026 * S, 0.008 * S, 2, 2.5), 0.12);
    const heelCap = makeMesh('knife_heel_guard_cap', heelCapGeo, matTang);
    heelCap.position.set(0, bolsterY + 0.004 * S, 0.042 * S);
    animGroup.add(heelCap);
    heelCapGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
    pinGeo.scale(0.55, 1.0, 1.0);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`bolster_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBlade);
        pin.position.set(sx * (L.bolsterThickX * 0.5 + 0.001 * S), bolsterY + 0.004 * S, -0.016 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // Core pivot: localized bolster artisan inlay medallion (night accent)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.003 * S, 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rInlay, 0)), 0.14);
    inlayGeo.scale(2.15, 0.95, 0.95);
    corePivot.add(makeMesh('knife_bolster_inlay', inlayGeo, matInlay, false));
    inlayGeo.dispose();

    // Layer 4: Curved peeling blade (+Y tip, +Z cutting edge, -Z spine)
    const bladeBaseY = bolsterY + 0.020 * S;
    const bL = L.bladeLen;
    const isBeak = bladeProfile === 'birds_beak';

    const bladePts = isBeak
        ? [
            [-0.026 * S, 0.0],
            [-0.028 * S, 0.28 * bL],
            [-0.020 * S, 0.62 * bL],
            [0.004 * S, 0.88 * bL],
            [0.036 * S, 1.00 * bL],
            [0.030 * S, 0.90 * bL],
            [0.012 * S, 0.64 * bL],
            [0.009 * S, 0.34 * bL],
            [0.028 * S, 0.08 * bL],
            [0.024 * S, 0.0]
        ]
        : [
            [-0.025 * S, 0.0],
            [-0.025 * S, 0.54 * bL],
            [-0.018 * S, 0.80 * bL],
            [0.006 * S, 1.00 * bL],
            [0.026 * S, 0.82 * bL],
            [0.035 * S, 0.48 * bL],
            [0.034 * S, 0.10 * bL],
            [0.024 * S, 0.0]
        ];

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.18);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Forged spine reinforcement rib hugging the -Z blade back
    const spinePts = isBeak
        ? [
            [0, bladeBaseY + 0.004 * S, -0.023 * S],
            [0, bladeBaseY + 0.30 * bL, -0.025 * S],
            [0, bladeBaseY + 0.62 * bL, -0.017 * S],
            [0, bladeBaseY + 0.86 * bL, 0.004 * S]
        ]
        : [
            [0, bladeBaseY + 0.004 * S, -0.022 * S],
            [0, bladeBaseY + 0.35 * bL, -0.022 * S],
            [0, bladeBaseY + 0.65 * bL, -0.020 * S],
            [0, bladeBaseY + 0.86 * bL, -0.008 * S]
        ];
    const spineRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        spinePts,
        [0.012 * S, 0.011 * S, 0.009 * S, 0.006 * S],
        12, 8, { profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true }
    ), 0.14);
    const spineRib = markNamedPart(makeMesh('knife_blade_spine_rib', spineRibGeo, matTang));
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    // Thumb-rest forged jimping ridges along lower -Z spine
    const jimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.010 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.3), 0.12);
    for (let i = 0; i < 3; i++) {
        const jimp = makeMesh(`knife_thumb_jimp_${i}`, jimpGeo, matBolster);
        jimp.position.set(0, bladeBaseY + (0.018 + i * 0.016) * S, -0.028 * S);
        animGroup.add(jimp);
    }
    jimpGeo.dispose();

    // 256px circular artisan maker's stamp decal on both blade flats (+X and -X)
    const stampMat = makeCanvasDecal('mat_knife_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tang;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bolster;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.16, h * 0.26, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.42, h * 0.68);
        ctx2d.lineTo(w * 0.58, h * 0.32);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });

    mountSurfaceDecal('blade_stamp_decal_l', bladeMesh, stampMat, [0.030 * S, 0.030 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [isBeak ? -0.006 * S : 0.004 * S, -bL * 0.24], parent: animGroup
    });
    mountSurfaceDecal('blade_stamp_decal_r', bladeMesh, stampMat, [0.030 * S, 0.030 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [isBeak ? 0.006 * S : -0.004 * S, -bL * 0.24], parent: animGroup
    });

    // Layer 5: Optional brass hanging ring & skinned kitchen lanyard
    if (hasHangingLoop) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.005 * S, 6, 14);
        const pommelRing = markNamedPart(makeMesh('knife_pommel_ring', ringGeo, matBolster));
        pommelRing.position.set(0, pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBottomY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('knife_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.055 * S, -0.008 * S],
            [0.010 * S, -0.115 * S, -0.012 * S]
        ], [0.010 * S, 0.013 * S, 0.007 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipZ = isBeak ? 0.036 * S : 0.006 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bL, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_peel_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}