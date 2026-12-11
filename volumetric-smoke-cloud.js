// Asset: volumetric_smoke_cloud | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Sculpted volumetric smoke cloud with counter-rotating billows, MASK updraft wisps, and single-shell core halo.
export const meta = {
    id: 'volumetric_smoke_cloud',
    name: 'Volumetric Smoke Cloud',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'smoke_plume', 'rotary_billow', 'night_ember'],
    sceneTags: ['vfx', 'smoke', 'cloud', 'volumetric', 'plume', 'ash', 'weather'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_ash', options: ['storm_ash', 'volcanic_ember', 'toxic_mire', 'arcane_mist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.40, step: 0.05 },
        puffTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        emberCount: { type: 'number', group: 'structure', default: 6, min: 0, max: 10, step: 2 },
        hasUpdraftVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Storm Ash Billow',
            values: { colorway: 'storm_ash', accentColor: '', radius: 1.05, puffTiers: 3, emberCount: 6, hasUpdraftVortex: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Arcane Puff',
            values: { colorway: 'arcane_mist', accentColor: '', radius: 0.75, puffTiers: 2, emberCount: 4, hasUpdraftVortex: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Volcanic Plume',
            values: { colorway: 'volcanic_ember', accentColor: '', radius: 1.40, puffTiers: 4, emberCount: 10, hasUpdraftVortex: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Ember Glow',
            values: { colorway: 'volcanic_ember', accentColor: '#FF6B00', radius: 1.15, puffTiers: 3, emberCount: 8, hasUpdraftVortex: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Toxic Mire Cloud',
            values: { colorway: 'toxic_mire', accentColor: '#7CFF4F', radius: 1.25, puffTiers: 4, emberCount: 0, hasUpdraftVortex: false, nightMode: false }
        }
    },
    relatedAssets: ['ember_burst_explosion', 'arcane_vortex_portal', 'thunderhead_storm_cloud', 'toxic_spore_plume'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeSmoothBlob, makeVfxAlphaGradient, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeFaceted, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_ash', 'volcanic_ember', 'toxic_mire', 'arcane_mist'], 'storm_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.40, 1.05);
    const puffTiers = clampInt(options.puffTiers, 2, 4, 3);
    const emberCount = clampInt(options.emberCount, 0, 10, 6);
    const hasUpdraftVortex = options.hasUpdraftVortex !== undefined ? Boolean(options.hasUpdraftVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, puffTiers, emberCount, hasUpdraftVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_ash: {
            crown: '#D9E1EA', mid: '#9AA4B2', under: '#49525E', ash: '#2E343E',
            glow: '#8FD3F4', ramp: ['#F4F8FC', '#B8C8D8', '#607082', '#232A34'], aoMode: 'cool'
        },
        volcanic_ember: {
            crown: '#7E7A7C', mid: '#534F54', under: '#2B262B', ash: '#1E1A1F',
            glow: '#FF6B00', ramp: ['#FFF4C2', '#FF9E2C', '#D4380D', '#2D0D0A'], aoMode: 'warm'
        },
        toxic_mire: {
            crown: '#B7D99C', mid: '#6E9460', under: '#324833', ash: '#223024',
            glow: '#7CFF4F', ramp: ['#ECFFD6', '#9BF054', '#3E8E3A', '#132B18'], aoMode: 'cool'
        },
        arcane_mist: {
            crown: '#D6D2F2', mid: '#8B82B8', under: '#403866', ash: '#262040',
            glow: '#00E5FF', ramp: ['#FFFFFF', '#A8E6FF', '#5A67E8', '#1C144A'], aoMode: 'cool'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_ash;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rOuterRing: radius * 0.72,
        rMidRing: radius * 0.50,
        rCrownRing: radius * 0.30,
        rCore: radius * 0.24,
        baseY: -radius * 0.24,
        midY: radius * 0.06,
        crownY: radius * 0.36,
        turretY: radius * 0.62,
        vortexH: radius * 1.18,
        puffTiers,
        emberCount
    });

    const texWisp = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp, seed: 19 });
    const texRibbon = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp, seed: 37 });

    const matCrown = makeMat('mat_smoke_crown', 'primary_surface', {
        color: pal.crown, roughness: 0.84, metalness: 0.0,
        aoAxis: 'y', aoMode: pal.aoMode, aoBottom: 0.62, aoTop: 1.06
    });
    const matMid = makeMat('mat_smoke_mid', 'secondary_trim', {
        color: pal.mid, roughness: 0.88, metalness: 0.02,
        aoAxis: 'y', aoMode: pal.aoMode, aoBottom: 0.56, aoTop: 1.02
    });
    const matUnder = makeMat('mat_smoke_under', 'stone_mineral', {
        color: pal.under, roughness: 0.92, metalness: 0.03,
        aoAxis: 'y', aoMode: pal.aoMode, aoBottom: 0.50, aoTop: 0.94
    });
    const matAsh = makeMat('mat_smoke_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.58, metalness: 0.14
    });
    const matWispMask = makeMat('mat_smoke_wisp_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWisp, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.34, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_smoke_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.30, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_smoke_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_smoke_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerMaterialEffect(matWispMask, {
        scrollUV: [0.16, -0.78],
        pulseHz: roleProfile.materialEffects.pulseHz || 0.95,
        pulseAmpRange: [0.78, 1.24]
    });
    registerMaterialEffect(matRibbonMask, {
        scrollUV: [0.34, -0.28],
        pulseHz: 1.2,
        pulseAmpRange: [0.75, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_ash;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smoke_crown) matByName.mat_smoke_crown.color.set(p.crown);
        if (matByName.mat_smoke_mid) matByName.mat_smoke_mid.color.set(p.mid);
        if (matByName.mat_smoke_under) matByName.mat_smoke_under.color.set(p.under);
        if (matByName.mat_smoke_ash) matByName.mat_smoke_ash.color.set(p.ash);
        if (matByName.mat_smoke_halo_blend) matByName.mat_smoke_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_smoke_wisp_mask', 0.35, 1.35],
            ['mat_smoke_ribbon_mask', 0.40, 1.45],
            ['mat_smoke_core_solid', 0.72, 1.80],
            ['mat_smoke_halo_blend', 0.45, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.55 }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.midY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -11, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.72 }
    }));

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    const wSeg = lodSeg(14, 10);
    const hSeg = lodSeg(10, 8);

    const addBillowPuff = (parent, name, rPuff, pos, scaleXYZ, mat, seedVal) => {
        const geo = makeSmoothBlob(rPuff, {
            wSeg, hSeg, amp: 0.14, freq: 2.2,
            scaleX: scaleXYZ[0], scaleY: scaleXYZ[1], scaleZ: scaleXYZ[2], seed: seedVal
        });
        const mesh = makeMesh(name, geo, mat);
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        mesh.userData.allowFloat = true;
        parent.add(mesh);
        geo.dispose();
        return mesh;
    };

    const baseUnderCenter = markNamedPart(addBillowPuff(
        ringOuterPivot, 'smoke_anvil_belly', L.rBase * 0.42,
        [0, -L.rBase * 0.06, 0], [1.28, 0.68, 1.18], matUnder, 11
    ));
    baseUnderCenter.userData.allowFloat = true;

    const baseLobes = [
        { ang: 0.15, dist: 0.72, r: 0.34, y: -0.02, sx: 1.18, sy: 0.78, sz: 1.12 },
        { ang: 1.42, dist: 0.76, r: 0.38, y: 0.02, sx: 1.24, sy: 0.82, sz: 1.08 },
        { ang: 2.74, dist: 0.68, r: 0.33, y: -0.04, sx: 1.12, sy: 0.76, sz: 1.20 },
        { ang: 4.18, dist: 0.74, r: 0.36, y: 0.01, sx: 1.20, sy: 0.80, sz: 1.14 },
        { ang: 5.32, dist: 0.64, r: 0.31, y: -0.03, sx: 1.10, sy: 0.74, sz: 1.16 }
    ];
    for (let i = 0; i < baseLobes.length; i++) {
        const b = baseLobes[i];
        const matUse = i % 2 === 0 ? matUnder : matMid;
        addBillowPuff(
            ringOuterPivot, `smoke_base_lobe_${i + 1}`, L.rBase * b.r,
            [Math.cos(b.ang) * L.rOuterRing * b.dist, b.y * L.rBase, Math.sin(b.ang) * L.rOuterRing * b.dist],
            [b.sx, b.sy, b.sz], matUse, 21 + i * 7
        );
    }

    if (L.puffTiers >= 2) {
        const midCount = 6;
        for (let i = 0; i < midCount; i++) {
            const ang = (i / midCount) * Math.PI * 2 + 0.42;
            const asym = i === 1 ? 1.16 : (i === 4 ? 0.90 : 1.0);
            const rPuff = L.rBase * (0.31 + (i % 3) * 0.035) * asym;
            const ringD = L.rMidRing * (0.94 + (i % 2) * 0.14);
            const matUse = i % 3 === 0 ? matCrown : matMid;
            addBillowPuff(
                ringInnerPivot, `smoke_mid_billow_${i + 1}`, rPuff,
                [Math.cos(ang) * ringD, (i % 2 === 0 ? 0.08 : -0.03) * L.rBase, Math.sin(ang) * ringD],
                [1.12, 0.94, 1.08], matUse, 61 + i * 11
            );
        }
    }

    if (L.puffTiers >= 3) {
        const crownSpecs = [
            { x: 0.06, y: 0.04, z: 0.04, r: 0.36, sx: 1.16, sy: 1.04, sz: 1.12 },
            { x: -0.26, y: -0.02, z: 0.22, r: 0.29, sx: 1.08, sy: 0.96, sz: 1.04 },
            { x: 0.28, y: 0.01, z: -0.18, r: 0.31, sx: 1.10, sy: 0.98, sz: 1.08 },
            { x: -0.16, y: -0.05, z: -0.26, r: 0.27, sx: 1.06, sy: 0.92, sz: 1.10 },
            { x: 0.14, y: 0.14, z: 0.16, r: 0.26, sx: 1.04, sy: 1.08, sz: 1.02 }
        ];
        for (let i = 0; i < crownSpecs.length; i++) {
            const c = crownSpecs[i];
            addBillowPuff(
                ringInnerPivot, `smoke_crown_billow_${i + 1}`, L.rBase * c.r,
                [c.x * L.rBase, (L.crownY - L.midY) + c.y * L.rBase, c.z * L.rBase],
                [c.sx, c.sy, c.sz], matCrown, 131 + i * 13
            );
        }
    }

    if (L.puffTiers >= 4) {
        const turretSpecs = [
            { x: 0.10, y: 0.00, z: 0.05, r: 0.28, sx: 1.08, sy: 1.14, sz: 1.04 },
            { x: -0.12, y: 0.08, z: -0.06, r: 0.22, sx: 1.02, sy: 1.08, sz: 1.06 },
            { x: 0.22, y: -0.06, z: 0.18, r: 0.18, sx: 1.10, sy: 0.94, sz: 1.02 },
            { x: -0.24, y: -0.10, z: 0.14, r: 0.16, sx: 1.04, sy: 0.92, sz: 1.08 }
        ];
        for (let i = 0; i < turretSpecs.length; i++) {
            const t = turretSpecs[i];
            addBillowPuff(
                floatPivot, `smoke_turret_puff_${i + 1}`, L.rBase * t.r,
                [t.x * L.rBase, L.turretY + t.y * L.rBase, t.z * L.rBase],
                [t.sx, t.sy, t.sz], matCrown, 191 + i * 17
            );
        }
    }

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('smoke_thermal_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.70 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(coreShell.group);
    coreGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rOuterRing * 0.94, L.rOuterRing * 1.24, L.rBase * 0.24, {
            radialSeg: lodSeg(14, 10), ringSeg: 4, waveCount: 3, waveAmp: 0.08 * L.rBase,
            arcDeg: 102, startDeg: a * 120 + 15, vfxFadeEnds: true
        });
        const arcMesh = makeMesh(`smoke_wisp_arc_${a + 1}`, arcGeo, matRibbonMask, false);
        arcMesh.position.set(0, 0.04 * L.rBase, 0);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (hasUpdraftVortex) {
        const vortexGeo = makeErodedVortexGeo(L.rBase * 0.24, L.rBase * 0.70, L.vortexH, {
            radialSeg: lodSeg(18, 12), heightSeg: 8, twistTurns: 1.15, waistPinch: 0.70, vfxFadeEnds: true
        });
        const vortexMesh = markNamedPart(makeMesh('smoke_updraft_vortex', vortexGeo, matWispMask, false));
        vortexMesh.position.set(0, -L.vortexH * 0.44, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();
    }

    if (L.emberCount > 0) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * L.rBase, 0)));
        for (let e = 0; e < L.emberCount; e++) {
            const ang = (e / L.emberCount) * Math.PI * 2 + 0.28;
            const orbitR = L.rBase * (0.78 + (e % 3) * 0.14);
            const orbitY = (-0.28 + (e / Math.max(1, L.emberCount - 1)) * 0.84) * L.rBase;
            const matShard = e % 3 === 0 ? matCoreSolid : matAsh;
            const shard = makeMesh(`smoke_ash_shard_${e + 1}`, shardGeo, matShard, e % 3 !== 0);
            shard.position.set(Math.cos(ang) * orbitR, orbitY, Math.sin(ang) * orbitR);
            shard.rotation.set(0.4 + e * 0.5, ang, 0.3 + e * 0.3);
            const sc = 0.78 + (e % 3) * 0.24;
            shard.scale.set(sc, sc * 1.25, sc * 0.85);
            shard.userData.allowFloat = true;
            floatPivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact'],
        provides: 'vfx_trail'
    });
    addAutoCollider(animGroup, { name: 'col_smoke_cloud_bounds', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}