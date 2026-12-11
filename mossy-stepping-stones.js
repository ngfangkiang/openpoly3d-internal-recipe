// Asset: mossy_stepping_stones | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Diorama stepping-stone footpath with rounded flagstones, velvet moss pillows, dew puddle, and optional glow mushrooms & stone lantern waymarker.

export const meta = {
    id: 'mossy_stepping_stones',
    name: 'Mossy Stepping Stones',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'walkable_path', 'night_glow_mushrooms'],
    sceneTags: ['stepping_stones', 'moss', 'garden', 'forest', 'path', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_forest', options: ['emerald_forest', 'autumn_glade', 'moonlit_bog'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stoneCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        pathCurve: { type: 'number', group: 'proportion', default: 0.24, min: 0.0, max: 0.42, step: 0.06 },
        hasMushroomsAndFerns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Forest Path', values: { colorway: 'emerald_forest', accentColor: '', stoneCount: 5, pathCurve: 0.24, hasMushroomsAndFerns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Garden Stones', values: { colorway: 'emerald_forest', accentColor: '', stoneCount: 3, pathCurve: 0.12, hasMushroomsAndFerns: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Autumn Trail', values: { colorway: 'autumn_glade', accentColor: '', stoneCount: 7, pathCurve: 0.36, hasMushroomsAndFerns: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Glow Bog', values: { colorway: 'moonlit_bog', accentColor: '#42F5C8', stoneCount: 5, pathCurve: 0.30, hasMushroomsAndFerns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Straight Bare Walk', values: { colorway: 'autumn_glade', accentColor: '#FF9E2C', stoneCount: 4, pathCurve: 0.0, hasMushroomsAndFerns: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['stone_garden_lantern', 'hollow_mossy_log', 'woodland_mushroom_cluster', 'wooden_footbridge_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_forest', 'autumn_glade', 'moonlit_bog'], 'emerald_forest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stoneCount = clampInt(options.stoneCount, 3, 7, 5);
    const pathCurve = clamp(options.pathCurve, 0.0, 0.42, 0.24);
    const hasMushroomsAndFerns = options.hasMushroomsAndFerns !== undefined ? Boolean(options.hasMushroomsAndFerns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stoneCount, pathCurve, hasMushroomsAndFerns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_forest: {
            soil: '#5E4632', stoneA: '#7E8690', stoneB: '#8E887E',
            mossBright: '#56A846', mossDeep: '#2E6F40', bark: '#764E2E',
            cap: '#D86342', stem: '#F3E7D2', water: '#7CCCEB', glow: '#FFBE42',
            fernBase: '#2F6F3E', fernTip: '#76C153'
        },
        autumn_glade: {
            soil: '#63432C', stoneA: '#857F78', stoneB: '#9A8B7A',
            mossBright: '#789A3D', mossDeep: '#4B692B', bark: '#694025',
            cap: '#C94736', stem: '#F5E8D0', water: '#82B9CC', glow: '#FF9E2C',
            fernBase: '#5A6D2A', fernTip: '#B8963A'
        },
        moonlit_bog: {
            soil: '#3D3B46', stoneA: '#687382', stoneB: '#5B6775',
            mossBright: '#3F8E72', mossDeep: '#23594D', bark: '#4C434B',
            cap: '#5B76C9', stem: '#DDE8F0', water: '#58A8C9', glow: '#42F5C8',
            fernBase: '#265E57', fernTip: '#53B59B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_forest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepSpacing = 0.40 * S;
    const pathLen = Math.max(1.15 * S, (stoneCount - 1) * stepSpacing + 0.56 * S);

    const L = strictLayout({
        S,
        stoneCount,
        pathCurve: pathCurve * S,
        pathLen,
        stepSpacing,
        bedH: 0.056 * S,
        bedHalfW: (0.44 + pathCurve * 0.55) * S,
        bedHalfL: pathLen * 0.5 + 0.14 * S,
        stoneThick: 0.095 * S,
        waystoneH: 0.44 * S,
        waystoneW: 0.19 * S
    });

    const matSoil = makeMat('mat_step_soil', 'secondary_trim', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneA = makeMat('mat_step_stone_primary', 'stone_mineral', {
        color: pal.stoneA, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneB = makeMat('mat_step_stone_warm', 'stone_mineral', {
        color: pal.stoneB, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMossBright = makeMat('mat_step_moss_bright', 'primary_surface', {
        color: pal.mossBright, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matMossDeep = makeMat('mat_step_moss_deep', 'primary_surface', {
        color: pal.mossDeep, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matBark = makeMat('mat_step_twig_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matMushCap = makeMat('mat_step_mush_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matMushStem = makeMat('mat_step_mush_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matWater = makeMat('mat_step_dew_puddle', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_step_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_step_fern_leaf', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_forest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_step_soil) matByName.mat_step_soil.color.set(p.soil);
        if (matByName.mat_step_stone_primary) matByName.mat_step_stone_primary.color.set(p.stoneA);
        if (matByName.mat_step_stone_warm) matByName.mat_step_stone_warm.color.set(p.stoneB);
        if (matByName.mat_step_moss_bright) matByName.mat_step_moss_bright.color.set(p.mossBright);
        if (matByName.mat_step_moss_deep) matByName.mat_step_moss_deep.color.set(p.mossDeep);
        if (matByName.mat_step_twig_bark) matByName.mat_step_twig_bark.color.set(p.bark);
        if (matByName.mat_step_mush_cap) matByName.mat_step_mush_cap.color.set(p.cap);
        if (matByName.mat_step_mush_stem) matByName.mat_step_mush_stem.color.set(p.stem);
        if (matByName.mat_step_dew_puddle) matByName.mat_step_dew_puddle.color.set(p.water);
        if (matByName.mat_step_glow_core) {
            matByName.mat_step_glow_core.color.set(g);
            setDayEmissive(matByName.mat_step_glow_core, g, 0.25);
            setNightEmissive(matByName.mat_step_glow_core, g, 1.55);
        }
    });

    const evalPathX = (t) => Math.sin((t - 0.5) * Math.PI * 1.45) * L.pathCurve;

    const bedPts = [];
    const bedSegs = 22;
    for (let i = 0; i < bedSegs; i++) {
        const ang = (i / bedSegs) * Math.PI * 2;
        const zRaw = Math.sin(ang) * L.bedHalfL;
        const tNorm = clamp((zRaw / (L.bedHalfL * 2)) + 0.5, 0, 1, 0.5);
        const cx = evalPathX(tNorm);
        const wobble = 1.0 + 0.09 * Math.sin(ang * 3 + 0.7) + 0.05 * Math.cos(ang * 5);
        const xVal = cx + Math.cos(ang) * L.bedHalfW * wobble;
        bedPts.push([xVal, zRaw]);
    }
    const bedGeo = makeBeveledExtrude(bedPts, L.bedH, 0.022 * S, {
        axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2, smoothBevel: true
    });
    const soilBed = markNamedPart(makeMesh('stepping_soil_bed', bedGeo, matSoil));
    soilBed.position.set(0, L.bedH * 0.5, 0);
    animGroup.add(soilBed);

    const puddlePts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rPuddle = (0.13 + 0.025 * Math.sin(a * 3 + 0.4)) * S;
        puddlePts.push([Math.cos(a) * rPuddle * 1.22, Math.sin(a) * rPuddle * 0.84]);
    }
    const puddleGeo = makeBeveledExtrude(puddlePts, 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.03 * S });
    const puddleT = 0.62;
    const puddleX = evalPathX(puddleT) - 0.21 * S;
    const puddleZ = (puddleT - 0.5) * (L.pathLen - 0.48 * S);
    const dewPuddle = markNamedPart(makeMesh('stepping_dew_puddle', puddleGeo, matWater, false));
    dewPuddle.position.set(puddleX, L.bedH + 0.004 * S, puddleZ);
    animGroup.add(dewPuddle);

    const stonesData = [];
    let heroStoneMesh = null;
    const heroIdx = Math.floor(stoneCount / 2);

    for (let i = 0; i < stoneCount; i++) {
        const t = stoneCount === 1 ? 0.5 : i / (stoneCount - 1);
        const zPos = (t - 0.5) * (L.pathLen - 0.52 * S);
        const xJitter = (i % 2 === 0 ? 1 : -1) * 0.055 * S;
        const xPos = evalPathX(t) + xJitter;
        const isHero = i === heroIdx;
        const rx = (isHero ? 0.245 : (0.185 + (i % 3) * 0.022)) * S;
        const rz = (isHero ? 0.215 : (0.155 + ((i + 1) % 3) * 0.018)) * S;
        const stoneH = L.stoneThick * (isHero ? 1.12 : (0.88 + (i % 2) * 0.14));

        const polyPts = [];
        const sides = isHero ? 10 : 8;
        for (let k = 0; k < sides; k++) {
            const a = (k / sides) * Math.PI * 2 + (rand() - 0.5) * 0.14;
            const radMod = 0.88 + rand() * 0.20;
            polyPts.push([Math.cos(a) * rx * radMod, Math.sin(a) * rz * radMod]);
        }
        const stoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(polyPts, stoneH, 0.024 * S, {
            axis: 'y', cornerRadius: 0.055 * S, bevelSegments: 2, smoothBevel: true
        }), 0.10, 0.45);
        const stoneMat = i % 2 === 0 ? matStoneA : matStoneB;
        const stoneMesh = markNamedPart(makeMesh(`stepping_stone_${i + 1}`, stoneGeo, stoneMat));
        const stoneY = L.bedH - 0.018 * S + stoneH * 0.5;
        stoneMesh.position.set(xPos, stoneY, zPos);
        stoneMesh.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.05);
        animGroup.add(stoneMesh);

        if (isHero) heroStoneMesh = stoneMesh;
        stonesData.push({ x: xPos, y: stoneY, z: zPos, rx, rz, h: stoneH, topY: stoneY + stoneH * 0.5 });
    }

    if (heroStoneMesh) {
        const carvingMat = makeCanvasDecal('mat_step_stone_carving', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.42;
            ctx2d.strokeStyle = 'rgba(46, 111, 64, 0.58)';
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = 'rgba(235, 240, 232, 0.42)';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            for (let a = 0; a < Math.PI * 4.5; a += 0.14) {
                const rr = (a / (Math.PI * 4.5)) * rOuter * 0.72;
                const px = cx + Math.cos(a) * rr;
                const py = cy + Math.sin(a) * rr;
                if (a === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = 'rgba(86, 168, 70, 0.45)';
            for (let d = 0; d < 8; d++) {
                const da = (d / 8) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.arc(cx + Math.cos(da) * rOuter * 0.86, cy + Math.sin(da) * rOuter * 0.86, 11, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.76, metalness: 0.02 });
        const heroInfo = stonesData[heroIdx];
        const decalDia = Math.min(heroInfo.rx, heroInfo.rz) * 1.48;
        mountSurfaceDecal('hero_stone_spiral_decal', heroStoneMesh, carvingMat, [decalDia, decalDia], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const mossPillowGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.44, scaleZ: 1.05, seed: 13 });
    const mossAccentGeo = makeSmoothBlob(0.08 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.15, scaleY: 0.48, scaleZ: 0.95, seed: 29 });
    for (let i = 0; i < stonesData.length; i++) {
        const st = stonesData[i];
        const sideSgn = i % 2 === 0 ? 1 : -1;
        const m1 = makeMesh(`moss_pillow_${i + 1}_a`, mossPillowGeo, i % 2 === 0 ? matMossBright : matMossDeep);
        m1.position.set(st.x + sideSgn * (st.rx * 0.84), L.bedH + 0.028 * S, st.z + 0.05 * S);
        m1.rotation.set(0.04, rand() * Math.PI * 2, -sideSgn * 0.08);
        animGroup.add(m1);

        const m2 = makeMesh(`moss_pillow_${i + 1}_b`, mossAccentGeo, i % 2 === 0 ? matMossDeep : matMossBright);
        m2.position.set(st.x - sideSgn * (st.rx * 0.66), st.topY - 0.008 * S, st.z - st.rz * 0.56);
        m2.rotation.set(0.06, rand() * Math.PI * 2, sideSgn * 0.06);
        animGroup.add(m2);
    }
    mossPillowGeo.dispose();
    mossAccentGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.22, scaleY: 0.56, scaleZ: 0.95, seed: 71 });
    const pebbleCount = stoneCount + 3;
    for (let p = 0; p < pebbleCount; p++) {
        const pt = (p + 0.4) / pebbleCount;
        const side = p % 2 === 0 ? -1 : 1;
        const px = evalPathX(pt) + side * (0.26 + (p % 3) * 0.05) * S;
        const pz = (pt - 0.5) * (L.pathLen - 0.34 * S);
        const peb = makeMesh(`garden_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matStoneB : matStoneA);
        peb.position.set(px, L.bedH + 0.010 * S, pz);
        peb.scale.setScalar(0.75 + (p % 3) * 0.24);
        peb.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    for (const [ti, txOff, tzFrac, rotY] of [[1, 0.27, 0.24, 0.55], [2, -0.29, 0.80, -0.82]]) {
        const tz = (tzFrac - 0.5) * (L.pathLen - 0.42 * S);
        const tx = evalPathX(tzFrac) + txOff * S;
        const twigGeo = makeTaperedTube([
            [-0.12 * S, 0.012 * S, 0],
            [0.0, 0.016 * S, 0.022 * S],
            [0.13 * S, 0.010 * S, -0.012 * S]
        ], [0.016 * S, 0.013 * S, 0.008 * S], 8, 6);
        const twig = makeMesh(`fallen_twig_${ti}`, twigGeo, matBark);
        twig.position.set(tx, L.bedH + 0.004 * S, tz);
        twig.rotation.y = rotY;
        animGroup.add(twig);
    }

    if (hasMushroomsAndFerns) {
        const wsT = 0.32;
        const wsX = evalPathX(wsT) + 0.32 * S;
        const wsZ = (wsT - 0.5) * (L.pathLen - 0.52 * S);
        const wsBaseY = L.bedH - 0.014 * S;

        const wsPlinth = markNamedPart(makeMesh('waystone_base', bakeConvexEdgeHighlight(makeRoundedBox(L.waystoneW * 1.24, 0.08 * S, L.waystoneW * 1.24, 0.02 * S, 2, 2.45)), matStoneB));
        wsPlinth.position.set(wsX, wsBaseY + 0.04 * S, wsZ);
        animGroup.add(wsPlinth);

        const wsShaftH = L.waystoneH * 0.68;
        const wsShaft = markNamedPart(makeMesh('waystone_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.waystoneW, wsShaftH, L.waystoneW, 0.025 * S, 2, 2.45, 0.86)), matStoneA));
        wsShaft.position.set(wsX, wsBaseY + 0.068 * S + wsShaftH * 0.5, wsZ);
        animGroup.add(wsShaft);

        const niche = makeMesh('waystone_niche', makeRecessedPanel(0.11 * S, 0.13 * S, 0.055 * S, 0.022 * S, 0.032 * S, 0.008 * S), matStoneB);
        niche.position.set(wsX, wsBaseY + 0.068 * S + wsShaftH * 0.58, wsZ + L.waystoneW * 0.47);
        animGroup.add(niche);

        const lanternCrystal = markNamedPart(makeMesh('waystone_glow_crystal', makeLatheProfile([
            [0, 0], [0.028 * S, 0.028 * S], [0.032 * S, 0.058 * S], [0, 0.088 * S]
        ], 8), matGlow, false));
        lanternCrystal.position.set(wsX, wsBaseY + 0.068 * S + wsShaftH * 0.58 - 0.042 * S, wsZ + L.waystoneW * 0.485);
        animGroup.add(lanternCrystal);

        const wsCapY = wsBaseY + 0.068 * S + wsShaftH - 0.01 * S;
        const wsCap = markNamedPart(makeMesh('waystone_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.waystoneW * 1.38, 0.095 * S, L.waystoneW * 1.38, 0.028 * S, 2, 2.35, 0.72)), matStoneA));
        wsCap.position.set(wsX, wsCapY + 0.048 * S, wsZ);
        animGroup.add(wsCap);

        const wsMoss = makeMesh('waystone_cap_moss', makeSmoothBlob(0.075 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.2, scaleY: 0.42, scaleZ: 1.1, seed: 55 }), matMossBright);
        wsMoss.position.set(wsX - 0.02 * S, wsCapY + 0.092 * S, wsZ + 0.01 * S);
        animGroup.add(wsMoss);

        const mushSpecs = [
            { x: wsX - 0.13 * S, z: wsZ + 0.11 * S, h: 0.135 * S, rCap: 0.062 * S, leanX: -0.02 * S, leanZ: 0.015 * S },
            { x: wsX - 0.07 * S, z: wsZ + 0.16 * S, h: 0.092 * S, rCap: 0.044 * S, leanX: 0.015 * S, leanZ: 0.012 * S },
            { x: evalPathX(0.76) - 0.28 * S, z: 0.26 * L.pathLen, h: 0.122 * S, rCap: 0.056 * S, leanX: -0.016 * S, leanZ: -0.01 * S },
            { x: evalPathX(0.78) - 0.22 * S, z: 0.30 * L.pathLen, h: 0.078 * S, rCap: 0.038 * S, leanX: 0.012 * S, leanZ: 0.01 * S }
        ];
        mushSpecs.forEach((ms, idx) => {
            const stemGeo = makeTaperedTube([
                [0, -0.012 * S, 0],
                [ms.leanX * 0.45, ms.h * 0.52, ms.leanZ * 0.45],
                [ms.leanX, ms.h, ms.leanZ]
            ], [ms.rCap * 0.36, ms.rCap * 0.24, ms.rCap * 0.20], 8, 8);
            const stem = makeMesh(`glow_mushroom_stem_${idx + 1}`, stemGeo, matMushStem);
            stem.position.set(ms.x, L.bedH, ms.z);
            animGroup.add(stem);

            const capGeo = makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.85, 0.004 * S],
                [ms.rCap, ms.rCap * 0.28],
                [ms.rCap * 0.72, ms.rCap * 0.68],
                [ms.rCap * 0.28, ms.rCap * 0.90],
                [0, ms.rCap * 0.96]
            ], 12);
            const cap = markNamedPart(makeMesh(`glow_mushroom_cap_${idx + 1}`, capGeo, matMushCap));
            cap.position.set(ms.x + ms.leanX, L.bedH + ms.h - 0.008 * S, ms.z + ms.leanZ);
            cap.rotation.set(ms.leanZ * 1.8, idx * 0.9, -ms.leanX * 1.8);
            animGroup.add(cap);

            const gillGeo = makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.68, 0.002 * S],
                [ms.rCap * 0.64, 0.012 * S],
                [0, 0.014 * S]
            ], 10);
            const gill = makeMesh(`glow_mushroom_gill_${idx + 1}`, gillGeo, matGlow, false);
            gill.position.set(ms.x + ms.leanX, L.bedH + ms.h - 0.012 * S, ms.z + ms.leanZ);
            gill.rotation.copy(cap.rotation);
            animGroup.add(gill);
        });

        const fernSpots = [
            [evalPathX(0.16) - 0.29 * S, -0.34 * L.pathLen, 0.28 * S, 0.22 * S, 0.4],
            [wsX + 0.05 * S, wsZ - 0.16 * S, 0.30 * S, 0.25 * S, 1.9],
            [evalPathX(0.84) + 0.27 * S, 0.34 * L.pathLen, 0.26 * S, 0.21 * S, 3.6]
        ];
        fernSpots.forEach(([fx, fz, fw, fh, ry], fi) => {
            const clump = makeGroundFoliageClump(`forest_fern_clump_${fi + 1}`, matFern, {
                blades: 5, width: fw, height: fh, tiltDeg: 34, shadow: false
            });
            clump.position.set(fx, L.bedH - 0.01 * S, fz);
            clump.rotation.y = ry;
            animGroup.add(clump);
        });
    }

    const firstSt = stonesData[0];
    const lastSt = stonesData[stonesData.length - 1];
    const midSt = stonesData[heroIdx];
    addSocket('entry_port', animGroup, [firstSt.x, firstSt.topY, firstSt.z - firstSt.rz - 0.08 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('exit_port', animGroup, [lastSt.x, lastSt.topY, lastSt.z + lastSt.rz + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [midSt.x, midSt.topY, midSt.z], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_stepping_stones_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}