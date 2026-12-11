// Asset: flaming_meteorite_rock | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Sculpted cratered basalt meteorite warhead with molten magma fissures, helical flame stabilizer vanes, and orbiting ember debris.

export const meta = {
    id: 'flaming_meteorite_rock',
    name: 'Flaming Meteorite Rock',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'meteorite', 'flaming_rock', 'fireball', 'volcanic', 'magma', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        magmaType: { type: 'select', group: 'style', default: 'solar_magma', options: ['solar_magma', 'hellfire_crimson', 'astral_plasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.64, max: 1.10, step: 0.06 },
        flameTongues: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasOrbitingShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Meteorite', values: { magmaType: 'solar_magma', accentColor: '', tailLength: 0.88, flameTongues: 4, hasOrbitingShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cinder Rock', values: { magmaType: 'solar_magma', accentColor: '', tailLength: 0.64, flameTongues: 3, hasOrbitingShards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cataclysmic Hellfire Meteor', values: { magmaType: 'hellfire_crimson', accentColor: '', tailLength: 1.10, flameTongues: 6, hasOrbitingShards: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Astral Plasma Meteor', values: { magmaType: 'astral_plasma', accentColor: '#00E5FF', tailLength: 0.94, flameTongues: 5, hasOrbitingShards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Comet Shard', values: { magmaType: 'hellfire_crimson', accentColor: '#FF3B6B', tailLength: 0.76, flameTongues: 5, hasOrbitingShards: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['volcanic_magma_crater', 'arcane_fireball_orb', 'obsidian_runic_greatsword', 'infernal_ember_golem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const magmaType = pick(options.magmaType, ['solar_magma', 'hellfire_crimson', 'astral_plasma'], 'solar_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailLength = clamp(options.tailLength, 0.64, 1.10, 0.88);
    const flameTongues = clampInt(options.flameTongues, 3, 6, 4);
    const hasOrbitingShards = options.hasOrbitingShards !== undefined ? Boolean(options.hasOrbitingShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ magmaType, accentColor, tailLength, flameTongues, hasOrbitingShards, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        solar_magma: {
            rock: '#4A464C', rockDark: '#2E2B31', ore: '#8F8278', obsidian: '#25212B',
            magma: '#FF8C1A', flameOuter: '#D93B1C', halo: '#FFAE34',
            ramp: ['#FFF2B2', '#FF9E2C', '#E8421A', '#5C140A']
        },
        hellfire_crimson: {
            rock: '#3C353C', rockDark: '#241F26', ore: '#7E6C6A', obsidian: '#1E1822',
            magma: '#FF3B5C', flameOuter: '#A81734', halo: '#FF5E7E',
            ramp: ['#FFD6E0', '#FF3B6B', '#B81434', '#420816']
        },
        astral_plasma: {
            rock: '#3E4656', rockDark: '#262C38', ore: '#8FA4BC', obsidian: '#1A2333',
            magma: '#00E5FF', flameOuter: '#2F6FD6', halo: '#5CF2FF',
            ramp: ['#E0FFFF', '#00E5FF', '#2F6FD6', '#10214A']
        }
    };
    const pal = PALETTES[magmaType] || PALETTES.solar_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        totalLen: tailLength * S,
        halfL: tailLength * 0.5 * S,
        rHead: 0.145 * S,
        headZ: tailLength * 0.24 * S,
        collarLen: 0.115 * S,
        rCollar: 0.112 * S,
        rWake: 0.064 * S,
        vaneLen: tailLength * 0.44 * S,
        tailEndZ: -tailLength * 0.5 * S,
        rOrbit: 0.205 * S,
        flameTongues,
        hasOrbitingShards
    });

    const matBasalt = makeMat('mat_meteor_basalt', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoAxis: 'uniform', weathering: 'subtle'
    });
    const matBasaltDark = makeMat('mat_meteor_slag', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.90, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matOre = makeMat('mat_meteor_ore', 'metal_hardware', {
        color: pal.ore, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'uniform', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_meteor_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.24, aoAxis: 'uniform'
    });
    const matMagma = makeMat('mat_meteor_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.08, aoAxis: 'uniform',
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.60 : 0.72,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.72,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matFlameOuter = makeMat('mat_meteor_flame_outer', 'cloth_accent', {
        color: pal.flameOuter, roughness: 0.36, metalness: 0.04, aoAxis: 'uniform',
        emissive: pal.flameOuter, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: pal.flameOuter, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.flameOuter, nightEmissiveIntensity: 0.95
    });

    const flameTex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', colorRamp: pal.ramp, seed: 73 });
    const matFlameRibbon = makeMat('mat_meteor_flame_ribbon', 'emissive_core', {
        color: '#FFFFFF', map: flameTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.02, aoAxis: 'uniform',
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.65,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matFlameRibbon, {
        scrollUV: [0, -1.6], pulseHz: 2.2, pulseAmpRange: [0.85, 1.25]
    });

    const matPlumeHalo = makeMat('mat_meteor_plume_halo', 'glass_clear', {
        color: pal.halo, transparent: true, opacity: 0.32, depthWrite: false,
        roughness: 0.12, metalness: 0.0, aoAxis: 'uniform',
        emissive: pal.halo, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.halo, nightEmissiveIntensity: 1.15, transparentLayer: 'outer'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.magmaType] || PALETTES.solar_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_meteor_basalt) matByName.mat_meteor_basalt.color.set(p.rock);
        if (matByName.mat_meteor_slag) matByName.mat_meteor_slag.color.set(p.rockDark);
        if (matByName.mat_meteor_ore) matByName.mat_meteor_ore.color.set(p.ore);
        if (matByName.mat_meteor_obsidian) matByName.mat_meteor_obsidian.color.set(p.obsidian);
        if (matByName.mat_meteor_magma) {
            matByName.mat_meteor_magma.color.set(mHex);
            setDayEmissive(matByName.mat_meteor_magma, mHex, 0.72);
            setNightEmissive(matByName.mat_meteor_magma, mHex, 1.60);
        }
        if (matByName.mat_meteor_flame_outer) {
            matByName.mat_meteor_flame_outer.color.set(p.flameOuter);
            setDayEmissive(matByName.mat_meteor_flame_outer, p.flameOuter, 0.35);
            setNightEmissive(matByName.mat_meteor_flame_outer, p.flameOuter, 0.95);
        }
        if (matByName.mat_meteor_flame_ribbon) {
            setDayEmissive(matByName.mat_meteor_flame_ribbon, mHex, 0.65);
            setNightEmissive(matByName.mat_meteor_flame_ribbon, mHex, 1.45);
        }
        if (matByName.mat_meteor_plume_halo) {
            matByName.mat_meteor_plume_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_meteor_plume_halo, p.halo, 0.45);
            setNightEmissive(matByName.mat_meteor_plume_halo, p.halo, 1.15);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 1: Sculpted Cratered Meteorite Boulder Warhead (+Z)
    const boulderGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rHead, {
            wSeg: 14, hSeg: 10, amp: 0.17, freq: 2.7,
            scaleX: 1.05, scaleY: 0.95, scaleZ: 1.18, seed: 41
        })), 0.16
    );
    const boulder = markNamedPart(makeMesh('meteor_core_boulder', boulderGeo, matBasalt));
    boulder.position.set(0, 0, L.headZ);
    spinPivot.add(boulder);
    boulderGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rHead * 0.62, {
            wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.1,
            scaleX: 0.96, scaleY: 0.92, scaleZ: 1.15, seed: 89
        })), 0.18
    );
    const noseCap = markNamedPart(makeMesh('meteor_nose_cap', noseGeo, matOre));
    noseCap.position.set(0.008 * S, -0.006 * S, L.headZ + L.rHead * 0.64);
    spinPivot.add(noseCap);
    noseGeo.dispose();

    const craterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.036 * S, 0.018 * S],
        [0.044 * S, 0.016 * S], [0.034 * S, 0.004 * S], [0, 0.004 * S]
    ], 10), 0.12);
    const craterPlacements = [
        { pos: [0.088 * S, 0.068 * S, L.headZ + 0.052 * S], rot: [0.55, 0.65, -0.62], sc: 1.08 },
        { pos: [-0.094 * S, 0.042 * S, L.headZ + 0.038 * S], rot: [0.42, -0.78, 0.72], sc: 0.94 },
        { pos: [0.024 * S, 0.112 * S, L.headZ - 0.028 * S], rot: [-0.25, 0.12, -0.18], sc: 1.02 },
        { pos: [-0.048 * S, -0.098 * S, L.headZ + 0.014 * S], rot: [2.62, -0.25, 0.44], sc: 0.90 }
    ];
    for (let i = 0; i < craterPlacements.length; i++) {
        const cp = craterPlacements[i];
        const crater = makeMesh(`meteor_crater_rim_${i + 1}`, craterGeo, matBasaltDark);
        crater.position.set(cp.pos[0], cp.pos[1], cp.pos[2]);
        crater.rotation.set(cp.rot[0], cp.rot[1], cp.rot[2]);
        crater.scale.setScalar(cp.sc);
        spinPivot.add(crater);
    }
    craterGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const baseAng = (i / 4) * Math.PI * 2 + 0.35;
        const veinPts = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const phi = -0.35 + t * 1.45;
            const ang = baseAng + Math.sin(t * Math.PI * 2 + i) * 0.28;
            const rRad = L.rHead * (0.86 + Math.sin(t * Math.PI) * 0.16);
            veinPts.push([
                Math.cos(ang) * Math.cos(phi) * rRad,
                Math.sin(ang) * Math.cos(phi) * rRad * 0.94,
                L.headZ + Math.sin(phi) * L.rHead * 1.05
            ]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.008 * S, 0.014 * S, 0.011 * S, 0.006 * S], 14, 6, { profile: 'strap' });
        spinPivot.add(makeMesh(`meteor_magma_vein_${i + 1}`, veinGeo, matMagma, false));
        veinGeo.dispose();
    }

    const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.095 * S, 0.036 * S, 0.044 * S, 0.022 * S, 0.46), 0.16);
    const spikeSpecs = [
        { ang: 0.42, zOff: -0.02 * S, tilt: 0.62, sc: 1.08 },
        { ang: 2.15, zOff: 0.01 * S, tilt: 0.56, sc: 0.96 },
        { ang: 3.72, zOff: -0.03 * S, tilt: 0.68, sc: 1.02 },
        { ang: 5.25, zOff: 0.00 * S, tilt: 0.58, sc: 0.88 }
    ];
    for (let i = 0; i < spikeSpecs.length; i++) {
        const sp = spikeSpecs[i];
        const spike = makeMesh(`meteor_ore_spike_${i + 1}`, spikeGeo, matOre);
        spike.position.set(
            Math.cos(sp.ang) * L.rHead * 0.82,
            Math.sin(sp.ang) * L.rHead * 0.78,
            L.headZ + sp.zOff
        );
        spike.rotation.order = 'ZYX';
        spike.rotation.set(-sp.tilt, 0, sp.ang - Math.PI * 0.5);
        spike.scale.setScalar(sp.sc);
        spinPivot.add(spike);
    }
    spikeGeo.dispose();

    const obsGeo = makeFaceted(makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.4, seed: 112 }));
    const obsCoords = [
        [0.095 * S, -0.068 * S, L.headZ + 0.025 * S],
        [-0.082 * S, 0.088 * S, L.headZ - 0.035 * S],
        [0.036 * S, 0.056 * S, L.headZ + 0.105 * S]
    ];
    for (let i = 0; i < obsCoords.length; i++) {
        const nod = makeMesh(`meteor_obsidian_nodule_${i + 1}`, obsGeo, matObsidian);
        nod.position.set(obsCoords[i][0], obsCoords[i][1], obsCoords[i][2]);
        nod.rotation.set((rand() - 0.5) * 0.6, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.6);
        spinPivot.add(nod);
    }
    obsGeo.dispose();

    // Stage 2: Scorched Ablation Collar & Thermal Vents
    const collarZ = L.headZ - L.rHead * 0.82;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarLen * 0.5], [L.rCollar * 0.72, -L.collarLen * 0.5],
        [L.rCollar * 1.06, -L.collarLen * 0.12], [L.rCollar * 1.14, L.collarLen * 0.25],
        [L.rCollar * 0.92, L.collarLen * 0.5], [0, L.collarLen * 0.5]
    ], 12), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const slagCollar = markNamedPart(makeMesh('meteor_slag_collar', collarGeo, matBasaltDark));
    slagCollar.position.set(0, 0, collarZ);
    spinPivot.add(slagCollar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.036 * S, 0.064 * S, 0.026 * S, 0.006 * S, 0.012 * S, 0.003 * S);
    const ventCoreGeo = makeLatheProfile([
        [0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
    ], 8);
    ventCoreGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`meteor_heat_vent_${i + 1}`, ventGeo, matOre);
        vent.position.set(Math.cos(a) * L.rCollar * 0.96, Math.sin(a) * L.rCollar * 0.96, collarZ);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);

        const vCore = makeMesh(`meteor_vent_glow_${i + 1}`, ventCoreGeo, matMagma, false);
        vCore.position.set(Math.cos(a) * (L.rCollar * 0.96 + 0.003 * S), Math.sin(a) * (L.rCollar * 0.96 + 0.003 * S), collarZ);
        spinPivot.add(vCore);
    }
    ventGeo.dispose();
    ventCoreGeo.dispose();

    const matScorchDecal = makeCanvasDecal('mat_meteor_scorch_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.82);
        ctx2d.lineTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.86, h * 0.82);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF2B2';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.72);
        ctx2d.lineTo(w * 0.50, h * 0.34);
        ctx2d.lineTo(w * 0.72, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.15, emissive: magmaHex, emissiveIntensity: 0.55 });
    mountSurfaceDecal('meteor_scorch_chevron', slagCollar, matScorchDecal, [0.056 * S, 0.056 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 3: Tapered Molten Wake & Helical Flame Stabilizer Tongues
    const wakeStartZ = L.tailEndZ + 0.05 * S;
    const wakeEndZ = collarZ + 0.02 * S;
    const wakeGeo = makeLatheProfile([
        [0, wakeStartZ], [L.rWake * 0.38, wakeStartZ],
        [L.rWake * 0.78, wakeStartZ + (wakeEndZ - wakeStartZ) * 0.38],
        [L.rWake * 1.15, wakeEndZ - 0.03 * S], [L.rWake * 1.24, wakeEndZ], [0, wakeEndZ]
    ], 12);
    wakeGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('meteor_wake_spine', wakeGeo, matBasaltDark)));
    wakeGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.vaneLen * 0.92, 0.012 * S], [L.vaneLen, 0.095 * S],
        [L.vaneLen * 0.68, 0.128 * S], [L.vaneLen * 0.52, 0.082 * S],
        [L.vaneLen * 0.34, 0.112 * S], [L.vaneLen * 0.14, 0.064 * S], [0.015 * S, 0.024 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S }), 0.14);
    for (let i = 0; i < L.flameTongues; i++) {
        const ang = (i / L.flameTongues) * Math.PI * 2;
        const vaneMat = i % 2 === 0 ? matFlameOuter : matMagma;
        const vane = markNamedPart(makeMesh(`meteor_flame_tongue_${i + 1}`, vaneGeo, vaneMat, false));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.085, 0, ang);
        vane.position.set(Math.cos(ang) * L.rWake * 0.68, Math.sin(ang) * L.rWake * 0.68, wakeStartZ + 0.02 * S);
        spinPivot.add(vane);
    }
    vaneGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const a0 = (i / 3) * Math.PI * 2;
        const ribPts = [];
        for (let k = 0; k <= 14; k++) {
            const t = k / 14;
            const z = wakeEndZ - t * (wakeEndZ - L.tailEndZ);
            const r = L.rCollar * (1.02 - t * 0.62);
            const a = a0 + t * Math.PI * 2.2;
            ribPts.push([Math.cos(a) * r, Math.sin(a) * r, z]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.028 * S, 0.016 * S, 0.005 * S], 18, 6, {
            profile: 'ribbon', aspect: 0.42, vfxFadeEnds: true
        });
        spinPivot.add(makeMesh(`meteor_ember_ribbon_${i + 1}`, ribGeo, matFlameRibbon, false));
        ribGeo.dispose();
    }

    // Stage 4: Recessed Aft Exhaust Nozzle & Single Volumetric Plume Pair
    const rearNozzleGeo = makeRecessedPanel(L.rWake * 1.45, L.rWake * 1.45, 0.048 * S, 0.010 * S, 0.024 * S, 0.004 * S);
    const rearNozzle = markNamedPart(makeMesh('meteor_rear_nozzle', rearNozzleGeo, matBasaltDark));
    rearNozzle.rotation.y = Math.PI;
    rearNozzle.position.set(0, 0, wakeStartZ - 0.012 * S);
    spinPivot.add(rearNozzle);
    rearNozzleGeo.dispose();

    const plumeLen = 0.22 * S;
    const plumeGeo = makeLatheProfile([
        [0, 0], [L.rWake * 0.14, 0], [L.rWake * 0.68, plumeLen * 0.52],
        [L.rWake * 0.84, plumeLen], [0, plumeLen]
    ], 12);
    plumeGeo.rotateX(Math.PI * 0.5);
    const plumePair = makeVolumetricShellPair('meteor_exhaust_plume', plumeGeo, matMagma, matPlumeHalo, {
        coreScale: 0.62, gltfSafeOpaqueCore: true
    });
    plumePair.group.position.set(0, 0, wakeStartZ - plumeLen * 0.68);
    spinPivot.add(plumePair.group);
    plumeGeo.dispose();

    // Optional Orbiting Ember & Debris Corona (core_pivot)
    if (L.hasOrbitingShards) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, collarZ + 0.02 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringGeo = new THREE.TorusGeometry(L.rOrbit * 0.88, 0.009 * S, 8, 22);
        const coronaRing = makeMesh('meteor_corona_ring', ringGeo, matMagma, false);
        coronaRing.userData.allowFloat = true;
        corePivot.add(coronaRing);
        ringGeo.dispose();

        const shardRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.024 * S, 0)), 0.14);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 0.25;
            const zOff = (i % 2 === 0 ? 0.055 : -0.065) * S;
            const chunk = makeMesh(`meteor_orbit_rock_${i + 1}`, shardRockGeo, matBasalt);
            chunk.position.set(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, zOff);
            chunk.rotation.set(a * 0.7, a * 1.1, a * 0.4);
            chunk.userData.allowFloat = true;
            corePivot.add(chunk);

            const aEmber = a + Math.PI * 0.25;
            const ember = makeMesh(`meteor_orbit_ember_${i + 1}`, emberGeo, matMagma, false);
            ember.position.set(Math.cos(aEmber) * (L.rOrbit * 0.82), Math.sin(aEmber) * (L.rOrbit * 0.82), -zOff * 0.85);
            ember.userData.allowFloat = true;
            corePivot.add(ember);
        }
        shardRockGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.headZ + L.rHead * 1.18], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailEndZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_meteorite_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}