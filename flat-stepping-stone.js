// Asset: flat_stepping_stone | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl_chibi flat garden stepping stone with layered flagstone slab, moss cushions, pebbles & carved ripple medallion.

export const meta = {
    id: 'flat_stepping_stone',
    name: 'Flat Stepping Stone',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkable_surface', 'ground_scatter', 'equippable_sockets'],
    sceneTags: ['stone', 'stepping_stone', 'garden', 'path', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_slate', options: ['river_slate', 'mossy_granite', 'sandstone_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stoneWidth: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.04, step: 0.06 },
        hasGardenAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'River Slate Hero', values: { colorway: 'river_slate', accentColor: '', stoneWidth: 0.84, hasGardenAccents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Path Slab', values: { colorway: 'sandstone_garden', accentColor: '', stoneWidth: 0.66, hasGardenAccents: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mossy Flagstone', values: { colorway: 'mossy_granite', accentColor: '', stoneWidth: 1.04, hasGardenAccents: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Firefly Dew Stone', values: { colorway: 'river_slate', accentColor: '#00E5FF', stoneWidth: 0.9, hasGardenAccents: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Bare Sandstone', values: { colorway: 'sandstone_garden', accentColor: '#FF9E2C', stoneWidth: 0.96, hasGardenAccents: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_garden_lantern', 'wooden_path_signpost', 'river_pebble_cluster', 'clover_wildflower_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_slate', 'mossy_granite', 'sandstone_garden'], 'river_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stoneWidth = clamp(options.stoneWidth, 0.66, 1.04, 0.84);
    const hasGardenAccents = options.hasGardenAccents !== undefined ? Boolean(options.hasGardenAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stoneWidth, hasGardenAccents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        river_slate: {
            stoneMain: '#7A8390', stoneDark: '#535B66', stoneWorn: '#949CA8',
            soil: '#5E4B3C', moss: '#4E9A44', pebble: '#47505C',
            mushroomCap: '#D96B43', mushroomStem: '#F5EAD6', glow: '#00E5FF'
        },
        mossy_granite: {
            stoneMain: '#848C86', stoneDark: '#5B635E', stoneWorn: '#A2AAA2',
            soil: '#544535', moss: '#3F8F46', pebble: '#58625C',
            mushroomCap: '#C94B56', mushroomStem: '#F4ECDC', glow: '#7CFF6B'
        },
        sandstone_garden: {
            stoneMain: '#C7AE8B', stoneDark: '#9A8060', stoneWorn: '#DBC6A6',
            soil: '#6E533B', moss: '#649B44', pebble: '#8C7458',
            mushroomCap: '#E08A3C', mushroomStem: '#FAF0DC', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.river_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        slabW: stoneWidth * S,
        slabD: stoneWidth * 0.78 * S,
        soilH: 0.042 * S,
        lowerH: 0.056 * S,
        mainH: 0.088 * S,
        inlayH: 0.016 * S,
        lowerY: 0.042 * S,
        mainY: 0.088 * S,
        inlayY: 0.144 * S,
        topSurfaceY: 0.156 * S
    });

    const matStoneMain = makeMat('mat_step_stone_main', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.87, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_step_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneWorn = makeMat('mat_step_stone_worn', 'secondary_trim', {
        color: pal.stoneWorn, roughness: 0.72, metalness: 0.04, microKind: 'stone'
    });
    const matSoil = makeMat('mat_step_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matMoss = makeMat('mat_step_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matPebble = makeMat('mat_step_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.34, metalness: 0.06
    });
    const matMushroomCap = makeMat('mat_step_mushroom_cap', 'cloth_accent', {
        color: pal.mushroomCap, roughness: 0.42, metalness: 0.04
    });
    const matMushroomStem = makeMat('mat_step_mushroom_stem', 'organic_skin', {
        color: pal.mushroomStem, roughness: 0.64, metalness: 0.02
    });
    const matDewGlow = makeMat('mat_step_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, baseColor: '#2E6F40', tipColor: '#6FBF52', seed: 42
    });
    const matFoliage = makeMat('mat_step_foliage', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, roughness: 0.68, metalness: 0.02, alphaTest: 0.35, side: THREE.DoubleSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_step_stone_main) matByName.mat_step_stone_main.color.set(p.stoneMain);
        if (matByName.mat_step_stone_dark) matByName.mat_step_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_step_stone_worn) matByName.mat_step_stone_worn.color.set(p.stoneWorn);
        if (matByName.mat_step_soil) matByName.mat_step_soil.color.set(p.soil);
        if (matByName.mat_step_moss) matByName.mat_step_moss.color.set(p.moss);
        if (matByName.mat_step_pebble) matByName.mat_step_pebble.color.set(p.pebble);
        if (matByName.mat_step_mushroom_cap) matByName.mat_step_mushroom_cap.color.set(p.mushroomCap);
        if (matByName.mat_step_mushroom_stem) matByName.mat_step_mushroom_stem.color.set(p.mushroomStem);
        if (matByName.mat_step_dew_glow) {
            matByName.mat_step_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_step_dew_glow, g, 0.14);
            setNightEmissive(matByName.mat_step_dew_glow, g, 1.5);
        }
    });

    const makeOrganicPolygon = (rx, rz, count, wobble, phase) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            const mod = 1 + wobble * Math.sin(a * 3 + phase) + wobble * 0.55 * Math.cos(a * 2 - phase * 1.3);
            pts.push([Math.cos(a) * rx * mod, Math.sin(a) * rz * mod]);
        }
        return pts;
    };

    const soilPts = makeOrganicPolygon(L.slabW * 0.62, L.slabD * 0.62, 12, 0.06, 0.3);
    const soilGeo = makeBeveledExtrude(soilPts, L.soilH, 0.016 * S, {
        axis: 'y', cornerRadius: 0.08 * S, cornerSegments: 3, bevelDepth: 0.014 * S, bevelSegments: 2
    });
    const soilBed = markNamedPart(makeMesh('soil_bed_base', soilGeo, matSoil));
    soilBed.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(soilBed);

    const bermSpecs = [
        [1, L.slabW * 0.36, L.slabD * 0.32, 0.14 * S, 1.35, 0.32, 0.95],
        [2, -L.slabW * 0.38, -L.slabD * 0.28, 0.13 * S, 1.2, 0.34, 1.1],
        [3, -L.slabW * 0.14, L.slabD * 0.42, 0.11 * S, 1.4, 0.30, 0.85]
    ];
    for (const [bi, bx, bz, rBerm, sx, sy, sz] of bermSpecs) {
        const bermGeo = makeSmoothBlob(rBerm, { wSeg: 10, hSeg: 8, amp: 0.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 10 + bi });
        const berm = makeMesh(`soil_rim_mound_${bi}`, bermGeo, matSoil);
        berm.position.set(bx, L.soilH * 0.55, bz);
        animGroup.add(berm);
    }

    const lowerPts = makeOrganicPolygon(L.slabW * 0.535, L.slabD * 0.535, 10, 0.07, 0.6);
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPts, L.lowerH, 0.016 * S, {
        axis: 'y', cornerRadius: 0.065 * S, cornerSegments: 3, bevelDepth: 0.014 * S, bevelSegments: 2
    }));
    const lowerSlab = markNamedPart(makeMesh('stepping_slab_lower', lowerGeo, matStoneDark));
    lowerSlab.position.set(0, L.lowerY, 0);
    animGroup.add(lowerSlab);

    const mainPts = makeOrganicPolygon(L.slabW * 0.49, L.slabD * 0.485, 10, 0.075, 0.65);
    const mainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainPts, L.mainH, 0.022 * S, {
        axis: 'y', cornerRadius: 0.07 * S, cornerSegments: 3, bevelDepth: 0.018 * S, bevelSegments: 3
    }));
    const mainSlab = markNamedPart(makeMesh('stepping_slab_main', mainGeo, matStoneMain));
    mainSlab.position.set(0, L.mainY, 0);
    animGroup.add(mainSlab);

    const inlayPts = makeOrganicPolygon(L.slabW * 0.36, L.slabD * 0.35, 10, 0.045, 0.7);
    const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(inlayPts, L.inlayH, 0.008 * S, {
        axis: 'y', cornerRadius: 0.06 * S, cornerSegments: 3, bevelDepth: 0.006 * S, bevelSegments: 2
    }));
    const inlaySlab = markNamedPart(makeMesh('stepping_slab_cap_inlay', inlayGeo, matStoneWorn));
    inlaySlab.position.set(0, L.inlayY, 0);
    animGroup.add(inlaySlab);

    const motifMat = makeCanvasDecal('mat_step_motif', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(55, 62, 70, 0.34)';
        ctx2d.lineWidth = 10;
        for (const frac of [0.42, 0.31, 0.20]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = 'rgba(255, 250, 240, 0.24)';
        ctx2d.lineWidth = 4;
        for (const frac of [0.405, 0.295, 0.185]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * frac, -0.4, 2.2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(65, 92, 62, 0.26)';
        for (let k = 0; k < 4; k++) {
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(k * Math.PI * 0.5 + 0.35);
            ctx2d.beginPath();
            ctx2d.ellipse(0, -w * 0.09, w * 0.028, w * 0.062, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04, clipCircle: true });

    const decalDiam = Math.min(L.slabW, L.slabD) * 0.56;
    mountSurfaceDecal('slab_motif_decal', inlaySlab, motifMat, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const spallSpecs = [
        [1, L.slabW * 0.42, 0.072 * S, -L.slabD * 0.18, 0.16 * S, 0.052 * S, 0.13 * S, 0.18],
        [2, -L.slabW * 0.41, 0.068 * S, L.slabD * 0.20, 0.15 * S, 0.048 * S, 0.14 * S, -0.24],
        [3, L.slabW * 0.08, 0.066 * S, -L.slabD * 0.43, 0.18 * S, 0.046 * S, 0.12 * S, 0.09]
    ];
    for (const [si, sx, sy, sz, sw, sh, sd, ry] of spallSpecs) {
        const spall = makeMesh(`stone_chisel_chip_${si}`, bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, sd, 0.015 * S, 2, 2.4)), matStoneDark);
        spall.position.set(sx, sy, sz);
        spall.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
        animGroup.add(spall);
    }

    const borderPebbles = [
        [1, L.slabW * 0.50, L.slabD * 0.24, 0.055 * S, 1.25, 0.52, 0.92],
        [2, L.slabW * 0.44, -L.slabD * 0.34, 0.048 * S, 1.15, 0.55, 1.05],
        [3, -L.slabW * 0.49, L.slabD * 0.14, 0.058 * S, 1.3, 0.50, 0.88],
        [4, -L.slabW * 0.36, -L.slabD * 0.44, 0.046 * S, 1.1, 0.56, 1.18],
        [5, L.slabW * 0.16, L.slabD * 0.49, 0.050 * S, 1.22, 0.50, 0.94]
    ];
    for (const [pi, px, pz, rPebble, sx, sy, sz] of borderPebbles) {
        const pebGeo = makeSmoothBlob(rPebble, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + pi });
        const peb = makeMesh(`border_pebble_${pi}`, pebGeo, pi % 2 === 0 ? matPebble : matStoneWorn);
        peb.position.set(px, L.soilH * 0.82 + rPebble * sy * 0.38, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    const dewSpecs = [
        [1, L.slabW * 0.34, L.mainY + L.mainH * 0.46, L.slabD * 0.24, 0.024 * S],
        [2, -L.slabW * 0.32, L.mainY + L.mainH * 0.46, -L.slabD * 0.22, 0.020 * S]
    ];
    for (const [di, dx, dy, dz, rDew] of dewSpecs) {
        const dewGeo = makeSmoothBlob(rDew, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.05, seed: 70 + di });
        const dew = makeMesh(`dew_crystal_${di}`, dewGeo, matDewGlow, false);
        dew.position.set(dx, dy, dz);
        animGroup.add(dew);
    }

    if (hasGardenAccents) {
        const satLPts = makeOrganicPolygon(L.slabW * 0.24, L.slabD * 0.22, 8, 0.08, 1.2);
        const satLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(satLPts, 0.068 * S, 0.016 * S, {
            axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 2, bevelDepth: 0.014 * S, bevelSegments: 2
        }));
        const satL = markNamedPart(makeMesh('satellite_stone_l', satLGeo, matStoneMain));
        satL.position.set(L.slabW * 0.44, 0.056 * S, L.slabD * 0.46);
        satL.rotation.set(0.02, 0.42, -0.02);
        animGroup.add(satL);

        const satRPts = makeOrganicPolygon(L.slabW * 0.20, L.slabD * 0.19, 8, 0.08, 2.1);
        const satRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(satRPts, 0.062 * S, 0.015 * S, {
            axis: 'y', cornerRadius: 0.04 * S, cornerSegments: 2, bevelDepth: 0.012 * S, bevelSegments: 2
        }));
        const satR = markNamedPart(makeMesh('satellite_stone_r', satRGeo, matStoneWorn));
        satR.position.set(-L.slabW * 0.46, 0.052 * S, -L.slabD * 0.40);
        satR.rotation.set(-0.02, -0.55, 0.02);
        animGroup.add(satR);

        const mossSpecs = [
            [1, L.slabW * 0.36, L.mainY + 0.032 * S, -L.slabD * 0.28, 0.095 * S, 1.35, 0.44, 1.05],
            [2, -L.slabW * 0.38, L.mainY + 0.028 * S, L.slabD * 0.26, 0.088 * S, 1.25, 0.42, 1.15],
            [3, L.slabW * 0.24, 0.072 * S, L.slabD * 0.44, 0.078 * S, 1.3, 0.48, 0.95],
            [4, -L.slabW * 0.26, L.mainY + 0.026 * S, -L.slabD * 0.34, 0.082 * S, 1.18, 0.45, 1.08]
        ];
        for (const [mi, mx, my, mz, rMoss, sx, sy, sz] of mossSpecs) {
            const mossGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 90 + mi });
            const moss = markNamedPart(makeMesh(`moss_cushion_${mi}`, mossGeo, matMoss));
            moss.position.set(mx, my, mz);
            animGroup.add(moss);
        }

        const tuftSpecs = [
            [1, L.slabW * 0.46, -L.slabD * 0.14, 0.14 * S, 0.16 * S, 0.3],
            [2, -L.slabW * 0.44, L.slabD * 0.34, 0.13 * S, 0.15 * S, 1.9],
            [3, -L.slabW * 0.16, -L.slabD * 0.48, 0.12 * S, 0.14 * S, 3.6]
        ];
        for (const [ti, tx, tz, tw, th, ry] of tuftSpecs) {
            const tuft = makeGroundFoliageClump(`garden_tuft_${ti}`, matFoliage, {
                blades: 5, width: tw, height: th, tiltDeg: 28, shadow: true
            });
            tuft.position.set(tx, L.soilH * 0.65, tz);
            tuft.rotation.y = ry;
            animGroup.add(tuft);
        }

        const stemProfile = [
            [0, 0], [0.016 * S, 0], [0.013 * S, 0.036 * S], [0.011 * S, 0.068 * S], [0, 0.072 * S]
        ];
        const capProfile = [
            [0, 0], [0.038 * S, 0.004 * S], [0.042 * S, 0.018 * S], [0.026 * S, 0.036 * S], [0, 0.044 * S]
        ];
        const stemGeo = makeLatheProfile(stemProfile, 10);
        const capGeo = makeLatheProfile(capProfile, 12);
        const mushSpecs = [
            [1, L.slabW * 0.40, L.soilH * 0.72, -L.slabD * 0.32, 1.0, 0.08, -0.06],
            [2, L.slabW * 0.46, L.soilH * 0.70, -L.slabD * 0.25, 0.74, -0.09, 0.10]
        ];
        for (const [ki, kx, ky, kz, kScale, rx, rz] of mushSpecs) {
            const stem = makeMesh(`mini_mushroom_stem_${ki}`, stemGeo, matMushroomStem);
            stem.position.set(kx, ky, kz);
            stem.scale.setScalar(kScale);
            stem.rotation.set(rx, 0, rz);
            const cap = makeMesh(`mini_mushroom_cap_${ki}`, capGeo, matMushroomCap);
            cap.position.set(kx - Math.sin(rz) * 0.064 * S * kScale, ky + 0.064 * S * kScale, kz + Math.sin(rx) * 0.064 * S * kScale);
            cap.scale.setScalar(kScale);
            cap.rotation.set(rx, 0, rz);
            animGroup.add(stem, cap);
        }
        stemGeo.dispose();
        capGeo.dispose();

        const extraPebbles = [
            [1, L.slabW * 0.56, L.slabD * 0.36, 0.038 * S],
            [2, -L.slabW * 0.54, -L.slabD * 0.28, 0.042 * S],
            [3, L.slabW * 0.28, L.slabD * 0.56, 0.035 * S]
        ];
        for (const [ei, ex, ez, rExtra] of extraPebbles) {
            const epGeo = makeSmoothBlob(rExtra, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.52, scaleZ: 0.95, seed: 120 + ei });
            const ep = makeMesh(`accent_pebble_${ei}`, epGeo, matPebble);
            ep.position.set(ex, L.soilH * 0.72 + rExtra * 0.24, ez);
            animGroup.add(ep);
        }
    }

    addSocket('tile_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.topSurfaceY, L.slabD * 0.46], [0, 0, 0], { accepts: ['character_foot_ik', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_stepping_stone', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}