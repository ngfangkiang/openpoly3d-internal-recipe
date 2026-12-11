// Asset: dungeon_grate_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked top-center dungeon floor tile with recessed drainage pit, scrolling caustics & hinged iron grate hatch.

export const meta = {
    id: 'dungeon_grate_floor',
    name: 'Dungeon Grate Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_floor', 'drainage_pit'],
    sceneTags: ['dungeon', 'floor', 'grate', 'modular', 'sewer', 'trapdoor', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'mossy_sewer', 'volcanic_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitDepth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.56, step: 0.04 },
        grateBarCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasCornerBoltsAndSluice: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Grate Floor',
            values: { colorway: 'crypt_slate', accentColor: '', pitDepth: 0.42, grateBarCount: 5, hasCornerBoltsAndSluice: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Bare Grate',
            values: { colorway: 'crypt_slate', accentColor: '', pitDepth: 0.32, grateBarCount: 3, hasCornerBoltsAndSluice: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Deep Sewer Open Hatch',
            values: { colorway: 'mossy_sewer', accentColor: '', pitDepth: 0.56, grateBarCount: 7, hasCornerBoltsAndSluice: true, openAmount: 0.6, nightMode: false }
        },
        night_or_state: {
            label: 'Volcanic Forge Night',
            values: { colorway: 'volcanic_forge', accentColor: '#FF6D2C', pitDepth: 0.48, grateBarCount: 5, hasCornerBoltsAndSluice: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Mossy Sump',
            values: { colorway: 'mossy_sewer', accentColor: '#38E8A0', pitDepth: 0.36, grateBarCount: 6, hasCornerBoltsAndSluice: false, openAmount: 0.8, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'dungeon_stone_floor', 'dungeon_wall_torch_sconce', 'dungeon_iron_portcullis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'mossy_sewer', 'volcanic_forge'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitDepth = clamp(options.pitDepth, 0.32, 0.56, 0.42);
    const grateBarCount = clampInt(options.grateBarCount, 3, 7, 5);
    const hasCornerBoltsAndSluice = options.hasCornerBoltsAndSluice !== undefined ? Boolean(options.hasCornerBoltsAndSluice) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pitDepth, grateBarCount, hasCornerBoltsAndSluice, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#66707D', trim: '#4C5461', sump: '#323842', iron: '#353C46',
            brass: '#C99846', water: '#2A5B6E', glow: '#00E5FF', decalBg: '#414955'
        },
        mossy_sewer: {
            stone: '#5E6E62', trim: '#46544A', sump: '#2D3830', iron: '#343A3E',
            brass: '#B5964A', water: '#2C6B4F', glow: '#38E8A0', decalBg: '#3D4B41'
        },
        volcanic_forge: {
            stone: '#4B484E', trim: '#38343A', sump: '#262124', iron: '#2F3138',
            brass: '#D49A42', water: '#8E3219', glow: '#FF6D2C', decalBg: '#363136'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSpan: 2.0,
        pitSpan: 1.16,
        borderW: 0.42,
        pitDepth,
        sumpFloorThick: 0.06,
        rabbetY: -0.068,
        rabbetH: 0.056,
        rabbetW: 0.055,
        bezelW: 0.068,
        bezelH: 0.032,
        grateSpan: 1.08,
        grateHalf: 0.54,
        grateFrameW: 0.054,
        grateFrameH: 0.036,
        grateBarCount,
        hasCornerBoltsAndSluice: hasCornerBoltsAndSluice ? 1 : 0,
        waterY: -pitDepth + 0.105,
        hingeZ: -0.555,
        hingeY: 0.008
    });

    const smooth = roleProfile.smoothness || 2.45;
    const stoneRough = Math.max(0.84, Math.min(0.91, roleProfile.roughnessLadder?.primary ?? 0.88));
    const ironRough = Math.max(0.24, Math.min(0.36, roleProfile.roughnessLadder?.metal ?? 0.30));

    const matStone = makeMat('mat_grate_stone', 'stone_mineral', {
        color: pal.stone, roughness: stoneRough, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.pitDepth, 0.04]
    });
    const matTrim = makeMat('mat_grate_trim', 'stone_mineral', {
        color: pal.trim, roughness: stoneRough - 0.03, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [-L.pitDepth, 0.04]
    });
    const matSump = makeMat('mat_grate_sump', 'stone_mineral', {
        color: pal.sump, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.pitDepth, 0.0]
    });
    const matIron = makeMat('mat_grate_iron', 'metal_hardware', {
        color: pal.iron, roughness: ironRough, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_grate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 407,
        colorRamp: [pal.sump, pal.water, glowHex, '#FFFFFF']
    });
    const matWater = makeMat('mat_grate_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.82, depthWrite: false, renderOrder: 2,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    registerMaterialEffect(matWater, { scrollUV: [0.045, 0.032], pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    const matGlow = makeMat('mat_grate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_grate_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#C99846';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#8FA0B2';
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = '#E8DFCA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUMP-04', w * 0.5, h * 0.52, w - 84);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grate_stone) matByName.mat_grate_stone.color.set(p.stone);
        if (matByName.mat_grate_trim) matByName.mat_grate_trim.color.set(p.trim);
        if (matByName.mat_grate_sump) matByName.mat_grate_sump.color.set(p.sump);
        if (matByName.mat_grate_iron) matByName.mat_grate_iron.color.set(p.iron);
        if (matByName.mat_grate_brass) matByName.mat_grate_brass.color.set(p.brass);
        if (matByName.mat_grate_water) {
            matByName.mat_grate_water.color.set(p.water);
            setDayEmissive(matByName.mat_grate_water, g, 0.12);
            setNightEmissive(matByName.mat_grate_water, g, 0.55);
        }
        if (matByName.mat_grate_glow) {
            matByName.mat_grate_glow.color.set(g);
            setDayEmissive(matByName.mat_grate_glow, g, 0.32);
            setNightEmissive(matByName.mat_grate_glow, g, 1.50);
        }
    });

    // 1. Primary 2.000m x 2.000m flush-mating stone perimeter slabs (top at y = 0.000m)
    const nsSlabGeo = makeRoundedBox(L.tileSpan, L.pitDepth, L.borderW, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'y', 'z'] });
    const slabN = markNamedPart(makeMesh('floor_slab_north', nsSlabGeo, matStone));
    slabN.position.set(0, -L.pitDepth * 0.5, -(L.pitSpan * 0.5 + L.borderW * 0.5));
    const slabS = markNamedPart(makeMesh('floor_slab_south', nsSlabGeo, matStone));
    slabS.position.set(0, -L.pitDepth * 0.5, L.pitSpan * 0.5 + L.borderW * 0.5);
    animGroup.add(slabN, slabS);
    nsSlabGeo.dispose();

    const ewSlabGeo = makeRoundedBox(L.borderW, L.pitDepth, L.pitSpan, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'y', 'z'] });
    const slabW = markNamedPart(makeMesh('floor_slab_west', ewSlabGeo, matStone));
    slabW.position.set(-(L.pitSpan * 0.5 + L.borderW * 0.5), -L.pitDepth * 0.5, 0);
    const slabE = markNamedPart(makeMesh('floor_slab_east', ewSlabGeo, matStone));
    slabE.position.set(L.pitSpan * 0.5 + L.borderW * 0.5, -L.pitDepth * 0.5, 0);
    animGroup.add(slabW, slabE);
    ewSlabGeo.dispose();

    const sumpFloorGeo = makeRoundedBox(L.pitSpan, L.sumpFloorThick, L.pitSpan, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] });
    const sumpFloor = markNamedPart(makeMesh('pit_sump_floor', sumpFloorGeo, matSump));
    sumpFloor.position.set(0, -L.pitDepth + L.sumpFloorThick * 0.5, 0);
    animGroup.add(sumpFloor);
    sumpFloorGeo.dispose();

    // Recessed rabbet seating ledge inside the upper pit walls
    const rabbetNSGeo = makeRoundedBox(L.pitSpan - 0.004, L.rabbetH, L.rabbetW, 0.006, 1, 2.5);
    const rabbetN = makeMesh('pit_rabbet_north', rabbetNSGeo, matTrim);
    rabbetN.position.set(0, L.rabbetY, -L.pitSpan * 0.5 + L.rabbetW * 0.5);
    const rabbetS = makeMesh('pit_rabbet_south', rabbetNSGeo, matTrim);
    rabbetS.position.set(0, L.rabbetY, L.pitSpan * 0.5 - L.rabbetW * 0.5);
    animGroup.add(rabbetN, rabbetS);
    rabbetNSGeo.dispose();

    const rabbetEWGeo = makeRoundedBox(L.rabbetW, L.rabbetH, L.pitSpan - L.rabbetW * 2 - 0.004, 0.006, 1, 2.5);
    const rabbetW = makeMesh('pit_rabbet_west', rabbetEWGeo, matTrim);
    rabbetW.position.set(-L.pitSpan * 0.5 + L.rabbetW * 0.5, L.rabbetY, 0);
    const rabbetE = makeMesh('pit_rabbet_east', rabbetEWGeo, matTrim);
    rabbetE.position.set(L.pitSpan * 0.5 - L.rabbetW * 0.5, L.rabbetY, 0);
    animGroup.add(rabbetW, rabbetE);
    rabbetEWGeo.dispose();

    // 2. Sculpted anti-tiling chiseled flagstones strictly inset from x/z = +/-1.0m
    const flagSpecs = [
        [-0.78, -0.78, 0.34, 0.32], [0.0, -0.79, 0.62, 0.30], [0.78, -0.78, 0.34, 0.32],
        [-0.79, 0.0, 0.30, 0.68], [0.79, 0.0, 0.30, 0.68],
        [-0.78, 0.78, 0.34, 0.32], [0.0, 0.79, 0.58, 0.30], [0.78, 0.78, 0.34, 0.32]
    ];
    for (let i = 0; i < flagSpecs.length; i++) {
        const [fx, fz, fw, fd] = flagSpecs[i];
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(fw, 0.022, fd, 0.008, 1, 2.4));
        const flag = makeMesh(`floor_flagstone_${i + 1}`, flagGeo, i % 2 === 0 ? matTrim : matStone);
        flag.position.set(fx, -0.004 + (rand() - 0.5) * 0.002, fz);
        flag.rotation.set((rand() - 0.5) * 0.012, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.012);
        animGroup.add(flag);
        flagGeo.dispose();
    }

    // 3. Subterranean scrolling water surface & sump cobbles
    const waterGeo = new THREE.PlaneGeometry(L.pitSpan - 0.012, L.pitSpan - 0.012, 1, 1);
    waterGeo.rotateX(-Math.PI * 0.5);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    waterSurface.position.set(0, L.waterY, 0);
    waterSurface.receiveShadow = false;
    animGroup.add(waterSurface);
    waterGeo.dispose();

    const cobblePositions = [[-0.32, -0.26, 0.11], [0.28, -0.30, 0.09], [-0.24, 0.32, 0.10], [0.34, 0.22, 0.085]];
    for (let i = 0; i < cobblePositions.length; i++) {
        const [cx, cz, rCobble] = cobblePositions[i];
        const cobGeo = makeFaceted(new THREE.DodecahedronGeometry(rCobble, 0));
        cobGeo.scale(1.25, 0.52, 0.95);
        const cob = makeMesh(`sump_cobble_${i + 1}`, cobGeo, matTrim);
        cob.position.set(cx, -L.pitDepth + L.sumpFloorThick + rCobble * 0.32, cz);
        cob.rotation.y = rand() * Math.PI * 2;
        animGroup.add(cob);
        cobGeo.dispose();
    }

    // 4. Heavy forged-iron curb bezel around the pit opening
    const bezelOuter = L.pitSpan + L.bezelW * 2;
    const bezelNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelOuter, L.bezelH, L.bezelW, 0.008, 1, 2.6));
    const bezelN = markNamedPart(makeMesh('grate_bezel_north', bezelNSGeo, matIron));
    bezelN.position.set(0, 0.002, -(L.pitSpan * 0.5 + L.bezelW * 0.5));
    const bezelS = markNamedPart(makeMesh('grate_bezel_south', bezelNSGeo, matIron));
    bezelS.position.set(0, 0.002, L.pitSpan * 0.5 + L.bezelW * 0.5);
    animGroup.add(bezelN, bezelS);
    bezelNSGeo.dispose();

    const bezelEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW, L.bezelH, L.pitSpan, 0.008, 1, 2.6));
    const bezelW = markNamedPart(makeMesh('grate_bezel_west', bezelEWGeo, matIron));
    bezelW.position.set(-(L.pitSpan * 0.5 + L.bezelW * 0.5), 0.002, 0);
    const bezelE = markNamedPart(makeMesh('grate_bezel_east', bezelEWGeo, matIron));
    bezelE.position.set(L.pitSpan * 0.5 + L.bezelW * 0.5, 0.002, 0);
    animGroup.add(bezelW, bezelE);
    bezelEWGeo.dispose();

    // Rear barrel hinge knuckles bridging bezel and grate hatch
    const rHinge = 0.022;
    const hingeGeo = makeLatheProfile([[0, -0.068], [rHinge, -0.068], [rHinge * 1.12, -0.03], [rHinge, 0.0], [rHinge * 1.12, 0.03], [rHinge, 0.068], [0, 0.068]], 10);
    hingeGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = markNamedPart(makeMesh(`grate_hinge_knuckle_${tag}`, hingeGeo, matIron));
        knuckle.position.set(sgn * 0.34, L.hingeY, L.hingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // 5. Hinged forged-iron grate hatch (lid_pivot at rear rim Z = -0.555m, upward open = -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (88 * Math.PI / 180), 0, 0] });

    const frameZStart = 0.015;
    const frameCenterZ = frameZStart + L.grateSpan * 0.5;
    const frameY = -0.018;

    const hatchFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateSpan, L.grateFrameH, L.grateFrameW, 0.007, 1, 2.6));
    const hatchRear = markNamedPart(makeMesh('grate_frame_rear', hatchFBGeo, matIron));
    hatchRear.position.set(0, frameY, frameZStart + L.grateFrameW * 0.5);
    const hatchFront = markNamedPart(makeMesh('grate_frame_front', hatchFBGeo, matIron));
    hatchFront.position.set(0, frameY, frameZStart + L.grateSpan - L.grateFrameW * 0.5);
    lidOff.add(hatchRear, hatchFront);
    hatchFBGeo.dispose();

    const innerSpan = L.grateSpan - L.grateFrameW * 2;
    const hatchLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateFrameW, L.grateFrameH, innerSpan, 0.007, 1, 2.6));
    const hatchL = markNamedPart(makeMesh('grate_frame_left', hatchLRGeo, matIron));
    hatchL.position.set(L.grateHalf - L.grateFrameW * 0.5, frameY, frameCenterZ);
    const hatchR = markNamedPart(makeMesh('grate_frame_right', hatchLRGeo, matIron));
    hatchR.position.set(-(L.grateHalf - L.grateFrameW * 0.5), frameY, frameCenterZ);
    lidOff.add(hatchL, hatchR);
    hatchLRGeo.dispose();

    // Longitudinal forged iron bars (stepped proud of transverse tie-bars for zero Z-fighting)
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.030, innerSpan + 0.016, 0.006, 1, 2.6));
    const barSpread = innerSpan - 0.14;
    for (let i = 0; i < L.grateBarCount; i++) {
        const t = L.grateBarCount === 1 ? 0.5 : i / (L.grateBarCount - 1);
        const bx = -barSpread * 0.5 + t * barSpread;
        const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, frameY, frameCenterZ);
        lidOff.add(bar);
    }
    barGeo.dispose();

    // Transverse flat tie-bars (12mm thinner in Y than longitudinal bars -> zero coplanar overlap)
    const tieGeo = makeRoundedBox(innerSpan + 0.016, 0.018, 0.034, 0.004, 1, 2.6);
    for (const [ti, tzFrac] of [[1, 0.32], [2, 0.68]]) {
        const tie = makeMesh(`grate_crossbar_${ti}`, tieGeo, matIron);
        tie.position.set(0, frameY - 0.003, frameZStart + L.grateSpan * tzFrac);
        lidOff.add(tie);
    }
    tieGeo.dispose();

    // Front iron pull ring & staple plate
    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.020, 0.044, 0.006, 1, 2.5));
    const pullStaple = markNamedPart(makeMesh('grate_pull_staple', stapleGeo, matBrass));
    pullStaple.position.set(0, frameY + L.grateFrameH * 0.5 + 0.004, frameZStart + L.grateSpan - L.grateFrameW * 0.5);
    lidOff.add(pullStaple);
    stapleGeo.dispose();

    const rRing = 0.042;
    const pullRingGeo = new THREE.TorusGeometry(rRing, 0.010, 6, 12);
    pullRingGeo.rotateX(Math.PI * 0.5);
    const pullRing = markNamedPart(makeMesh('grate_pull_ring', pullRingGeo, matBrass));
    pullRing.position.set(0, frameY + L.grateFrameH * 0.5 + 0.010, frameZStart + L.grateSpan - L.grateFrameW * 0.5 - 0.038);
    lidOff.add(pullRing);
    pullRingGeo.dispose();

    // 6. Optional heavy hardware: corner anchor plates, bronze hasp, drainage sluice pipe & pit glow crystals
    if (hasCornerBoltsAndSluice) {
        const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.068, -0.068], [0.068, -0.068], [0.068, 0.068], [-0.068, 0.068]
        ], 0.016, 0.004, { axis: 'y', cornerRadius: 0.016 }));
        const rRivet = 0.016;
        const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet * 1.15, 0.014, 8);
        const cornerCoords = [[-0.66, -0.66], [0.66, -0.66], [-0.66, 0.66], [0.66, 0.66]];
        for (let i = 0; i < cornerCoords.length; i++) {
            const [px, pz] = cornerCoords[i];
            const plate = makeMesh(`corner_anchor_plate_${i + 1}`, plateGeo, matIron);
            plate.position.set(px, 0.002, pz);
            const rivet = makeMesh(`corner_anchor_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(px, 0.013, pz);
            animGroup.add(plate, rivet);
        }
        plateGeo.dispose();
        rivetGeo.dispose();

        const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.022, 0.095, 0.006, 1, 2.6));
        const hasp = markNamedPart(makeMesh('grate_lock_hasp', haspGeo, matBrass));
        hasp.position.set(0, 0.014, L.pitSpan * 0.5 + L.bezelW * 0.55);
        animGroup.add(hasp);
        haspGeo.dispose();

        const rPipe = 0.068;
        const pipeGeo = makeLatheProfile([
            [0, -0.02], [rPipe * 1.38, -0.02], [rPipe * 1.38, 0.025],
            [rPipe, 0.025], [rPipe, 0.14], [rPipe * 1.08, 0.16], [rPipe * 0.82, 0.16], [0, 0.12]
        ], 12);
        pipeGeo.rotateX(Math.PI * 0.5);
        const sluicePipe = markNamedPart(makeMesh('pit_sluice_pipe', pipeGeo, matIron));
        sluicePipe.position.set(-0.22, Math.max(-L.pitDepth + 0.17, -0.26), -L.pitSpan * 0.5 - 0.005);
        animGroup.add(sluicePipe);
        pipeGeo.dispose();

        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        crystalGeo.scale(0.85, 1.55, 0.85);
        const crystal1 = markNamedPart(makeMesh('pit_rune_crystal_1', crystalGeo, matGlow, false));
        crystal1.position.set(0.36, -L.pitDepth + L.sumpFloorThick + 0.058, -0.34);
        crystal1.rotation.set(0.18, 0.4, -0.14);
        const crystal2 = makeMesh('pit_rune_crystal_2', crystalGeo, matGlow, false);
        crystal2.position.set(0.41, -L.pitDepth + L.sumpFloorThick + 0.042, -0.24);
        crystal2.scale.setScalar(0.68);
        crystal2.rotation.set(-0.15, 1.2, 0.22);
        animGroup.add(crystal1, crystal2);
        crystalGeo.dispose();
    }

    // 7. Surface stencil decal mounted cleanly on the front stone deck
    mountSurfaceDecal('floor_stencil_decal', slabS, matStencil, [0.30, 0.15], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0.36, 0.02], conformToSurface: 'auto'
    });

    // 8. Standard modular & hinge sockets + analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, -L.pitDepth + L.sumpFloorThick + 0.02, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, 0.006, frameCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([slabN, slabS, slabW, slabE, sumpFloor], {
        name: 'col_floor_frame', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(lidOff, {
        name: 'col_grate_hatch', type: 'box', parentNode: lidOff, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}