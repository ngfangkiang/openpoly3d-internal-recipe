// Asset: park_stone_path | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6m park flagstone walkway with granite curbs, recessed drains, grass verges, and optional lantern bollards & hoop edging.

export const meta = {
    id: 'park_stone_path',
    name: 'Park Stone Path',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['park', 'stone', 'path', 'walkway', 'garden', 'city', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'botanical_granite', options: ['botanical_granite', 'autumn_sandstone', 'moonlit_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        paverRows: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasLanternBollards: { type: 'boolean', group: 'structure', default: true },
        hasEdgingRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Botanical Granite Path', values: { colorway: 'botanical_granite', accentColor: '', curbHeight: 0.14, paverRows: 5, hasLanternBollards: true, hasEdgingRail: true, nightMode: false } },
        compact_min: { label: 'Open Meadow Footpath', values: { colorway: 'botanical_granite', accentColor: '', curbHeight: 0.10, paverRows: 4, hasLanternBollards: false, hasEdgingRail: false, nightMode: false } },
        grand_max: { label: 'Grand Terraced Promenade', values: { colorway: 'autumn_sandstone', accentColor: '', curbHeight: 0.20, paverRows: 6, hasLanternBollards: true, hasEdgingRail: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Lantern Walk', values: { colorway: 'moonlit_slate', accentColor: '#FF9E2C', curbHeight: 0.16, paverRows: 5, hasLanternBollards: true, hasEdgingRail: false, nightMode: true } },
        alt_silhouette: { label: 'Autumn Hooped Trail', values: { colorway: 'autumn_sandstone', accentColor: '#FF9E2C', curbHeight: 0.14, paverRows: 6, hasLanternBollards: false, hasEdgingRail: true, nightMode: false } }
    },
    relatedAssets: ['park_stone_path_corner', 'park_wooden_bench', 'park_cast_iron_lamp', 'park_stone_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['botanical_granite', 'autumn_sandstone', 'moonlit_slate'], 'botanical_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.10, 0.20, 0.14);
    const paverRows = clampInt(options.paverRows, 4, 6, 5);
    const hasLanternBollards = options.hasLanternBollards !== undefined ? Boolean(options.hasLanternBollards) : true;
    const hasEdgingRail = options.hasEdgingRail !== undefined ? Boolean(options.hasEdgingRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, paverRows, hasLanternBollards, hasEdgingRail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        botanical_granite: {
            gravel: '#7B7468', paverA: '#8D959F', paverB: '#A59E92', curb: '#767E8A',
            turf: '#56A846', tuft: '#387D3C', flower: '#FFF3C4',
            iron: '#363D47', brass: '#D4A24C', glow: '#FF9E2C'
        },
        autumn_sandstone: {
            gravel: '#8A7358', paverA: '#C7A982', paverB: '#B18E68', curb: '#9C7E5C',
            turf: '#6E9440', tuft: '#8F6A32', flower: '#E87A5D',
            iron: '#3C3633', brass: '#D8A24A', glow: '#FF9E2C'
        },
        moonlit_slate: {
            gravel: '#4B525E', paverA: '#5F6978', paverB: '#737E8E', curb: '#4E5663',
            turf: '#3B7A57', tuft: '#285C43', flower: '#D8ECFF',
            iron: '#2B313B', brass: '#C49A52', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.botanical_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const subBaseH = 0.14;
    const vergeBaseH = subBaseH + curbHeight * 0.56;
    const turfCapH = 0.036;
    const L = strictLayout({
        snap: 6.0,
        pathW: 3.20,
        curbW: 0.24,
        vergeW: 1.16,
        subBaseH,
        curbH: curbHeight,
        curbTotalH: subBaseH + curbHeight,
        vergeBaseH,
        turfCapH,
        vergeTopY: vergeBaseH + turfCapH,
        paverH: 0.036,
        paverTopY: subBaseH + 0.022,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matGravel = makeMat('mat_path_gravel', 'stone_mineral', {
        color: pal.gravel, roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone'
    });
    const matPaverA = makeMat('mat_stone_paver_a', 'stone_mineral', {
        color: pal.paverA, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matPaverB = makeMat('mat_stone_paver_b', 'primary_surface', {
        color: pal.paverB, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCurb = makeMat('mat_stone_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.82, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matTurf = makeMat('mat_park_turf', 'organic_skin', {
        color: pal.turf, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
    });
    const matTuft = makeMat('mat_foliage_tuft', 'organic_skin', {
        color: pal.tuft, roughness: 0.84, metalness: 0.0, aoMode: 'warm'
    });
    const matFlower = makeMat('mat_flower_petal', 'cloth_accent', {
        color: pal.flower, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F0FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTrailPlaque = makeCanvasDecal('mat_trail_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B333C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#56A846';
        ctx2d.beginPath();
        ctx2d.ellipse(66, h * 0.5, 22, 34, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(56, h * 0.5 + 24);
        ctx2d.lineTo(76, h * 0.5 - 24);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PARK WALK', 112, h * 0.38, w - 136);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('NORTH GARDEN · 0.4 KM', 112, h * 0.68, w - 136);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.botanical_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_path_gravel) matByName.mat_path_gravel.color.set(p.gravel);
        if (matByName.mat_stone_paver_a) matByName.mat_stone_paver_a.color.set(p.paverA);
        if (matByName.mat_stone_paver_b) matByName.mat_stone_paver_b.color.set(p.paverB);
        if (matByName.mat_stone_curb) matByName.mat_stone_curb.color.set(p.curb);
        if (matByName.mat_park_turf) matByName.mat_park_turf.color.set(p.turf);
        if (matByName.mat_foliage_tuft) matByName.mat_foliage_tuft.color.set(p.tuft);
        if (matByName.mat_flower_petal) matByName.mat_flower_petal.color.set(p.flower);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.22);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    const gravelBed = markNamedPart(makeMesh(
        'path_gravel_bed',
        makeRoundedBox(L.pathW, L.subBaseH, L.snap, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matGravel
    ));
    gravelBed.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(gravelBed);

    const rowPitch = L.snap / paverRows;
    const innerSpanX = L.pathW - 0.34;
    for (let r = 0; r < paverRows; r++) {
        const zCenter = -L.snap * 0.5 + (r + 0.5) * rowPitch;
        const staggered = r % 2 === 1;
        const ratios = staggered ? [0.27, 0.44, 0.29] : [0.36, 0.28, 0.36];
        let cursorX = -innerSpanX * 0.5;
        for (let c = 0; c < ratios.length; c++) {
            const cellW = innerSpanX * ratios[c];
            const gapX = 0.075;
            const gapZ = 0.085;
            const pw = Math.max(0.32, cellW - gapX);
            const pd = Math.max(0.36, rowPitch - gapZ);
            const px = cursorX + cellW * 0.5;
            cursorX += cellW;

            const useB = (r + c) % 2 === 1;
            const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw, L.paverH, pd, 0.016, 1, 2.35));
            const paver = makeMesh(`stone_paver_${r + 1}_${c + 1}`, paverGeo, useB ? matPaverB : matPaverA);
            paver.position.set(px, L.paverTopY - L.paverH * 0.5, zCenter);
            paver.rotation.set((rand() - 0.5) * 0.032, (rand() - 0.5) * 0.045, (rand() - 0.5) * 0.032);
            animGroup.add(paver);
            paverGeo.dispose();
        }
    }

    const drainGeo = makeRecessedPanel(0.30, 0.046, 0.46, 0.034, 0.030, 0.005, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.22, 0.010, 0.022, 0.003, 1, 2.4);
    const copingJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.014, 0.020, 0.09, 0.006, 1, 2.4));
    const curbMarkerGeo = makeRoundedBox(0.06, 0.018, 0.06, 0.005, 1, 2.4);

    const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.07, 0.18, 0.012, 1, 2.4));
    const bollardPostGeo = makeLatheProfile([
        [0, 0], [0.068, 0], [0.068, 0.06], [0.052, 0.12], [0.046, 0.48], [0.062, 0.52], [0, 0.52]
    ], 10);
    const bollardCollarGeo = makeLatheProfile([
        [0, 0], [0.074, 0], [0.078, 0.024], [0.072, 0.042], [0, 0.042]
    ], 10);
    const bollardCoreGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.042, 0.065], [0.032, 0.125], [0, 0.135]
    ], 10);
    const bollardGlassGeo = makeLatheProfile([
        [0, 0], [0.060, 0], [0.066, 0.08], [0.056, 0.155], [0, 0.165]
    ], 12);
    const bollardCapGeo = makeLatheProfile([
        [0, 0], [0.098, 0], [0.072, 0.045], [0.026, 0.088], [0.014, 0.118], [0, 0.128]
    ], 10);

    const hoopFootGeo = makeRoundedBox(0.055, 0.06, 0.055, 0.008, 1, 2.4);
    const hoopGeo = makeTaperedTube([
        [0, -0.02, -0.78], [0, 0.24, -0.74], [0, 0.34, -0.45],
        [0, 0.37, 0], [0, 0.34, 0.45], [0, 0.24, 0.74], [0, -0.02, 0.78]
    ], 0.018, 12, 6, { capEnds: true });

    const flowerGeo = makeSmoothBlob(0.028, { wSeg: 6, hSeg: 4, amp: 0.12, scaleY: 0.65, seed: 19 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.pathW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(
            `park_curb_${tag}`,
            makeRoundedBox(L.curbW, L.curbTotalH, L.snap, 0.020, { segments: 2, smoothness: L.smoothness, flatAxes: ['z'] }),
            matCurb
        ));
        curb.position.set(curbX, L.curbTotalH * 0.5, 0);
        animGroup.add(curb);

        for (const jz of [-1.5, 0, 1.5]) {
            const joint = makeMesh(`curb_coping_${tag}_${jz}`, copingJointGeo, matPaverA);
            joint.position.set(curbX, L.curbTotalH + 0.002, jz);
            animGroup.add(joint);
        }

        const vergeX = sgn * (L.pathW * 0.5 + L.curbW + L.vergeW * 0.5);
        const vergeBase = markNamedPart(makeMesh(
            `park_verge_base_${tag}`,
            makeRoundedBox(L.vergeW, L.vergeBaseH, L.snap, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
            matGravel
        ));
        vergeBase.position.set(vergeX, L.vergeBaseH * 0.5, 0);
        animGroup.add(vergeBase);

        const turfCap = markNamedPart(makeMesh(
            `park_turf_top_${tag}`,
            makeRoundedBox(L.vergeW - 0.03, L.turfCapH, L.snap, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
            matTurf
        ));
        turfCap.position.set(vergeX + sgn * 0.012, L.vergeBaseH + L.turfCapH * 0.5, 0);
        animGroup.add(turfCap);

        const drainZ = sgn * 1.45;
        const drainX = sgn * (L.pathW * 0.5 - 0.19);
        const drain = markNamedPart(makeMesh(`park_storm_drain_${tag}`, drainGeo, matIron));
        drain.position.set(drainX, L.subBaseH - 0.016, drainZ);
        animGroup.add(drain);
        for (let b = 0; b < 4; b++) {
            const bar = makeMesh(`drain_bar_${tag}_${b + 1}`, grateBarGeo, matIron);
            bar.position.set(drainX, L.subBaseH - 0.002, drainZ - 0.135 + b * 0.09);
            animGroup.add(bar);
        }

        if (hasLanternBollards) {
            for (const [bi, bz] of [-1.75, 1.75].entries()) {
                const bx = sgn * (L.pathW * 0.5 + L.curbW + 0.34);
                const base = makeMesh(`bollard_base_${tag}_${bi + 1}`, bollardBaseGeo, matIron);
                base.position.set(bx, L.vergeTopY + 0.015, bz);
                animGroup.add(base);

                const post = markNamedPart(makeMesh(`bollard_post_${tag}_${bi + 1}`, bollardPostGeo, matIron));
                post.position.set(bx, L.vergeTopY + 0.04, bz);
                animGroup.add(post);

                const collar = makeMesh(`bollard_collar_${tag}_${bi + 1}`, bollardCollarGeo, matBrass);
                collar.position.set(bx, L.vergeTopY + 0.54, bz);
                animGroup.add(collar);

                const core = makeMesh(`bollard_core_${tag}_${bi + 1}`, bollardCoreGeo, matGlow, false);
                core.position.set(bx, L.vergeTopY + 0.58, bz);
                animGroup.add(core);

                const glass = makeMesh(`bollard_glass_${tag}_${bi + 1}`, bollardGlassGeo, matGlass, false);
                glass.position.set(bx, L.vergeTopY + 0.575, bz);
                animGroup.add(glass);

                const cap = makeMesh(`bollard_cap_${tag}_${bi + 1}`, bollardCapGeo, matIron);
                cap.position.set(bx, L.vergeTopY + 0.73, bz);
                animGroup.add(cap);

                const marker = makeMesh(`curb_marker_${tag}_${bi + 1}`, curbMarkerGeo, matGlow, false);
                marker.position.set(sgn * (L.pathW * 0.5 - 0.05), L.subBaseH + 0.009, bz);
                animGroup.add(marker);
            }
        }

        if (hasEdgingRail) {
            const rx = sgn * (L.pathW * 0.5 + L.curbW + 0.14);
            for (const [hi, hz] of [-1.82, 0, 1.82].entries()) {
                const hoop = markNamedPart(makeMesh(`garden_hoop_${tag}_${hi + 1}`, hoopGeo, matIron));
                hoop.position.set(rx, L.vergeTopY, hz);
                animGroup.add(hoop);
                for (const fz of [-0.78, 0.78]) {
                    const foot = makeMesh(`hoop_foot_${tag}_${hi + 1}_${fz > 0 ? 'f' : 'b'}`, hoopFootGeo, matIron);
                    foot.position.set(rx, L.vergeTopY + 0.012, hz + fz);
                    animGroup.add(foot);
                }
            }
        }

        const rockSpecs = [
            { xOff: 0.78, z: -2.25, r: 0.15, sy: 0.62, seed: 11 },
            { xOff: 0.88, z: 0.20, r: 0.12, sy: 0.58, seed: 23 },
            { xOff: 0.72, z: 2.35, r: 0.17, sy: 0.65, seed: 37 }
        ];
        for (const [ri, rk] of rockSpecs.entries()) {
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
                wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: 1.15, scaleY: rk.sy, scaleZ: 0.92, seed: rk.seed + (sgn > 0 ? 5 : 0)
            })));
            const rock = makeMesh(`park_rock_${tag}_${ri + 1}`, rockGeo, ri % 2 === 0 ? matCurb : matPaverB);
            rock.position.set(sgn * (L.pathW * 0.5 + L.curbW + rk.xOff), L.vergeTopY + rk.r * rk.sy * 0.52, rk.z);
            rock.rotation.y = rand() * Math.PI * 2;
            animGroup.add(rock);
            rockGeo.dispose();
        }

        const clumpZ = [-2.45, -0.85, 0.95, 2.45];
        for (const [ci, cz] of clumpZ.entries()) {
            const cx = sgn * (L.pathW * 0.5 + L.curbW + 0.58 + (ci % 2) * 0.28);
            const clump = makeGroundFoliageClump(`park_grass_clump_${tag}_${ci + 1}`, matTuft, {
                blades: 7, width: 0.24, height: 0.19, tiltDeg: 28, shadow: true
            });
            clump.position.set(cx, L.vergeTopY - 0.015, cz);
            clump.rotation.y = rand() * Math.PI * 2;
            animGroup.add(clump);

            if (ci !== 1) {
                const fl = makeMesh(`park_flower_${tag}_${ci + 1}`, flowerGeo, matFlower, false);
                fl.position.set(cx + sgn * 0.05, L.vergeTopY + 0.13, cz + 0.04);
                animGroup.add(fl);
            }
        }
    }

    const postX = -(L.pathW * 0.5 + L.curbW + 0.62);
    const postZ = 0.62;
    const mpPlinth = makeMesh('milepost_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.10, 0.34, 0.014, 1, 2.4)), matCurb);
    mpPlinth.position.set(postX, L.vergeTopY + 0.03, postZ);
    animGroup.add(mpPlinth);

    const mpBody = markNamedPart(makeMesh('milepost_pillar', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.58, 0.22, 0.018, { segments: 2, smoothness: 2.35, taper: 0.90 })), matPaverA));
    mpBody.position.set(postX, L.vergeTopY + 0.35, postZ);
    animGroup.add(mpBody);

    const mpCap = makeMesh('milepost_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.075, 0.28, 0.016, 1, 2.4)), matCurb);
    mpCap.position.set(postX, L.vergeTopY + 0.665, postZ);
    animGroup.add(mpCap);

    const mpFrame = makeMesh('milepost_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.17, 0.024, 0.006, 1, 2.4)), matBrass);
    mpFrame.position.set(postX, L.vergeTopY + 0.40, postZ + 0.104);
    animGroup.add(mpFrame);

    mountSurfaceDecal('milepost_trail_decal', mpFrame, matTrailPlaque, [0.27, 0.14], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    drainGeo.dispose();
    grateBarGeo.dispose();
    copingJointGeo.dispose();
    curbMarkerGeo.dispose();
    bollardBaseGeo.dispose();
    bollardPostGeo.dispose();
    bollardCollarGeo.dispose();
    bollardCoreGeo.dispose();
    bollardGlassGeo.dispose();
    bollardCapGeo.dispose();
    hoopFootGeo.dispose();
    hoopGeo.dispose();
    flowerGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.paverTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.paverTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('prop_verge_l', animGroup, [L.pathW * 0.5 + L.curbW + L.vergeW * 0.55, L.vergeTopY, -0.35], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_park_path_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}