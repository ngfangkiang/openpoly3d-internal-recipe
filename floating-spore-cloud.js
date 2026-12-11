// Asset: floating_spore_cloud | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Volumetric Hybrid

export const meta = {
    id: 'floating_spore_cloud',
    name: 'Floating Spore Cloud',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'rotary_spore_cloud', 'biome_hazard', 'night_beacon'],
    sceneTags: ['vfx', 'spore', 'cloud', 'fungi', 'bio', 'nature', 'hazard', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_emerald', options: ['biolum_emerald', 'toxic_amber', 'abyssal_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        sporeCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasSwirlRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Bioluminescent Spore Cloud', values: { colorway: 'biolum_emerald', accentColor: '', radius: 1.0, sporeCount: 10, hasSwirlRibbons: true, nightMode: false } },
        compact_min: { label: 'Compact Amber Drift', values: { colorway: 'toxic_amber', accentColor: '', radius: 0.75, sporeCount: 6, hasSwirlRibbons: false, nightMode: false } },
        grand_max: { label: 'Grand Abyssal Bloom', values: { colorway: 'abyssal_violet', accentColor: '', radius: 1.35, sporeCount: 14, hasSwirlRibbons: true, nightMode: false } },
        night_or_state: { label: 'Nocturnal Spore Surge', values: { colorway: 'biolum_emerald', accentColor: '#48FF9B', radius: 1.05, sporeCount: 10, hasSwirlRibbons: true, nightMode: true } },
        alt_silhouette: { label: 'Dense Pollen Cluster', values: { colorway: 'toxic_amber', accentColor: '#FFB833', radius: 1.20, sporeCount: 12, hasSwirlRibbons: false, nightMode: false } }
    },
    relatedAssets: ['glowing_mushroom_cluster', 'swamp_miasma_vent', 'floating_pollen_motes', 'biolum_vine_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_emerald', 'toxic_amber', 'abyssal_violet'], 'biolum_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.70, 1.35, 1.0);
    const sporeCount = clampInt(options.sporeCount, 6, 14, 10);
    const hasSwirlRibbons = options.hasSwirlRibbons !== undefined ? Boolean(options.hasSwirlRibbons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, sporeCount, hasSwirlRibbons, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        biolum_emerald: {
            cloud: '#2E5948',
            hull: '#1D332B',
            cap: '#489E74',
            tendril: '#6BC48D',
            glow: '#48FF9B',
            ramp: ['#FFFFFF', '#B8FFD6', '#33D982', '#103D2B']
        },
        toxic_amber: {
            cloud: '#5C4B2C',
            hull: '#362B1A',
            cap: '#B87A32',
            tendril: '#D9A64C',
            glow: '#FFB833',
            ramp: ['#FFFFFF', '#FFF0A8', '#FF9E2C', '#4D2308']
        },
        abyssal_violet: {
            cloud: '#3E2E5C',
            hull: '#221936',
            cap: '#7B4EB8',
            tendril: '#A374E0',
            glow: '#D15CFF',
            ramp: ['#FFFFFF', '#F0C2FF', '#A84BFF', '#240B47']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rCore: radius * 0.24,
        rLobeMain: radius * 0.34,
        rInnerOrbit: radius * 0.62,
        rOuterOrbit: radius * 0.88,
        rPod: radius * 0.085,
        rMote: radius * 0.045,
        shroudH: radius * 1.12,
        sporeCount,
        hasSwirlRibbons
    });

    const texMist = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matCloudBody = makeMat('mat_spore_cloud_body', 'primary_surface', {
        color: pal.cloud, roughness: 0.88, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06,
        microTexture: true, microKind: 'cork', normalScale: 0.35
    });
    const matSporeHull = makeMat('mat_spore_hull', 'secondary_trim', {
        color: pal.hull, roughness: 0.72, metalness: 0.04,
        aoMode: 'cool', microTexture: true, microKind: 'bark', normalScale: 0.40
    });
    const matFungalCap = makeMat('mat_spore_fungal_cap', 'organic_skin', {
        color: pal.cap, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm', surfaceFinish: 'satin'
    });
    const matTendril = makeMat('mat_spore_tendril', 'cloth_accent', {
        color: pal.tendril, roughness: 0.52, metalness: 0.03,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_spore_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_spore_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_spore_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matMistMask = makeMat('mat_spore_mist_mask', 'emissive_core', {
        color: '#FFFFFF', map: texMist, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.28, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.64,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.64,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const fxPreset = roleProfile && roleProfile.materialEffects ? roleProfile.materialEffects : { scrollUV: [0, -0.85], pulseHz: 1.2, pulseAmpRange: [0.75, 1.25], flipbookFps: 14 };
    registerMaterialEffect(matSwirlMask, {
        flipbookGrid: [4, 4],
        flipbookFps: fxPreset.flipbookFps || 14,
        scrollUV: [0.22, 0],
        pulseHz: 1.1,
        pulseAmpRange: [0.78, 1.26]
    });
    registerMaterialEffect(matMistMask, {
        scrollUV: [0, -0.85],
        pulseHz: fxPreset.pulseHz || 1.25,
        pulseAmpRange: fxPreset.pulseAmpRange || [0.74, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spore_cloud_body) matByName.mat_spore_cloud_body.color.set(p.cloud);
        if (matByName.mat_spore_hull) matByName.mat_spore_hull.color.set(p.hull);
        if (matByName.mat_spore_fungal_cap) matByName.mat_spore_fungal_cap.color.set(p.cap);
        if (matByName.mat_spore_tendril) matByName.mat_spore_tendril.color.set(p.tendril);
        if (matByName.mat_spore_halo_blend) matByName.mat_spore_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_spore_tendril', 0.14, 0.45],
            ['mat_spore_core_solid', 0.90, 1.70],
            ['mat_spore_halo_blend', 0.60, 1.30],
            ['mat_spore_swirl_mask', 0.72, 1.45],
            ['mat_spore_mist_mask', 0.64, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.65 }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.75 }
    }));

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 11, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.55 }
    }));

    // Primary: Glowing Volumetric Spore Nucleus (single BLEND halo cap)
    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('spore_core_nucleus', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(coreShell.group);
    coreGeo.dispose();

    // Primary: 5 Sculpted Billowing Cloud Lobes (asymmetric vinyl-chibi silhouette + daylight contrast)
    const lobeSpecs = [
        { pos: [0.22, 0.14, 0.12], r: 0.34, sx: 1.24, sy: 0.86, sz: 1.08, seed: 11 },
        { pos: [-0.26, 0.06, -0.08], r: 0.31, sx: 1.18, sy: 0.92, sz: 1.14, seed: 23 },
        { pos: [0.06, -0.16, 0.24], r: 0.27, sx: 1.15, sy: 0.80, sz: 1.10, seed: 37 },
        { pos: [-0.08, 0.24, -0.22], r: 0.26, sx: 1.12, sy: 0.90, sz: 1.06, seed: 51 },
        { pos: [0.24, -0.12, -0.20], r: 0.24, sx: 1.08, sy: 0.82, sz: 1.16, seed: 67 }
    ];
    lobeSpecs.forEach((sp, idx) => {
        const lobeGeo = makeSmoothBlob(sp.r * L.rBase, {
            wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.4,
            scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
        });
        const lobe = markNamedPart(makeMesh(`spore_cloud_lobe_${idx + 1}`, lobeGeo, matCloudBody));
        lobe.position.set(sp.pos[0] * L.rBase, sp.pos[1] * L.rBase, sp.pos[2] * L.rBase);
        lobe.rotation.set((rand() - 0.5) * 0.18, idx * 0.9, (rand() - 0.5) * 0.18);
        lobe.userData.allowFloat = true;
        floatPivot.add(lobe);
        lobeGeo.dispose();
    });

    // Secondary: 3 Sculpted Floating Mycelial Fungal Caps nestled on cloud silhouette
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.035 * L.rBase, 0],
        [0.042 * L.rBase, 0.055 * L.rBase],
        [0.145 * L.rBase, 0.070 * L.rBase],
        [0.155 * L.rBase, 0.105 * L.rBase],
        [0.095 * L.rBase, 0.155 * L.rBase],
        [0, 0.175 * L.rBase]
    ], 14));
    const capTransforms = [
        { pos: [0.30, 0.26, 0.14], rot: [0.24, 0.35, -0.32], scl: 1.05 },
        { pos: [-0.32, 0.18, -0.10], rot: [-0.20, 2.10, 0.28], scl: 0.88 },
        { pos: [0.05, 0.30, -0.26], rot: [-0.36, -0.60, 0.12], scl: 0.78 }
    ];
    capTransforms.forEach((ct, idx) => {
        const capM = markNamedPart(makeMesh(`spore_fungal_cap_${idx + 1}`, capGeo, matFungalCap));
        capM.position.set(ct.pos[0] * L.rBase, ct.pos[1] * L.rBase, ct.pos[2] * L.rBase);
        capM.rotation.set(ct.rot[0], ct.rot[1], ct.rot[2]);
        capM.scale.setScalar(ct.scl);
        capM.userData.allowFloat = true;
        floatPivot.add(capM);
    });
    capGeo.dispose();

    // Secondary: 3 Sculpted Mycelial Filament Tendrils orbiting inner cloud
    for (let t = 0; t < 3; t++) {
        const baseAng = (t / 3) * Math.PI * 2 + 0.4;
        const pts = [];
        for (let s = 0; s <= 6; s++) {
            const u = s / 6;
            const a = baseAng + u * 1.45;
            const rCur = L.rInnerOrbit * (0.86 + 0.18 * Math.sin(u * Math.PI));
            const yCur = (-0.28 + u * 0.56 + Math.sin(u * Math.PI * 2 + t) * 0.08) * L.rBase;
            pts.push([Math.cos(a) * rCur, yCur, Math.sin(a) * rCur]);
        }
        const tendrilGeo = makeTaperedTube(
            pts,
            [0.012 * L.rBase, 0.032 * L.rBase, 0.026 * L.rBase, 0.010 * L.rBase],
            14,
            6,
            { profile: 'ribbon', aspect: 1.65, capEnds: true }
        );
        const tendrilM = markNamedPart(makeMesh(`spore_tendril_${t + 1}`, tendrilGeo, matTendril, false));
        tendrilM.userData.allowFloat = true;
        ringInnerPivot.add(tendrilM);
        tendrilGeo.dispose();
    }

    // Secondary: Orbiting Spore Pods (alternating dark-hull seed capsules + glowing pollen orbs)
    const hullPodGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPod, 0)));
    const glowPodGeo = makeSmoothBlob(L.rPod * 0.78, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, seed: 91 });
    for (let i = 0; i < L.sporeCount; i++) {
        const ang = (i / L.sporeCount) * Math.PI * 2 + (i % 2) * 0.16;
        const isHull = i % 2 === 0;
        const orbitR = L.rOuterOrbit * (isHull ? 0.94 : 0.80 + (i % 3) * 0.09);
        const yOff = (Math.sin(i * 1.9 + 0.5) * 0.38) * L.rBase;
        const pod = makeMesh(`spore_pod_${i + 1}`, isHull ? hullPodGeo : glowPodGeo, isHull ? matSporeHull : matCoreSolid, isHull);
        pod.position.set(Math.cos(ang) * orbitR, yOff, Math.sin(ang) * orbitR);
        pod.rotation.set(0.32 * (i % 3), ang, 0.22 * (i % 2));
        pod.userData.allowFloat = true;
        ringOuterPivot.add(pod);
    }
    hullPodGeo.dispose();
    glowPodGeo.dispose();

    // Tertiary: 3 Micro Bio-Motes around nucleus
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
    for (let m = 0; m < 3; m++) {
        const ma = (m / 3) * Math.PI * 2 + 0.6;
        const mote = makeMesh(`spore_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.44 * L.rBase, (m - 1) * 0.18 * L.rBase, Math.sin(ma) * 0.44 * L.rBase);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // Tertiary (Structure Knob): Sector-Split Flipbook Spore-Drift Arcs + Eroded Updraft Shroud (MASK zero-flicker)
    if (L.hasSwirlRibbons) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rInnerOrbit * 0.88, L.rInnerOrbit * 1.24, 0.16 * L.rBase, {
                radialSeg: 16, ringSeg: 4, arcDeg: 112, startDeg: a * 120, waveCount: 4, waveAmp: 0.04 * L.rBase
            });
            const arcM = makeMesh(`spore_drift_arc_${a + 1}`, arcGeo, matSwirlMask, false);
            arcM.position.set(0, (a - 1) * 0.12 * L.rBase, 0);
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }

        const shroudGeo = makeErodedVortexGeo(0.34 * L.rBase, 0.74 * L.rBase, L.shroudH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.1, waistPinch: 0.22
        });
        const shroudM = markNamedPart(makeMesh('spore_updraft_shroud', shroudGeo, matMistMask, false));
        shroudM.position.set(0, -L.shroudH * 0.48, 0);
        shroudM.userData.allowFloat = true;
        ringOuterPivot.add(shroudM);
        shroudGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'], provides: 'vfx_status' });
    addAutoCollider(animGroup, { name: 'col_spore_cloud_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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