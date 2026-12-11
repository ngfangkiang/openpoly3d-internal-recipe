// Asset: magma_vent | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi volcanic magma vent diorama with caldera pool, basalt columns, side fumarole & crystal clusters.
export const meta = {
    id: 'magma_vent',
    name: 'Magma Vent',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hazard_emitter', 'night_glow', 'equippable_sockets'],
    sceneTags: ['volcano', 'magma', 'lava', 'vent', 'fumarole', 'basalt', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_magma', options: ['basalt_magma', 'obsidian_azure', 'sulfur_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ventHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.8, step: 0.1 },
        hasSideSpout: { type: 'boolean', group: 'structure', default: true },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Magma Vent', values: { colorway: 'basalt_magma', accentColor: '', ventHeight: 2.1, hasSideSpout: true, hasCrystalCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Ash Cone', values: { colorway: 'sulfur_ash', accentColor: '', ventHeight: 1.5, hasSideSpout: false, hasCrystalCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Caldera Spire', values: { colorway: 'basalt_magma', accentColor: '', ventHeight: 2.8, hasSideSpout: true, hasCrystalCluster: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Azure Rift Night', values: { colorway: 'obsidian_azure', accentColor: '#00E5FF', ventHeight: 2.3, hasSideSpout: true, hasCrystalCluster: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sulfur Crystal Mound', values: { colorway: 'sulfur_ash', accentColor: '#FF6A1A', ventHeight: 1.9, hasSideSpout: false, hasCrystalCluster: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_bridge_arch', 'volcanic_crystal_node', 'lava_geyser_hazard', 'charred_basalt_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_magma', 'obsidian_azure', 'sulfur_ash'], 'basalt_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ventHeight = clamp(options.ventHeight, 1.5, 2.8, 2.1);
    const hasSideSpout = options.hasSideSpout !== undefined ? Boolean(options.hasSideSpout) : true;
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, ventHeight, hasSideSpout, hasCrystalCluster, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        basalt_magma: { basalt: '#434852', ash: '#2D3138', sulfur: '#A67C37', obsidian: '#20242C', crystal: '#E88B2E', glow: '#FF5E1A' },
        obsidian_azure: { basalt: '#353C49', ash: '#222731', sulfur: '#5D7086', obsidian: '#181C24', crystal: '#35C8E8', glow: '#00E5FF' },
        sulfur_ash: { basalt: '#56534D', ash: '#3B3935', sulfur: '#C4A542', obsidian: '#2A2826', crystal: '#E6C24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ventH: ventHeight * S,
        rApron: 1.58 * S,
        apronH: 0.34 * S,
        rChimneyBase: 1.06 * S,
        rChimneyWaist: 0.64 * S,
        rChimneyRim: 0.72 * S,
        rCraterInner: 0.48 * S,
        craterFloorY: (ventHeight - 0.24) * S,
        chimneyTopY: ventHeight * S,
        rSideBase: 0.44 * S,
        rSideRim: 0.26 * S,
        sideH: Math.max(0.85, ventHeight * 0.56) * S,
        hasSideSpout,
        hasCrystalCluster
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matAsh = makeMat('mat_vent_ash', 'primary_surface', {
        color: pal.ash, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matSulfur = makeMat('mat_vent_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.74, metalness: 0.04, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_vent_obsidian', 'metal_hardware', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.24, hdrMetalness: 0.52, clearcoat: 0.42, clearcoatRoughness: 0.16
    });
    const matCrystal = makeMat('mat_vent_crystal', 'secondary_trim', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16, clearcoat: 0.50, clearcoatRoughness: 0.12
    });
    const matMagma = makeMat('mat_vent_magma', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.84, 1.16] });

    const matMagmaCrackle = makeCanvasDecal('mat_vent_magma_crackle', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#FFF2B2');
        grad.addColorStop(0.45, glowHex);
        grad.addColorStop(0.82, '#8E230B');
        grad.addColorStop(1, '#261C1B');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = '#2B2528';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.22, cy + Math.sin(a) * rad * 0.22);
            ctx2d.quadraticCurveTo(
                cx + Math.cos(a + 0.35) * rad * 0.56,
                cy + Math.sin(a + 0.35) * rad * 0.56,
                cx + Math.cos(a + 0.12) * rad * 0.92,
                cy + Math.sin(a + 0.12) * rad * 0.92
            );
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#332C2F';
        for (let j = 0; j < 5; j++) {
            const a = (j / 5) * Math.PI * 2 + 0.85;
            const rr = rad * (0.42 + (j % 2) * 0.22);
            ctx2d.beginPath();
            ctx2d.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, w * 0.085, w * 0.052, a, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.22, metalness: 0.04, clipCircle: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_ash) matByName.mat_vent_ash.color.set(p.ash);
        if (matByName.mat_vent_sulfur) matByName.mat_vent_sulfur.color.set(p.sulfur);
        if (matByName.mat_vent_obsidian) matByName.mat_vent_obsidian.color.set(p.obsidian);
        if (matByName.mat_vent_crystal) matByName.mat_vent_crystal.color.set(p.crystal);
        if (matByName.mat_vent_magma) {
            matByName.mat_vent_magma.color.set(g);
            setDayEmissive(matByName.mat_vent_magma, g, 0.68);
            setNightEmissive(matByName.mat_vent_magma, g, 1.65);
        }
        if (matByName.mat_vent_magma_crackle) {
            setDayEmissive(matByName.mat_vent_magma_crackle, g, 0.55);
            setNightEmissive(matByName.mat_vent_magma_crackle, g, 1.45);
        }
    });

    // 1. Primary Volcanic Apron Plinth (watertight closed lathe solid, seated at y = 0)
    const apronGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rApron * 0.96, 0],
        [L.rApron, L.apronH * 0.28],
        [L.rApron * 0.92, L.apronH * 0.72],
        [L.rApron * 0.78, L.apronH],
        [0, L.apronH]
    ], 18, [1.04, 1.0, 0.96], 42));
    const apronMesh = markNamedPart(makeMesh('vent_base_apron', apronGeo, matAsh));
    animGroup.add(apronMesh);

    // Secondary stepped crust shelf for diorama layering (zero coplanar overlap)
    const shelfGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.04 * S],
        [L.rApron * 0.78, 0.04 * S],
        [L.rApron * 0.80, L.apronH + 0.09 * S],
        [L.rApron * 0.66, L.apronH + 0.16 * S],
        [0, L.apronH + 0.16 * S]
    ], 14, [0.96, 1.0, 1.05], 38));
    const shelfMesh = markNamedPart(makeMesh('vent_crust_shelf', shelfGeo, matBasalt));
    animGroup.add(shelfMesh);

    // 2. Main Sculpted Volcanic Chimney Cone with Recessed Caldera Bowl
    const h = L.ventH;
    const chimneyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.06 * S],
        [L.rChimneyBase * 1.05, 0.06 * S],
        [L.rChimneyBase, h * 0.16],
        [L.rChimneyBase * 0.82, h * 0.36],
        [L.rChimneyWaist, h * 0.62],
        [L.rChimneyRim * 0.96, h * 0.86],
        [L.rChimneyRim, h * 0.95],
        [L.rChimneyRim * 0.86, h],
        [L.rCraterInner * 1.06, h * 0.97],
        [L.rCraterInner, L.craterFloorY],
        [0, L.craterFloorY]
    ], 20, [1.03, 1.0, 0.97], 36));
    const chimneyMesh = markNamedPart(makeMesh('vent_chimney_core', chimneyGeo, matBasalt));
    animGroup.add(chimneyMesh);

    // Sulfur mineral crust collar hugging the upper chimney rim
    const sulfurCollarGeo = makeLatheProfile([
        [0, h * 0.76],
        [L.rChimneyRim * 0.95, h * 0.76],
        [L.rChimneyRim * 1.03, h * 0.84],
        [L.rChimneyRim * 1.01, h * 0.91],
        [L.rChimneyRim * 0.84, h * 0.93],
        [0, h * 0.93]
    ], 16, [1.04, 1.0, 0.98], 40);
    const sulfurCollar = markNamedPart(makeMesh('vent_sulfur_collar', sulfurCollarGeo, matSulfur));
    animGroup.add(sulfurCollar);

    // 3. Glowing Magma Pool inside Caldera + 512px Crackle Decal + Cooled Slag Islands
    const rPool = L.rCraterInner * 1.04;
    const poolTopY = L.craterFloorY + 0.11 * S;
    const magmaPoolGeo = makeLatheProfile([
        [0, L.craterFloorY - 0.04 * S],
        [rPool, L.craterFloorY - 0.04 * S],
        [rPool, poolTopY - 0.02 * S],
        [rPool * 0.92, poolTopY],
        [0, poolTopY]
    ], 18, null, 35);
    const magmaPool = markNamedPart(makeMesh('vent_magma_pool', magmaPoolGeo, matMagma, false));
    animGroup.add(magmaPool);

    const crackleDiam = rPool * 1.72;
    mountSurfaceDecal('vent_magma_crackle', magmaPool, matMagmaCrackle, [crackleDiam, crackleDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const slagGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.95, seed: 11
    })));
    const slagCoords = [
        [0.16 * S, poolTopY + 0.015 * S, 0.10 * S, 0.95, 0.4],
        [-0.18 * S, poolTopY + 0.018 * S, -0.06 * S, 1.10, 2.1],
        [0.02 * S, poolTopY + 0.012 * S, -0.20 * S, 0.78, 4.0]
    ];
    for (const [si, [sx, sy, sz, sc, ry]] of slagCoords.entries()) {
        const slag = makeMesh(`vent_slag_island_${si + 1}`, slagGeo, matObsidian);
        slag.position.set(sx, sy, sz);
        slag.scale.setScalar(sc);
        slag.rotation.set((rand() - 0.5) * 0.1, ry, (rand() - 0.5) * 0.1);
        animGroup.add(slag);
    }
    slagGeo.dispose();

    // 4. Sculpted Organic Basalt Buttress Ridges via makeImplicitBlob (360° silhouette & back_34 richness)
    const buttressAngles = [0.55, 2.15, 3.65, 5.15];
    for (const [bi, ang] of buttressAngles.entries()) {
        const bHeight = h * (0.48 + (bi % 2) * 0.14);
        const buttGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', a: [0, 0.08 * S, 0], b: [0.16 * S, bHeight * 0.55, 0], r: 0.30 * S },
            { op: 'add', a: [0.14 * S, bHeight * 0.45, 0], b: [0.02 * S, bHeight, 0], r: 0.21 * S },
            { op: 'add', pos: [0.26 * S, 0.18 * S, 0.06 * S], r: 0.24 * S },
            { op: 'sub', pos: [0.34 * S, bHeight * 0.58, -0.08 * S], r: 0.15 * S }
        ], { resolution: 14, blend: 0.16, noiseAmp: 0.028, seed: 30 + bi * 7 })));
        const butt = makeMesh(`vent_buttress_${bi + 1}`, buttGeo, bi % 2 === 0 ? matBasalt : matAsh);
        const rPlace = L.rChimneyBase * 0.72;
        butt.position.set(Math.cos(ang) * rPlace, 0.02 * S, Math.sin(ang) * rPlace);
        butt.rotation.y = -ang;
        animGroup.add(butt);
    }

    // 5. Jagged Caldera Rim Crags (framing the crater lip with organic micro-tilts)
    const rimRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.22 * S, {
        wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.85, seed: 19
    })));
    const rimCount = 7;
    for (let i = 0; i < rimCount; i++) {
        const ang = (i / rimCount) * Math.PI * 2 + 0.25;
        // Leave a clean low notch at front-right (~0.95 rad) for the lava spillway
        const notchDrop = (hasSideSpout && i === 1) ? -0.14 * S : 0;
        const rk = makeMesh(`vent_rim_crag_${i + 1}`, rimRockGeo, i % 3 === 0 ? matObsidian : matBasalt);
        const rLip = L.rChimneyRim * 0.88;
        rk.position.set(Math.cos(ang) * rLip, h - 0.02 * S + notchDrop, Math.sin(ang) * rLip);
        rk.scale.set(0.85 + (i % 3) * 0.16, 0.75 + ((i + 1) % 3) * 0.22, 0.85 + (i % 2) * 0.18);
        rk.rotation.set((rand() - 0.5) * 0.22, -ang, (rand() - 0.5) * 0.22);
        animGroup.add(rk);
    }
    rimRockGeo.dispose();

    // 6. Glowing Magma Fissure Veins embedded on chimney flanks (front & back 3/4 accents)
    const fissureAngles = [-0.45, 2.65, 4.35];
    for (const [fi, ang] of fissureAngles.entries()) {
        const c = Math.cos(ang), s = Math.sin(ang);
        const fPts = [
            [c * L.rChimneyBase * 0.94, L.apronH + 0.04 * S, s * L.rChimneyBase * 0.94],
            [c * L.rChimneyBase * 0.78 + s * 0.08 * S, h * 0.36, s * L.rChimneyBase * 0.78 - c * 0.08 * S],
            [c * L.rChimneyWaist * 0.99 - s * 0.05 * S, h * 0.62, s * L.rChimneyWaist * 0.99 + c * 0.05 * S],
            [c * L.rChimneyRim * 0.92, h * 0.84, s * L.rChimneyRim * 0.92]
        ];
        const veinGeo = makeTaperedTube(fPts, [0.055 * S, 0.045 * S, 0.036 * S, 0.025 * S], 10, 6, { capEnds: true });
        const vein = makeMesh(`vent_fissure_vein_${fi + 1}`, veinGeo, matMagma, false);
        animGroup.add(vein);
    }

    // 7. Hexagonal Basalt Columns clustered around back-left & front-left flanks
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * 0.20 * S, Math.sin(a) * 0.20 * S]);
    }
    const colSpecs = [
        [-1.08 * S, -0.52 * S, 0.98 * S, 1.05, 0.05],
        [-0.84 * S, -0.82 * S, 1.24 * S, 0.95, -0.04],
        [-1.22 * S, -0.22 * S, 0.66 * S, 0.88, 0.07],
        [0.92 * S, -0.78 * S, 0.84 * S, 0.96, -0.05],
        [-0.64 * S, 1.02 * S, 0.58 * S, 0.90, 0.04],
        [-0.95 * S, 0.78 * S, 0.76 * S, 0.86, -0.06]
    ];
    for (const [ci, [cx, cz, ch, sc, tilt]] of colSpecs.entries()) {
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, ch, 0.022 * S, {
            axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
        }));
        const col = makeMesh(`vent_basalt_col_${ci + 1}`, colGeo, ci % 2 === 0 ? matBasalt : matAsh);
        col.position.set(cx, 0.04 * S + ch * 0.5, cz);
        col.scale.set(sc, 1.0, sc);
        col.rotation.set(tilt, ci * 0.55, -tilt * 0.8);
        animGroup.add(col);
    }

    // 8. Structure Knob A: Asymmetric Side Parasitic Fumarole Spout + Molten Lava Spillway
    const sideGroupNodes = [];
    if (L.hasSideSpout) {
        const sx = 0.88 * S, sz = 0.42 * S;
        const sideConeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.06 * S],
            [L.rSideBase, 0.06 * S],
            [L.rSideBase * 0.82, L.sideH * 0.45],
            [L.rSideRim * 1.05, L.sideH * 0.86],
            [L.rSideRim, L.sideH],
            [L.rSideRim * 0.62, L.sideH * 0.96],
            [L.rSideRim * 0.56, L.sideH * 0.78],
            [0, L.sideH * 0.78]
        ], 14, null, 38));
        const sideCone = markNamedPart(makeMesh('vent_side_spout', sideConeGeo, matBasalt));
        sideCone.position.set(sx, 0, sz);
        sideCone.rotation.set(0.08, 0, -0.14);
        animGroup.add(sideCone);
        sideGroupNodes.push(sideCone);

        const sideMagmaGeo = makeLatheProfile([
            [0, L.sideH * 0.76],
            [L.rSideRim * 0.60, L.sideH * 0.76],
            [L.rSideRim * 0.56, L.sideH * 0.92],
            [0, L.sideH * 0.92]
        ], 12, null, 30);
        const sideMagma = makeMesh('vent_side_magma', sideMagmaGeo, matMagma, false);
        sideMagma.position.set(sx, 0, sz);
        sideMagma.rotation.set(0.08, 0, -0.14);
        animGroup.add(sideMagma);
        sideGroupNodes.push(sideMagma);

        // Lava spillway flowing from main caldera notch down the front-right slope
        const spillPts = [
            [0.36 * S, h - 0.14 * S, 0.48 * S],
            [0.52 * S, h * 0.68, 0.68 * S],
            [0.58 * S, h * 0.36, 0.92 * S],
            [0.44 * S, L.apronH + 0.06 * S, 1.18 * S],
            [0.34 * S, L.apronH + 0.02 * S, 1.32 * S]
        ];
        const spillGeo = makeTaperedTube(spillPts, [0.11 * S, 0.10 * S, 0.12 * S, 0.14 * S, 0.16 * S], 14, 8, {
            profile: 'd_trim', aspect: 0.45, capEnds: true
        });
        const spillMesh = markNamedPart(makeMesh('vent_lava_spillway', spillGeo, matMagma, false));
        animGroup.add(spillMesh);

        // Cooled obsidian puddle rim at the bottom of the spillway
        const puddleGeo = makeLatheProfile([
            [0, L.apronH - 0.04 * S],
            [0.32 * S, L.apronH - 0.04 * S],
            [0.34 * S, L.apronH + 0.05 * S],
            [0.26 * S, L.apronH + 0.07 * S],
            [0, L.apronH + 0.07 * S]
        ], 12, [1.15, 1.0, 0.90], 35);
        const puddleRim = makeMesh('vent_lava_puddle_rim', puddleGeo, matObsidian);
        puddleRim.position.set(0.32 * S, 0, 1.24 * S);
        animGroup.add(puddleRim);
    }

    // 9. Structure Knob B: Glossy Volcanic Crystal Clusters + Floating Rising Embers
    if (L.hasCrystalCluster) {
        const makeShardGeo = (rBot, len) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rBot, 0],
            [rBot * 0.92, len * 0.68],
            [0, len]
        ], 6, null, 20)));

        const clusterSpecs = [
            // Front-left sulfur/amber crystal cluster seated on crust shelf
            [-0.86 * S, L.apronH + 0.06 * S, 0.62 * S, 0.11 * S, 0.56 * S, 0.22, 0.4, 0.28],
            [-0.72 * S, L.apronH + 0.08 * S, 0.74 * S, 0.085 * S, 0.42 * S, 0.34, 1.1, 0.14],
            [-0.96 * S, L.apronH + 0.04 * S, 0.46 * S, 0.075 * S, 0.34 * S, 0.18, -0.6, 0.42],
            // Back-right obsidian/mineral crystal cluster for back_34 focal interest
            [0.74 * S, L.apronH + 0.06 * S, -0.82 * S, 0.115 * S, 0.62 * S, -0.26, 2.2, -0.22],
            [0.60 * S, L.apronH + 0.08 * S, -0.94 * S, 0.085 * S, 0.44 * S, -0.35, 2.9, -0.10],
            [0.88 * S, L.apronH + 0.04 * S, -0.66 * S, 0.075 * S, 0.36 * S, -0.15, 1.6, -0.36]
        ];
        for (const [ki, [kx, ky, kz, kr, kl, rx, ry, rz]] of clusterSpecs.entries()) {
            const shardGeo = makeShardGeo(kr, kl);
            const shard = makeMesh(`vent_crystal_${ki + 1}`, shardGeo, ki % 3 === 2 ? matObsidian : matCrystal);
            shard.position.set(kx, ky, kz);
            shard.rotation.set(rx, ry, rz);
            animGroup.add(shard);
        }

        // Stylized levitating ember motes rising above the caldera throat
        const emberGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 5, amp: 0.18, seed: 41 }));
        const emberCoords = [
            [0.14 * S, h + 0.22 * S, 0.08 * S, 1.0],
            [-0.18 * S, h + 0.38 * S, -0.10 * S, 0.82],
            [0.04 * S, h + 0.54 * S, 0.16 * S, 0.68],
            [-0.08 * S, h + 0.28 * S, 0.20 * S, 0.74]
        ];
        for (const [ei, [ex, ey, ez, sc]] of emberCoords.entries()) {
            const ember = makeMesh(`vent_ember_${ei + 1}`, emberGeo, matMagma, false);
            ember.position.set(ex, ey, ez);
            ember.scale.setScalar(sc);
            ember.userData.allowFloat = true;
            animGroup.add(ember);
        }
        emberGeo.dispose();
    }

    // 10. Hardware Interface Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rApron + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [0, h + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail', 'vfx_thruster'] });
    addSocket('roof_mount', animGroup, [0, h + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([apronMesh, shelfMesh], { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(chimneyMesh, { name: 'col_vent_chimney', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'terrain' });
    if (sideGroupNodes.length > 0) {
        addAutoCollider(sideGroupNodes, { name: 'col_vent_side_spout', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}