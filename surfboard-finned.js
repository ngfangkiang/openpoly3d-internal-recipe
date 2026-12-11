// Asset: surfboard_finned | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (Wings / Aquatic Flyer subclass)

export const meta = {
    id: 'surfboard_finned',
    name: 'Surfboard Finned',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'wearable', 'coastal', 'back_mount', 'aquatic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_reef', options: ['coral_reef', 'deep_trench', 'neon_surf'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasEnergyFin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Reef Glide', values: { colorway: 'coral_reef', pauldronsTier: 1, spanRatio: 1.0, foldAmount: 0.0, hasEnergyFin: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Storage', values: { colorway: 'coral_reef', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 1.0, hasEnergyFin: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Wavebreaker', values: { colorway: 'neon_surf', pauldronsTier: 2, spanRatio: 1.3, foldAmount: 0.0, hasEnergyFin: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolume', values: { colorway: 'deep_trench', pauldronsTier: 1, spanRatio: 1.1, foldAmount: 0.2, hasEnergyFin: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Aerodynamic', values: { colorway: 'deep_trench', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasEnergyFin: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'tropical_fin_spear', 'coral_cove_platform', 'wave_rider_mask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_reef', 'deep_trench', 'neon_surf'], 'coral_reef');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasEnergyFin = options.hasEnergyFin !== undefined ? Boolean(options.hasEnergyFin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasEnergyFin, nightMode, scale: S });

    const PALETTES = {
        coral_reef: { base: '#FFF6E5', trim: '#FF8A80', hardware: '#D4A24C', core: '#FF9E2C' },
        deep_trench: { base: '#3A414A', trim: '#2F6FD6', hardware: '#525964', core: '#00E5FF' },
        neon_surf: { base: '#EEF5FB', trim: '#56A846', hardware: '#B8C4D0', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_reef;
    const coreHex = pal.core;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });
    const L = strictLayout({
        S, hubZ: Math.max(0.06 * S, clr.hubClearZ * S), hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.36 * S * spanRatio, radiusLen: 0.42 * S * spanRatio, manusLen: 0.40 * S * spanRatio
    });

    const matBase = makeMat('mat_surfboard_base', 'primary_surface', { color: pal.base, roughness: 0.42, metalness: 0.04, microKind: 'rubber' });
    const matTrim = makeMat('mat_surfboard_trim', 'secondary_trim', { color: pal.trim, roughness: 0.30, metalness: 0.10 });
    const matHardware = makeMat('mat_surfboard_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.85 });
    const matCore = makeMat('mat_surfboard_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30, nightEmissive: coreHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_reef;
        const c = p.core;
        if (matByName.mat_surfboard_base) matByName.mat_surfboard_base.color.set(p.base);
        if (matByName.mat_surfboard_trim) matByName.mat_surfboard_trim.color.set(p.trim);
        if (matByName.mat_surfboard_hardware) matByName.mat_surfboard_hardware.color.set(p.hardware);
        if (matByName.mat_surfboard_core) {
            matByName.mat_surfboard_core.color.set(c);
            setDayEmissive(matByName.mat_surfboard_core, c, 0.30);
            setNightEmissive(matByName.mat_surfboard_core, c, 1.5);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-8, 8] }
    }));

    const hubChassis = makeMesh('surf_hub_chassis', makeRoundedBox(0.24 * S, 0.20 * S, 0.08 * S, 0.020 * S, 2, 2.5), matHardware);
    hubBone.add(hubChassis);

    const mountingPlate = makeMesh('surf_mount_plate', makeRoundedBox(0.18 * S, 0.16 * S, 0.03 * S, 0.012 * S, 2, 2.4), matTrim);
    mountingPlate.position.set(0, 0, -0.045 * S);
    hubBone.add(mountingPlate);

    if (hasEnergyFin) {
        const finPivot = makeBonePivot('fin_energy_pivot', hubBone, [0, 0, 0.05 * S], {
            role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-20, 20] },
            idleMotion: { swayAmpDeg: 12, swayHz: 0.8 }
        });
        const finBladeGeo = makeTaperedTube([[0, 0, 0], [0, 0.18 * S, 0.08 * S], [0, 0.26 * S, 0.16 * S]], [0.035 * S, 0.020 * S, 0.005 * S], 10, 6, { profile: 'blade_lock' });
        finPivot.add(makeMesh('surf_energy_fin', finBladeGeo, matCore, false));
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'avian', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        const jointMount = makeMesh(`surf_mount_joint_${side}`, makeRoundedBox(0.09 * S, 0.08 * S, 0.07 * S, 0.018 * S, 2, 2.5), matHardware);
        jointMount.position.set(sgn * 0.02 * S, 0.01 * S, 0);
        chain.shoulderHost.add(jointMount);

        const surfboardBodyGeo = makeRoundedBox(0.08 * S, L.humerusLen * 1.8, 0.38 * S, 0.015 * S, 3, { smoothness: 2.5, taper: 0.85, taperAnchor: 'center' });
        const surfboardBody = makeMesh(`surfboard_body_${side}`, surfboardBodyGeo, matBase);
        surfboardBody.position.set(sgn * 0.03 * S, -L.humerusLen * 0.4, 0.02 * S);
        surfboardBody.rotation.set(0.1, sgn * 0.15, -0.12 * sgn);
        chain.shoulderHost.add(surfboardBody);

        const noseGuard = makeMesh(`surfboard_nose_guard_${side}`, makeRoundedBox(0.09 * S, 0.06 * S, 0.10 * S, 0.010 * S, 2, 2.5), matHardware);
        noseGuard.position.set(0, L.humerusLen * 0.9, 0.15 * S);
        surfboardBody.add(noseGuard);

        const deckTractionPad = makeMesh(`surfboard_pad_${side}`, makeRoundedBox(0.068 * S, L.humerusLen * 1.4, 0.012 * S, 0.005 * S, 2, 2.2), matTrim);
        deckTractionPad.position.set(0, -L.humerusLen * 0.1, 0.19 * S);
        surfboardBody.add(deckTractionPad);

        const elFinConnector = makeMesh(`surf_elbow_connector_${side}`, makeRoundedBox(0.07 * S, 0.07 * S, 0.06 * S, 0.016 * S, 2, 2.5), matHardware);
        chain.elbowHost.add(elFinConnector);

        const finSparsMat = {
            primary: matTrim,
            covert: matHardware,
            tip: matCore,
            frame: matHardware
        };

        buildAvianWingPlumage(chain, finSparsMat, {
            scale: S,
            style: 'seraphim_mecha',
            scapularCount: 2,
            secondaryCount: 5,
            primaryCount: 5
        });

        addCollider({
            name: `col_surf_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.12 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.70, 0.26 * S, 0.09 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_surf_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [0.15 * S, 0.13 * S, 0.07 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}