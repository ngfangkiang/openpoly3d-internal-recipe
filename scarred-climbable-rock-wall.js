// Asset: scarred_climbable_rock_wall | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi scarred granite cliff with diagonal fracture cleft, chiseled climbing holds, and belay rigging.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'scarred_climbable_rock_wall',
    name: 'Scarred Climbable Rock Wall',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['climbable_surface', 'terrain_feature', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rock', 'cliff', 'climbable', 'wall', 'scarred', 'piton', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_moss', options: ['granite_moss', 'red_canyon', 'basalt_lichen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.4 },
        hasClimbRigging: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Ascent', values: { colorway: 'granite_moss', accentColor: '', wallHeight: 4.4, hasClimbRigging: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Crag Outcrop', values: { colorway: 'granite_moss', accentColor: '', wallHeight: 3.4, hasClimbRigging: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Red Canyon Spire', values: { colorway: 'red_canyon', accentColor: '', wallHeight: 5.4, hasClimbRigging: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Basalt', values: { colorway: 'basalt_lichen', accentColor: '#FF9E2C', wallHeight: 4.2, hasClimbRigging: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Canyon Bluff', values: { colorway: 'red_canyon', accentColor: '#00E5FF', wallHeight: 4.8, hasClimbRigging: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alpine_rope_bridge', 'mossy_boulder_cluster', 'climber_base_camp_tent', 'weathered_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_moss', 'red_canyon', 'basalt_lichen'], 'granite_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 3.4, 5.4, 4.4);
    const hasClimbRigging = options.hasClimbRigging !== undefined ? Boolean(options.hasClimbRigging) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasClimbRigging, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_moss: { rock: '#7A828E', scar: '#4E5663', hold: '#939BA6', soil: '#6B5846', moss: '#4E9A44', timber: '#7C5331', rope: '#D8BA88', glow: '#FF9E2C', lichen: '#52F2C8' },
        red_canyon: { rock: '#B86446', scar: '#7E3D2A', hold: '#D4825E', soil: '#8C583A', moss: '#7D9242', timber: '#6E4726', rope: '#E2C99A', glow: '#FFB13B', lichen: '#FFD25A' },
        basalt_lichen: { rock: '#4B525E', scar: '#2E343E', hold: '#697282', soil: '#4A4644', moss: '#3B7D58', timber: '#5B4028', rope: '#CBB184', glow: '#00E5FF', lichen: '#38F5D2' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.15 * S,
        plinthH: 0.28 * S,
        plinthD: 2.85 * S,
        wallW: 3.10 * S,
        wallH: wallHeight * S,
        wallD: 1.55 * S,
        hasClimbRigging: hasClimbRigging ? 1 : 0
    });

    const matRock = makeMat('mat_cliff_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matScar = makeMat('mat_cliff_scar', 'stone_mineral', {
        color: pal.scar, roughness: 0.80, metalness: 0.04, weathering: 'subtle'
    });
    const matHold = makeMat('mat_cliff_hold', 'stone_mineral', {
        color: pal.hold, roughness: 0.84, metalness: 0.02
    });
    const matSoil = makeMat('mat_cliff_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01
    });
    const matMoss = makeMat('mat_cliff_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matTimber = makeMat('mat_cliff_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matRope = makeMat('mat_cliff_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_cliff_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cliff_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_cliff_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLichen = makeMat('mat_cliff_lichen_glow', 'emissive_core', {
        color: pal.lichen, roughness: 0.32, metalness: 0.02,
        emissive: pal.lichen, emissiveIntensity: nightMode ? 0.95 : 0.08,
        dayEmissive: pal.lichen, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.lichen, nightEmissiveIntensity: 0.95
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.moss, tipColor: '#88C85A' });
    const matGrassTuft = makeMat('mat_cliff_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.01, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cliff_rock) matByName.mat_cliff_rock.color.set(p.rock);
        if (matByName.mat_cliff_scar) matByName.mat_cliff_scar.color.set(p.scar);
        if (matByName.mat_cliff_hold) matByName.mat_cliff_hold.color.set(p.hold);
        if (matByName.mat_cliff_soil) matByName.mat_cliff_soil.color.set(p.soil);
        if (matByName.mat_cliff_moss) matByName.mat_cliff_moss.color.set(p.moss);
        if (matByName.mat_cliff_timber) matByName.mat_cliff_timber.color.set(p.timber);
        if (matByName.mat_cliff_rope) matByName.mat_cliff_rope.color.set(p.rope);
        if (matByName.mat_cliff_lantern_glow) {
            matByName.mat_cliff_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_cliff_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_cliff_lantern_glow, g, 1.55);
        }
        if (matByName.mat_cliff_lichen_glow) {
            matByName.mat_cliff_lichen_glow.color.set(p.lichen);
            setDayEmissive(matByName.mat_cliff_lichen_glow, p.lichen, 0.08);
            setNightEmissive(matByName.mat_cliff_lichen_glow, p.lichen, 0.95);
        }
    });

    // 1. Grounded Miniature Terrain Plinth (stepped tiers >= 0.012*S to prevent Z-fighting)
    const plinthBaseH = L.plinthH * 0.62;
    const plinthCapH = L.plinthH * 0.44;
    const plinthBase = markNamedPart(makeMesh(
        'cliff_plinth_base',
        makeRoundedBox(L.plinthW, plinthBaseH, L.plinthD, 0.09 * S, 2, 2.35, 0.96),
        matSoil
    ));
    plinthBase.position.set(0, plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = makeMesh(
        'cliff_plinth_cap',
        makeRoundedBox(L.plinthW - 0.14 * S, plinthCapH, L.plinthD - 0.14 * S, 0.07 * S, 2, 2.4),
        matRock
    );
    plinthCap.position.set(0, plinthBaseH + plinthCapH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthCap);

    const baseY = L.plinthH - 0.04 * S;

    // 2. Hero Sculpted Scarred Rock Core via makeImplicitBlob (add lobes + sub diagonal scar clefts)
    const corePrims = [
        { op: 'add', a: [-0.85 * S, 0.25 * S, -0.08 * S], b: [-0.62 * S, L.wallH * 0.86, -0.14 * S], r: [0.84 * S, 0.68 * S] },
        { op: 'add', a: [0.02 * S, 0.22 * S, -0.02 * S], b: [0.08 * S, L.wallH * 0.94, -0.12 * S], r: [0.92 * S, 0.72 * S] },
        { op: 'add', a: [0.86 * S, 0.25 * S, -0.06 * S], b: [0.74 * S, L.wallH * 0.82, -0.15 * S], r: [0.82 * S, 0.64 * S] },
        { op: 'add', a: [-0.15 * S, L.wallH * 0.90, -0.12 * S], b: [0.68 * S, L.wallH * 0.86, -0.12 * S], r: [0.64 * S, 0.58 * S] },
        // Deep diagonal scar clefts carved across +Z climbing face
        { op: 'sub', a: [-0.95 * S, L.wallH * 0.24, 0.62 * S], b: [0.72 * S, L.wallH * 0.72, 0.54 * S], r: [0.22 * S, 0.18 * S] },
        { op: 'sub', a: [-0.30 * S, L.wallH * 0.58, 0.60 * S], b: [0.98 * S, L.wallH * 0.42, 0.56 * S], r: [0.16 * S, 0.15 * S] },
        { op: 'sub', pos: [-0.42 * S, L.wallH * 0.38, 0.68 * S], r: 0.24 * S },
        { op: 'sub', pos: [0.35 * S, L.wallH * 0.66, 0.62 * S], r: 0.22 * S }
    ];
    const coreRaw = makeImplicitBlob(corePrims, { resolution: 18, blend: 0.26 * S, noiseAmp: 0.032 * S, noiseFreq: 2.3, seed: 11 });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw), 0.14, 0.26);
    const cliffCore = markNamedPart(makeMesh('cliff_core_main', coreGeo, matRock));
    cliffCore.position.set(0, baseY, 0);
    animGroup.add(cliffCore);

    // 3. Asymmetric Flanking Buttresses & Rear Counterforts (4-view depth + back_34 polish)
    const buttressSpecs = [
        { name: 'cliff_buttress_l', x: -1.12 * S, y: baseY, z: 0.12 * S, h: L.wallH * 0.72, rBot: 0.62 * S, rTop: 0.42 * S, seed: 23 },
        { name: 'cliff_buttress_r', x: 1.15 * S, y: baseY, z: 0.16 * S, h: L.wallH * 0.54, rBot: 0.58 * S, rTop: 0.40 * S, seed: 37 },
        { name: 'cliff_rear_buttress_l', x: -0.78 * S, y: baseY, z: -0.52 * S, h: L.wallH * 0.68, rBot: 0.60 * S, rTop: 0.36 * S, seed: 41 },
        { name: 'cliff_rear_buttress_r', x: 0.72 * S, y: baseY, z: -0.48 * S, h: L.wallH * 0.78, rBot: 0.64 * S, rTop: 0.40 * S, seed: 53 }
    ];
    for (const b of buttressSpecs) {
        const bRaw = makeImplicitBlob([
            { op: 'add', a: [0, 0.18 * S, 0], b: [0.06 * S, b.h, -0.08 * S], r: [b.rBot, b.rTop] },
            { op: 'sub', pos: [0.18 * S, b.h * 0.55, 0.34 * S], r: 0.18 * S }
        ], { resolution: 13, blend: 0.20 * S, noiseAmp: 0.028 * S, noiseFreq: 2.5, seed: b.seed });
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(bRaw), 0.13, 0.28);
        const bm = markNamedPart(makeMesh(b.name, bGeo, matRock));
        bm.position.set(b.x, b.y, b.z);
        animGroup.add(bm);
    }

    // Stepped Summit Plateau Cap (top_down focal detail)
    const summitCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.25 * S, 0.34 * S, 1.12 * S, 0.09 * S, 2, 2.35, 0.90), 0.12, 0.28);
    const summitCap = markNamedPart(makeMesh('cliff_summit_cap', summitCapGeo, matHold));
    summitCap.position.set(0.06 * S, baseY + L.wallH * 0.92, -0.14 * S);
    animGroup.add(summitCap);

    // 4. Exposed Inner Scar Wedges (dark fractured strata lining the diagonal gash)
    const scarWedgeSpecs = [
        { name: 'cliff_scar_wedge_1', pos: [-0.62 * S, baseY + L.wallH * 0.30, 0.54 * S], size: [0.76 * S, 0.20 * S, 0.28 * S], rot: [0.12, 0.08, 0.42] },
        { name: 'cliff_scar_wedge_2', pos: [-0.06 * S, baseY + L.wallH * 0.48, 0.52 * S], size: [0.92 * S, 0.22 * S, 0.30 * S], rot: [0.08, -0.05, 0.38] },
        { name: 'cliff_scar_wedge_3', pos: [0.50 * S, baseY + L.wallH * 0.65, 0.48 * S], size: [0.78 * S, 0.19 * S, 0.28 * S], rot: [0.10, -0.12, 0.34] }
    ];
    for (const sw of scarWedgeSpecs) {
        const wGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sw.size[0], sw.size[1], sw.size[2], 0.04 * S, 2, 2.4)), 0.14, 0.30);
        const wm = makeMesh(sw.name, wGeo, matScar);
        wm.position.set(sw.pos[0], sw.pos[1], sw.pos[2]);
        wm.rotation.set(sw.rot[0], sw.rot[1], sw.rot[2]);
        animGroup.add(wm);
    }

    // 5. Protruding Climbable Stone Ledges & Handhold Jugs (ascending diagonal route)
    const ledgeSpecs = [
        { name: 'climb_ledge_1', pos: [-0.78 * S, baseY + L.wallH * 0.17, 0.62 * S], size: [0.68 * S, 0.22 * S, 0.44 * S], rz: 0.08 },
        { name: 'climb_ledge_2', pos: [-0.22 * S, baseY + L.wallH * 0.34, 0.64 * S], size: [0.62 * S, 0.20 * S, 0.42 * S], rz: -0.06 },
        { name: 'climb_ledge_3', pos: [0.46 * S, baseY + L.wallH * 0.49, 0.58 * S], size: [0.72 * S, 0.22 * S, 0.42 * S], rz: 0.05 },
        { name: 'climb_ledge_4', pos: [-0.14 * S, baseY + L.wallH * 0.66, 0.54 * S], size: [0.64 * S, 0.20 * S, 0.40 * S], rz: -0.07 },
        { name: 'climb_ledge_5', pos: [0.56 * S, baseY + L.wallH * 0.80, 0.48 * S], size: [0.70 * S, 0.22 * S, 0.42 * S], rz: 0.04 }
    ];
    for (const lg of ledgeSpecs) {
        const lGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(lg.size[0], lg.size[1], lg.size[2], 0.045 * S, 2, 2.4, 0.92)), 0.15, 0.25);
        const lm = markNamedPart(makeMesh(lg.name, lGeo, matHold));
        lm.position.set(lg.pos[0], lg.pos[1], lg.pos[2]);
        lm.rotation.set(0.06, (rand() - 0.5) * 0.12, lg.rz);
        animGroup.add(lm);
    }

    const jugCoords = [
        [-0.52 * S, baseY + L.wallH * 0.26, 0.66 * S],
        [0.18 * S, baseY + L.wallH * 0.41, 0.64 * S],
        [0.78 * S, baseY + L.wallH * 0.58, 0.56 * S],
        [-0.44 * S, baseY + L.wallH * 0.57, 0.58 * S],
        [0.24 * S, baseY + L.wallH * 0.73, 0.52 * S],
        [0.08 * S, baseY + L.wallH * 0.86, 0.46 * S]
    ];
    const jugGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.45, scaleY: 0.72, scaleZ: 1.15 })), 0.14, 0.25);
    for (const [ji, jp] of jugCoords.entries()) {
        const jm = makeMesh(`climb_jug_${ji + 1}`, jugGeo, matHold);
        jm.position.set(jp[0], jp[1], jp[2]);
        jm.rotation.set((rand() - 0.5) * 0.16, (rand() - 0.5) * 0.24, (rand() - 0.5) * 0.18);
        animGroup.add(jm);
    }
    jugGeo.dispose();

    // 6. Subtle Bioluminescent Fissure Lichen Nodes (localized night detail inside scar)
    const rLichen = 0.065 * S;
    const lichenGeo = makeSmoothBlob(rLichen, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.4, scaleY: 0.65, scaleZ: 0.9 });
    const lichenCoords = [
        [-0.52 * S, baseY + L.wallH * 0.33, 0.64 * S],
        [0.02 * S, baseY + L.wallH * 0.50, 0.62 * S],
        [0.44 * S, baseY + L.wallH * 0.66, 0.58 * S]
    ];
    for (const [li, lp] of lichenCoords.entries()) {
        const lc = makeMesh(`cliff_fissure_lichen_${li + 1}`, lichenGeo, matLichen, false);
        lc.position.set(lp[0], lp[1], lp[2]);
        lc.rotation.z = 0.38;
        animGroup.add(lc);
    }
    lichenGeo.dispose();

    // 7. Vinyl-Chibi Moss Cushions, Scree Boulders & Ground Grass Tufts (clamped strictly inside plinth)
    const mossSpecs = [
        { pos: [-0.66 * S, baseY + L.wallH * 0.95, -0.08 * S], sx: 1.5, sy: 0.68, sz: 1.15, r: 0.30 * S },
        { pos: [0.32 * S, baseY + L.wallH * 0.97, -0.22 * S], sx: 1.35, sy: 0.62, sz: 1.10, r: 0.26 * S },
        { pos: [-1.14 * S, baseY + L.wallH * 0.70, 0.14 * S], sx: 1.25, sy: 0.65, sz: 1.05, r: 0.24 * S },
        { pos: [1.14 * S, baseY + L.wallH * 0.54, 0.18 * S], sx: 1.20, sy: 0.62, sz: 1.00, r: 0.22 * S }
    ];
    for (const [mi, ms] of mossSpecs.entries()) {
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 60 + mi });
        const mm = makeMesh(`cliff_moss_cushion_${mi + 1}`, mGeo, matMoss);
        mm.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(mm);
    }

    const screeSpecs = [
        { pos: [-1.42 * S, L.plinthH + 0.12 * S, 0.72 * S], r: 0.24 * S },
        { pos: [1.46 * S, L.plinthH + 0.10 * S, 0.66 * S], r: 0.20 * S },
        { pos: [-1.32 * S, L.plinthH + 0.11 * S, -0.78 * S], r: 0.22 * S },
        { pos: [1.34 * S, L.plinthH + 0.12 * S, -0.74 * S], r: 0.25 * S }
    ];
    for (const [si, sc] of screeSpecs.entries()) {
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sc.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.1, seed: 80 + si })), 0.12, 0.26);
        const sm = makeMesh(`cliff_scree_rock_${si + 1}`, sGeo, matRock);
        sm.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        animGroup.add(sm);
    }

    const tuftCoords = [
        [-1.12 * S, L.plinthH - 0.02 * S, 0.92 * S],
        [0.98 * S, L.plinthH - 0.02 * S, 0.88 * S],
        [-0.25 * S, L.plinthH - 0.02 * S, -0.96 * S]
    ];
    for (const [ti, tp] of tuftCoords.entries()) {
        const tuft = makeGroundFoliageClump(`cliff_grass_tuft_${ti + 1}`, matGrassTuft, {
            blades: 7, width: 0.36 * S, height: 0.30 * S, tiltDeg: 24, shadow: false
        });
        tuft.position.set(tp[0], tp[1], tp[2]);
        animGroup.add(tuft);
    }

    // 8. Chiseled Trail Route Marker Stone + 512px Climbing Route Decal
    const markerStone = markNamedPart(makeMesh(
        'cliff_trail_marker',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 0.22 * S, 0.04 * S, 2, 2.4, 0.88), 0.12, 0.28),
        matHold
    ));
    markerStone.position.set(-1.38 * S, L.plinthH + 0.27 * S, 0.92 * S);
    markerStone.rotation.y = 0.26;
    animGroup.add(markerStone);

    const routeDecalMat = makeCanvasDecal('mat_cliff_route_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B424D';
        ctx2d.fillRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = '#E8DFCF';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        // Ascending route chevron + chalk marks
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 22;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.68);
        ctx2d.lineTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.72, h * 0.68);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLIMB V4', w * 0.5, h * 0.84, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.08 });
    mountSurfaceDecal('cliff_route_sign_decal', markerStone, routeDecalMat, [0.38 * S, 0.40 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 9. Optional Climbing Rigging: Belay Post, Iron Pitons, Draped Rope & Trail Lantern (Hero Asymmetry)
    if (hasClimbRigging) {
        const postX = 0.82 * S;
        const postBaseY = baseY + L.wallH * 0.90;
        const postH = 1.08 * S;
        const rPost = 0.095 * S;

        const belayPost = markNamedPart(makeMesh(
            'summit_belay_post',
            bakeConvexEdgeHighlight(makeRoundedBox(rPost * 2.0, postH, rPost * 2.0, 0.03 * S, 2, 2.4, 0.90), 0.10, 0.28),
            matTimber
        ));
        belayPost.position.set(postX, postBaseY + postH * 0.5, 0.16 * S);
        belayPost.rotation.z = -0.05;
        animGroup.add(belayPost);

        const postCollar = makeMesh(
            'summit_belay_collar',
            makeRoundedBox(rPost * 2.35, 0.14 * S, rPost * 2.35, 0.025 * S, 2, 2.5),
            matIron
        );
        postCollar.position.set(postX + 0.02 * S, postBaseY + postH * 0.56, 0.16 * S);
        animGroup.add(postCollar);

        // Asymmetric hanging trail lantern arm + chain + hooded lantern
        const armY = postBaseY + postH * 0.86;
        const lanternX = postX + 0.44 * S;
        const lanternZ = 0.24 * S;
        makeStrutBetween('summit_lantern_arm', [postX, armY, 0.16 * S], [lanternX, armY + 0.04 * S, lanternZ], 0.026 * S, matIron, {
            parent: animGroup, embed: 0.03 * S
        });
        makeStrutBetween('summit_lantern_chain', [lanternX, armY + 0.03 * S, lanternZ], [lanternX, armY - 0.20 * S, lanternZ], 0.012 * S, matIron, {
            parent: animGroup, embed: 0.015 * S
        });

        const lanternHood = makeMesh(
            'summit_lantern_hood',
            makeRoundedBox(0.24 * S, 0.09 * S, 0.24 * S, 0.025 * S, 2, 2.4, 0.55),
            matIron
        );
        lanternHood.position.set(lanternX, armY - 0.22 * S, lanternZ);
        const lanternCore = markNamedPart(makeMesh(
            'summit_lantern_glow',
            makeRoundedBox(0.15 * S, 0.20 * S, 0.15 * S, 0.03 * S, 2, 2.4),
            matGlow,
            false
        ));
        lanternCore.position.set(lanternX, armY - 0.34 * S, lanternZ);
        const lanternBase = makeMesh(
            'summit_lantern_base',
            makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 2, 2.5),
            matBrass
        );
        lanternBase.position.set(lanternX, armY - 0.46 * S, lanternZ);
        animGroup.add(lanternHood, lanternCore, lanternBase);

        // Iron pitons + carabiner rings driven into the +Z rock face
        const pitonCoords = [
            [0.70 * S, baseY + L.wallH * 0.86, 0.54 * S],
            [0.24 * S, baseY + L.wallH * 0.65, 0.64 * S],
            [-0.12 * S, baseY + L.wallH * 0.44, 0.70 * S],
            [0.34 * S, baseY + L.wallH * 0.22, 0.72 * S]
        ];
        const rPiton = 0.026 * S;
        const rRing = 0.055 * S;
        const pitonGeo = makeRoundedBox(rPiton * 2.0, rPiton * 2.0, 0.22 * S, 0.008 * S, 1, 2.5);
        const ringGeo = new THREE.TorusGeometry(rRing, 0.014 * S, 6, 12);
        for (const [pi, pp] of pitonCoords.entries()) {
            const spike = makeMesh(`climb_piton_${pi + 1}`, pitonGeo, matIron);
            spike.position.set(pp[0], pp[1], pp[2] - 0.06 * S);
            const ring = makeMesh(`climb_piton_ring_${pi + 1}`, ringGeo, matBrass);
            ring.position.set(pp[0], pp[1] - 0.03 * S, pp[2] + 0.04 * S);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(spike, ring);
        }
        pitonGeo.dispose();
        ringGeo.dispose();

        // Draped climbing rope threading from summit belay collar through pitons to plinth coil
        const rRope = 0.026 * S;
        const ropePts = [
            [postX + 0.02 * S, postBaseY + postH * 0.56, 0.26 * S],
            [0.70 * S, baseY + L.wallH * 0.86 - 0.04 * S, 0.58 * S],
            [0.44 * S, baseY + L.wallH * 0.75, 0.66 * S],
            [0.24 * S, baseY + L.wallH * 0.65 - 0.04 * S, 0.68 * S],
            [0.04 * S, baseY + L.wallH * 0.54, 0.74 * S],
            [-0.12 * S, baseY + L.wallH * 0.44 - 0.04 * S, 0.74 * S],
            [0.14 * S, baseY + L.wallH * 0.32, 0.78 * S],
            [0.34 * S, baseY + L.wallH * 0.22 - 0.04 * S, 0.76 * S],
            [0.54 * S, L.plinthH + 0.24 * S, 0.88 * S],
            [0.64 * S, L.plinthH + 0.06 * S, 0.94 * S]
        ];
        const ropeGeo = makeTaperedTube(ropePts, rRope, 32, 8, { profile: 'round', capEnds: true });
        const climbRope = markNamedPart(makeMesh('climb_rope_main', ropeGeo, matRope));
        animGroup.add(climbRope);

        // Coiled rope bundle resting cleanly on front-right plinth
        const coilGeo = new THREE.TorusGeometry(0.18 * S, 0.048 * S, 8, 16);
        const ropeCoil = makeMesh('climb_rope_coil', coilGeo, matRope);
        ropeCoil.position.set(0.66 * S, L.plinthH + 0.042 * S, 0.96 * S);
        ropeCoil.rotation.x = Math.PI * 0.5;
        animGroup.add(ropeCoil);
    }

    // 10. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.35 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0.06 * S, baseY + L.wallH * 0.92 + 0.18 * S, -0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0.16 * S, baseY + L.wallH * 0.55, L.wallD * 0.44], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinthBase, plinthCap], { name: 'col_cliff_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cliffCore, summitCap], { name: 'col_cliff_wall', type: 'box', parentNode: animGroup, layer: 'terrain' });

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