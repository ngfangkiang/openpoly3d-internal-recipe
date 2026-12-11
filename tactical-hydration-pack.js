// Asset: tactical_hydration_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Description: A rugged, military-grade outdoor hydration backpack featuring dual conformed straps, insulated bladder reservoir, and tactical mounting accessories.

export const meta = {
    id: 'tactical_hydration_pack',
    name: 'Tactical Hydration Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'usable_reservoir'],
    sceneTags: ['backpack', 'hydration', 'tactical', 'military', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_camo', options: ['desert_camo', 'forest_ranger', 'scifi_trooper'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        fullness: { type: 'number', group: 'proportion', default: 0.75, min: 0.30, max: 1.0, step: 0.15 },
        hasSidePockets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desert Recon Pack', values: { colorway: 'desert_camo', pauldronsTier: 1, fullness: 0.75, hasSidePockets: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Runner Hydration', values: { colorway: 'forest_ranger', pauldronsTier: 1, fullness: 0.30, hasSidePockets: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Infantry Rig', values: { colorway: 'scifi_trooper', pauldronsTier: 3, fullness: 1.0, hasSidePockets: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Tactical Covert Ops', values: { colorway: 'desert_camo', pauldronsTier: 2, fullness: 0.60, hasSidePockets: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lightweight Ranger', values: { colorway: 'forest_ranger', pauldronsTier: 2, fullness: 0.45, hasSidePockets: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ranger_tunic', 'hunting_recurve_bow', 'tactical_scout_visor', 'vfx_water_splash'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap, makeCanvasDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_camo', 'forest_ranger', 'scifi_trooper'], 'desert_camo');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const fullness = clamp(options.fullness, 0.3, 1.0, 0.75);
    const hasSidePockets = options.hasSidePockets !== undefined ? Boolean(options.hasSidePockets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, fullness, hasSidePockets, nightMode, scale: S });

    const PALETTES = {
        desert_camo: { fabric: '#E2C285', harness: '#9C6B3F', metal: '#525964', tube: '#56A846', emissive: '#FF9E2C' },
        forest_ranger: { fabric: '#2E6F40', harness: '#3A414A', metal: '#B8C4D0', tube: '#8FD3F4', emissive: '#00E5FF' },
        scifi_trooper: { fabric: '#525964', harness: '#3A414A', metal: '#EEF5FB', tube: '#FF3B6B', emissive: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_camo;
    const emissiveHex = pal.emissive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        mountZ: clr.mountZ * S,
        backClearZ: clr.backClearZ * S,
        torsoHalfW: clr.torsoHalfW * S,
        torsoDepth: clr.torsoDepth * S,
        packH: 0.34 * S,
        packW: 0.20 * S,
        packD: (0.08 + 0.05 * fullness) * S,
        strapWidth: 0.032 * S
    });

    // materials
    const matFabric = makeMat('mat_pack_fabric', 'primary_surface', { color: pal.fabric, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matHarness = makeMat('mat_pack_harness', 'cloth_accent', { color: pal.harness, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.85 });
    const matTube = makeMat('mat_pack_tube', 'glass_clear', { color: pal.tube, roughness: 0.20, metalness: 0.25, transparent: true, opacity: 0.70 });
    const matIndicator = makeMat('mat_pack_indicator', 'emissive_core', {
        color: emissiveHex, roughness: 0.12, metalness: 0.10,
        emissive: emissiveHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: emissiveHex, dayEmissiveIntensity: 0.30, nightEmissive: emissiveHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_camo;
        const em = p.emissive;
        if (matByName.mat_pack_fabric) matByName.mat_pack_fabric.color.set(p.fabric);
        if (matByName.mat_pack_harness) matByName.mat_pack_harness.color.set(p.harness);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_tube) matByName.mat_pack_tube.color.set(p.tube);
        if (matByName.mat_pack_indicator) {
            matByName.mat_pack_indicator.color.set(em);
            setDayEmissive(matByName.mat_pack_indicator, em, 0.30);
            setNightEmissive(matByName.mat_pack_indicator, em, 1.50);
        }
    });

    // 3D Canvas Decal for Tactical Patch
    const decalMat = makeCanvasDecal('decal_tactical_logo', (ctx, w, h) => {
        ctx.fillStyle = pal.harness;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.fabric;
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.15);
        ctx.lineTo(w * 0.8, h * 0.35);
        ctx.lineTo(w * 0.8, h * 0.70);
        ctx.lineTo(w * 0.5, h * 0.90);
        ctx.lineTo(w * 0.2, h * 0.70);
        ctx.lineTo(w * 0.2, h * 0.35);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.fabric;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.25);
        ctx.lineTo(w * 0.5, h * 0.75);
        ctx.stroke();
    }, { width: 128, height: 128, roughness: 0.78, metalness: 0.05 });

    // Pivot hierarchy
    const swayPivot = markNamedPart(makeBonePivot('pack_sway_pivot', animGroup, [0, 0.12 * S, L.mountZ], {
        role: 'backpack_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main backpack pack body
    const mainHull = makeMesh('pack_main_hull', makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.5), matFabric);
    mainHull.position.set(0, 0, L.backClearZ + L.packD * 0.5);
    swayPivot.add(mainHull);

    // Insulated upper reservoir flap
    const lidPivot = makeBonePivot('flap_lid_pivot', swayPivot, [0, L.packH * 0.42, L.backClearZ + L.packD * 0.5], {
        role: 'flap_lid', kind: 'skinned_bone', axes: ['x'], limitsDeg: { x: [-110, 0] }
    });
    const flapMesh = makeMesh('pack_lid_flap', makeRoundedBox(L.packW * 0.96, 0.08 * S, L.packD * 1.02, 0.016 * S, 2, 2.5), matFabric);
    flapMesh.position.set(0, 0.02 * S, 0);
    lidPivot.add(flapMesh);

    // Flap cinch strap
    const lidStrap = makeMesh('pack_lid_cinch_strap', makeRoundedBox(0.024 * S, 0.12 * S, 0.010 * S, 0.003 * S, 1, 2.2), matHarness);
    lidStrap.position.set(0, -0.02 * S, L.packD * 0.505);
    lidPivot.add(lidStrap);

    const lidBuckle = makeMesh('pack_lid_cinch_buckle', makeRoundedBox(0.032 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.5), matMetal);
    lidBuckle.position.set(0, -0.06 * S, L.packD * 0.510);
    lidPivot.add(lidBuckle);

    // Conformed shoulder straps
    const envelope = { torsoHalfW: L.torsoHalfW, torsoDepth: L.torsoDepth, torsoH: 0.65 * S };
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const startAnchor = [sgn * L.packW * 0.35, L.packH * 0.35, L.backClearZ];
        const endAnchor = [sgn * L.packW * 0.45, -L.packH * 0.38, L.backClearZ + 0.02 * S];

        const strapGeo = makeTorsoConformedStrap(envelope, startAnchor, endAnchor, {
            mode: 'over_shoulder',
            clearance: 0.012 * S,
            strapWidth: L.strapWidth,
            strapThick: 0.008 * S,
            inBackMountSpace: true,
            zeroOrigin: true
        });
        
        const strapMesh = makeMesh(`pack_shoulder_strap_${side}`, strapGeo, matHarness);
        strapMesh.position.set(0, 0, 0);
        swayPivot.add(strapMesh);

        // Chest harness buckle anchor point
        const chestHarnessGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.006 * S, 0.002 * S, 1, 2.3);
        const chestStrapAnchor = makeMesh(`pack_chest_anchor_${side}`, chestHarnessGeo, matMetal);
        chestStrapAnchor.position.set(sgn * L.torsoHalfW * 1.05, 0.06 * S, -L.torsoDepth * 0.35);
        swayPivot.add(chestStrapAnchor);
    }

    // Side pockets
    if (hasSidePockets) {
        const pocketW = 0.05 * S;
        const pocketH = 0.18 * S;
        const pocketD = L.packD * 0.72;
        
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const pocketGeo = makeRoundedBox(pocketW, pocketH, pocketD, 0.012 * S, 2, 2.5);
            const pocketMesh = makeMesh(`pack_side_pocket_${side}`, pocketGeo, matFabric);
            pocketMesh.position.set(sgn * (L.packW * 0.5 + pocketW * 0.42), -0.04 * S, L.backClearZ + L.packD * 0.52);
            swayPivot.add(pocketMesh);

            // Side loops
            const webGeo = makeRoundedBox(0.012 * S, 0.010 * S, pocketD * 1.04, 0.002 * S, 1, 2.2);
            const webbing = makeMesh(`pack_side_webbing_${side}`, webGeo, matHarness);
            webbing.position.set(sgn * (L.packW * 0.5 + pocketW * 0.92), -0.02 * S, L.backClearZ + L.packD * 0.52);
            swayPivot.add(webbing);
        }
    }

    // Insulated Hydration Tube & Bite Valve
    const tubePoints = [
        [0.05 * S, L.packH * 0.45, L.backClearZ + L.packD * 0.20],
        [0.10 * S, L.packH * 0.35, L.backClearZ + L.packD * 0.10],
        [L.torsoHalfW * 0.80, L.packH * 0.20, -0.02 * S],
        [L.torsoHalfW * 1.10, 0.14 * S, -L.torsoDepth * 0.28],
        [L.torsoHalfW * 0.90, 0.08 * S, -L.torsoDepth * 0.52],
        [L.torsoHalfW * 0.40, 0.05 * S, -L.torsoDepth * 0.62]
    ];
    const tubeRig = makeSkinnedTube('pack_hydration_tube', tubePoints, 0.008 * S, matTube, {
        boneCount: 5,
        pinRoot: true,
        parent: swayPivot
    });

    const valveOffset = makeOffsetGroup(tubeRig.tipBone, 'bite_valve_offset', [0, 0, 0], [0, 0, 0]);
    const valveMesh = makeMesh('pack_bite_valve', makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matHarness);
    valveMesh.position.set(0, 0, 0.008 * S);
    valveOffset.add(valveMesh);

    const tipGlow = makeMesh('pack_valve_glow', new THREE.SphereGeometry(0.006 * S, 8, 6), matIndicator, false);
    tipGlow.position.set(0, 0, 0.018 * S);
    valveOffset.add(tipGlow);

    // Level status indicators
    const statusPanel = makeMesh('pack_status_panel', makeRoundedBox(0.05 * S, 0.08 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    statusPanel.position.set(0, 0, L.backClearZ + L.packD + 0.004 * S);
    swayPivot.add(statusPanel);

    const barGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.005 * S, 0.001 * S, 1, 2.3);
    for (let i = 0; i < 3; i++) {
        const statusLED = makeMesh(`pack_status_led_${i + 1}`, barGeo, matIndicator, false);
        statusLED.position.set(0, (i - 1) * 0.022 * S, 0.008 * S);
        statusPanel.add(statusLED);
    }

    // D-Rings & mounting hooks
    const dRingGeo = makeTaperedTube([[0, 0, 0], [0.03 * S, 0, 0], [0.015 * S, 0.025 * S, 0], [0, 0, 0]], 0.005 * S, 8, 4, { closed: true });
    const hookL = makeMesh('pack_d_ring_l', dRingGeo, matMetal);
    hookL.position.set(-L.packW * 0.35, -L.packH * 0.46, L.backClearZ + L.packD * 0.5);
    hookL.rotation.set(0.1, 0, -0.4);
    swayPivot.add(hookL);

    const hookR = makeMesh('pack_d_ring_r', dRingGeo, matMetal);
    hookR.position.set(L.packW * 0.35, -L.packH * 0.46, L.backClearZ + L.packD * 0.5);
    hookR.rotation.set(0.1, 0, 0.4);
    swayPivot.add(hookR);

    // Apply tactical logo decal
    const logoMesh = makeMesh('pack_tactical_decal', makeRoundedBox(0.08 * S, 0.08 * S, 0.002 * S, 0.002 * S, 1, 2.5), decalMat);
    logoMesh.position.set(0, -0.06 * S, L.backClearZ + L.packD + 0.0025 * S);
    logoMesh.rotation.set(0, 0, 0);
    swayPivot.add(logoMesh);

    // Colliders and socketing
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: swayPivot,
        center: [0, 0, L.backClearZ + L.packD * 0.5],
        halfExtents: [L.packW * 0.52, L.packH * 0.52, L.packD * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            packHeight: Number(L.packH.toFixed(4)),
            packWidth: Number(L.packW.toFixed(4)),
            packDepth: Number(L.packD.toFixed(4)),
            mountZOffset: Number(L.mountZ.toFixed(4))
        }
    });
}