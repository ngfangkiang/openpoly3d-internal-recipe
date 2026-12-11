// Asset: glowing_crystal_monolith | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Faceted bioluminescent crystal obelisk on stepped basalt plinth with levitating core_pivot & containment rings.
// Supports 5 presets, localized night emissives, 512px rune decals, and analytical colliders.

export const meta = {
    id: 'glowing_crystal_monolith',
    name: 'Glowing Crystal Monolith',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_focal', 'night_beacon', 'equippable_sockets', 'energy_core'],
    sceneTags: ['monolith', 'crystal', 'obelisk', 'alien', 'bioluminescent', 'sci-fi', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'void_magenta', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monolithHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 5.8, step: 0.3 },
        hasContainmentRings: { type: 'boolean', group: 'structure', default: true },
        hasSideCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Cyan Monolith',
            values: { colorway: 'aether_cyan', accentColor: '', monolithHeight: 4.6, hasContainmentRings: true, hasSideCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ancient Obelisk',
            values: { colorway: 'aether_cyan', accentColor: '', monolithHeight: 3.4, hasContainmentRings: false, hasSideCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Void Spire',
            values: { colorway: 'void_magenta', accentColor: '', monolithHeight: 5.8, hasContainmentRings: true, hasSideCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Solar Beacon Night',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', monolithHeight: 4.9, hasContainmentRings: true, hasSideCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Crystal Cluster',
            values: { colorway: 'void_magenta', accentColor: '#00E5FF', monolithHeight: 4.3, hasContainmentRings: false, hasSideCrystals: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['exoplanet_spore_tree', 'crystalline_hover_drone', 'ancient_portal_arch', 'bioluminescent_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        registerStyleUpdater, registerMaterialEffect,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'void_magenta', 'solar_amber'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monolithHeight = clamp(options.monolithHeight, 3.4, 5.8, 4.6);
    const hasContainmentRings = options.hasContainmentRings !== undefined ? Boolean(options.hasContainmentRings) : true;
    const hasSideCrystals = options.hasSideCrystals !== undefined ? Boolean(options.hasSideCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, monolithHeight, hasContainmentRings, hasSideCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_cyan: {
            basalt: '#464D5A', trimStone: '#656E7D', moss: '#3B8C68',
            crystal: '#25B6D6', crystalDeep: '#1B6E8C', brass: '#D4A24C',
            iron: '#363C46', glow: '#00E5FF'
        },
        void_magenta: {
            basalt: '#433F52', trimStone: '#635C75', moss: '#4C6E7A',
            crystal: '#B93E96', crystalDeep: '#6A2566', brass: '#D6A85C',
            iron: '#343642', glow: '#FF3B9A'
        },
        solar_amber: {
            basalt: '#4F4944', trimStone: '#736A60', moss: '#5E8242',
            crystal: '#DE8E2A', crystalDeep: '#914F18', brass: '#D9A74A',
            iron: '#3D3B38', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthBaseH = 0.28 * S;
    const daisH = 0.22 * S;
    const daisTopY = plinthBaseH + daisH - 0.02 * S;
    const spireH = monolithHeight * S;
    const spireBaseY = daisTopY - 0.08 * S;
    const spireTopY = spireBaseY + spireH;

    const L = strictLayout({
        S,
        plinthBaseW: 3.36 * S,
        plinthBaseD: 3.36 * S,
        plinthBaseH,
        daisW: 2.28 * S,
        daisD: 2.28 * S,
        daisH,
        daisTopY,
        spireBaseY,
        spireH,
        spireTopY,
        rSpireBase: 0.58 * S,
        rSpireMid: 0.45 * S,
        rSpireShoulder: 0.36 * S,
        shoulderFrac: 0.78,
        coreCenterY: spireTopY + 0.44 * S,
        rCore: 0.19 * S,
        coreHalfH: 0.34 * S,
        hasContainmentRings,
        hasSideCrystals
    });

    const evalSpireR = (yWorld) => {
        const t = Math.max(0, Math.min(1, (yWorld - L.spireBaseY) / L.spireH));
        if (t <= L.shoulderFrac) {
            const u = t / L.shoulderFrac;
            return L.rSpireBase * (1 - u) + L.rSpireShoulder * u;
        }
        const u = (t - L.shoulderFrac) / (1 - L.shoulderFrac);
        return L.rSpireShoulder * (1 - u) + 0.02 * S * u;
    };

    const matBasalt = makeMat('mat_monolith_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrimStone = makeMat('mat_monolith_trim_stone', 'secondary_trim', {
        color: pal.trimStone, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_monolith_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matCrystal = makeMat('mat_monolith_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matCrystalDeep = makeMat('mat_monolith_crystal_deep', 'secondary_trim', {
        color: pal.crystalDeep, roughness: 0.18, metalness: 0.22,
        hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.12
    });
    const matBrass = makeMat('mat_monolith_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matIron = makeMat('mat_monolith_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matCoreGlow = makeMat('mat_monolith_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_monolith_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#232833', primaryColor: glowHex, accentColor: pal.brass
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.018);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monolith_basalt) matByName.mat_monolith_basalt.color.set(p.basalt);
        if (matByName.mat_monolith_trim_stone) matByName.mat_monolith_trim_stone.color.set(p.trimStone);
        if (matByName.mat_monolith_moss) matByName.mat_monolith_moss.color.set(p.moss);
        if (matByName.mat_monolith_crystal) matByName.mat_monolith_crystal.color.set(p.crystal);
        if (matByName.mat_monolith_crystal_deep) matByName.mat_monolith_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_monolith_brass) matByName.mat_monolith_brass.color.set(p.brass);
        if (matByName.mat_monolith_iron) matByName.mat_monolith_iron.color.set(p.iron);
        if (matByName.mat_monolith_core_glow) {
            matByName.mat_monolith_core_glow.color.set(g);
            setDayEmissive(matByName.mat_monolith_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_monolith_core_glow, g, 1.55);
        }
        if (matByName.mat_monolith_rune_decal) {
            setDayEmissive(matByName.mat_monolith_rune_decal, g, 0.25);
            setNightEmissive(matByName.mat_monolith_rune_decal, g, 1.15);
        }
    });

    // ---- 1. Stepped Basalt Miniature Diorama Plinth ----
    const plinthBase = markNamedPart(makeMesh(
        'monolith_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.10 * S, 2, 2.35, 0.94), 0.08),
        matBasalt
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDais = markNamedPart(makeMesh(
        'monolith_plinth_dais',
        bakeConvexEdgeHighlight(makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.07 * S, 2, 2.4, 0.92), 0.10),
        matTrimStone
    ));
    plinthDais.position.set(0, L.plinthBaseH - 0.02 * S + L.daisH * 0.5, 0);
    animGroup.add(plinthDais);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.46 * S, 0.05 * S, 2, 2.45, 0.80), 0.10);
    const cornerOff = 1.04 * S;
    for (const [ci, sx, sz] of [[0, 1, 1], [1, -1, 1], [2, 1, -1], [3, -1, -1]]) {
        const b = makeMesh(`plinth_buttress_${ci}`, buttressGeo, matBasalt);
        b.position.set(sx * cornerOff, L.plinthBaseH + 0.12 * S, sz * cornerOff);
        b.rotation.y = Math.PI * 0.25;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const frontStep = markNamedPart(makeMesh(
        'monolith_front_step',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.14 * S, 0.52 * S, 0.04 * S, 2, 2.4), 0.08),
        matTrimStone
    ));
    frontStep.position.set(0, L.plinthBaseH + 0.05 * S, 1.24 * S);
    animGroup.add(frontStep);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.12 * S, 0.34 * S, 0.035 * S, 2, 2.45), 0.08);
    for (const [si, cx, cz, ry] of [
        ['b', 0, -1.28 * S, 0],
        ['l', 1.28 * S, 0, Math.PI * 0.5],
        ['r', -1.28 * S, 0, Math.PI * 0.5]
    ]) {
        const curb = makeMesh(`plinth_curb_${si}`, curbGeo, matBasalt);
        curb.position.set(cx, L.plinthBaseH + 0.04 * S, cz);
        curb.rotation.y = ry;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const boulderConfigs = [
        [0, 1.18 * S, 0.54 * S, 0.22 * S, 0.4],
        [1, -1.22 * S, -0.52 * S, 0.24 * S, 1.3],
        [2, 0.62 * S, -1.22 * S, 0.20 * S, 2.1],
        [3, -0.82 * S, 1.16 * S, 0.18 * S, 2.9]
    ];
    for (const [bi, bx, bz, rB, ry] of boulderConfigs) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: rB },
            { op: 'add', pos: [rB * 0.55, -rB * 0.15, rB * 0.3], r: rB * 0.65 },
            { op: 'add', pos: [-rB * 0.45, -rB * 0.2, -rB * 0.25], r: rB * 0.58 }
        ], { resolution: 14, blend: 0.12, noiseAmp: 0.025, seed: 41 + bi * 13 })), 0.09);
        const rock = makeMesh(`plinth_boulder_${bi}`, rockGeo, matBasalt);
        rock.position.set(bx, L.plinthBaseH + rB * 0.42, bz);
        rock.rotation.y = ry;
        animGroup.add(rock);
    }

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 77 });
    for (const [mi, mx, mz, ry] of [
        [0, 0.88 * S, 0.86 * S, 0.5],
        [1, -0.92 * S, 0.78 * S, 1.7],
        [2, 0.86 * S, -0.88 * S, 2.4],
        [3, -0.84 * S, -0.86 * S, 0.9]
    ]) {
        const moss = makeMesh(`plinth_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.daisTopY + 0.02 * S, mz);
        moss.rotation.y = ry;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // ---- 2. Sculpted Socket Collar & Faceted Crystal Monolith Spire ----
    const socketCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.86 * S, 0],
        [0.82 * S, 0.18 * S],
        [0.68 * S, 0.36 * S],
        [0.56 * S, 0.40 * S],
        [0, 0.40 * S]
    ], 8)), 0.10);
    const socketCollar = markNamedPart(makeMesh('monolith_socket_collar', socketCollarGeo, matBasalt));
    socketCollar.position.set(0, L.daisTopY - 0.02 * S, 0);
    animGroup.add(socketCollar);

    const baseBrassRingGeo = makeLatheProfile([
        [0, 0],
        [0.75 * S, 0],
        [0.78 * S, 0.05 * S],
        [0.74 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 12);
    const baseBrassRing = markNamedPart(makeMesh('monolith_base_brass_ring', baseBrassRingGeo, matBrass));
    baseBrassRing.position.set(0, L.daisTopY + 0.22 * S, 0);
    animGroup.add(baseBrassRing);

    const hexProfile = (r) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const spirePath = [
        [0, 0, 0],
        [0, L.spireH * 0.35, 0],
        [0, L.spireH * L.shoulderFrac, 0],
        [0, L.spireH, 0]
    ];
    const spireStations = [
        { t: 0.0, profile: hexProfile(L.rSpireBase), scale: 1.0 },
        { t: 0.35, profile: hexProfile(L.rSpireMid), scale: 1.0 },
        { t: L.shoulderFrac, profile: hexProfile(L.rSpireShoulder), scale: 1.0 },
        { t: 1.0, profile: hexProfile(0.022 * S), scale: 1.0 }
    ];
    const spireGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeLoftSurface(spirePath, spireStations, { tubularSeg: 12, radialSeg: 6, smoothCapNormals: false })),
        0.16
    );
    const spireMain = markNamedPart(makeMesh('monolith_spire_main', spireGeo, matCrystal));
    spireMain.position.set(0, L.spireBaseY, 0);
    animGroup.add(spireMain);

    // 4 Glowing vertical energy veins hugging the tapered spire faces
    const veinY0 = L.daisTopY + 0.34 * S;
    const veinY1 = L.spireBaseY + L.spireH * 0.76;
    const veinAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
    for (const [vi, ang] of veinAngles.entries()) {
        const vx = Math.sin(ang), vz = Math.cos(ang);
        const pts = [];
        const radii = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const yk = veinY0 + (veinY1 - veinY0) * u;
            const rk = evalSpireR(yk) * 0.90 + 0.012 * S;
            pts.push([vx * rk, yk, vz * rk]);
            radii.push((0.028 - 0.012 * u) * S);
        }
        const veinGeo = makeTaperedTube(pts, radii, 10, 6, { profile: 'd_trim', aspect: 0.65, normalHint: [vx, 0, vz] });
        const vein = makeMesh(`monolith_vein_${vi}`, veinGeo, matCoreGlow, false);
        animGroup.add(vein);
    }

    // 4 Diagonal basalt fin buttresses anchoring the spire to the dais
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 1.38 * S, 0.42 * S, 0.04 * S, 2, 2.45, 0.72), 0.10);
    for (const [fi, ang] of [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25].entries()) {
        const rFin = 0.68 * S;
        const fin = makeMesh(`monolith_fin_${fi}`, finGeo, matBasalt);
        fin.position.set(Math.sin(ang) * rFin, L.daisTopY + 0.56 * S, Math.cos(ang) * rFin);
        fin.rotation.y = ang;
        fin.rotateX(-0.18);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Front (+Z) & Back (-Z) Recessed Rune Plaques proud of tapered spire surface
    const plaqueH = 0.88 * S;
    const plaqueW = 0.52 * S;
    const plaqueD = 0.16 * S;
    const plaqueY = L.daisTopY + 0.96 * S;
    const rWallAtPlaqueBot = evalSpireR(plaqueY - plaqueH * 0.5);
    const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.065 * S, 0.06 * S, 0.018 * S);

    const plaqueF = markNamedPart(makeMesh('monolith_rune_plaque_f', plaqueGeo, matTrimStone));
    plaqueF.position.set(0, plaqueY, rWallAtPlaqueBot + plaqueD * 0.5 - 0.015 * S);
    animGroup.add(plaqueF);
    mountSurfaceDecal('monolith_front_rune_decal', plaqueF, matRuneDecal, [0.36 * S, 0.68 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const plaqueB = makeMesh('monolith_rune_plaque_b', plaqueGeo, matTrimStone);
    plaqueB.position.set(0, plaqueY, -(rWallAtPlaqueBot + plaqueD * 0.5 - 0.015 * S));
    plaqueB.rotation.y = Math.PI;
    animGroup.add(plaqueB);
    mountSurfaceDecal('monolith_back_rune_decal', plaqueB, matRuneDecal, [0.36 * S, 0.68 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });
    plaqueGeo.dispose();

    // ---- 3. Levitating Energy Core Crown (`core_pivot`) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.7 }
    });

    const coreShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreHalfH],
        [L.rCore, 0],
        [0, L.coreHalfH]
    ], 6)), 0.14);
    const coreShard = markNamedPart(makeMesh('monolith_core_shard', coreShardGeo, matCoreGlow, false));
    coreShard.userData.allowFloat = true;
    corePivot.add(coreShard);

    const makeOrbitRingPts = (rRing, segs = 24) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
        }
        return pts;
    };
    const ringGeoA = makeTaperedTube(makeOrbitRingPts(0.36 * S), 0.022 * S, 24, 6, { closed: true });
    const ringA = markNamedPart(makeMesh('core_orbit_ring_a', ringGeoA, matBrass));
    ringA.rotation.set(0.52, 0.25, 0.22);
    ringA.userData.allowFloat = true;
    corePivot.add(ringA);

    const ringGeoB = makeTaperedTube(makeOrbitRingPts(0.46 * S), 0.018 * S, 24, 6, { closed: true });
    const ringB = makeMesh('core_orbit_ring_b', ringGeoB, matIron);
    ringB.rotation.set(-0.48, -0.35, 0.34);
    ringB.userData.allowFloat = true;
    corePivot.add(ringB);

    const miniShardGeo = makeFaceted(makeLatheProfile([
        [0, -0.09 * S],
        [0.045 * S, 0],
        [0, 0.11 * S]
    ], 5));
    for (let mi = 0; mi < 4; mi++) {
        const a = (mi / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ms = makeMesh(`core_mini_shard_${mi}`, miniShardGeo, matCrystal);
        ms.position.set(Math.cos(a) * 0.56 * S, (mi % 2 === 0 ? 0.06 : -0.06) * S, Math.sin(a) * 0.56 * S);
        ms.rotation.z = 0.24 * (mi % 2 === 0 ? 1 : -1);
        ms.userData.allowFloat = true;
        corePivot.add(ms);
    }
    miniShardGeo.dispose();

    // ---- 4. Structure Option A: Containment Collars, Helical Ribbon & Asymmetric Pylon ----
    if (hasContainmentRings) {
        const collarLowY = L.spireBaseY + L.spireH * 0.44;
        const collarHighY = L.spireBaseY + L.spireH * 0.68;

        for (const [ci, cy, tag] of [[0, collarLowY, 'low'], [1, collarHighY, 'high']]) {
            const rC = evalSpireR(cy) + 0.045 * S;
            const collarPts = makeOrbitRingPts(rC, 18);
            const collarMesh = markNamedPart(makeMesh(
                `monolith_collar_${tag}`,
                makeTaperedTube(collarPts, 0.048 * S, 18, 6, { closed: true, profile: 'rect', aspect: 1.35 }),
                ci === 0 ? matIron : matBrass
            ));
            collarMesh.position.set(0, cy, 0);
            animGroup.add(collarMesh);

            const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.5), 0.10);
            for (let li = 0; li < 4; li++) {
                const a = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
                const lug = makeMesh(`collar_lug_${tag}_${li}`, lugGeo, ci === 0 ? matBrass : matIron);
                lug.position.set(Math.sin(a) * (rC + 0.03 * S), cy, Math.cos(a) * (rC + 0.03 * S));
                lug.rotation.y = a;
                animGroup.add(lug);
            }
            lugGeo.dispose();
        }

        const helixGeo = wrapRibbonOnSurface(
            (y) => evalSpireR(y),
            collarLowY + 0.04 * S,
            collarHighY - 0.04 * S,
            { turns: 1.5, samples: 32, thickness: 0.026 * S, width: 0.062 * S, embed: 0.006 * S, startDeg: 30, profile: 'strap' }
        );
        const helixMesh = markNamedPart(makeMesh('monolith_helix_ribbon', helixGeo, matBrass));
        animGroup.add(helixMesh);

        // Hero Asymmetry: Rear-left (+X, -Z) Resonance Pylon braced to spire collars
        const pylonX = 0.88 * S;
        const pylonZ = -0.82 * S;
        const pylonH = L.spireH * 0.62;
        const pylonMesh = markNamedPart(makeMesh(
            'monolith_resonance_pylon',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, pylonH, 0.24 * S, 0.04 * S, 2, 2.45, 0.72), 0.10),
            matIron
        ));
        pylonMesh.position.set(pylonX, L.daisTopY + pylonH * 0.5 - 0.04 * S, pylonZ);
        pylonMesh.rotation.y = Math.PI * 0.25;
        animGroup.add(pylonMesh);

        const pylonCap = makeMesh(
            'pylon_beacon_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.22 * S, 0.03 * S, 1, 2.5), 0.10),
            matBrass
        );
        pylonCap.position.set(pylonX, L.daisTopY + pylonH + 0.02 * S, pylonZ);
        animGroup.add(pylonCap);

        const pylonTip = makeMesh(
            'pylon_beacon_tip',
            makeFaceted(makeLatheProfile([[0, 0], [0.07 * S, 0.06 * S], [0, 0.22 * S]], 6)),
            matCoreGlow,
            false
        );
        pylonTip.position.set(pylonX, L.daisTopY + pylonH + 0.08 * S, pylonZ);
        animGroup.add(pylonTip);

        const dirLen = Math.hypot(pylonX, pylonZ);
        const ux = pylonX / dirLen, uz = pylonZ / dirLen;
        makeStrutBetween(
            'pylon_strut_low',
            [pylonX, collarLowY, pylonZ],
            [ux * evalSpireR(collarLowY), collarLowY, uz * evalSpireR(collarLowY)],
            0.036 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'pylon_strut_high',
            [pylonX, L.daisTopY + pylonH - 0.16 * S, pylonZ],
            [ux * evalSpireR(collarHighY), collarHighY, uz * evalSpireR(collarHighY)],
            0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // ---- 5. Structure Option B: Asymmetric Side Crystal Clusters & Energy Brazier ----
    if (hasSideCrystals) {
        const makeShard = (name, hShard, rBot, mat, pos, rotXYZ) => {
            const p0 = hexProfile(rBot);
            const p1 = hexProfile(rBot * 0.72);
            const p2 = hexProfile(0.015 * S);
            const geo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(
                [[0, 0, 0], [0, hShard * 0.72, 0], [0, hShard, 0]],
                [{ t: 0, profile: p0 }, { t: 0.72, profile: p1 }, { t: 1, profile: p2 }],
                { tubularSeg: 6, radialSeg: 6, smoothCapNormals: false }
            )), 0.14);
            const m = makeMesh(name, geo, mat);
            m.position.set(pos[0], pos[1], pos[2]);
            m.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
            animGroup.add(m);
            return m;
        };

        const jitter = () => (rand() - 0.5) * 0.06;
        // Left cluster (+X, +Z)
        markNamedPart(makeShard('side_crystal_l_main', 1.48 * S, 0.22 * S, matCrystal, [1.14 * S, L.plinthBaseH - 0.04 * S, 0.34 * S], [0.12 + jitter(), 0.4, -0.26 + jitter()]));
        makeShard('side_crystal_l_sub1', 0.96 * S, 0.15 * S, matCrystalDeep, [1.26 * S, L.plinthBaseH - 0.04 * S, 0.58 * S], [0.24 + jitter(), 1.1, -0.34 + jitter()]);
        makeShard('side_crystal_l_sub2', 0.72 * S, 0.12 * S, matCrystal, [0.98 * S, L.daisTopY - 0.04 * S, 0.52 * S], [0.18 + jitter(), -0.5, -0.18 + jitter()]);

        // Right cluster (-X, -Z)
        markNamedPart(makeShard('side_crystal_r_main', 1.32 * S, 0.20 * S, matCrystal, [-1.14 * S, L.plinthBaseH - 0.04 * S, -0.28 * S], [-0.14 + jitter(), -0.6, 0.28 + jitter()]));
        makeShard('side_crystal_r_sub1', 0.88 * S, 0.14 * S, matCrystalDeep, [-1.24 * S, L.plinthBaseH - 0.04 * S, -0.56 * S], [-0.26 + jitter(), 0.8, 0.32 + jitter()]);

        // Rear cluster (-X/+X, -Z)
        makeShard('side_crystal_b_main', 1.12 * S, 0.17 * S, matCrystalDeep, [-0.48 * S, L.plinthBaseH - 0.04 * S, -1.16 * S], [-0.28 + jitter(), 0.3, 0.14 + jitter()]);
        makeShard('side_crystal_b_sub', 0.74 * S, 0.12 * S, matCrystal, [-0.72 * S, L.plinthBaseH - 0.04 * S, -1.04 * S], [-0.22 + jitter(), -0.9, 0.24 + jitter()]);

        // Asymmetric Front-Right Energy Brazier (-X, +Z), strictly clamped inside plinth
        const brzX = -1.08 * S, brzZ = 1.06 * S;
        const brazierPed = markNamedPart(makeMesh(
            'monolith_brazier_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.52 * S, 0.38 * S, 0.04 * S, 2, 2.45, 0.84), 0.10),
            matTrimStone
        ));
        brazierPed.position.set(brzX, L.plinthBaseH + 0.24 * S, brzZ);
        animGroup.add(brazierPed);

        const brazierBowl = makeMesh(
            'monolith_brazier_bowl',
            makeLatheProfile([[0, 0], [0.16 * S, 0], [0.24 * S, 0.14 * S], [0.20 * S, 0.16 * S], [0, 0.12 * S]], 8),
            matIron
        );
        brazierBowl.position.set(brzX, L.plinthBaseH + 0.48 * S, brzZ);
        animGroup.add(brazierBowl);

        const brazierCrystal = makeMesh(
            'monolith_brazier_crystal',
            makeFaceted(makeLatheProfile([[0, 0], [0.11 * S, 0.08 * S], [0, 0.28 * S]], 6)),
            matCoreGlow,
            false
        );
        brazierCrystal.position.set(brzX, L.plinthBaseH + 0.56 * S, brzZ);
        animGroup.add(brazierCrystal);

        makeStrutBetween(
            'brazier_conduit',
            [brzX, L.plinthBaseH + 0.18 * S, brzZ],
            [-0.74 * S, L.daisTopY - 0.06 * S, 0.72 * S],
            0.028 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthBaseH + 0.12 * S, 1.38 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.coreCenterY + L.coreHalfH + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });

    addAutoCollider([plinthBase, plinthDais], {
        name: 'col_monolith_plinth', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider([spireMain], {
        name: 'col_monolith_spire', type: 'capsule', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}