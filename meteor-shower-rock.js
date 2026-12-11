// Asset: meteor_shower_rock | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Blazing celestial meteoroid projectile with faceted basalt crust, nickel-iron veins, vitrified crystal nodules,
// recessed thermal vents, canted plasma wake fins, and counter-rotating orbital debris ring.

export const meta = {
    id: 'meteor_shower_rock',
    name: 'Meteor Shower Rock',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core', 'meteor_impact'],
    sceneTags: ['projectile', 'meteor', 'asteroid', 'rock', 'fire', 'space', 'celestial', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        meteorType: { type: 'select', group: 'style', default: 'magma', options: ['magma', 'astral', 'frost_comet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        meteorLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.68, max: 1.06, step: 0.06 },
        trailFinCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasDebrisRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Meteor', values: { meteorType: 'magma', accentColor: '', meteorLength: 0.88, trailFinCount: 4, hasDebrisRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Meteorite', values: { meteorType: 'magma', accentColor: '', meteorLength: 0.68, trailFinCount: 3, hasDebrisRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Astral Bolide', values: { meteorType: 'astral', accentColor: '', meteorLength: 1.06, trailFinCount: 5, hasDebrisRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Incandescent Reentry', values: { meteorType: 'magma', accentColor: '#FF6B00', meteorLength: 0.94, trailFinCount: 4, hasDebrisRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Comet Shard', values: { meteorType: 'frost_comet', accentColor: '#00E5FF', meteorLength: 0.82, trailFinCount: 5, hasDebrisRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['meteor_impact_crater', 'solar_flare_bolt', 'orbital_crystal_shard', 'astral_comet_lance'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeSmoothBlob, makeDiamondBlade, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeRoundedBox, makeShockwaveRingGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const meteorType = pick(options.meteorType, ['magma', 'astral', 'frost_comet'], 'magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const meteorLength = clamp(options.meteorLength, 0.68, 1.06, 0.88);
    const trailFinCount = clampInt(options.trailFinCount, 3, 5, 4);
    const hasDebrisRing = options.hasDebrisRing !== undefined ? Boolean(options.hasDebrisRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ meteorType, accentColor, meteorLength, trailFinCount, hasDebrisRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        magma: { rock: '#4B464E', slag: '#322C33', iron: '#9AA4B2', crystal: '#FFB85C', fin: '#D9532F', glow: '#FF9E2C', halo: '#FF5E1A' },
        astral: { rock: '#3B3752', slag: '#272338', iron: '#C4B5DC', crystal: '#FF70B8', fin: '#7C4DFF', glow: '#FF3B6B', halo: '#B347FF' },
        frost_comet: { rock: '#4F6375', slag: '#334352', iron: '#C2D8E8', crystal: '#B8F2FF', fin: '#2F81F7', glow: '#00E5FF', halo: '#5CC8FF' }
    };
    const pal = PALETTES[meteorType] || PALETTES.magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: meteorLength * S,
        halfL: meteorLength * 0.5 * S,
        rHead: 0.142 * S,
        rCollar: 0.092 * S,
        rTail: 0.044 * S,
        collarLen: 0.105 * S,
        finLen: 0.23 * S,
        plumeLen: 0.21 * S,
        rRing: 0.205 * S,
        rShard: 0.026 * S,
        trailFinCount,
        hasDebrisRing
    });

    const matRock = makeMat('mat_meteor_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.03, microKind: 'stone', aoAxis: 'radial_y'
    });
    const matSlag = makeMat('mat_meteor_slag', 'secondary_trim', {
        color: pal.slag, roughness: 0.80, metalness: 0.08, microKind: 'stone', aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_meteor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCrystal = makeMat('mat_meteor_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.80, depthWrite: false, aoAxis: 'uniform'
    });
    const matFin = makeMat('mat_meteor_fin', 'primary_surface', {
        color: pal.fin, roughness: 0.44, metalness: 0.05, aoAxis: 'uniform',
        emissive: pal.fin, emissiveIntensity: nightMode ? 0.55 : 0.16,
        dayEmissive: pal.fin, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.fin, nightEmissiveIntensity: 0.55
    });
    const matMagma = makeMat('mat_meteor_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'uniform',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const plumeTex = makeVfxAlphaGradient('stylized_flame', {
        size: 128, wrap: 'clamp', colorRamp: ['#FFF6E5', glowHex, pal.halo, '#3A140E']
    });
    const matPlumeHalo = makeMat('mat_meteor_plume_halo', 'emissive_core', {
        color: pal.halo, map: plumeTex, roughness: 0.16, metalness: 0.0,
        alphaTest: 0.35, transparent: false, aoAxis: 'uniform',
        emissive: pal.halo, emissiveIntensity: nightMode ? 1.25 : 0.42,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.halo, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.meteorType] || PALETTES.magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_meteor_rock) matByName.mat_meteor_rock.color.set(p.rock);
        if (matByName.mat_meteor_slag) matByName.mat_meteor_slag.color.set(p.slag);
        if (matByName.mat_meteor_iron) matByName.mat_meteor_iron.color.set(p.iron);
        if (matByName.mat_meteor_crystal) matByName.mat_meteor_crystal.color.set(p.crystal);
        if (matByName.mat_meteor_fin) {
            matByName.mat_meteor_fin.color.set(p.fin);
            setDayEmissive(matByName.mat_meteor_fin, p.fin, 0.16);
            setNightEmissive(matByName.mat_meteor_fin, p.fin, 0.55);
        }
        if (matByName.mat_meteor_core) {
            matByName.mat_meteor_core.color.set(g);
            setDayEmissive(matByName.mat_meteor_core, g, 0.45);
            setNightEmissive(matByName.mat_meteor_core, g, 1.55);
        }
        if (matByName.mat_meteor_plume_halo) {
            matByName.mat_meteor_plume_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_meteor_plume_halo, p.halo, 0.42);
            setNightEmissive(matByName.mat_meteor_plume_halo, p.halo, 1.25);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const headCenterZ = L.halfL - L.rHead * 1.18;
    const collarCenterZ = headCenterZ - L.rHead * 0.88;
    const tailStartZ = -L.halfL + L.plumeLen * 0.55;

    // Stage 1: Primary Faceted Meteoroid Head, Ablation Prow, Crust Plates, Iron Veins & Crystal Nodules
    const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rHead, {
        wSeg: 14, hSeg: 10, amp: 0.19, freq: 2.3, scaleX: 1.04, scaleY: 0.96, scaleZ: 1.18, seed: 107
    })), 0.14);
    const headMesh = markNamedPart(makeMesh('meteor_core_body', headGeo, matRock));
    headMesh.position.set(0, 0, headCenterZ);
    spinPivot.add(headMesh);
    headGeo.dispose();

    const prowGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.rHead * 0.92, L.rHead * 0.62, L.rHead * 0.84, L.rHead * 0.42, 0.46), 0.18);
    prowGeo.rotateX(Math.PI * 0.5);
    const prowMesh = markNamedPart(makeMesh('meteor_ablation_prow', prowGeo, matIron));
    prowMesh.position.set(0, 0.008 * S, headCenterZ + L.rHead * 0.46);
    spinPivot.add(prowMesh);
    prowGeo.dispose();

    const crustConfigs = [
        { ang: 0.25, rOff: 0.72, zOff: 0.02, rx: 0.22, ry: -0.18, s: 1.06, seed: 211 },
        { ang: 1.85, rOff: 0.74, zOff: -0.025, rx: -0.16, ry: 0.26, s: 0.96, seed: 317 },
        { ang: 3.35, rOff: 0.70, zOff: 0.015, rx: 0.28, ry: 0.14, s: 1.02, seed: 421 },
        { ang: 4.90, rOff: 0.73, zOff: -0.015, rx: -0.24, ry: -0.22, s: 0.94, seed: 523 }
    ];
    for (let i = 0; i < crustConfigs.length; i++) {
        const c = crustConfigs[i];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rHead * 0.52 * c.s, {
            wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.6, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.28, seed: c.seed
        })), 0.12);
        const crust = makeMesh(`meteor_crust_plate_${i + 1}`, cGeo, i % 2 === 0 ? matSlag : matRock);
        crust.position.set(Math.cos(c.ang) * L.rHead * c.rOff, Math.sin(c.ang) * L.rHead * c.rOff, headCenterZ + c.zOff * S);
        crust.rotation.set(c.rx + (rand() - 0.5) * 0.06, c.ry + (rand() - 0.5) * 0.06, c.ang);
        spinPivot.add(crust);
        cGeo.dispose();
    }

    const ironGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rHead * 0.28, 0)), 0.20);
    const ironAngles = [0.88, 2.75, 4.35];
    for (let i = 0; i < ironAngles.length; i++) {
        const a = ironAngles[i];
        const iron = makeMesh(`meteor_iron_vein_${i + 1}`, ironGeo, matIron);
        iron.position.set(Math.cos(a) * L.rHead * 0.80, Math.sin(a) * L.rHead * 0.80, headCenterZ + (i === 0 ? 0.03 : -0.02) * S);
        iron.rotation.set(0.35 * i, a, 0.42);
        iron.scale.set(0.85, 0.72, 1.35);
        spinPivot.add(iron);
    }
    ironGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.095 * S, 0.022 * S, 0.032 * S, 0.022 * S, 0.40), 0.16);
    const crystalSpecs = [
        { ang: 1.15, zOff: 0.025, tilt: 0.55 },
        { ang: 3.85, zOff: -0.015, tilt: 0.68 },
        { ang: 5.55, zOff: 0.010, tilt: 0.60 }
    ];
    for (let i = 0; i < crystalSpecs.length; i++) {
        const cs = crystalSpecs[i];
        const crystal = makeMesh(`meteor_crystal_nodule_${i + 1}`, crystalGeo, matCrystal);
        crystal.position.set(Math.cos(cs.ang) * L.rHead * 0.76, Math.sin(cs.ang) * L.rHead * 0.76, headCenterZ + cs.zOff * S);
        crystal.rotation.order = 'ZYX';
        crystal.rotation.set(cs.tilt, 0, cs.ang - Math.PI * 0.5);
        spinPivot.add(crystal);
    }
    crystalGeo.dispose();

    // Stage 2: Transition Collar, Recessed Thermal Fissure Vents & Heat-Streak Decal
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCollar * 0.86, 0], [L.rCollar * 1.12, L.collarLen * 0.35],
        [L.rCollar * 1.04, L.collarLen * 0.75], [L.rCollar * 0.82, L.collarLen], [0, L.collarLen]
    ], 12), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('meteor_thermal_collar', collarGeo, matIron));
    collarMesh.position.set(0, 0, collarCenterZ - L.collarLen * 0.45);
    spinPivot.add(collarMesh);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.034 * S, 0.068 * S, 0.022 * S, 0.006 * S, 0.010 * S, 0.003 * S);
    const ventCoreGeo = makeRoundedBox(0.018 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`meteor_fissure_vent_${i + 1}`, ventGeo, matSlag);
        vent.position.set(Math.cos(a) * L.rCollar * 0.96, Math.sin(a) * L.rCollar * 0.96, collarCenterZ + 0.005 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);

        const glowSlot = makeMesh(`meteor_fissure_glow_${i + 1}`, ventCoreGeo, matMagma, false);
        glowSlot.position.set(Math.cos(a) * (L.rCollar * 0.98), Math.sin(a) * (L.rCollar * 0.98), collarCenterZ + 0.005 * S);
        glowSlot.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(glowSlot);
    }
    ventGeo.dispose();
    ventCoreGeo.dispose();

    const matDecal = makeCanvasDecal('mat_meteor_scorch_decal', (ctx2d, w, h) => {
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 8;
        for (let k = 0; k < 3; k++) {
            const cx = w * (0.22 + k * 0.28);
            ctx2d.beginPath();
            ctx2d.moveTo(cx - 20, h * 0.22);
            ctx2d.lineTo(cx + 12, h * 0.50);
            ctx2d.lineTo(cx - 20, h * 0.78);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, h * 0.44, w, h * 0.12);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('meteor_heat_sigil', collarMesh, matDecal, [0.056 * S, 0.032 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 3: Tapered Molten Wake Fuselage, Helical Magma Ribbons & Charred Slag Ribs
    const wakeGeo = makeLatheProfile([
        [0, tailStartZ],
        [L.rTail * 0.88, tailStartZ],
        [L.rTail * 1.15, tailStartZ + (collarCenterZ - tailStartZ) * 0.36],
        [L.rCollar * 0.82, collarCenterZ],
        [L.rHead * 0.65, headCenterZ],
        [0, headCenterZ]
    ], 14);
    wakeGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('meteor_wake_fuselage', wakeGeo, matSlag)));
    wakeGeo.dispose();

    for (let s = 0; s < 2; s++) {
        const veinPts = [];
        const basePhase = s * Math.PI;
        for (let k = 0; k <= 20; k++) {
            const t = k / 20;
            const z = tailStartZ + 0.03 * S + t * (collarCenterZ - tailStartZ + 0.02 * S);
            const r = L.rTail * (1.0 - t) + L.rCollar * 0.86 * t + 0.004 * S;
            const ang = basePhase + t * Math.PI * 3.2;
            veinPts.push([Math.cos(ang) * r, Math.sin(ang) * r, z]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.005 * S, 0.011 * S, 0.008 * S], 20, 6, { profile: 'strap' });
        spinPivot.add(markNamedPart(makeMesh(`meteor_magma_vein_${s + 1}`, veinGeo, matMagma, false)));
        veinGeo.dispose();
    }

    const slagSpan = Math.max(0.18 * S, collarCenterZ - tailStartZ - 0.04 * S);
    const ribGeo = makeRoundedBox(0.014 * S, 0.016 * S, slagSpan, 0.004 * S, 1, 2.4);
    for (let i = 0; i < L.trailFinCount; i++) {
        const a = (i / L.trailFinCount) * Math.PI * 2 + Math.PI / L.trailFinCount;
        const midR = (L.rTail + L.rCollar * 0.78) * 0.5;
        const rib = makeMesh(`meteor_slag_rib_${i + 1}`, ribGeo, matRock);
        rib.position.set(Math.cos(a) * midR, Math.sin(a) * midR, (tailStartZ + collarCenterZ) * 0.5);
        rib.rotation.set(0, 0, a);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Stage 4: Canted Stylized Flame Wake Fins, Recessed Exhaust Crater & Volumetric Plume
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.finLen * 0.86, 0.006 * S],
        [L.finLen, 0.068 * S],
        [L.finLen * 0.60, 0.088 * S],
        [L.finLen * 0.44, 0.056 * S],
        [L.finLen * 0.24, 0.074 * S],
        [0.018 * S, 0.022 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S }), 0.14);
    for (let i = 0; i < L.trailFinCount; i++) {
        const ang = (i / L.trailFinCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`meteor_trail_fin_${i + 1}`, finGeo, matFin));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.075, 0, ang);
        fin.position.set(Math.cos(ang) * L.rTail * 0.78, Math.sin(ang) * L.rTail * 0.78, tailStartZ + 0.025 * S);
        spinPivot.add(fin);
    }
    finGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rTail * 1.95, L.rTail * 1.95, 0.052 * S, 0.009 * S, 0.028 * S, 0.004 * S);
    const nozzle = markNamedPart(makeMesh('meteor_rear_nozzle', nozzleGeo, matSlag));
    nozzle.rotation.y = Math.PI;
    nozzle.position.set(0, 0, tailStartZ + 0.012 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, 0], [L.rTail * 0.82, 0.016 * S], [L.rTail * 0.54, L.plumeLen * 0.52], [0, L.plumeLen]
    ], 12);
    plumeGeo.rotateX(-Math.PI * 0.5);
    const plumePair = makeVolumetricShellPair('meteor_exhaust_plume', plumeGeo, matMagma, matPlumeHalo, {
        coreScale: 0.62, gltfSafeOpaqueCore: true
    });
    plumePair.group.position.set(0, 0, tailStartZ + 0.015 * S);
    spinPivot.add(markNamedPart(plumePair.group));
    plumeGeo.dispose();

    // Optional Orbital Debris & Plasma Shock Ring (core_pivot)
    if (L.hasDebrisRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, collarCenterZ + 0.02 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -38, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const shockGeo = makeShockwaveRingGeo(L.rRing * 0.84, L.rRing, 0.018 * S, {
            radialSeg: 24, ringSeg: 2, waveCount: 5, waveAmp: 0.008 * S
        });
        shockGeo.rotateX(Math.PI * 0.5);
        const shockMesh = markNamedPart(makeMesh('meteor_shock_ring', shockGeo, matMagma, false));
        shockMesh.userData.allowFloat = true;
        corePivot.add(shockMesh);
        shockGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 0.35;
            const sh = makeMesh(`meteor_orbit_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matRock : matIron);
            sh.position.set(Math.cos(a) * (L.rRing + 0.018 * S), Math.sin(a) * (L.rRing + 0.018 * S), ((i % 2) * 2 - 1) * 0.032 * S);
            sh.rotation.set(i * 0.7, a, 0.4);
            sh.scale.set(1.15, 0.82, 1.35);
            sh.userData.allowFloat = true;
            corePivot.add(sh);
        }
        shardGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, headCenterZ + L.rHead * 1.18], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, tailStartZ - L.plumeLen * 0.55], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_meteor_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}