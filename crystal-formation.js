// Asset: crystal_formation | Pack: nature | OpenPoly3D V1.0 Recipe
// Faceted quartz & mineral crystal cluster emerging from a chiseled basalt outcrop with optional rune plinth.

export const meta = {
    id: 'crystal_formation',
    name: 'Crystal Formation',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'equippable_sockets', 'biome_scatter'],
    sceneTags: ['crystal', 'mineral', 'quartz', 'geode', 'rock', 'nature', 'cave', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_quartz', options: ['amethyst_quartz', 'azure_aether', 'emerald_jade', 'amber_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterHeight: { type: 'number', group: 'proportion', default: 1.4, min: 1.0, max: 2.0, step: 0.2 },
        spireCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasRunePlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Geode', values: { colorway: 'amethyst_quartz', accentColor: '', clusterHeight: 1.4, spireCount: 6, hasRunePlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Jade Outcrop', values: { colorway: 'emerald_jade', accentColor: '', clusterHeight: 1.0, spireCount: 4, hasRunePlinth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Aether Spire', values: { colorway: 'azure_aether', accentColor: '', clusterHeight: 2.0, spireCount: 8, hasRunePlinth: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminescent Cavern', values: { colorway: 'azure_aether', accentColor: '#00E5FF', clusterHeight: 1.6, spireCount: 7, hasRunePlinth: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Citrine Vein Cluster', values: { colorway: 'amber_citrine', accentColor: '#FF9E2C', clusterHeight: 1.2, spireCount: 5, hasRunePlinth: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['glowing_mushroom_cluster', 'ancient_mossy_monolith', 'cave_crystal_lantern', 'stylized_boulder_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_quartz', 'azure_aether', 'emerald_jade', 'amber_citrine'], 'amethyst_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterHeight = clamp(options.clusterHeight, 1.0, 2.0, 1.4);
    const spireCount = clampInt(options.spireCount, 4, 8, 6);
    const hasRunePlinth = options.hasRunePlinth !== undefined ? Boolean(options.hasRunePlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterHeight, spireCount, hasRunePlinth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_quartz: { crystal: '#8A4FFF', crystalSub: '#B57BFF', glow: '#FF4FD8', rock: '#4F5663', trim: '#7A8394', moss: '#4C9A52', ore: '#D4A24C' },
        azure_aether: { crystal: '#2B8CFF', crystalSub: '#68C4FF', glow: '#00E5FF', rock: '#485261', trim: '#73859C', moss: '#3F8E72', ore: '#C8B878' },
        emerald_jade: { crystal: '#24B46E', crystalSub: '#6CE09E', glow: '#5CFFB0', rock: '#4C5450', trim: '#72807A', moss: '#5BA846', ore: '#D4A24C' },
        amber_citrine: { crystal: '#E88B28', crystalSub: '#FFC154', glow: '#FF9E2C', rock: '#5A504B', trim: '#877870', moss: '#6B9444', ore: '#D8B058' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_quartz;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.78 * S,
        baseH: 0.44 * S,
        heroH: clusterHeight * S,
        rHero: 0.21 * S,
        plinthH: 0.14 * S,
        rPlinth: 0.92 * S,
        spireCount,
        hasRunePlinth
    });

    const matRock = makeMat('mat_crystal_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_crystal_matrix', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matMoss = makeMat('mat_crystal_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02, microKind: 'stone'
    });
    const matOre = makeMat('mat_crystal_ore', 'metal_hardware', {
        color: pal.ore, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystalMain = makeMat('mat_crystal_main', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.18 : 0.04,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.18
    });
    const matCrystalSub = makeMat('mat_crystal_sub', 'secondary_trim', {
        color: pal.crystalSub, roughness: 0.16, metalness: 0.14,
        clearcoat: 0.75, clearcoatRoughness: 0.10,
        emissive: pal.crystalSub, emissiveIntensity: nightMode ? 0.14 : 0.03,
        dayEmissive: pal.crystalSub, dayEmissiveIntensity: 0.03,
        nightEmissive: pal.crystalSub, nightEmissiveIntensity: 0.14
    });
    const matCrystalSheen = makeMat('mat_crystal_sheen', 'glass_clear', {
        color: pal.crystalSub, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_quartz;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crystal_rock) matByName.mat_crystal_rock.color.set(p.rock);
        if (matByName.mat_crystal_matrix) matByName.mat_crystal_matrix.color.set(p.trim);
        if (matByName.mat_crystal_moss) matByName.mat_crystal_moss.color.set(p.moss);
        if (matByName.mat_crystal_ore) matByName.mat_crystal_ore.color.set(p.ore);
        if (matByName.mat_crystal_main) {
            matByName.mat_crystal_main.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_main, p.crystal, 0.04);
            setNightEmissive(matByName.mat_crystal_main, p.crystal, 0.18);
        }
        if (matByName.mat_crystal_sub) {
            matByName.mat_crystal_sub.color.set(p.crystalSub);
            setDayEmissive(matByName.mat_crystal_sub, p.crystalSub, 0.03);
            setNightEmissive(matByName.mat_crystal_sub, p.crystalSub, 0.14);
        }
        if (matByName.mat_crystal_sheen) matByName.mat_crystal_sheen.color.set(p.crystalSub);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.32);
            setNightEmissive(matByName.mat_crystal_core, g, 1.55);
        }
    });

    const buildCrystalSpireGeo = (rBot, rShoulder, h, sides = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBot, 0.03 * h],
            [rShoulder, 0.70 * h],
            [rShoulder * 0.88, 0.78 * h],
            [0, h]
        ], sides);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.24);
    };

    const baseGroup = makeGroup('bedrock_cluster');
    const spireGroup = makeGroup('crystal_spires');
    animGroup.add(baseGroup, spireGroup);

    // 1. Primary Chiseled Basalt Bedrock (makeImplicitBlob + makeFaceted, bottom seated >= 0)
    const rockGeoRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.20 * S, 0], rx: L.rBase * 0.88, ry: L.baseH * 0.62, rz: L.rBase * 0.82 },
        { op: 'add', pos: [-0.30 * S, 0.18 * S, 0.22 * S], rx: 0.44 * S, ry: 0.28 * S, rz: 0.40 * S },
        { op: 'add', pos: [0.34 * S, 0.16 * S, -0.20 * S], rx: 0.46 * S, ry: 0.26 * S, rz: 0.42 * S },
        { op: 'add', pos: [-0.12 * S, 0.24 * S, -0.34 * S], rx: 0.42 * S, ry: 0.32 * S, rz: 0.36 * S },
        { op: 'sub', pos: [0.46 * S, 0.26 * S, 0.34 * S], r: 0.26 * S }
    ], { resolution: 22, blend: 0.14, noiseAmp: 0.022, seed: 41 });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rockGeoRaw), 0.14);
    rockGeo.computeBoundingBox();
    const rockLiftY = rockGeo.boundingBox ? -rockGeo.boundingBox.min.y : 0;
    const baseRock = markNamedPart(makeMesh('crystal_bedrock_main', rockGeo, matRock));
    baseRock.position.set(0, rockLiftY, 0);
    baseGroup.add(baseRock);

    // Supporting flank boulders (bottoms >= 0.004 * S)
    const flankSpecs = [
        { name: 'flank_boulder_fl', pos: [-0.52 * S, 0.16 * S, 0.38 * S], r: 0.24 * S, sx: 1.2, sy: 0.72, sz: 1.05, rotY: 0.4 },
        { name: 'flank_boulder_br', pos: [0.54 * S, 0.18 * S, -0.34 * S], r: 0.26 * S, sx: 1.15, sy: 0.78, sz: 1.1, rotY: -0.7 },
        { name: 'flank_boulder_bl', pos: [-0.46 * S, 0.15 * S, -0.44 * S], r: 0.22 * S, sx: 1.1, sy: 0.70, sz: 1.2, rotY: 1.2 }
    ];
    for (const fb of flankSpecs) {
        const gRaw = makeSmoothBlob(fb.r, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: fb.sx, scaleY: fb.sy, scaleZ: fb.sz, seed: Math.round(fb.rotY * 100) + 17 });
        const gFac = bakeConvexEdgeHighlight(makeFaceted(gRaw), 0.14);
        gFac.computeBoundingBox();
        const minY = gFac.boundingBox ? gFac.boundingBox.min.y : -fb.r * fb.sy;
        const m = makeMesh(fb.name, gFac, matRock);
        m.position.set(fb.pos[0], Math.max(fb.pos[1], -minY + 0.005 * S), fb.pos[2]);
        m.rotation.set(0, fb.rotY, 0);
        baseGroup.add(m);
    }

    // 2. Hero Central Crystal Spire + Translucent Outer Sheen Shell
    const heroBaseY = L.baseH * 0.56;
    const heroTiltX = 0.09;
    const heroTiltZ = -0.07;
    const heroGeo = buildCrystalSpireGeo(L.rHero * 1.04, L.rHero * 0.90, L.heroH, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_spire_hero', heroGeo, matCrystalMain));
    heroSpire.position.set(-0.04 * S, heroBaseY, -0.02 * S);
    heroSpire.rotation.set(heroTiltX, 0.26, heroTiltZ);
    spireGroup.add(heroSpire);

    const sheenGeo = buildCrystalSpireGeo(L.rHero * 1.10, L.rHero * 0.96, L.heroH * 1.015, 6);
    const heroSheen = makeMesh('crystal_spire_hero_sheen', sheenGeo, matCrystalSheen, false);
    heroSheen.position.copy(heroSpire.position);
    heroSheen.rotation.copy(heroSpire.rotation);
    spireGroup.add(heroSheen);

    // 3. Secondary & Tertiary Ring of Crystal Spires (controlled by spireCount 4..8)
    const ringPresets = [
        { ang: 0.42, dist: 0.34, hFrac: 0.74, rFrac: 0.72, tilt: 0.34, sides: 6, sub: false },
        { ang: 1.72, dist: 0.38, hFrac: 0.66, rFrac: 0.66, tilt: 0.40, sides: 6, sub: true },
        { ang: 2.86, dist: 0.36, hFrac: 0.78, rFrac: 0.74, tilt: 0.30, sides: 6, sub: false },
        { ang: 4.18, dist: 0.40, hFrac: 0.58, rFrac: 0.62, tilt: 0.44, sides: 5, sub: true },
        { ang: 5.38, dist: 0.35, hFrac: 0.62, rFrac: 0.64, tilt: 0.38, sides: 6, sub: false },
        { ang: 1.05, dist: 0.46, hFrac: 0.48, rFrac: 0.54, tilt: 0.50, sides: 5, sub: true },
        { ang: 3.52, dist: 0.48, hFrac: 0.45, rFrac: 0.52, tilt: 0.52, sides: 5, sub: false },
        { ang: 4.82, dist: 0.45, hFrac: 0.42, rFrac: 0.48, tilt: 0.56, sides: 5, sub: true }
    ];
    for (let i = 0; i < L.spireCount; i++) {
        const sp = ringPresets[i];
        const cx = Math.cos(sp.ang) * sp.dist * S;
        const cz = Math.sin(sp.ang) * sp.dist * S;
        const spH = L.heroH * sp.hFrac;
        const rSp = L.rHero * sp.rFrac;
        const spGeo = buildCrystalSpireGeo(rSp * 1.05, rSp * 0.88, spH, sp.sides);
        const spMesh = markNamedPart(makeMesh(`crystal_spire_${i + 1}`, spGeo, sp.sub ? matCrystalSub : matCrystalMain));
        spMesh.position.set(cx, L.baseH * 0.44, cz);
        const outDirX = Math.cos(sp.ang);
        const outDirZ = Math.sin(sp.ang);
        spMesh.rotation.set(outDirZ * sp.tilt, sp.ang + 0.35, -outDirX * sp.tilt);
        spireGroup.add(spMesh);
    }

    // 4. Asymmetric Geode Pocket Mini-Cluster (front-right carved hollow)
    const geodeOrigin = [0.34 * S, L.baseH * 0.46, 0.28 * S];
    for (let g = 0; g < 3; g++) {
        const gAng = -0.35 + g * 0.55;
        const gH = (0.28 + g * 0.06) * S;
        const gGeo = buildCrystalSpireGeo(0.055 * S, 0.048 * S, gH, 5);
        const gMesh = makeMesh(`geode_mini_crystal_${g + 1}`, gGeo, g === 1 ? matCore : matCrystalSub, g !== 1);
        gMesh.position.set(geodeOrigin[0] + Math.cos(gAng) * 0.06 * S, geodeOrigin[1], geodeOrigin[2] + Math.sin(gAng) * 0.06 * S);
        gMesh.rotation.set(0.55 + g * 0.08, gAng, -0.45 - g * 0.06);
        spireGroup.add(gMesh);
    }

    // 5. Mineral Matrix Collars, Pyrite Ore Cubes, Basal Glow Nodes & Moss Cushions
    const collarCoords = [
        [-0.04 * S, L.baseH * 0.72, -0.02 * S, 0.28 * S, 0.14 * S],
        [0.24 * S, L.baseH * 0.62, 0.14 * S, 0.20 * S, 0.11 * S],
        [-0.26 * S, L.baseH * 0.64, -0.18 * S, 0.22 * S, 0.12 * S]
    ];
    for (const [ci, [cx, cy, cz, rC, hC]] of collarCoords.entries()) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rC, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: hC / rC, scaleZ: 1.05, seed: 70 + ci })), 0.16);
        const cm = makeMesh(`mineral_collar_${ci + 1}`, cGeo, matTrim);
        cm.position.set(cx, cy, cz);
        baseGroup.add(cm);
    }

    const oreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.015 * S, 1, 2.6));
    const oreSpots = [
        [0.44 * S, L.baseH * 0.56, -0.12 * S, 0.35, 0.52, -0.24],
        [-0.42 * S, L.baseH * 0.54, 0.18 * S, -0.28, 0.85, 0.32],
        [0.08 * S, L.baseH * 0.62, -0.44 * S, 0.42, -0.40, 0.20]
    ];
    for (const [oi, [ox, oy, oz, rx, ry, rz]] of oreSpots.entries()) {
        const om = makeMesh(`pyrite_ore_${oi + 1}`, oreGeo, matOre);
        om.position.set(ox, oy, oz);
        om.rotation.set(rx, ry, rz);
        baseGroup.add(om);
    }
    oreGeo.dispose();

    const coreNodeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.1, scaleY: 0.8, scaleZ: 1.1, seed: 91 })), 0.12);
    for (const [ni, [nx, ny, nz]] of [
        [0.14 * S, L.baseH * 0.78, 0.16 * S],
        [-0.18 * S, L.baseH * 0.76, 0.12 * S],
        [-0.06 * S, L.baseH * 0.78, -0.22 * S]
    ].entries()) {
        const nm = makeMesh(`crystal_energy_node_${ni + 1}`, coreNodeGeo, matCore, false);
        nm.position.set(nx, ny, nz);
        spireGroup.add(nm);
    }
    coreNodeGeo.dispose();

    const mossSpots = [
        [-0.48 * S, L.baseH * 0.58, 0.32 * S, 0.16 * S],
        [0.48 * S, L.baseH * 0.52, -0.30 * S, 0.18 * S],
        [-0.36 * S, L.baseH * 0.56, -0.40 * S, 0.15 * S]
    ];
    for (const [mi, [mx, my, mz, rM]] of mossSpots.entries()) {
        const mGeo = makeSmoothBlob(rM, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.2, seed: 120 + mi });
        const mm = makeMesh(`rock_moss_pad_${mi + 1}`, mGeo, matMoss);
        mm.position.set(mx, my, mz);
        mm.rotation.set(0, rand() * Math.PI, 0);
        baseGroup.add(mm);
    }

    // 6. Optional Carved Rune Plinth Collar, Recessed Rune Tablet & Brass Survey Stakes
    if (L.hasRunePlinth) {
        const plinthRaw = makeLatheProfile([
            [0, 0],
            [L.rPlinth, 0.01 * S],
            [L.rPlinth * 0.96, L.plinthH * 0.76],
            [L.rPlinth * 0.86, L.plinthH],
            [0, L.plinthH]
        ], 8);
        const plinthMesh = markNamedPart(makeMesh('crystal_rune_plinth', bakeConvexEdgeHighlight(makeFaceted(plinthRaw), 0.16), matTrim));
        plinthMesh.position.set(0, 0, 0);
        baseGroup.add(plinthMesh);

        const tabletW = 0.36 * S;
        const tabletH = 0.42 * S;
        const tabletD = 0.12 * S;
        const tabletMesh = markNamedPart(makeMesh('crystal_rune_tablet', makeRecessedPanel(tabletW, tabletH, tabletD, 0.045 * S, 0.04 * S, 0.014 * S), matTrim));
        tabletMesh.position.set(-0.34 * S, L.plinthH + tabletH * 0.44, L.rBase * 0.78);
        tabletMesh.rotation.set(-0.14, -0.42, 0);
        baseGroup.add(tabletMesh);

        const runeDecalMat = makeCanvasDecal('mat_crystal_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#242A36', primaryColor: pal.crystalSub, accentColor: glowHex });
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = Math.max(4, w * 0.025);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.18);
            ctx2d.lineTo(w * 0.70, h * 0.50);
            ctx2d.lineTo(w * 0.5, h * 0.82);
            ctx2d.lineTo(w * 0.30, h * 0.50);
            ctx2d.closePath();
            ctx2d.stroke();
        }, {
            width: 512, height: 512, roughness: 0.24, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('crystal_rune_glyph', tabletMesh, runeDecalMat, [tabletW * 0.68, tabletH * 0.68], {
            face: '+z', insideRecess: true, recessDepth: 0.04 * S, surfaceOffset: 0.005 * S, parent: tabletMesh
        });

        const stakeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5));
        for (const [si, sx, sz] of [[1, 0.68 * S, 0.42 * S], [2, -0.68 * S, -0.36 * S]]) {
            const pBot = [sx, L.plinthH * 0.65, sz];
            const pTop = [sx * 0.94, L.plinthH + 0.26 * S, sz * 0.94];
            makeStrutBetween(`survey_stake_${si}`, pBot, pTop, 0.024 * S, matOre, { parent: baseGroup, embed: 0.03 * S });
            const cap = makeMesh(`survey_stake_cap_${si}`, stakeCapGeo, matOre);
            cap.position.set(pTop[0], pTop[1] + 0.01 * S, pTop[2]);
            baseGroup.add(cap);
        }
        stakeCapGeo.dispose();
    }

    const heroTopY = heroBaseY + L.heroH * Math.cos(heroTiltX) * Math.cos(heroTiltZ);
    addSocket('front_entry', animGroup, [0, L.hasRunePlinth ? L.plinthH : 0.02 * S, L.rBase + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.04 * S, heroTopY + 0.02 * S, -0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.baseH + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_crystal_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireGroup, { name: 'col_crystal_spires', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}