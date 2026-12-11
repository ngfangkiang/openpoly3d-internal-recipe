// Asset: cooling_magma_crust | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted fractured basalt plates over glowing magma fissures with ropy pahoehoe coils, fumarole vent, and obsidian shards.

export const meta = {
    id: 'cooling_magma_crust',
    name: 'Cooling Magma Crust',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_hazard', 'emissive_fissures', 'diorama_scatter'],
    sceneTags: ['volcanic', 'magma', 'lava', 'basalt', 'crust', 'rock', 'biome_rock_scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_ember', options: ['basalt_ember', 'obsidian_crimson', 'sulfur_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crustSpread: { type: 'number', group: 'proportion', default: 2.2, min: 1.7, max: 2.8, step: 0.1 },
        plateElevation: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.72, step: 0.04 },
        hasVentAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Basalt Ember Crust',
            values: { colorway: 'basalt_ember', accentColor: '', crustSpread: 2.2, plateElevation: 0.52, hasVentAndCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lava Slab',
            values: { colorway: 'basalt_ember', accentColor: '', crustSpread: 1.7, plateElevation: 0.36, hasVentAndCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Caldera',
            values: { colorway: 'obsidian_crimson', accentColor: '', crustSpread: 2.8, plateElevation: 0.72, hasVentAndCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Glowing Night Fissure',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF5A1F', crustSpread: 2.3, plateElevation: 0.56, hasVentAndCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sulfur Shelf',
            values: { colorway: 'sulfur_ash', accentColor: '#FFB020', crustSpread: 2.5, plateElevation: 0.44, hasVentAndCrystals: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['obsidian_basalt_spire', 'volcanic_fumarole_vent', 'molten_lava_pool', 'charred_ash_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_ember', 'obsidian_crimson', 'sulfur_ash'], 'basalt_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crustSpread = clamp(options.crustSpread, 1.7, 2.8, 2.2);
    const plateElevation = clamp(options.plateElevation, 0.36, 0.72, 0.52);
    const hasVentAndCrystals = options.hasVentAndCrystals !== undefined ? Boolean(options.hasVentAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, crustSpread, plateElevation, hasVentAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        basalt_ember: {
            basalt: '#353942', ash: '#4D4B52', obsidian: '#1E1B24',
            slag: '#5D5663', sulfur: '#C9963B', glow: '#FF6A1A'
        },
        obsidian_crimson: {
            basalt: '#2A2733', ash: '#3E3845', obsidian: '#15121C',
            slag: '#564758', sulfur: '#B85A3A', glow: '#FF3D2E'
        },
        sulfur_ash: {
            basalt: '#464549', ash: '#635D58', obsidian: '#262329',
            slag: '#736A5E', sulfur: '#D8B442', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spread = crustSpread * S;
    const elev = plateElevation * S;
    const L = strictLayout({
        S,
        spread,
        rShelf: spread * 0.48,
        baseH: Math.max(0.18 * S, elev * 0.46),
        fissureY: Math.max(0.14 * S, elev * 0.38),
        elev,
        ventX: -spread * 0.24,
        ventZ: -spread * 0.18,
        ventH: elev * 0.92 + 0.26 * S,
        rVentBase: 0.24 * S,
        crystalX: spread * 0.26,
        crystalZ: spread * 0.14,
        blisterX: spread * 0.20,
        blisterZ: -spread * 0.22,
        centerTopY: elev + 0.12 * S,
        hasVentAndCrystals
    });

    const matBasalt = makeMat('mat_crust_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matAsh = makeMat('mat_crust_ash', 'primary_surface', {
        color: pal.ash, roughness: 0.91, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_crust_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.18,
        hdrMetalness: 0.46, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matSlag = makeMat('mat_crust_slag', 'metal_hardware', {
        color: pal.slag, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84
    });
    const matSulfur = makeMat('mat_crust_sulfur', 'cloth_accent', {
        color: pal.sulfur, roughness: 0.78, metalness: 0.03, microKind: 'stone'
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.95 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.95,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crust_basalt) matByName.mat_crust_basalt.color.set(p.basalt);
        if (matByName.mat_crust_ash) matByName.mat_crust_ash.color.set(p.ash);
        if (matByName.mat_crust_obsidian) matByName.mat_crust_obsidian.color.set(p.obsidian);
        if (matByName.mat_crust_slag) matByName.mat_crust_slag.color.set(p.slag);
        if (matByName.mat_crust_sulfur) matByName.mat_crust_sulfur.color.set(p.sulfur);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(g);
            setDayEmissive(matByName.mat_magma_core, g, 0.85);
            setNightEmissive(matByName.mat_magma_core, g, 1.95);
        }
    });

    const subBaseGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.baseH * 0.50, 0], rx: L.rShelf * 0.96, ry: L.baseH * 0.54, rz: L.rShelf * 0.88 },
        { op: 'add', pos: [L.rShelf * 0.42, L.baseH * 0.44, L.rShelf * 0.24], rx: L.rShelf * 0.52, ry: L.baseH * 0.46, rz: L.rShelf * 0.48 },
        { op: 'add', pos: [-L.rShelf * 0.40, L.baseH * 0.46, -L.rShelf * 0.22], rx: L.rShelf * 0.54, ry: L.baseH * 0.48, rz: L.rShelf * 0.50 },
        { op: 'add', pos: [-L.rShelf * 0.34, L.baseH * 0.42, L.rShelf * 0.32], rx: L.rShelf * 0.46, ry: L.baseH * 0.44, rz: L.rShelf * 0.44 },
        { op: 'add', pos: [L.rShelf * 0.32, L.baseH * 0.44, -L.rShelf * 0.34], rx: L.rShelf * 0.48, ry: L.baseH * 0.44, rz: L.rShelf * 0.42 }
    ], { resolution: 18, blend: 0.16 * S, noiseAmp: 0.025 * S, noiseFreq: 3.1, creaseAO: 0.24, seed: 41 });
    const subBase = markNamedPart(makeMesh('magma_sub_base', subBaseGeo, matAsh));
    animGroup.add(subBase);

    const fissureGeo = makeSmoothBlob(L.rShelf * 0.70, {
        wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.6,
        scaleX: 1.04, scaleY: (L.fissureY * 0.52) / (L.rShelf * 0.70), scaleZ: 0.96, seed: 17
    });
    const fissureBed = markNamedPart(makeMesh('magma_fissure_bed', fissureGeo, matMagma, false));
    fissureBed.position.set(0, L.fissureY * 0.74, 0);
    animGroup.add(fissureBed);

    const plateDefs = [
        {
            name: 'crust_plate_front_hero',
            pos: [-L.rShelf * 0.30, L.fissureY + L.elev * 0.36, L.rShelf * 0.30],
            h: L.elev * 0.62,
            tilt: [0.055, 0.04, -0.045],
            mat: matBasalt,
            pts: [[-0.44, -0.34], [0.32, -0.38], [0.46, -0.04], [0.28, 0.36], [-0.26, 0.40], [-0.48, 0.08]]
        },
        {
            name: 'crust_plate_east_ridge',
            pos: [L.rShelf * 0.36, L.fissureY + L.elev * 0.42, L.rShelf * 0.18],
            h: L.elev * 0.68,
            tilt: [-0.04, -0.03, 0.06],
            mat: matBasalt,
            pts: [[-0.36, -0.34], [0.34, -0.30], [0.46, 0.12], [0.18, 0.40], [-0.30, 0.32], [-0.42, -0.02]]
        },
        {
            name: 'crust_plate_west_shelf',
            pos: [-L.rShelf * 0.38, L.fissureY + L.elev * 0.46, -L.rShelf * 0.24],
            h: L.elev * 0.74,
            tilt: [-0.05, 0.02, -0.05],
            mat: matBasalt,
            pts: [[-0.44, -0.36], [0.30, -0.40], [0.44, -0.06], [0.32, 0.32], [-0.28, 0.38], [-0.46, 0.06]]
        },
        {
            name: 'crust_plate_back_right',
            pos: [L.rShelf * 0.28, L.fissureY + L.elev * 0.38, -L.rShelf * 0.34],
            h: L.elev * 0.64,
            tilt: [0.045, -0.05, 0.05],
            mat: matBasalt,
            pts: [[-0.38, -0.32], [0.26, -0.38], [0.44, 0.02], [0.26, 0.34], [-0.24, 0.32], [-0.42, -0.04]]
        },
        {
            name: 'crust_plate_north_lip',
            pos: [L.rShelf * 0.10, L.fissureY + L.elev * 0.28, L.rShelf * 0.56],
            h: L.elev * 0.48,
            tilt: [0.09, 0.02, 0.02],
            mat: matAsh,
            pts: [[-0.30, -0.22], [0.32, -0.20], [0.38, 0.08], [0.14, 0.26], [-0.24, 0.22]]
        },
        {
            name: 'crust_plate_center_keystone',
            pos: [0.02 * S, L.fissureY + L.elev * 0.52, -0.02 * S],
            h: L.elev * 0.56,
            tilt: [0.08, 0.12, -0.06],
            mat: matBasalt,
            pts: [[-0.24, -0.22], [0.22, -0.26], [0.30, 0.06], [0.10, 0.28], [-0.22, 0.20]]
        }
    ];

    let frontHeroSlab = null;
    for (const def of plateDefs) {
        const scaledPts = def.pts.map(([px, pz]) => [px * L.rShelf * 0.88, pz * L.rShelf * 0.88]);
        const pGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(scaledPts, def.h, 0.042 * S, {
                axis: 'y', cornerRadius: 0.075 * S, bevelSegments: 2
            })
        );
        const plateMesh = markNamedPart(makeMesh(def.name, pGeo, def.mat));
        const safeY = Math.max(def.h * 0.5 + 0.04 * S, def.pos[1]);
        plateMesh.position.set(def.pos[0], safeY, def.pos[2]);
        plateMesh.rotation.set(
            def.tilt[0] + (rand() - 0.5) * 0.03,
            def.tilt[1] + (rand() - 0.5) * 0.06,
            def.tilt[2] + (rand() - 0.5) * 0.03
        );
        animGroup.add(plateMesh);
        if (def.name === 'crust_plate_front_hero') frontHeroSlab = plateMesh;
    }

    const ropeDefs = [
        {
            name: 'pahoehoe_coil_front',
            mat: matObsidian,
            pts: [
                [-L.rShelf * 0.44, L.fissureY + L.elev * 0.48, L.rShelf * 0.10],
                [-L.rShelf * 0.22, L.fissureY + L.elev * 0.62, L.rShelf * 0.04],
                [0.02 * S, L.fissureY + L.elev * 0.56, L.rShelf * 0.24],
                [L.rShelf * 0.24, L.fissureY + L.elev * 0.48, L.rShelf * 0.34]
            ],
            radii: [0.055 * S, 0.078 * S, 0.068 * S, 0.046 * S]
        },
        {
            name: 'pahoehoe_coil_back',
            mat: matObsidian,
            pts: [
                [-L.rShelf * 0.26, L.fissureY + L.elev * 0.52, -L.rShelf * 0.42],
                [-L.rShelf * 0.02, L.fissureY + L.elev * 0.64, -L.rShelf * 0.30],
                [L.rShelf * 0.22, L.fissureY + L.elev * 0.54, -L.rShelf * 0.14],
                [L.rShelf * 0.42, L.fissureY + L.elev * 0.46, -L.rShelf * 0.04]
            ],
            radii: [0.052 * S, 0.074 * S, 0.064 * S, 0.044 * S]
        },
        {
            name: 'pahoehoe_coil_east',
            mat: matBasalt,
            pts: [
                [L.rShelf * 0.18, L.fissureY + L.elev * 0.48, L.rShelf * 0.46],
                [L.rShelf * 0.42, L.fissureY + L.elev * 0.54, L.rShelf * 0.34],
                [L.rShelf * 0.52, L.fissureY + L.elev * 0.44, L.rShelf * 0.08]
            ],
            radii: [0.05 * S, 0.068 * S, 0.046 * S]
        },
        {
            name: 'pahoehoe_coil_west',
            mat: matBasalt,
            pts: [
                [-L.rShelf * 0.56, L.fissureY + L.elev * 0.44, L.rShelf * 0.14],
                [-L.rShelf * 0.46, L.fissureY + L.elev * 0.56, -L.rShelf * 0.06],
                [-L.rShelf * 0.32, L.fissureY + L.elev * 0.52, -L.rShelf * 0.28]
            ],
            radii: [0.046 * S, 0.066 * S, 0.052 * S]
        }
    ];
    for (const r of ropeDefs) {
        const ropeGeo = makeTaperedTube(r.pts, r.radii, 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
        animGroup.add(makeMesh(r.name, ropeGeo, r.mat));
    }

    const rivuletDefs = [
        [
            [-L.rShelf * 0.06, L.fissureY + 0.03 * S, L.rShelf * 0.44],
            [-L.rShelf * 0.02, L.fissureY + 0.05 * S, L.rShelf * 0.18],
            [L.rShelf * 0.14, L.fissureY + 0.04 * S, -L.rShelf * 0.08]
        ],
        [
            [-L.rShelf * 0.42, L.fissureY + 0.03 * S, -L.rShelf * 0.04],
            [-L.rShelf * 0.14, L.fissureY + 0.05 * S, -L.rShelf * 0.06],
            [L.rShelf * 0.04, L.fissureY + 0.04 * S, -L.rShelf * 0.36]
        ],
        [
            [L.rShelf * 0.42, L.fissureY + 0.03 * S, -L.rShelf * 0.10],
            [L.rShelf * 0.20, L.fissureY + 0.05 * S, L.rShelf * 0.04],
            [L.rShelf * 0.12, L.fissureY + 0.04 * S, L.rShelf * 0.32]
        ]
    ];
    for (const [ri, rPts] of rivuletDefs.entries()) {
        const rivGeo = makeTaperedTube(rPts, [0.024 * S, 0.042 * S, 0.022 * S], 10, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`magma_rivulet_${ri + 1}`, rivGeo, matMagma, false));
    }

    const slagRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.085 * S, 0.11 * S, 0.025 * S, 2, 2.4));
    for (const [si, sx, sy, sz, sry] of [
        [1, -L.rShelf * 0.16, L.fissureY + L.elev * 0.62, L.rShelf * 0.36, 0.34],
        [2, L.rShelf * 0.34, L.fissureY + L.elev * 0.68, L.rShelf * 0.08, -0.78],
        [3, -L.rShelf * 0.22, L.fissureY + L.elev * 0.72, -L.rShelf * 0.34, 0.52]
    ]) {
        const rib = makeMesh(`slag_rim_rib_${si}`, slagRibGeo, matSlag);
        rib.position.set(sx, sy, sz);
        rib.rotation.set((rand() - 0.5) * 0.08, sry, (rand() - 0.5) * 0.08);
        animGroup.add(rib);
    }
    slagRibGeo.dispose();

    const cobbleSpecs = [
        { x: -L.rShelf * 0.72, z: L.rShelf * 0.22, r: 0.13 * S, mat: matBasalt },
        { x: -L.rShelf * 0.52, z: L.rShelf * 0.62, r: 0.10 * S, mat: matSlag },
        { x: L.rShelf * 0.62, z: L.rShelf * 0.44, r: 0.12 * S, mat: matBasalt },
        { x: L.rShelf * 0.70, z: -L.rShelf * 0.24, r: 0.11 * S, mat: matObsidian },
        { x: -L.rShelf * 0.18, z: -L.rShelf * 0.68, r: 0.13 * S, mat: matBasalt },
        { x: -L.rShelf * 0.68, z: -L.rShelf * 0.36, r: 0.10 * S, mat: matSlag }
    ];
    for (const [ci, c] of cobbleSpecs.entries()) {
        const rawCobble = makeSmoothBlob(c.r, {
            wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.4,
            scaleX: 1.24, scaleY: 0.74, scaleZ: 1.08, seed: 30 + ci * 7
        });
        const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(rawCobble));
        const cobble = makeMesh(`basalt_cobble_${ci + 1}`, cobbleGeo, c.mat);
        cobble.position.set(c.x, Math.max(c.r * 0.65, L.baseH * 0.54), c.z);
        cobble.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
        animGroup.add(cobble);
    }

    const crackDecalMat = makeCanvasDecal('mat_crust_thermal_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        const bg = ctx2d.createRadialGradient(cx, cy, w * 0.04, cx, cy, w * 0.46);
        bg.addColorStop(0, 'rgba(38, 34, 42, 0.86)');
        bg.addColorStop(0.75, 'rgba(53, 57, 66, 0.52)');
        bg.addColorStop(1, 'rgba(53, 57, 66, 0)');
        ctx2d.fillStyle = bg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();

        const crackAngles = [0.25, 1.32, 2.38, 3.62, 4.78, 5.56];
        for (const ang of crackAngles) {
            ctx2d.strokeStyle = 'rgba(255, 118, 36, 0.68)';
            ctx2d.lineWidth = w * 0.024;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            const midR = w * 0.20, endR = w * 0.39;
            ctx2d.lineTo(cx + Math.cos(ang + 0.14) * midR, cy + Math.sin(ang + 0.14) * midR);
            ctx2d.lineTo(cx + Math.cos(ang - 0.06) * endR, cy + Math.sin(ang - 0.06) * endR);
            ctx2d.stroke();

            ctx2d.strokeStyle = 'rgba(22, 18, 26, 0.90)';
            ctx2d.lineWidth = w * 0.012;
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(255, 154, 54, 0.78)';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.042, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true,
        roughness: 0.74, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    if (frontHeroSlab) {
        mountSurfaceDecal('crust_thermal_crack_decal', frontHeroSlab, crackDecalMat, [0.46 * S, 0.46 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }

    let ventMesh = null;
    if (L.hasVentAndCrystals) {
        const ventBaseY = L.fissureY + L.elev * 0.50;
        const ventGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.02 * S, L.ventH * 0.62, -0.02 * S], r0: L.rVentBase, r1: L.rVentBase * 0.56 },
            { op: 'add', pos: [-0.07 * S, L.ventH * 0.20, 0.06 * S], rx: 0.15 * S, ry: 0.16 * S, rz: 0.14 * S },
            { op: 'add', pos: [0.08 * S, L.ventH * 0.16, -0.06 * S], rx: 0.14 * S, ry: 0.14 * S, rz: 0.14 * S },
            { op: 'sub', pos: [0.02 * S, L.ventH * 0.68, -0.02 * S], r: L.rVentBase * 0.42 }
        ], { resolution: 16, blend: 0.09 * S, noiseAmp: 0.018 * S, noiseFreq: 4.0, creaseAO: 0.28, seed: 83 });
        ventMesh = markNamedPart(makeMesh('fumarole_vent_chimney', ventGeo, matBasalt));
        ventMesh.position.set(L.ventX, ventBaseY, L.ventZ);
        animGroup.add(ventMesh);

        const throatGeo = makeSmoothBlob(L.rVentBase * 0.34, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 0.62, seed: 91 });
        const ventThroat = makeMesh('fumarole_magma_throat', throatGeo, matMagma, false);
        ventThroat.position.set(L.ventX + 0.02 * S, ventBaseY + L.ventH * 0.52, L.ventZ - 0.02 * S);
        animGroup.add(ventThroat);

        const collarPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const rC = L.rVentBase * 0.52;
            collarPts.push([
                L.ventX + 0.02 * S + Math.cos(a) * rC,
                ventBaseY + L.ventH * 0.60 + Math.sin(a * 3) * 0.015 * S,
                L.ventZ - 0.02 * S + Math.sin(a) * rC
            ]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.036 * S, 16, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh('fumarole_sulfur_collar', collarGeo, matSulfur));

        const shardSpecs = [
            { dx: 0, dz: 0, h: 0.44 * S, rShard: 0.088 * S, rx: 0.14, rz: -0.18 },
            { dx: 0.10 * S, dz: -0.06 * S, h: 0.32 * S, rShard: 0.068 * S, rx: -0.24, rz: -0.30 },
            { dx: -0.08 * S, dz: 0.08 * S, h: 0.28 * S, rShard: 0.062 * S, rx: 0.28, rz: 0.22 },
            { dx: 0.05 * S, dz: 0.11 * S, h: 0.22 * S, rShard: 0.050 * S, rx: 0.36, rz: -0.12 }
        ];
        const shardBaseY = L.fissureY + L.elev * 0.54;
        for (const [ki, sh] of shardSpecs.entries()) {
            const rawShard = makeLatheProfile([
                [0, 0],
                [sh.rShard * 0.92, 0.02 * S],
                [sh.rShard, sh.h * 0.38],
                [sh.rShard * 0.72, sh.h * 0.78],
                [0, sh.h]
            ], 6);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard));
            const shard = markNamedPart(makeMesh(`obsidian_crystal_${ki + 1}`, shardGeo, matObsidian));
            shard.position.set(L.crystalX + sh.dx, shardBaseY, L.crystalZ + sh.dz);
            shard.rotation.set(sh.rx, ki * 1.15, sh.rz);
            animGroup.add(shard);
        }

        const blisterGeo = makeSmoothBlob(0.18 * S, {
            wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.8, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.05, seed: 64
        });
        const blister = markNamedPart(makeMesh('cooling_gas_blister', blisterGeo, matSlag));
        blister.position.set(L.blisterX, L.fissureY + L.elev * 0.56, L.blisterZ);
        animGroup.add(blister);

        const blisterRimPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            blisterRimPts.push([
                L.blisterX + Math.cos(a) * 0.18 * S,
                L.fissureY + L.elev * 0.52,
                L.blisterZ + Math.sin(a) * 0.16 * S
            ]);
        }
        const blisterRimGeo = makeTaperedTube(blisterRimPts, 0.032 * S, 14, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh('blister_obsidian_ring', blisterRimGeo, matObsidian));
    }

    addSocket('tile_center', animGroup, [0, L.centerTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.baseH * 0.65, L.rShelf * 0.94], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });
    if (L.hasVentAndCrystals) {
        addSocket('vfx_exhaust', animGroup, [L.ventX + 0.02 * S, L.fissureY + L.elev * 0.50 + L.ventH * 0.68, L.ventZ - 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider(animGroup, { name: 'col_magma_crust_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (ventMesh) {
        addAutoCollider(ventMesh, { name: 'col_magma_fumarole_vent', type: 'capsule', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}