// Asset: modular_lava_cavern_floor | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (water_floor_channel) | Rig: static_diorama | Pivot: top-center (y=0, 2.000m locked grid)
// Recessed scrolling molten lava fissure flanked by sculpted basalt banks, flagstones, optional grate/arch bridge, and volcanic props.

export const meta = {
    id: 'modular_lava_cavern_floor',
    name: 'Modular Lava Cavern Floor',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'lava_hazard_channel', 'walkable_bridge'],
    sceneTags: ['lava', 'cavern', 'floor', 'modular', 'volcanic', 'mining', 'basalt', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_basalt', options: ['magma_basalt', 'obsidian_forge', 'sulfur_vent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 0.66, min: 0.48, max: 0.88, step: 0.08 },
        slabThickness: { type: 'number', group: 'proportion', default: 0.40, min: 0.28, max: 0.56, step: 0.04 },
        bridgeStyle: { type: 'select', group: 'structure', default: 'iron_grate', options: ['none', 'iron_grate', 'basalt_arch'] },
        hasEdgeProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Magma Grate Crossing',
            values: { colorway: 'magma_basalt', accentColor: '', channelWidth: 0.66, slabThickness: 0.40, bridgeStyle: 'iron_grate', hasEdgeProps: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Bare Fissure',
            values: { colorway: 'magma_basalt', accentColor: '', channelWidth: 0.48, slabThickness: 0.28, bridgeStyle: 'none', hasEdgeProps: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Obsidian Forge Span',
            values: { colorway: 'obsidian_forge', accentColor: '', channelWidth: 0.88, slabThickness: 0.56, bridgeStyle: 'iron_grate', hasEdgeProps: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Night Cavern',
            values: { colorway: 'magma_basalt', accentColor: '#FF5A1F', channelWidth: 0.72, slabThickness: 0.44, bridgeStyle: 'iron_grate', hasEdgeProps: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sulfur Basalt Arch',
            values: { colorway: 'sulfur_vent', accentColor: '#FFB81C', channelWidth: 0.64, slabThickness: 0.48, bridgeStyle: 'basalt_arch', hasEdgeProps: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'modular_cavern_pillar', 'volcanic_ore_vein'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_basalt', 'obsidian_forge', 'sulfur_vent'], 'magma_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.48, 0.88, 0.66);
    const slabThickness = clamp(options.slabThickness, 0.28, 0.56, 0.40);
    const bridgeStyle = pick(options.bridgeStyle, ['none', 'iron_grate', 'basalt_arch'], 'iron_grate');
    const hasEdgeProps = options.hasEdgeProps !== undefined ? Boolean(options.hasEdgeProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, slabThickness, bridgeStyle, hasEdgeProps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        magma_basalt: {
            basalt: '#464A54', basaltDark: '#30333B', crust: '#25272E',
            obsidian: '#2B2338', iron: '#444A54', brass: '#C88F3E',
            lava: '#FF6B1A', lavaRamp: ['#2A1008', '#8C1D04', '#E84E0F', '#FFAE2B'],
            hazardBg: '#2A2D34', hazardStripe: '#E8A825'
        },
        obsidian_forge: {
            basalt: '#383B47', basaltDark: '#232530', crust: '#1B1C24',
            obsidian: '#3D2654', iron: '#525A66', brass: '#D4A24C',
            lava: '#FF4522', lavaRamp: ['#1E0B14', '#7A1626', '#E03324', '#FF9933'],
            hazardBg: '#23262E', hazardStripe: '#D97724'
        },
        sulfur_vent: {
            basalt: '#545348', basaltDark: '#3B3A32', crust: '#2B2A24',
            obsidian: '#4D4728', iron: '#4B4E4A', brass: '#C69E3B',
            lava: '#FFB01F', lavaRamp: ['#2E2008', '#8A4F0A', '#DF8A16', '#FFE159'],
            hazardBg: '#2F2E28', hazardStripe: '#E5C638'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_basalt;
    const lavaHex = resolveHex(accentColor, pal.lava);

    const subBaseH = Math.min(0.14, slabThickness * 0.36);
    const bankH = slabThickness - subBaseH;
    const bankW = (2.0 - channelWidth) * 0.5;
    const lavaDepth = Math.min(bankH - 0.05, Math.max(0.11, slabThickness * 0.38));

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabThickness,
        subBaseH,
        bankH,
        bankW,
        channelWidth,
        channelHalfW: channelWidth * 0.5,
        lavaDepth,
        ledgeW: 0.10,
        ledgeH: bankH * 0.56,
        bridgeSpan: channelWidth + 0.34,
        bridgeZHalf: 0.36
    });

    const aoRange = [-L.slabThickness, 0.08];
    const matBasalt = makeMat('mat_cavern_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.89, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matBasaltDark = makeMat('mat_cavern_basalt_dark', 'stone_mineral', {
        color: pal.basaltDark, roughness: 0.85, metalness: 0.05,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: aoRange
    });
    const matCrust = makeMat('mat_lava_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.90, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: aoRange
    });
    const matObsidian = makeMat('mat_volcanic_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.18, hdrMetalness: 0.32
    });
    const matIron = makeMat('mat_mining_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_mining_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });

    const lavaTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 17, colorRamp: pal.lavaRamp
    });
    const matLava = makeMat('mat_molten_lava', 'emissive_core', {
        color: lavaHex, map: lavaTex, emissiveMap: lavaTex,
        roughness: 0.14, metalness: 0.05,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.72,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matLava, { scrollUV: [0.0, 0.14], pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const matCrackGlow = makeMat('mat_magma_crack', 'emissive_core', {
        color: lavaHex, roughness: 0.18, metalness: 0.04,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('decal_cavern_hazard', (ctx, w, h) => {
        ctx.fillStyle = pal.hazardBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazardStripe;
        for (let i = -h; i < w + h; i += 36) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 18, 0);
            ctx.lineTo(i - 12, 48);
            ctx.lineTo(i - 30, 48);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6E9EF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LAVA-04', w * 0.5, h * 0.66, w - 24);
        ctx.strokeStyle = pal.hazardStripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_basalt;
        const lv = rHex(applied.accentColor, p.lava);
        if (matByName.mat_cavern_basalt) matByName.mat_cavern_basalt.color.set(p.basalt);
        if (matByName.mat_cavern_basalt_dark) matByName.mat_cavern_basalt_dark.color.set(p.basaltDark);
        if (matByName.mat_lava_crust) matByName.mat_lava_crust.color.set(p.crust);
        if (matByName.mat_volcanic_obsidian) matByName.mat_volcanic_obsidian.color.set(p.obsidian);
        if (matByName.mat_mining_iron) matByName.mat_mining_iron.color.set(p.iron);
        if (matByName.mat_mining_brass) matByName.mat_mining_brass.color.set(p.brass);
        if (matByName.mat_molten_lava) {
            matByName.mat_molten_lava.color.set(lv);
            setDayEmissive(matByName.mat_molten_lava, lv, 0.72);
            setNightEmissive(matByName.mat_molten_lava, lv, 1.55);
        }
        if (matByName.mat_magma_crack) {
            matByName.mat_magma_crack.color.set(lv);
            setDayEmissive(matByName.mat_magma_crack, lv, 0.45);
            setNightEmissive(matByName.mat_magma_crack, lv, 1.35);
        }
    });

    // ---- 1. Primary Structural Slab & Flanking Basalt Banks (Exact 2.000m Flat Mating Edges) ----
    const subBaseGeo = makeRoundedBox(L.tileW, L.subBaseH, L.tileD, 0.008, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const subBase = markNamedPart(makeMesh('cavern_subbase', subBaseGeo, matCrust));
    subBase.position.set(0, -L.slabThickness + L.subBaseH * 0.5, 0);
    animGroup.add(subBase);
    subBaseGeo.dispose();

    const bankGeo = makeRoundedBox(L.bankW, L.bankH, L.tileD, 0.012, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.tileD - 0.012, 0.016, 1, 2.4));
    const strataGeo = makeRoundedBox(0.08, L.bankH * 0.34, L.tileD - 0.016, 0.012, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bank = markNamedPart(makeMesh(`basalt_bank_${tag}`, bankGeo, matBasalt));
        bank.position.set(sgn * (1.0 - L.bankW * 0.5), -L.bankH * 0.5, 0);
        animGroup.add(bank);

        const ledge = markNamedPart(makeMesh(`basalt_ledge_${tag}`, ledgeGeo, matBasaltDark));
        ledge.position.set(sgn * (L.channelHalfW - 0.015), -L.bankH * 0.5 - 0.032, 0);
        animGroup.add(ledge);

        const strata = makeMesh(`basalt_strata_${tag}`, strataGeo, matCrust);
        strata.position.set(sgn * (L.channelHalfW - 0.045), -L.bankH + L.bankH * 0.17, 0);
        animGroup.add(strata);
    }
    bankGeo.dispose();
    ledgeGeo.dispose();
    strataGeo.dispose();

    // ---- 2. Recessed Molten Lava Stream & Cooled Magma Crust Plates ----
    const lavaGeo = makeRoundedBox(L.channelWidth + 0.06, 0.024, L.tileD - 0.008, 0.004, {
        segments: 1, smoothness: 2.4, flatAxes: ['z']
    });
    const waterSurface = markNamedPart(makeMesh('water_surface', lavaGeo, matLava, false));
    waterSurface.position.set(0, -L.lavaDepth - 0.012, 0);
    animGroup.add(waterSurface);
    lavaGeo.dispose();

    const crustConfigs = [
        { x: -0.08, z: -0.76, rx: 0.13, rz: 0.16, rotY: 0.28 },
        { x: 0.09, z: -0.34, rx: 0.11, rz: 0.13, rotY: -0.45 },
        { x: -0.05, z: 0.06, rx: 0.14, rz: 0.17, rotY: 0.62 },
        { x: 0.07, z: 0.48, rx: 0.12, rz: 0.15, rotY: -0.32 },
        { x: -0.06, z: 0.80, rx: 0.11, rz: 0.11, rotY: 0.18 }
    ];
    for (let i = 0; i < crustConfigs.length; i++) {
        const c = crustConfigs[i];
        const maxX = Math.max(0.06, L.channelHalfW - 0.10);
        const rx = Math.min(c.rx, maxX * 0.78);
        const pts = [
            [-rx, -c.rz * 0.45], [-rx * 0.35, -c.rz], [rx * 0.65, -c.rz * 0.72],
            [rx, c.rz * 0.25], [rx * 0.32, c.rz], [-rx * 0.78, c.rz * 0.68]
        ];
        const cGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.032, 0.006, { axis: 'y', cornerRadius: 0.012 }));
        const plate = makeMesh(`lava_crust_plate_${i + 1}`, cGeo, matCrust);
        plate.position.set(clamp(c.x, -maxX * 0.35, maxX * 0.35, 0), -L.lavaDepth + 0.006, c.z);
        plate.rotation.y = c.rotY;
        animGroup.add(plate);
        cGeo.dispose();
    }

    // ---- 3. Anti-Tiling Basalt Flagstones, Channel Rim Stones & Magma Cracks ----
    const flagCols = [
        { sgn: -1, z: -0.68, wRatio: 0.62, d: 0.36, h: 0.026, rotY: 0.05 },
        { sgn: -1, z: -0.18, wRatio: 0.56, d: 0.32, h: 0.022, rotY: -0.04 },
        { sgn: -1, z: 0.28, wRatio: 0.64, d: 0.34, h: 0.028, rotY: 0.06 },
        { sgn: -1, z: 0.72, wRatio: 0.54, d: 0.30, h: 0.024, rotY: -0.05 },
        { sgn: 1, z: -0.72, wRatio: 0.58, d: 0.32, h: 0.024, rotY: -0.06 },
        { sgn: 1, z: -0.24, wRatio: 0.62, d: 0.34, h: 0.028, rotY: 0.04 },
        { sgn: 1, z: 0.24, wRatio: 0.55, d: 0.30, h: 0.022, rotY: -0.03 },
        { sgn: 1, z: 0.68, wRatio: 0.60, d: 0.36, h: 0.026, rotY: 0.05 }
    ];
    for (let i = 0; i < flagCols.length; i++) {
        const f = flagCols[i];
        const fw = Math.max(0.20, L.bankW * f.wRatio);
        const fx = f.sgn * (L.channelHalfW + L.bankW * 0.52);
        const fGeo = bakeConvexEdgeHighlight(makeRoundedBox(fw, f.h, f.d, 0.010, 1, 2.3));
        const flag = makeMesh(`basalt_flagstone_${i + 1}`, fGeo, i % 2 === 0 ? matBasaltDark : matBasalt);
        flag.position.set(fx, f.h * 0.5 - 0.012, f.z);
        flag.rotation.y = f.rotY;
        animGroup.add(flag);
        fGeo.dispose();
    }

    const rimPositions = [
        [-1, -0.78, 0.26], [-1, 0.78, 0.24],
        [1, -0.74, 0.24], [1, 0.76, 0.26]
    ];
    for (let i = 0; i < rimPositions.length; i++) {
        const [sgn, rz, rd] = rimPositions[i];
        const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.052, rd, 0.012, 1, 2.2));
        const rim = makeMesh(`bank_curb_stone_${i + 1}`, rimGeo, matBasaltDark);
        rim.position.set(sgn * (L.channelHalfW + 0.06), 0.008, rz);
        rim.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.12, sgn * 0.04);
        animGroup.add(rim);
        rimGeo.dispose();
    }

    const crackSpecs = [
        { x: -(L.channelHalfW + L.bankW * 0.46), z: -0.44, len: Math.min(0.28, L.bankW * 0.52), rotY: 0.35 },
        { x: L.channelHalfW + L.bankW * 0.44, z: 0.46, len: Math.min(0.26, L.bankW * 0.48), rotY: -0.42 }
    ];
    for (let i = 0; i < crackSpecs.length; i++) {
        const cr = crackSpecs[i];
        const crGeo = makeRoundedBox(cr.len, 0.016, 0.028, 0.004, 1, 2.4);
        const crack = makeMesh(`magma_crack_${i + 1}`, crGeo, matCrackGlow, false);
        crack.position.set(cr.x, -0.002, cr.z);
        crack.rotation.y = cr.rotY;
        animGroup.add(crack);
        crGeo.dispose();
    }

    // ---- 4. Optional Bridge Span (Structure Knob: 'none' | 'iron_grate' | 'basalt_arch') ----
    const bridgeNodes = [];
    if (bridgeStyle === 'iron_grate') {
        const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeSpan, 0.068, 0.064, 0.008, 1, 2.6));
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeSpan - 0.08, 0.042, 0.048, 0.008, 1, 2.6));
        for (const zs of [-1, 1]) {
            const zTag = zs > 0 ? 'f' : 'b';
            const stringer = markNamedPart(makeMesh(`bridge_stringer_${zTag}`, stringerGeo, matIron));
            stringer.position.set(0, -0.018, zs * L.bridgeZHalf);
            animGroup.add(stringer);
            bridgeNodes.push(stringer);

            const curb = makeMesh(`bridge_curb_${zTag}`, curbGeo, matIron);
            curb.position.set(0, 0.036, zs * (L.bridgeZHalf + 0.012));
            animGroup.add(curb);
            bridgeNodes.push(curb);
        }
        stringerGeo.dispose();
        curbGeo.dispose();

        const slatCount = 6;
        const slatW = (L.channelWidth + 0.14) / slatCount - 0.028;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, 0.026, L.bridgeZHalf * 1.92, 0.006, 1, 2.6));
        for (let i = 0; i < slatCount; i++) {
            const sx = -((L.channelWidth + 0.14) * 0.5) + (i + 0.5) * ((L.channelWidth + 0.14) / slatCount);
            const slat = makeMesh(`bridge_slat_${i + 1}`, slatGeo, matIron);
            slat.position.set(sx, 0.018, 0);
            animGroup.add(slat);
            bridgeNodes.push(slat);
        }
        slatGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.034, 0.13, 0.008, 1, 2.5));
        const rivetGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.024, 6);
        const anchorX = Math.min(0.88, L.channelHalfW + 0.12);
        let rIdx = 1;
        for (const xs of [-1, 1]) {
            for (const zs of [-1, 1]) {
                const tag = `${zs > 0 ? 'f' : 'b'}${xs < 0 ? 'l' : 'r'}`;
                const clampPlate = makeMesh(`bridge_clamp_${tag}`, clampGeo, matIron);
                clampPlate.position.set(xs * anchorX, 0.008, zs * L.bridgeZHalf);
                animGroup.add(clampPlate);
                bridgeNodes.push(clampPlate);

                const rivet = makeMesh(`bridge_rivet_${rIdx++}`, rivetGeo, matBrass);
                rivet.position.set(xs * anchorX, 0.028, zs * L.bridgeZHalf);
                animGroup.add(rivet);
            }
        }
        clampGeo.dispose();
        rivetGeo.dispose();
    } else if (bridgeStyle === 'basalt_arch') {
        const archHalfW = L.bridgeSpan * 0.5;
        const archPts = [
            [-archHalfW, -0.10], [-archHalfW, 0.02], [-archHalfW * 0.45, 0.075],
            [0, 0.095], [archHalfW * 0.45, 0.075], [archHalfW, 0.02],
            [archHalfW, -0.10], [L.channelHalfW * 0.72, -0.04],
            [0, -0.012], [-L.channelHalfW * 0.72, -0.04]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.72, 0.016, { axis: 'z', cornerRadius: 0.014 }));
        const archMesh = markNamedPart(makeMesh('basalt_arch_span', archGeo, matBasaltDark));
        archMesh.position.set(0, 0.0, 0);
        animGroup.add(archMesh);
        bridgeNodes.push(archMesh);
        archGeo.dispose();

        const stepXs = [-L.channelHalfW * 0.52, 0, L.channelHalfW * 0.52];
        const stepYs = [0.068, 0.092, 0.068];
        for (let i = 0; i < 3; i++) {
            const stGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.036, 0.56 - Math.abs(i - 1) * 0.08, 0.010, 1, 2.3));
            const st = makeMesh(`arch_step_stone_${i + 1}`, stGeo, matBasalt);
            st.position.set(stepXs[i], stepYs[i], 0);
            animGroup.add(st);
            bridgeNodes.push(st);
            stGeo.dispose();
        }
        for (const xs of [-1, 1]) {
            const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.35, seed: xs > 0 ? 11 : 23 })));
            const boulder = makeMesh(`arch_abutment_${xs < 0 ? 'l' : 'r'}`, bGeo, matBasaltDark);
            boulder.position.set(xs * Math.min(0.86, L.channelHalfW + 0.14), 0.03, 0.34 * xs);
            animGroup.add(boulder);
            bridgeNodes.push(boulder);
            bGeo.dispose();
        }
    }

    // ---- 5. Optional Asymmetric Cavern Edge Props (Obsidian Crystals, Hazard Bollard, Cinder Rocks) ----
    if (hasEdgeProps) {
        const edgeX = Math.min(0.84, L.channelHalfW + L.bankW * 0.62);

        const baseGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.15, seed: 31 })));
        const crystalBase = markNamedPart(makeMesh('obsidian_cluster_base', baseGeo, matBasaltDark));
        crystalBase.position.set(-edgeX, 0.015, -0.66);
        animGroup.add(crystalBase);
        baseGeo.dispose();

        const crystalSpecs = [
            { dx: 0.0, dz: 0.0, r: 0.052, h: 0.28, rx: 0.14, rz: -0.18 },
            { dx: 0.068, dz: 0.042, r: 0.038, h: 0.19, rx: -0.22, rz: -0.34 },
            { dx: -0.054, dz: 0.056, r: 0.034, h: 0.16, rx: 0.28, rz: 0.26 }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const c = crystalSpecs[i];
            const rawCyl = new THREE.CylinderGeometry(c.r * 0.16, c.r, c.h, 6);
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(rawCyl));
            const crystal = makeMesh(`obsidian_crystal_${i + 1}`, cGeo, matObsidian);
            crystal.position.set(-edgeX + c.dx, c.h * 0.42, -0.66 + c.dz);
            crystal.rotation.set(c.rx, i * 0.9, c.rz);
            animGroup.add(crystal);
            cGeo.dispose();
        }

        const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.044, 0.16, 0.008, 1, 2.5));
        const postBase = makeMesh('mining_bollard_base', postBaseGeo, matIron);
        postBase.position.set(edgeX, 0.012, 0.68);
        animGroup.add(postBase);
        postBaseGeo.dispose();

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.28, 0.11, 0.014, 1, 2.6));
        const post = markNamedPart(makeMesh('mining_bollard_post', postGeo, matIron));
        post.position.set(edgeX, 0.16, 0.68);
        animGroup.add(post);
        postGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.036, 0.13, 0.010, 1, 2.5));
        const postCap = makeMesh('mining_bollard_cap', capGeo, matBrass);
        postCap.position.set(edgeX, 0.305, 0.68);
        animGroup.add(postCap);
        capGeo.dispose();

        const plaqueGeo = makeRoundedBox(0.18, 0.095, 0.022, 0.004, 1, 2.6);
        const plaque = markNamedPart(makeMesh('mining_hazard_plaque', plaqueGeo, matIron));
        plaque.position.set(edgeX, 0.19, 0.745);
        animGroup.add(plaque);
        mountSurfaceDecal('decal_cavern_hazard_plate', plaque, hazardDecalMat, [0.165, 0.082], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        plaqueGeo.dispose();

        const cinderSpecs = [
            { x: -edgeX + 0.06, z: 0.64, r: 0.068, seed: 41 },
            { x: -edgeX - 0.05, z: 0.74, r: 0.046, seed: 47 },
            { x: edgeX - 0.04, z: -0.68, r: 0.062, seed: 53 },
            { x: edgeX + 0.06, z: -0.58, r: 0.042, seed: 59 }
        ];
        for (let i = 0; i < cinderSpecs.length; i++) {
            const cs = cinderSpecs[i];
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cs.r, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.05, seed: cs.seed })));
            const rock = makeMesh(`cinder_rock_${i + 1}`, rGeo, i % 2 === 0 ? matBasaltDark : matCrust);
            rock.position.set(clamp(cs.x, -0.90, 0.90, cs.x), cs.r * 0.32, cs.z);
            rock.rotation.y = rand() * Math.PI * 2;
            animGroup.add(rock);
            rGeo.dispose();
        }
    }

    // ---- 6. Modular 2m Snap Sockets & Walkable Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bank_l', type: 'box', parentNode: animGroup,
        center: [-(1.0 - L.bankW * 0.5), -L.bankH * 0.5, 0],
        halfExtents: [L.bankW * 0.5, L.bankH * 0.5, 1.0],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_bank_r', type: 'box', parentNode: animGroup,
        center: [1.0 - L.bankW * 0.5, -L.bankH * 0.5, 0],
        halfExtents: [L.bankW * 0.5, L.bankH * 0.5, 1.0],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_lava_bed', type: 'box', parentNode: animGroup,
        center: [0, -L.slabThickness + L.subBaseH * 0.5, 0],
        halfExtents: [1.0, L.subBaseH * 0.5, 1.0],
        layer: 'terrain'
    });
    if (bridgeNodes.length > 0) {
        addAutoCollider(bridgeNodes, { name: 'col_bridge_span', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}