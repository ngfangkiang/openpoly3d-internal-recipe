// Asset: isometric_cobble_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Isometric 2.0m x 2.0m modular cobblestone floor tile with 3-tier cutaway bedding, staggered G2 cobbles, optional curb/drain grate & corner wayfinder lantern.

export const meta = {
    id: 'isometric_cobble_tile',
    name: 'Isometric Cobble Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['isometric', 'cobble', 'tile', 'floor', 'modular', 'courtyard', 'street', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_courtyard', options: ['warm_courtyard', 'mossy_oldtown', 'slate_plaza'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.18, max: 0.42, step: 0.04 },
        cobbleRelief: { type: 'number', group: 'proportion', default: 0.022, min: 0.010, max: 0.036, step: 0.004 },
        borderStyle: { type: 'select', group: 'structure', default: 'curb_trim', options: ['flush_field', 'curb_trim', 'drain_grate'] },
        hasMossAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Courtyard Curb',
            values: { colorway: 'warm_courtyard', accentColor: '', slabDepth: 0.28, cobbleRelief: 0.022, borderStyle: 'curb_trim', hasMossAndLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Slate Field',
            values: { colorway: 'slate_plaza', accentColor: '', slabDepth: 0.18, cobbleRelief: 0.012, borderStyle: 'flush_field', hasMossAndLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Courtyard Drain',
            values: { colorway: 'warm_courtyard', accentColor: '#FF9E2C', slabDepth: 0.42, cobbleRelief: 0.034, borderStyle: 'drain_grate', hasMossAndLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Plaza Night',
            values: { colorway: 'slate_plaza', accentColor: '#00E5FF', slabDepth: 0.30, cobbleRelief: 0.024, borderStyle: 'drain_grate', hasMossAndLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Oldtown Curb',
            values: { colorway: 'mossy_oldtown', accentColor: '#FFB74D', slabDepth: 0.34, cobbleRelief: 0.028, borderStyle: 'curb_trim', hasMossAndLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_cobble_corner_curb', 'isometric_cobble_stair_step', 'isometric_stone_fountain_tile', 'isometric_market_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeFaceted, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_courtyard', 'mossy_oldtown', 'slate_plaza'], 'warm_courtyard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.18, 0.42, 0.28);
    const cobbleRelief = clamp(options.cobbleRelief, 0.010, 0.036, 0.022);
    const borderStyle = pick(options.borderStyle, ['flush_field', 'curb_trim', 'drain_grate'], 'curb_trim');
    const hasMossAndLantern = options.hasMossAndLantern !== undefined ? Boolean(options.hasMossAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, cobbleRelief, borderStyle, hasMossAndLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_courtyard: {
            cobbleA: '#9B9284',
            cobbleB: '#B0A390',
            cobbleC: '#7D756A',
            curb: '#A89E8E',
            mortar: '#5B544B',
            earth: '#6C543E',
            plinth: '#453B33',
            moss: '#56A846',
            iron: '#3A414A',
            brass: '#D4A24C',
            water: '#4F9BB8',
            glow: '#FF9E2C'
        },
        mossy_oldtown: {
            cobbleA: '#7F887E',
            cobbleB: '#939B8F',
            cobbleC: '#636D64',
            curb: '#889284',
            mortar: '#4B544A',
            earth: '#584B39',
            plinth: '#3B403A',
            moss: '#4D9B45',
            iron: '#343B40',
            brass: '#C49A48',
            water: '#4E8D88',
            glow: '#FFB74D'
        },
        slate_plaza: {
            cobbleA: '#747D8B',
            cobbleB: '#8993A1',
            cobbleC: '#5A626F',
            curb: '#848E9D',
            mortar: '#414752',
            earth: '#4E4A47',
            plinth: '#323740',
            moss: '#3B8C5A',
            iron: '#2E343D',
            brass: '#D4A24C',
            water: '#5DA9CE',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_courtyard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const mortarH = Math.max(0.055, slabDepth * 0.30);
    const plinthH = Math.max(0.045, slabDepth * 0.24);
    const subBaseH = Math.max(0.065, slabDepth - mortarH - plinthH);
    const yMortarTop = -cobbleRelief * 0.45;
    const yMortarBot = yMortarTop - mortarH;
    const ySubBot = yMortarBot - subBaseH;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabDepth,
        cobbleRelief,
        mortarH,
        subBaseH,
        plinthH,
        yMortarTop,
        yMortarBot,
        ySubBot,
        curbW: 0.145,
        curbH: cobbleRelief + 0.022,
        drainSize: 0.54,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.55, 2.38),
        rBolt: 0.016,
        rMoss: 0.048
    });

    const aoRange = [-L.slabDepth, 0.04];

    const matCobbleA = makeMat('mat_cobble_a', 'stone_mineral', {
        color: pal.cobbleA, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoYRange: aoRange
    });
    const matCobbleB = makeMat('mat_cobble_b', 'stone_mineral', {
        color: pal.cobbleB, roughness: 0.84, metalness: 0.02, microKind: 'stone', aoYRange: aoRange
    });
    const matCobbleC = makeMat('mat_cobble_c', 'stone_mineral', {
        color: pal.cobbleC, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoYRange: aoRange
    });
    const matCurb = makeMat('mat_cobble_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.80, metalness: 0.03, microKind: 'stone', aoYRange: aoRange
    });
    const matMortar = makeMat('mat_cobble_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.91, metalness: 0.0, microKind: 'stone', aoYRange: aoRange
    });
    const matEarth = makeMat('mat_cobble_earth', 'primary_surface', {
        color: pal.earth, roughness: 0.92, metalness: 0.0, microKind: 'stone', aoYRange: aoRange
    });
    const matPlinth = makeMat('mat_cobble_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoYRange: aoRange
    });
    const matMoss = makeMat('mat_cobble_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.78, metalness: 0.0
    });
    const matIron = makeMat('mat_cobble_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cobble_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matWater = makeMat('mat_cobble_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.84
    });
    const matGlow = makeMat('mat_cobble_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_mason_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.72)';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 246, 229, 0.58)';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(212, 162, 76, 0.78)';
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.64, cy + Math.sin(ang) * rOuter * 0.64);
            ctx.lineTo(cx + Math.cos(ang + 0.35) * rOuter * 0.22, cy + Math.sin(ang + 0.35) * rOuter * 0.22);
            ctx.lineTo(cx + Math.cos(ang - 0.35) * rOuter * 0.22, cy + Math.sin(ang - 0.35) * rOuter * 0.22);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = 'rgba(255, 246, 229, 0.85)';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_courtyard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cobble_a) matByName.mat_cobble_a.color.set(p.cobbleA);
        if (matByName.mat_cobble_b) matByName.mat_cobble_b.color.set(p.cobbleB);
        if (matByName.mat_cobble_c) matByName.mat_cobble_c.color.set(p.cobbleC);
        if (matByName.mat_cobble_curb) matByName.mat_cobble_curb.color.set(p.curb);
        if (matByName.mat_cobble_mortar) matByName.mat_cobble_mortar.color.set(p.mortar);
        if (matByName.mat_cobble_earth) matByName.mat_cobble_earth.color.set(p.earth);
        if (matByName.mat_cobble_plinth) matByName.mat_cobble_plinth.color.set(p.plinth);
        if (matByName.mat_cobble_moss) matByName.mat_cobble_moss.color.set(p.moss);
        if (matByName.mat_cobble_iron) matByName.mat_cobble_iron.color.set(p.iron);
        if (matByName.mat_cobble_brass) matByName.mat_cobble_brass.color.set(p.brass);
        if (matByName.mat_cobble_water) matByName.mat_cobble_water.color.set(p.water);
        if (matByName.mat_cobble_glow) {
            matByName.mat_cobble_glow.color.set(g);
            setDayEmissive(matByName.mat_cobble_glow, g, 0.28);
            setNightEmissive(matByName.mat_cobble_glow, g, 1.55);
        }
    });

    // 1. Primary 3-Tier Isometric Diorama Bedding (Exact 2.000m x 2.000m flat mating faces)
    const mortarGeo = makeRoundedBox(L.tileW, L.mortarH, L.tileD, 0.008, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z']
    });
    const mortarBed = markNamedPart(makeMesh('tile_mortar_bed', mortarGeo, matMortar));
    mortarBed.position.set(0, L.yMortarTop - L.mortarH * 0.5, 0);
    animGroup.add(mortarBed);
    mortarGeo.dispose();

    const subBaseGeo = makeRoundedBox(L.tileW - 0.016, L.subBaseH + 0.008, L.tileD - 0.016, 0.012, {
        segments: 1, smoothness: L.smoothness
    });
    const subBase = markNamedPart(makeMesh('tile_sub_base', subBaseGeo, matEarth));
    subBase.position.set(0, L.yMortarBot - L.subBaseH * 0.5 + 0.004, 0);
    animGroup.add(subBase);
    subBaseGeo.dispose();

    const plinthGeo = makeRoundedBox(L.tileW - 0.032, L.plinthH + 0.008, L.tileD - 0.032, 0.014, {
        segments: 1, smoothness: L.smoothness
    });
    const bottomPlinth = markNamedPart(makeMesh('tile_bottom_plinth', plinthGeo, matPlinth));
    bottomPlinth.position.set(0, -L.slabDepth + L.plinthH * 0.5 + 0.004, 0);
    animGroup.add(bottomPlinth);
    plinthGeo.dispose();

    // Cutaway geological strata stones embedded on all 4 vertical faces (strictly <= 0.997m)
    const strataSpecs = [
        [0.48, 0.990, 0.26, 0.055, 0.018, 0],
        [-0.52, 0.990, 0.22, 0.048, 0.018, 0],
        [0.36, -0.990, 0.24, 0.052, 0.018, 0],
        [-0.44, -0.990, 0.28, 0.050, 0.018, 0],
        [0.990, 0.42, 0.018, 0.052, 0.25, 1],
        [0.990, -0.48, 0.018, 0.046, 0.23, 1],
        [-0.990, 0.50, 0.018, 0.050, 0.24, 1],
        [-0.990, -0.38, 0.018, 0.054, 0.26, 1]
    ];
    const strataMats = [matCobbleC, matPlinth, matCobbleA];
    const strataY = L.yMortarBot - L.subBaseH * 0.48;
    for (let i = 0; i < strataSpecs.length; i++) {
        const [sx, sz, sw, sh, sd] = strataSpecs[i];
        const sGeo = makeRoundedBox(sw, Math.min(sh, L.subBaseH * 0.65), sd, 0.008, { segments: 1, smoothness: 2.3 });
        const sMesh = makeMesh(`tile_strata_stone_${i + 1}`, sGeo, strataMats[i % strataMats.length]);
        sMesh.position.set(sx, strataY + (rand() - 0.5) * L.subBaseH * 0.16, sz);
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    // 2. Sculpted Staggered Cobblestone Mosaic (top walking surface flush around y = 0)
    const cobbleMats = [matCobbleA, matCobbleB, matCobbleC];
    const hasCurb = borderStyle === 'curb_trim';
    const hasDrain = borderStyle === 'drain_grate';
    const fieldHalf = hasCurb ? (L.tileW * 0.5 - L.curbW - 0.025) : (L.tileW * 0.5 - 0.032);
    const rows = 6;
    const cols = 6;
    const cellZ = (fieldHalf * 2) / rows;
    const cellX = (fieldHalf * 2) / cols;
    const drainClearHalf = L.drainSize * 0.5 + 0.022;
    const lanternClearX = 0.64;
    const lanternClearZ = -0.64;

    let heroCenterCobble = null;
    let bestCenterDist = 999;
    let cobbleIdx = 0;

    for (let r = 0; r < rows; r++) {
        const zCenter = -fieldHalf + (r + 0.5) * cellZ;
        const rowShift = (r % 2 === 0 ? -0.14 : 0.14) * cellX;
        for (let c = 0; c < cols; c++) {
            let xCenter = -fieldHalf + (c + 0.5) * cellX + rowShift;
            const jitterX = (rand() - 0.5) * 0.018;
            const jitterZ = (rand() - 0.5) * 0.018;
            xCenter = clamp(xCenter + jitterX, -fieldHalf + cellX * 0.44, fieldHalf - cellX * 0.44, xCenter);
            const zPos = clamp(zCenter + jitterZ, -fieldHalf + cellZ * 0.44, fieldHalf - cellZ * 0.44, zCenter);

            if (hasDrain && Math.abs(xCenter) < drainClearHalf && Math.abs(zPos) < drainClearHalf) {
                continue;
            }
            if (hasMossAndLantern && xCenter > lanternClearX && zPos < lanternClearZ) {
                continue;
            }

            cobbleIdx += 1;
            const cw = cellX * (0.82 + rand() * 0.11);
            const cd = cellZ * (0.80 + rand() * 0.11);
            const ch = L.cobbleRelief + 0.016 + (rand() - 0.5) * 0.005;
            const cRad = Math.min(cw, cd, ch) * 0.28;

            const cGeo = bakeConvexEdgeHighlight(
                makeRoundedBox(cw, ch, cd, cRad, { segments: 1, smoothness: L.smoothness })
            );
            const matPick = cobbleMats[(r * 3 + c + Math.floor(rand() * 2)) % cobbleMats.length];
            const cobble = makeMesh(`cobble_stone_${cobbleIdx}`, cGeo, matPick);
            const topY = -0.002 + (rand() - 0.5) * 0.004;
            cobble.position.set(xCenter, topY - ch * 0.5, zPos);
            cobble.rotation.set(
                (rand() - 0.5) * 0.045,
                (rand() - 0.5) * 0.08,
                (rand() - 0.5) * 0.045
            );
            animGroup.add(cobble);
            cGeo.dispose();

            const distSq = xCenter * xCenter + zPos * zPos;
            if (distSq < bestCenterDist) {
                bestCenterDist = distSq;
                heroCenterCobble = cobble;
            }
        }
    }

    // 3. Structure Variant A: Cut-Stone Perimeter Curb Trim + Brass Corner Studs
    if (hasCurb) {
        const curbLenLong = L.tileW - 0.012 - L.curbW * 2;
        const curbCenterOffset = L.tileW * 0.5 - L.curbW * 0.5 - 0.005;
        const curbY = 0.004 - L.curbH * 0.5;

        const curbSegSpecs = [
            ['curb_north_l', -curbLenLong * 0.255, -curbCenterOffset, curbLenLong * 0.48, L.curbW],
            ['curb_north_r', curbLenLong * 0.255, -curbCenterOffset, curbLenLong * 0.48, L.curbW],
            ['curb_south_l', -curbLenLong * 0.255, curbCenterOffset, curbLenLong * 0.48, L.curbW],
            ['curb_south_r', curbLenLong * 0.255, curbCenterOffset, curbLenLong * 0.48, L.curbW],
            ['curb_west_l', -curbCenterOffset, -curbLenLong * 0.255, L.curbW, curbLenLong * 0.48],
            ['curb_west_r', -curbCenterOffset, curbLenLong * 0.255, L.curbW, curbLenLong * 0.48],
            ['curb_east_l', curbCenterOffset, -curbLenLong * 0.255, L.curbW, curbLenLong * 0.48],
            ['curb_east_r', curbCenterOffset, curbLenLong * 0.255, L.curbW, curbLenLong * 0.48]
        ];
        for (let i = 0; i < curbSegSpecs.length; i++) {
            const [cName, cx, cz, cw, cd] = curbSegSpecs[i];
            const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw, L.curbH, cd, 0.012, { segments: 1, smoothness: 2.4 }));
            const bMesh = markNamedPart(makeMesh(cName, bGeo, matCurb));
            bMesh.position.set(cx, curbY, cz);
            animGroup.add(bMesh);
            bGeo.dispose();
        }

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH + 0.004, L.curbW, 0.012, { segments: 1, smoothness: 2.4 }));
        const studGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt * 0.9, 0.010], [0, 0.014]], 8);
        const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        for (let i = 0; i < corners.length; i++) {
            const [sx, sz] = corners[i];
            const cBlock = makeMesh(`curb_corner_${i + 1}`, cornerGeo, matCurb);
            cBlock.position.set(sx * curbCenterOffset, curbY + 0.002, sz * curbCenterOffset);
            animGroup.add(cBlock);

            const stud = makeMesh(`curb_brass_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(sx * curbCenterOffset, 0.004, sz * curbCenterOffset);
            animGroup.add(stud);
        }
        cornerGeo.dispose();
        studGeo.dispose();
    }

    // 4. Structure Variant B: Recessed Cast-Iron Stormwater Drain Grate
    if (hasDrain) {
        const frameH = 0.072;
        const drainFrameGeo = makeRecessedPanel(L.drainSize, frameH, L.drainSize, 0.055, 0.052, 0.008, { upAxis: '+y' });
        const drainFrame = markNamedPart(makeMesh('tile_drain_frame', drainFrameGeo, matIron));
        drainFrame.position.set(0, -frameH * 0.5 + 0.002, 0);
        animGroup.add(drainFrame);
        drainFrameGeo.dispose();

        const puddleGeo = makeRoundedBox(L.drainSize - 0.12, 0.010, L.drainSize - 0.12, 0.003, { segments: 1, smoothness: 2.2 });
        const puddle = makeMesh('tile_drain_water', puddleGeo, matWater, false);
        puddle.position.set(0, -0.044, 0);
        animGroup.add(puddle);
        puddleGeo.dispose();

        const barCount = 5;
        const innerSpan = L.drainSize - 0.115;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, 0.016, 0.022, 0.004, { segments: 1, smoothness: 2.4 }));
        for (let i = 0; i < barCount; i++) {
            const frac = (i / (barCount - 1)) - 0.5;
            const bar = makeMesh(`tile_drain_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(0, -0.010, frac * (innerSpan - 0.06));
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossBarGeo = makeRoundedBox(0.024, 0.012, innerSpan, 0.004, { segments: 1, smoothness: 2.4 });
        const crossBar = makeMesh('tile_drain_crossbar', crossBarGeo, matIron);
        crossBar.position.set(0, -0.024, 0);
        animGroup.add(crossBar);
        crossBarGeo.dispose();

        const boltGeo = makeLatheProfile([[0, 0], [L.rBolt * 0.85, 0], [L.rBolt * 0.72, 0.009], [0, 0.012]], 8);
        const bOff = L.drainSize * 0.5 - 0.028;
        for (const [bi, [bx, bz]] of [[-bOff, -bOff], [bOff, -bOff], [-bOff, bOff], [bOff, bOff]].entries()) {
            const bolt = makeMesh(`tile_drain_bolt_${bi + 1}`, boltGeo, matBrass);
            bolt.position.set(bx, 0.001, bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    // 5. Tertiary: Stylized Moss Clusters + Asymmetric Corner Wayfinder Lantern
    if (hasMossAndLantern) {
        const mossSpots = [
            [-0.68, 0.66, 1.05],
            [-0.54, 0.74, 0.78],
            [0.64, 0.68, 0.92],
            [-0.72, -0.62, 0.88]
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const [mx, mz, mScale] = mossSpots[i];
            const blobGeo = makeSmoothBlob(L.rMoss * mScale, {
                wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15, seed: i * 17 + 5
            });
            const mossPad = makeMesh(`tile_moss_cushion_${i + 1}`, blobGeo, matMoss);
            mossPad.position.set(mx, -0.002, mz);
            mossPad.rotation.y = i * 1.1;
            animGroup.add(mossPad);
            blobGeo.dispose();

            const tuft = makeGroundFoliageClump(`tile_moss_tuft_${i + 1}`, matMoss, {
                blades: 4, width: 0.024 * mScale, height: 0.055 * mScale, tiltDeg: 26
            });
            tuft.position.set(mx + 0.02, -0.008, mz - 0.015);
            animGroup.add(tuft);
        }

        // Low-profile asymmetric stone & brass corner wayfinder lantern (localized nightMode emissive)
        const lx = 0.74;
        const lz = -0.74;
        const plinthLanternGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.064, 0.22, 0.012, { segments: 1, smoothness: 2.35 }));
        const lanternPlinth = markNamedPart(makeMesh('wayfinder_plinth', plinthLanternGeo, matCurb));
        lanternPlinth.position.set(lx, 0.022, lz);
        animGroup.add(lanternPlinth);
        plinthLanternGeo.dispose();

        const collarGeo = makeLatheProfile([[0, 0], [0.072, 0], [0.068, 0.018], [0.056, 0.026], [0, 0.026]], 10);
        const lanternCollar = makeMesh('wayfinder_collar', collarGeo, matBrass);
        lanternCollar.position.set(lx, 0.052, lz);
        animGroup.add(lanternCollar);
        collarGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));
        const lanternCore = markNamedPart(makeMesh('wayfinder_glow_core', coreGeo, matGlow, false));
        lanternCore.position.set(lx, 0.112, lz);
        lanternCore.scale.set(1.0, 1.25, 1.0);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        const cagePostGeo = makeRoundedBox(0.018, 0.095, 0.018, 0.004, { segments: 1, smoothness: 2.4 });
        const cageOff = 0.054;
        for (const [ci, [ox, oz]] of [[-cageOff, -cageOff], [cageOff, -cageOff], [-cageOff, cageOff], [cageOff, cageOff]].entries()) {
            const post = makeMesh(`wayfinder_post_${ci + 1}`, cagePostGeo, matIron);
            post.position.set(lx + ox, 0.106, lz + oz);
            animGroup.add(post);
        }
        cagePostGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.096, 0], [0.092, 0.018], [0.052, 0.048], [0.016, 0.062], [0, 0.066]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('wayfinder_cap', capGeo, matIron));
        lanternCap.position.set(lx, 0.150, lz);
        lanternCap.rotation.y = Math.PI * 0.25;
        animGroup.add(lanternCap);
        capGeo.dispose();
    }

    // 6. Mason's Guild Medallion Decal on Hero Cobble (when not replaced by drain grate)
    if (heroCenterCobble && !hasDrain) {
        mountSurfaceDecal('tile_mason_medallion', heroCenterCobble, matMedallionDecal, [0.16, 0.16], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 7. Standard 2.0m Grid Snap Sockets & Walkable Terrain Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_tile_walkable',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.slabDepth * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.slabDepth * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}