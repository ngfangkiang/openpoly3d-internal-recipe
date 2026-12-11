// Asset: translucent_jellyfish_shield | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'translucent_jellyfish_shield',
    name: 'Translucent Jellyfish Shield',
    pack: 'underwater',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'translucent_hull', 'energy_core', 'aquatic_motion'],
    sceneTags: ['shield', 'wearable', 'jellyfish', 'aquatic', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        glowColor: { type: 'select', group: 'style', default: 'biolum_cyan', options: ['biolum_cyan', 'abyssal_pink', 'deep_sea_amber'] },
        domeRadius: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        tentacleLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.72, step: 0.08 },
        tentacleCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasOuterSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Biolum Aurelia', values: { glowColor: 'biolum_cyan', domeRadius: 0.32, tentacleLength: 0.52, tentacleCount: 5, hasOuterSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stinger Buckler', values: { glowColor: 'abyssal_pink', domeRadius: 0.24, tentacleLength: 0.36, tentacleCount: 3, hasOuterSpikes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Monarch Aegis', values: { glowColor: 'deep_sea_amber', domeRadius: 0.40, tentacleLength: 0.72, tentacleCount: 7, hasOuterSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Noctiluca Abyss', values: { glowColor: 'biolum_cyan', domeRadius: 0.34, tentacleLength: 0.60, tentacleCount: 6, hasOuterSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Phantom Cap', values: { glowColor: 'abyssal_pink', domeRadius: 0.30, tentacleLength: 0.44, tentacleCount: 4, hasOuterSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_trident', 'deepsea_conch_horn', 'sea_serpent_helm', 'biolum_reef_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeSkinnedTube, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glowColor = pick(options.glowColor, ['biolum_cyan', 'abyssal_pink', 'deep_sea_amber'], 'biolum_cyan');
    const domeRadius = clamp(options.domeRadius, 0.24, 0.40, 0.32);
    const tentacleLength = clamp(options.tentacleLength, 0.36, 0.72, 0.52);
    const tentacleCount = clampInt(options.tentacleCount, 3, 7, 5);
    const hasOuterSpikes = options.hasOuterSpikes !== undefined ? Boolean(options.hasOuterSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ glowColor, domeRadius, tentacleLength, tentacleCount, hasOuterSpikes, nightMode, scale: S });

    const PALETTES = {
        biolum_cyan: { body: '#8FD3F4', metal: '#3A414A', core: '#00E5FF' },
        abyssal_pink: { body: '#F4C2D7', metal: '#4D3B43', core: '#FF3B6B' },
        deep_sea_amber: { body: '#FFEAA7', metal: '#5A4A3A', core: '#FF9E2C' }
    };
    const pal = PALETTES[glowColor] || PALETTES.biolum_cyan;
    const glowHex = pal.core;

    const L = strictLayout({
        S,
        rDome: domeRadius * S,
        hDome: 0.18 * S,
        tLength: tentacleLength * S,
        gripLen: 0.15 * S,
        gripR: 0.024 * S
    });

    const matCap = makeMat('mat_jelly_cap', 'glass_clear', {
        color: pal.body,
        roughness: 0.12,
        metalness: 0.15,
        transmission: 0.85,
        thickness: 0.08,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide
    });

    const matMetal = makeMat('mat_jelly_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.88
    });

    const matBiolum = makeMat('mat_jelly_biolum', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.4,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.4,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matTentacle = makeMat('mat_jelly_tentacle', 'cloth_accent', {
        color: pal.body,
        roughness: 0.35,
        metalness: 0.05,
        transparent: true,
        opacity: 0.80,
        side: THREE.DoubleSide
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glowColor] || PALETTES.biolum_cyan;
        const g = p.core;
        if (matByName.mat_jelly_cap) matByName.mat_jelly_cap.color.set(p.body);
        if (matByName.mat_jelly_metal) matByName.mat_jelly_metal.color.set(p.metal);
        if (matByName.mat_jelly_tentacle) matByName.mat_jelly_tentacle.color.set(p.body);
        if (matByName.mat_jelly_biolum) {
            matByName.mat_jelly_biolum.color.set(g);
            setDayEmissive(matByName.mat_jelly_biolum, g, 0.4);
            setNightEmissive(matByName.mat_jelly_biolum, g, 1.6);
        }
    });

    const mountPivot = markNamedPart(makeBonePivot('shield_mount_pivot', animGroup, [0, 0, 0], {
        role: 'shield_grip', kind: 'rigid_pivot'
    }));

    const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.2, L.gripLen, L.gripR * 2.2, 0.008 * S, 2, 2.5));
    const handleGrip = makeMesh('shield_handle', handleGripGeo, matMetal);
    handleGrip.position.set(0, 0, -0.04 * S);
    handleGrip.rotation.x = Math.PI * 0.5;
    mountPivot.add(handleGrip);
    handleGripGeo.dispose();

    const hubPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.03 * S, 0.08 * S, 0.010 * S, 2, 2.5));
    const hubPlate = makeMesh('shield_hub_plate', hubPlateGeo, matMetal);
    hubPlate.position.set(0, 0, 0.015 * S);
    mountPivot.add(hubPlate);
    hubPlateGeo.dispose();

    const domePoints = [
        [0, 0],
        [L.rDome * 0.28, L.hDome * 0.12],
        [L.rDome * 0.58, L.hDome * 0.38],
        [L.rDome * 0.82, L.hDome * 0.68],
        [L.rDome * 0.96, L.hDome * 0.92],
        [L.rDome, L.hDome],
        [L.rDome * 0.98, L.hDome - 0.012 * S],
        [L.rDome * 0.92, L.hDome * 0.88 - 0.012 * S],
        [L.rDome * 0.78, L.hDome * 0.62 - 0.015 * S],
        [L.rDome * 0.52, L.hDome * 0.32 - 0.018 * S],
        [L.rDome * 0.22, L.hDome * 0.08 - 0.018 * S],
        [0, -0.01 * S],
        [0, 0]
    ];
    
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(domePoints, 24, null, 15));
    const jellyCap = makeMesh('jellyfish_cap_outer', capGeo, matCap);
    jellyCap.position.set(0, 0, 0.03 * S);
    jellyCap.rotation.x = -Math.PI * 0.5;
    mountPivot.add(jellyCap);
    capGeo.dispose();

    const innerCorePivot = makeBonePivot('inner_core_pivot', mountPivot, [0, 0, 0.04 * S], {
        role: 'energy_core', kind: 'skinned_bone', idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0.018 * S, bobHz: 0.8 }
    });
    
    const coreOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDome * 0.26, 1)));
    const coreOrb = makeMesh('biolum_core_orb', coreOrbGeo, matBiolum, false);
    innerCorePivot.add(coreOrb);
    coreOrbGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rDome * 0.36, 0.012 * S, 6, 16);
    const coreRing = makeMesh('biolum_core_ring', coreRingGeo, matMetal);
    coreRing.position.set(0, 0, 0);
    innerCorePivot.add(coreRing);
    coreRingGeo.dispose();

    if (hasOuterSpikes) {
        const spikeCount = 6;
        const spikeGeo = makeTaperedTube([[0, 0, 0], [0, 0.048 * S, 0]], [0.008 * S, 0.001 * S], 8, 5);
        for (let i = 0; i < spikeCount; i++) {
            const angle = (i / spikeCount) * Math.PI * 2;
            const sx = Math.cos(angle) * (L.rDome * 0.98);
            const sy = Math.sin(angle) * (L.rDome * 0.98);
            
            const spGroup = makeOffsetGroup(jellyCap, `spike_offset_${i}`, {
                rot: [0, 0, angle + Math.PI * 0.5],
                pos: [sx, sy, L.hDome - 0.006 * S]
            });
            const spike = makeMesh(`outer_spike_${i}`, spikeGeo, matMetal);
            spike.rotation.x = Math.PI * 0.15;
            spGroup.add(spike);
        }
        spikeGeo.dispose();
    }

    const tPivGroup = makeOffsetGroup(mountPivot, 'tentacle_rig_group', [0, 0, 0]);
    for (let i = 0; i < tentacleCount; i++) {
        const angle = (i / tentacleCount) * Math.PI * 2;
        const tx = Math.cos(angle) * (L.rDome * 0.72);
        const ty = Math.sin(angle) * (L.rDome * 0.72);
        const tz = 0.02 * S;

        const tentaclePivot = makeBonePivot(`tentacle_root_piv_${i}`, tPivGroup, [tx, ty, tz], {
            role: 'aquatic_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-35, 35], y: [-35, 35] },
            idleMotion: { swayAmpDeg: 12, swayHz: 0.6 + (i * 0.1), spinRpm: 0 }
        });

        const spinePoints = [
            [0, 0, 0],
            [Math.sin(angle) * 0.02 * S, Math.cos(angle) * 0.02 * S, -L.tLength * 0.33],
            [Math.sin(angle + 0.5) * 0.05 * S, Math.cos(angle + 0.5) * 0.05 * S, -L.tLength * 0.66],
            [Math.sin(angle + 1.0) * 0.09 * S, Math.cos(angle + 1.0) * 0.09 * S, -L.tLength]
        ];

        const rValues = [0.016 * S, 0.012 * S, 0.008 * S, 0.002 * S];

        const tentSkin = makeSkinnedTube(`tentacle_mesh_${i}`, spinePoints, rValues, matTentacle, {
            boneCount: 4,
            bonePrefix: `tent_b_${i}`,
            parent: tentaclePivot,
            pinRoot: true,
            profile: 'round',
            tubularSeg: 12,
            radialSeg: 6
        });

        for (const b of tentSkin.bones) {
            registerJoint(b, {
                role: 'aquatic_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'y'],
                limitsDeg: { x: [-25, 25], y: [-25, 25] }
            });
        }
    }

    addSocket('grip_point', animGroup, [0, 0, -0.04 * S], [0, 0, 0], { provides: 'handheld_shield' });
    addSocket('energy_burst_fx', animGroup, [0, 0, L.hDome + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_shield_flare'] });
    addAutoCollider(animGroup, { name: 'col_shield_base', type: 'sphere', parentNode: mountPivot, radius: L.rDome * 1.1, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            shieldDiameter: Number((L.rDome * 2).toFixed(4)),
            tentacleLength: Number(L.tLength.toFixed(4)),
            weightApprox: Number((1.5 * S).toFixed(4))
        }
    });
}