// Asset: volcanic_lava_pool | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted basalt caldera basin, glowing magma currents, obsidian spire & stepping stones

export const meta = {
    id: 'volcanic_lava_pool',
    name: 'Volcanic Lava Pool',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_hazard', 'night_glow', 'equippable_sockets'],
    sceneTags: ['volcanic', 'lava', 'pool', 'magma', 'caldera', 'obsidian', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'sulfur_caldera', 'ash_inferno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poolRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.95, step: 0.1 },
        hasObsidianSpire: { type: 'boolean', group: 'structure', default: true },
        hasSteppingStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Pool',
            values: { colorway: 'obsidian_magma', accentColor: '', poolRadius: 1.55, hasObsidianSpire: true, hasSteppingStones: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lava Pit',
            values: { colorway: 'obsidian_magma', accentColor: '', poolRadius: 1.25, hasObsidianSpire: false, hasSteppingStones: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Inferno Caldera',
            values: { colorway: 'ash_inferno', accentColor: '', poolRadius: 1.95, hasObsidianSpire: true, hasSteppingStones: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nocturnal Eruption Glow',
            values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', poolRadius: 1.65, hasObsidianSpire: true, hasSteppingStones: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sulfur Vent Basin',
            values: { colorway: 'sulfur_caldera', accentColor: '#FFB300', poolRadius: 1.75, hasObsidianSpire: true, hasSteppingStones: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['volcanic_obsidian_spire', 'volcanic_magma_geyser', 'volcanic_basalt_arch', 'volcanic_lava_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'sulfur_caldera', 'ash_inferno'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poolRadius = clamp(options.poolRadius, 1.25, 1.95, 1.55);
    const hasObsidianSpire = options.hasObsidianSpire !== undefined ? Boolean(options.hasObsidianSpire) : true;
    const hasSteppingStones = options.hasSteppingStones !== undefined ? Boolean(options.hasSteppingStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poolRadius, hasObsidianSpire, hasSteppingStones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            basalt: '#3A3D46', rimStone: '#504A54', obsidian: '#1C202B',
            sulfur: '#C79B34', crust: '#461C16', magma: '#FF6A1A', magmaHot: '#FFD147'
        },
        sulfur_caldera: {
            basalt: '#46453E', rimStone: '#625B4A', obsidian: '#25282C',
            sulfur: '#D9BC3B', crust: '#4C2912', magma: '#FF8C1A', magmaHot: '#FFE366'
        },
        ash_inferno: {
            basalt: '#2F3138', rimStone: '#453F44', obsidian: '#161820',
            sulfur: '#B85D3B', crust: '#3A1210', magma: '#FF3E1A', magmaHot: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        rPool: poolRadius * S,
        rPlinth: (poolRadius + 0.58) * S,
        plinthH: 0.28 * S,
        lavaY: 0.25 * S,
        rimRingR: (poolRadius + 0.16) * S,
        rimH: 0.44 * S,
        spireH: 1.62 * S,
        rSpireBase: 0.42 * S,
        hasObsidianSpire: hasObsidianSpire ? 1 : 0,
        hasSteppingStones: hasSteppingStones ? 1 : 0
    });

    const matBasalt = makeMat('mat_lava_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRimRock = makeMat('mat_lava_rim_rock', 'primary_surface', {
        color: pal.rimStone, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_lava_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.36, hdrMetalness: 0.66,
        clearcoat: 0.35, clearcoatRoughness: 0.14
    });
    const matSulfur = makeMat('mat_lava_sulfur', 'metal_hardware', {
        color: pal.sulfur, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.35, microKind: 'stone'
    });
    const matCrust = makeMat('mat_lava_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.38, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 0.34 : 0.14,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.14,
        nightEmissive: magmaHex, nightEmissiveIntensity: 0.34, nightUseAccent: true
    });
    const matLavaGlow = makeMat('mat_lava_glow', 'emissive_core', {
        color: pal.magmaHot, roughness: 0.14, metalness: 0.06,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.62,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.62,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matLavaGlow, { pulseHz: 0.6, pulseAmpRange: [0.88, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_lava_basalt) matByName.mat_lava_basalt.color.set(p.basalt);
        if (matByName.mat_lava_rim_rock) matByName.mat_lava_rim_rock.color.set(p.rimStone);
        if (matByName.mat_lava_obsidian) matByName.mat_lava_obsidian.color.set(p.obsidian);
        if (matByName.mat_lava_sulfur) matByName.mat_lava_sulfur.color.set(p.sulfur);
        if (matByName.mat_lava_crust) {
            matByName.mat_lava_crust.color.set(p.crust);
            setDayEmissive(matByName.mat_lava_crust, mHex, 0.14);
            setNightEmissive(matByName.mat_lava_crust, mHex, 0.34);
        }
        if (matByName.mat_lava_glow) {
            matByName.mat_lava_glow.color.set(p.magmaHot);
            setDayEmissive(matByName.mat_lava_glow, mHex, 0.62);
            setNightEmissive(matByName.mat_lava_glow, mHex, 1.55);
        }
    });

    const hexPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const baseGroup = makeGroup('lava_pool_base_group');
    animGroup.add(baseGroup);

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.06 * S],
        [L.rPlinth * 0.94, L.plinthH * 0.72],
        [L.rPlinth * 0.85, L.plinthH],
        [L.rPool * 0.96, L.plinthH - 0.03 * S],
        [L.rPool * 0.90, L.lavaY - 0.06 * S],
        [0, L.lavaY - 0.06 * S]
    ];
    const plinthMesh = markNamedPart(makeMesh('lava_pool_plinth', makeLatheProfile(plinthProfile, lodSeg(24, 16), null, 38), matBasalt));
    baseGroup.add(plinthMesh);

    const lavaProfile = [
        [0, L.lavaY - 0.07 * S],
        [L.rPool * 0.98, L.lavaY - 0.07 * S],
        [L.rPool * 1.01, L.lavaY - 0.02 * S],
        [L.rPool * 0.99, L.lavaY],
        [0, L.lavaY]
    ];
    const waterSurface = markNamedPart(makeMesh('water_surface', makeLatheProfile(lavaProfile, lodSeg(24, 16), null, 30), matCrust, false));
    baseGroup.add(waterSurface);

    const magmaDecalMat = makeCanvasDecal('mat_lava_magma_veins', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.05, cx, cy, rMax);
        grad.addColorStop(0.0, pal.magmaHot);
        grad.addColorStop(0.32, magmaHex);
        grad.addColorStop(0.72, '#8F230C');
        grad.addColorStop(1.0, pal.crust);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.magmaHot;
        ctx2d.lineWidth = w * 0.024;
        ctx2d.lineCap = 'round';
        for (let s = 0; s < 5; s++) {
            const a0 = (s / 5) * Math.PI * 2 + 0.35;
            ctx2d.beginPath();
            for (let k = 0; k <= 14; k++) {
                const t = k / 14;
                const ang = a0 + t * 1.75;
                const rad = rMax * (0.14 + t * 0.74);
                const px = cx + Math.cos(ang) * rad;
                const py = cy + Math.sin(ang) * rad;
                if (k === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }

        ctx2d.fillStyle = pal.crust;
        const plates = [
            [0.34, 0.34, 0.11, 0.08, 0.4],
            [0.68, 0.38, 0.10, 0.07, -0.5],
            [0.62, 0.68, 0.12, 0.08, 0.7],
            [0.32, 0.66, 0.09, 0.07, -0.3],
            [0.50, 0.24, 0.09, 0.06, 0.15]
        ];
        for (const [fx, fy, rx, ry, rot] of plates) {
            ctx2d.save();
            ctx2d.translate(w * fx, h * fy);
            ctx2d.rotate(rot);
            ctx2d.beginPath();
            ctx2d.ellipse(0, 0, w * rx, h * ry, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
    }, {
        width: 512, height: 512, roughness: 0.18, metalness: 0.06,
        clipCircle: true, transparent: true, alphaTest: 0.12,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.15 : 0.42,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.42,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('lava_magma_veins', waterSurface, magmaDecalMat, [L.rPool * 1.78, L.rPool * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.007 * S, parent: baseGroup
    });

    const coreRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rWave = L.rPool * (0.34 + 0.04 * Math.sin(a * 3));
        coreRingPts.push([Math.cos(a) * rWave, L.lavaY + 0.008 * S, Math.sin(a) * rWave]);
    }
    const coreRingMesh = makeMesh(
        'lava_core_current',
        makeTaperedTube(coreRingPts, 0.032 * S, lodSeg(20, 14), 6, { closed: true, profile: 'round' }),
        matLavaGlow,
        false
    );
    baseGroup.add(coreRingMesh);

    const rimCount = 10;
    for (let i = 0; i < rimCount; i++) {
        const ang = (i / rimCount) * Math.PI * 2 + 0.22;
        const frontFactor = Math.max(0, Math.cos(ang - Math.PI * 0.5));
        const isSpillNotch = Math.abs(Math.sin(ang) - 1.0) < 0.12 && Math.cos(ang) > -0.35;
        const rRock = (isSpillNotch ? 0.24 : 0.34 + (i % 3) * 0.06) * S;
        const scaleY = isSpillNotch ? 0.52 : (0.78 + (1 - frontFactor) * 0.46 + (i % 2) * 0.16);
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 2.2,
            scaleX: 1.28, scaleY, scaleZ: 1.04, seed: 101 + i * 17
        })));
        const rockMesh = makeMesh(`lava_rim_rock_${i + 1}`, rockGeo, i % 3 === 0 ? matBasalt : matRimRock);
        const rDist = L.rimRingR + (i % 2 === 0 ? 0.04 : -0.02) * S;
        rockMesh.position.set(
            Math.cos(ang) * rDist,
            L.plinthH + rRock * scaleY * 0.42 - 0.06 * S,
            Math.sin(ang) * rDist
        );
        rockMesh.rotation.set((rand() - 0.5) * 0.12, -ang + (rand() - 0.5) * 0.28, (rand() - 0.5) * 0.12);
        baseGroup.add(rockMesh);
    }

    const spillPts = [
        [0.06 * S, L.lavaY + 0.01 * S, L.rPool * 0.72],
        [0.10 * S, L.plinthH + 0.05 * S, L.rPool * 1.02],
        [0.14 * S, L.plinthH * 0.62, L.rPlinth * 0.88],
        [0.18 * S, 0.05 * S, L.rPlinth * 0.96]
    ];
    const spillMesh = markNamedPart(makeMesh(
        'lava_spill_stream',
        makeTaperedTube(spillPts, [0.11 * S, 0.095 * S, 0.08 * S, 0.065 * S], lodSeg(14, 10), 8, {
            profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0], capEnds: true
        }),
        matLavaGlow,
        false
    ));
    baseGroup.add(spillMesh);

    const spillPuddle = makeMesh('lava_spill_puddle', makeSmoothBlob(0.18 * S, {
        wSeg: 10, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.26, scaleZ: 1.15, seed: 303
    }), matLavaGlow, false);
    spillPuddle.position.set(0.18 * S, 0.042 * S, L.rPlinth * 0.93);
    baseGroup.add(spillPuddle);

    const colCoords = [
        [-0.78, -0.78, 0.22, 0.64],
        [-0.54, -0.92, 0.19, 0.82],
        [0.64, -0.84, 0.21, 0.72],
        [0.86, -0.60, 0.18, 0.54],
        [0.92, 0.16, 0.17, 0.46],
        [-0.90, 0.28, 0.18, 0.48]
    ];
    for (let c = 0; c < colCoords.length; c++) {
        const [fx, fz, radMul, hMul] = colCoords[c];
        const colR = radMul * S;
        const colH = hMul * S;
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(colR), colH, 0.022 * S, {
            axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
        }));
        const colMesh = makeMesh(`basalt_column_${c + 1}`, colGeo, c % 2 === 0 ? matBasalt : matObsidian);
        const px = fx * (L.rimRingR + 0.06 * S);
        const pz = fz * (L.rimRingR + 0.06 * S);
        colMesh.position.set(px, L.plinthH * 0.52 + colH * 0.5, pz);
        colMesh.rotation.set((rand() - 0.5) * 0.08, c * 0.52, (rand() - 0.5) * 0.08);
        baseGroup.add(colMesh);
    }

    const bubbleSpecs = [
        [0.36, 0.22, 0.11],
        [-0.44, 0.12, 0.095],
        [0.12, -0.46, 0.12],
        [-0.18, -0.14, 0.085],
        [0.52, -0.26, 0.08]
    ];
    for (let b = 0; b < bubbleSpecs.length; b++) {
        const [bx, bz, br] = bubbleSpecs[b];
        const rBub = br * S;
        const bubGeo = makeSmoothBlob(rBub, {
            wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 410 + b * 11
        });
        const bubMesh = makeMesh(`lava_bubble_${b + 1}`, bubGeo, matLavaGlow, false);
        bubMesh.position.set(bx * L.rPool, L.lavaY + rBub * 0.22, bz * L.rPool);
        baseGroup.add(bubMesh);
    }

    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.55;
        const rPeb = (0.09 + (k % 3) * 0.025) * S;
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPeb, {
            wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.1, seed: 520 + k * 9
        })));
        const pebMesh = makeMesh(`sulfur_pebble_${k + 1}`, pebGeo, k % 2 === 0 ? matSulfur : matRimRock);
        const rPlace = L.rPlinth * 0.82;
        pebMesh.position.set(Math.cos(a) * rPlace, L.plinthH + rPeb * 0.22 - 0.02 * S, Math.sin(a) * rPlace);
        pebMesh.rotation.y = a + 0.4;
        baseGroup.add(pebMesh);
    }

    if (hasSteppingStones) {
        const stoneSpecs = [
            [-0.42, 0.46, 0.28, 0.34, 0.18],
            [0.08, 0.10, 0.31, 0.36, -0.24],
            [0.44, -0.34, 0.27, 0.33, 0.42]
        ];
        for (let st = 0; st < stoneSpecs.length; st++) {
            const [fx, fz, radMul, hMul, yaw] = stoneSpecs[st];
            const rStone = radMul * S;
            const hStone = hMul * S;
            const stGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(rStone), hStone, 0.026 * S, {
                axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2
            }));
            const stMesh = markNamedPart(makeMesh(`stepping_stone_${st + 1}`, stGeo, st === 1 ? matObsidian : matBasalt));
            stMesh.position.set(fx * L.rPool, L.lavaY - hStone * 0.26 + 0.09 * S, fz * L.rPool);
            stMesh.rotation.set((rand() - 0.5) * 0.06, yaw, (rand() - 0.5) * 0.06);
            baseGroup.add(stMesh);
        }

        const crustSpecs = [
            [-0.52, -0.36, 0.26],
            [0.54, 0.38, 0.23]
        ];
        for (let sl = 0; sl < crustSpecs.length; sl++) {
            const [fx, fz, rSl] = crustSpecs[sl];
            const slagGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rSl * S, {
                wSeg: 10, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.24, scaleZ: 1.05, seed: 640 + sl * 13
            })));
            const slagMesh = makeMesh(`cooling_slag_island_${sl + 1}`, slagGeo, matRimRock);
            slagMesh.position.set(fx * L.rPool, L.lavaY + 0.022 * S, fz * L.rPool);
            slagMesh.rotation.y = sl * 1.1;
            baseGroup.add(slagMesh);
        }
    }

    let spireGroup = null;
    if (hasObsidianSpire) {
        spireGroup = makeGroup('obsidian_spire_cluster');
        const spX = -L.rimRingR * 0.68;
        const spZ = -L.rimRingR * 0.64;
        spireGroup.position.set(spX, L.plinthH - 0.06 * S, spZ);
        animGroup.add(spireGroup);

        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', a: [0, 0.05 * S, 0], b: [0.06 * S, L.spireH * 0.92, -0.05 * S], r: [L.rSpireBase, 0.09 * S] },
            { op: 'add', a: [-0.24 * S, 0.04 * S, 0.12 * S], b: [-0.36 * S, L.spireH * 0.58, 0.16 * S], r: [0.24 * S, 0.06 * S] },
            { op: 'add', a: [0.24 * S, 0.04 * S, -0.10 * S], b: [0.34 * S, L.spireH * 0.48, -0.18 * S], r: [0.22 * S, 0.06 * S] },
            { op: 'sub', pos: [0.10 * S, L.spireH * 0.36, 0.24 * S], r: 0.16 * S }
        ], { resolution: lodSeg(22, 16), blend: 0.12 * S, noiseAmp: 0.025 * S, seed: 707 })));
        const spireMesh = markNamedPart(makeMesh('obsidian_hero_spire', spireGeo, matObsidian));
        spireGroup.add(spireMesh);

        const ventProfile = [
            [0, 0],
            [0.32 * S, 0],
            [0.29 * S, 0.18 * S],
            [0.21 * S, 0.54 * S],
            [0.24 * S, 0.60 * S],
            [0.14 * S, 0.62 * S],
            [0.12 * S, 0.46 * S],
            [0, 0.46 * S]
        ];
        const ventMesh = markNamedPart(makeMesh('sulfur_vent_chimney', makeLatheProfile(ventProfile, lodSeg(14, 10), null, 34), matRimRock));
        ventMesh.position.set(0.46 * S, 0.02 * S, 0.24 * S);
        ventMesh.rotation.set(0.06, 0.3, -0.08);
        spireGroup.add(ventMesh);

        const ventCollar = makeMesh('sulfur_vent_collar', makeLatheProfile([
            [0.15 * S, 0.52 * S],
            [0.26 * S, 0.56 * S],
            [0.23 * S, 0.64 * S],
            [0.14 * S, 0.61 * S],
            [0.15 * S, 0.52 * S]
        ], lodSeg(14, 10), null, 30), matSulfur);
        ventCollar.position.copy(ventMesh.position);
        ventCollar.rotation.copy(ventMesh.rotation);
        spireGroup.add(ventCollar);

        const ventCore = markNamedPart(makeMesh('beacon_core', makeSmoothBlob(0.11 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 808
        }), matLavaGlow, false));
        ventCore.position.set(0.49 * S, 0.58 * S, 0.26 * S);
        spireGroup.add(ventCore);

        const crystalSpecs = [
            [0.22 * S, 0.06 * S, 0.26 * S, 0.075 * S, 0.44 * S, 0.22, -0.18],
            [-0.28 * S, 0.06 * S, -0.18 * S, 0.068 * S, 0.38 * S, -0.18, 0.24],
            [0.06 * S, 0.06 * S, 0.36 * S, 0.058 * S, 0.30 * S, 0.32, 0.14]
        ];
        for (let cr = 0; cr < crystalSpecs.length; cr++) {
            const [cx, cy, cz, rCr, hCr, rx, rz] = crystalSpecs[cr];
            const crGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0],
                [rCr, 0.03 * S],
                [rCr * 0.88, hCr * 0.72],
                [0, hCr]
            ], 6, null, 20));
            const crMesh = makeMesh(`magma_crystal_${cr + 1}`, crGeo, cr === 0 ? matLavaGlow : matSulfur, cr !== 0);
            crMesh.position.set(cx, cy, cz);
            crMesh.rotation.set(rx, cr * 1.05, rz);
            spireGroup.add(crMesh);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.lavaY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_lava_pool_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (spireGroup) {
        addAutoCollider(spireGroup, { name: 'col_obsidian_spire', type: 'capsule', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}