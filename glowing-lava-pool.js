// Asset: glowing_lava_pool | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Volcanic crater diorama with molten magma basin, floating basalt crust islands, lava spillway, hexagonal basalt columns, fumarole vents, and obsidian crystals.

export const meta = {
    id: 'glowing_lava_pool',
    name: 'Glowing Lava Pool',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_hazard', 'emissive_magma', 'diorama_terrain', 'equippable_sockets'],
    sceneTags: ['volcanic', 'lava', 'magma', 'pool', 'crater', 'obsidian', 'basalt', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_amber', options: ['molten_amber', 'crimson_magma', 'sulfur_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.1 },
        hasCrystalsAndVents: { type: 'boolean', group: 'structure', default: true },
        crustIslands: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Molten Amber Caldera', values: { colorway: 'molten_amber', accentColor: '', poolRadius: 1.55, hasCrystalsAndVents: true, crustIslands: 3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lava Vent Pool', values: { colorway: 'molten_amber', accentColor: '', poolRadius: 1.25, hasCrystalsAndVents: false, crustIslands: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Crater', values: { colorway: 'crimson_magma', accentColor: '', poolRadius: 1.95, hasCrystalsAndVents: true, crustIslands: 5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sulfur Blue Night Glow', values: { colorway: 'sulfur_blue', accentColor: '#00E5FF', poolRadius: 1.55, hasCrystalsAndVents: true, crustIslands: 4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Magma Basin', values: { colorway: 'crimson_magma', accentColor: '#FF5A1F', poolRadius: 1.75, hasCrystalsAndVents: false, crustIslands: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_spire', 'volcanic_magma_vent', 'volcanic_basalt_arch', 'volcanic_ember_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_amber', 'crimson_magma', 'sulfur_blue'], 'molten_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolRadius = clamp(options.poolRadius, 1.25, 1.95, 1.55);
    const hasCrystalsAndVents = options.hasCrystalsAndVents !== undefined ? Boolean(options.hasCrystalsAndVents) : true;
    const crustIslands = clampInt(options.crustIslands, 1, 5, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poolRadius, hasCrystalsAndVents, crustIslands, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        molten_amber: {
            basalt: '#32363F',
            rimRock: '#464B56',
            crust: '#25232A',
            obsidian: '#1D212C',
            lavaBase: '#E85318',
            lavaHot: '#FFB636',
            crystal: '#FF7B24'
        },
        crimson_magma: {
            basalt: '#2E2A33',
            rimRock: '#453D47',
            crust: '#221C24',
            obsidian: '#1B1824',
            lavaBase: '#D92626',
            lavaHot: '#FF7D3B',
            crystal: '#FF3B6B'
        },
        sulfur_blue: {
            basalt: '#2A343E',
            rimRock: '#3E4C58',
            crust: '#20262E',
            obsidian: '#16202C',
            lavaBase: '#1888D8',
            lavaHot: '#5CF2FF',
            crystal: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.molten_amber;
    const lavaHex = resolveHex(accentColor, pal.lavaBase);
    const hotHex = resolveHex(accentColor, pal.lavaHot);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        rInner: poolRadius * 0.78 * S,
        rRim: poolRadius * 0.96 * S,
        rOuter: poolRadius * 1.28 * S,
        baseH: 0.34 * S,
        rimH: 0.48 * S,
        lavaY: 0.31 * S,
        crustThick: 0.09 * S,
        hasCrystalsAndVents,
        crustIslands
    });

    const matBasalt = makeMat('mat_lava_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matRimRock = makeMat('mat_lava_rim_rock', 'primary_surface', {
        color: pal.rimRock, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matCrust = makeMat('mat_lava_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.72, metalness: 0.08, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_lava_obsidian', 'metal_hardware', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.24, hdrMetalness: 0.48, surfaceFinish: 'glossy'
    });
    const matMagmaCore = makeMat('mat_lava_magma_core', 'emissive_core', {
        color: lavaHex, roughness: 0.22, metalness: 0.04,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.55 : 0.85,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.85,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matMagmaHot = makeMat('mat_lava_magma_hot', 'emissive_core', {
        color: hotHex, roughness: 0.14, metalness: 0.02,
        emissive: hotHex, emissiveIntensity: nightMode ? 1.85 : 1.15,
        dayEmissive: hotHex, dayEmissiveIntensity: 1.15,
        nightEmissive: hotHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_lava_crystal_glow', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.42,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerMaterialEffect(matMagmaCore, { scrollUV: [0.025, 0.018], pulseHz: 0.42, pulseAmpRange: [0.88, 1.18] });
    registerMaterialEffect(matMagmaHot, { pulseHz: 0.75, pulseAmpRange: [0.85, 1.25] });
    registerMaterialEffect(matCrystal, { pulseHz: 0.55, pulseAmpRange: [0.90, 1.15] });

    const matMagmaDecal = makeCanvasDecal('mat_lava_surface_veins', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0.0, hotHex);
        grad.addColorStop(0.45, lavaHex);
        grad.addColorStop(0.84, pal.crust);
        grad.addColorStop(1.0, pal.basalt);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = hotHex;
        ctx2d.lineCap = 'round';
        for (let ring = 0; ring < 3; ring++) {
            const rr = rMax * (0.26 + ring * 0.22);
            ctx2d.lineWidth = w * (0.026 - ring * 0.005);
            ctx2d.globalAlpha = 0.78 - ring * 0.18;
            ctx2d.beginPath();
            for (let s = 0; s <= 32; s++) {
                const a = (s / 32) * Math.PI * 2;
                const wobble = Math.sin(a * 5 + ring * 1.7) * rMax * 0.045 + Math.cos(a * 3 - ring) * rMax * 0.03;
                const px = cx + Math.cos(a) * (rr + wobble);
                const py = cy + Math.sin(a) * (rr + wobble);
                if (s === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.stroke();
        }

        ctx2d.globalAlpha = 0.42;
        ctx2d.fillStyle = pal.crust;
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2 + 0.3;
            const d = rMax * (0.58 + (k % 3) * 0.11);
            ctx2d.beginPath();
            ctx2d.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, w * 0.065, w * 0.038, a + 0.5, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.globalAlpha = 1.0;
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.04,
        emissive: lavaHex, emissiveIntensity: nightMode ? 1.45 : 0.78,
        dayEmissive: lavaHex, dayEmissiveIntensity: 0.78,
        nightEmissive: lavaHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_amber;
        const lv = rHex(applied.accentColor, p.lavaBase);
        const ht = rHex(applied.accentColor, p.lavaHot);
        const cr = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_lava_basalt) matByName.mat_lava_basalt.color.set(p.basalt);
        if (matByName.mat_lava_rim_rock) matByName.mat_lava_rim_rock.color.set(p.rimRock);
        if (matByName.mat_lava_crust) matByName.mat_lava_crust.color.set(p.crust);
        if (matByName.mat_lava_obsidian) matByName.mat_lava_obsidian.color.set(p.obsidian);
        if (matByName.mat_lava_magma_core) {
            matByName.mat_lava_magma_core.color.set(lv);
            setDayEmissive(matByName.mat_lava_magma_core, lv, 0.85);
            setNightEmissive(matByName.mat_lava_magma_core, lv, 1.55);
        }
        if (matByName.mat_lava_magma_hot) {
            matByName.mat_lava_magma_hot.color.set(ht);
            setDayEmissive(matByName.mat_lava_magma_hot, ht, 1.15);
            setNightEmissive(matByName.mat_lava_magma_hot, ht, 1.85);
        }
        if (matByName.mat_lava_crystal_glow) {
            matByName.mat_lava_crystal_glow.color.set(cr);
            setDayEmissive(matByName.mat_lava_crystal_glow, cr, 0.42);
            setNightEmissive(matByName.mat_lava_crystal_glow, cr, 1.35);
        }
        if (matByName.mat_lava_surface_veins) {
            setDayEmissive(matByName.mat_lava_surface_veins, lv, 0.78);
            setNightEmissive(matByName.mat_lava_surface_veins, lv, 1.45);
        }
    });

    // 1. Primary Massing: Stepped Basalt Caldera Mound & Molten Lava Basin
    const baseProfile = [
        [0, 0],
        [L.rOuter, 0],
        [L.rOuter * 1.01, L.baseH * 0.28],
        [L.rOuter * 0.94, L.baseH * 0.64],
        [L.rOuter * 0.86, L.baseH * 0.92],
        [L.rInner * 1.04, L.baseH * 0.96],
        [L.rInner * 0.94, L.baseH * 0.56],
        [0, L.baseH * 0.54]
    ];
    const calderaBase = markNamedPart(makeMesh(
        'lava_caldera_base',
        bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, lodSeg(24, 16))),
        matBasalt
    ));
    animGroup.add(calderaBase);

    const lavaProfile = [
        [0, L.lavaY - 0.14 * S],
        [L.rInner * 1.03, L.lavaY - 0.14 * S],
        [L.rInner * 1.04, L.lavaY - 0.02 * S],
        [L.rInner * 0.98, L.lavaY],
        [0, L.lavaY]
    ];
    const lavaSurface = markNamedPart(makeMesh(
        'water_surface',
        makeLatheProfile(lavaProfile, lodSeg(24, 16)),
        matMagmaCore,
        false
    ));
    animGroup.add(lavaSurface);

    mountSurfaceDecal(
        'lava_magma_veins',
        lavaSurface,
        matMagmaDecal,
        [L.rInner * 1.78, L.rInner * 1.78],
        { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup }
    );

    // Sculpted Rim Boulders around Caldera Perimeter (with natural front-right spillway notch)
    const rimCount = 12;
    const spillwayAngle = -0.58; // front-right (+Z, -X)
    for (let i = 0; i < rimCount; i++) {
        const theta = (i / rimCount) * Math.PI * 2;
        const angDiff = Math.abs(Math.atan2(Math.sin(theta - spillwayAngle), Math.cos(theta - spillwayAngle)));
        const isNotch = angDiff < 0.32;
        const rBoulder = (isNotch ? 0.24 : (0.36 + rand() * 0.14)) * S;
        const scaleY = isNotch ? 0.52 : (0.68 + rand() * 0.34);
        const scaleX = 1.18 + rand() * 0.24;
        const scaleZ = 0.92 + rand() * 0.22;
        const boulderGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rBoulder, {
            wSeg: lodSeg(10, 8),
            hSeg: lodSeg(7, 6),
            amp: 0.14,
            freq: 2.3,
            scaleX,
            scaleY,
            scaleZ,
            seed: i * 17 + 3
        }));
        const bMesh = makeMesh(`lava_rim_boulder_${i}`, boulderGeo, i % 2 === 0 ? matRimRock : matBasalt);
        const radialDist = L.rRim * (isNotch ? 1.06 : (0.95 + rand() * 0.09));
        const bx = Math.sin(theta) * radialDist;
        const bz = Math.cos(theta) * radialDist;
        const by = L.baseH * (isNotch ? 0.56 : 0.84) + rBoulder * scaleY * 0.38;
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.12, theta + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    // 2. Secondary Massing: Lava Spillway Flow, Floating Crust Islands & Basalt Columns
    const spSin = Math.sin(spillwayAngle);
    const spCos = Math.cos(spillwayAngle);
    const spillPts = [
        [spSin * L.rInner * 0.78, L.lavaY - 0.01 * S, spCos * L.rInner * 0.78],
        [spSin * L.rRim * 0.96, L.lavaY - 0.04 * S, spCos * L.rRim * 0.96],
        [spSin * L.rOuter * 0.94, L.baseH * 0.42, spCos * L.rOuter * 0.94],
        [spSin * L.rOuter * 1.04, 0.08 * S, spCos * L.rOuter * 1.04]
    ];
    const spillRadii = [0.22 * S, 0.16 * S, 0.14 * S, 0.19 * S];
    const spillwayFlow = markNamedPart(makeMesh(
        'lava_spillway_flow',
        makeTaperedTube(spillPts, spillRadii, lodSeg(14, 10), lodSeg(10, 8), {
            profile: 'd_trim',
            aspect: 0.48,
            normalHint: [0, 1, 0],
            capEnds: true
        }),
        matMagmaHot,
        false
    ));
    animGroup.add(spillwayFlow);

    const catchProfile = [
        [0, 0.01 * S],
        [0.34 * S, 0.01 * S],
        [0.36 * S, 0.06 * S],
        [0.30 * S, 0.08 * S],
        [0, 0.08 * S]
    ];
    const catchPuddle = makeMesh('lava_catch_puddle', makeLatheProfile(catchProfile, lodSeg(16, 12)), matMagmaCore, false);
    catchPuddle.position.set(spSin * L.rOuter * 1.04, 0, spCos * L.rOuter * 1.04);
    animGroup.add(catchPuddle);

    // Floating Cooled Crust Islands (controlled by crustIslands structure knob)
    const islandSpecs = [
        { x: -0.18, z: 0.14, r: 0.28, yaw: 0.4 },
        { x: 0.34, z: -0.20, r: 0.24, yaw: 1.9 },
        { x: -0.34, z: -0.32, r: 0.21, yaw: 3.1 },
        { x: 0.18, z: 0.40, r: 0.19, yaw: 4.5 },
        { x: 0.02, z: -0.46, r: 0.17, yaw: 5.4 }
    ];
    for (let k = 0; k < L.crustIslands; k++) {
        const sp = islandSpecs[k];
        const rIsl = sp.r * L.rInner * 0.92;
        const pts2D = [];
        const sides = 7;
        for (let s = 0; s < sides; s++) {
            const a = (s / sides) * Math.PI * 2;
            const rad = rIsl * (0.82 + ((s * 3 + k) % 3) * 0.12);
            pts2D.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        const islGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, L.crustThick, 0.022 * S, {
            axis: 'y',
            cornerRadius: 0.04 * S,
            bevelSegments: 2
        }));
        const islMesh = makeMesh(`lava_crust_island_${k + 1}`, islGeo, matCrust);
        islMesh.position.set(sp.x * L.rInner, L.lavaY + L.crustThick * 0.18, sp.z * L.rInner);
        islMesh.rotation.y = sp.yaw;
        animGroup.add(islMesh);
    }

    // Hexagonal Basalt Column Clusters framing the back-left & back-right caldera rim (4-view polish)
    const hexPts = (rad) => {
        const arr = [];
        for (let s = 0; s < 6; s++) {
            const a = (s / 6) * Math.PI * 2;
            arr.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return arr;
    };
    const columnSpecs = [
        { ang: 2.48, dist: 1.02, h: 1.08, r: 0.24, tilt: 0.06 },
        { ang: 2.26, dist: 1.06, h: 0.78, r: 0.21, tilt: -0.05 },
        { ang: 2.72, dist: 1.04, h: 0.68, r: 0.19, tilt: 0.04 },
        { ang: 2.52, dist: 1.18, h: 0.52, r: 0.18, tilt: 0.08 },
        { ang: -2.28, dist: 1.03, h: 0.86, r: 0.22, tilt: -0.06 },
        { ang: -2.52, dist: 1.08, h: 0.62, r: 0.19, tilt: 0.05 },
        { ang: -2.06, dist: 1.09, h: 0.48, r: 0.17, tilt: -0.04 },
        { ang: 1.32, dist: 1.05, h: 0.64, r: 0.19, tilt: 0.05 }
    ];
    for (const [ci, cs] of columnSpecs.entries()) {
        const colH = cs.h * S;
        const colR = cs.r * S;
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(colR), colH, 0.025 * S, {
            axis: 'y',
            cornerRadius: 0.02 * S,
            bevelSegments: 2
        }));
        const colMesh = makeMesh(`basalt_column_${ci}`, colGeo, ci % 3 === 0 ? matObsidian : matBasalt);
        const cx = Math.sin(cs.ang) * L.rRim * cs.dist;
        const cz = Math.cos(cs.ang) * L.rRim * cs.dist;
        colMesh.position.set(cx, colH * 0.5 + 0.02 * S, cz);
        colMesh.rotation.set(cs.tilt, cs.ang * 0.7, -cs.tilt * 0.6);
        animGroup.add(colMesh);
    }

    // 3. Tertiary Massing: Magma Bubbles, Ripple Rings, Fumarole Vents & Obsidian Crystals
    const bubbleSpecs = [
        { x: 0.14, z: 0.06, r: 0.13 },
        { x: -0.44, z: 0.22, r: 0.10 },
        { x: 0.46, z: 0.18, r: 0.085 },
        { x: -0.08, z: -0.22, r: 0.11 },
        { x: 0.24, z: -0.42, r: 0.075 }
    ];
    for (const [bi, bs] of bubbleSpecs.entries()) {
        const rBub = bs.r * S;
        const bubGeo = makeSmoothBlob(rBub, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(7, 6), amp: 0.05, scaleX: 1.08, scaleY: 0.76, scaleZ: 1.04, seed: bi * 11 + 5
        });
        const bx = bs.x * L.rInner;
        const bz = bs.z * L.rInner;
        const bub = makeMesh(`lava_bubble_${bi + 1}`, bubGeo, matMagmaHot, false);
        bub.position.set(bx, L.lavaY + rBub * 0.22, bz);
        animGroup.add(bub);

        if (bi < 2) {
            const rRing = rBub * 1.48;
            const ringPts = [];
            for (let s = 0; s < 14; s++) {
                const a = (s / 14) * Math.PI * 2;
                ringPts.push([bx + Math.cos(a) * rRing, L.lavaY + 0.012 * S, bz + Math.sin(a) * rRing]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.018 * S, lodSeg(16, 12), 6, { closed: true });
            animGroup.add(makeMesh(`lava_bubble_ring_${bi + 1}`, ringGeo, matMagmaHot, false));
        }
    }

    let ventSocketPos = [0, L.lavaY + 0.08 * S, 0];
    if (L.hasCrystalsAndVents) {
        // Twin Volcanic Fumarole Chimneys with Recessed Glowing Throats
        const ventSpecs = [
            { ang: -1.68, dist: 1.02, h: 0.92, rBot: 0.34, rTop: 0.17, isHero: true },
            { ang: 1.88, dist: 1.06, h: 0.62, rBot: 0.25, rTop: 0.13, isHero: false }
        ];
        for (const [vi, vs] of ventSpecs.entries()) {
            const vH = vs.h * S;
            const rB = vs.rBot * S;
            const rT = vs.rTop * S;
            const ventProfile = [
                [0, 0],
                [rB, 0],
                [rB * 0.92, vH * 0.32],
                [rB * 0.72, vH * 0.70],
                [rT * 1.12, vH * 0.94],
                [rT, vH],
                [rT * 0.56, vH * 0.96],
                [rT * 0.44, vH * 0.62],
                [0, vH * 0.60]
            ];
            const vx = Math.sin(vs.ang) * L.rRim * vs.dist;
            const vz = Math.cos(vs.ang) * L.rRim * vs.dist;
            const ventMesh = markNamedPart(makeMesh(
                `fumarole_vent_${vi + 1}`,
                bakeConvexEdgeHighlight(makeLatheProfile(ventProfile, lodSeg(14, 10))),
                matRimRock
            ));
            ventMesh.position.set(vx, L.baseH * 0.45, vz);
            animGroup.add(ventMesh);

            const throatCore = makeMesh(
                vs.isHero ? 'beacon_core' : `fumarole_glow_${vi + 1}`,
                makeSmoothBlob(rT * 0.52, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.7 }),
                matMagmaHot,
                false
            );
            throatCore.position.set(vx, L.baseH * 0.45 + vH * 0.78, vz);
            animGroup.add(throatCore);

            if (vs.isHero) {
                ventSocketPos = [vx, L.baseH * 0.45 + vH + 0.04 * S, vz];
            }
        }

        // Faceted Obsidian Spires & Glowing Volcanic Crystal Shards
        const crystalSpecs = [
            { ang: 0.92, dist: 0.98, h: 0.64, r: 0.11, tiltX: 0.24, tiltZ: -0.22, glow: false },
            { ang: 1.06, dist: 1.05, h: 0.46, r: 0.085, tiltX: 0.34, tiltZ: 0.16, glow: true },
            { ang: 0.78, dist: 1.04, h: 0.38, r: 0.075, tiltX: -0.18, tiltZ: -0.30, glow: true },
            { ang: -2.74, dist: 0.98, h: 0.58, r: 0.105, tiltX: -0.22, tiltZ: 0.24, glow: false },
            { ang: -2.90, dist: 1.04, h: 0.42, r: 0.08, tiltX: -0.32, tiltZ: -0.18, glow: true },
            { ang: -1.16, dist: 1.04, h: 0.44, r: 0.085, tiltX: 0.26, tiltZ: 0.22, glow: true }
        ];
        for (const [ki, ks] of crystalSpecs.entries()) {
            const cH = ks.h * S;
            const cR = ks.r * S;
            const cProfile = [
                [0, 0],
                [cR * 0.85, 0],
                [cR, cH * 0.26],
                [cR * 0.78, cH * 0.76],
                [0, cH]
            ];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cProfile, 6)));
            const cMesh = makeMesh(
                ks.glow ? `volcanic_crystal_glow_${ki + 1}` : `obsidian_spire_${ki + 1}`,
                cGeo,
                ks.glow ? matCrystal : matObsidian,
                !ks.glow
            );
            const kx = Math.sin(ks.ang) * L.rRim * ks.dist;
            const kz = Math.cos(ks.ang) * L.rRim * ks.dist;
            cMesh.position.set(kx, L.baseH * 0.74, kz);
            cMesh.rotation.set(ks.tiltX, ks.ang, ks.tiltZ);
            animGroup.add(cMesh);
        }
    }

    // Grounded Outer Apron Pebbles (clamped strictly inside plinth footprint)
    const pebbleAngles = [0.22, 1.54, 2.98, -1.92, -0.98, 0.54];
    for (const [pi, pAng] of pebbleAngles.entries()) {
        const rPeb = (0.11 + (pi % 3) * 0.03) * S;
        const pebGeo = makeSmoothBlob(rPeb, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.64, scaleZ: 1.05, seed: pi * 19 + 7
        });
        const peb = makeMesh(`volcanic_pebble_${pi + 1}`, pebGeo, pi % 2 === 0 ? matBasalt : matRimRock);
        const dist = L.rOuter * 0.89;
        peb.position.set(Math.sin(pAng) * dist, rPeb * 0.44 + 0.01 * S, Math.cos(pAng) * dist);
        peb.rotation.y = pAng * 1.3;
        animGroup.add(peb);
    }

    // Strongly-Bound Sockets & Analytical Collider
    addSocket('tile_center', animGroup, [0, L.lavaY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, L.baseH * 0.4, L.rOuter + 0.06 * S], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, ventSocketPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_lava_pool_terrain', type: 'box', parentNode: animGroup, layer: 'terrain' });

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