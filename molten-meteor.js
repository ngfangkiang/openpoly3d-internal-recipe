// Asset: molten_meteor | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Volcanic Meteor Projectile: Faceted Basalt Head -> Slag Collar & Orbiting Shards -> Swept Plasma Wake -> Canted Flame Vanes & Exhaust Plume

export const meta = {
    id: 'molten_meteor',
    name: 'Molten Meteor',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'meteor', 'fireball', 'volcanic', 'comet', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_magma', options: ['solar_magma', 'void_comet', 'fel_meteor', 'frost_bolide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.05 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasOrbitShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Magma Meteor', values: { colorway: 'solar_magma', accentColor: '', tailLength: 0.90, finCount: 4, hasOrbitShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cinder Bolt', values: { colorway: 'solar_magma', accentColor: '', tailLength: 0.70, finCount: 3, hasOrbitShards: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Cataclysmic Bolide', values: { colorway: 'solar_magma', accentColor: '', tailLength: 1.10, finCount: 5, hasOrbitShards: true, nightMode: false, scale: 1.16 } },
        night_or_state: { label: 'Void Comet (Night)', values: { colorway: 'void_comet', accentColor: '#FF3B6B', tailLength: 0.95, finCount: 4, hasOrbitShards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Bolide', values: { colorway: 'frost_bolide', accentColor: '#00E5FF', tailLength: 0.80, finCount: 5, hasOrbitShards: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['molten_lava_golem', 'meteor_impact_crater', 'arcane_fireball_bolt', 'solar_flare_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeSmoothBlob, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_magma', 'void_comet', 'fel_meteor', 'frost_bolide'], 'solar_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailLength = clamp(options.tailLength, 0.70, 1.10, 0.90);
    const finCount = clampInt(options.finCount, 3, 5, 4);
    const hasOrbitShards = options.hasOrbitShards !== undefined ? Boolean(options.hasOrbitShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, tailLength, finCount, hasOrbitShards, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        solar_magma: { rock: '#3B363A', crust: '#57484A', ore: '#8F7B6C', crystal: '#FF7B29', glow: '#FF9E2C', halo: '#FF4D1A' },
        void_comet: { rock: '#2B2838', crust: '#463B59', ore: '#7E7698', crystal: '#C94BFF', glow: '#FF3B6B', halo: '#9D2BFF' },
        fel_meteor: { rock: '#2E3832', crust: '#435449', ore: '#74887A', crystal: '#64FF47', glow: '#4ADE80', halo: '#16A34A' },
        frost_bolide: { rock: '#3B4859', crust: '#5C738C', ore: '#9DB4C9', crystal: '#8FD3F4', glow: '#00E5FF', halo: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = tailLength * S;
    const halfL = len * 0.5;
    const rHead = 0.142 * S;
    const headZ = halfL - rHead * 1.12;
    const collarZ = headZ - rHead * 0.86;
    const tailTipZ = -halfL;

    const L = strictLayout({
        S, len, halfL, rHead, headZ, collarZ, tailTipZ,
        noseTipZ: headZ + rHead * 1.32,
        rCollar: rHead * 0.72,
        rWakeMid: rHead * 0.42,
        rTailNozzle: rHead * 0.25,
        vaneLen: Math.max(0.18 * S, len * 0.28),
        finCount,
        hasOrbitShards: hasOrbitShards ? 1 : 0
    });

    const matRock = makeMat('mat_meteor_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microKind: 'stone', aoAxis: 'uniform'
    });
    const matCrust = makeMat('mat_meteor_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.74, metalness: 0.10, microKind: 'stone', aoAxis: 'uniform'
    });
    const matOre = makeMat('mat_meteor_ore', 'metal_hardware', {
        color: pal.ore, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCrystal = makeMat('mat_meteor_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, aoAxis: 'uniform'
    });
    const matMagma = makeMat('mat_meteor_magma', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'uniform',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matPlumeCore = makeMat('mat_meteor_plume_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matPlumeHalo = makeMat('mat_meteor_plume_halo', 'emissive_core', {
        color: pal.halo, roughness: 0.22, metalness: 0.0, aoAxis: 'uniform',
        transparent: true, opacity: 0.34, depthWrite: false,
        emissive: pal.halo, emissiveIntensity: nightMode ? 1.20 : 0.45,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.halo, nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_meteor_rock) matByName.mat_meteor_rock.color.set(p.rock);
        if (matByName.mat_meteor_crust) matByName.mat_meteor_crust.color.set(p.crust);
        if (matByName.mat_meteor_ore) matByName.mat_meteor_ore.color.set(p.ore);
        if (matByName.mat_meteor_crystal) matByName.mat_meteor_crystal.color.set(p.crystal);
        if (matByName.mat_meteor_magma) {
            matByName.mat_meteor_magma.color.set(g);
            setDayEmissive(matByName.mat_meteor_magma, g, 0.78);
            setNightEmissive(matByName.mat_meteor_magma, g, 1.85);
        }
        if (matByName.mat_meteor_plume_core) {
            matByName.mat_meteor_plume_core.color.set(g);
            setDayEmissive(matByName.mat_meteor_plume_core, g, 0.65);
            setNightEmissive(matByName.mat_meteor_plume_core, g, 1.65);
        }
        if (matByName.mat_meteor_plume_halo) {
            matByName.mat_meteor_plume_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_meteor_plume_halo, p.halo, 0.45);
            setNightEmissive(matByName.mat_meteor_plume_halo, p.halo, 1.20);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 1: Sculpted Meteor Head, Glowing Magma Core & Chunky Basalt Crust Plates
    const magmaCoreGeo = makeFaceted(makeSmoothBlob(L.rHead * 0.86, {
        wSeg: 12, hSeg: 10, amp: 0.10, freq: 2.2, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.12, seed: 11
    }));
    const magmaCore = markNamedPart(makeMesh('meteor_magma_core', magmaCoreGeo, matMagma));
    magmaCore.position.set(0, 0, L.headZ);
    spinPivot.add(magmaCore);
    magmaCoreGeo.dispose();

    const rockShellGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rHead * 0.96, {
        wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.8, scaleX: 1.04, scaleY: 0.98, scaleZ: 1.08, seed: 29
    })), 0.14);
    const rockShell = markNamedPart(makeMesh('meteor_rock_shell', rockShellGeo, matRock));
    rockShell.position.set(0, 0, L.headZ - 0.012 * S);
    spinPivot.add(rockShell);
    rockShellGeo.dispose();

    const plateSpecs = [
        { ang: 0.15, zOff: 0.030, rx: 0.35, ry: 0.22, s: 0.62, seed: 41 },
        { ang: 1.22, zOff: 0.010, rx: -0.28, ry: 0.40, s: 0.58, seed: 53 },
        { ang: 2.30, zOff: -0.018, rx: 0.42, ry: -0.35, s: 0.60, seed: 67 },
        { ang: 3.38, zOff: 0.022, rx: -0.30, ry: -0.24, s: 0.56, seed: 79 },
        { ang: 4.45, zOff: -0.012, rx: 0.24, ry: 0.32, s: 0.61, seed: 91 },
        { ang: 5.42, zOff: 0.016, rx: -0.36, ry: 0.18, s: 0.55, seed: 107 }
    ];
    for (let i = 0; i < plateSpecs.length; i++) {
        const ps = plateSpecs[i];
        const plateGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rHead * ps.s, {
            wSeg: 8, hSeg: 7, amp: 0.22, freq: 3.1, scaleX: 1.12, scaleY: 0.84, scaleZ: 1.05, seed: ps.seed
        })), 0.15);
        const plate = makeMesh(`meteor_crust_plate_${i + 1}`, plateGeo, i % 2 === 0 ? matCrust : matRock);
        const rPlace = L.rHead * 0.56;
        plate.position.set(Math.cos(ps.ang) * rPlace, Math.sin(ps.ang) * rPlace, L.headZ + ps.zOff * S);
        plate.rotation.set(ps.rx + (rand() - 0.5) * 0.12, ps.ry + (rand() - 0.5) * 0.12, ps.ang);
        spinPivot.add(plate);
        plateGeo.dispose();
    }

    const prowGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rHead * 0.64, 0.014 * S], [L.rHead * 0.50, 0.072 * S],
        [L.rHead * 0.24, 0.125 * S], [0, 0.155 * S]
    ], 7)), 0.18);
    prowGeo.rotateX(Math.PI * 0.5);
    const noseProw = markNamedPart(makeMesh('meteor_nose_prow', prowGeo, matCrust));
    noseProw.position.set(0, 0, L.headZ + L.rHead * 0.28);
    spinPivot.add(noseProw);
    prowGeo.dispose();

    const craterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rHead * 0.12, 0], [L.rHead * 0.28, 0.008 * S], [L.rHead * 0.30, 0.024 * S],
        [L.rHead * 0.19, 0.026 * S], [L.rHead * 0.12, 0.010 * S]
    ], 9)), 0.12);
    const craterCoords = [
        [0.48, 0.62, 0.04],
        [-0.56, -0.44, -0.02],
        [0.12, -0.74, 0.02]
    ];
    for (let i = 0; i < craterCoords.length; i++) {
        const [cx, cy, cz] = craterCoords[i];
        const rim = makeMesh(`meteor_crater_rim_${i + 1}`, craterGeo, matOre);
        rim.position.set(cx * L.rHead, cy * L.rHead, L.headZ + cz * S);
        rim.rotation.set(Math.atan2(cz, cy), 0, -Math.atan2(cx, cy));
        spinPivot.add(rim);
    }
    craterGeo.dispose();

    const shardOreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.022 * S, 0.018 * S], [0.015 * S, 0.062 * S], [0, 0.088 * S]
    ], 5)), 0.18);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.42;
        const crystal = makeMesh(`meteor_ore_crystal_${i + 1}`, shardOreGeo, i % 2 === 0 ? matCrystal : matOre);
        crystal.position.set(Math.cos(a) * L.rHead * 0.76, Math.sin(a) * L.rHead * 0.76, L.headZ + (i % 2 === 0 ? 0.02 : -0.03) * S);
        crystal.rotation.set(-0.35, 0, a - Math.PI * 0.5);
        spinPivot.add(crystal);
    }
    shardOreGeo.dispose();

    // Stage 2: Thermal Ablation Slag Collar & Recessed Lava Vents
    const collarLen = 0.135 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rWakeMid * 1.12, 0], [L.rCollar * 0.96, collarLen * 0.35],
        [L.rCollar * 1.08, collarLen * 0.72], [L.rHead * 0.78, collarLen], [0, collarLen]
    ], 10), 0.12);
    collarGeo.rotateX(Math.PI * 0.5);
    const slagCollar = markNamedPart(makeMesh('meteor_slag_collar', collarGeo, matOre));
    slagCollar.position.set(0, 0, L.collarZ - collarLen * 0.52);
    spinPivot.add(slagCollar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.034 * S, 0.072 * S, 0.022 * S, 0.006 * S, 0.011 * S, 0.003 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`meteor_collar_vent_${i + 1}`, ventGeo, matCrust);
        vent.position.set(Math.cos(a) * L.rCollar * 0.90, Math.sin(a) * L.rCollar * 0.90, L.collarZ - 0.01 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const matScorch = makeCanvasDecal('mat_meteor_scorch', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.15, h * 0.25);
        ctx2d.lineTo(w * 0.45, h * 0.52);
        ctx2d.lineTo(w * 0.85, h * 0.30);
        ctx2d.moveTo(w * 0.45, h * 0.52);
        ctx2d.lineTo(w * 0.62, h * 0.82);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 2.5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.26);
        ctx2d.lineTo(w * 0.45, h * 0.52);
        ctx2d.lineTo(w * 0.82, h * 0.32);
        ctx2d.stroke();
    }, { width: 128, height: 128, roughness: 0.22, metalness: 0.10, emissive: '#FF9E2C', emissiveIntensity: 0.85, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.65, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45 });
    mountSurfaceDecal('meteor_scorch_decal', slagCollar, matScorch, [0.055 * S, 0.055 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 3: Swept Volcanic Wake, Slag Ribs & Spiral Flame Ribbons
    const wakeStartZ = L.tailTipZ + 0.045 * S;
    const wakeEndZ = L.collarZ + 0.015 * S;
    const wakeLen = Math.max(0.16 * S, wakeEndZ - wakeStartZ);
    const wakeGeo = makeLatheProfile([
        [0, wakeStartZ],
        [L.rTailNozzle * 0.92, wakeStartZ],
        [L.rWakeMid * 0.88, wakeStartZ + wakeLen * 0.38],
        [L.rWakeMid * 1.18, wakeStartZ + wakeLen * 0.72],
        [L.rCollar * 0.86, wakeEndZ],
        [0, wakeEndZ]
    ], 12);
    wakeGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('meteor_wake_body', wakeGeo, matRock)));
    wakeGeo.dispose();

    const ribGeo = makeRoundedBox(0.014 * S, 0.016 * S, wakeLen * 0.76, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const rib = makeMesh(`meteor_slag_rib_${i + 1}`, ribGeo, matOre);
        const rRib = L.rWakeMid * 0.86;
        rib.position.set(Math.cos(a) * rRib, Math.sin(a) * rRib, wakeStartZ + wakeLen * 0.50);
        rib.rotation.set(0, 0, a);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    for (let rIdx = 0; rIdx < 2; rIdx++) {
        const ribbonPts = [];
        const ribbonRadii = [];
        const phase = rIdx * Math.PI;
        for (let k = 0; k <= 20; k++) {
            const t = k / 20;
            const z = wakeEndZ - t * (wakeLen * 0.95);
            const r = (L.rCollar * 0.96) * (1 - t * 0.62) + 0.008 * S;
            const ang = phase + t * Math.PI * 2.6;
            ribbonPts.push([Math.cos(ang) * r, Math.sin(ang) * r, z]);
            ribbonRadii.push((0.014 - t * 0.009) * S);
        }
        const ribTubeGeo = makeTaperedTube(ribbonPts, ribbonRadii, 20, 6, { profile: 'ribbon', aspect: 1.5, vfxFadeEnds: true });
        spinPivot.add(markNamedPart(makeMesh(`meteor_flame_ribbon_${rIdx + 1}`, ribTubeGeo, matMagma, false)));
        ribTubeGeo.dispose();
    }

    // Stage 4: Helical Flame Tail Vanes, Recessed Combustion Nozzle & Exhaust Plume
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.88, 0],
        [L.vaneLen, 0.022 * S],
        [L.vaneLen * 0.62, 0.072 * S],
        [L.vaneLen * 0.44, 0.046 * S],
        [L.vaneLen * 0.22, 0.088 * S],
        [0.015 * S, 0.052 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.14);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`meteor_flame_vane_${i + 1}`, vaneGeo, i % 2 === 0 ? matMagma : matCrust, false));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.085, 0, ang);
        const rAttach = L.rTailNozzle * 0.72;
        vane.position.set(-Math.sin(ang) * rAttach, Math.cos(ang) * rAttach, wakeStartZ + 0.015 * S);
        spinPivot.add(vane);
    }
    vaneGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rTailNozzle * 2.1, L.rTailNozzle * 2.1, 0.052 * S, 0.009 * S, 0.028 * S, 0.004 * S);
    const rearNozzle = markNamedPart(makeMesh('meteor_rear_nozzle', nozzleGeo, matOre));
    rearNozzle.rotation.y = Math.PI;
    rearNozzle.position.set(0, 0, wakeStartZ - 0.014 * S);
    spinPivot.add(rearNozzle);
    nozzleGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, -0.19 * S],
        [L.rTailNozzle * 0.44, -0.10 * S],
        [L.rTailNozzle * 0.84, -0.015 * S],
        [0, 0]
    ], 12);
    plumeGeo.rotateX(Math.PI * 0.5);
    const plumePair = makeVolumetricShellPair('meteor_exhaust_plume', plumeGeo, matPlumeCore, matPlumeHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    plumePair.group.position.set(0, 0, wakeStartZ - 0.006 * S);
    spinPivot.add(plumePair.group);
    plumeGeo.dispose();

    // Optional Energy Core Ring & Orbiting Ember Shards
    if (hasOrbitShards) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.collarZ + 0.02 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rHead * 1.18, 0.011 * S, 8, 22);
        const shockRing = makeMesh('meteor_shock_ring', ringGeo, matMagma, false);
        shockRing.userData.allowFloat = true;
        corePivot.add(shockRing);
        ringGeo.dispose();

        const orbitGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const sh = makeMesh(`meteor_orbit_shard_${i + 1}`, orbitGeo, i % 2 === 0 ? matCrust : matMagma, false);
            sh.position.set(Math.cos(a) * L.rHead * 1.32, Math.sin(a) * L.rHead * 1.32, (i % 2 === 0 ? 0.035 : -0.045) * S);
            sh.rotation.set(a * 0.5, a, 0.35);
            sh.userData.allowFloat = true;
            corePivot.add(sh);
        }
        orbitGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI + 0.7;
            const emb = makeMesh(`meteor_ember_trail_${i + 1}`, emberGeo, matCrystal, false);
            emb.position.set(Math.cos(a) * L.rWakeMid * 1.45, Math.sin(a) * L.rWakeMid * 1.45, -L.halfL * 0.52);
            emb.userData.allowFloat = true;
            corePivot.add(emb);
        }
        emberGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.noseTipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailTipZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_meteor_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });
    addCollider({ name: 'col_meteor_head', type: 'sphere', parentNode: animGroup, center: [0, 0, L.headZ], radius: L.rHead * 1.12, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}