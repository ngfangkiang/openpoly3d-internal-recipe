// Asset: volcanic_arch | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted basalt volcanic arch diorama with magma fissures, basalt columns, rune stele, and optional obsidian crystals.
// Pass-through arch with 4-part analytical colliders, living magma pulse, and 5-tier PBR roughness ladder.

export const meta = {
    id: 'volcanic_arch',
    name: 'Volcanic Basalt Arch',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['natural_landmark', 'pass_through_arch', 'glowing_magma_veins', 'equippable_sockets'],
    sceneTags: ['volcanic', 'arch', 'basalt', 'lava', 'obsidian', 'biome', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_magma', options: ['basalt_magma', 'obsidian_violet', 'ash_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        archHeight: { type: 'number', group: 'proportion', default: 3.8, min: 3.0, max: 4.6, step: 0.4 },
        hasObsidianCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Basalt Magma Arch',
            values: { colorway: 'basalt_magma', accentColor: '', archSpan: 4.4, archHeight: 3.8, hasObsidianCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Cinder Bridge',
            values: { colorway: 'basalt_magma', accentColor: '', archSpan: 3.6, archHeight: 3.0, hasObsidianCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Rift Gate',
            values: { colorway: 'obsidian_violet', accentColor: '', archSpan: 5.2, archHeight: 4.6, hasObsidianCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Erupting Night Arch',
            values: { colorway: 'basalt_magma', accentColor: '#FF5E1A', archSpan: 4.8, archHeight: 4.2, hasObsidianCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sulfur Span',
            values: { colorway: 'ash_sulfur', accentColor: '#FFD02C', archSpan: 4.8, archHeight: 3.4, hasObsidianCrystals: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['magma_geyser_vent', 'obsidian_crystal_spire', 'basalt_stepping_stones', 'charred_ember_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_magma', 'obsidian_violet', 'ash_sulfur'], 'basalt_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.6, 5.2, 4.4);
    const archHeight = clamp(options.archHeight, 3.0, 4.6, 3.8);
    const hasObsidianCrystals = options.hasObsidianCrystals !== undefined ? Boolean(options.hasObsidianCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasObsidianCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        basalt_magma: {
            basalt: '#3A3E47',
            basaltLight: '#565C68',
            soil: '#2A282D',
            crust: '#6B4236',
            obsidian: '#1F1B2B',
            bronze: '#C48E44',
            glow: '#FF6B1A'
        },
        obsidian_violet: {
            basalt: '#2F2C3B',
            basaltLight: '#4C465E',
            soil: '#221E2A',
            crust: '#583A52',
            obsidian: '#2B1B42',
            bronze: '#B8955A',
            glow: '#D93BFF'
        },
        ash_sulfur: {
            basalt: '#4B4B48',
            basaltLight: '#6B6A62',
            soil: '#363430',
            crust: '#7A6B3A',
            obsidian: '#2A2C26',
            bronze: '#B5893D',
            glow: '#FFCC24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (archSpan + 2.3) * S,
        plinthH: 0.28 * S,
        plinthD: 3.6 * S,
        plinthTopW: (archSpan + 1.85) * S,
        plinthTopH: 0.14 * S,
        plinthTopD: 3.18 * S,
        spanHalf: (archSpan * 0.5) * S,
        archH: archHeight * S,
        pierRx: 0.62 * S,
        pierRz: 0.66 * S,
        crownX: 0.16 * S,
        crownZ: -0.06 * S,
        crownRx: 0.42 * S,
        crownRy: 0.44 * S,
        lavaBedW: 1.48 * S,
        lavaBedD: 2.94 * S,
        steleX: -(archSpan * 0.5 + 0.52) * S,
        steleZ: 0.96 * S,
        ventX: (archSpan * 0.5 + 0.36) * S,
        ventZ: -0.92 * S,
        hasObsidianCrystals
    });

    const groundTopY = L.plinthH + L.plinthTopH - 0.01 * S;
    const crownTopY = groundTopY + L.archH + L.crownRy * 0.85;
    const ventTopY = groundTopY + 0.54 * S;

    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm',
        aoBottom: 0.56
    });
    const matBasaltLight = makeMat('mat_volc_basalt_light', 'stone_mineral', {
        color: pal.basaltLight,
        roughness: 0.85,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'warm',
        aoBottom: 0.62
    });
    const matSoil = makeMat('mat_volc_soil', 'primary_surface', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.52
    });
    const matCrust = makeMat('mat_volc_crust', 'secondary_trim', {
        color: pal.crust,
        roughness: 0.76,
        metalness: 0.05,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'stone_mineral', {
        color: pal.obsidian,
        roughness: 0.14,
        metalness: 0.34,
        hdrMetalness: 0.58,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12
    });
    const matBronze = makeMat('mat_volc_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matMagma = makeMat('mat_volc_magma', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.42, pulseAmpRange: [0.84, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_basalt_light) matByName.mat_volc_basalt_light.color.set(p.basaltLight);
        if (matByName.mat_volc_soil) matByName.mat_volc_soil.color.set(p.soil);
        if (matByName.mat_volc_crust) matByName.mat_volc_crust.color.set(p.crust);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_bronze) matByName.mat_volc_bronze.color.set(p.bronze);
        if (matByName.mat_volc_magma) {
            matByName.mat_volc_magma.color.set(g);
            setDayEmissive(matByName.mat_volc_magma, g, 0.45);
            setNightEmissive(matByName.mat_volc_magma, g, 1.65);
        }
    });

    const hexPts = (radius, squashZ = 1.0) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius * squashZ]);
        }
        return pts;
    };

    const plinthBase = markNamedPart(makeMesh(
        'volc_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35, 0.94),
        matBasalt
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTop = markNamedPart(makeMesh(
        'volc_plinth_top',
        makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.06 * S, 2, 2.4, 0.96),
        matSoil
    ));
    plinthTop.position.set(0, L.plinthH + L.plinthTopH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthTop);

    const archProfile = [
        [-0.96, -0.58], [-0.42, -0.94], [0.46, -0.92], [0.98, -0.50],
        [0.92, 0.54], [0.38, 0.96], [-0.46, 0.92], [-0.94, 0.48]
    ];
    const archPath = [
        [-L.spanHalf, groundTopY - 0.14 * S, 0.04 * S],
        [-L.spanHalf * 0.94, groundTopY + L.archH * 0.34, 0.02 * S],
        [-L.spanHalf * 0.66, groundTopY + L.archH * 0.76, -0.02 * S],
        [L.crownX, groundTopY + L.archH, L.crownZ],
        [L.spanHalf * 0.62, groundTopY + L.archH * 0.78, -0.02 * S],
        [L.spanHalf * 0.92, groundTopY + L.archH * 0.36, 0.04 * S],
        [L.spanHalf, groundTopY - 0.14 * S, 0.06 * S]
    ];
    const archStations = [
        { t: 0.00, profile: archProfile, scaleX: L.pierRz * 1.12, scaleY: L.pierRx * 1.18, twistDeg: -6 },
        { t: 0.18, profile: archProfile, scaleX: L.pierRz * 0.94, scaleY: L.pierRx * 0.92, twistDeg: -2 },
        { t: 0.36, profile: archProfile, scaleX: L.pierRz * 0.76, scaleY: L.pierRx * 0.74, twistDeg: 4 },
        { t: 0.50, profile: archProfile, scaleX: L.crownRx * 1.24, scaleY: L.crownRy * 1.16, twistDeg: 8 },
        { t: 0.68, profile: archProfile, scaleX: L.pierRz * 0.78, scaleY: L.pierRx * 0.78, twistDeg: 3 },
        { t: 0.84, profile: archProfile, scaleX: L.pierRz * 0.96, scaleY: L.pierRx * 0.96, twistDeg: -3 },
        { t: 1.00, profile: archProfile, scaleX: L.pierRz * 1.16, scaleY: L.pierRx * 1.20, twistDeg: -7 }
    ];
    const archGeo = bakeConvexEdgeHighlight(makeLoftSurface(archPath, archStations, {
        tubularSeg: 28,
        radialSeg: 12,
        normalHint: [0, 0, 1],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    }));
    const archMain = markNamedPart(makeMesh('volc_arch_main', archGeo, matBasalt));
    animGroup.add(archMain);

    const buttressLGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.14 * S, 0.06 * S, 0], b: [0.16 * S, 1.15 * S, -0.04 * S], r: [0.56 * S, 0.36 * S] },
        { op: 'add', a: [-0.42 * S, 0.04 * S, 0.14 * S], b: [-0.18 * S, 0.72 * S, 0.04 * S], r: [0.38 * S, 0.24 * S] },
        { op: 'add', pos: [0.06 * S, 0.28 * S, -0.34 * S], r: 0.36 * S },
        { op: 'sub', pos: [-0.32 * S, 0.54 * S, 0.36 * S], r: 0.24 * S }
    ], { resolution: 16, blend: 0.22, noiseAmp: 0.032, noiseFreq: 2.6, seed: 101 })));
    const buttressL = markNamedPart(makeMesh('volc_buttress_l', buttressLGeo, matBasaltLight));
    buttressL.position.set(-L.spanHalf - 0.16 * S, groundTopY - 0.08 * S, 0.04 * S);
    animGroup.add(buttressL);

    const buttressRGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [0.16 * S, 0.06 * S, 0.02 * S], b: [-0.16 * S, 1.24 * S, -0.02 * S], r: [0.60 * S, 0.38 * S] },
        { op: 'add', a: [0.46 * S, 0.04 * S, -0.14 * S], b: [0.22 * S, 0.78 * S, -0.04 * S], r: [0.40 * S, 0.26 * S] },
        { op: 'add', pos: [-0.04 * S, 0.32 * S, 0.36 * S], r: 0.34 * S },
        { op: 'sub', pos: [0.34 * S, 0.62 * S, 0.32 * S], r: 0.24 * S }
    ], { resolution: 16, blend: 0.22, noiseAmp: 0.034, noiseFreq: 2.5, seed: 202 })));
    const buttressR = markNamedPart(makeMesh('volc_buttress_r', buttressRGeo, matBasaltLight));
    buttressR.position.set(L.spanHalf + 0.16 * S, groundTopY - 0.08 * S, 0.06 * S);
    animGroup.add(buttressR);

    const crownCrestGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.48 * S, 0.02 * S, 0.04 * S], b: [0.56 * S, 0.22 * S, -0.04 * S], r: [0.32 * S, 0.22 * S] },
        { op: 'add', pos: [0.24 * S, 0.28 * S, -0.06 * S], r: 0.30 * S },
        { op: 'sub', pos: [-0.12 * S, 0.26 * S, 0.28 * S], r: 0.20 * S }
    ], { resolution: 14, blend: 0.20, noiseAmp: 0.028, noiseFreq: 3.0, seed: 303 })));
    const crownCrest = markNamedPart(makeMesh('volc_crown_crest', crownCrestGeo, matBasaltLight));
    crownCrest.position.set(L.crownX + 0.34 * S, groundTopY + L.archH + 0.14 * S, L.crownZ);
    animGroup.add(crownCrest);

    const colSpecs = [
        { id: 'l1', x: -L.spanHalf - 0.64 * S, z: 0.18 * S, rCol: 0.24 * S, h: 1.42 * S, mat: matBasalt },
        { id: 'l2', x: -L.spanHalf - 0.42 * S, z: -0.56 * S, rCol: 0.26 * S, h: 1.76 * S, mat: matBasaltLight },
        { id: 'l3', x: -L.spanHalf + 0.46 * S, z: -0.68 * S, rCol: 0.20 * S, h: 0.94 * S, mat: matBasalt },
        { id: 'l4', x: -L.spanHalf - 0.68 * S, z: -0.34 * S, rCol: 0.19 * S, h: 0.86 * S, mat: matCrust },
        { id: 'r1', x: L.spanHalf + 0.62 * S, z: 0.36 * S, rCol: 0.25 * S, h: 1.56 * S, mat: matBasalt },
        { id: 'r2', x: L.spanHalf + 0.46 * S, z: 0.82 * S, rCol: 0.20 * S, h: 0.92 * S, mat: matBasaltLight },
        { id: 'r3', x: L.spanHalf - 0.50 * S, z: -0.66 * S, rCol: 0.21 * S, h: 1.06 * S, mat: matBasalt },
        { id: 'r4', x: L.spanHalf + 0.68 * S, z: -0.22 * S, rCol: 0.23 * S, h: 1.24 * S, mat: matCrust }
    ];
    for (const c of colSpecs) {
        const cx = clamp(c.x, -(L.plinthTopW * 0.5 - c.rCol - 0.05 * S), L.plinthTopW * 0.5 - c.rCol - 0.05 * S, c.x);
        const cz = clamp(c.z, -(L.plinthTopD * 0.5 - c.rCol - 0.05 * S), L.plinthTopD * 0.5 - c.rCol - 0.05 * S, c.z);
        const cGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(c.rCol), c.h, 0.025 * S, { axis: 'y', cornerRadius: 0.02 * S }));
        const colMesh = makeMesh(`volc_basalt_col_${c.id}`, cGeo, c.mat);
        colMesh.position.set(cx, groundTopY + c.h * 0.5 - 0.08 * S, cz);
        colMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(colMesh);
    }

    const lavaBed = markNamedPart(makeMesh(
        'volc_lava_crust_bed',
        makeRoundedBox(L.lavaBedW, 0.06 * S, L.lavaBedD, 0.02 * S, 2, 2.4),
        matCrust
    ));
    lavaBed.position.set(0, groundTopY + 0.02 * S, 0);
    animGroup.add(lavaBed);

    const magmaStreamPts = [
        [-0.14 * S, groundTopY + 0.062 * S, -L.lavaBedD * 0.44],
        [0.12 * S, groundTopY + 0.064 * S, -L.lavaBedD * 0.14],
        [-0.08 * S, groundTopY + 0.064 * S, L.lavaBedD * 0.16],
        [0.14 * S, groundTopY + 0.062 * S, L.lavaBedD * 0.44]
    ];
    const magmaStreamGeo = makeTaperedTube(magmaStreamPts, [0.34 * S, 0.44 * S, 0.40 * S, 0.30 * S], 20, 8, {
        profile: 'ribbon',
        normalHint: [0, 1, 0],
        aspect: 0.14,
        capEnds: true
    });
    const magmaStream = markNamedPart(makeMesh('volc_magma_stream', magmaStreamGeo, matMagma, false));
    animGroup.add(magmaStream);

    const veinLPts = [
        [-L.spanHalf + 0.42 * S, groundTopY + 0.08 * S, 0.24 * S],
        [-L.spanHalf + 0.34 * S, groundTopY + L.archH * 0.28, 0.38 * S],
        [-L.spanHalf * 0.72, groundTopY + L.archH * 0.62, 0.32 * S],
        [-L.spanHalf * 0.32, groundTopY + L.archH * 0.86, 0.20 * S]
    ];
    const veinL = makeMesh('volc_magma_vein_l', makeTaperedTube(veinLPts, [0.065 * S, 0.052 * S, 0.038 * S, 0.022 * S], 16, 6, { capEnds: true }), matMagma, false);
    animGroup.add(veinL);

    const veinRPts = [
        [L.spanHalf - 0.44 * S, groundTopY + 0.08 * S, -0.22 * S],
        [L.spanHalf - 0.36 * S, groundTopY + L.archH * 0.32, -0.36 * S],
        [L.spanHalf * 0.66, groundTopY + L.archH * 0.68, -0.30 * S],
        [L.crownX + 0.18 * S, groundTopY + L.archH * 0.90, -0.22 * S]
    ];
    const veinR = makeMesh('volc_magma_vein_r', makeTaperedTube(veinRPts, [0.068 * S, 0.050 * S, 0.036 * S, 0.020 * S], 16, 6, { capEnds: true }), matMagma, false);
    animGroup.add(veinR);

    const stepPositions = [
        { id: '1', x: -0.22 * S, z: 0.78 * S, rStep: 0.36 * S, rotY: 0.35 },
        { id: '2', x: 0.18 * S, z: 0.04 * S, rStep: 0.40 * S, rotY: -0.45 },
        { id: '3', x: -0.14 * S, z: -0.74 * S, rStep: 0.34 * S, rotY: 0.22 }
    ];
    for (const st of stepPositions) {
        const stGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(st.rStep, 0.82), 0.13 * S, 0.025 * S, { axis: 'y', cornerRadius: 0.03 * S }));
        const stMesh = makeMesh(`volc_step_stone_${st.id}`, stGeo, matBasaltLight);
        stMesh.position.set(st.x, groundTopY + 0.095 * S, st.z);
        stMesh.rotation.y = st.rotY;
        animGroup.add(stMesh);
    }

    const steleClampedX = clamp(L.steleX, -(L.plinthTopW * 0.5 - 0.34 * S), L.plinthTopW * 0.5 - 0.34 * S, L.steleX);
    const steleClampedZ = clamp(L.steleZ, -(L.plinthTopD * 0.5 - 0.30 * S), L.plinthTopD * 0.5 - 0.30 * S, L.steleZ);
    const stelePlinth = makeMesh('volc_stele_plinth', makeRoundedBox(0.62 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.4), matBasalt);
    stelePlinth.position.set(steleClampedX, groundTopY + 0.06 * S, steleClampedZ);
    animGroup.add(stelePlinth);

    const steleBody = markNamedPart(makeMesh('volc_rune_stele', makeRoundedBox(0.50 * S, 1.06 * S, 0.28 * S, 0.04 * S, 2, 2.45, 0.86), matBasaltLight));
    steleBody.position.set(steleClampedX, groundTopY + 0.12 * S + 0.53 * S, steleClampedZ);
    animGroup.add(steleBody);

    const steleNiche = makeMesh('volc_stele_niche', makeRecessedPanel(0.36 * S, 0.54 * S, 0.10 * S, 0.04 * S, 0.05 * S, 0.012 * S), matBasalt);
    steleNiche.position.set(steleClampedX, groundTopY + 0.72 * S, steleClampedZ + 0.145 * S);
    animGroup.add(steleNiche);

    const runeDecalMat = makeCanvasDecal('mat_volc_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: '#231D24', primaryColor: glowHex, accentColor: '#FFD685' });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
    }, {
        width: 512,
        height: 512,
        roughness: 0.34,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('volc_stele_rune_decal', steleNiche, runeDecalMat, [0.24 * S, 0.40 * S], {
        face: '+z',
        insideRecess: true,
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const ventClampedX = clamp(L.ventX, -(L.plinthTopW * 0.5 - 0.44 * S), L.plinthTopW * 0.5 - 0.44 * S, L.ventX);
    const ventClampedZ = clamp(L.ventZ, -(L.plinthTopD * 0.5 - 0.44 * S), L.plinthTopD * 0.5 - 0.44 * S, L.ventZ);
    const ventProfile = [
        [0, 0],
        [0.44 * S, 0],
        [0.38 * S, 0.18 * S],
        [0.30 * S, 0.42 * S],
        [0.24 * S, 0.52 * S],
        [0.16 * S, 0.52 * S],
        [0.14 * S, 0.38 * S],
        [0, 0.36 * S]
    ];
    const ventCone = markNamedPart(makeMesh('volc_back_vent_cone', makeLatheProfile(ventProfile, 12, null, 35), matCrust));
    ventCone.position.set(ventClampedX, groundTopY - 0.04 * S, ventClampedZ);
    animGroup.add(ventCone);

    const ventCore = makeMesh('volc_back_vent_core', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0 }), matMagma, false);
    ventCore.position.set(ventClampedX, groundTopY + 0.40 * S, ventClampedZ);
    animGroup.add(ventCore);

    const boulderGeo1 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 41 })));
    const crownBoulder = makeMesh('volc_crown_boulder', boulderGeo1, matBasalt);
    crownBoulder.position.set(L.crownX - 0.58 * S, groundTopY + L.archH + 0.14 * S, L.crownZ + 0.06 * S);
    crownBoulder.rotation.set(0.12, 0.55, -0.18);
    animGroup.add(crownBoulder);

    const scatterBoulders = [
        { id: '1', x: -L.spanHalf + 0.62 * S, z: 1.02 * S, sc: 0.72 },
        { id: '2', x: L.spanHalf - 0.68 * S, z: 1.08 * S, sc: 0.85 },
        { id: '3', x: -0.74 * S, z: -1.16 * S, sc: 0.68 }
    ];
    for (const b of scatterBoulders) {
        const bx = clamp(b.x, -(L.plinthTopW * 0.5 - 0.28 * S), L.plinthTopW * 0.5 - 0.28 * S, b.x);
        const bz = clamp(b.z, -(L.plinthTopD * 0.5 - 0.28 * S), L.plinthTopD * 0.5 - 0.28 * S, b.z);
        const bm = makeMesh(`volc_scatter_rock_${b.id}`, boulderGeo1, matBasaltLight);
        bm.position.set(bx, groundTopY + 0.10 * S * b.sc, bz);
        bm.scale.set(b.sc, b.sc * 0.85, b.sc * 1.1);
        bm.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        animGroup.add(bm);
    }

    if (L.hasObsidianCrystals) {
        const crystalProfile = (rCrys, hCrys) => [
            [0, 0],
            [rCrys, 0.04 * hCrys],
            [rCrys * 0.88, 0.72 * hCrys],
            [0, hCrys]
        ];
        const crystalSpecs = [
            { id: 'l1', pos: [-L.spanHalf - 0.44 * S, groundTopY + 0.52 * S, 0.56 * S], rC: 0.16 * S, hC: 1.08 * S, rot: [0.34, 0.4, 0.36] },
            { id: 'l2', pos: [-L.spanHalf - 0.28 * S, groundTopY + 0.42 * S, 0.68 * S], rC: 0.11 * S, hC: 0.72 * S, rot: [0.48, -0.3, 0.22] },
            { id: 'r1', pos: [L.spanHalf + 0.46 * S, groundTopY + 0.60 * S, -0.58 * S], rC: 0.17 * S, hC: 1.16 * S, rot: [-0.30, 0.6, -0.38] },
            { id: 'r2', pos: [L.spanHalf + 0.24 * S, groundTopY + 0.48 * S, -0.72 * S], rC: 0.12 * S, hC: 0.78 * S, rot: [-0.46, 0.2, -0.18] },
            { id: 'c1', pos: [L.crownX - 0.26 * S, groundTopY + L.archH + 0.22 * S, L.crownZ - 0.04 * S], rC: 0.15 * S, hC: 0.96 * S, rot: [-0.14, 0.3, 0.24] },
            { id: 'c2', pos: [L.crownX - 0.04 * S, groundTopY + L.archH + 0.24 * S, L.crownZ + 0.12 * S], rC: 0.11 * S, hC: 0.68 * S, rot: [0.22, -0.4, -0.16] }
        ];
        for (const cr of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile(cr.rC, cr.hC), 6, null, 45)));
            const cMesh = makeMesh(`volc_obsidian_crystal_${cr.id}`, cGeo, matObsidian);
            cMesh.position.set(cr.pos[0], cr.pos[1], cr.pos[2]);
            cMesh.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
            animGroup.add(cMesh);
        }

        const keyAnchorY = groundTopY + L.archH - L.crownRy * 0.92;
        const bracketMesh = markNamedPart(makeMesh('volc_censer_bracket', makeRoundedBox(0.34 * S, 0.14 * S, 0.26 * S, 0.03 * S, 2, 2.5), matBronze));
        bracketMesh.position.set(L.crownX, keyAnchorY + 0.04 * S, L.crownZ);
        animGroup.add(bracketMesh);

        const censerY = keyAnchorY - 0.44 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `volc_censer_chain_${sgn > 0 ? 'l' : 'r'}`,
                [L.crownX + sgn * 0.11 * S, keyAnchorY, L.crownZ],
                [L.crownX + sgn * 0.16 * S, censerY + 0.06 * S, L.crownZ],
                0.016 * S,
                matBronze,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        const censerProfile = [
            [0, -0.16 * S],
            [0.08 * S, -0.14 * S],
            [0.22 * S, -0.02 * S],
            [0.24 * S, 0.08 * S],
            [0.18 * S, 0.08 * S],
            [0.14 * S, 0.0],
            [0, -0.02 * S]
        ];
        const censerBowl = markNamedPart(makeMesh('volc_hanging_censer', makeLatheProfile(censerProfile, 12, null, 35), matBronze));
        censerBowl.position.set(L.crownX, censerY, L.crownZ);
        animGroup.add(censerBowl);

        const censerEmber = makeMesh('volc_censer_ember', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 }), matMagma, false);
        censerEmber.position.set(L.crownX, censerY + 0.04 * S, L.crownZ);
        animGroup.add(censerEmber);
    }

    addSocket('front_entry', animGroup, [0, groundTopY + 0.05 * S, L.plinthTopD * 0.46], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.crownX, crownTopY, L.crownZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [ventClampedX, ventTopY, ventClampedZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_volc_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, groundTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, groundTopY * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_volc_pier_l',
        type: 'box',
        parentNode: animGroup,
        center: [-L.spanHalf - 0.12 * S, groundTopY + L.archH * 0.42, 0],
        halfExtents: [L.pierRx * 1.35, L.archH * 0.44, L.pierRz * 1.4],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_volc_pier_r',
        type: 'box',
        parentNode: animGroup,
        center: [L.spanHalf + 0.12 * S, groundTopY + L.archH * 0.42, 0],
        halfExtents: [L.pierRx * 1.35, L.archH * 0.44, L.pierRz * 1.4],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_volc_lintel',
        type: 'box',
        parentNode: animGroup,
        center: [L.crownX * 0.5, groundTopY + L.archH * 0.88, L.crownZ],
        halfExtents: [L.spanHalf * 0.92, L.crownRy * 1.25, L.pierRz * 1.05],
        layer: 'architecture'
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