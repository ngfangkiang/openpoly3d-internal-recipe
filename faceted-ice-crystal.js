// Asset: faceted_ice_crystal | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Faceted hexagonal ice crystal formation with translucent glacial shell, pulsing cryo-core, snowdrifts, and permafrost plinth.
// Rig: static_diorama (+ core_pivot energy core) | Shading: hybrid (makeFaceted + rounded vinyl_chibi snow/stone)

export const meta = {
    id: 'faceted_ice_crystal',
    name: 'Faceted Ice Crystal',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['translucent_crystal', 'night_glow_core', 'equippable_sockets'],
    sceneTags: ['ice', 'crystal', 'arctic', 'tundra', 'mineral', 'nature', 'glacier', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_violet', 'frost_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.35, max: 2.35, step: 0.25 },
        shardDensity: { type: 'select', group: 'structure', default: 'cluster', options: ['monolith', 'cluster', 'cathedral'] },
        hasFrostRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Cyan Cluster', values: { colorway: 'glacial_cyan', accentColor: '', spireHeight: 1.85, shardDensity: 'cluster', hasFrostRunes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Frost Monolith', values: { colorway: 'glacial_cyan', accentColor: '', spireHeight: 1.35, shardDensity: 'monolith', hasFrostRunes: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Sapphire Cathedral', values: { colorway: 'frost_sapphire', accentColor: '', spireHeight: 2.35, shardDensity: 'cathedral', hasFrostRunes: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Aurora Cryo-Core', values: { colorway: 'aurora_violet', accentColor: '#00E5FF', spireHeight: 1.85, shardDensity: 'cathedral', hasFrostRunes: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Raw Glacial Spires', values: { colorway: 'frost_sapphire', accentColor: '#7CE8FF', spireHeight: 2.10, shardDensity: 'cluster', hasFrostRunes: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['arctic_ice_arch', 'frost_rune_obelisk', 'tundra_snow_pine', 'frozen_expedition_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_violet', 'frost_sapphire'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.35, 2.35, 1.85);
    const shardDensity = pick(options.shardDensity, ['monolith', 'cluster', 'cathedral'], 'cluster');
    const hasFrostRunes = options.hasFrostRunes !== undefined ? Boolean(options.hasFrostRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, shardDensity, hasFrostRunes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const weatheringMode = roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle';

    const PALETTES = {
        glacial_cyan: {
            iceShell: '#9BE9FF', iceSolid: '#5EC8F2', iceDeep: '#2C7DB8',
            snow: '#EEF6FC', stone: '#5F6C7A', metal: '#4A5969', glow: '#00E5FF'
        },
        aurora_violet: {
            iceShell: '#C8B8FF', iceSolid: '#8878E8', iceDeep: '#4B3E9E',
            snow: '#F0F2FC', stone: '#5B6278', metal: '#4B4E68', glow: '#64F5FF'
        },
        frost_sapphire: {
            iceShell: '#88C8FF', iceSolid: '#3B82DC', iceDeep: '#1E4C8F',
            snow: '#EAF3FB', stone: '#556475', metal: '#3E4D5E', glow: '#38D9FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.92 * S,
        plinthH: 0.22 * S,
        rPlinthUpper: 0.78 * S,
        plinthUpperH: 0.14 * S,
        spireH: spireHeight * S,
        rHeroBase: 0.26 * S,
        rHeroShoulder: 0.21 * S,
        coreH: spireHeight * 0.72 * S,
        rCore: 0.125 * S,
        coreY: 0.20 * S,
        hasFrostRunes: hasFrostRunes ? 1 : 0
    });

    const matStone = makeMat('mat_ice_permafrost', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatheringMode
    });
    const matSnow = makeMat('mat_ice_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.02, aoMode: 'cool', aoBottom: 0.72
    });
    const matIceSolid = makeMat('mat_ice_solid', 'primary_surface', {
        color: pal.iceSolid, roughness: 0.16, metalness: 0.14,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'cool', aoBottom: 0.62
    });
    const matIceDeep = makeMat('mat_ice_deep', 'secondary_trim', {
        color: pal.iceDeep, roughness: 0.22, metalness: 0.18,
        clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'cool', aoBottom: 0.58
    });
    const matIceGlass = makeMat('mat_ice_shell_glass', 'glass_clear', {
        color: pal.iceShell, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.74, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 0.85, clearcoatRoughness: 0.08, renderOrder: 6, transparentLayer: 'outer'
    });
    const matIron = makeMat('mat_ice_frost_iron', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_ice_cryo_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.25] });

    const matRuneDecal = makeCanvasDecal('mat_frost_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.10);
        ctx2d.lineTo(cx, h * 0.90);
        ctx2d.stroke();
        for (const [ry, span] of [[0.28, 0.24], [0.50, 0.32], [0.72, 0.22]]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx - w * span, h * (ry - 0.10));
            ctx2d.lineTo(cx, h * ry);
            ctx2d.lineTo(cx + w * span, h * (ry - 0.10));
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.14);
        ctx2d.lineTo(cx + w * 0.22, cy);
        ctx2d.lineTo(cx, h * 0.86);
        ctx2d.lineTo(cx - w * 0.22, cy);
        ctx2d.closePath();
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.10,
        transparent: true, alphaTest: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_permafrost) matByName.mat_ice_permafrost.color.set(p.stone);
        if (matByName.mat_ice_snow) matByName.mat_ice_snow.color.set(p.snow);
        if (matByName.mat_ice_solid) matByName.mat_ice_solid.color.set(p.iceSolid);
        if (matByName.mat_ice_deep) matByName.mat_ice_deep.color.set(p.iceDeep);
        if (matByName.mat_ice_shell_glass) matByName.mat_ice_shell_glass.color.set(p.iceShell);
        if (matByName.mat_ice_frost_iron) matByName.mat_ice_frost_iron.color.set(p.metal);
        if (matByName.mat_ice_cryo_core) {
            matByName.mat_ice_cryo_core.color.set(g);
            setDayEmissive(matByName.mat_ice_cryo_core, g, 0.34);
            setNightEmissive(matByName.mat_ice_cryo_core, g, 1.55);
        }
        if (matByName.mat_frost_rune_decal) {
            setDayEmissive(matByName.mat_frost_rune_decal, g, 0.25);
            setNightEmissive(matByName.mat_frost_rune_decal, g, 1.40);
        }
    });

    const makeCrystalSpireGeo = (h, rBase, rShoulder, sides, skewX, skewZ, edgeBoost) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase, 0],
            [rBase * 1.05, h * 0.16],
            [rShoulder * 1.02, h * 0.58],
            [rShoulder * 0.94, h * 0.76],
            [rShoulder * 0.56, h * 0.90],
            [0, h]
        ], sides);
        if (skewX !== 0 || skewZ !== 0) {
            const pos = raw.attributes.position;
            for (let i = 0; i < pos.count; i++) {
                const t = pos.getY(i) / Math.max(h, 0.001);
                const bend = t * t;
                pos.setX(i, pos.getX(i) + skewX * bend);
                pos.setZ(i, pos.getZ(i) + skewZ * bend);
            }
            pos.needsUpdate = true;
        }
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, edgeBoost, 0.14);
    };

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.65],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 8), true), 0.14);
    const plinthBase = markNamedPart(makeMesh('ice_plinth_base', plinthBaseGeo, matStone));
    animGroup.add(plinthBase);

    const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.012 * S],
        [L.rPlinthUpper, 0.012 * S],
        [L.rPlinthUpper * 0.93, L.plinthH + L.plinthUpperH * 0.55],
        [L.rPlinthUpper * 0.84, L.plinthH + L.plinthUpperH],
        [0, L.plinthH + L.plinthUpperH]
    ], 7), true), 0.15);
    const plinthUpper = markNamedPart(makeMesh('ice_plinth_upper', plinthUpperGeo, matStone));
    plinthUpper.rotation.y = 0.24;
    animGroup.add(plinthUpper);

    const deckY = L.plinthH + L.plinthUpperH;
    const snowMainGeo = makeSmoothBlob(0.58 * S, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.2, scaleX: 1.18, scaleY: 0.42, scaleZ: 1.12, seed: 11 });
    const snowMain = markNamedPart(makeMesh('snow_mound_main', snowMainGeo, matSnow));
    snowMain.position.set(0, deckY - 0.04 * S, 0);
    animGroup.add(snowMain);

    const snowDriftGeo = makeSmoothBlob(0.28 * S, { wSeg: 12, hSeg: 8, amp: 0.11, freq: 2.6, scaleX: 1.28, scaleY: 0.48, scaleZ: 1.05, seed: 23 });
    for (const [idx, sx, sz, ry, sc] of [
        [1, -0.44 * S, 0.24 * S, 0.6, 1.05],
        [2, 0.36 * S, -0.34 * S, 2.2, 0.96],
        [3, -0.18 * S, -0.46 * S, 4.1, 0.88]
    ]) {
        const drift = makeMesh(`snow_drift_${idx}`, snowDriftGeo, matSnow);
        drift.position.set(sx, L.plinthH + 0.06 * S, sz);
        drift.rotation.y = ry;
        drift.scale.set(sc, sc, sc);
        animGroup.add(drift);
    }
    snowDriftGeo.dispose();

    const boulderRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.08 * S, 0], rx: 0.22 * S, ry: 0.15 * S, rz: 0.19 * S },
        { op: 'add', pos: [0.10 * S, 0.05 * S, 0.06 * S], r: 0.12 * S },
        { op: 'sub', pos: [-0.08 * S, 0.18 * S, 0.08 * S], r: 0.07 * S }
    ], { resolution: 14, blend: 0.10, noiseAmp: 0.02, noiseFreq: 3.4, seed: 37 });
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(boulderRaw, true), 0.14);
    for (const [bi, bx, bz, ry, sc] of [
        [1, -0.54 * S, -0.26 * S, 0.4, 1.08],
        [2, 0.56 * S, -0.14 * S, 2.1, 0.94],
        [3, -0.24 * S, 0.54 * S, 3.7, 0.88],
        [4, 0.14 * S, -0.58 * S, 5.1, 0.96]
    ]) {
        const rock = makeMesh(`permafrost_boulder_${bi}`, boulderGeo, matStone);
        rock.position.set(bx, L.plinthH * 0.65, bz);
        rock.rotation.set((rand() - 0.5) * 0.10, ry, (rand() - 0.5) * 0.10);
        rock.scale.set(sc, sc, sc);
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    const crystalColliderNodes = [];

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.65 }
    }));
    const coreGeo = makeCrystalSpireGeo(L.coreH, L.rCore, L.rCore * 0.84, 6, 0.04 * S, -0.02 * S, 0.18);
    const heroCore = markNamedPart(makeMesh('hero_spire_core', coreGeo, matCore, false));
    corePivot.add(heroCore);

    const heroShellGeo = makeCrystalSpireGeo(L.spireH, L.rHeroBase, L.rHeroShoulder, 6, 0.07 * S, -0.03 * S, 0.24);
    const heroShell = markNamedPart(makeMesh('hero_spire_shell', heroShellGeo, matIceGlass, true));
    heroShell.position.set(0, L.plinthH * 0.72, 0);
    heroShell.rotation.set(-0.04, 0.22, -0.06);
    animGroup.add(heroShell);
    crystalColliderNodes.push(heroShell);

    const flankSpecs = [
        { id: 'flank_spire_1', x: -0.26 * S, z: 0.12 * S, h: L.spireH * 0.68, rb: 0.17 * S, rs: 0.13 * S, rx: 0.18, ry: 0.7, rz: 0.26, mat: matIceSolid },
        { id: 'flank_spire_2', x: 0.28 * S, z: -0.14 * S, h: L.spireH * 0.62, rb: 0.16 * S, rs: 0.12 * S, rx: -0.22, ry: 2.3, rz: -0.24, mat: matIceDeep },
        { id: 'flank_spire_3', x: -0.06 * S, z: -0.28 * S, h: L.spireH * 0.56, rb: 0.15 * S, rs: 0.11 * S, rx: -0.28, ry: 4.1, rz: 0.08, mat: matIceSolid }
    ];
    if (shardDensity === 'cluster' || shardDensity === 'cathedral') {
        flankSpecs.push(
            { id: 'flank_spire_4', x: 0.24 * S, z: 0.22 * S, h: L.spireH * 0.46, rb: 0.13 * S, rs: 0.10 * S, rx: 0.28, ry: 1.4, rz: -0.22, mat: matIceGlass },
            { id: 'flank_spire_5', x: -0.34 * S, z: -0.18 * S, h: L.spireH * 0.42, rb: 0.12 * S, rs: 0.09 * S, rx: -0.18, ry: 3.3, rz: 0.34, mat: matIceDeep },
            { id: 'crystal_bud_1', x: 0.06 * S, z: 0.34 * S, h: L.spireH * 0.32, rb: 0.10 * S, rs: 0.075 * S, rx: 0.38, ry: 0.2, rz: -0.06, mat: matIceSolid },
            { id: 'crystal_bud_2', x: 0.36 * S, z: 0.04 * S, h: L.spireH * 0.30, rb: 0.095 * S, rs: 0.07 * S, rx: 0.08, ry: 2.9, rz: -0.40, mat: matIceSolid }
        );
    }
    if (shardDensity === 'cathedral') {
        flankSpecs.push(
            { id: 'cathedral_spire_1', x: -0.18 * S, z: -0.36 * S, h: L.spireH * 0.78, rb: 0.15 * S, rs: 0.11 * S, rx: -0.16, ry: 1.1, rz: 0.16, mat: matIceGlass },
            { id: 'cathedral_spire_2', x: 0.34 * S, z: -0.28 * S, h: L.spireH * 0.50, rb: 0.12 * S, rs: 0.09 * S, rx: -0.26, ry: 4.8, rz: -0.30, mat: matIceSolid },
            { id: 'cathedral_spire_3', x: -0.42 * S, z: 0.04 * S, h: L.spireH * 0.36, rb: 0.10 * S, rs: 0.075 * S, rx: 0.10, ry: 2.0, rz: 0.44, mat: matIceDeep },
            { id: 'cathedral_spire_4', x: 0.16 * S, z: -0.40 * S, h: L.spireH * 0.38, rb: 0.105 * S, rs: 0.08 * S, rx: -0.36, ry: 5.5, rz: -0.12, mat: matIceSolid }
        );
    }

    for (const sp of flankSpecs) {
        const g = makeCrystalSpireGeo(sp.h, sp.rb, sp.rs, 6, 0, 0, 0.22);
        const m = markNamedPart(makeMesh(sp.id, g, sp.mat, true));
        m.position.set(sp.x, L.plinthH * 0.78, sp.z);
        m.rotation.set(sp.rx, sp.ry, sp.rz);
        animGroup.add(m);
        crystalColliderNodes.push(m);
    }

    const chipGeo = makeCrystalSpireGeo(0.20 * S, 0.065 * S, 0.045 * S, 5, 0, 0, 0.20);
    for (const [ci, cx, cz, rx, ry, rz] of [
        [1, -0.46 * S, 0.36 * S, 0.35, 0.8, 0.28],
        [2, 0.48 * S, 0.22 * S, 0.22, 2.4, -0.34],
        [3, -0.42 * S, -0.40 * S, -0.30, 3.9, 0.25],
        [4, 0.34 * S, -0.46 * S, -0.34, 5.2, -0.22]
    ]) {
        const chip = makeMesh(`ice_chip_${ci}`, chipGeo, ci % 2 === 0 ? matIceDeep : matIceSolid);
        chip.position.set(cx, L.plinthH * 0.85, cz);
        chip.rotation.set(rx, ry, rz);
        animGroup.add(chip);
    }
    chipGeo.dispose();

    if (hasFrostRunes) {
        const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0.24 * S, 0],
            [0.34 * S, 0.015 * S],
            [0.35 * S, 0.095 * S],
            [0.29 * S, 0.135 * S],
            [0.24 * S, 0.115 * S]
        ], 6), true), 0.18);
        const frostCollar = markNamedPart(makeMesh('frost_collar_ring', collarGeo, matIron));
        frostCollar.position.set(0, deckY - 0.02 * S, 0);
        frostCollar.rotation.y = 0.22;
        animGroup.add(frostCollar);

        const rivetGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.045 * S, 0.012 * S, 1, 2.4);
        for (let k = 0; k < 3; k++) {
            const ang = 0.22 + k * ((Math.PI * 2) / 3);
            const pA = [Math.cos(ang) * 0.32 * S, deckY + 0.04 * S, Math.sin(ang) * 0.32 * S];
            const pB = [Math.cos(ang) * 0.24 * S, deckY + 0.30 * S, Math.sin(ang) * 0.24 * S];
            makeStrutBetween(`iron_clasp_${k + 1}`, pA, pB, [0.028 * S, 0.020 * S], matIron, { parent: animGroup, embed: 0.025 * S });
            const riv = makeMesh(`iron_rivet_${k + 1}`, rivetGeo, matIron);
            riv.position.set(Math.cos(ang) * 0.345 * S, deckY + 0.055 * S, Math.sin(ang) * 0.345 * S);
            riv.rotation.y = -ang;
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const runeStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.54 * S, 0.13 * S, 0.028 * S, 2, 2.35, 0.88), 0.15);
        const runeStone = markNamedPart(makeMesh('frost_rune_marker', runeStoneGeo, matStone));
        runeStone.position.set(0.42 * S, L.plinthH + 0.23 * S, 0.40 * S);
        runeStone.rotation.set(-0.08, 0.56, -0.05);
        animGroup.add(runeStone);

        mountSurfaceDecal('frost_rune_crest', runeStone, matRuneDecal, [0.21 * S, 0.34 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.07 * S, L.plinthH * 0.72 + L.spireH, -0.03 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, L.coreH * 0.52, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthBase, plinthUpper], { name: 'col_ice_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(crystalColliderNodes, { name: 'col_ice_spires', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}